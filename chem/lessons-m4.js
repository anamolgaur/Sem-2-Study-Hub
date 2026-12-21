/* BACHY105 Applied Chemistry - Module 4: Spectroscopic and diffraction techniques */

COURSE.lessons.push({
  id: 'm4-1',
  mod: 4,
  title: 'Fundamentals of spectroscopy and diffraction',
  min: 35,
  html: String.raw`
<p class="lead">Spectroscopy asks which energies of light a substance absorbs or emits; diffraction asks how a regular array of atoms bends waves into a pattern. Both rest on a few relations between wavelength, frequency and energy, which this lesson sets up.</p>

<div class="box def"><p class="t">Definition (class slides)</p>
<p><b>Spectroscopy</b> is the study of the interaction of electromagnetic radiation (EMR) with matter. It is used for <b>qualitative</b> (what is it?) and <b>quantitative</b> (how much?) analysis of inorganic, organic and biological compounds. Spectroscopic data are a response (absorbance, intensity) plotted as a function of wavelength or frequency.</p></div>

<h2>1. Electromagnetic radiation</h2>
<p>Light is an electromagnetic wave and also a stream of photons. Each photon carries an energy fixed by its frequency.</p>
<svg viewBox="0 0 640 175" class="fig" role="img" aria-label="Electromagnetic spectrum from gamma rays to radio waves, with the molecular effect and technique of each region">
<line x1="600" y1="24" x2="38" y2="24" class="s-red" stroke-width="2"/>
<polygon points="28,24 40,18 40,30" class="d-red"/>
<text x="320" y="15" text-anchor="middle" font-size="11" class="t-red">energy and frequency increase</text>
<text x="90" y="45" text-anchor="middle" font-size="10" class="t-mute">0.01 nm</text>
<text x="170" y="45" text-anchor="middle" font-size="10" class="t-mute">10 nm</text>
<text x="260" y="45" text-anchor="middle" font-size="10" class="t-mute">400 nm</text>
<text x="340" y="45" text-anchor="middle" font-size="10" class="t-mute">800 nm</text>
<text x="430" y="45" text-anchor="middle" font-size="10" class="t-mute">1 mm</text>
<text x="520" y="45" text-anchor="middle" font-size="10" class="t-mute">30 cm</text>
<rect x="20" y="50" width="70" height="40" class="s-red f-red" stroke-width="1.5"/>
<text x="55" y="74" text-anchor="middle" font-size="12" class="t-red">γ-rays</text>
<rect x="90" y="50" width="80" height="40" class="s-purple f-purple" stroke-width="1.5"/>
<text x="130" y="74" text-anchor="middle" font-size="12" class="t-purple">X-rays</text>
<rect x="170" y="50" width="90" height="40" class="s-blue f-blue" stroke-width="1.5"/>
<text x="215" y="74" text-anchor="middle" font-size="12" class="t-blue">UV</text>
<rect x="260" y="50" width="16" height="40" class="f-purple"/>
<rect x="276" y="50" width="16" height="40" class="f-blue"/>
<rect x="292" y="50" width="16" height="40" class="f-green"/>
<rect x="308" y="50" width="16" height="40" class="f-amber"/>
<rect x="324" y="50" width="16" height="40" class="f-red"/>
<rect x="260" y="50" width="80" height="40" fill="none" class="s-green" stroke-width="1.5"/>
<text x="300" y="74" text-anchor="middle" font-size="12" fill="currentColor">Visible</text>
<rect x="340" y="50" width="90" height="40" class="s-amber f-amber" stroke-width="1.5"/>
<text x="385" y="74" text-anchor="middle" font-size="12" class="t-amber">Infrared</text>
<rect x="430" y="50" width="90" height="40" class="s-teal f-teal" stroke-width="1.5"/>
<text x="475" y="74" text-anchor="middle" font-size="12" class="t-teal">Microwave</text>
<rect x="520" y="50" width="90" height="40" class="s-gray f-gray" stroke-width="1.5"/>
<text x="565" y="74" text-anchor="middle" font-size="12" class="t-mute">Radio</text>
<text x="55" y="108" text-anchor="middle" font-size="10" fill="currentColor">nuclear</text>
<text x="130" y="108" text-anchor="middle" font-size="10" fill="currentColor">inner-shell e⁻</text>
<text x="215" y="108" text-anchor="middle" font-size="10" fill="currentColor">valence e⁻</text>
<text x="300" y="108" text-anchor="middle" font-size="10" fill="currentColor">valence e⁻</text>
<text x="385" y="108" text-anchor="middle" font-size="10" fill="currentColor">vibration</text>
<text x="475" y="108" text-anchor="middle" font-size="10" fill="currentColor">rotation</text>
<text x="565" y="108" text-anchor="middle" font-size="10" fill="currentColor">nuclear spin</text>
<text x="55" y="124" text-anchor="middle" font-size="10" class="t-acc">Mössbauer</text>
<text x="130" y="124" text-anchor="middle" font-size="10" class="t-acc">XRD</text>
<text x="215" y="124" text-anchor="middle" font-size="10" class="t-acc">UV-Vis</text>
<text x="300" y="124" text-anchor="middle" font-size="10" class="t-acc">UV-Vis</text>
<text x="385" y="124" text-anchor="middle" font-size="10" class="t-acc">IR</text>
<text x="475" y="124" text-anchor="middle" font-size="10" class="t-acc">rotational, ESR</text>
<text x="565" y="124" text-anchor="middle" font-size="10" class="t-acc">NMR</text>
<line x1="40" y1="145" x2="602" y2="145" class="s-blue" stroke-width="2"/>
<polygon points="612,145 600,139 600,151" class="d-blue"/>
<text x="320" y="166" text-anchor="middle" font-size="11" class="t-blue">wavelength increases</text>
</svg>
<div class="box formula"><p class="t">Key formulas</p>
$$c = \lambda\nu \qquad E = h\nu = \frac{hc}{\lambda} = hc\bar\nu \qquad \bar\nu = \frac{1}{\lambda}\ (\text{wavenumber, cm}^{-1})$$
$$E(\text{eV}) \approx \frac{1240}{\lambda(\text{nm})} \qquad E_{\text{molar}} = N_A h\nu \qquad 1\ \text{eV} = 1.602\times10^{-19}\ \text{J} = 96.49\ \text{kJ mol}^{-1}$$
<p>$h = 6.626\times10^{-34}$ J s, $c = 2.998\times10^{8}$ m s$^{-1}$, $N_A = 6.022\times10^{23}$ mol$^{-1}$. X-ray shortcut: $\lambda(\text{Å}) = 12.398/E(\text{keV})$.</p></div>

<div class="cards"><div class="card2 blue"><b>Wave nature</b>described by $\lambda$, $\nu$ and $c$; explains reflection, refraction, diffraction and interference (the basis of XRD).</div><div class="card2 purple"><b>Particle nature</b>photons are discrete packets of energy $E = h\nu$; explains absorption and emission (the basis of UV-Vis).</div><div class="card2 green"><b>Dual nature</b>de Broglie (1923): EMR travels as a wave in space and behaves as a particle when it interacts with matter.</div></div>

<div class="tw"><table>
<tr><th>Region</th><th>Wavelength</th><th>What it changes in matter</th><th>Technique</th></tr>
<tr><td class="r">$\gamma$-rays</td><td>below 0.01 nm</td><td>nuclear energy levels</td><td>Mössbauer</td></tr>
<tr><td class="p">X-rays</td><td>0.01 to 10 nm</td><td>inner-shell electrons; scattered by electron clouds</td><td>XRD, XPS, XRF</td></tr>
<tr><td class="b">UV</td><td>10 to 400 nm (usable 200 to 400)</td><td>valence (bonding, non-bonding) electrons</td><td>UV-Vis</td></tr>
<tr><td class="g">Visible</td><td>400 to 800 nm</td><td>valence electrons, d-d transitions</td><td>UV-Vis, colorimetry</td></tr>
<tr><td class="y">Infrared</td><td>0.8 to 1000 $\mu$m</td><td>molecular vibrations</td><td>IR, Raman</td></tr>
<tr><td>Microwave</td><td>1 mm to 30 cm</td><td>molecular rotations, electron spin</td><td>rotational spectroscopy, ESR</td></tr>
<tr><td>Radio</td><td>above about 30 cm</td><td>nuclear spin in a magnetic field</td><td>NMR</td></tr>
</table></div>
<p>Energy increases from radio to $\gamma$-rays. A molecule's energy is roughly a sum $E = E_{\text{elec}} + E_{\text{vib}} + E_{\text{rot}}$, with $\Delta E_{\text{elec}} \gg \Delta E_{\text{vib}} \gg \Delta E_{\text{rot}}$. That is why electronic (UV-Vis) bands are broad: each electronic jump carries many vibrational and rotational sub-jumps with it.</p>

<div class="tool"><p class="tt">EMR converter <span>type one value, get all the others and the region</span></p>
<div class="row"><label>value <input data-x="em-v" value="300" size="10"></label><label>unit <select data-x="em-u"><option value="nm" selected>wavelength, nm</option><option value="A">wavelength, Å</option><option value="m">wavelength, m</option><option value="cm">wavenumber, cm-1</option><option value="Hz">frequency, Hz</option><option value="eV">energy, eV</option><option value="keV">energy, keV</option><option value="kJ">energy, kJ/mol</option></select></label><button class="btn p" data-x="em-go">Convert</button></div>
<div class="out" data-x="em-out"></div></div>

<h2>2. Interaction of radiation with matter</h2>
<svg viewBox="0 0 520 195" class="fig" role="img" aria-label="Absorption: a photon raises a molecule from E0 to E1. Emission: the molecule drops back and releases a photon">
<text x="135" y="18" text-anchor="middle" font-size="13" class="t-green">Absorption</text>
<text x="390" y="18" text-anchor="middle" font-size="13" class="t-red">Emission</text>
<line x1="130" y1="50" x2="230" y2="50" class="s-acc" stroke-width="2.5"/>
<line x1="130" y1="150" x2="230" y2="150" class="s-acc" stroke-width="2.5"/>
<text x="124" y="54" text-anchor="end" font-size="12" fill="currentColor">E₁</text>
<text x="124" y="154" text-anchor="end" font-size="12" fill="currentColor">E₀</text>
<path d="M20.0,100.0 L22.0,95.1 L24.0,93.0 L26.0,95.1 L28.0,100.0 L30.0,104.9 L32.0,107.0 L34.0,104.9 L36.0,100.0 L38.0,95.1 L40.0,93.0 L42.0,95.1 L44.0,100.0 L46.0,104.9 L48.0,107.0 L50.0,104.9 L52.0,100.0 L54.0,95.1 L56.0,93.0 L58.0,95.1 L60.0,100.0 L62.0,104.9 L64.0,107.0 L66.0,104.9 L68.0,100.0 L70.0,95.1 L72.0,93.0 L74.0,95.1 L76.0,100.0 L78.0,104.9 L80.0,107.0 L82.0,104.9 L84.0,100.0 L86.0,95.1 L88.0,93.0 L90.0,95.1 L92.0,100.0 L94.0,104.9 L96.0,107.0 L98.0,104.9 L100.0,100.0" fill="none" class="s-blue" stroke-width="2"/>
<polygon points="110,100 99,94 99,106" class="d-blue"/>
<text x="60" y="84" text-anchor="middle" font-size="12" class="t-blue">photon hν</text>
<line x1="180" y1="146" x2="180" y2="64" class="s-green" stroke-width="3"/>
<polygon points="180,54 173,67 187,67" class="d-green"/>
<circle cx="180" cy="150" r="5" fill="none" class="s-gray" stroke-width="1.5"/>
<circle cx="180" cy="50" r="5" class="d-green"/>
<line x1="290" y1="50" x2="390" y2="50" class="s-acc" stroke-width="2.5"/>
<line x1="290" y1="150" x2="390" y2="150" class="s-acc" stroke-width="2.5"/>
<text x="284" y="54" text-anchor="end" font-size="12" fill="currentColor">E₁</text>
<text x="284" y="154" text-anchor="end" font-size="12" fill="currentColor">E₀</text>
<line x1="340" y1="54" x2="340" y2="136" class="s-red" stroke-width="3"/>
<polygon points="340,146 333,133 347,133" class="d-red"/>
<circle cx="340" cy="150" r="5" class="d-red"/>
<path d="M400.0,100.0 L402.0,95.1 L404.0,93.0 L406.0,95.1 L408.0,100.0 L410.0,104.9 L412.0,107.0 L414.0,104.9 L416.0,100.0 L418.0,95.1 L420.0,93.0 L422.0,95.1 L424.0,100.0 L426.0,104.9 L428.0,107.0 L430.0,104.9 L432.0,100.0 L434.0,95.1 L436.0,93.0 L438.0,95.1 L440.0,100.0 L442.0,104.9 L444.0,107.0 L446.0,104.9 L448.0,100.0 L450.0,95.1 L452.0,93.0 L454.0,95.1 L456.0,100.0 L458.0,104.9 L460.0,107.0 L462.0,104.9 L464.0,100.0 L466.0,95.1 L468.0,93.0 L470.0,95.1 L472.0,100.0 L474.0,104.9 L476.0,107.0 L478.0,104.9 L480.0,100.0" fill="none" class="s-red" stroke-width="2"/>
<polygon points="490,100 479,94 479,106" class="d-red"/>
<text x="445" y="84" text-anchor="middle" font-size="12" class="t-red">photon hν</text>
<text x="260" y="186" text-anchor="middle" font-size="13" class="t-acc">hν = ΔE = E₁ − E₀ (photon energy must match the gap)</text>
</svg>
<ul>
<li><b>Absorption:</b> a photon is taken up when $h\nu$ exactly matches a gap $\Delta E$ between two energy levels (UV-Vis, IR, NMR).</li>
<li><b>Emission:</b> an excited species drops to a lower level and releases a photon (fluorescence, flame emission, LEDs, quantum dots).</li>
<li><b>Scattering:</b> radiation is redirected; usually with no energy change (Rayleigh), occasionally with (Raman).</li>
<li><b>Diffraction:</b> waves scattered by a regular array interfere; they reinforce only in certain directions (XRD).</li>
</ul>
<p>Every spectrometer has the same chain: <b>source $\rightarrow$ wavelength selector $\rightarrow$ sample $\rightarrow$ detector $\rightarrow$ readout</b>. A spectrum is a plot of absorbance (or intensity) against wavelength, frequency or wavenumber.</p>

<h3>As your class slides put it</h3>
<ul>
<li><b>Spectroscopy</b> = the study of the interaction of electromagnetic radiation with matter; used for qualitative and quantitative analysis. History on the slides: Newton coined "spectrum" (1672), Fraunhofer (1814), Kirchhoff and Bunsen showed its use in chemical analysis (1859).</li>
<li><b>Dual nature</b> (de Broglie, 1923): EMR travels as a wave (described by $\lambda$, $\nu$, $c$) and interacts with matter as photons, $E = h\nu = hc/\lambda$.</li>
<li><b>Six interactions</b> listed on the slides: absorption, emission, transmission (passes through unchanged), reflection, scattering (re-radiated in other directions) and refraction (bending at a boundary). Wave nature explains reflection, refraction and diffraction; particle nature explains absorption and emission.</li>
<li><b>Principle:</b> $h\nu = \Delta E = E_1 - E_0$: a photon is absorbed only if its energy equals the gap between two levels.</li>
</ul>
<div class="tw"><table>
<tr><th>Interaction (slide list)</th><th class="l">What happens to the radiation</th><th>Explained by</th></tr>
<tr><td class="g">Absorption</td><td class="l">energy taken up; molecule goes to a higher state</td><td class="p">particle</td></tr>
<tr><td class="g">Emission</td><td class="l">excited species gives out radiation</td><td class="p">particle</td></tr>
<tr><td class="b">Transmission</td><td class="l">passes through without measurable attenuation</td><td class="b">wave</td></tr>
<tr><td class="b">Reflection</td><td class="l">bounced back from the surface</td><td class="b">wave</td></tr>
<tr><td class="b">Scattering</td><td class="l">re-radiated in other directions, off the original path</td><td class="b">wave</td></tr>
<tr><td class="b">Refraction</td><td class="l">bends on passing from one transparent medium to another</td><td class="b">wave</td></tr>
</table></div>
<div class="tw"><table>
<tr><th>Region (slide table)</th><th>Wavelength (Å)</th><th>Energy (eV)</th><th>Molecular effect</th><th>Used for</th></tr>
<tr><td>Radio</td><td>&gt; $10^9$</td><td>&lt; $10^{-5}$</td><td>nuclear spin</td><td>NMR: identity, structure</td></tr>
<tr><td>Microwave</td><td>$10^9$ to $10^6$</td><td>$10^{-5}$ to 0.01</td><td>rotation</td><td>bond lengths</td></tr>
<tr><td>Infrared</td><td>$10^6$ to 7000</td><td>0.01 to 2</td><td>vibration</td><td>functional groups</td></tr>
<tr><td class="g">Visible</td><td>7000 to 4000</td><td>2 to 3</td><td>electronic</td><td>conjugated $\pi$ and n systems</td></tr>
<tr><td class="b">Ultraviolet</td><td>4000 to 10</td><td>3 to $10^3$</td><td>electronic</td><td>conjugated $\pi$ and n systems</td></tr>
<tr><td class="p">X-rays</td><td>10 to 0.1</td><td>$10^3$ to $10^5$</td><td>ionisation (inner shells)</td><td>size and shape, crystal structure</td></tr>
<tr><td>$\gamma$-rays</td><td>&lt; 0.1</td><td>&gt; $10^5$</td><td>nuclear</td><td>radioactive isotopes</td></tr>
</table></div>
<p>Slide conversion factor: 1 eV per particle = 96.48 kJ mol$^{-1}$. 1 Å = 0.1 nm = $10^{-10}$ m.</p>
<div class="box note"><p class="t">Region boundaries are not sharp</p>
<p>Your slides give X-rays as 10 to 0.1 Å (1 to 0.01 nm) in the table but 0.01 to 10 nm on the X-ray slide. Both are used in books; the regions overlap. In an exam, quote one range and stay consistent. Analytical XRD uses about 0.07 to 0.2 nm (Mo K$\alpha$ 0.071 nm, Cu K$\alpha$ 0.154 nm).</p></div>
<div class="box note"><p class="t">From your slides: spectrometers in space</p>
<p>Mars Exploration Rovers carried a miniature thermal emission spectrometer (Mini-TES: rock, soil, atmosphere), a Mössbauer spectrometer (mineralogy) and an alpha particle X-ray spectrometer (APXS: elements in rocks). Chandrayaan-3 carried an X-ray spectrometer, a laser-based spectrometer and a spectro-polarimeter, with a seismometer, Langmuir probe, thermal probe and retroreflector.</p></div>

<h2>3. Diffraction fundamentals</h2>
<div class="box def"><p class="t">Interference and diffraction (slide definitions)</p>
<p><b>Interference</b> is the interaction of two waves. Waves in phase reinforce (<b>constructive</b>: larger amplitude); waves out of phase cancel (<b>destructive</b>: no net motion). <b>Diffraction</b> is the bending of a wave around a corner or through an opening whose size is comparable to (smaller than or equal to) its wavelength, like sound bending round a door.</p></div>
<svg viewBox="0 0 560 195" class="fig" role="img" aria-label="Constructive interference: two waves in phase add to double amplitude. Destructive interference: waves half a wavelength apart cancel">
<text x="140" y="14" text-anchor="middle" font-size="12" class="t-green">Constructive (path difference = nλ)</text>
<text x="420" y="14" text-anchor="middle" font-size="12" class="t-red">Destructive (path difference = (n + ½)λ)</text>
<path d="M30.0,40.0 L35.0,33.5 L40.0,29.1 L45.0,28.1 L50.0,30.9 L55.0,36.6 L60.0,43.4 L65.0,49.1 L70.0,51.9 L75.0,50.9 L80.0,46.5 L85.0,40.0 L90.0,33.5 L95.0,29.1 L100.0,28.1 L105.0,30.9 L110.0,36.6 L115.0,43.4 L120.0,49.1 L125.0,51.9 L130.0,50.9 L135.0,46.5 L140.0,40.0 L145.0,33.5 L150.0,29.1 L155.0,28.1 L160.0,30.9 L165.0,36.6 L170.0,43.4 L175.0,49.1 L180.0,51.9 L185.0,50.9 L190.0,46.5 L195.0,40.0 L200.0,33.5 L205.0,29.1 L210.0,28.1 L215.0,30.9 L220.0,36.6 L225.0,43.4 L230.0,49.1 L235.0,51.9 L240.0,50.9 L245.0,46.5 L250.0,40.0" fill="none" class="s-blue" stroke-width="2"/>
<path d="M30.0,80.0 L35.0,73.5 L40.0,69.1 L45.0,68.1 L50.0,70.9 L55.0,76.6 L60.0,83.4 L65.0,89.1 L70.0,91.9 L75.0,90.9 L80.0,86.5 L85.0,80.0 L90.0,73.5 L95.0,69.1 L100.0,68.1 L105.0,70.9 L110.0,76.6 L115.0,83.4 L120.0,89.1 L125.0,91.9 L130.0,90.9 L135.0,86.5 L140.0,80.0 L145.0,73.5 L150.0,69.1 L155.0,68.1 L160.0,70.9 L165.0,76.6 L170.0,83.4 L175.0,89.1 L180.0,91.9 L185.0,90.9 L190.0,86.5 L195.0,80.0 L200.0,73.5 L205.0,69.1 L210.0,68.1 L215.0,70.9 L220.0,76.6 L225.0,83.4 L230.0,89.1 L235.0,91.9 L240.0,90.9 L245.0,86.5 L250.0,80.0" fill="none" class="s-blue" stroke-width="2"/>
<text x="140" y="112" text-anchor="middle" font-size="14" fill="currentColor">sum</text>
<path d="M30.0,150.0 L35.0,137.0 L40.0,128.2 L45.0,126.2 L50.0,131.9 L55.0,143.2 L60.0,156.8 L65.0,168.1 L70.0,173.8 L75.0,171.8 L80.0,163.0 L85.0,150.0 L90.0,137.0 L95.0,128.2 L100.0,126.2 L105.0,131.9 L110.0,143.2 L115.0,156.8 L120.0,168.1 L125.0,173.8 L130.0,171.8 L135.0,163.0 L140.0,150.0 L145.0,137.0 L150.0,128.2 L155.0,126.2 L160.0,131.9 L165.0,143.2 L170.0,156.8 L175.0,168.1 L180.0,173.8 L185.0,171.8 L190.0,163.0 L195.0,150.0 L200.0,137.0 L205.0,128.2 L210.0,126.2 L215.0,131.9 L220.0,143.2 L225.0,156.8 L230.0,168.1 L235.0,173.8 L240.0,171.8 L245.0,163.0 L250.0,150.0" fill="none" class="s-green" stroke-width="2.5"/>
<text x="140" y="190" text-anchor="middle" font-size="11" class="t-green">amplitude doubles: bright</text>
<path d="M310.0,40.0 L315.0,33.5 L320.0,29.1 L325.0,28.1 L330.0,30.9 L335.0,36.6 L340.0,43.4 L345.0,49.1 L350.0,51.9 L355.0,50.9 L360.0,46.5 L365.0,40.0 L370.0,33.5 L375.0,29.1 L380.0,28.1 L385.0,30.9 L390.0,36.6 L395.0,43.4 L400.0,49.1 L405.0,51.9 L410.0,50.9 L415.0,46.5 L420.0,40.0 L425.0,33.5 L430.0,29.1 L435.0,28.1 L440.0,30.9 L445.0,36.6 L450.0,43.4 L455.0,49.1 L460.0,51.9 L465.0,50.9 L470.0,46.5 L475.0,40.0 L480.0,33.5 L485.0,29.1 L490.0,28.1 L495.0,30.9 L500.0,36.6 L505.0,43.4 L510.0,49.1 L515.0,51.9 L520.0,50.9 L525.0,46.5 L530.0,40.0" fill="none" class="s-blue" stroke-width="2"/>
<path d="M310.0,80.0 L315.0,86.5 L320.0,90.9 L325.0,91.9 L330.0,89.1 L335.0,83.4 L340.0,76.6 L345.0,70.9 L350.0,68.1 L355.0,69.1 L360.0,73.5 L365.0,80.0 L370.0,86.5 L375.0,90.9 L380.0,91.9 L385.0,89.1 L390.0,83.4 L395.0,76.6 L400.0,70.9 L405.0,68.1 L410.0,69.1 L415.0,73.5 L420.0,80.0 L425.0,86.5 L430.0,90.9 L435.0,91.9 L440.0,89.1 L445.0,83.4 L450.0,76.6 L455.0,70.9 L460.0,68.1 L465.0,69.1 L470.0,73.5 L475.0,80.0 L480.0,86.5 L485.0,90.9 L490.0,91.9 L495.0,89.1 L500.0,83.4 L505.0,76.6 L510.0,70.9 L515.0,68.1 L520.0,69.1 L525.0,73.5 L530.0,80.0" fill="none" class="s-red" stroke-width="2"/>
<text x="420" y="112" text-anchor="middle" font-size="14" fill="currentColor">sum</text>
<line x1="310" y1="150" x2="530" y2="150" class="s-gray" stroke-width="2.5" stroke-dasharray="6 4"/>
<text x="420" y="190" text-anchor="middle" font-size="11" class="t-mute">amplitudes cancel: dark</text>
</svg>
<p>When waves pass through or reflect from a regular array whose spacing is close to their wavelength, the scattered wavelets interfere. They add up (constructive interference) only where the path difference between them is a whole number of wavelengths, $n\lambda$. Atoms in crystals are 0.1 to 0.5 nm apart, so we need radiation of about 0.1 nm: <b>X-rays</b>. Visible light (400 to 800 nm) is far too long to be diffracted by atomic planes.</p>
<p>A <b>crystal</b> is a 3-D repeat of a <b>unit cell</b> (edge lengths $a, b, c$). Sets of parallel planes through the lattice are labelled by <b>Miller indices (hkl)</b>: take the intercepts of a plane on the axes in units of $a, b, c$, take reciprocals, and clear fractions. The perpendicular distance between neighbouring planes of a set is the <b>d-spacing</b>. For a cubic cell:</p>
<div class="box formula"><p class="t">d-spacing in a cubic crystal</p>
$$d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}}$$</div>
<div class="tw"><table>
<tr><th></th><th>Spectroscopy</th><th>Diffraction</th></tr>
<tr><td>Measures</td><td class="b">energy levels (which $\lambda$ is absorbed or emitted)</td><td class="p">spatial arrangement (angles where waves reinforce)</td></tr>
<tr><td>Key relation</td><td class="b">$\Delta E = h\nu$, $A = \varepsilon bc$</td><td class="p">$n\lambda = 2d\sin\theta$</td></tr>
<tr><td>Nature of light used</td><td class="b">particle (photon absorbed)</td><td class="p">wave (interference)</td></tr>
<tr><td>Sample</td><td class="b">usually solution (any phase)</td><td class="p">crystalline solid (powder, single crystal, film)</td></tr>
<tr><td>Gives</td><td class="b">identity, concentration, band gap, conjugation</td><td class="p">phase, lattice parameters, crystallite size, strain</td></tr>
</table></div>

<h2>4. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">For UV light of wavelength 300 nm, find the frequency, wavenumber, energy per photon (J and eV) and energy per mole.</p>
<p class="sol">Solution</p>
<ol><li>$\nu = c/\lambda = 2.998\times10^{8}/300\times10^{-9} = 9.99\times10^{14}$ Hz.</li>
<li>$\bar\nu = 1/\lambda = 1/(300\times10^{-7}\ \text{cm}) = 33\,333$ cm$^{-1}$.</li>
<li>$E = h\nu = 6.626\times10^{-34}\times9.99\times10^{14} = 6.62\times10^{-19}$ J $= 4.13$ eV.</li>
<li>Per mole: $6.62\times10^{-19}\times6.022\times10^{23} = 3.99\times10^{5}$ J mol$^{-1}$ $= 399$ kJ mol$^{-1}$.</li></ol>
<p class="ans">Answer: $\nu = 1.0\times10^{15}$ Hz, $\bar\nu = 33\,333$ cm$^{-1}$, $E = 6.62\times10^{-19}$ J = 4.13 eV, 399 kJ mol$^{-1}$</p></div>

<div class="wex"><p class="lab">Worked example 2 (click through)</p>
<p class="q">The yellow sodium D line has $\lambda = 589$ nm. Find $\nu$, $\bar\nu$, $E$ per photon in J and eV, and $E$ per mole.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Convert: $\lambda = 589$ nm $= 589\times10^{-9}$ m $= 5.89\times10^{-5}$ cm.</div>
<div class="st">Step 2. $\nu = c/\lambda = 2.998\times10^{8}/5.89\times10^{-7} = 5.09\times10^{14}$ Hz.</div>
<div class="st">Step 3. $\bar\nu = 1/\lambda(\text{cm}) = 1/5.89\times10^{-5} = 16\,978$ cm$^{-1}$.</div>
<div class="st">Step 4. $E = h\nu = 6.626\times10^{-34}\times5.09\times10^{14} = 3.37\times10^{-19}$ J; divide by $1.602\times10^{-19}$: $E = 2.11$ eV (check: $1240/589 = 2.11$).</div>
<div class="st">Step 5. Per mole: $3.37\times10^{-19}\times6.022\times10^{23} = 2.03\times10^{5}$ J mol$^{-1}$ = 203 kJ mol$^{-1}$. Visible light (2 to 3 eV on the slide table), as expected.</div>
</div>
<p class="ans">Answer: $5.09\times10^{14}$ Hz, 16 978 cm$^{-1}$, $3.37\times10^{-19}$ J = 2.11 eV, 203 kJ mol$^{-1}$</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A C-C single bond energy is about 348 kJ mol$^{-1}$. Can photons of 300 nm and of 500 nm break it?</p>
<p class="sol">Solution</p>
<ol><li>300 nm: 399 kJ mol$^{-1}$ (example 1), which is more than 348: enough.</li>
<li>500 nm: $E = 1240/500 = 2.48$ eV $= 2.48\times96.49 = 239$ kJ mol$^{-1}$, less than 348: not enough.</li>
<li>Threshold: $\lambda = N_Ahc/E = 6.022\times10^{23}\times6.626\times10^{-34}\times2.998\times10^{8}/348\,000 = 344$ nm.</li></ol>
<p class="ans">Answer: UV at 300 nm can break C-C bonds (why UV degrades plastics and skin); 500 nm visible light cannot; the cut-off is about 344 nm</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">The C=O stretching band of a ketone appears at 1715 cm$^{-1}$ in an IR spectrum. Find its wavelength, frequency and energy (eV and kJ mol$^{-1}$). Which molecular motion is this?</p>
<p class="sol">Solution</p>
<ol><li>$\lambda = 1/\bar\nu = 1/1715$ cm $= 5.83\times10^{-4}$ cm $= 5.83\ \mu$m.</li>
<li>$\nu = c\bar\nu = 2.998\times10^{10}\ \text{cm s}^{-1}\times1715 = 5.14\times10^{13}$ Hz.</li>
<li>$E = hc\bar\nu = 0.213$ eV $= 20.5$ kJ mol$^{-1}$.</li></ol>
<p class="ans">Answer: 5.83 $\mu$m, $5.14\times10^{13}$ Hz, 0.213 eV (20.5 kJ mol$^{-1}$): infrared, a bond vibration (about 20 times less energy than a UV electronic jump)</p></div>

<div class="wex"><p class="lab">Worked example 5</p>
<p class="q">Show that crystal planes with $d = 0.2$ nm can diffract Cu K$\alpha$ X-rays ($\lambda = 0.154$ nm) but not green light (500 nm).</p>
<p class="sol">Solution</p>
<ol><li>Diffraction needs $\sin\theta = n\lambda/2d \le 1$.</li>
<li>X-rays: $\sin\theta = 0.154/0.4 = 0.385$, so $\theta = 22.6°$: possible.</li>
<li>Light: $\sin\theta = 500/0.4 = 1250$, impossible.</li></ol>
<p class="ans">Answer: only radiation with $\lambda \le 2d$ can be diffracted; that means X-rays for atomic planes</p></div>

<div class="wex"><p class="lab">Worked example 6</p>
<p class="q">A plane cuts the cubic axes at $2a$, $3a$ and is parallel to the $c$-axis. Find its Miller indices and, for $a = 0.40$ nm, its d-spacing.</p>
<p class="sol">Solution</p>
<ol><li>Intercepts: 2, 3, $\infty$. Reciprocals: 1/2, 1/3, 0.</li>
<li>Multiply by 6: (3 2 0).</li>
<li>$d = 0.40/\sqrt{9+4+0} = 0.40/3.606 = 0.111$ nm.</li></ol>
<p class="ans">Answer: (320), $d = 0.111$ nm</p></div>

<div class="wex"><p class="lab">Worked example 7 (from your class slides)</p>
<p class="q">What is the frequency of radiation of wavelength $5.00\times10^{-8}$ m? In which region does it lie?</p>
<p class="sol">Solution</p>
<ol><li>$\nu = c/\lambda = 3.00\times10^{8}/5.00\times10^{-8}$.</li>
<li>$\nu = 6.00\times10^{15}$ s$^{-1}$ (Hz).</li>
<li>$\lambda = 50$ nm = 500 Å, which lies in the UV band of the slide table (10 to 4000 Å). Photon energy $= h\nu = 3.98\times10^{-18}$ J = 24.8 eV.</li></ol>
<p class="ans">Answer: $6.00\times10^{15}$ Hz, ultraviolet (far or vacuum UV)</p></div>

<div class="wex"><p class="lab">Worked example 8 (from your class slides)</p>
<p class="q">Radioactive cobalt emits radiation of frequency $2.80\times10^{20}$ s$^{-1}$. Find its wavelength and region.</p>
<p class="sol">Solution</p>
<ol><li>$\lambda = c/\nu = 3.00\times10^{8}/2.80\times10^{20}$.</li>
<li>$\lambda = 1.07\times10^{-12}$ m = 0.0107 Å.</li>
<li>This is below 0.1 Å, so it is in the $\gamma$-ray region (energy $h\nu = 1.16$ MeV, far above the $10^5$ eV boundary).</li></ol>
<p class="ans">Answer: $1.07\times10^{-12}$ m, $\gamma$-rays</p></div>

<div class="wex"><p class="lab">Worked example 9 (from your class slides)</p>
<p class="q">Check the slide factor "1 eV = 96.48 kJ mol$^{-1}$".</p>
<p class="sol">Solution</p>
<ol><li>1 eV per particle $= 1.602\times10^{-19}$ J.</li>
<li>Per mole: $1.602\times10^{-19}\times6.022\times10^{23} = 9.647\times10^{4}$ J mol$^{-1}$.</li></ol>
<p class="ans">Answer: 96.47 kJ mol$^{-1}$ (96.48 with more precise constants): the slide value is right</p></div>

<div class="box danger"><p class="t">Slide check</p>
<p>The slide labels 50 nm radiation as "middle ultraviolet". 50 nm is in fact far (vacuum, or extreme) UV: middle UV (UVB) is about 280 to 315 nm. The frequency $6.00\times10^{15}$ Hz on the slide is correct.</p></div>

<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. A photon has energy 3.0 eV. What is its wavelength and colour?</button><div hidden><p>$\lambda = 1240/3.0 = 413$ nm: violet (just inside the visible, 400 to 800 nm).</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. An FM radio station broadcasts at 100 MHz. Find $\lambda$.</button><div hidden><p>$\lambda = c/\nu = 2.998\times10^{8}/1.00\times10^{8} = 3.0$ m: radio region (nuclear spin energies, NMR range).</p></div></div>
<div class="reveal"><button type="button" class="btn">Q3. Miller indices of a plane with intercepts $a$, $2a$, $\infty$? Find $d$ for $a = 0.36$ nm.</button><div hidden><p>Reciprocals 1, 1/2, 0; clear fractions ($\times2$): (210). $d = 0.36/\sqrt{4+1+0} = 0.36/2.236 = 0.161$ nm.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q4. Why are UV-Vis absorption bands broad while atomic lines are sharp?</button><div hidden><p>In a molecule each electronic transition is accompanied by many vibrational and rotational sub-transitions ($\Delta E_{\text{elec}} \gg \Delta E_{\text{vib}} \gg \Delta E_{\text{rot}}$), and solvent molecules perturb the levels. The many closely spaced lines merge into a broad band. A free atom has no vibrations or rotations, so its lines are sharp.</p></div></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting to convert nm to m ($\times10^{-9}$) or nm to cm ($\times10^{-7}$) before using $c$ or computing $\bar\nu$.</li>
<li>Thinking higher wavelength means higher energy. Energy is inversely proportional to wavelength.</li>
<li>Writing the Miller index of an axis the plane never cuts as $\infty$. Its reciprocal is 0.</li>
<li>Mixing "per photon" and "per mole" energies when comparing with bond energies.</li>
<li>Using $c = 3\times10^{8}$ m s$^{-1}$ with $\lambda$ in nm: the units must match (m with m s$^{-1}$, or cm with $3\times10^{10}$ cm s$^{-1}$).</li>
</ul></div>
<div class="box tip"><p class="t">Exam tip</p>
<p>For any "find the region" numerical, finish by converting to nm (or Å) and quoting the region boundary you compared against. Two lines of working plus the region name usually earn the full marks.</p></div>

<div class="box exam"><p class="t">Exam focus</p>
<p>In the supplied CAT-2 and FAT papers this lesson is not a question on its own; it supplies the tools the UV-Visible and XRD questions rely on. Expect to use $E = hc/\lambda$ (with $\lambda$ in m, or the shortcut $E$(eV) $= 1240/\lambda$(nm)) inside a transition-energy or X-ray-wavelength numerical, for example converting a 6.93 keV X-ray energy into a wavelength before a Scherrer calculation, and to state that diffraction needs a wavelength comparable to the spacing.</p></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Define spectroscopy</div><div class="bk">The study of the interaction of electromagnetic radiation with matter, used for qualitative and quantitative analysis.</div></div>
<div class="flip"><div class="fr">Photon energy in terms of $\lambda$</div><div class="bk">$E = h\nu = hc/\lambda$; shortcut $E(\text{eV}) = 1240/\lambda(\text{nm})$.</div></div>
<div class="flip"><div class="fr">1 eV per particle in kJ mol$^{-1}$</div><div class="bk">96.48 kJ mol$^{-1}$</div></div>
<div class="flip"><div class="fr">Region exciting valence electrons</div><div class="bk">UV and visible (about 200 to 800 nm in an ordinary instrument).</div></div>
<div class="flip"><div class="fr">Which interactions need the wave picture?</div><div class="bk">Reflection, refraction, diffraction (and interference). Absorption and emission need the photon picture.</div></div>
<div class="flip"><div class="fr">Condition for constructive interference</div><div class="bk">Path difference = $n\lambda$ (n = 1, 2, 3...). Destructive: $(n + \tfrac12)\lambda$.</div></div>
<div class="flip"><div class="fr">Why X-rays for crystals?</div><div class="bk">Their wavelength (about 0.1 nm) is comparable to interplanar spacings; diffraction needs $\lambda \le 2d$.</div></div>
<div class="flip"><div class="fr">$d_{hkl}$ in a cubic crystal</div><div class="bk">$d = a/\sqrt{h^2+k^2+l^2}$</div></div>
</div>
`,
  quiz: [
    {q: 'Which region of the spectrum excites molecular vibrations?', o: ['UV', 'visible', 'infrared', 'X-ray'], a: 2, w: 'Vibrational spacings correspond to IR photon energies (0.01 to 2 eV). UV and visible excite valence electrons; X-rays act on inner-shell electrons.'},
    {q: 'A photon of 620 nm has an energy of about', o: ['1.0 eV', '2.0 eV', '3.1 eV', '6.2 eV'], a: 1, w: '1240/620 = 2.0 eV. 3.1 eV would be 400 nm and 6.2 eV would be 200 nm; 1.0 eV is 1240 nm (IR).'},
    {q: 'Why are X-rays used for diffraction from crystals?', o: ['They are cheap', 'Their wavelength is comparable to interatomic spacing', 'They are not absorbed', 'They excite vibrations'], a: 1, w: 'Diffraction requires a wavelength of the order of the spacing (about 0.1 nm). X-rays are partly absorbed and do not excite vibrations; cost is irrelevant.'},
    {q: String.raw`For a cubic crystal with $a$ = 0.6 nm, $d_{200}$ is`, o: ['0.6 nm', '0.3 nm', '0.2 nm', '0.42 nm'], a: 1, w: String.raw`$0.6/\sqrt{4} = 0.3$ nm. 0.42 nm is $d_{110}$ ($0.6/\sqrt2$) and 0.2 nm would need $\sqrt9$.`},
    {q: 'The correct order of energy spacings in a molecule is', o: ['rotational > vibrational > electronic', 'electronic > vibrational > rotational', 'vibrational > electronic > rotational', 'all equal'], a: 1, w: 'Electronic transitions need UV-Vis photons, vibrations IR, rotations microwave, so electronic spacings are largest.'},
    {q: 'The wavenumber of 250 nm radiation is', o: [String.raw`4000 cm$^{-1}$`, String.raw`40 000 cm$^{-1}$`, String.raw`25 000 cm$^{-1}$`, String.raw`400 cm$^{-1}$`], a: 1, w: String.raw`$1/(250\times10^{-7}$ cm$) = 40\,000$ cm$^{-1}$. 25 000 cm$^{-1}$ would be 400 nm.`},
    {q: String.raw`The frequency of radiation of wavelength $5.00\times10^{-8}$ m is`, o: [String.raw`$1.67\times10^{-16}$ Hz`, String.raw`$6.00\times10^{15}$ Hz`, String.raw`$6.00\times10^{14}$ Hz`, String.raw`$1.5\times10^{1}$ Hz`], a: 1, w: String.raw`$\nu = c/\lambda = 3.00\times10^{8}/5.00\times10^{-8} = 6.00\times10^{15}$ Hz (slide example). Dividing the other way round gives the nonsense $1.67\times10^{-16}$.`},
    {q: String.raw`Radiation of wavelength $1.07\times10^{-12}$ m belongs to the`, o: ['X-ray region', 'gamma-ray region', 'far UV region', 'microwave region'], a: 1, w: 'It is 0.0107 Å, below the 0.1 Å lower limit of X-rays in the slide table, so gamma rays (from radioactive cobalt on the slide).'},
    {q: 'Bending of radiation as it passes from one transparent medium into another is called', o: ['scattering', 'refraction', 'diffraction', 'transmission'], a: 1, w: 'Refraction is bending at a boundary. Scattering re-radiates in many directions, diffraction is bending round an obstacle, transmission is passing through unchanged.'},
    {q: 'Which phenomenon is explained by the particle (photon) nature of EMR?', o: ['reflection', 'refraction', 'absorption', 'diffraction'], a: 2, w: 'Absorption and emission involve whole photons of energy hv. Reflection, refraction and diffraction are wave phenomena.'},
    {q: 'Two waves meet with a path difference of 1.5 wavelengths. The result is', o: ['constructive interference', 'destructive interference', 'no interference', 'doubling of frequency'], a: 1, w: '1.5 lambda = (1 + 1/2) lambda: the waves are out of phase and cancel. Constructive needs a whole number of wavelengths; frequency never changes on interference.'},
    {q: 'A plane cuts the axes at a, a and is parallel to c. Its Miller indices are', o: ['(111)', '(110)', '(001)', String.raw`(11$\infty$)`], a: 1, w: 'Intercepts 1, 1, infinity; reciprocals 1, 1, 0, so (110). Infinity is never written as an index, and (001) is the plane parallel to both a and b.'},
    {q: 'Spot the error: "A 200 nm photon has half the energy of a 400 nm photon."', o: ['It is correct', 'It has twice the energy, because E is inversely proportional to wavelength', 'It has four times the energy', 'They have the same energy'], a: 1, w: 'E = hc/lambda, so halving lambda doubles E: 6.2 eV at 200 nm versus 3.1 eV at 400 nm.'},
    {q: 'Using 1 eV = 96.48 kJ/mol, a 4.13 eV photon corresponds to about', o: ['23 kJ/mol', '96 kJ/mol', '399 kJ/mol', '4130 kJ/mol'], a: 2, w: '4.13 x 96.48 = 398 kJ/mol (the 300 nm photon of worked example 1). The others forget or misuse the conversion factor.'}
  ],
  exam: [
    {q: 'Explain the regions of the electromagnetic spectrum and the type of molecular or atomic change each induces. Distinguish between spectroscopic and diffraction techniques.', m: 10, ans: String.raw`<p>Give the table of regions: $\gamma$-ray (nuclear), X-ray (inner electrons; diffraction by electron clouds), UV (200 to 400 nm, valence electrons), visible (400 to 800 nm, valence electrons, d-d), IR (vibrations), microwave (rotations, electron spin), radio (nuclear spin, NMR). Energy rises as wavelength falls, $E = hc/\lambda$.</p>
<p>Molecular energy: $E = E_{\text{el}} + E_{\text{vib}} + E_{\text{rot}}$; electronic transitions are accompanied by vibrational and rotational changes, so UV-Vis bands are broad.</p>
<p><b>Spectroscopy</b> studies absorption or emission of radiation as a function of wavelength; it probes energy levels and obeys $\Delta E = h\nu$ (and Beer-Lambert for quantity). <b>Diffraction</b> studies the angular distribution of radiation scattered coherently by a periodic structure; it probes atomic arrangement through $n\lambda = 2d\sin\theta$. Spectroscopy works on any phase; diffraction needs crystalline order; diffraction requires $\lambda$ comparable to the spacing (X-rays for crystals).</p>
<p><i>Marking: 5 marks for the regions table with effects, 2 for the broad-band explanation, 3 for the comparison.</i></p>`},
    {q: 'Calculate the energy in J, eV and kJ mol$^{-1}$ of photons of wavelength 254 nm (germicidal lamp). Find its frequency and wavenumber.', m: 5, ans: String.raw`<p>$\nu = 2.998\times10^{8}/254\times10^{-9} = 1.18\times10^{15}$ Hz; $\bar\nu = 1/(254\times10^{-7}) = 39\,370$ cm$^{-1}$.</p>
<p>$E = h\nu = 7.82\times10^{-19}$ J $= 4.88$ eV; per mole $= 7.82\times10^{-19}\times6.022\times10^{23} = 471$ kJ mol$^{-1}$.</p>`},
    {q: 'Define spectroscopy. Explain the dual nature of electromagnetic radiation and the six ways in which EMR interacts with matter. Which of these form the basis of UV-Visible spectroscopy and of XRD?', m: 5, ans: String.raw`<p><b>Definition (1):</b> spectroscopy is the study of the interaction of EMR with matter, used for qualitative and quantitative analysis; data are a response plotted against wavelength or frequency.</p>
<p><b>Dual nature (1):</b> de Broglie (1923): EMR propagates as a wave ($\lambda$, $\nu$, $c = \lambda\nu$) and interacts with matter as photons of energy $E = h\nu$.</p>
<p><b>Interactions (2):</b> absorption (energy taken up, higher state), emission (radiation given out by an excited species), transmission (passes through unchanged), reflection (bounced from the surface), scattering (re-radiated in other directions), refraction (bending between two media). Wave nature explains reflection, refraction and diffraction; particle nature explains absorption and emission.</p>
<p><b>Basis (1):</b> UV-Vis uses absorption ($h\nu = \Delta E$ between electronic levels); XRD uses scattering and interference (diffraction) of X-rays by lattice planes.</p>`},
    {q: String.raw`(Slide numericals) (a) Find the frequency of radiation with $\lambda = 5.00\times10^{-8}$ m and name its region. (b) Find the wavelength of radiation of frequency $2.80\times10^{20}$ s$^{-1}$ emitted by radioactive cobalt and name its region. (c) Find the energy per photon (eV) in each case.`, m: 5, ans: String.raw`<p>(a) $\nu = c/\lambda = 3.00\times10^{8}/5.00\times10^{-8} = 6.00\times10^{15}$ Hz; $\lambda = 50$ nm: far (vacuum) UV. (2)</p>
<p>(b) $\lambda = c/\nu = 3.00\times10^{8}/2.80\times10^{20} = 1.07\times10^{-12}$ m = 0.0107 Å: $\gamma$-rays. (2)</p>
<p>(c) $E = h\nu$: (a) $6.626\times10^{-34}\times6.00\times10^{15} = 3.98\times10^{-18}$ J = 24.8 eV; (b) $1.86\times10^{-13}$ J = $1.16\times10^{6}$ eV (1.16 MeV). (1)</p>`},
    {q: 'State the principle on which all absorption spectroscopy rests. With an energy-level diagram explain absorption and emission, and explain why the molecular energy is written as a sum of electronic, vibrational and rotational terms. Hence explain why different regions of the spectrum give different kinds of spectroscopy.', m: 10, ans: String.raw`<p><b>Principle (2):</b> radiation is absorbed only when the photon energy equals the energy gap between two allowed levels: $h\nu = \Delta E = E_1 - E_0$. The excited species may later return to $E_0$ by emitting a photon of the same $\Delta E$ (emission) or by losing heat.</p>
<p><b>Diagram (2):</b> two horizontal levels $E_0$ and $E_1$; an incoming photon $h\nu$ with an upward arrow (absorption); a downward arrow with an outgoing photon (emission).</p>
<p><b>Energy partition (3):</b> in the Born-Oppenheimer picture $E_{\text{total}} = E_{\text{elec}} + E_{\text{vib}} + E_{\text{rot}}$ with $\Delta E_{\text{elec}}$ (1 to 10 eV) $\gg \Delta E_{\text{vib}}$ (0.01 to 1 eV) $\gg \Delta E_{\text{rot}}$ ($10^{-5}$ to $10^{-2}$ eV). Each electronic level carries a ladder of vibrational levels, and each of those a ladder of rotational levels.</p>
<p><b>Consequence (3):</b> photon energy decides which ladder is climbed: UV-Vis (1.5 to 6 eV) promotes valence electrons (electronic spectroscopy, broad bands because vibrational and rotational changes accompany them); IR (0.01 to 1 eV) excites vibrations (functional groups); microwaves excite rotations (bond lengths); radio waves in a magnetic field flip nuclear spins (NMR); X-rays act on inner electrons (XRF) or are diffracted by planes (XRD); $\gamma$-rays act on nuclei (Mössbauer).</p>`},
    {q: String.raw`Explain diffraction and interference. Why can crystals diffract X-rays but not visible light? A set of planes has $d = 0.28$ nm. Find the first-order angle $\theta$ for Cu K$\alpha$ X-rays (0.15406 nm), and show that light of 500 nm cannot be diffracted by these planes.`, m: 6, ans: String.raw`<p><b>Definitions (2):</b> interference is the superposition of waves: in phase (path difference $n\lambda$) gives constructive interference and a larger amplitude; out of phase (path difference $(n+\tfrac12)\lambda$) gives destructive interference and cancellation. Diffraction is the bending and spreading of waves at an obstacle or opening comparable in size to the wavelength; a regular array of scatterers produces strong beams only in directions of constructive interference.</p>
<p><b>Why X-rays (1):</b> interplanar spacings are 0.1 to 0.5 nm; the Bragg condition $\sin\theta = n\lambda/2d \le 1$ needs $\lambda \le 2d$, satisfied by X-rays (about 0.1 nm) but not by light (400 to 800 nm).</p>
<p><b>Numerical (3):</b> $\sin\theta = 0.15406/(2\times0.28) = 0.2751$, $\theta = 15.97°$ ($2\theta = 31.9°$). For 500 nm: $\sin\theta = 500/0.56 = 893 > 1$: impossible.</p>`},
    {q: String.raw`Explain the steps for finding Miller indices. Find the indices of planes with intercepts (a) $a, a, a$; (b) $a, 2a, \infty$; (c) $\tfrac12 a, \infty, \infty$. For a cubic crystal with $a = 0.36$ nm, calculate the d-spacing of each.`, m: 6, ans: String.raw`<p><b>Steps (2):</b> (1) write the intercepts on the $a$, $b$, $c$ axes as multiples of the cell edges; (2) take reciprocals (a plane parallel to an axis has intercept $\infty$, reciprocal 0); (3) clear fractions to the smallest whole numbers; (4) enclose in round brackets (hkl), with a bar for negatives.</p>
<p>(a) 1, 1, 1 $\rightarrow$ (111): $d = 0.36/\sqrt3 = 0.208$ nm.</p>
<p>(b) 1, 1/2, 0 $\rightarrow$ (210): $d = 0.36/\sqrt5 = 0.161$ nm.</p>
<p>(c) 2, 0, 0 $\rightarrow$ (200): $d = 0.36/2 = 0.180$ nm. (4 marks for the three planes.)</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var h = 6.626e-34, c = 2.998e8, NA = 6.022e23, eV = 1.602e-19;
    var fmt = function (x) { var a = Math.abs(x); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return x.toExponential(3); return String(+x.toPrecision(4)); };
    var region = function (n) { if (n < 0.01) return 'gamma rays'; if (n < 10) return 'X-rays'; if (n < 200) return 'far (vacuum) UV'; if (n < 400) return 'near UV (seen by a UV-Vis instrument)'; if (n <= 800) return 'visible'; if (n < 1e6) return 'infrared'; if (n < 3e8) return 'microwave'; return 'radio'; };
    var go = function () {
      var v = parseFloat(q('em-v').value), u = q('em-u').value, out = q('em-out'), lam;
      if (!(v > 0)) { out.textContent = 'Enter a positive number.'; return; }
      if (u === 'nm') lam = v * 1e-9; else if (u === 'A') lam = v * 1e-10; else if (u === 'm') lam = v; else if (u === 'cm') lam = 1 / (v * 100); else if (u === 'Hz') lam = c / v; else if (u === 'eV') lam = h * c / (v * eV); else if (u === 'keV') lam = h * c / (v * 1e3 * eV); else lam = h * c * NA / (v * 1e3);
      var nu = c / lam, E = h * nu;
      out.innerHTML = 'wavelength = ' + fmt(lam * 1e9) + ' nm = ' + fmt(lam * 1e10) + ' Å = ' + fmt(lam) + ' m<br>frequency = ' + fmt(nu) + ' Hz; wavenumber = ' + fmt(1 / (lam * 100)) + ' cm<sup>-1</sup><br>energy = ' + fmt(E) + ' J per photon = ' + fmt(E / eV) + ' eV = ' + fmt(E * NA / 1000) + ' kJ/mol<br>region: ' + region(lam * 1e9);
    };
    q('em-go').addEventListener('click', go);
    go();
  }
});

COURSE.lessons.push({
  id: 'm4-2',
  mod: 4,
  title: 'UV-Visible spectroscopy: principle and electronic transitions',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A UV-Vis spectrometer measures which wavelengths between 200 and 800 nm a molecule absorbs. Each absorption lifts an electron from an occupied to an empty orbital; the type of orbital involved fixes the wavelength and the strength of the band.</p>

<h2>1. Principle</h2>
<p>When the photon energy $h\nu$ equals the gap between an occupied molecular orbital and an unoccupied one, the photon is absorbed and an electron is promoted (ground state $\rightarrow$ excited state). The lowest such jump is usually from the HOMO (highest occupied MO) to the LUMO (lowest unoccupied MO). The spectrum is a plot of absorbance $A$ against $\lambda$; it is described by $\lambda_{\max}$ (position of the peak) and $\varepsilon_{\max}$ (molar absorptivity at the peak). Bands are broad because vibrational and rotational levels are excited along with the electronic one.</p>
<div class="box formula"><p class="t">Principle in one line</p>
<p>$$h\nu = \Delta E = E_{\text{LUMO}} - E_{\text{HOMO}} \qquad \lambda_{\max} = \frac{hc}{\Delta E}\ \ \text{i.e.}\ \ \lambda_{\max}(\text{nm}) \approx \frac{1240}{\Delta E(\text{eV})}$$</p>
<p>Smaller gap $\Rightarrow$ longer $\lambda_{\max}$. Range used: about 200 to 800 nm (slides: 200 to 700 nm). Below 200 nm air (O$_2$) and quartz absorb, so that "vacuum UV" needs special instruments.</p></div>
<div class="tw"><table>
<tr><th>UV band (slides)</th><th>Approx. range</th><th class="l">Notes</th></tr>
<tr><td class="b">UVA, near UV ("black light")</td><td>315 to 400 nm</td><td class="l">long-wave; not absorbed by the ozone layer</td></tr>
<tr><td class="p">UVB, middle UV</td><td>280 to 315 nm</td><td class="l">medium-wave; mostly absorbed by ozone</td></tr>
<tr><td class="r">UVC, far UV</td><td>100 to 280 nm</td><td class="l">short-wave, ionising, absorbed by ozone (germicidal lamps, 254 nm)</td></tr>
</table></div>

<h2>2. Types of electronic transitions</h2>
<svg viewBox="0 0 470 255" class="fig" role="img" aria-label="Molecular orbital energy ladder sigma, pi, n, pi star, sigma star with the four electronic transitions as coloured arrows">
<line x1="50" y1="30" x2="340" y2="30" class="s-red" stroke-width="2" stroke-dasharray="7 4"/>
<line x1="50" y1="70" x2="340" y2="70" class="s-purple" stroke-width="2" stroke-dasharray="7 4"/>
<line x1="50" y1="135" x2="340" y2="135" class="s-gray" stroke-width="2.5"/>
<line x1="50" y1="170" x2="340" y2="170" class="s-purple" stroke-width="2.5"/>
<line x1="50" y1="205" x2="340" y2="205" class="s-red" stroke-width="2.5"/>
<text x="40" y="35" text-anchor="end" font-size="14" class="t-red">σ*</text>
<text x="40" y="75" text-anchor="end" font-size="14" class="t-purple">π*</text>
<text x="40" y="140" text-anchor="end" font-size="14" class="t-mute">n</text>
<text x="40" y="175" text-anchor="end" font-size="14" class="t-purple">π</text>
<text x="40" y="210" text-anchor="end" font-size="14" class="t-red">σ</text>
<text x="350" y="54" font-size="11" class="t-mute">antibonding (empty)</text>
<text x="350" y="139" font-size="11" class="t-mute">non-bonding (lone pairs)</text>
<text x="350" y="192" font-size="11" class="t-mute">bonding (filled)</text>
<line x1="85" y1="205" x2="85" y2="41" class="s-red" stroke-width="3"/>
<polygon points="85,31 79,43 91,43" class="d-red"/>
<text x="85" y="224" text-anchor="middle" font-size="12" class="t-red">σ→σ*</text>
<line x1="155" y1="135" x2="155" y2="41" class="s-amber" stroke-width="3"/>
<polygon points="155,31 149,43 161,43" class="d-amber"/>
<text x="155" y="153" text-anchor="middle" font-size="12" class="t-amber">n→σ*</text>
<line x1="225" y1="170" x2="225" y2="81" class="s-green" stroke-width="3"/>
<polygon points="225,71 219,83 231,83" class="d-green"/>
<text x="225" y="188" text-anchor="middle" font-size="12" class="t-green">π→π*</text>
<line x1="295" y1="135" x2="295" y2="81" class="s-blue" stroke-width="3"/>
<polygon points="295,71 289,83 301,83" class="d-blue"/>
<text x="295" y="153" text-anchor="middle" font-size="12" class="t-blue">n→π*</text>
<text x="235" y="248" text-anchor="middle" font-size="12" class="t-acc">energy needed: σ→σ* &gt; n→σ* &gt; π→π* &gt; n→π* (longest arrow = shortest λ)</text>
</svg>
<div class="tw"><table>
<tr><th>Transition</th><th>Found in</th><th>Typical $\lambda$</th><th>$\varepsilon$ (L mol$^{-1}$ cm$^{-1}$)</th><th>Example</th></tr>
<tr><td>$\sigma\rightarrow\sigma^*$</td><td>all single bonds (saturated)</td><td>below 150 nm (vacuum UV)</td><td>high</td><td>CH$_4$ 125 nm</td></tr>
<tr><td>$n\rightarrow\sigma^*$</td><td>atoms with lone pairs on single bonds (O, N, S, halogen)</td><td>150 to 250 nm</td><td>100 to 3000</td><td>CH$_3$OH 183 nm, CH$_3$Cl 173 nm</td></tr>
<tr><td>$\pi\rightarrow\pi^*$</td><td>double and triple bonds, aromatics</td><td>170 nm (isolated) to visible (conjugated)</td><td>$10^3$ to $10^5$ (allowed, strong)</td><td>ethene 171 nm, 1,3-butadiene 217 nm</td></tr>
<tr><td>$n\rightarrow\pi^*$</td><td>C=O, N=O, N=N with lone pairs</td><td>270 to 350 nm</td><td>10 to 100 (forbidden, weak)</td><td>acetone 279 nm</td></tr>
</table></div>
<p>Energy order: $\sigma\rightarrow\sigma^* \gt n\rightarrow\sigma^* \gt \pi\rightarrow\pi^* \gt n\rightarrow\pi^*$. A normal instrument (200 to 800 nm) sees $\pi\rightarrow\pi^*$ and $n\rightarrow\pi^*$, plus some $n\rightarrow\sigma^*$. Saturated hydrocarbons (hexane) do not absorb there, which is why they are used as solvents. Two other types: <b>charge-transfer</b> bands (KMnO$_4$ purple, very intense) and <b>d-d</b> bands of transition-metal complexes (Cu$^{2+}$ blue, weak).</p>

<h2>3. Chromophores, auxochromes and shifts</h2>
<div class="box def"><p class="t">Definitions</p>
<ul>
<li><b>Chromophore:</b> the group responsible for absorption: C=C, C=O, C$\equiv$C, N=N, NO$_2$, C$\equiv$N, aromatic ring.</li>
<li><b>Auxochrome:</b> a saturated group with lone pairs (–OH, –NH$_2$, –OR, –Cl) that does not absorb above 200 nm itself but, attached to a chromophore, shifts $\lambda_{\max}$ to longer wavelength and raises intensity (lone pairs conjugate with the $\pi$ system).</li>
<li><b>Bathochromic (red) shift:</b> $\lambda_{\max}$ moves to longer wavelength. <b>Hypsochromic (blue) shift:</b> to shorter wavelength.</li>
<li><b>Hyperchromic effect:</b> $\varepsilon$ increases. <b>Hypochromic effect:</b> $\varepsilon$ decreases.</li>
</ul></div>
<svg viewBox="0 0 520 215" class="fig" role="img" aria-label="The four shifts of an absorption band: bathochromic to longer wavelength, hypsochromic to shorter wavelength, hyperchromic up in intensity, hypochromic down">
<line x1="60" y1="180" x2="485" y2="180" stroke="currentColor" stroke-width="1.2"/>
<polygon points="492,180 482,175 482,185" fill="currentColor"/>
<line x1="60" y1="180" x2="60" y2="22" stroke="currentColor" stroke-width="1.2"/>
<polygon points="60,14 55,25 65,25" fill="currentColor"/>
<text x="48" y="24" text-anchor="end" font-size="12" fill="currentColor">A</text>
<text x="485" y="200" text-anchor="end" font-size="11" fill="currentColor">wavelength (nm) →</text>
<path d="M70.0,180.0 L74.0,180.0 L78.0,180.0 L82.0,180.0 L86.0,180.0 L90.0,180.0 L94.0,180.0 L98.0,180.0 L102.0,180.0 L106.0,180.0 L110.0,180.0 L114.0,180.0 L118.0,180.0 L122.0,180.0 L126.0,180.0 L130.0,180.0 L134.0,180.0 L138.0,180.0 L142.0,180.0 L146.0,180.0 L150.0,180.0 L154.0,179.9 L158.0,179.9 L162.0,179.8 L166.0,179.8 L170.0,179.6 L174.0,179.4 L178.0,179.1 L182.0,178.6 L186.0,178.0 L190.0,177.1 L194.0,176.0 L198.0,174.4 L202.0,172.3 L206.0,169.7 L210.0,166.5 L214.0,162.5 L218.0,157.7 L222.0,152.2 L226.0,145.9 L230.0,138.9 L234.0,131.3 L238.0,123.4 L242.0,115.3 L246.0,107.4 L250.0,99.9 L254.0,93.3 L258.0,87.7 L262.0,83.5 L266.0,80.9 L270.0,80.0 L274.0,80.9 L278.0,83.5 L282.0,87.7 L286.0,93.3 L290.0,99.9 L294.0,107.4 L298.0,115.3 L302.0,123.4 L306.0,131.3 L310.0,138.9 L314.0,145.9 L318.0,152.2 L322.0,157.7 L326.0,162.5 L330.0,166.5 L334.0,169.7 L338.0,172.3 L342.0,174.4 L346.0,176.0 L350.0,177.1 L354.0,178.0 L358.0,178.6 L362.0,179.1 L366.0,179.4 L370.0,179.6 L374.0,179.8 L378.0,179.8 L382.0,179.9 L386.0,179.9 L390.0,180.0 L394.0,180.0 L398.0,180.0 L402.0,180.0 L406.0,180.0 L410.0,180.0 L414.0,180.0 L418.0,180.0 L422.0,180.0 L426.0,180.0 L430.0,180.0 L434.0,180.0 L438.0,180.0 L442.0,180.0 L446.0,180.0 L450.0,180.0 L454.0,180.0 L458.0,180.0 L462.0,180.0 L466.0,180.0 L470.0,180.0" fill="none" class="s-gray" stroke-width="2" stroke-dasharray="5 4"/>
<path d="M70.0,180.0 L74.0,179.9 L78.0,179.9 L82.0,179.8 L86.0,179.8 L90.0,179.6 L94.0,179.4 L98.0,179.1 L102.0,178.6 L106.0,178.0 L110.0,177.1 L114.0,176.0 L118.0,174.4 L122.0,172.3 L126.0,169.7 L130.0,166.5 L134.0,162.5 L138.0,157.7 L142.0,152.2 L146.0,145.9 L150.0,138.9 L154.0,131.3 L158.0,123.4 L162.0,115.3 L166.0,107.4 L170.0,99.9 L174.0,93.3 L178.0,87.7 L182.0,83.5 L186.0,80.9 L190.0,80.0 L194.0,80.9 L198.0,83.5 L202.0,87.7 L206.0,93.3 L210.0,99.9 L214.0,107.4 L218.0,115.3 L222.0,123.4 L226.0,131.3 L230.0,138.9 L234.0,145.9 L238.0,152.2 L242.0,157.7 L246.0,162.5 L250.0,166.5 L254.0,169.7 L258.0,172.3 L262.0,174.4 L266.0,176.0 L270.0,177.1 L274.0,178.0 L278.0,178.6 L282.0,179.1 L286.0,179.4 L290.0,179.6 L294.0,179.8 L298.0,179.8 L302.0,179.9 L306.0,179.9 L310.0,180.0 L314.0,180.0 L318.0,180.0 L322.0,180.0 L326.0,180.0 L330.0,180.0 L334.0,180.0 L338.0,180.0 L342.0,180.0 L346.0,180.0 L350.0,180.0 L354.0,180.0 L358.0,180.0 L362.0,180.0 L366.0,180.0 L370.0,180.0 L374.0,180.0 L378.0,180.0 L382.0,180.0 L386.0,180.0 L390.0,180.0 L394.0,180.0 L398.0,180.0 L402.0,180.0 L406.0,180.0 L410.0,180.0 L414.0,180.0 L418.0,180.0 L422.0,180.0 L426.0,180.0 L430.0,180.0 L434.0,180.0 L438.0,180.0 L442.0,180.0 L446.0,180.0 L450.0,180.0 L454.0,180.0 L458.0,180.0 L462.0,180.0 L466.0,180.0 L470.0,180.0" fill="none" class="s-blue" stroke-width="2.2"/>
<path d="M70.0,180.0 L74.0,180.0 L78.0,180.0 L82.0,180.0 L86.0,180.0 L90.0,180.0 L94.0,180.0 L98.0,180.0 L102.0,180.0 L106.0,180.0 L110.0,180.0 L114.0,180.0 L118.0,180.0 L122.0,180.0 L126.0,180.0 L130.0,180.0 L134.0,180.0 L138.0,180.0 L142.0,180.0 L146.0,180.0 L150.0,180.0 L154.0,180.0 L158.0,180.0 L162.0,180.0 L166.0,180.0 L170.0,180.0 L174.0,180.0 L178.0,180.0 L182.0,180.0 L186.0,180.0 L190.0,180.0 L194.0,180.0 L198.0,180.0 L202.0,180.0 L206.0,180.0 L210.0,180.0 L214.0,180.0 L218.0,180.0 L222.0,180.0 L226.0,180.0 L230.0,180.0 L234.0,179.9 L238.0,179.9 L242.0,179.8 L246.0,179.8 L250.0,179.6 L254.0,179.4 L258.0,179.1 L262.0,178.6 L266.0,178.0 L270.0,177.1 L274.0,176.0 L278.0,174.4 L282.0,172.3 L286.0,169.7 L290.0,166.5 L294.0,162.5 L298.0,157.7 L302.0,152.2 L306.0,145.9 L310.0,138.9 L314.0,131.3 L318.0,123.4 L322.0,115.3 L326.0,107.4 L330.0,99.9 L334.0,93.3 L338.0,87.7 L342.0,83.5 L346.0,80.9 L350.0,80.0 L354.0,80.9 L358.0,83.5 L362.0,87.7 L366.0,93.3 L370.0,99.9 L374.0,107.4 L378.0,115.3 L382.0,123.4 L386.0,131.3 L390.0,138.9 L394.0,145.9 L398.0,152.2 L402.0,157.7 L406.0,162.5 L410.0,166.5 L414.0,169.7 L418.0,172.3 L422.0,174.4 L426.0,176.0 L430.0,177.1 L434.0,178.0 L438.0,178.6 L442.0,179.1 L446.0,179.4 L450.0,179.6 L454.0,179.8 L458.0,179.8 L462.0,179.9 L466.0,179.9 L470.0,180.0" fill="none" class="s-red" stroke-width="2.2"/>
<line x1="270" y1="78" x2="270" y2="46" class="s-green" stroke-width="2.5"/>
<polygon points="270,38 264,50 276,50" class="d-green"/>
<text x="279" y="44" font-size="11" class="t-green">hyperchromic (ε up)</text>
<line x1="270" y1="84" x2="270" y2="116" class="s-amber" stroke-width="2.5"/>
<polygon points="270,124 264,112 276,112" class="d-amber"/>
<text x="279" y="122" font-size="11" class="t-amber">hypochromic (ε down)</text>
<line x1="300" y1="150" x2="332" y2="150" class="s-red" stroke-width="2"/>
<polygon points="340,150 330,145 330,155" class="d-red"/>
<line x1="240" y1="150" x2="208" y2="150" class="s-blue" stroke-width="2"/>
<polygon points="200,150 210,145 210,155" class="d-blue"/>
<text x="392" y="78" font-size="11" class="t-red">bathochromic</text>
<text x="392" y="92" font-size="11" class="t-red">(red shift)</text>
<text x="146" y="78" text-anchor="end" font-size="11" class="t-blue">hypsochromic</text>
<text x="146" y="92" text-anchor="end" font-size="11" class="t-blue">(blue shift)</text>
<text x="270" y="198" text-anchor="middle" font-size="10" class="t-mute">original band (dashed)</text>
</svg>
<div class="cards">
<div class="card2 red"><b>Bathochromic = red shift</b>$\lambda_{\max}$ moves to <b>longer</b> wavelength. Causes: more conjugation, auxochromes (-OH, -NH$_2$), phenol to phenoxide, $\pi\rightarrow\pi^*$ in a polar solvent.</div>
<div class="card2 blue"><b>Hypsochromic = blue shift</b>$\lambda_{\max}$ moves to <b>shorter</b> wavelength. Causes: loss of conjugation, aniline to anilinium (acid), $n\rightarrow\pi^*$ in a polar protic solvent.</div>
<div class="card2 green"><b>Hyperchromic</b>intensity ($\varepsilon_{\max}$) <b>increases</b>. Usually caused by an auxochrome (pyridine $\varepsilon$ 2750 to 2-methylpyridine 3560 on the slides).</div>
<div class="card2 amber"><b>Hypochromic</b>intensity <b>decreases</b>. Caused by a group that distorts the geometry and breaks coplanarity (e.g. ortho-substituted biphenyls).</div>
</div>
<div class="box tip"><p class="t">Memory hook</p>
<p><b>Batho</b> = deep (to the deep red end), <b>hypso</b> = high (to high energy, blue). <b>Hyper</b> and <b>hypo</b> refer to height (intensity), never to position.</p></div>

<h3>What causes shifts</h3>
<ul>
<li><b>Conjugation:</b> each added conjugated C=C lowers the HOMO-LUMO gap, giving a bathochromic and hyperchromic shift: ethene 171 nm, 1,3-butadiene 217 nm, 1,3,5-hexatriene 258 nm. With 11 conjugated double bonds, $\beta$-carotene absorbs near 450 nm (blue) and looks orange.</li>
<li><b>Solvent polarity:</b> in polar, hydrogen-bonding solvents the lone pair ($n$) is stabilised, so $n\rightarrow\pi^*$ shifts to the blue (acetone: 279 nm in hexane, about 265 nm in water). $\pi\rightarrow\pi^*$ usually shifts slightly red because the more polar excited state is stabilised.</li>
<li><b>pH:</b> phenol $\rightarrow$ phenoxide (base) gives a red shift (extra lone pair in conjugation); aniline $\rightarrow$ anilinium (acid) gives a blue shift (lone pair tied up by H$^+$).</li>
</ul>
<p><b>Colour:</b> a compound absorbing in the visible appears in the <b>complementary</b> colour: absorbs blue (about 450 nm) $\rightarrow$ looks orange-yellow; absorbs green (about 520 nm) $\rightarrow$ looks red-purple.</p>
<svg viewBox="0 0 540 205" class="fig" role="img" aria-label="Colour wheel: colours opposite each other are complementary; a dye appears in the complement of the colour it absorbs">
<line x1="110" y1="30" x2="110" y2="170" class="s-gray" stroke-width="1.5" stroke-dasharray="4 4"/>
<line x1="170.6" y1="65" x2="49.4" y2="135" class="s-gray" stroke-width="1.5" stroke-dasharray="4 4"/>
<line x1="170.6" y1="135" x2="49.4" y2="65" class="s-gray" stroke-width="1.5" stroke-dasharray="4 4"/>
<circle cx="110" cy="30" r="24" class="s-purple f-purple" stroke-width="2"/>
<text x="110" y="34" text-anchor="middle" font-size="11" class="t-purple">violet</text>
<circle cx="170.6" cy="65" r="24" class="s-blue f-blue" stroke-width="2"/>
<text x="170.6" y="69" text-anchor="middle" font-size="11" class="t-blue">blue</text>
<circle cx="170.6" cy="135" r="24" class="s-green f-green" stroke-width="2"/>
<text x="170.6" y="139" text-anchor="middle" font-size="11" class="t-green">green</text>
<circle cx="110" cy="170" r="24" class="s-amber f-amber" stroke-width="2"/>
<text x="110" y="174" text-anchor="middle" font-size="11" class="t-amber">yellow</text>
<circle cx="49.4" cy="135" r="24" class="s-red f-amber" stroke-width="2"/>
<text x="49.4" y="139" text-anchor="middle" font-size="11" class="t-amber">orange</text>
<circle cx="49.4" cy="65" r="24" class="s-red f-red" stroke-width="2"/>
<text x="49.4" y="69" text-anchor="middle" font-size="11" class="t-red">red</text>
<text x="230" y="34" font-size="12" class="t-acc">Congo red</text>
<text x="230" y="50" font-size="11" fill="currentColor">absorbs about 500 nm (blue-green), looks red</text>
<text x="230" y="80" font-size="12" class="t-blue">Methylene blue</text>
<text x="230" y="96" font-size="11" fill="currentColor">absorbs 600 to 700 nm (orange-red), looks blue</text>
<text x="230" y="126" font-size="12" class="t-green">Chlorophyll</text>
<text x="230" y="142" font-size="11" fill="currentColor">absorbs red and blue, looks green</text>
<text x="230" y="172" font-size="12" class="t-amber">β-Carotene</text>
<text x="230" y="188" font-size="11" fill="currentColor">absorbs about 450 nm (blue), looks orange</text>
</svg>
<div class="tw"><table>
<tr><th>$\lambda$ absorbed (nm)</th><th>Colour absorbed</th><th>Colour seen (complement)</th></tr>
<tr><td>400 to 435</td><td class="p">violet</td><td class="y">yellow-green / yellow</td></tr>
<tr><td>435 to 490</td><td class="b">blue</td><td class="y">yellow to orange</td></tr>
<tr><td>490 to 560</td><td class="g">green (blue-green)</td><td class="r">red to purple</td></tr>
<tr><td>560 to 590</td><td class="y">yellow</td><td class="p">violet</td></tr>
<tr><td>590 to 700</td><td class="r">orange-red</td><td class="b">blue to blue-green</td></tr>
</table></div>
<p>The spectra on your slides (sketched below) show the idea: Congo red has its band at about 500 nm, methylene blue at 600 to 700 nm (main peak about 664 nm with a shoulder near 610 nm).</p>
<svg viewBox="0 0 500 215" class="fig" role="img" aria-label="Absorbance spectra of Congo red with a peak near 500 nm and methylene blue with a peak near 664 nm">
<line x1="60" y1="180" x2="470" y2="180" stroke="currentColor" stroke-width="1.2"/>
<line x1="60" y1="180" x2="60" y2="25" stroke="currentColor" stroke-width="1.2"/>
<text x="60" y="196" text-anchor="middle" font-size="10" fill="currentColor">400</text>
<text x="160" y="196" text-anchor="middle" font-size="10" fill="currentColor">500</text>
<text x="260" y="196" text-anchor="middle" font-size="10" fill="currentColor">600</text>
<text x="360" y="196" text-anchor="middle" font-size="10" fill="currentColor">700</text>
<text x="460" y="196" text-anchor="middle" font-size="10" fill="currentColor">800</text>
<line x1="160" y1="180" x2="160" y2="185" stroke="currentColor"/>
<line x1="260" y1="180" x2="260" y2="185" stroke="currentColor"/>
<line x1="360" y1="180" x2="360" y2="185" stroke="currentColor"/>
<text x="265" y="211" text-anchor="middle" font-size="11" fill="currentColor">wavelength (nm)</text>
<text x="40" y="100" text-anchor="middle" font-size="11" fill="currentColor" transform="rotate(-90 40 100)">absorbance</text>
<rect x="60" y="25" width="35" height="155" class="f-purple"/>
<rect x="95" y="25" width="55" height="155" class="f-blue"/>
<rect x="150" y="25" width="70" height="155" class="f-green"/>
<rect x="220" y="25" width="30" height="155" class="f-amber"/>
<rect x="250" y="25" width="150" height="155" class="f-red"/>
<path d="M60.0,175.6 L64.0,174.2 L68.0,172.6 L72.0,170.6 L76.0,168.1 L80.0,165.2 L84.0,161.8 L88.0,157.9 L92.0,153.4 L96.0,148.3 L100.0,142.7 L104.0,136.5 L108.0,129.9 L112.0,123.0 L116.0,115.7 L120.0,108.4 L124.0,101.1 L128.0,94.1 L132.0,87.4 L136.0,81.3 L140.0,76.0 L144.0,71.5 L148.0,68.2 L152.0,66.0 L156.0,65.0 L160.0,65.4 L164.0,66.9 L168.0,69.7 L172.0,73.6 L176.0,78.5 L180.0,84.2 L184.0,90.7 L188.0,97.6 L192.0,104.8 L196.0,112.1 L200.0,119.4 L204.0,126.5 L208.0,133.3 L212.0,139.7 L216.0,145.5 L220.0,150.9 L224.0,155.7 L228.0,159.9 L232.0,163.6 L236.0,166.8 L240.0,169.4 L244.0,171.6 L248.0,173.5 L252.0,174.9 L256.0,176.1 L260.0,177.1 L264.0,177.8 L268.0,178.4 L272.0,178.8 L276.0,179.1 L280.0,179.4 L284.0,179.6 L288.0,179.7 L292.0,179.8 L296.0,179.9 L300.0,179.9 L304.0,179.9 L308.0,180.0 L312.0,180.0 L316.0,180.0 L320.0,180.0 L324.0,180.0 L328.0,180.0 L332.0,180.0 L336.0,180.0 L340.0,180.0 L344.0,180.0 L348.0,180.0 L352.0,180.0 L356.0,180.0 L360.0,180.0 L364.0,180.0 L368.0,180.0 L372.0,180.0 L376.0,180.0 L380.0,180.0 L384.0,180.0 L388.0,180.0 L392.0,180.0 L396.0,180.0 L400.0,180.0 L404.0,180.0 L408.0,180.0 L412.0,180.0 L416.0,180.0 L420.0,180.0 L424.0,180.0 L428.0,180.0 L432.0,180.0 L436.0,180.0 L440.0,180.0 L444.0,180.0 L448.0,180.0 L452.0,180.0 L456.0,180.0 L460.0,180.0" fill="none" class="s-red" stroke-width="2.5"/>
<path d="M60.0,180.0 L64.0,180.0 L68.0,180.0 L72.0,180.0 L76.0,180.0 L80.0,180.0 L84.0,180.0 L88.0,180.0 L92.0,180.0 L96.0,180.0 L100.0,180.0 L104.0,180.0 L108.0,180.0 L112.0,180.0 L116.0,180.0 L120.0,180.0 L124.0,180.0 L128.0,180.0 L132.0,180.0 L136.0,180.0 L140.0,180.0 L144.0,180.0 L148.0,180.0 L152.0,180.0 L156.0,180.0 L160.0,180.0 L164.0,180.0 L168.0,180.0 L172.0,180.0 L176.0,180.0 L180.0,180.0 L184.0,180.0 L188.0,180.0 L192.0,179.9 L196.0,179.8 L200.0,179.7 L204.0,179.5 L208.0,179.2 L212.0,178.6 L216.0,177.8 L220.0,176.6 L224.0,174.9 L228.0,172.7 L232.0,169.9 L236.0,166.4 L240.0,162.2 L244.0,157.6 L248.0,152.6 L252.0,147.6 L256.0,142.8 L260.0,138.6 L264.0,135.2 L268.0,132.6 L272.0,130.8 L276.0,129.3 L280.0,127.9 L284.0,125.7 L288.0,122.1 L292.0,116.6 L296.0,108.8 L300.0,99.0 L304.0,87.5 L308.0,75.5 L312.0,64.1 L316.0,54.9 L320.0,49.2 L324.0,47.8 L328.0,51.2 L332.0,59.1 L336.0,70.9 L340.0,85.3 L344.0,101.0 L348.0,116.6 L352.0,131.2 L356.0,143.8 L360.0,154.3 L364.0,162.4 L368.0,168.4 L372.0,172.7 L376.0,175.6 L380.0,177.4 L384.0,178.6 L388.0,179.2 L392.0,179.6 L396.0,179.8 L400.0,179.9 L404.0,180.0 L408.0,180.0 L412.0,180.0 L416.0,180.0 L420.0,180.0 L424.0,180.0 L428.0,180.0 L432.0,180.0 L436.0,180.0 L440.0,180.0 L444.0,180.0 L448.0,180.0 L452.0,180.0 L456.0,180.0 L460.0,180.0" fill="none" class="s-blue" stroke-width="2.5"/>
<text x="157" y="55" text-anchor="middle" font-size="12" class="t-red">Congo red</text>
<text x="324" y="40" text-anchor="middle" font-size="12" class="t-blue">Methylene blue</text>
</svg>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Which transitions are possible in acetone, (CH$_3$)$_2$C=O, and which would you see on a 200 to 800 nm instrument?</p>
<p class="sol">Solution</p>
<ol><li>Electrons available: $\sigma$ (C-C, C-H, C-O), $\pi$ (C=O) and $n$ (O lone pairs).</li>
<li>Possible: $\sigma\rightarrow\sigma^*$, $n\rightarrow\sigma^*$, $\pi\rightarrow\pi^*$, $n\rightarrow\pi^*$.</li>
<li>$\sigma\rightarrow\sigma^*$ (below 150 nm) and $\pi\rightarrow\pi^*$ of isolated C=O (about 190 nm) lie below 200 nm; the $n\rightarrow\pi^*$ band at 279 nm (weak, $\varepsilon \approx 15$) is seen.</li></ol>
<p class="ans">Answer: four types possible; the observable band is $n\rightarrow\pi^*$ at about 279 nm</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Arrange ethene, 1,3-butadiene and 1,3,5-hexatriene in order of increasing $\lambda_{\max}$ and explain. Find the energy of the butadiene transition (217 nm).</p>
<p class="sol">Solution</p>
<ol><li>More conjugation spreads the $\pi$ electrons, raising the HOMO and lowering the LUMO, so the gap shrinks.</li>
<li>Order: ethene (171 nm) &lt; butadiene (217 nm) &lt; hexatriene (258 nm).</li>
<li>$E = 1240/217 = 5.71$ eV $= 5.71\times96.49 = 551$ kJ mol$^{-1}$.</li></ol>
<p class="ans">Answer: ethene &lt; butadiene &lt; hexatriene; 5.71 eV (551 kJ mol$^{-1}$)</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">The $n\rightarrow\pi^*$ band of acetone is at 279 nm in hexane and 264.5 nm in water. Name the shift and explain. By how much does the transition energy change?</p>
<p class="sol">Solution</p>
<ol><li>Shorter wavelength in water: hypsochromic (blue) shift.</li>
<li>Water hydrogen-bonds to the O lone pairs, lowering the energy of the $n$ orbital; the gap to $\pi^*$ grows.</li>
<li>$E = 1240/279 = 4.44$ eV; $1240/264.5 = 4.69$ eV; change $\approx 0.25$ eV (about 24 kJ mol$^{-1}$, close to a hydrogen-bond energy).</li></ol>
<p class="ans">Answer: hypsochromic shift of 14.5 nm; transition energy rises by about 0.25 eV</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">$\beta$-Carotene has $\lambda_{\max} \approx 450$ nm. What colour is it and why does it absorb in the visible?</p>
<p class="sol">Solution</p>
<ol><li>It has 11 conjugated C=C bonds, so the HOMO-LUMO gap is small: $1240/450 = 2.76$ eV.</li>
<li>It absorbs blue light; we see the complementary colour.</li></ol>
<p class="ans">Answer: orange (carrots); extended conjugation brings $\pi\rightarrow\pi^*$ into the visible</p></div>

<h3>Your class slides: ranges, intensity classes and terms</h3>
<div class="tw"><table>
<tr><th>Transition</th><th>Needs</th><th>Region on the slides</th><th>Example</th></tr>
<tr><td>$\sigma\rightarrow\sigma^*$</td><td>single bonds only (C-H, C-C)</td><td>100 to 150 nm (vacuum UV)</td><td>methane, cyclopentane</td></tr>
<tr><td>$n\rightarrow\sigma^*$</td><td>lone pair on N, O, S, halogen</td><td>150 to 250 nm</td><td>methanol, amines, ethers</td></tr>
<tr><td>$\pi\rightarrow\pi^*$</td><td>unsaturation (C=C, aromatic)</td><td>200 to 700 nm (moves up with conjugation)</td><td>ethene, benzene, dyes</td></tr>
<tr><td>$n\rightarrow\pi^*$</td><td>lone pair plus unsaturation (C=O, N=N, NO$_2$)</td><td>250 to 500 nm</td><td>acetone, aldehydes</td></tr>
</table></div>
<p>Energy order: $\sigma\rightarrow\sigma^* > n\rightarrow\sigma^* > \pi\rightarrow\pi^* > n\rightarrow\pi^*$. Intensity classes by molar absorptivity: forbidden $\varepsilon \le 10$; partly allowed 10 to 1000; allowed 1000 to 100 000; highly allowed $\ge$ 100 000 L mol$^{-1}$ cm$^{-1}$. $\varepsilon$ is quoted for one wavelength (normally $\lambda_{\max}$).</p>
<div class="tw"><table>
<tr><th>Class (slides)</th><th>$\varepsilon_{\max}$ (L mol$^{-1}$ cm$^{-1}$)</th><th class="l">Typical example</th></tr>
<tr><td class="r">Forbidden</td><td>$\le 10$</td><td class="l">d-d bands of some metal ions (very pale colours)</td></tr>
<tr><td class="y">Partly allowed</td><td>10 to 1000</td><td class="l">$n\rightarrow\pi^*$ of C=O (acetone, $\varepsilon \approx 15$); keto band 275 nm ($\varepsilon$ = 20)</td></tr>
<tr><td class="g">Allowed</td><td>1000 to 100 000</td><td class="l">$\pi\rightarrow\pi^*$ of dienes, enols (245 nm, $\varepsilon$ = 1800), aromatic rings, most dyes</td></tr>
<tr><td class="b">Highly allowed</td><td>$\ge$ 100 000</td><td class="l">long polyenes ($\beta$-carotene $\approx 1.4\times10^5$), some charge-transfer bands</td></tr>
</table></div>
<div class="wex"><p class="lab">Worked example: energies of the four transitions (click through)</p>
<p class="q">Typical band positions are: methane $\sigma\rightarrow\sigma^*$ 125 nm, methanol $n\rightarrow\sigma^*$ 183 nm, 1,3-butadiene $\pi\rightarrow\pi^*$ 217 nm, acetone $n\rightarrow\pi^*$ 279 nm. Convert each to eV and kJ mol$^{-1}$ and check the energy order.</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Use $E(\text{eV}) = 1240/\lambda(\text{nm})$ and $E(\text{kJ mol}^{-1}) = 96.49\times E(\text{eV})$.</div>
<div class="st">Step 2. $\sigma\rightarrow\sigma^*$: $1240/125 = 9.92$ eV = 957 kJ mol$^{-1}$.</div>
<div class="st">Step 3. $n\rightarrow\sigma^*$: $1240/183 = 6.78$ eV = 654 kJ mol$^{-1}$.</div>
<div class="st">Step 4. $\pi\rightarrow\pi^*$: $1240/217 = 5.71$ eV = 551 kJ mol$^{-1}$.</div>
<div class="st">Step 5. $n\rightarrow\pi^*$: $1240/279 = 4.44$ eV = 429 kJ mol$^{-1}$.</div>
<div class="st">Step 6. Order 9.92 &gt; 6.78 &gt; 5.71 &gt; 4.44 eV confirms $\sigma\sigma^* > n\sigma^* > \pi\pi^* > n\pi^*$. Only the last two (and some $n\sigma^*$) fall above 200 nm, inside an ordinary instrument's range.</div>
</div>
<p class="ans">Answer: 9.92, 6.78, 5.71 and 4.44 eV (957, 654, 551, 429 kJ mol$^{-1}$)</p></div>
<div class="box def"><p class="t">Terms (slide definitions)</p>
<ul>
<li><b>Chromophore</b> (chroma = colour, phoros = bearer): an isolated covalently unsaturated group that absorbs in the UV or visible: C=C, C=O, N=N, NO$_2$.</li>
<li><b>Auxochrome</b> (auxo = increase): a group attached to a chromophore that modifies its absorption (usually red shift and more intensity): -OH, -NH$_2$, -NR$_2$, -COOH, -SO$_3$H. They carry lone pairs that conjugate with the chromophore.</li>
<li><b>Chromogen</b> = chromophore + auxochrome together (the coloured molecule).</li>
<li>Bathochromic (red) shift: to longer $\lambda$ (auxochrome, conjugation, solvent change). Hypsochromic (blue) shift: to shorter $\lambda$ (loss of conjugation, solvent polarity). Hyperchromic: higher $\varepsilon$. Hypochromic: lower $\varepsilon$ (e.g. a group that twists the molecule out of plane).</li>
</ul></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">What electronic transitions are possible in (a) cyclopentane, (b) acetaldehyde, (c) dimethyl ether, (d) triethylamine, (e) cyclohexene?</p>
<p class="sol">Solution</p>
<ol><li>List the electron types in each molecule: $\sigma$ always; $n$ if there is an O, N, S or halogen lone pair; $\pi$ if there is a multiple bond.</li>
<li>(a) Cyclopentane, C$_5$H$_{10}$: only $\sigma$ bonds, so only $\sigma\rightarrow\sigma^*$ (below 150 nm; transparent in the normal UV, which is why alkanes are UV solvents).</li>
<li>(b) Acetaldehyde, CH$_3$CHO: $\sigma$, $\pi$ (C=O) and $n$ (O): $\sigma\rightarrow\sigma^*$, $n\rightarrow\sigma^*$, $\pi\rightarrow\pi^*$ and $n\rightarrow\pi^*$ (the weak $n\rightarrow\pi^*$ band near 290 nm is the one seen in an ordinary spectrum).</li>
<li>(c) Dimethyl ether, CH$_3$OCH$_3$: $\sigma$ and $n$ (O), no $\pi$: $\sigma\rightarrow\sigma^*$ and $n\rightarrow\sigma^*$.</li>
<li>(d) Triethylamine, (C$_2$H$_5$)$_3$N: $\sigma$ and $n$ (N): $\sigma\rightarrow\sigma^*$ and $n\rightarrow\sigma^*$ (near 200 nm).</li>
<li>(e) Cyclohexene: $\sigma$ and an isolated C=C $\pi$, no lone pair: $\sigma\rightarrow\sigma^*$ and $\pi\rightarrow\pi^*$ (near 180 nm).</li></ol>
<p class="ans">Answer: (a) $\sigma\sigma^*$; (b) all four; (c) and (d) $\sigma\sigma^*$, $n\sigma^*$; (e) $\sigma\sigma^*$, $\pi\pi^*$</p></div>

<div class="wex"><p class="lab">Worked example 6 (CAT-2 B1 2026-27, Q5a; also on your class slides)</p>
<p class="q">Using Congo red and methylene blue, compare their absorption and explain their intense colours in terms of chromophores, auxochromes, conjugation and transitions.</p>
<p class="sol">Solution</p>
<ol><li>Principle: UV-Vis spectroscopy; a molecule absorbs the photon whose energy matches the HOMO to LUMO gap; we see the <b>complementary</b> colour of the light absorbed.</li>
<li>Congo red: a bis-azo dye; chromophores are two -N=N- groups joined through a biphenyl unit to naphthalene rings; auxochromes -NH$_2$ (and -SO$_3^-$). The long conjugated path lowers the $\pi\rightarrow\pi^*$ gap so $\lambda_{\max} \approx 500$ nm (blue-green absorbed): it looks red.</li>
<li>Methylene blue: a phenothiazinium cation; the chromophore is the fused ring system with C=N$^+$ and C=S$^+$ character; two -N(CH$_3$)$_2$ auxochromes push electron density into it. Even more delocalised, so absorption is at 600 to 700 nm ($\lambda_{\max}$ about 664 nm, orange-red absorbed): it looks blue.</li>
<li>Both bands are allowed $\pi\rightarrow\pi^*$ transitions with $\varepsilon$ of the order of $10^4$ to $10^5$ L mol$^{-1}$ cm$^{-1}$, which is why both dyes are intensely coloured even at micromolar concentrations. More conjugation and stronger donor auxochromes = bathochromic shift (methylene blue absorbs further to the red than Congo red).</li></ol>
<p class="ans">Answer: Congo red absorbs near 500 nm (appears red); methylene blue absorbs 600 to 700 nm (appears blue); both by intense $\pi\rightarrow\pi^*$ transitions of long conjugated chromophores carrying auxochromes</p></div>

<div class="wex"><p class="lab">Worked example 7 (CAT-2 G1 2025-26, Q4)</p>
<p class="q">Explain why benzene is colourless, nitrobenzene is pale yellow and 4-nitrophenol is intense yellow.</p>
<p class="sol">Solution</p>
<ol><li>Benzene: only the aromatic $\pi\rightarrow\pi^*$ bands (strong near 204 nm, weak B band near 255 nm). Nothing above 400 nm is absorbed, so it is colourless.</li>
<li>Nitrobenzene: the -NO$_2$ chromophore conjugates with the ring, which red-shifts the $\pi\rightarrow\pi^*$ band (to about 250 to 270 nm) and adds a weak $n\rightarrow\pi^*$ band of the NO$_2$ lone pairs near 330 nm whose tail reaches the violet; a little violet light is absorbed, so it looks pale yellow.</li>
<li>4-Nitrophenol: an -OH auxochrome (donor, lone pairs) sits para to the -NO$_2$ acceptor. This push-pull arrangement gives an intramolecular charge-transfer $\pi\rightarrow\pi^*$ band near 320 nm that tails strongly into the visible (in base the phenolate absorbs near 400 nm); violet-blue is absorbed, so the compound is intense yellow (bathochromic plus hyperchromic shift).</li></ol>
<p class="ans">Answer: colour appears as conjugation and donor-acceptor substitution push $\lambda_{\max}$ towards the visible: benzene &lt; nitrobenzene &lt; 4-nitrophenol</p></div>

<div class="wex"><p class="lab">Worked example 8 (slide question type: chromophore or auxochrome?)</p>
<p class="q">Classify each group as chromophore or auxochrome: -NO$_2$, -OH, &gt;C=O, -NH$_2$, -N=N-, -OCH$_3$, &gt;C=C&lt;, -Cl, -SO$_3$H.</p>
<p class="sol">Solution</p>
<ol><li>Rule: a chromophore is an <b>unsaturated</b> group that absorbs by itself ($\pi$ electrons, often with $n$); an auxochrome is a <b>saturated</b> group with lone pairs that does not absorb above 200 nm alone but modifies a chromophore.</li>
<li>Chromophores: -NO$_2$, &gt;C=O, -N=N-, &gt;C=C&lt;.</li>
<li>Auxochromes: -OH, -NH$_2$, -OCH$_3$, -Cl, and -SO$_3$H (listed as an auxochrome on your slides; it mainly makes dyes water-soluble).</li></ol>
<p class="ans">Answer: chromophores -NO$_2$, C=O, N=N, C=C; auxochromes -OH, -NH$_2$, -OCH$_3$, -Cl, -SO$_3$H</p></div>

<div class="wex"><p class="lab">Worked example 9</p>
<p class="q">trans-Stilbene absorbs at about 295 nm ($\varepsilon \approx 2.9\times10^4$) and cis-stilbene at about 280 nm ($\varepsilon \approx 1.05\times10^4$). Explain, and name the shifts on going from trans to cis.</p>
<p class="sol">Solution</p>
<ol><li>In the trans isomer the two phenyl rings and the C=C lie in one plane, so the $\pi$ system is fully conjugated: smaller HOMO-LUMO gap, longer $\lambda_{\max}$, larger transition probability.</li>
<li>In the cis isomer the rings clash (steric hindrance) and twist out of plane; conjugation is reduced.</li>
<li>trans to cis: $\lambda_{\max}$ falls (hypsochromic) and $\varepsilon$ falls (hypochromic).</li></ol>
<p class="ans">Answer: trans absorbs at longer $\lambda$ with higher $\varepsilon$ (slide rule); cis shows a hypsochromic and hypochromic shift</p></div>

<div class="wex"><p class="lab">Worked example 10</p>
<p class="q">In each pair, which absorbs at longer wavelength? (a) ethene / 1,3-butadiene; (b) benzene / aniline; (c) aniline in water / aniline in dilute HCl; (d) phenol / sodium phenoxide; (e) acetone in hexane / acetone in water.</p>
<p class="sol">Solution</p>
<ol><li>(a) Butadiene (217 vs 171 nm): extra conjugation.</li>
<li>(b) Aniline (about 280 vs 255 nm): -NH$_2$ auxochrome lone pair conjugates with the ring.</li>
<li>(c) Aniline in water: in acid it becomes C$_6$H$_5$NH$_3^+$, the lone pair is used to bond H$^+$, so the spectrum moves back to benzene-like (blue shift).</li>
<li>(d) Phenoxide: the negative O has an extra lone pair to conjugate (red shift).</li>
<li>(e) Acetone in hexane (279 nm): in water the $n$ electrons are hydrogen-bonded and lowered, so $n\rightarrow\pi^*$ moves to 264.5 nm.</li></ol>
<p class="ans">Answer: butadiene, aniline, aniline (neutral), phenoxide, acetone in hexane</p></div>

<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. Which transitions are possible in methylamine, CH$_3$NH$_2$? Which is seen near 215 nm?</button><div hidden><p>$\sigma$ and $n$ (N lone pair), no $\pi$: $\sigma\rightarrow\sigma^*$ and $n\rightarrow\sigma^*$. The band near 215 nm is $n\rightarrow\sigma^*$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. A compound shows no absorption above 200 nm. What can you conclude?</button><div hidden><p>It has no conjugated chromophore, no aldehyde or ketone C=O and no benzene ring (slide rule). It may be an alkane, alcohol, ether or amine (only $\sigma\sigma^*$ and $n\sigma^*$, below or near 200 nm).</p></div></div>
<div class="reveal"><button type="button" class="btn">Q3. A dye absorbs strongly at 610 nm. Predict its colour and the energy gap.</button><div hidden><p>It absorbs orange light, so it looks blue (greenish-blue). $\Delta E = 1240/610 = 2.03$ eV.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q4. Why is the $n\rightarrow\pi^*$ band blue-shifted in ethanol but the $\pi\rightarrow\pi^*$ band red-shifted?</button><div hidden><p>Ethanol hydrogen-bonds to the lone pairs, lowering the $n$ level more than $\pi^*$: the $n\pi^*$ gap grows (blue shift). For $\pi\rightarrow\pi^*$ the excited state is more polar than the ground state, so a polar solvent stabilises $\pi^*$ more: the gap shrinks (red shift).</p></div></div>

<div class="box danger"><p class="t">Slide check</p>
<p>The slide's hyperchromic example mixes two things: "B-band shifts from 275 to 262 m$\mu$" is a <b>wavelength</b> (hypsochromic) shift, while the rise of $\varepsilon_{\max}$ from 2750 (pyridine) to 3560 (2-methylpyridine) is the hyperchromic effect. m$\mu$ is the old name for nm.</p></div>


<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying auxochromes absorb light themselves. They modify a chromophore's absorption.</li>
<li>Mixing up the shift names: <b>batho</b> = longer (red), <b>hypso</b> = shorter (blue); <b>hyper/hypo</b> refer to intensity, not position.</li>
<li>Calling $n\rightarrow\pi^*$ strong. It is symmetry-forbidden and weak ($\varepsilon$ 10 to 100).</li>
<li>Saying the colour seen is the colour absorbed. We see the complementary colour.</li>
</ul></div>

<div class="box exam"><p class="t">Asked in CAT-2 B1 2026-27, CAT-2 G1 2025-26, FAT F1 2025-26 and FAT G1 2025-26</p>
<p>Questions on this lesson come as "explain the principle + transitions with a diagram" (FAT F1 Q11a, FAT G1 Q4) or "explain the colour of these compounds" (CAT-2 B1 Q5a, CAT-2 G1 Q4). Always draw the MO ladder with four arrows, write the energy order, give one example with $\lambda$ for each, and finish with "we see the complementary colour".</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Energy order of the four transitions</div><div class="bk">$\sigma\rightarrow\sigma^* > n\rightarrow\sigma^* > \pi\rightarrow\pi^* > n\rightarrow\pi^*$</div></div>
<div class="flip"><div class="fr">$\sigma\rightarrow\sigma^*$: where and in what?</div><div class="bk">100 to 150 nm (vacuum UV), saturated compounds such as methane and cyclopentane.</div></div>
<div class="flip"><div class="fr">$n\rightarrow\pi^*$: strong or weak?</div><div class="bk">Weak, partly forbidden ($\varepsilon$ about 10 to 100); C=O near 280 nm.</div></div>
<div class="flip"><div class="fr">Chromophore vs auxochrome</div><div class="bk">Chromophore: unsaturated group that absorbs (C=C, C=O, N=N, NO$_2$). Auxochrome: lone-pair group that modifies it (-OH, -NH$_2$, -NR$_2$).</div></div>
<div class="flip"><div class="fr">Chromogen</div><div class="bk">Chromophore plus auxochrome together: the coloured compound.</div></div>
<div class="flip"><div class="fr">Bathochromic vs hyperchromic</div><div class="bk">Bathochromic: $\lambda_{\max}$ to longer wavelength (red shift). Hyperchromic: $\varepsilon$ increases.</div></div>
<div class="flip"><div class="fr">Effect of a polar solvent on $n\rightarrow\pi^*$</div><div class="bk">Blue (hypsochromic) shift: H-bonding lowers the n level.</div></div>
<div class="flip"><div class="fr">Why is methylene blue blue?</div><div class="bk">It absorbs orange-red light (600 to 700 nm, $\lambda_{\max}$ about 664 nm); we see the complement, blue.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`The highest-energy electronic transition is`, o: [String.raw`$n\rightarrow\pi^*$`, String.raw`$\pi\rightarrow\pi^*$`, String.raw`$n\rightarrow\sigma^*$`, String.raw`$\sigma\rightarrow\sigma^*$`], a: 3, w: 'Sigma bonding orbitals are lowest and sigma-star highest, so this gap is largest (below 150 nm). n to pi-star is the lowest-energy of the four.'},
    {q: String.raw`A shift of $\lambda_{\max}$ to longer wavelength is called`, o: ['hypsochromic', 'bathochromic', 'hyperchromic', 'hypochromic'], a: 1, w: 'Bathochromic = red shift. Hypsochromic is the blue shift; hyper- and hypochromic describe intensity, not position.'},
    {q: 'Which is an auxochrome?', o: ['C=O', 'N=N', String.raw`–NH$_2$`, 'C=C'], a: 2, w: 'The amino group is saturated with a lone pair; it intensifies and red-shifts a chromophore. C=O, N=N and C=C are unsaturated chromophores.'},
    {q: 'Hexane is a good solvent for UV spectra because', o: ['it absorbs strongly at 250 nm', 'it has only sigma bonds and does not absorb above about 200 nm', 'it is coloured', 'it hydrogen bonds'], a: 1, w: 'Only sigma to sigma-star transitions, below the usual range, so it is transparent. A solvent that absorbed or was coloured would hide the sample; hexane cannot hydrogen bond.'},
    {q: String.raw`Weak bands of $\varepsilon$ about 10 to 100 near 280 nm in a ketone are due to`, o: [String.raw`$\pi\rightarrow\pi^*$`, String.raw`$n\rightarrow\pi^*$`, String.raw`$\sigma\rightarrow\sigma^*$`, 'charge transfer'], a: 1, w: 'The n to pi-star transition of C=O is symmetry-forbidden, hence weak. Pi to pi-star and charge-transfer bands are strong; sigma to sigma-star lies below 150 nm.'},
    {q: 'Increasing conjugation in a polyene causes', o: ['blue shift and lower intensity', 'red shift and higher intensity', 'no change', 'disappearance of the band'], a: 1, w: 'Smaller HOMO-LUMO gap and a longer chromophore: bathochromic and hyperchromic (ethene 171, butadiene 217, hexatriene 258 nm).'},
    {q: 'A solution absorbing strongly near 520 nm (green) appears', o: ['green', 'red-purple', 'yellow', 'blue'], a: 1, w: 'The transmitted light is the complement of green, i.e. red-purple. We never see the colour that is absorbed.'},
    {q: String.raw`According to your slides, a band with $\varepsilon_{\max}$ = 15 000 L mol$^{-1}$ cm$^{-1}$ is`, o: ['forbidden', 'partly allowed', 'allowed', 'highly allowed'], a: 2, w: 'Allowed is 1000 to 100 000. Forbidden is up to 10, partly allowed 10 to 1000, highly allowed above 100 000.'},
    {q: 'Which transitions are possible in dimethyl ether, CH3OCH3?', o: [String.raw`$\sigma\rightarrow\sigma^*$ only`, String.raw`$\sigma\rightarrow\sigma^*$ and $n\rightarrow\sigma^*$`, String.raw`$\pi\rightarrow\pi^*$ and $n\rightarrow\pi^*$`, 'all four'], a: 1, w: 'It has sigma bonds and O lone pairs but no pi bond, so no pi or pi-star orbitals are involved.'},
    {q: 'Cyclohexene (no heteroatom) can show', o: [String.raw`$\sigma\rightarrow\sigma^*$ and $\pi\rightarrow\pi^*$`, String.raw`$n\rightarrow\pi^*$ only`, String.raw`$n\rightarrow\sigma^*$ and $\pi\rightarrow\pi^*$`, String.raw`$\sigma\rightarrow\sigma^*$ only`], a: 0, w: 'It has sigma bonds and one isolated C=C pi bond but no lone pair, so any option with n is impossible.'},
    {q: 'The term chromogen means', o: ['a colourless solvent', 'a chromophore together with its auxochromes', 'a group that only increases intensity', 'the detector of a spectrometer'], a: 1, w: 'Slides: chromogen = chromophore + auxochrome, i.e. the coloured compound. A group that only raises intensity is described by the hyperchromic effect.'},
    {q: 'Compared with cis-stilbene, trans-stilbene absorbs at', o: ['shorter wavelength, lower intensity', 'longer wavelength, higher intensity', 'the same wavelength', 'longer wavelength, lower intensity'], a: 1, w: 'The trans isomer is planar and better conjugated, so its band is red-shifted and stronger (about 295 vs 280 nm).'},
    {q: String.raw`Spot the error: "A hyperchromic shift moves $\lambda_{\max}$ to longer wavelength."`, o: ['Correct as stated', 'Wrong: hyperchromic means higher intensity; longer wavelength is bathochromic', 'Wrong: it means shorter wavelength', 'Wrong: it means lower intensity'], a: 1, w: 'Hyper/hypo describe the height of the band (epsilon); batho/hypso describe its position.'},
    {q: 'Acetone absorbs at 279 nm in hexane and 264.5 nm in water. This is a', o: ['bathochromic shift of an n to pi-star band', 'hypsochromic shift of an n to pi-star band', 'hyperchromic shift', 'pi to pi-star red shift'], a: 1, w: 'Shorter wavelength in water: blue (hypsochromic) shift, because hydrogen bonding lowers the n orbital. The band is the weak n to pi-star of C=O.'}
  ],

  exam: [
    {q: 'Explain the principle of UV-Visible spectroscopy. Discuss the different types of electronic transitions with suitable examples, an energy diagram and their relative intensities.', m: 10, ans: String.raw`<p><b>Principle:</b> molecules absorb UV (200 to 400 nm) or visible (400 to 800 nm) radiation when $h\nu$ matches the energy difference between an occupied and an unoccupied MO; an electron is promoted from the ground to an excited electronic state. Absorbance is plotted against wavelength; bands are broad because vibrational and rotational levels accompany the electronic change. $\lambda_{\max}$ indicates the chromophore; intensity follows Beer-Lambert law.</p>
<p><b>Energy diagram:</b> levels in order $\sigma \lt \pi \lt n \lt \pi^* \lt \sigma^*$ with arrows for four transitions.</p>
<ul><li>$\sigma\rightarrow\sigma^*$: saturated compounds, below 150 nm (methane 125 nm); vacuum UV; not observed in ordinary instruments.</li>
<li>$n\rightarrow\sigma^*$: compounds with heteroatom lone pairs, 150 to 250 nm (CH$_3$OH 183 nm, CH$_3$NH$_2$ about 215 nm); moderate intensity.</li>
<li>$\pi\rightarrow\pi^*$: alkenes, alkynes, carbonyls, aromatics; isolated C=C 171 nm, conjugated dienes 217 nm and beyond; allowed, $\varepsilon$ $10^3$ to $10^5$.</li>
<li>$n\rightarrow\pi^*$: C=O, N=O, N=N; lowest energy, 270 to 350 nm (acetone 279 nm); forbidden, $\varepsilon$ 10 to 100.</li></ul>
<p>Energy order: $\sigma\rightarrow\sigma^* \gt n\rightarrow\sigma^* \gt \pi\rightarrow\pi^* \gt n\rightarrow\pi^*$.</p>`},
    {q: 'Define chromophore, auxochrome, bathochromic, hypsochromic, hyperchromic and hypochromic shifts with examples. Explain the effect of conjugation and of solvent polarity on $\lambda_{\max}$.', m: 10, ans: String.raw`<p><b>Chromophore:</b> group causing absorption (C=C, C=O, NO$_2$, N=N, benzene ring). <b>Auxochrome:</b> lone-pair group (–OH, –NH$_2$, –OCH$_3$, –Cl) that, attached to a chromophore, increases $\lambda_{\max}$ and intensity (benzene 255 nm, aniline about 280 nm).</p>
<p><b>Bathochromic:</b> shift to longer $\lambda$ (conjugation, auxochromes, phenol to phenoxide). <b>Hypsochromic:</b> shift to shorter $\lambda$ (aniline in acid, n to pi-star in polar solvent). <b>Hyperchromic:</b> increase in $\varepsilon$. <b>Hypochromic:</b> decrease in $\varepsilon$ (e.g. loss of coplanarity in biphenyls).</p>
<p><b>Conjugation:</b> delocalisation raises the HOMO and lowers the LUMO; the gap shrinks, so $\lambda_{\max}$ increases with each added double bond: ethene 171, butadiene 217, hexatriene 258 nm; $\beta$-carotene 450 nm (coloured).</p>
<p><b>Solvent:</b> polar protic solvents hydrogen-bond to lone pairs, lowering the n level: $n\rightarrow\pi^*$ shows a blue shift (acetone 279 nm in hexane, 264.5 nm in water); $\pi\rightarrow\pi^*$ shows a small red shift because the polar $\pi^*$ excited state is stabilised.</p>`},
    {q: 'A compound shows $\lambda_{\max}$ at 310 nm. Calculate the energy of the transition in eV and kJ mol$^{-1}$, and suggest the type of transition if $\varepsilon_{\max} = 20$ L mol$^{-1}$ cm$^{-1}$.', m: 4, ans: String.raw`<p>$E = 1240/310 = 4.00$ eV $= 4.00\times96.49 = 386$ kJ mol$^{-1}$.</p><p>Very low intensity ($\varepsilon = 20$) at this wavelength indicates a forbidden $n\rightarrow\pi^*$ transition, typically of a carbonyl group.</p>`},
    {q: String.raw`(CAT-2 B1 2026-27, Q5a, 5 marks) A series of organic compounds show different absorption with EMR. Explain the principle of the appropriate spectroscopy. Using Congo red and methylene blue, compare their absorption patterns and account for their colours in terms of chromophores, auxochromes, conjugation and electronic transitions.`, m: 5, ans: String.raw`<p><b>Principle:</b> UV-Visible spectroscopy (200 to 800 nm). A photon is absorbed when $h\nu = \Delta E$ between an occupied and an empty MO (HOMO to LUMO); valence electrons are promoted; $A = \varepsilon cl$ relates absorbance to concentration. The observed colour is the complement of the absorbed colour.</p>
<p><b>Congo red:</b> bis-azo dye, chromophores -N=N- linked through biphenyl to naphthalene rings, auxochromes -NH$_2$/-SO$_3^-$; long conjugation gives a $\pi\rightarrow\pi^*$ band near 500 nm (absorbs blue-green) so it appears red.</p>
<p><b>Methylene blue:</b> phenothiazinium dye; fused ring chromophore with two -N(CH$_3$)$_2$ donor auxochromes; more extended delocalisation and a cationic push-pull system put $\lambda_{\max}$ at about 664 nm (absorbs orange-red) so it appears blue.</p>
<p>Both bands are allowed $\pi\rightarrow\pi^*$ ($\varepsilon \sim 10^4$ to $10^5$), hence intense colours; greater conjugation and stronger auxochromes cause a bathochromic and hyperchromic shift.</p>`},
    {q: String.raw`(CAT-2 G1 2025-26, Q4, 10 marks) Explain the working principle of the spectroscopy that uses EMR of 200 to 800 nm, with a neat sketch. Account for the colour difference of benzene (colourless), nitrobenzene (yellow) and 4-nitrophenol (intense yellow) from molecular structure and substituent effects.`, m: 10, ans: String.raw`<p><b>Principle (4 marks):</b> UV-Visible absorption spectroscopy. Valence electrons ($\sigma$, $\pi$, $n$) are promoted to $\sigma^*$ or $\pi^*$ when $h\nu = \Delta E$. Energy order $\sigma\sigma^* > n\sigma^* > \pi\pi^* > n\pi^*$. The spectrum ($A$ vs $\lambda$) is characterised by $\lambda_{\max}$ and $\varepsilon_{\max}$; Beer-Lambert law $A = \log(I_0/I) = \varepsilon c l$ gives concentration.</p>
<p><b>Sketch (2 marks):</b> source (D$_2$ lamp for UV, W lamp for visible) $\rightarrow$ monochromator $\rightarrow$ beam splitter $\rightarrow$ sample and reference quartz cells $\rightarrow$ detector (PMT/photodiode) $\rightarrow$ readout.</p>
<p><b>Colour (4 marks):</b> benzene absorbs only below about 260 nm ($\pi\rightarrow\pi^*$, 204 and 255 nm): colourless. In nitrobenzene the NO$_2$ chromophore conjugates with the ring (red shift of $\pi\pi^*$ to about 260 nm) and its weak $n\rightarrow\pi^*$ band tails into the violet: pale yellow. In 4-nitrophenol the -OH auxochrome (donor) is para to -NO$_2$ (acceptor); the charge-transfer $\pi\rightarrow\pi^*$ band moves to about 320 nm (about 400 nm for the phenolate) and tails strongly into the visible, absorbing violet-blue: intense yellow. Order of $\lambda_{\max}$: benzene &lt; nitrobenzene &lt; 4-nitrophenol (bathochromic and hyperchromic shifts).</p>`},
    {q: String.raw`(FAT F1 2025-26, Q11a, 5 marks) Explain the various transitions occurring in UV-Visible electronic spectroscopy with proper illustration and examples.`, m: 5, ans: String.raw`<p>Draw the MO energy ladder $\sigma < \pi < n < \pi^* < \sigma^*$ with four arrows.</p>
<p>(1) $\sigma\rightarrow\sigma^*$: highest energy, 100 to 150 nm, saturated hydrocarbons (methane, cyclohexane). (2) $n\rightarrow\sigma^*$: 150 to 250 nm, molecules with lone pairs (CH$_3$OH, CH$_3$NH$_2$, CH$_3$Cl). (3) $\pi\rightarrow\pi^*$: 200 to 700 nm depending on conjugation, strong ($\varepsilon > 10^4$): ethene 171 nm, butadiene 217 nm, benzene 255 nm. (4) $n\rightarrow\pi^*$: lowest energy, 250 to 500 nm, weak and partly forbidden ($\varepsilon$ 10 to 100): acetone about 280 nm. Order of energy: $\sigma\sigma^* > n\sigma^* > \pi\pi^* > n\pi^*$.</p>`},
    {q: String.raw`Predict the electronic transitions and arrange in order of increasing $\lambda_{\max}$: n-hexane, acetone, 1,3-butadiene, $\beta$-carotene. Which of them is coloured, and why? Calculate the HOMO-LUMO gap (eV) for the coloured one ($\lambda_{\max}$ = 450 nm).`, m: 6, ans: String.raw`<p><b>Transitions (2):</b> n-hexane: only $\sigma\rightarrow\sigma^*$ (below 150 nm). Acetone: $\sigma\sigma^*$, $n\sigma^*$, $\pi\pi^*$ (about 190 nm) and the weak $n\rightarrow\pi^*$ at 279 nm. 1,3-Butadiene: $\sigma\sigma^*$ and conjugated $\pi\rightarrow\pi^*$ at 217 nm. $\beta$-Carotene: 11 conjugated C=C, $\pi\rightarrow\pi^*$ at about 450 nm.</p>
<p><b>Order of longest-wavelength band (2):</b> hexane (&lt;150) &lt; butadiene (217) &lt; acetone (279, $n\pi^*$) &lt; $\beta$-carotene (450 nm).</p>
<p><b>Colour (2):</b> only $\beta$-carotene absorbs in the visible (blue, 450 nm) because extended conjugation shrinks the gap; it looks orange. Gap $= 1240/450 = 2.76$ eV (266 kJ mol$^{-1}$).</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-3',
  mod: 4,
  title: 'Beer-Lambert law and numericals',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">The more absorbing molecules light meets, the less comes out. The Beer-Lambert law turns that idea into $A = \varepsilon bc$, the most used equation in analytical chemistry and a certain CAT/FAT numerical.</p>

<svg viewBox="0 0 520 180" class="fig" role="img" aria-label="Monochromatic light of intensity I0 passes through a cuvette of path length b containing absorbing molecules at concentration c and leaves with lower intensity I">
<line x1="20" y1="80" x2="140" y2="80" class="s-blue" stroke-width="12"/>
<polygon points="160,80 138,64 138,96" class="d-blue"/>
<text x="70" y="58" text-anchor="middle" font-size="14" class="t-blue">I₀</text>
<rect x="165" y="30" width="150" height="110" rx="4" class="s-gray f-bg" stroke-width="2"/>
<rect x="172" y="44" width="136" height="90" class="f-amber"/>
<line x1="172" y1="80" x2="215" y2="80" class="s-blue" stroke-width="10" opacity="0.55"/>
<line x1="215" y1="80" x2="262" y2="80" class="s-blue" stroke-width="7" opacity="0.55"/>
<line x1="262" y1="80" x2="308" y2="80" class="s-blue" stroke-width="4.5" opacity="0.55"/>
<circle cx="190" cy="58" r="4" class="d-amber"/><circle cx="230" cy="104" r="4" class="d-amber"/><circle cx="252" cy="56" r="4" class="d-amber"/><circle cx="282" cy="110" r="4" class="d-amber"/><circle cx="205" cy="118" r="4" class="d-amber"/><circle cx="296" cy="60" r="4" class="d-amber"/>
<text x="240" y="130" text-anchor="middle" font-size="10" class="t-amber">absorbing molecules, conc. c</text>
<line x1="320" y1="80" x2="428" y2="80" class="s-blue" stroke-width="4"/>
<polygon points="444,80 428,72 428,88" class="d-blue"/>
<text x="385" y="64" text-anchor="middle" font-size="14" class="t-blue">I</text>
<rect x="450" y="55" width="58" height="50" rx="5" class="s-green f-green" stroke-width="2"/>
<text x="479" y="84" text-anchor="middle" font-size="10" class="t-green">detector</text>
<line x1="170" y1="155" x2="310" y2="155" stroke="currentColor" stroke-width="1.2"/>
<polygon points="165,155 175,150 175,160" fill="currentColor"/><polygon points="315,155 305,150 305,160" fill="currentColor"/>
<text x="240" y="174" text-anchor="middle" font-size="11" fill="currentColor">path length b (cm)</text>
<text x="420" y="150" text-anchor="middle" font-size="13" class="t-acc">A = log(I₀/I) = εbc</text>
</svg>
<h2>1. Transmittance and absorbance</h2>
<p>Light of intensity $I_0$ enters a solution; intensity $I$ leaves. </p>
<div class="box def"><p class="t">Definitions (class slides)</p>
<p>The <b>Beer-Lambert (Beer-Lambert-Bouguer) law</b> combines the work of Bouguer, Lambert and Beer (1729 to 1852): at a fixed wavelength, absorbance is proportional to the concentration of absorbing molecules and to the path length of light through the sample. Slide notation: $A = arepsilon LC$ with $A = \log_{10}(I_0/I)$, $L$ in cm, $C$ in mol L$^{-1}$, $arepsilon$ = molar absorptivity (L mol$^{-1}$ cm$^{-1}$). It applies to all forms of EMR, not just visible light.</p></div>
<div class="box formula"><p class="t">Key formulas</p>
$$T = \frac{I}{I_0},\qquad \%T = 100\,T,\qquad A = \log_{10}\frac{I_0}{I} = -\log_{10} T = 2 - \log_{10}(\%T)$$
$$\textbf{Beer-Lambert law: } A = \varepsilon\, b\, c$$
<p>$\varepsilon$ = molar absorptivity (L mol$^{-1}$ cm$^{-1}$), $b$ = path length (cm), $c$ = concentration (mol L$^{-1}$). $A$ has no unit. If $c$ is in g L$^{-1}$ we write $A = abc$ with absorptivity $a$ (L g$^{-1}$ cm$^{-1}$); $\varepsilon = a\times M$.</p>
$$\text{Mixtures (additivity): } A_{\text{total}} = b(\varepsilon_1 c_1 + \varepsilon_2 c_2 + \dots)$$</div>

<h2>2. Derivation (click through)</h2>
<div class="steps">
<div class="st">Step 1 (Lambert, path length). Each thin layer $db$ absorbs the same fraction of the light entering it: $-\dfrac{dI}{db} = k_1 I$.</div>
<div class="st">Step 2 (Beer, concentration). The fraction absorbed is also proportional to the number of absorbing molecules met, i.e. to $c$: combine as $-\dfrac{dI}{db} = k\,c\,I$.</div>
<div class="st">Step 3. Separate variables: $\dfrac{dI}{I} = -kc\,db$. Integrate from $b = 0$ (intensity $I_0$) to $b$ (intensity $I$): $\displaystyle\int_{I_0}^{I}\frac{dI}{I} = -kc\int_0^b db$.</div>
<div class="st">Step 4. $\ln\dfrac{I}{I_0} = -kcb$, i.e. $\ln\dfrac{I_0}{I} = kcb$, so $I = I_0e^{-kcb}$ (exponential fall of intensity).</div>
<div class="st">Step 5. Change to base 10 ($\ln x = 2.303\log x$): $\log\dfrac{I_0}{I} = \dfrac{k}{2.303}\,cb$. Define $A = \log(I_0/I)$ and $\varepsilon = k/2.303$: $A = \varepsilon bc$.</div>
</div>
<p>Consequences: $A$ is linear in $c$ (calibration plot of $A$ vs $c$ is a straight line through the origin, slope $\varepsilon b$), while $T$ falls exponentially. $A = 1$ means 90 % of the light is absorbed; $A = 2$ means 99 %. The most precise readings lie between about $A = 0.2$ and $0.8$.</p>
<svg viewBox="0 0 520 195" class="fig" role="img" aria-label="Transmittance falls exponentially with concentration while absorbance rises in a straight line">
<text x="135" y="14" text-anchor="middle" font-size="12" class="t-blue">%T falls exponentially</text>
<line x1="40" y1="160" x2="232" y2="160" stroke="currentColor" stroke-width="1.2"/>
<line x1="40" y1="160" x2="40" y2="22" stroke="currentColor" stroke-width="1.2"/>
<path d="M40.0,30.0 L44.0,36.1 L48.0,41.9 L52.0,47.4 L56.0,52.7 L60.0,57.7 L64.0,62.5 L68.0,67.1 L72.0,71.5 L76.0,75.6 L80.0,79.6 L84.0,83.3 L88.0,86.9 L92.0,90.3 L96.0,93.6 L100.0,96.7 L104.0,99.7 L108.0,102.5 L112.0,105.2 L116.0,107.8 L120.0,110.2 L124.0,112.6 L128.0,114.8 L132.0,116.9 L136.0,118.9 L140.0,120.8 L144.0,122.7 L148.0,124.4 L152.0,126.1 L156.0,127.7 L160.0,129.2 L164.0,130.6 L168.0,132.0 L172.0,133.3 L176.0,134.6 L180.0,135.8 L184.0,136.9 L188.0,138.0 L192.0,139.0 L196.0,140.0 L200.0,140.9 L204.0,141.8 L208.0,142.7 L212.0,143.5 L216.0,144.3 L220.0,145.0 L224.0,145.7 L228.0,146.4" fill="none" class="s-blue" stroke-width="2.5"/>
<text x="232" y="176" text-anchor="end" font-size="11" fill="currentColor">c →</text>
<text x="34" y="30" text-anchor="end" font-size="11" fill="currentColor">%T</text>
<text x="395" y="14" text-anchor="middle" font-size="12" class="t-green">A rises linearly (slope εb)</text>
<line x1="300" y1="160" x2="492" y2="160" stroke="currentColor" stroke-width="1.2"/>
<line x1="300" y1="160" x2="300" y2="22" stroke="currentColor" stroke-width="1.2"/>
<line x1="300" y1="160" x2="485" y2="32" class="s-green" stroke-width="2.5"/>
<text x="492" y="176" text-anchor="end" font-size="11" fill="currentColor">c →</text>
<text x="294" y="30" text-anchor="end" font-size="11" fill="currentColor">A</text>
<text x="135" y="190" text-anchor="middle" font-size="10" class="t-mute">equal steps in c multiply T by the same factor</text>
<text x="395" y="190" text-anchor="middle" font-size="10" class="t-mute">this is why we plot A, not T</text>
</svg>
<div class="tw"><table>
<tr><th>A</th><th>T</th><th>%T</th><th>% absorbed</th></tr>
<tr><td class="g">0</td><td>1</td><td>100</td><td>0</td></tr>
<tr><td class="g">0.1</td><td>0.794</td><td>79.4</td><td>20.6</td></tr>
<tr><td class="g">0.3</td><td>0.501</td><td>50.1</td><td>49.9</td></tr>
<tr><td class="g">0.5</td><td>0.316</td><td>31.6</td><td>68.4</td></tr>
<tr><td class="y">1</td><td>0.100</td><td>10</td><td>90</td></tr>
<tr><td class="r">2</td><td>0.010</td><td>1</td><td>99</td></tr>
<tr><td class="r">3</td><td>0.001</td><td>0.1</td><td>99.9</td></tr>
</table></div>

<h2>3. Deviations from the law</h2>
<p>The law assumes: monochromatic light, a dilute solution of independent absorbers, no reaction of the absorber, a clear (non-scattering) sample. Breaking any assumption bends the calibration line.</p>
<div class="cards">
<div class="card2 blue"><b>Real (concentration)</b>above about 0.01 M molecules are close enough to interact and the refractive index changes; $\varepsilon$ is no longer constant. Plot curves towards the c axis.</div>
<div class="card2 purple"><b>Chemical</b>the absorber associates, dissociates or reacts: Cr$_2$O$_7^{2-}$ $\rightleftharpoons$ CrO$_4^{2-}$ with pH; weak-acid indicators; dimerising dyes.</div>
<div class="card2 amber"><b>Instrumental</b>polychromatic light (wide slits), stray light reaching the detector, detector non-linearity, unmatched cuvettes.</div>
<div class="card2 red"><b>Sample</b>turbid or colloidal samples scatter light (apparent extra absorbance); fluorescent samples re-emit light.</div>
</div>
<svg viewBox="0 0 500 235" class="fig" role="img" aria-label="Calibration plot of absorbance against concentration: five standards on a straight line, an unknown read off the line, and the bending of real data at high concentration">
<line x1="60" y1="200" x2="470" y2="200" stroke="currentColor" stroke-width="1.2"/>
<line x1="60" y1="200" x2="60" y2="12" stroke="currentColor" stroke-width="1.2"/>
<text x="130" y="214" text-anchor="middle" font-size="10" fill="currentColor">1</text>
<text x="200" y="214" text-anchor="middle" font-size="10" fill="currentColor">2</text>
<text x="270" y="214" text-anchor="middle" font-size="10" fill="currentColor">3</text>
<text x="340" y="214" text-anchor="middle" font-size="10" fill="currentColor">4</text>
<text x="410" y="214" text-anchor="middle" font-size="10" fill="currentColor">5</text>
<text x="265" y="230" text-anchor="middle" font-size="11" fill="currentColor">concentration (×10⁻⁵ mol L⁻¹)</text>
<text x="52" y="204" text-anchor="end" font-size="10" fill="currentColor">0</text>
<text x="52" y="140" text-anchor="end" font-size="10" fill="currentColor">0.2</text>
<text x="52" y="76" text-anchor="end" font-size="10" fill="currentColor">0.4</text>
<text x="52" y="22" text-anchor="end" font-size="10" fill="currentColor">A</text>
<line x1="60" y1="200" x2="445" y2="14.4" class="s-green" stroke-width="2"/>
<path d="M340,65 Q395,46 445,52" fill="none" class="s-amber" stroke-width="2.2" stroke-dasharray="6 4"/>
<text x="372" y="84" font-size="11" class="t-amber">real data bend</text>
<text x="372" y="98" font-size="11" class="t-amber">at high c</text>
<circle cx="130" cy="166.4" r="5" class="d-blue"/><circle cx="200" cy="132.2" r="5" class="d-blue"/><circle cx="270" cy="98.2" r="5" class="d-blue"/><circle cx="340" cy="65.3" r="5" class="d-blue"/><circle cx="410" cy="31.0" r="5" class="d-blue"/>
<line x1="60" y1="83.2" x2="302" y2="83.2" class="s-red" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="302" y1="83.2" x2="302" y2="200" class="s-red" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="302" cy="83.2" r="5" class="d-red"/>
<text x="66" y="76" font-size="11" class="t-red">unknown A = 0.365</text>
<text x="308" y="190" font-size="11" class="t-red">c = 3.46</text>
<text x="215" y="178" font-size="11" class="t-green">slope = εb</text>
</svg>

<div class="tool"><p class="tt">Beer-Lambert calculator <span>fill three, solve the fourth</span></p>
<div class="row"><label>Solve for <select data-x="bl-mode"><option value="A">absorbance A</option><option value="c" selected>concentration c</option><option value="e">molar absorptivity</option><option value="b">path length b</option></select></label></div>
<div class="row"><label>A <input data-x="bl-A" value="0.30" size="8"></label><label>or %T <input data-x="bl-T" value="" size="8"></label></div>
<div class="row"><label>epsilon (L/mol cm) <input data-x="bl-e" value="2400" size="9"></label><label>b (cm) <input data-x="bl-b" value="1" size="5"></label><label>c (mol/L) <input data-x="bl-c" value="" size="10"></label></div>
<div class="row"><button class="btn" data-x="bl-go">Solve</button></div>
<div class="out" data-x="bl-out"></div></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">A $5.0\times10^{-5}$ M solution with $\varepsilon = 1.2\times10^{4}$ L mol$^{-1}$ cm$^{-1}$ is placed in a 1 cm cell. Find $A$ and $\%T$.</p>
<p class="sol">Solution</p>
<ol><li>$A = \varepsilon bc = 1.2\times10^{4}\times1\times5.0\times10^{-5} = 0.60$.</li>
<li>$T = 10^{-A} = 10^{-0.60} = 0.251$.</li></ol>
<p class="ans">Answer: $A = 0.60$, $\%T = 25.1\%$</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A solution transmits 40 % of the incident light in a 1 cm cell. If $\varepsilon = 8000$ L mol$^{-1}$ cm$^{-1}$, find its concentration.</p>
<p class="sol">Solution</p>
<ol><li>$A = 2 - \log 40 = 2 - 1.602 = 0.398$.</li>
<li>$c = A/(\varepsilon b) = 0.398/(8000\times1)$.</li></ol>
<p class="ans">Answer: $c = 4.97\times10^{-5}$ mol L$^{-1}$</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A standard KMnO$_4$ solution of $2.0\times10^{-4}$ M gives $A = 0.48$ at 525 nm in a 1 cm cell. An unknown sample gives $A = 0.30$ in the same cell. Find $\varepsilon$ and the unknown concentration. If the unknown is put in a 5 cm cell, what are $A$ and $\%T$?</p>
<p class="sol">Solution</p>
<ol><li>$\varepsilon = A/(bc) = 0.48/(1\times2.0\times10^{-4}) = 2400$ L mol$^{-1}$ cm$^{-1}$.</li>
<li>$c_x = 0.30/(2400\times1) = 1.25\times10^{-4}$ M (or by ratio: $c_x = 2.0\times10^{-4}\times0.30/0.48$).</li>
<li>5 cm cell: $A = 5\times0.30 = 1.50$; $T = 10^{-1.5} = 0.0316$, i.e. 3.2 %.</li></ol>
<p class="ans">Answer: $\varepsilon = 2400$, $c_x = 1.25\times10^{-4}$ M; in a 5 cm cell $A = 1.50$, 3.2 % T</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A drug ($M = 300$ g mol$^{-1}$, $\varepsilon = 15\,000$ L mol$^{-1}$ cm$^{-1}$) gives $A = 0.75$ in a 1 cm cell. Find its concentration in mol L$^{-1}$ and mg L$^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>$c = 0.75/(15000\times1) = 5.0\times10^{-5}$ mol L$^{-1}$.</li>
<li>Mass concentration $= 5.0\times10^{-5}\times300 = 0.015$ g L$^{-1}$ $= 15$ mg L$^{-1}$.</li></ol>
<p class="ans">Answer: $5.0\times10^{-5}$ M = 15 mg L$^{-1}$</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">A sample has $\lambda_{\max}$ = 275 nm and molar absorptivity 8400 M$^{-1}$ cm$^{-1}$. In a 1 cm cuvette its absorbance is 0.70. Find the concentration.</p>
<p class="sol">Solution</p>
<ol><li>Beer-Lambert in the slide's notation: $A = \varepsilon L C$, so $C = A/(\varepsilon L)$.</li>
<li>$C = 0.70/(8400\ \text{M}^{-1}\text{cm}^{-1}\times1\ \text{cm})$.</li>
<li>$C = 8.33\times10^{-5}$ mol L$^{-1}$.</li></ol>
<p class="ans">Answer: $8.33\times10^{-5}$ M (transmittance $10^{-0.70}$ = 20.0 %)</p></div>


<div class="wex"><p class="lab">Worked example 6 (calibration curve)</p>
<p class="q">Standards in a 1 cm cell give: $c$ ($\times10^{-5}$ M) = 1, 2, 3, 4, 5 and $A$ = 0.105, 0.212, 0.318, 0.421, 0.528. An unknown gives $A = 0.365$. Find $\varepsilon$ and the unknown concentration.</p>
<p class="sol">Solution</p>
<ol><li>Least-squares slope $= \dfrac{n\sum cA - \sum c\sum A}{n\sum c^2 - (\sum c)^2} = 0.1055$ per $10^{-5}$ M; intercept $= 0.0003 \approx 0$ (good: the law holds).</li>
<li>Slope $= \varepsilon b$, so $\varepsilon = 0.1055/(10^{-5}\times1) = 1.055\times10^{4}$ L mol$^{-1}$ cm$^{-1}$.</li>
<li>Unknown: $c = (0.365 - 0.0003)/0.1055 = 3.46$, i.e. $3.46\times10^{-5}$ M (see the red read-off in the graph above).</li></ol>
<p class="ans">Answer: $\varepsilon = 1.06\times10^{4}$ L mol$^{-1}$ cm$^{-1}$; unknown $= 3.46\times10^{-5}$ M</p></div>

<div class="wex"><p class="lab">Worked example 7 (two-component mixture, click through)</p>
<p class="q">Species X and Y both absorb. Molar absorptivities (L mol$^{-1}$ cm$^{-1}$): at $\lambda_1$, X 12 000 and Y 3000; at $\lambda_2$, X 2000 and Y 9000. A mixture in a 1 cm cell gives $A_1 = 0.54$ and $A_2 = 0.40$. Find [X] and [Y].</p>
<p class="sol">Solution</p>
<div class="steps">
<div class="st">Step 1. Absorbances add: $A_1 = 12000[X] + 3000[Y] = 0.54$ and $A_2 = 2000[X] + 9000[Y] = 0.40$.</div>
<div class="st">Step 2. Determinant $= 12000\times9000 - 3000\times2000 = 1.02\times10^{8}$.</div>
<div class="st">Step 3. $[X] = (0.54\times9000 - 3000\times0.40)/1.02\times10^{8} = 3660/1.02\times10^{8} = 3.59\times10^{-5}$ M.</div>
<div class="st">Step 4. $[Y] = (12000\times0.40 - 2000\times0.54)/1.02\times10^{8} = 3720/1.02\times10^{8} = 3.65\times10^{-5}$ M.</div>
<div class="st">Step 5. Check: $12000(3.59) + 3000(3.65) = 0.540$ and $2000(3.59) + 9000(3.65) = 0.400$ (in units of $10^{-5}$). Correct.</div>
</div>
<p class="ans">Answer: $[X] = 3.59\times10^{-5}$ M, $[Y] = 3.65\times10^{-5}$ M</p></div>

<div class="wex"><p class="lab">Worked example 8 (dilution)</p>
<p class="q">5.0 mL of a stock solution is diluted to 50.0 mL. The diluted solution gives $A = 0.42$ in a 1 cm cell ($\varepsilon = 7000$ L mol$^{-1}$ cm$^{-1}$). Find the stock concentration.</p>
<p class="sol">Solution</p>
<ol><li>Diluted: $c = 0.42/7000 = 6.0\times10^{-5}$ M.</li>
<li>Dilution factor $= 50.0/5.0 = 10$, so stock $= 6.0\times10^{-4}$ M.</li>
<li>Why dilute? The stock would give $A = 4.2$ (only 0.006 % T): far outside the reliable 0.2 to 0.8 range.</li></ol>
<p class="ans">Answer: $6.0\times10^{-4}$ M</p></div>

<div class="wex"><p class="lab">Worked example 9 (purity of a drug)</p>
<p class="q">25.0 mg of a drug ($M = 250$ g mol$^{-1}$, $\varepsilon = 12\,500$ L mol$^{-1}$ cm$^{-1}$) is dissolved to 1.00 L and then diluted 1 in 5. The final solution gives $A = 0.235$ (1 cm). Find the percentage purity.</p>
<p class="sol">Solution</p>
<ol><li>If pure: $c = (25.0\times10^{-3}/250)/5 = 2.00\times10^{-5}$ M, expected $A = 12\,500\times2.00\times10^{-5} = 0.250$.</li>
<li>Found: $c = 0.235/12\,500 = 1.88\times10^{-5}$ M.</li>
<li>Purity $= 1.88/2.00\times100 = 94.0$ %.</li></ol>
<p class="ans">Answer: 94.0 % pure</p></div>

<div class="wex"><p class="lab">Worked example 10 (path length and %T)</p>
<p class="q">A $1.0\times10^{-4}$ M solution ($\varepsilon = 4500$) gives $A = 0.90$. What path length was used? What would the %T be in a 1 cm cell?</p>
<p class="sol">Solution</p>
<ol><li>$b = A/(\varepsilon c) = 0.90/(4500\times1.0\times10^{-4}) = 2.0$ cm.</li>
<li>1 cm cell: $A = 0.45$, $T = 10^{-0.45} = 0.355$, i.e. 35.5 %.</li></ol>
<p class="ans">Answer: $b = 2.0$ cm; 35.5 %T in a 1 cm cell</p></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>Write the formula, substitute with units, and box the answer with its unit. If %T is given, first convert: $A = 2 - \log\%T$. If the answer gives $A$ above about 1.5, say the sample should be diluted: examiners like that remark.</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using $\ln$ instead of $\log_{10}$. Absorbance is defined with base-10 logs.</li>
<li>Putting %T directly into $A = -\log T$. Convert first: 40 % means $T = 0.40$ (or use $A = 2 - \log\%T$).</li>
<li>Path length in mm or m. With $\varepsilon$ in L mol$^{-1}$ cm$^{-1}$, $b$ must be in cm.</li>
<li>Thinking doubling the path doubles $T$. It doubles $A$; $T$ is squared ($0.5 \rightarrow 0.25$).</li>
<li>Assuming the law holds at any concentration. It is reliable only for dilute solutions.</li>
</ul></div>

<details class="ans"><summary>Try yourself: a mixture absorbs $A = 0.85$ (1 cm). Species X ($\varepsilon = 5000$) is present at $1.0\times10^{-4}$ M; species Y has $\varepsilon = 7000$. Find [Y].</summary>
<p>$A_X = 5000\times1.0\times10^{-4} = 0.50$; $A_Y = 0.85 - 0.50 = 0.35$; $[Y] = 0.35/7000 = 5.0\times10^{-5}$ M.</p></details>

<div class="tool"><p class="tt">Beer-Lambert drill <span>random numericals with instant checking</span></p>
<div class="row"><button class="btn p" data-x="bd-new">New problem</button></div>
<div class="out" data-x="bd-q"></div>
<div class="row"><label>your answer <input data-x="bd-a" size="12"></label><button class="btn" data-x="bd-chk">Check</button><button class="btn" data-x="bd-show">Show solution</button></div>
<div class="out" data-x="bd-r"></div></div>

<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. A solution transmits 50 % of the light. What is A? What fraction is transmitted if the concentration is tripled?</button><div hidden><p>$A = 2 - \log 50 = 0.301$. Tripling $c$ triples $A$ to 0.903, so $T = 10^{-0.903} = 0.125$ ($= 0.5^3$), i.e. 12.5 %.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. Why is the reference cell filled with the solvent and not left empty?</button><div hidden><p>So that $I_0$ already includes losses due to the solvent, cell walls and reflections. Then $A = \log(I_0/I)$ measures only the solute.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q3. A compound has $\varepsilon = 2.0\times10^4$ and $M = 200$ g mol$^{-1}$. What is A for 2.0 mg L$^{-1}$ in a 2 cm cell?</button><div hidden><p>$c = 2.0\times10^{-3}/200 = 1.0\times10^{-5}$ M; $A = 2.0\times10^4\times2\times1.0\times10^{-5} = 0.40$.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q4. Does $\varepsilon$ change if you double the concentration? If you change the wavelength?</button><div hidden><p>Concentration: no ($\varepsilon$ is a property of the substance; only $A$ doubles). Wavelength: yes, $\varepsilon$ is defined for one wavelength and is largest at $\lambda_{\max}$, which is why measurements are made there (also the flattest, least error-prone point of the band).</p></div></div>

<div class="box exam"><p class="t">Asked in FAT G1 2025-26 (Q4)</p>
<p>"Explain the working principle of UV-Visible spectroscopy using the Beer-Lambert law" (10 marks). Write the statement, the derivation in five lines, define $A$, $T$, $\varepsilon$ with units, sketch the calibration line and list two deviations.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">State the Beer-Lambert law</div><div class="bk">For monochromatic light, absorbance is proportional to path length and concentration: $A = \varepsilon bc$.</div></div>
<div class="flip"><div class="fr">A in terms of %T</div><div class="bk">$A = 2 - \log_{10}(\%T)$</div></div>
<div class="flip"><div class="fr">Unit of $\varepsilon$</div><div class="bk">L mol$^{-1}$ cm$^{-1}$ (also written M$^{-1}$ cm$^{-1}$)</div></div>
<div class="flip"><div class="fr">A = 1 means what fraction absorbed?</div><div class="bk">90 % absorbed (10 % transmitted). A = 2: 99 % absorbed.</div></div>
<div class="flip"><div class="fr">Lambert's law vs Beer's law</div><div class="bk">Lambert: absorbance proportional to path length. Beer: absorbance proportional to concentration.</div></div>
<div class="flip"><div class="fr">Doubling path length does what to T?</div><div class="bk">A doubles, so T is squared (0.5 becomes 0.25).</div></div>
<div class="flip"><div class="fr">Three kinds of deviation</div><div class="bk">Real (high concentration), chemical (association, dissociation, pH equilibria), instrumental (polychromatic light, stray light).</div></div>
<div class="flip"><div class="fr">Absorbance of a mixture</div><div class="bk">Additive: $A = b(\varepsilon_1c_1 + \varepsilon_2c_2 + \dots)$ at each wavelength.</div></div>
</div>
`,
  quiz: [
    {q: String.raw`If $\%T = 10\%$, the absorbance is`, o: ['0.1', '1', '2', '10'], a: 1, w: 'A = 2 - log 10 = 1. 0.1 confuses A with T; 2 would be 1 %T.'},
    {q: 'The unit of molar absorptivity is', o: [String.raw`mol L$^{-1}$`, String.raw`L mol$^{-1}$ cm$^{-1}$`, 'cm', 'no unit'], a: 1, w: 'epsilon = A/(bc) with A unitless, b in cm and c in mol/L. Absorbance itself has no unit.'},
    {q: 'A solution has T = 0.5 in a 1 cm cell. In a 2 cm cell its transmittance is', o: ['1.0', '0.5', '0.25', '0.125'], a: 2, w: 'Absorbance doubles (0.301 to 0.602), so T becomes 0.5 squared = 0.25. T does not double or halve linearly.'},
    {q: 'A plot of absorbance vs concentration at fixed b is', o: ['exponential decay', 'a straight line through the origin', 'a parabola', 'horizontal'], a: 1, w: 'A = (epsilon b) c: slope epsilon b. Exponential decay is what %T does.'},
    {q: 'Which is NOT a cause of deviation from the Beer-Lambert law?', o: ['high concentration', 'polychromatic light', 'association of solute molecules', 'using a 1 cm quartz cell'], a: 3, w: 'A standard quartz cuvette is exactly what the law assumes. The other three are real, instrumental and chemical deviations.'},
    {q: String.raw`$A = 0.60$, $\varepsilon = 1.5\times10^4$, $b = 2$ cm. The concentration is`, o: [String.raw`$2\times10^{-5}$ M`, String.raw`$4\times10^{-5}$ M`, String.raw`$2\times10^{-4}$ M`, String.raw`$9\times10^{-4}$ M`], a: 0, w: String.raw`$c = 0.60/(1.5\times10^4\times2) = 2\times10^{-5}$ M. Forgetting the 2 cm gives $4\times10^{-5}$.`},
    {q: 'An absorbance of 2 means the fraction of light absorbed is', o: ['20 %', '50 %', '90 %', '99 %'], a: 3, w: 'T = 10^-2 = 1 %, so 99 % is absorbed. 90 % corresponds to A = 1.'},
    {q: String.raw`(Slide numerical) $\varepsilon = 8400$ M$^{-1}$ cm$^{-1}$, $A = 0.70$, 1 cm cuvette. The concentration is`, o: [String.raw`$5.88\times10^{3}$ M`, String.raw`$8.33\times10^{-5}$ M`, String.raw`$8.33\times10^{-4}$ M`, String.raw`$1.2\times10^{-4}$ M`], a: 1, w: String.raw`$c = A/(\varepsilon b) = 0.70/8400 = 8.33\times10^{-5}$ M. Multiplying instead of dividing gives the absurd $5.88\times10^3$.`},
    {q: 'A solution with 50 %T has an absorbance of about', o: ['0.5', '0.301', '0.693', '1.5'], a: 1, w: 'A = -log 0.5 = 0.301. 0.693 is ln 2, the natural-log trap.'},
    {q: 'Molar absorptivity depends on', o: ['concentration only', 'path length', 'the substance, the wavelength and the solvent', 'the cuvette volume'], a: 2, w: 'Epsilon is a property of the absorber at a given wavelength (slightly solvent dependent). Concentration and path length appear separately in A = epsilon b c.'},
    {q: 'Lambert contributed the dependence of absorbance on', o: ['concentration', 'path length', 'temperature', 'wavelength'], a: 1, w: 'Lambert: absorbance proportional to thickness (path length). Beer added proportionality to concentration.'},
    {q: 'For best precision, absorbance readings should lie roughly between', o: ['0.001 and 0.01', '0.2 and 0.8', '2 and 3', '5 and 10'], a: 1, w: 'Very low A gives tiny differences between I and I0; very high A leaves almost no light at the detector, so stray light dominates.'},
    {q: 'Spot the error: "A = ln(I0/I) = epsilon b c"', o: ['Nothing wrong', 'It should be log base 10', 'It should be I/I0', 'epsilon should be in the denominator'], a: 1, w: 'Absorbance is defined with log10. Using ln gives values 2.303 times too large.'},
    {q: String.raw`X ($\varepsilon$ = 5000) at $1.0\times10^{-4}$ M and Y ($\varepsilon$ = 7000) are mixed; total A = 0.85 (1 cm). [Y] is`, o: [String.raw`$1.2\times10^{-4}$ M`, String.raw`$5.0\times10^{-5}$ M`, String.raw`$7.0\times10^{-5}$ M`, String.raw`$3.5\times10^{-5}$ M`], a: 1, w: 'A(X) = 0.50, so A(Y) = 0.35 and [Y] = 0.35/7000 = 5.0 x 10^-5 M. Absorbances of a mixture add.'}
  ],

  exam: [
    {q: 'State and derive the Beer-Lambert law. Define absorbance, transmittance and molar absorptivity. List the deviations from the law.', m: 10, ans: String.raw`<p><b>Statement:</b> when monochromatic light passes through a solution, the absorbance is directly proportional to the path length and the concentration of the absorbing species: $A = \varepsilon bc$.</p>
<p><b>Derivation:</b> the decrease in intensity $dI$ in a thin layer $db$ is proportional to the incident intensity $I$ and the concentration $c$: $-dI/db = kcI$. Separating and integrating from $I_0$ (at $b = 0$) to $I$ (at $b$): $\int dI/I = -kc\int db \Rightarrow \ln(I_0/I) = kcb$. Converting to base 10: $\log(I_0/I) = (k/2.303)cb = \varepsilon bc$.</p>
<p><b>Definitions:</b> transmittance $T = I/I_0$ (%T = 100T); absorbance $A = \log(I_0/I) = -\log T$; molar absorptivity $\varepsilon$ is the absorbance of a 1 M solution in a 1 cm cell, unit L mol$^{-1}$ cm$^{-1}$, characteristic of the substance at a given wavelength.</p>
<p><b>Deviations:</b> (1) high concentration (above about 0.01 M): solute interactions, refractive index change; (2) chemical: association, dissociation, complexation, pH-dependent equilibria; (3) instrumental: polychromatic radiation, stray light, wide slits, detector non-linearity; (4) scattering by suspended particles, fluorescence.</p>`},
    {q: 'A $3.0\times10^{-5}$ M solution has 35 % transmittance in a 1 cm cell. Calculate (a) its absorbance, (b) the molar absorptivity, (c) the %T of a $6.0\times10^{-5}$ M solution in the same cell, (d) the concentration giving $A = 0.25$.', m: 8, ans: String.raw`<p>(a) $A = 2 - \log 35 = 2 - 1.5441 = 0.456$.</p>
<p>(b) $\varepsilon = 0.456/(1\times3.0\times10^{-5}) = 1.52\times10^{4}$ L mol$^{-1}$ cm$^{-1}$.</p>
<p>(c) Doubling $c$ doubles $A$: $A = 0.912$; $T = 10^{-0.912} = 0.1225$, i.e. 12.3 % ($= 0.35^2$).</p>
<p>(d) $c = 0.25/(1.52\times10^{4}) = 1.64\times10^{-5}$ M.</p>`},
    {q: 'Iron(II) is estimated as its red 1,10-phenanthroline complex at 510 nm ($\varepsilon = 1.1\times10^{4}$ L mol$^{-1}$ cm$^{-1}$). A water sample treated this way gives $A = 0.22$ in a 1 cm cell. Find the iron concentration in mol L$^{-1}$ and in mg L$^{-1}$ (Fe = 55.85 g mol$^{-1}$).', m: 5, ans: String.raw`<p>$c = A/(\varepsilon b) = 0.22/(1.1\times10^{4}\times1) = 2.0\times10^{-5}$ M.</p><p>Mass concentration $= 2.0\times10^{-5}\times55.85 = 1.117\times10^{-3}$ g L$^{-1}$ $= 1.12$ mg L$^{-1}$.</p>`},
    {q: String.raw`(FAT G1 Nov 2025, Q4, 10 marks) Explain the working principle of UV-Visible spectroscopy using the Beer-Lambert law. How are the various electronic transitions in UV-Visible spectroscopy useful in identifying organic compounds?`, m: 10, ans: String.raw`<p><b>Principle (3):</b> molecules absorb UV-Vis photons (200 to 800 nm) when $h\nu$ equals the gap between occupied and empty MOs; valence electrons are promoted. The amount absorbed at $\lambda_{\max}$ obeys Beer-Lambert.</p>
<p><b>Beer-Lambert law (3):</b> $A = \log_{10}(I_0/I) = \varepsilon c l$; $T = I/I_0$, $A = -\log T$; $\varepsilon$ in L mol$^{-1}$ cm$^{-1}$, $l$ in cm, $c$ in mol L$^{-1}$. A calibration plot of $A$ vs $c$ is a straight line through the origin of slope $\varepsilon l$; an unknown's concentration is read from it. Valid for dilute solutions and monochromatic light.</p>
<p><b>Transitions for identification (4):</b> $\sigma\rightarrow\sigma^*$ only (no band above 200 nm): saturated compound (alkanes, used as solvents). $n\rightarrow\sigma^*$ near 150 to 250 nm: alcohols, ethers, amines, halides. Weak band ($\varepsilon$ 10 to 100) near 270 to 300 nm: $n\rightarrow\pi^*$ of a C=O (aldehyde or ketone). Strong band ($\varepsilon > 10^4$) moving to longer $\lambda$ with each added double bond: conjugated $\pi\rightarrow\pi^*$ (dienes, polyenes, aromatics). Thus the slide rule: no $\lambda_{\max}$ above 200 nm means no conjugated chromophore, aldehyde, ketone or benzene ring. Shifts with auxochromes and solvent, cis/trans differences (trans: longer $\lambda$, higher $\varepsilon$) and keto/enol bands (275 nm, $\varepsilon$ 20 vs 245 nm, $\varepsilon$ 1800) further identify structure.</p>`},
    {q: String.raw`(FAT-style, 10 marks) A set of standard solutions in a 1 cm cell gave: $c$ ($\times10^{-5}$ M) = 1, 2, 3, 4, 5; $A$ = 0.105, 0.212, 0.318, 0.421, 0.528. (a) Show that the data obey the Beer-Lambert law and find $\varepsilon$. (b) An unknown gives $A = 0.365$: find its concentration. (c) Explain why calibration curves bend at high concentration.`, m: 10, ans: String.raw`<p><b>(a) (4)</b> $A/c$ for each standard: 0.105, 0.106, 0.106, 0.105, 0.106 per $10^{-5}$ M: constant, so $A \propto c$ (straight line through the origin). Least-squares slope $= 0.1055$ per $10^{-5}$ M, intercept 0.0003. $\varepsilon = \text{slope}/b = 0.1055/10^{-5} = 1.06\times10^{4}$ L mol$^{-1}$ cm$^{-1}$.</p>
<p><b>(b) (2)</b> $c = 0.365/0.1055 = 3.46$, i.e. $3.46\times10^{-5}$ M.</p>
<p><b>(c) (4)</b> Real deviation: at high $c$ ($>$ 0.01 M) solute molecules interact and the refractive index changes, so $\varepsilon$ changes. Chemical: association or dissociation alters the absorbing species. Instrumental: with polychromatic light or stray light the measured $A$ is lower than true at high absorbance. All bend the curve towards the concentration axis.</p>`},
    {q: String.raw`Cr(VI) in waste water is determined as its violet complex with diphenylcarbazide at 540 nm ($\varepsilon = 4.0\times10^{4}$ L mol$^{-1}$ cm$^{-1}$). A sample diluted five times gives $A = 0.32$ in a 1 cm cell. Find the Cr(VI) concentration of the original water in mol L$^{-1}$ and mg L$^{-1}$ (Cr = 52.00).`, m: 5, ans: String.raw`<p>Diluted: $c = 0.32/(4.0\times10^{4}\times1) = 8.0\times10^{-6}$ M. (2)</p>
<p>Original: $5\times8.0\times10^{-6} = 4.0\times10^{-5}$ M. (1)</p>
<p>Mass: $4.0\times10^{-5}\times52.00 = 2.08\times10^{-3}$ g L$^{-1}$ = 2.08 mg L$^{-1}$. (2)</p>`},
    {q: String.raw`A mixture of X and Y is measured in a 1 cm cell. $\varepsilon$ values (L mol$^{-1}$ cm$^{-1}$): at $\lambda_1$, X 8000 and Y 2000; at $\lambda_2$, X 1500 and Y 6000. $A_1 = 0.50$, $A_2 = 0.36$. Calculate [X] and [Y]. State the principle used.`, m: 6, ans: String.raw`<p><b>Principle (1):</b> absorbances are additive: at each wavelength $A = b(\varepsilon_X[X] + \varepsilon_Y[Y])$.</p>
<p><b>Equations (1):</b> $8000[X] + 2000[Y] = 0.50$; $1500[X] + 6000[Y] = 0.36$.</p>
<p><b>Solve (4):</b> determinant $= 8000\times6000 - 2000\times1500 = 4.5\times10^{7}$. $[X] = (0.50\times6000 - 2000\times0.36)/4.5\times10^{7} = 2280/4.5\times10^{7} = 5.07\times10^{-5}$ M. $[Y] = (8000\times0.36 - 1500\times0.50)/4.5\times10^{7} = 2130/4.5\times10^{7} = 4.73\times10^{-5}$ M. Check: $8000(5.07) + 2000(4.73) = 0.500$ ($\times10^{-5}$).</p>`},
    {q: String.raw`(Slide numerical, extended) A sample has $\lambda_{\max}$ = 275 nm and $\varepsilon$ = 8400 M$^{-1}$ cm$^{-1}$. Its absorbance is 0.70 in a 1 cm cuvette. (a) Find the concentration. (b) Find %T. (c) What absorbance and %T would a 0.5 cm cell give?`, m: 4, ans: String.raw`<p>(a) $c = A/(\varepsilon L) = 0.70/8400 = 8.33\times10^{-5}$ M. (2)</p>
<p>(b) $T = 10^{-0.70} = 0.200$: 20.0 %. (1)</p>
<p>(c) $A = 0.35$, $T = 10^{-0.35} = 0.447$: 44.7 %. (1)</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var num = function (k) { var v = q(k).value.trim(); return v === '' ? NaN : parseFloat(v); };
    var fmt = function (x) { if (!isFinite(x)) return '-'; var a = Math.abs(x); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return x.toExponential(3); return String(+x.toPrecision(4)); };
    var go = function () {
      var m = q('bl-mode').value, A = num('bl-A'), T = num('bl-T'), e = num('bl-e'), b = num('bl-b'), c = num('bl-c'), out = q('bl-out'), res = '';
      if (m !== 'A' && !isFinite(A) && isFinite(T)) { if (!(T > 0 && T <= 100)) { out.textContent = '%T must be between 0 and 100.'; return; } A = 2 - Math.log(T) / Math.LN10; res += 'A from %T = ' + fmt(A) + '. '; }
      if (m === 'A') { if (!(e > 0 && b > 0 && c >= 0)) { out.textContent = 'Need epsilon, b and c.'; return; } A = e * b * c; res += 'A = ' + fmt(A); }
      else if (m === 'c') { if (!(isFinite(A) && e > 0 && b > 0)) { out.textContent = 'Need A (or %T), epsilon and b.'; return; } c = A / (e * b); res += 'c = ' + fmt(c) + ' mol/L'; }
      else if (m === 'e') { if (!(isFinite(A) && b > 0 && c > 0)) { out.textContent = 'Need A (or %T), b and c.'; return; } e = A / (b * c); res += 'epsilon = ' + fmt(e) + ' L/(mol cm)'; }
      else { if (!(isFinite(A) && e > 0 && c > 0)) { out.textContent = 'Need A (or %T), epsilon and c.'; return; } b = A / (e * c); res += 'b = ' + fmt(b) + ' cm'; }
      var Tt = Math.pow(10, -A);
      res += ' | T = ' + fmt(Tt) + ' (%T = ' + fmt(100 * Tt) + ' %), fraction absorbed = ' + fmt(100 * (1 - Tt)) + ' %';
      if (A > 1.5) res += ' | warning: A above about 1.5 is outside the reliable range';
      out.textContent = res;
    };
    q('bl-go').addEventListener('click', go);
    go();

    var bd = { ans: NaN, sol: '' };
    var rnd = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
    var newp = function () {
      var e, b, c, A, t, guard = 0;
      do { e = rnd(20, 199) * 100; b = [0.5, 1, 1, 2, 5][rnd(0, 4)]; c = rnd(10, 89) / 10; A = e * b * c * 1e-5; guard++; } while ((A < 0.05 || A > 1.5) && guard < 50);
      t = rnd(0, 4); var Ar = +A.toFixed(3), Tp = +(100 * Math.pow(10, -A)).toFixed(1), txt;
      if (t === 0) { txt = 'epsilon = ' + e + ' L/(mol cm), b = ' + b + ' cm, c = ' + c + ' x 10^-5 M. Find the absorbance A.'; bd.ans = A; bd.sol = 'A = epsilon b c = ' + e + ' x ' + b + ' x ' + c + 'e-5 = ' + fmt(A); }
      else if (t === 1) { txt = 'A = ' + Ar + ', epsilon = ' + e + ' L/(mol cm), b = ' + b + ' cm. Find c in units of 10^-5 M.'; bd.ans = Ar / (e * b) * 1e5; bd.sol = 'c = A/(epsilon b) = ' + Ar + '/(' + e + ' x ' + b + ') = ' + fmt(Ar / (e * b)) + ' M = ' + fmt(bd.ans) + ' x 10^-5 M'; }
      else if (t === 2) { txt = '%T = ' + Tp + ' %, epsilon = ' + e + ' L/(mol cm), b = ' + b + ' cm. Find c in units of 10^-5 M.'; var A2 = 2 - Math.log(Tp) / Math.LN10; bd.ans = A2 / (e * b) * 1e5; bd.sol = 'A = 2 - log(' + Tp + ') = ' + fmt(A2) + '; c = A/(epsilon b) = ' + fmt(bd.ans) + ' x 10^-5 M'; }
      else if (t === 3) { txt = 'A = ' + Ar + ', b = ' + b + ' cm, c = ' + c + ' x 10^-5 M. Find epsilon in L/(mol cm).'; bd.ans = Ar / (b * c * 1e-5); bd.sol = 'epsilon = A/(b c) = ' + Ar + '/(' + b + ' x ' + c + 'e-5) = ' + fmt(bd.ans) + ' L/(mol cm)'; }
      else { txt = 'epsilon = ' + e + ' L/(mol cm), b = ' + b + ' cm, c = ' + c + ' x 10^-5 M. Find the percentage transmittance %T.'; bd.ans = 100 * Math.pow(10, -A); bd.sol = 'A = ' + fmt(A) + '; T = 10^-A = ' + fmt(Math.pow(10, -A)) + ', so %T = ' + fmt(bd.ans) + ' %'; }
      q('bd-q').textContent = txt; q('bd-r').textContent = ''; q('bd-a').value = '';
    };
    q('bd-new').addEventListener('click', newp);
    q('bd-chk').addEventListener('click', function () {
      var v = parseFloat(q('bd-a').value), r = q('bd-r');
      if (!isFinite(v)) { r.textContent = 'Type a number first.'; return; }
      r.textContent = Math.abs(v - bd.ans) <= 0.02 * Math.abs(bd.ans) ? 'Correct (within 2 %).' : 'Not quite. Expected about ' + fmt(bd.ans) + '. Tap Show solution.';
    });
    q('bd-show').addEventListener('click', function () { q('bd-r').textContent = bd.sol; });
    newp();
  }
});

COURSE.lessons.push({
  id: 'm4-4',
  mod: 4,
  title: 'UV-Vis instrumentation (double beam) and applications',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A UV-Vis spectrophotometer is a light source, a prism or grating to pick one wavelength, a cuvette, and a detector. The double-beam design compares sample and solvent at the same instant, cancelling lamp drift and solvent absorption.</p>

<h2>1. Components</h2>
<div class="box def"><p class="t">Definition</p>
<p>A <b>spectrophotometer</b> measures the intensity of light transmitted by a sample as a function of wavelength and reports it as absorbance. Every design has five parts: <b>source, wavelength selector, sample holder, detector, readout</b>.</p></div>
<div class="tw"><table>
<tr><th>Part</th><th>What it does</th><th>Common choices</th></tr>
<tr><td>Source</td><td>continuous radiation over the range</td><td><b>Deuterium (D$_2$) lamp</b> for UV (about 190 to 400 nm); <b>tungsten-halogen lamp</b> for visible (about 350 to 2500 nm); instruments switch near 350 nm. Xenon arc lamp covers both.</td></tr>
<tr><td>Monochromator</td><td>selects a narrow band of wavelengths</td><td>entrance slit, collimating mirror, <b>diffraction grating</b> (or quartz prism), focusing mirror, exit slit. Narrower slits give better resolution but less light.</td></tr>
<tr><td>Beam splitter / chopper</td><td>divides or alternates the beam between sample and reference</td><td>half-silvered mirror or rotating sector mirror</td></tr>
<tr><td>Sample holders (cuvettes)</td><td>hold solutions, usually 1 cm path</td><td><b>quartz / fused silica</b> for UV and visible; glass or plastic only for visible (they absorb below about 340 nm)</td></tr>
<tr><td>Detector</td><td>converts light to an electrical signal</td><td><b>photomultiplier tube (PMT)</b>: very sensitive; silicon <b>photodiode</b>; <b>photodiode array / CCD</b>: records the whole spectrum at once</td></tr>
<tr><td>Readout</td><td>computes $A = \log(I_0/I)$ and plots the spectrum</td><td>computer software</td></tr>
</table></div>

<h2>2. The double-beam spectrophotometer</h2>
<svg viewBox="0 0 560 215" class="fig" role="img" aria-label="Double-beam UV-Visible spectrophotometer: lamps, monochromator, chopper splitting the beam through sample and reference cells, detector and readout">
<rect x="10" y="85" width="62" height="40" rx="5" class="s-amber f-amber" stroke-width="2"/>
<text x="41" y="101" text-anchor="middle" font-size="10" class="t-amber">D₂ / W</text>
<text x="41" y="115" text-anchor="middle" font-size="10" class="t-amber">lamps</text>
<line x1="72" y1="105" x2="89" y2="105" stroke="currentColor" stroke-width="1.8"/>
<polygon points="96,105 86,100 86,110" fill="currentColor"/>
<rect x="96" y="78" width="82" height="54" rx="5" class="s-purple f-purple" stroke-width="2"/>
<text x="137" y="98" text-anchor="middle" font-size="10" class="t-purple">mono-</text>
<text x="137" y="111" text-anchor="middle" font-size="10" class="t-purple">chromator</text>
<text x="137" y="124" text-anchor="middle" font-size="9" class="t-purple">(slits + grating)</text>
<line x1="178" y1="105" x2="196" y2="105" stroke="currentColor" stroke-width="1.8"/>
<polygon points="203,105 193,100 193,110" fill="currentColor"/>
<rect x="205" y="92" width="26" height="26" class="s-teal f-teal" stroke-width="2"/>
<line x1="205" y1="118" x2="231" y2="92" class="s-teal" stroke-width="2"/>
<text x="218" y="140" text-anchor="middle" font-size="9.5" class="t-teal">chopper /</text>
<text x="218" y="152" text-anchor="middle" font-size="9.5" class="t-teal">beam splitter</text>
<polyline points="218,92 218,41 282,41" fill="none" class="s-red" stroke-width="2"/>
<polygon points="290,41 280,36 280,46" class="d-red"/>
<polyline points="218,118 218,171 282,171" fill="none" class="s-blue" stroke-width="2"/>
<polygon points="290,171 280,166 280,176" class="d-blue"/>
<rect x="290" y="28" width="26" height="26" class="s-red f-red" stroke-width="2"/>
<text x="303" y="20" text-anchor="middle" font-size="10" class="t-red">sample cell</text>
<rect x="290" y="158" width="26" height="26" class="s-blue f-blue" stroke-width="2"/>
<text x="303" y="202" text-anchor="middle" font-size="10" class="t-blue">reference cell (solvent)</text>
<polyline points="316,41 360,41 396,92" fill="none" class="s-red" stroke-width="2"/>
<polygon points="400,98 389,92 397,86" class="d-red"/>
<polyline points="316,171 360,171 396,118" fill="none" class="s-blue" stroke-width="2"/>
<polygon points="400,112 397,124 389,118" class="d-blue"/>
<text x="345" y="33" text-anchor="middle" font-size="12" class="t-red">I</text>
<text x="345" y="163" text-anchor="middle" font-size="12" class="t-blue">I₀</text>
<rect x="400" y="85" width="62" height="40" rx="5" class="s-green f-green" stroke-width="2"/>
<text x="431" y="101" text-anchor="middle" font-size="10" class="t-green">detector</text>
<text x="431" y="115" text-anchor="middle" font-size="10" class="t-green">(PMT)</text>
<line x1="462" y1="105" x2="481" y2="105" stroke="currentColor" stroke-width="1.8"/>
<polygon points="488,105 478,100 478,110" fill="currentColor"/>
<rect x="488" y="86" width="66" height="38" rx="5" class="s-gray f-bg" stroke-width="2"/>
<text x="521" y="101" text-anchor="middle" font-size="9.5" fill="currentColor">readout</text>
<text x="521" y="115" text-anchor="middle" font-size="9.5" fill="currentColor">A = log(I₀/I)</text>
</svg>
<ol>
<li>Light from the lamp enters the monochromator, which passes one wavelength $\lambda$.</li>
<li>The beam splitter (or rotating chopper) sends identical beams through the <b>reference cell</b> (pure solvent, gives $I_0$) and the <b>sample cell</b> (solution, gives $I$).</li>
<li>The detector receives both beams (alternately or on matched detectors); the electronics compute $A = \log(I_0/I)$ at that instant.</li>
<li>The grating is rotated to scan $\lambda$, and $A$ vs $\lambda$ is recorded.</li>
</ol>
<div class="tw"><table>
<tr><th>Single beam</th><th>Double beam</th></tr>
<tr><td class="l">one light path; blank measured first, then sample</td><td class="l">sample and reference measured simultaneously</td></tr>
<tr><td class="l">lamp intensity drift between readings causes error</td><td class="l">drift cancels because both beams share the source</td></tr>
<tr><td class="l">simpler, cheaper, more light reaches the detector</td><td class="l">more optics, costlier, ideal for scanning full spectra and long kinetic runs</td></tr>
</table></div>

<h3>Materials: what works where</h3>
<div class="tw"><table>
<tr><th>Item</th><th>UV (200 to 400 nm)</th><th>Visible (400 to 800 nm)</th></tr>
<tr><td>Source</td><td class="g">deuterium (D$_2$) lamp</td><td class="g">tungsten-halogen lamp</td></tr>
<tr><td>Cuvette: quartz / fused silica</td><td class="g">yes (to about 190 nm)</td><td class="g">yes</td></tr>
<tr><td>Cuvette: glass</td><td class="r">no (absorbs below about 340 nm)</td><td class="g">yes</td></tr>
<tr><td>Cuvette: polystyrene</td><td class="r">no</td><td class="g">yes (cheap, disposable)</td></tr>
<tr><td>Solvent: hexane, water, ethanol</td><td class="g">yes (cut-off about 200 to 210 nm)</td><td class="g">yes</td></tr>
<tr><td>Solvent: acetone, benzene</td><td class="r">no (absorb strongly themselves)</td><td class="y">usable</td></tr>
</table></div>

<h3>A measurement, start to finish (click through)</h3>
<div class="steps">
<div class="st">Step 1. Switch on the lamps and let them warm up (about 15 to 30 min) so their output is steady.</div>
<div class="st">Step 2. Fill both matched quartz cuvettes with solvent; record the baseline (blank). The instrument stores $I_0$ at every wavelength.</div>
<div class="st">Step 3. Replace the solvent in the sample cuvette with the solution; scan, e.g. 200 to 800 nm. The detector compares sample ($I$) and reference ($I_0$) beams at each $\lambda$ and plots $A = \log(I_0/I)$.</div>
<div class="st">Step 4. Read $\lambda_{\max}$ and the shape of the band: qualitative information (chromophore, conjugation, comparison with a reference spectrum).</div>
<div class="st">Step 5. For quantitative work set the instrument to $\lambda_{\max}$, measure standards, draw the calibration line ($A$ vs $c$), then measure the unknown and read its concentration (Beer-Lambert).</div>
</div>

<h2>3. Applications</h2>
<ol>
<li><b>Quantitative analysis:</b> calibration curve of $A$ vs $c$ (Beer-Lambert); drugs, dyes, metal ions as coloured complexes (Fe$^{2+}$ with 1,10-phenanthroline at 510 nm, Cr(VI) with diphenylcarbazide), nitrate and phosphate in water.</li>
<li><b>Qualitative and structural information:</b> presence and extent of conjugation, chromophores, aromatic rings; comparison with reference spectra.</li>
<li><b>Detection of impurities:</b> benzene in ethanol shows a band at 255 nm where pure ethanol is transparent.</li>
<li><b>Reaction kinetics:</b> follow $A$ (proportional to concentration) against time.</li>
<li><b>Equilibria:</b> pK$_a$ of indicators, stability constants of complexes.</li>
<li><b>Biochemistry:</b> DNA at 260 nm (1 absorbance unit about 50 $\mu$g mL$^{-1}$ double-stranded DNA), protein at 280 nm; $A_{260}/A_{280} \approx 1.8$ indicates pure DNA.</li>
<li><b>Band gap of semiconductors and nanomaterials:</b> the absorption edge gives $E_g \approx 1240/\lambda_{\text{edge}}$; a Tauc plot of $(\alpha h\nu)^{n}$ vs $h\nu$ ($n = 2$ for direct, $1/2$ for indirect gaps) extrapolated to zero gives $E_g$.</li>
<li><b>Nanoparticle characterisation:</b> surface plasmon band of gold (about 520 nm) and silver (about 400 nm) indicates size and aggregation; quantum dot absorption edge indicates size.</li>
</ol>

<div class="box formula"><p class="t">Formulas used in applications</p>
<p>$$A = \log\frac{I_0}{I} = \varepsilon bc \qquad E_g(\text{eV}) \approx \frac{1240}{\lambda_{\text{edge}}(\text{nm})} \qquad (\alpha h\nu)^{n} \propto (h\nu - E_g)$$</p>
<p>$n = 2$ for a direct gap, $n = \tfrac12$ for an indirect gap. First-order kinetics followed by absorbance: $\ln(A_0/A_t) = kt$. DNA: $A_{260} = 1.0$ corresponds to about 50 $\mu$g mL$^{-1}$ double-stranded DNA.</p></div>
<p>The Tauc plot below shows how the band gap is read for a TiO$_2$ (anatase) film: the straight part of $(\alpha h\nu)^2$ against $h\nu$ is extended down to the energy axis.</p>
<svg viewBox="0 0 480 230" class="fig" role="img" aria-label="Tauc plot: (alpha h nu) squared against photon energy; the straight part is extrapolated to the energy axis to give the band gap of about 3.2 eV">
<line x1="60" y1="196" x2="455" y2="196" stroke="currentColor" stroke-width="1.2"/>
<line x1="60" y1="196" x2="60" y2="15" stroke="currentColor" stroke-width="1.2"/>
<text x="60" y="212" text-anchor="middle" font-size="10" fill="currentColor">2.8</text>
<text x="136" y="212" text-anchor="middle" font-size="10" fill="currentColor">3.0</text>
<text x="212" y="212" text-anchor="middle" font-size="10" fill="currentColor">3.2</text>
<text x="288" y="212" text-anchor="middle" font-size="10" fill="currentColor">3.4</text>
<text x="364" y="212" text-anchor="middle" font-size="10" fill="currentColor">3.6</text>
<text x="440" y="212" text-anchor="middle" font-size="10" fill="currentColor">3.8</text>
<text x="258" y="227" text-anchor="middle" font-size="11" fill="currentColor">photon energy hν (eV)</text>
<text x="68" y="24" font-size="11" fill="currentColor">(αhν)²</text>
<path d="M60,194 L150,193 L190,190 Q215,184 232,175 L367,25" fill="none" class="s-blue" stroke-width="2.5"/>
<line x1="213" y1="196" x2="240" y2="166" class="s-red" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="213" cy="196" r="5" class="d-red"/>
<text x="205" y="168" text-anchor="end" font-size="11" class="t-red">E_g ≈ 3.20 eV</text>
<text x="340" y="130" font-size="11" class="t-blue">strong absorption</text>
<text x="340" y="144" font-size="11" class="t-blue">once hν ≥ E_g</text>
<text x="70" y="140" font-size="11" class="t-mute">hν &lt; E_g: transparent</text>
</svg>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">The absorption edge of a TiO$_2$ (anatase) film is at 387 nm and of CdS nanocrystals at 512 nm. Estimate the band gaps.</p>
<p class="sol">Solution</p>
<ol><li>$E_g = 1240/\lambda$: TiO$_2$: $1240/387 = 3.20$ eV.</li>
<li>CdS: $1240/512 = 2.42$ eV.</li></ol>
<p class="ans">Answer: 3.20 eV (absorbs only UV, white) and 2.42 eV (absorbs blue, yellow)</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">A dye decolourises by a first-order reaction. Its absorbance falls from 0.80 to 0.40 in 10 min. Find the rate constant and the absorbance after 25 min.</p>
<p class="sol">Solution</p>
<ol><li>$A \propto c$, so $\ln(A_0/A) = kt$: $k = \ln(0.80/0.40)/10 = 0.693/10 = 0.0693$ min$^{-1}$.</li>
<li>$A(25) = 0.80\,e^{-0.0693\times25} = 0.80\times0.177$.</li></ol>
<p class="ans">Answer: $k = 0.0693$ min$^{-1}$; $A \approx 0.14$ after 25 min</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">A DNA sample in a 1 cm cell gives $A_{260} = 0.50$ and $A_{280} = 0.27$. Find the DNA concentration and comment on purity.</p>
<p class="sol">Solution</p>
<ol><li>Concentration $= 0.50\times50\ \mu$g mL$^{-1}$ $= 25\ \mu$g mL$^{-1}$.</li>
<li>Ratio $A_{260}/A_{280} = 0.50/0.27 = 1.85$.</li></ol>
<p class="ans">Answer: 25 $\mu$g mL$^{-1}$; ratio about 1.85, so the DNA is essentially free of protein</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">A student measures a spectrum from 220 to 400 nm in a glass cuvette and finds a huge absorbance everywhere below 330 nm, even for the blank. Explain and correct.</p>
<p class="sol">Solution</p>
<ol><li>Ordinary glass absorbs UV below about 340 nm, so almost no light reaches the detector.</li>
<li>Replace both sample and reference cells with quartz (fused silica) cuvettes, transparent down to about 190 nm.</li></ol>
<p class="ans">Answer: wrong cuvette material; use matched quartz cells for UV work</p></div>

<div class="wex"><p class="lab">Worked example 5 (slide application: vitamin A)</p>
<p class="q">Vitamin A$_1$ (retinol, $M$ = 286.45 g mol$^{-1}$) is estimated at its $\lambda_{\max}$ of 325 nm, where $\varepsilon \approx 5.2\times10^{4}$ L mol$^{-1}$ cm$^{-1}$. An oil extract gives $A = 0.52$ in a 1 cm cell. Find the concentration in mol L$^{-1}$ and mg L$^{-1}$.</p>
<p class="sol">Solution</p>
<ol><li>$c = A/(\varepsilon b) = 0.52/5.2\times10^{4} = 1.0\times10^{-5}$ M.</li>
<li>Mass: $1.0\times10^{-5}\times286.45 = 2.86\times10^{-3}$ g L$^{-1}$ = 2.86 mg L$^{-1}$.</li>
<li>Vitamin A$_2$ would be measured at its own $\lambda_{\max}$, 351 nm, where A$_1$ absorbs less: the two peaks let the two vitamins be told apart.</li></ol>
<p class="ans">Answer: $1.0\times10^{-5}$ M = 2.86 mg L$^{-1}$</p></div>

<div class="wex"><p class="lab">Worked example 6 (slide application: keto-enol)</p>
<p class="q">A $\beta$-diketone exists as keto and enol forms. In a $1.0\times10^{-3}$ M solution (1 cm cell) the strong enol band at 245 nm ($\varepsilon$ = 1800) has $A = 0.72$. What percentage is enol? Why is the keto form not seen at 245 nm?</p>
<p class="sol">Solution</p>
<ol><li>[enol] $= 0.72/1800 = 4.0\times10^{-4}$ M.</li>
<li>% enol $= 4.0\times10^{-4}/1.0\times10^{-3}\times100 = 40$ %; keto = 60 %.</li>
<li>The keto form has only an isolated C=O: a weak $n\rightarrow\pi^*$ band at 275 nm ($\varepsilon$ = 20). The enol has conjugated C=C-C=O, giving an allowed $\pi\rightarrow\pi^*$ band at 245 nm ($\varepsilon$ = 1800, 90 times stronger).</li></ol>
<p class="ans">Answer: 40 % enol; the keto band is weak and at a different wavelength (275 nm)</p></div>

<div class="wex"><p class="lab">Worked example 7 (impurity detection)</p>
<p class="q">Absolute ethanol made by azeotropic distillation may contain benzene. A sample shows a band at 255 nm with $A = 0.40$ (1 cm). Taking $\varepsilon_{255}$(benzene) $\approx$ 200, estimate the benzene content.</p>
<p class="sol">Solution</p>
<ol><li>Pure ethanol is transparent at 255 nm, so the whole absorbance is due to benzene.</li>
<li>$c = 0.40/200 = 2.0\times10^{-3}$ M; $\times$ 78.11 g mol$^{-1}$ = 0.156 g L$^{-1}$.</li></ol>
<p class="ans">Answer: about $2.0\times10^{-3}$ M (0.16 g L$^{-1}$) benzene</p></div>

<div class="wex"><p class="lab">Worked example 8 (band gap and edge)</p>
<p class="q">(a) CdSe quantum dots have a band gap of 2.10 eV. Where is their absorption edge? (b) Bulk silicon has $E_g = 1.12$ eV. Can a UV-Vis instrument (200 to 800 nm) see its edge?</p>
<p class="sol">Solution</p>
<ol><li>(a) $\lambda_{\text{edge}} = 1240/2.10 = 590$ nm: they absorb everything below 590 nm and look orange-red.</li>
<li>(b) $1240/1.12 = 1107$ nm: in the near IR, beyond 800 nm; a UV-Vis-NIR instrument is needed. Silicon absorbs all visible light, so it looks dark grey.</li></ol>
<p class="ans">Answer: 590 nm; 1107 nm (outside the UV-Vis range)</p></div>

<h3>Applications as listed on your class slides</h3>
<div class="tw"><table>
<tr><th class="l">Application</th><th class="l">What is measured</th></tr>
<tr><td class="l">Quantitative analysis</td><td class="l">concentration from Beer's law (calibration curve)</td></tr>
<tr><td class="l">Vitamin A$_1$ and A$_2$ in fats and oils</td><td class="l">intensities at $\lambda_{\max}$ = 325 nm (A$_1$) and 351 nm (A$_2$)</td></tr>
<tr><td class="l">Conjugated or not?</td><td class="l">no $\lambda_{\max}$ above 200 nm: no conjugated chromophore, aldehyde, keto group or benzene ring</td></tr>
<tr><td class="l">Cis and trans isomers</td><td class="l">trans absorbs at longer $\lambda$ with higher $\varepsilon$ (planar, better conjugation), e.g. trans- vs cis-stilbene</td></tr>
<tr><td class="l">Keto-enol tautomerism</td><td class="l">keto: weak band at 275 nm ($\varepsilon$ = 20, isolated C=O, $n\rightarrow\pi^*$); enol: strong band at 245 nm ($\varepsilon$ = 1800, conjugated C=C-C=O)</td></tr>
<tr><td class="l">Charge-transfer complexes</td><td class="l">a new absorption band appears when a donor and an acceptor are mixed</td></tr>
</table></div>
<svg viewBox="0 0 560 95" class="fig" role="img" aria-label="Single-beam spectrophotometer: source, wavelength selector, sample compartment, detector, screen or computer">
<rect x="10" y="20" width="92" height="44" rx="5" class="s-amber f-amber" stroke-width="2"/>
<text x="56" y="38" text-anchor="middle" font-size="10" class="t-amber">polychromatic</text>
<text x="56" y="52" text-anchor="middle" font-size="10" class="t-amber">source</text>
<rect x="122" y="20" width="92" height="44" rx="5" class="s-purple f-purple" stroke-width="2"/>
<text x="168" y="38" text-anchor="middle" font-size="10" class="t-purple">wavelength</text>
<text x="168" y="52" text-anchor="middle" font-size="10" class="t-purple">selector</text>
<rect x="234" y="20" width="92" height="44" rx="5" class="s-red f-red" stroke-width="2"/>
<text x="280" y="38" text-anchor="middle" font-size="10" class="t-red">sample</text>
<text x="280" y="52" text-anchor="middle" font-size="10" class="t-red">compartment</text>
<rect x="346" y="20" width="92" height="44" rx="5" class="s-green f-green" stroke-width="2"/>
<text x="392" y="46" text-anchor="middle" font-size="10" class="t-green">detector</text>
<rect x="458" y="20" width="92" height="44" rx="5" class="s-gray f-bg" stroke-width="2"/>
<text x="504" y="38" text-anchor="middle" font-size="10" fill="currentColor">screen /</text>
<text x="504" y="52" text-anchor="middle" font-size="10" fill="currentColor">computer</text>
<line x1="102" y1="42" x2="114" y2="42" stroke="currentColor" stroke-width="1.8"/><polygon points="122,42 113,37 113,47" fill="currentColor"/>
<line x1="214" y1="42" x2="226" y2="42" stroke="currentColor" stroke-width="1.8"/><polygon points="234,42 225,37 225,47" fill="currentColor"/>
<line x1="326" y1="42" x2="338" y2="42" stroke="currentColor" stroke-width="1.8"/><polygon points="346,42 337,37 337,47" fill="currentColor"/>
<line x1="438" y1="42" x2="450" y2="42" stroke="currentColor" stroke-width="1.8"/><polygon points="458,42 449,37 449,47" fill="currentColor"/>
<text x="280" y="86" text-anchor="middle" font-size="10" class="t-mute">single beam (Beckman, 1940): blank first, then sample, through the same path</text>
</svg>
<p><b>Single-beam instrument</b> (slides; Beckman, 1940): polychromatic source $\rightarrow$ wavelength selector (and source selector) $\rightarrow$ sample compartment $\rightarrow$ detector $\rightarrow$ screen or computer. The double-beam instrument splits the beam so the reference (solvent) and sample are measured together.</p>
<div class="box danger"><p class="t">Slide check</p>
<p>The slide on charge-transfer complexes swaps the roles: tetracyanoethylene and iodine are electron <b>acceptors</b>; aniline and benzene are electron-rich <b>donors</b>. The new band is due to transfer of an electron from the donor's HOMO to the acceptor's LUMO.</p></div>


<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying the tungsten lamp is the UV source. Deuterium is for UV; tungsten for visible.</li>
<li>Putting the sample before the monochromator in a description of a conventional scanning instrument (diode-array instruments do place it before the polychromator; say which design you mean).</li>
<li>Forgetting the reference contains the <b>solvent</b>, so solvent absorption is cancelled.</li>
<li>Reading band gaps from $\lambda_{\max}$ of a peak instead of from the absorption <b>edge</b>.</li>
</ul></div>

<div class="box tip"><p class="t">Exam tip</p>
<p>For "instrumentation" questions write the five parts in order, then one line each on <b>what</b> is used and <b>why</b> (D$_2$ for UV, quartz because glass absorbs UV, PMT for sensitivity). Close with one advantage of the double-beam design. Labels on the diagram earn marks even if the drawing is rough.</p></div>
<h3>Try it first</h3>
<div class="reveal"><button type="button" class="btn">Q1. Why must the reference cell contain the same solvent as the sample?</button><div hidden><p>The detector compares the two beams; anything common to both (solvent absorption, reflection at cell walls, lamp drift) cancels, so $A$ is due to the solute alone.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q2. An instrument's lamp brightness drifts by 2 % during a long scan. Which design suffers?</button><div hidden><p>The single-beam design: its $I_0$ was recorded earlier, so the drift appears as a false absorbance change. In a double-beam instrument both beams drift together and the ratio is unaffected.</p></div></div>
<div class="reveal"><button type="button" class="btn">Q3. Which detector would you choose for a very fast scan of the whole spectrum, and why?</button><div hidden><p>A photodiode array (or CCD): hundreds of diodes each record one wavelength at the same moment, so a full spectrum takes a fraction of a second (useful for kinetics and HPLC detectors).</p></div></div>
<div class="reveal"><button type="button" class="btn">Q4. ZnO nanoparticles have their edge at 368 nm. Will a ZnO sunscreen look white?</button><div hidden><p>$E_g = 1240/368 = 3.37$ eV. It absorbs only UV (below 368 nm) and scatters visible light, so it looks white while blocking UVA/UVB.</p></div></div>

<div class="box exam"><p class="t">Asked in FAT F1 2025-26 (Q11b) and CAT-2 G1 2025-26 (Q4)</p>
<p>"Describe the working principles and instrumentation of UV-visible spectroscopy" (10 marks, with XRD) and "explain the working principle ... accompanied by a neat sketch" (10 marks). The labelled double-beam diagram is worth 2 to 4 marks on its own: practise drawing it in under 3 minutes.</p></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">UV source and visible source</div><div class="bk">Deuterium lamp (about 190 to 400 nm); tungsten-halogen lamp (about 350 nm upward).</div></div>
<div class="flip"><div class="fr">Job of the monochromator</div><div class="bk">Disperse the light (grating or prism) and pass a narrow band of wavelengths through the exit slit.</div></div>
<div class="flip"><div class="fr">Cuvette for 250 nm work</div><div class="bk">Quartz (fused silica). Glass and plastic absorb UV.</div></div>
<div class="flip"><div class="fr">Advantage of double beam</div><div class="bk">Sample and reference measured together: lamp drift and solvent absorption cancel; stable baseline for scans and kinetics.</div></div>
<div class="flip"><div class="fr">Most sensitive single detector</div><div class="bk">Photomultiplier tube (PMT).</div></div>
<div class="flip"><div class="fr">Keto vs enol bands (slides)</div><div class="bk">Keto: 275 nm, $\varepsilon$ = 20 ($n\pi^*$). Enol: 245 nm, $\varepsilon$ = 1800 ($\pi\pi^*$, conjugated).</div></div>
<div class="flip"><div class="fr">Cis vs trans isomers</div><div class="bk">Trans absorbs at longer $\lambda$ with higher $\varepsilon$ (planar, better conjugated).</div></div>
<div class="flip"><div class="fr">Band gap from a spectrum</div><div class="bk">$E_g \approx 1240/\lambda_{\text{edge}}$ (nm), or extrapolate a Tauc plot.</div></div>
</div>
`,
  quiz: [
    {q: 'The UV source in a UV-Vis spectrophotometer is usually a', o: ['tungsten lamp', 'deuterium lamp', 'sodium lamp', 'Nernst glower'], a: 1, w: 'A D2 lamp gives a continuum from about 190 to 400 nm. Tungsten is the visible source; a sodium lamp gives lines, and a Nernst glower is an IR source.'},
    {q: 'Cuvettes for measurements at 250 nm must be made of', o: ['glass', 'polystyrene', 'quartz', 'NaCl'], a: 2, w: 'Glass and plastics absorb below about 340 nm. NaCl is an IR window and dissolves in water.'},
    {q: 'The main advantage of a double-beam instrument is', o: ['it needs no monochromator', 'it corrects for source fluctuations and solvent absorption', 'it measures IR too', 'it is cheaper'], a: 1, w: 'Sample and reference are compared at the same moment. It still needs a monochromator and is costlier, not cheaper.'},
    {q: 'The most sensitive single-channel detector listed is', o: ['photomultiplier tube', 'thermocouple', 'bolometer', 'Golay cell'], a: 0, w: 'A PMT amplifies each photoelectron by about a million. Thermocouples, bolometers and Golay cells are heat detectors used in IR.'},
    {q: 'A semiconductor with absorption edge at 620 nm has a band gap of about', o: ['1.0 eV', '2.0 eV', '3.0 eV', '6.2 eV'], a: 1, w: '1240/620 = 2.0 eV. 3.0 eV would be an edge at 413 nm.'},
    {q: 'In a double-beam instrument the reference cell contains', o: ['the sample at double concentration', 'the pure solvent', 'air only always', 'a standard dye'], a: 1, w: 'It provides I0 and cancels solvent absorption. Air would not cancel the solvent; a dye would add absorbance.'},
    {q: 'According to your slides, spectrophotometry (the first commercial instrument) was introduced in 1940 by', o: ['Röntgen', 'Arnold O. Beckman', 'W. L. Bragg', 'Kirchhoff'], a: 1, w: 'Beckman (1940). Röntgen discovered X-rays, Bragg explained X-ray diffraction, Kirchhoff applied spectroscopy to chemical analysis in 1859.'},
    {q: String.raw`Vitamin A$_1$ and A$_2$ are measured at $\lambda_{\max}$ of`, o: ['254 and 280 nm', '325 and 351 nm', '450 and 520 nm', '245 and 275 nm'], a: 1, w: 'Slides: A1 at 325 nm, A2 at 351 nm. 245 and 275 nm are the enol and keto bands.'},
    {q: String.raw`The keto form of a $\beta$-diketone shows a weak band at 275 nm ($\varepsilon$ = 20). The transition is`, o: [String.raw`$\pi\rightarrow\pi^*$ of a conjugated system`, String.raw`$n\rightarrow\pi^*$ of an isolated C=O`, String.raw`$\sigma\rightarrow\sigma^*$`, 'charge transfer'], a: 1, w: 'Weak (epsilon 20) and near 280 nm: n to pi-star of the isolated carbonyl. The conjugated enol gives the strong pi to pi-star band at 245 nm.'},
    {q: 'Which detector records the whole spectrum at the same instant?', o: ['photomultiplier tube', 'photodiode array', 'single photocell', 'thermocouple'], a: 1, w: 'A photodiode array has one diode per wavelength band. A PMT or a single photocell reads one wavelength at a time.'},
    {q: 'In a charge-transfer complex of iodine with benzene, iodine acts as the', o: ['electron donor', 'electron acceptor', 'solvent', 'auxochrome'], a: 1, w: 'Benzene (electron rich) donates; iodine (and TCNE) accept. The slide wording swaps these roles.'},
    {q: 'A DNA sample has A260/A280 = 1.8. This indicates', o: ['heavy protein contamination', 'reasonably pure DNA', 'that the DNA is denatured', 'an instrument fault'], a: 1, w: 'Pure DNA gives about 1.8; protein (absorbing at 280 nm) lowers the ratio.'},
    {q: 'The diffraction grating in the monochromator', o: ['converts light to current', 'disperses light so that one wavelength can be selected', 'holds the sample', 'splits the beam into sample and reference'], a: 1, w: 'Rotating the grating sends a different wavelength through the exit slit. The detector converts light; the chopper splits the beam.'},
    {q: 'Narrowing the monochromator slits', o: ['improves resolution but lets less light through', 'increases light and resolution', 'has no effect', 'changes the wavelength'], a: 0, w: 'A narrower band of wavelengths passes (better resolution, closer to monochromatic), but the signal falls and noise rises.'}
  ],

  exam: [
    {q: 'With a neat labelled diagram, explain the instrumentation and working of a double-beam UV-Visible spectrophotometer. Mention the source, monochromator, sample cells and detector used.', m: 10, ans: String.raw`<p><b>Diagram:</b> source (D$_2$ + W lamps) $\rightarrow$ entrance slit $\rightarrow$ monochromator (grating) $\rightarrow$ exit slit $\rightarrow$ beam splitter / rotating chopper $\rightarrow$ sample cell and reference cell (parallel paths) $\rightarrow$ mirrors $\rightarrow$ detector (PMT) $\rightarrow$ amplifier and recorder.</p>
<p><b>Source:</b> deuterium lamp for 190 to 400 nm; tungsten-halogen for 350 to 900 nm (and beyond); changeover near 350 nm.</p>
<p><b>Monochromator:</b> slits, collimating mirror and diffraction grating (or quartz prism) disperse light; rotating the grating selects the wavelength; slit width controls resolution.</p>
<p><b>Beam splitter / chopper:</b> divides the monochromatic beam into two equal beams.</p>
<p><b>Cells:</b> matched 1 cm quartz cuvettes (glass only for visible). Reference contains solvent; sample contains solution.</p>
<p><b>Detector:</b> photomultiplier tube or photodiode converts light to current; the electronics take the ratio of sample and reference signals: $A = \log(I_R/I_S)$.</p>
<p><b>Working:</b> as the grating scans, absorbance at each wavelength is recorded to give the spectrum. Because both beams share the source and optics, lamp fluctuations and solvent absorbance cancel, giving a stable baseline. Advantages over single beam: real-time correction, suited to scanning and kinetics.</p>`},
    {q: 'Discuss any five applications of UV-Visible spectroscopy, including its use to determine the band gap of a semiconductor nanomaterial. Calculate the band gap of ZnO nanoparticles whose absorption edge is at 368 nm.', m: 10, ans: String.raw`<p>(1) Quantitative estimation of compounds via Beer-Lambert calibration (drugs, Fe, Cr, nitrate). (2) Detection of conjugation and chromophores; structure confirmation. (3) Detection of impurities (benzene in ethanol at 255 nm). (4) Kinetics: rate constants from absorbance vs time. (5) pK$_a$ and complex stability constants. (6) DNA/protein quantification and purity (A260/A280). (7) Characterisation of nanoparticles: Au SPR near 520 nm, size from band position.</p>
<p><b>Band gap:</b> semiconductors absorb photons with $h\nu \ge E_g$, so absorbance rises sharply at the edge. $E_g \approx 1240/\lambda_{\text{edge}}$, or more accurately from a Tauc plot: $(\alpha h\nu)^2$ vs $h\nu$ for a direct gap, extrapolating the linear part to the energy axis.</p>
<p>ZnO: $E_g = 1240/368 = 3.37$ eV.</p>`},
    {q: String.raw`(FAT F1 2025-26, Q11b, 10 marks) Describe the working principles and instrumentation of UV-visible spectroscopy and XRD.`, m: 10, ans: String.raw`<p><b>UV-Vis (5):</b> principle: absorption of 200 to 800 nm radiation promotes valence electrons ($\sigma\sigma^*$, $n\sigma^*$, $\pi\pi^*$, $n\pi^*$); $A = \varepsilon c l$. Instrument (double beam): D$_2$ lamp (UV) and W-halogen lamp (visible) $\rightarrow$ entrance slit $\rightarrow$ monochromator (grating) $\rightarrow$ rotating sector/beam splitter $\rightarrow$ matched quartz cuvettes (sample and solvent reference) $\rightarrow$ photomultiplier or photodiode detector $\rightarrow$ ratio $I/I_0$ displayed as $A$ vs $\lambda$.</p>
<p><b>XRD (5):</b> principle: X-rays (about 0.1 nm, comparable to interplanar spacing) are scattered by planes of atoms; reflections from successive planes reinforce when the path difference $2d\sin\theta = n\lambda$ (Bragg's law). Instrument: X-ray tube (heated W filament cathode, electrons accelerated at 25 to 45 kV onto a Cu anode, Cu K$\alpha$ $\lambda$ = 1.5406 Å, Ni filter removes K$\beta$) $\rightarrow$ slits $\rightarrow$ powder sample on a goniometer $\rightarrow$ detector (scintillation, gas-filled or semiconductor) moving through $2\theta$ $\rightarrow$ diffractogram (intensity vs $2\theta$), matched with JCPDS/ICDD files; peak width gives crystallite size by Scherrer's equation.</p>`},
    {q: 'With neat block diagrams, compare single-beam and double-beam UV-Visible spectrophotometers. Explain the function of each component.', m: 10, ans: String.raw`<p><b>Single beam (2):</b> polychromatic source $\rightarrow$ wavelength selector $\rightarrow$ sample compartment $\rightarrow$ detector $\rightarrow$ screen/computer (slides; Beckman 1940). Blank and sample are measured one after the other through the same path.</p>
<p><b>Double beam (3):</b> source $\rightarrow$ monochromator $\rightarrow$ chopper/beam splitter $\rightarrow$ sample cell and reference cell in parallel $\rightarrow$ detector $\rightarrow$ readout of $A = \log(I_0/I)$.</p>
<p><b>Components (3):</b> D$_2$ lamp (UV) and W-halogen lamp (visible) give continuous radiation; monochromator (slits, mirrors, grating or prism) selects a narrow band; matched quartz cuvettes (1 cm) hold solvent and solution; PMT or photodiode converts light to current; electronics take the ratio and plot $A$ vs $\lambda$.</p>
<p><b>Comparison (2):</b> single beam is simpler, cheaper, more light, but lamp drift between blank and sample causes error; double beam measures both simultaneously, cancelling drift and solvent absorbance, so it suits scanning and long kinetic runs, at higher cost.</p>`},
    {q: 'Explain how UV-Visible spectroscopy is used to (a) distinguish conjugated from non-conjugated compounds, (b) distinguish cis and trans isomers, (c) study keto-enol tautomerism, (d) detect charge-transfer complexes.', m: 8, ans: String.raw`<p>(a) <b>(2)</b> A compound with no $\lambda_{\max}$ above 200 nm cannot contain a conjugated chromophore, an aldehyde or keto group, or a benzene ring; conjugation shifts $\pi\rightarrow\pi^*$ to longer wavelength with higher $\varepsilon$ (ethene 171, butadiene 217 nm).</p>
<p>(b) <b>(2)</b> The trans isomer is planar and fully conjugated: longer $\lambda_{\max}$ and higher $\varepsilon$ than the sterically twisted cis isomer (trans-stilbene about 295 nm vs cis about 280 nm).</p>
<p>(c) <b>(2)</b> Keto form: isolated C=O, weak $n\rightarrow\pi^*$ at 275 nm ($\varepsilon$ = 20). Enol: conjugated C=C-C=O, strong $\pi\rightarrow\pi^*$ at 245 nm ($\varepsilon$ = 1800). Band intensities give the keto:enol ratio and how it changes with solvent.</p>
<p>(d) <b>(2)</b> Mixing an electron donor (aniline, benzene) with an acceptor (iodine, tetracyanoethylene) gives a new, often intense band absent from both components, due to transfer of an electron from the donor HOMO to the acceptor LUMO.</p>`},
    {q: String.raw`A $\beta$-diketone ($1.0\times10^{-3}$ M, 1 cm cell) shows $A = 0.72$ at 245 nm ($\varepsilon_{\text{enol}}$ = 1800). (a) Find the percentage of enol. (b) What absorbance would the keto form alone give at 275 nm ($\varepsilon$ = 20)? (c) Comment on why the enol band is so much stronger.`, m: 5, ans: String.raw`<p>(a) [enol] $= 0.72/1800 = 4.0\times10^{-4}$ M: 40 % enol. (2)</p>
<p>(b) [keto] $= 6.0\times10^{-4}$ M; $A_{275} = 20\times6.0\times10^{-4} = 0.012$ (too weak to measure well at this concentration). (2)</p>
<p>(c) The enol band is an allowed $\pi\rightarrow\pi^*$ of a conjugated system; the keto band is a partly forbidden $n\rightarrow\pi^*$. (1)</p>`},
    {q: 'Explain how the band gap of a semiconductor nanomaterial is obtained from its UV-Vis spectrum, with a sketch of a Tauc plot. Calculate the band gaps for absorption edges at 387 nm (TiO2) and 512 nm (CdS), and state which of them is coloured.', m: 6, ans: String.raw`<p><b>Method (3):</b> photons with $h\nu \ge E_g$ promote electrons from valence to conduction band, so absorbance rises sharply at the edge. Quick estimate: $E_g = 1240/\lambda_{\text{edge}}$. Better: compute $\alpha$, plot $(\alpha h\nu)^2$ (direct gap) or $(\alpha h\nu)^{1/2}$ (indirect) against $h\nu$, and extrapolate the straight part to zero: the intercept is $E_g$. Sketch: flat near zero, then a straight rising line, dashed extrapolation to the energy axis.</p>
<p><b>Numericals (2):</b> TiO$_2$: $1240/387 = 3.20$ eV. CdS: $1240/512 = 2.42$ eV.</p>
<p><b>Colour (1):</b> TiO$_2$ absorbs only UV, so it is white; CdS absorbs violet-blue (below 512 nm), so it is yellow.</p>`}
  ]
});

COURSE.lessons.push({
  id: 'm4-5',
  mod: 4,
  title: 'Powder XRD: Bragg\'s law, d-spacing and instrumentation',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">X-rays reflected from successive planes of atoms reinforce only at certain angles. Measuring those angles with Bragg's law gives the spacing between planes, and from that the identity and lattice of a crystalline solid.</p>

<h2>1. X-rays for diffraction</h2>
<div class="box def"><p class="t">Definitions</p>
<p><b>Lattice planes:</b> parallel, equally spaced planes passing through the atoms of a crystal; the perpendicular distance between neighbours is the <b>interplanar spacing</b> $d_{hkl}$. <b>Diffraction:</b> scattering of a wave by a regular array whose spacing is comparable to the wavelength, giving strong beams only in certain directions. <b>Bragg angle</b> $\theta$: the glancing angle between the incident beam and the planes. X-rays (about 0.5 to 2.5 Å for XRD) match interatomic spacings (1 to 5 Å), which is why crystals diffract them and visible light (4000 to 7000 Å) does not.</p></div>
<p>In an X-ray tube, electrons from a hot tungsten filament are accelerated through 30 to 45 kV onto a metal target (anode). They knock out 1s (K-shell) electrons of the target; when 2p electrons drop into the hole, sharp <b>characteristic</b> X-rays are emitted (K$\alpha$; 3p to 1s gives K$\beta$), on top of a continuous background (bremsstrahlung). For a <b>copper</b> target, K$\alpha$ = 0.15406 nm (1.5406 Å). A thin <b>nickel filter</b> absorbs most K$\beta$ (0.1392 nm) so the beam is nearly monochromatic.</p>

<p>The tube output has two parts, shown below for a Cu target at 40 kV. The continuous hump starts abruptly at $\lambda_{min}$, set by the case where one electron converts all its kinetic energy $eV$ into one photon: $\lambda_{min}(\text{Å}) = 12.398/V(\text{kV})$. The sharp lines sit at wavelengths fixed by the target element, which is why they are called characteristic.</p>
<svg viewBox="0 0 480 230" class="fig" role="img" aria-label="X-ray tube output for a copper target at 40 kV: a continuous bremsstrahlung hump starting at a minimum wavelength of 0.31 angstrom, with sharp K-beta (1.39 angstrom) and K-alpha (1.54 angstrom) lines; the nickel absorption edge at 1.49 angstrom lies between them">
<line x1="60" y1="190" x2="455" y2="190" stroke="currentColor" stroke-width="1.2"/><line x1="60" y1="190" x2="60" y2="20" stroke="currentColor" stroke-width="1.2"/>
<text x="60" y="205" text-anchor="middle" font-size="10" fill="currentColor">0.0</text>
<text x="155" y="205" text-anchor="middle" font-size="10" fill="currentColor">0.5</text>
<text x="250" y="205" text-anchor="middle" font-size="10" fill="currentColor">1.0</text>
<text x="345" y="205" text-anchor="middle" font-size="10" fill="currentColor">1.5</text>
<text x="440" y="205" text-anchor="middle" font-size="10" fill="currentColor">2.0</text>
<text x="258" y="222" text-anchor="middle" font-size="11" fill="currentColor">wavelength λ (Å)</text>
<text x="66" y="28" font-size="11" fill="currentColor">intensity</text>
<rect x="342.7" y="20" width="97.3" height="170" class="f-purple" fill-opacity="0.35"/>
<line x1="342.7" y1="20" x2="342.7" y2="190" class="s-purple" stroke-width="1.5" stroke-dasharray="5 4"/>
<path d="M118.9,190.0 L119.8,185.6 L120.8,181.5 L121.8,177.7 L122.7,174.1 L123.7,170.7 L124.6,167.5 L125.5,164.5 L126.5,161.7 L127.5,159.0 L128.4,156.5 L129.3,154.2 L130.3,152.0 L131.2,149.9 L132.2,147.9 L133.2,146.1 L134.1,144.3 L135.1,142.7 L136.0,141.2 L136.9,139.7 L137.9,138.4 L138.8,137.1 L139.8,135.9 L140.8,134.7 L141.7,133.7 L142.7,132.7 L143.6,131.7 L144.6,130.8 L145.5,130.0 L146.4,129.2 L147.4,128.5 L148.3,127.8 L149.3,127.1 L150.2,126.5 L151.2,126.0 L152.1,125.4 L153.1,124.9 L154.1,124.5 L155.0,124.0 L155.9,123.6 L156.9,123.3 L157.9,122.9 L158.8,122.6 L159.8,122.3 L160.7,122.0 L161.7,121.8 L162.6,121.5 L163.6,121.3 L164.5,121.1 L165.4,121.0 L166.4,120.8 L167.3,120.7 L168.3,120.5 L169.2,120.4 L170.2,120.3 L171.1,120.3 L172.1,120.2 L173.1,120.1 L174.0,120.1 L174.9,120.0 L175.9,120.0 L176.8,120.0 L177.8,120.0 L178.8,120.0 L179.7,120.0 L180.7,120.0 L181.6,120.1 L182.6,120.1 L183.5,120.1 L184.4,120.2 L185.4,120.3 L186.4,120.3 L187.3,120.4 L188.2,120.5 L189.2,120.5 L190.2,120.6 L191.1,120.7 L192.1,120.8 L193.0,120.9 L194.0,121.0 L194.9,121.1 L195.9,121.2 L196.8,121.4 L197.8,121.5 L198.7,121.6 L199.7,121.7 L200.6,121.8 L201.6,122.0 L202.5,122.1 L203.4,122.2 L204.4,122.4 L205.3,122.5 L206.3,122.7 L207.2,122.8 L208.2,122.9 L209.2,123.1 L210.1,123.2 L211.0,123.4 L212.0,123.5 L212.9,123.7 L213.9,123.9 L214.8,124.0 L215.8,124.2 L216.8,124.3 L217.7,124.5 L218.7,124.6 L219.6,124.8 L220.5,125.0 L221.5,125.1 L222.4,125.3 L223.4,125.5 L224.3,125.6 L225.3,125.8 L226.2,125.9 L227.2,126.1 L228.2,126.3 L229.1,126.4 L230.1,126.6 L231.0,126.8 L232.0,126.9 L232.9,127.1 L233.8,127.3 L234.8,127.4 L235.8,127.6 L236.7,127.8 L237.7,127.9 L238.6,128.1 L239.6,128.3 L240.5,128.4 L241.5,128.6 L242.4,128.8 L243.4,128.9 L244.3,129.1 L245.3,129.3 L246.2,129.4 L247.2,129.6 L248.1,129.8 L249.1,129.9 L250.0,130.1 L251.0,130.3 L251.9,130.4 L252.8,130.6 L253.8,130.8 L254.7,130.9 L255.7,131.1 L256.6,131.3 L257.6,131.4 L258.5,131.6 L259.5,131.7 L260.4,131.9 L261.4,132.1 L262.4,132.2 L263.3,132.4 L264.2,132.5 L265.2,132.7 L266.1,132.9 L267.1,133.0 L268.0,133.2 L269.0,133.3 L269.9,133.5 L270.9,133.6 L271.9,133.8 L272.8,134.0 L273.8,134.1 L274.7,134.3 L275.6,134.4 L276.6,134.6 L277.6,134.7 L278.5,134.9 L279.5,135.0 L280.4,135.2 L281.4,135.3 L282.3,135.5 L283.2,135.6 L284.2,135.8 L285.1,135.9 L286.1,136.1 L287.1,136.2 L288.0,136.4 L289.0,136.5 L289.9,136.6 L290.9,136.8 L291.8,136.9 L292.8,137.1 L293.7,137.2 L294.6,137.4 L295.6,137.5 L296.6,137.6 L297.5,137.8 L298.5,137.9 L299.4,138.1 L300.4,138.2 L301.3,138.3 L302.2,138.5 L303.2,138.6 L304.1,138.7 L305.1,138.9 L306.0,139.0 L307.0,139.2 L307.9,139.3 L308.9,139.4 L309.9,139.6 L310.8,139.7 L311.8,139.8 L312.7,139.9 L313.6,140.1 L314.6,140.2 L315.5,140.3 L316.5,140.5 L317.4,140.6 L318.4,140.7 L319.4,140.7 L320.3,139.7 L321.2,135.4 L322.2,123.4 L323.1,103.8 L324.1,88.2 L325.1,90.3 L326.0,108.4 L326.9,127.2 L327.9,137.6 L328.9,141.2 L329.8,142.1 L330.8,142.3 L331.7,142.5 L332.7,142.6 L333.6,142.7 L334.6,142.8 L335.5,142.9 L336.4,143.1 L337.4,143.2 L338.4,143.3 L339.3,143.4 L340.2,143.5 L341.2,143.6 L342.2,143.8 L343.1,143.9 L344.1,144.0 L345.0,144.1 L346.0,144.2 L346.9,144.2 L347.9,143.7 L348.8,140.0 L349.8,126.0 L350.7,92.8 L351.7,47.0 L352.6,20.3 L353.6,37.6 L354.5,82.5 L355.5,120.6 L356.4,138.8 L357.4,144.3 L358.3,145.5 L359.3,145.7 L360.2,145.8 L361.2,145.9 L362.1,146.1 L363.1,146.2 L364.0,146.3 L364.9,146.4 L365.9,146.5 L366.9,146.6 L367.8,146.7 L368.8,146.8 L369.7,146.9 L370.6,147.0 L371.6,147.1 L372.6,147.2 L373.5,147.3 L374.4,147.4 L375.4,147.5 L376.4,147.6 L377.3,147.7 L378.2,147.8 L379.2,147.9 L380.2,148.0 L381.1,148.1 L382.1,148.2 L383.0,148.3 L383.9,148.3 L384.9,148.4 L385.9,148.5 L386.8,148.6 L387.8,148.7 L388.7,148.8 L389.7,148.9 L390.6,149.0 L391.6,149.1 L392.5,149.2 L393.5,149.3 L394.4,149.4 L395.4,149.5 L396.3,149.5 L397.2,149.6 L398.2,149.7 L399.2,149.8 L400.1,149.9 L401.1,150.0 L402.0,150.1 L403.0,150.2 L403.9,150.3 L404.9,150.3 L405.8,150.4 L406.8,150.5 L407.7,150.6 L408.7,150.7 L409.6,150.8 L410.6,150.9 L411.5,150.9 L412.4,151.0 L413.4,151.1 L414.4,151.2 L415.3,151.3 L416.2,151.4 L417.2,151.4 L418.1,151.5 L419.1,151.6 L420.1,151.7 L421.0,151.8 L421.9,151.9 L422.9,151.9 L423.9,152.0 L424.8,152.1 L425.8,152.2 L426.7,152.2 L427.7,152.3 L428.6,152.4 L429.6,152.5 L430.5,152.6 L431.4,152.6 L432.4,152.7 L433.4,152.8 L434.3,152.9 L435.2,152.9 L436.2,153.0 L437.2,153.1 L438.1,153.2 L439.1,153.3 L440.0,153.3" fill="none" class="s-blue" stroke-width="2.2"/>
<circle cx="118.9" cy="190" r="4" class="d-red"/>
<text x="124.9" y="182" font-size="10.5" class="t-red">λ_min = 12.398/V = 0.31 Å</text>
<text x="180" y="105" font-size="11" class="t-blue">continuous (bremsstrahlung)</text>
<text x="318.5" y="128" text-anchor="end" font-size="11" class="t-green">Kβ 1.39 Å</text>
<text x="358.7" y="56" font-size="11" class="t-amber">Kα 1.5406 Å</text>
<text x="172.7" y="36" font-size="10" class="t-purple">Ni edge 1.49 Å: Ni absorbs λ shorter than this</text>
</svg>
<h3>X-rays: what your class slides emphasise</h3>
<ul>
<li>Discovered by W. C. Röntgen (1895; Nobel 1901). Wavelength 0.01 to 10 nm, energy 1 to 100 keV, frequency $3\times10^{16}$ to $3\times10^{19}$ Hz. Hard X-rays are the short-wavelength end; X-rays are ionising.</li>
<li><b>Production:</b> an evacuated tube; cathode = tungsten filament (high atomic number 74, high melting point 3422 °C, good thermionic emitter); anode = Cu, Cr, Mo, W (chosen for the application); accelerating voltage 25 to 150 kV. Fast electrons hitting the anode are suddenly decelerated.</li>
<li><b>Continuous (white) X-rays, bremsstrahlung</b> ("braking radiation"): electrons slowed in the field of the nucleus lose kinetic energy as a continuous spread of X-ray wavelengths.</li>
<li><b>Characteristic X-rays</b> (Barkla, 1909): the electron knocks out a K-shell electron; an L electron filling the hole emits K$\alpha$, an M electron emits K$\beta$. Sharp lines, used for diffraction.</li>
</ul>
<div class="tw"><table>
<tr><th>Anode</th><th>Cr</th><th>Fe</th><th>Co</th><th>Cu</th><th>Mo</th></tr>
<tr><td>K$\alpha$ (Å)</td><td>2.29</td><td>1.94</td><td>1.79</td><td>1.54 (1.5406)</td><td>0.71</td></tr>
</table></div>
<div class="box danger"><p class="t">Slide check</p>
<p>The slide also lists W as 2.13 Å. Tungsten's K$\alpha$ line is about 0.21 Å (59 keV); the value 2.13 Å is off by a factor of ten. Cu K$\alpha$ is the line used in almost all laboratory XRD.</p></div>
<h3>Crystalline, polycrystalline, amorphous</h3>
<p>Slide definitions: <b>crystalline</b> = the whole solid is one orderly array; <b>polycrystalline</b> = ordered within many small segments (crystallites); <b>amorphous</b> = no long-range order (SiO$_2$ can be quartz or glass with the same formula). XRD tells them apart non-destructively (next section). "Every crystalline substance gives a pattern; the same substance always gives the same pattern; in a mixture each substance gives its pattern independently": the XRD pattern is a fingerprint.</p>

<h2>2. Bragg's law</h2>
<p>Treat each set of parallel lattice planes as partly reflecting mirrors. Two rays reflect from neighbouring planes separated by $d$. The lower ray travels an extra distance $AO + OB = d\sin\theta + d\sin\theta = 2d\sin\theta$. The reflected rays reinforce only if this is a whole number of wavelengths.</p>
<svg viewBox="0 0 480 250" class="fig" role="img" aria-label="Bragg reflection: two X-rays reflected from adjacent lattice planes a distance d apart; the lower ray travels the extra path AO plus OB equal to 2d sin theta">
<line x1="20" y1="80" x2="430" y2="80" class="s-gray" stroke-width="1.2" stroke-dasharray="4 4"/>
<circle cx="40" cy="80" r="5" class="d-blue"/><circle cx="85" cy="80" r="5" class="d-blue"/><circle cx="130" cy="80" r="5" class="d-blue"/><circle cx="175" cy="80" r="5" class="d-blue"/><circle cx="220" cy="80" r="5" class="d-blue"/><circle cx="265" cy="80" r="5" class="d-blue"/><circle cx="310" cy="80" r="5" class="d-blue"/><circle cx="355" cy="80" r="5" class="d-blue"/><circle cx="400" cy="80" r="5" class="d-blue"/>
<line x1="20" y1="140" x2="430" y2="140" class="s-gray" stroke-width="1.2" stroke-dasharray="4 4"/>
<circle cx="40" cy="140" r="5" class="d-blue"/><circle cx="85" cy="140" r="5" class="d-blue"/><circle cx="130" cy="140" r="5" class="d-blue"/><circle cx="175" cy="140" r="5" class="d-blue"/><circle cx="220" cy="140" r="5" class="d-blue"/><circle cx="265" cy="140" r="5" class="d-blue"/><circle cx="310" cy="140" r="5" class="d-blue"/><circle cx="355" cy="140" r="5" class="d-blue"/><circle cx="400" cy="140" r="5" class="d-blue"/>
<line x1="20" y1="200" x2="430" y2="200" class="s-gray" stroke-width="1.2" stroke-dasharray="4 4"/>
<circle cx="40" cy="200" r="5" class="d-blue"/><circle cx="85" cy="200" r="5" class="d-blue"/><circle cx="130" cy="200" r="5" class="d-blue"/><circle cx="175" cy="200" r="5" class="d-blue"/><circle cx="220" cy="200" r="5" class="d-blue"/><circle cx="265" cy="200" r="5" class="d-blue"/><circle cx="310" cy="200" r="5" class="d-blue"/><circle cx="355" cy="200" r="5" class="d-blue"/><circle cx="400" cy="200" r="5" class="d-blue"/>
<line x1="104.7" y1="25" x2="200" y2="80" class="s-red" stroke-width="2.2"/>
<line x1="52.8" y1="55" x2="200" y2="140" class="s-red" stroke-width="2.2"/>
<line x1="200" y1="80" x2="286.6" y2="30" class="s-red" stroke-width="2.2"/>
<polygon points="295.3,25 289.1,34.3 284.1,25.7" class="d-red"/>
<line x1="200" y1="140" x2="338.5" y2="60" class="s-red" stroke-width="2.2"/>
<polygon points="347.2,55 341.0,64.3 336.0,55.7" class="d-red"/>
<line x1="200" y1="80" x2="174" y2="125" class="s-green" stroke-width="1.5" stroke-dasharray="3 3"/>
<line x1="200" y1="80" x2="226" y2="125" class="s-green" stroke-width="1.5" stroke-dasharray="3 3"/>
<line x1="174" y1="125" x2="200" y2="140" class="s-amber" stroke-width="5"/>
<line x1="200" y1="140" x2="226" y2="125" class="s-amber" stroke-width="5"/>
<text x="168" y="121" text-anchor="end" font-size="12" class="t-green">A</text>
<text x="232" y="121" font-size="12" class="t-green">B</text>
<text x="200" y="160" text-anchor="middle" font-size="12" fill="currentColor">O</text>
<text x="200" y="70" text-anchor="middle" font-size="11" fill="currentColor">C</text>
<text x="166" y="76" text-anchor="middle" font-size="13" class="t-red">θ</text>
<text x="234" y="76" text-anchor="middle" font-size="13" class="t-red">θ</text>
<line x1="448" y1="84" x2="448" y2="136" stroke="currentColor" stroke-width="1.2"/>
<polygon points="448,80 444,88 452,88" fill="currentColor"/><polygon points="448,140 444,132 452,132" fill="currentColor"/>
<text x="456" y="114" font-size="13" class="t-purple">d</text>
<text x="10" y="18" font-size="11" class="t-red">incident X-rays (λ)</text>
<text x="470" y="18" text-anchor="end" font-size="11" class="t-red">reflected rays in phase</text>
<text x="240" y="238" text-anchor="middle" font-size="12" class="t-acc">extra path AO + OB = d sinθ + d sinθ = 2d sinθ = nλ</text>
</svg>
<div class="steps"><p class="t">Derive Bragg's law step by step</p>
<div class="st"><p><b>Set-up.</b> Monochromatic X-rays (wavelength $\lambda$) strike a set of parallel planes, spacing $d$, at glancing angle $\theta$. Ray 1 reflects at atom C on the top plane; ray 2 travels on to atom O on the plane below.</p></div>
<div class="st"><p><b>Construct.</b> Drop perpendiculars from C onto the incoming and outgoing parts of ray 2, meeting them at A and B. Up to A (and after B) the two rays have travelled equal distances.</p></div>
<div class="st"><p><b>Extra path.</b> Ray 2 travels the extra distance $AO + OB$. In right triangle CAO the angle at C is $\theta$ and the hypotenuse CO $= d$, so $AO = d\sin\theta$; likewise $OB = d\sin\theta$. Extra path $= 2d\sin\theta$.</p></div>
<div class="st"><p><b>Condition.</b> The reflected rays reinforce (constructive interference) only if the extra path is a whole number of wavelengths: $2d\sin\theta = n\lambda$, $n = 1, 2, 3, \dots$ This is Bragg's law (W. H. and W. L. Bragg, 1913).</p></div>
<div class="st"><p><b>Consequences.</b> Since $\sin\theta \le 1$, reflection needs $n\lambda \le 2d$, so only a few orders appear. At any other angle the rays from thousands of planes cancel, giving almost no intensity: the pattern is a set of sharp peaks.</p></div>
</div>
<div class="box formula"><p class="t">Key formulas</p>
$$n\lambda = 2d\sin\theta \qquad (n = 1, 2, 3,\dots;\ \theta = \text{Bragg angle} = \tfrac12(2\theta))$$
$$\text{Cubic crystals: } d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}} \quad\Rightarrow\quad \sin^2\theta = \frac{\lambda^2}{4a^2}(h^2+k^2+l^2)$$
<p>Diffraction is possible only if $\lambda \le 2d$. Instruments record intensity against $2\theta$ (angle between incident and diffracted beams), so halve the reading to get $\theta$.</p></div>

<h2>2a. Miller indices</h2>
<div class="box def"><p class="t">Miller indices (hkl)</p>
<p>Three smallest whole numbers that name a family of parallel lattice planes. They are the reciprocals of the plane's intercepts on the a, b, c axes (in units of the cell edges), cleared of fractions. A plane parallel to an axis has intercept $\infty$, so its index is 0; a negative intercept is written with a bar, e.g. $(\bar{1}10)$. Indices are written in round brackets without commas.</p></div>
<svg viewBox="0 0 540 200" class="fig" role="img" aria-label="Three planes in a cubic unit cell: (100) is a cube face, (110) cuts two axes diagonally, (111) cuts all three axes">
<polygon points="70,120 160,120 160,30 70,30" fill="none" class="s-gray" stroke-width="1.5"/>
<polygon points="120,150 160,120 160,30 120,60" class="s-blue f-blue" stroke-width="2" fill-opacity="0.8"/>
<polygon points="30,150 120,150 120,60 30,60" fill="none" class="s-gray" stroke-width="1.5"/>
<line x1="30" y1="150" x2="70" y2="120" class="s-gray" stroke-width="1.5"/>
<line x1="120" y1="150" x2="160" y2="120" class="s-gray" stroke-width="1.5"/>
<line x1="120" y1="60" x2="160" y2="30" class="s-gray" stroke-width="1.5"/>
<line x1="30" y1="60" x2="70" y2="30" class="s-gray" stroke-width="1.5"/>
<text x="95" y="178" text-anchor="middle" font-size="12" class="t-blue">(100): d = a</text>
<polygon points="250,120 340,120 340,30 250,30" fill="none" class="s-gray" stroke-width="1.5"/>
<polygon points="300,150 250,120 250,30 300,60" class="s-green f-green" stroke-width="2" fill-opacity="0.8"/>
<polygon points="210,150 300,150 300,60 210,60" fill="none" class="s-gray" stroke-width="1.5"/>
<line x1="210" y1="150" x2="250" y2="120" class="s-gray" stroke-width="1.5"/>
<line x1="300" y1="150" x2="340" y2="120" class="s-gray" stroke-width="1.5"/>
<line x1="300" y1="60" x2="340" y2="30" class="s-gray" stroke-width="1.5"/>
<line x1="210" y1="60" x2="250" y2="30" class="s-gray" stroke-width="1.5"/>
<text x="275" y="178" text-anchor="middle" font-size="12" class="t-green">(110): d = a/√2</text>
<polygon points="430,120 520,120 520,30 430,30" fill="none" class="s-gray" stroke-width="1.5"/>
<polygon points="480,150 430,120 390,60" class="s-red f-red" stroke-width="2" fill-opacity="0.8"/>
<polygon points="390,150 480,150 480,60 390,60" fill="none" class="s-gray" stroke-width="1.5"/>
<line x1="390" y1="150" x2="430" y2="120" class="s-gray" stroke-width="1.5"/>
<line x1="480" y1="150" x2="520" y2="120" class="s-gray" stroke-width="1.5"/>
<line x1="480" y1="60" x2="520" y2="30" class="s-gray" stroke-width="1.5"/>
<line x1="390" y1="60" x2="430" y2="30" class="s-gray" stroke-width="1.5"/>
<text x="455" y="178" text-anchor="middle" font-size="12" class="t-red">(111): d = a/√3</text>
<text x="75" y="166" text-anchor="middle" font-size="10" class="t-mute">a (x)</text>
<text x="22" y="105" text-anchor="end" font-size="10" class="t-mute">c</text>
<text x="44" y="134" font-size="10" class="t-mute">b</text>
<text x="270" y="196" text-anchor="middle" font-size="10" class="t-mute">intercepts: (100) at a, ∞, ∞; (110) at a, b, ∞; (111) at a, b, c</text>
</svg>
<div class="steps"><p class="t">Find the Miller indices of a plane with intercepts 2a, 3b and ∞c</p>
<div class="st"><p><b>1. Intercepts</b> in cell units: 2, 3, $\infty$.</p></div>
<div class="st"><p><b>2. Reciprocals:</b> $\tfrac12, \tfrac13, \tfrac1\infty = 0$.</p></div>
<div class="st"><p><b>3. Clear fractions:</b> multiply by the LCM 6: 3, 2, 0.</p></div>
<div class="st"><p><b>4. Write in brackets:</b> (320). Check: $d_{320} = a/\sqrt{9+4+0} = a/\sqrt{13}$ for a cubic cell.</p></div>
</div>
<div class="tw"><table>
<tr><th>Planes in a cube</th><th>Intercepts</th><th>$h^2+k^2+l^2$</th><th>$d$ (cubic)</th><th>$d$ for Si, $a$ = 5.431 Å</th></tr>
<tr><td class="b">(100)</td><td>a, ∞, ∞</td><td>1</td><td>$a$</td><td>5.431 Å</td></tr>
<tr><td class="g">(110)</td><td>a, b, ∞</td><td>2</td><td>$a/\sqrt2$</td><td>3.840 Å</td></tr>
<tr><td class="r">(111)</td><td>a, b, c</td><td>3</td><td>$a/\sqrt3$</td><td>3.136 Å</td></tr>
<tr><td class="p">(200)</td><td>a/2, ∞, ∞</td><td>4</td><td>$a/2$</td><td>2.716 Å</td></tr>
</table></div>
<div class="box tip"><p class="t">Memory hook</p>
<p>Higher Miller indices mean more closely spaced planes, smaller $d$ and a larger Bragg angle. So the low-index peaks (111), (200) come first on a $2\theta$ scan, and $(200)$ planes are exactly half as far apart as $(100)$, which is how a second-order (100) reflection gets indexed as (200).</p></div>

<h2>3. The powder method</h2>
<p>A finely ground powder contains millions of tiny crystallites in random orientations. For every set of planes, some crystallites are oriented at exactly the right Bragg angle, so each $d$-spacing produces a cone of diffracted X-rays at $2\theta$. Scanning a detector through $2\theta$ gives a <b>diffractogram</b>: a series of peaks, the fingerprint of the crystalline phase.</p>

<div class="tw"><table>
<tr><th>Sample</th><th>What the X-ray pattern looks like</th><th>Why</th></tr>
<tr><td>Single-crystal Si wafer</td><td>a few very sharp, intense reflections (only planes that happen to satisfy Bragg; spots on an area detector)</td><td>one orientation for the whole sample</td></tr>
<tr><td>Polycrystalline Si</td><td>full set of sharp peaks at all allowed $2\theta$ (28.4°, 47.3°, 56.1° ... for Cu K$\alpha$); rings on an area detector</td><td>millions of randomly oriented crystallites</td></tr>
<tr><td>Amorphous Si</td><td>one or two broad humps, no sharp peaks</td><td>only short-range order, no repeating planes</td></tr>
</table></div>

<svg viewBox="0 0 480 250" class="fig" role="img" aria-label="XRD patterns of silicon with Cu K-alpha: a single-crystal wafer shows one very sharp peak, polycrystalline silicon shows the full set of sharp peaks at 28.4, 47.3, 56.1, 69.1 and 76.4 degrees, amorphous silicon shows only broad humps">
<line x1="60" y1="222" x2="455" y2="222" stroke="currentColor" stroke-width="1.2"/>
<text x="60" y="236" text-anchor="middle" font-size="10" fill="currentColor">20</text>
<text x="125" y="236" text-anchor="middle" font-size="10" fill="currentColor">30</text>
<text x="190" y="236" text-anchor="middle" font-size="10" fill="currentColor">40</text>
<text x="255" y="236" text-anchor="middle" font-size="10" fill="currentColor">50</text>
<text x="320" y="236" text-anchor="middle" font-size="10" fill="currentColor">60</text>
<text x="385" y="236" text-anchor="middle" font-size="10" fill="currentColor">70</text>
<text x="450" y="236" text-anchor="middle" font-size="10" fill="currentColor">80</text>
<text x="258" y="249" text-anchor="middle" font-size="11" fill="currentColor">2θ (degrees), Cu Kα</text>
<path d="M60.0,72.0 L61.0,72.0 L62.0,72.0 L63.0,72.0 L64.0,72.0 L65.0,72.0 L66.0,72.0 L67.0,72.0 L68.0,72.0 L69.0,72.0 L70.0,72.0 L71.0,72.0 L72.0,72.0 L73.0,72.0 L74.0,72.0 L75.0,72.0 L76.0,72.0 L77.0,72.0 L78.0,72.0 L79.0,72.0 L80.0,72.0 L81.0,72.0 L82.0,72.0 L83.0,72.0 L84.0,72.0 L85.0,72.0 L86.0,72.0 L87.0,72.0 L88.0,72.0 L89.0,72.0 L90.0,72.0 L91.0,72.0 L92.0,72.0 L93.0,72.0 L94.0,72.0 L95.0,72.0 L96.0,72.0 L97.0,72.0 L98.0,72.0 L99.0,72.0 L100.0,72.0 L101.0,72.0 L102.0,72.0 L103.0,72.0 L104.0,72.0 L105.0,72.0 L106.0,72.0 L107.0,72.0 L108.0,72.0 L109.0,72.0 L110.0,72.0 L111.0,72.0 L112.0,72.0 L113.0,72.0 L114.0,72.0 L115.0,72.0 L116.0,72.0 L117.0,72.0 L118.0,72.0 L119.0,72.0 L120.0,72.0 L121.0,72.0 L122.0,72.0 L123.0,72.0 L124.0,72.0 L125.0,72.0 L126.0,72.0 L127.0,72.0 L128.0,72.0 L129.0,72.0 L130.0,72.0 L131.0,72.0 L132.0,72.0 L133.0,72.0 L134.0,72.0 L135.0,72.0 L136.0,72.0 L137.0,72.0 L138.0,72.0 L139.0,72.0 L140.0,72.0 L141.0,72.0 L142.0,72.0 L143.0,72.0 L144.0,72.0 L145.0,72.0 L146.0,72.0 L147.0,72.0 L148.0,72.0 L149.0,72.0 L150.0,72.0 L151.0,72.0 L152.0,72.0 L153.0,72.0 L154.0,72.0 L155.0,72.0 L156.0,72.0 L157.0,72.0 L158.0,72.0 L159.0,72.0 L160.0,72.0 L161.0,72.0 L162.0,72.0 L163.0,72.0 L164.0,72.0 L165.0,72.0 L166.0,72.0 L167.0,72.0 L168.0,72.0 L169.0,72.0 L170.0,72.0 L171.0,72.0 L172.0,72.0 L173.0,72.0 L174.0,72.0 L175.0,72.0 L176.0,72.0 L177.0,72.0 L178.0,72.0 L179.0,72.0 L180.0,72.0 L181.0,72.0 L182.0,72.0 L183.0,72.0 L184.0,72.0 L185.0,72.0 L186.0,72.0 L187.0,72.0 L188.0,72.0 L189.0,72.0 L190.0,72.0 L191.0,72.0 L192.0,72.0 L193.0,72.0 L194.0,72.0 L195.0,72.0 L196.0,72.0 L197.0,72.0 L198.0,72.0 L199.0,72.0 L200.0,72.0 L201.0,72.0 L202.0,72.0 L203.0,72.0 L204.0,72.0 L205.0,72.0 L206.0,72.0 L207.0,72.0 L208.0,72.0 L209.0,72.0 L210.0,72.0 L211.0,72.0 L212.0,72.0 L213.0,72.0 L214.0,72.0 L215.0,72.0 L216.0,72.0 L217.0,72.0 L218.0,72.0 L219.0,72.0 L220.0,72.0 L221.0,72.0 L222.0,72.0 L223.0,72.0 L224.0,72.0 L225.0,72.0 L226.0,72.0 L227.0,72.0 L228.0,72.0 L229.0,72.0 L230.0,72.0 L231.0,72.0 L232.0,72.0 L233.0,72.0 L234.0,72.0 L235.0,72.0 L236.0,72.0 L237.0,72.0 L238.0,72.0 L239.0,72.0 L240.0,72.0 L241.0,72.0 L242.0,72.0 L243.0,72.0 L244.0,72.0 L245.0,72.0 L246.0,72.0 L247.0,72.0 L248.0,72.0 L249.0,72.0 L250.0,72.0 L251.0,72.0 L252.0,72.0 L253.0,72.0 L254.0,72.0 L255.0,72.0 L256.0,72.0 L257.0,72.0 L258.0,72.0 L259.0,72.0 L260.0,72.0 L261.0,72.0 L262.0,72.0 L263.0,72.0 L264.0,72.0 L265.0,72.0 L266.0,72.0 L267.0,72.0 L268.0,72.0 L269.0,72.0 L270.0,72.0 L271.0,72.0 L272.0,72.0 L273.0,72.0 L274.0,72.0 L275.0,72.0 L276.0,72.0 L277.0,72.0 L278.0,72.0 L279.0,72.0 L280.0,72.0 L281.0,72.0 L282.0,72.0 L283.0,72.0 L284.0,72.0 L285.0,72.0 L286.0,72.0 L287.0,72.0 L288.0,72.0 L289.0,72.0 L290.0,72.0 L291.0,72.0 L292.0,72.0 L293.0,72.0 L294.0,72.0 L295.0,72.0 L296.0,72.0 L297.0,72.0 L298.0,72.0 L299.0,72.0 L300.0,72.0 L301.0,72.0 L302.0,72.0 L303.0,72.0 L304.0,72.0 L305.0,72.0 L306.0,72.0 L307.0,72.0 L308.0,72.0 L309.0,72.0 L310.0,72.0 L311.0,72.0 L312.0,72.0 L313.0,72.0 L314.0,72.0 L315.0,72.0 L316.0,72.0 L317.0,72.0 L318.0,72.0 L319.0,72.0 L320.0,72.0 L321.0,72.0 L322.0,72.0 L323.0,72.0 L324.0,72.0 L325.0,72.0 L326.0,72.0 L327.0,72.0 L328.0,72.0 L329.0,72.0 L330.0,72.0 L331.0,72.0 L332.0,72.0 L333.0,72.0 L334.0,72.0 L335.0,72.0 L336.0,72.0 L337.0,72.0 L338.0,72.0 L339.0,72.0 L340.0,72.0 L341.0,72.0 L342.0,72.0 L343.0,72.0 L344.0,72.0 L345.0,72.0 L346.0,72.0 L347.0,72.0 L348.0,72.0 L349.0,72.0 L350.0,72.0 L351.0,72.0 L352.0,72.0 L353.0,72.0 L354.0,72.0 L355.0,72.0 L356.0,72.0 L357.0,72.0 L358.0,72.0 L359.0,72.0 L360.0,72.0 L361.0,72.0 L362.0,72.0 L363.0,72.0 L364.0,72.0 L365.0,72.0 L366.0,72.0 L367.0,72.0 L368.0,72.0 L369.0,72.0 L370.0,72.0 L371.0,72.0 L372.0,72.0 L373.0,72.0 L374.0,72.0 L375.0,71.9 L376.0,70.8 L377.0,63.7 L378.0,43.1 L379.0,21.6 L380.0,28.1 L381.0,52.9 L382.0,67.9 L383.0,71.6 L384.0,72.0 L385.0,72.0 L386.0,72.0 L387.0,72.0 L388.0,72.0 L389.0,72.0 L390.0,72.0 L391.0,72.0 L392.0,72.0 L393.0,72.0 L394.0,72.0 L395.0,72.0 L396.0,72.0 L397.0,72.0 L398.0,72.0 L399.0,72.0 L400.0,72.0 L401.0,72.0 L402.0,72.0 L403.0,72.0 L404.0,72.0 L405.0,72.0 L406.0,72.0 L407.0,72.0 L408.0,72.0 L409.0,72.0 L410.0,72.0 L411.0,72.0 L412.0,72.0 L413.0,72.0 L414.0,72.0 L415.0,72.0 L416.0,72.0 L417.0,72.0 L418.0,72.0 L419.0,72.0 L420.0,72.0 L421.0,72.0 L422.0,72.0 L423.0,72.0 L424.0,72.0 L425.0,72.0 L426.0,72.0 L427.0,72.0 L428.0,72.0 L429.0,72.0 L430.0,72.0 L431.0,72.0 L432.0,72.0 L433.0,72.0 L434.0,72.0 L435.0,72.0 L436.0,72.0 L437.0,72.0 L438.0,72.0 L439.0,72.0 L440.0,72.0 L441.0,72.0 L442.0,72.0 L443.0,72.0 L444.0,72.0 L445.0,72.0 L446.0,72.0 L447.0,72.0 L448.0,72.0 L449.0,72.0 L450.0,72.0 L451.0,72.0 L452.0,72.0 L453.0,72.0 L454.0,72.0 L455.0,72.0" fill="none" class="s-red" stroke-width="2"/>
<text x="64" y="64" font-size="11" class="t-red">single-crystal Si wafer (100): only (400)</text>
<path d="M60.0,150.0 L61.0,150.0 L62.0,150.0 L63.0,150.0 L64.0,150.0 L65.0,150.0 L66.0,150.0 L67.0,150.0 L68.0,150.0 L69.0,150.0 L70.0,150.0 L71.0,150.0 L72.0,150.0 L73.0,150.0 L74.0,150.0 L75.0,150.0 L76.0,150.0 L77.0,150.0 L78.0,150.0 L79.0,150.0 L80.0,150.0 L81.0,150.0 L82.0,150.0 L83.0,150.0 L84.0,150.0 L85.0,150.0 L86.0,150.0 L87.0,150.0 L88.0,150.0 L89.0,150.0 L90.0,150.0 L91.0,150.0 L92.0,150.0 L93.0,150.0 L94.0,150.0 L95.0,150.0 L96.0,150.0 L97.0,150.0 L98.0,150.0 L99.0,150.0 L100.0,150.0 L101.0,150.0 L102.0,150.0 L103.0,150.0 L104.0,150.0 L105.0,150.0 L106.0,150.0 L107.0,150.0 L108.0,150.0 L109.0,150.0 L110.0,149.9 L111.0,148.8 L112.0,143.2 L113.0,126.9 L114.0,102.8 L115.0,92.1 L116.0,107.4 L117.0,131.2 L118.0,145.0 L119.0,149.2 L120.0,149.9 L121.0,150.0 L122.0,150.0 L123.0,150.0 L124.0,150.0 L125.0,150.0 L126.0,150.0 L127.0,150.0 L128.0,150.0 L129.0,150.0 L130.0,150.0 L131.0,150.0 L132.0,150.0 L133.0,150.0 L134.0,150.0 L135.0,150.0 L136.0,150.0 L137.0,150.0 L138.0,150.0 L139.0,150.0 L140.0,150.0 L141.0,150.0 L142.0,150.0 L143.0,150.0 L144.0,150.0 L145.0,150.0 L146.0,150.0 L147.0,150.0 L148.0,150.0 L149.0,150.0 L150.0,150.0 L151.0,150.0 L152.0,150.0 L153.0,150.0 L154.0,150.0 L155.0,150.0 L156.0,150.0 L157.0,150.0 L158.0,150.0 L159.0,150.0 L160.0,150.0 L161.0,150.0 L162.0,150.0 L163.0,150.0 L164.0,150.0 L165.0,150.0 L166.0,150.0 L167.0,150.0 L168.0,150.0 L169.0,150.0 L170.0,150.0 L171.0,150.0 L172.0,150.0 L173.0,150.0 L174.0,150.0 L175.0,150.0 L176.0,150.0 L177.0,150.0 L178.0,150.0 L179.0,150.0 L180.0,150.0 L181.0,150.0 L182.0,150.0 L183.0,150.0 L184.0,150.0 L185.0,150.0 L186.0,150.0 L187.0,150.0 L188.0,150.0 L189.0,150.0 L190.0,150.0 L191.0,150.0 L192.0,150.0 L193.0,150.0 L194.0,150.0 L195.0,150.0 L196.0,150.0 L197.0,150.0 L198.0,150.0 L199.0,150.0 L200.0,150.0 L201.0,150.0 L202.0,150.0 L203.0,150.0 L204.0,150.0 L205.0,150.0 L206.0,150.0 L207.0,150.0 L208.0,150.0 L209.0,150.0 L210.0,150.0 L211.0,150.0 L212.0,150.0 L213.0,150.0 L214.0,150.0 L215.0,150.0 L216.0,150.0 L217.0,150.0 L218.0,150.0 L219.0,150.0 L220.0,150.0 L221.0,150.0 L222.0,150.0 L223.0,150.0 L224.0,150.0 L225.0,150.0 L226.0,150.0 L227.0,150.0 L228.0,150.0 L229.0,150.0 L230.0,150.0 L231.0,150.0 L232.0,150.0 L233.0,149.8 L234.0,148.3 L235.0,142.6 L236.0,130.6 L237.0,119.3 L238.0,120.8 L239.0,133.3 L240.0,144.3 L241.0,148.8 L242.0,149.9 L243.0,150.0 L244.0,150.0 L245.0,150.0 L246.0,150.0 L247.0,150.0 L248.0,150.0 L249.0,150.0 L250.0,150.0 L251.0,150.0 L252.0,150.0 L253.0,150.0 L254.0,150.0 L255.0,150.0 L256.0,150.0 L257.0,150.0 L258.0,150.0 L259.0,150.0 L260.0,150.0 L261.0,150.0 L262.0,150.0 L263.0,150.0 L264.0,150.0 L265.0,150.0 L266.0,150.0 L267.0,150.0 L268.0,150.0 L269.0,150.0 L270.0,150.0 L271.0,150.0 L272.0,150.0 L273.0,150.0 L274.0,150.0 L275.0,150.0 L276.0,150.0 L277.0,150.0 L278.0,150.0 L279.0,150.0 L280.0,150.0 L281.0,150.0 L282.0,150.0 L283.0,150.0 L284.0,150.0 L285.0,150.0 L286.0,150.0 L287.0,150.0 L288.0,150.0 L289.0,150.0 L290.0,149.9 L291.0,149.5 L292.0,147.6 L293.0,142.1 L294.0,134.7 L295.0,132.2 L296.0,137.5 L297.0,144.8 L298.0,148.7 L299.0,149.8 L300.0,150.0 L301.0,150.0 L302.0,150.0 L303.0,150.0 L304.0,150.0 L305.0,150.0 L306.0,150.0 L307.0,150.0 L308.0,150.0 L309.0,150.0 L310.0,150.0 L311.0,150.0 L312.0,150.0 L313.0,150.0 L314.0,150.0 L315.0,150.0 L316.0,150.0 L317.0,150.0 L318.0,150.0 L319.0,150.0 L320.0,150.0 L321.0,150.0 L322.0,150.0 L323.0,150.0 L324.0,150.0 L325.0,150.0 L326.0,150.0 L327.0,150.0 L328.0,150.0 L329.0,150.0 L330.0,150.0 L331.0,150.0 L332.0,150.0 L333.0,150.0 L334.0,150.0 L335.0,150.0 L336.0,150.0 L337.0,150.0 L338.0,150.0 L339.0,150.0 L340.0,150.0 L341.0,150.0 L342.0,150.0 L343.0,150.0 L344.0,150.0 L345.0,150.0 L346.0,150.0 L347.0,150.0 L348.0,150.0 L349.0,150.0 L350.0,150.0 L351.0,150.0 L352.0,150.0 L353.0,150.0 L354.0,150.0 L355.0,150.0 L356.0,150.0 L357.0,150.0 L358.0,150.0 L359.0,150.0 L360.0,150.0 L361.0,150.0 L362.0,150.0 L363.0,150.0 L364.0,150.0 L365.0,150.0 L366.0,150.0 L367.0,150.0 L368.0,150.0 L369.0,150.0 L370.0,150.0 L371.0,150.0 L372.0,150.0 L373.0,150.0 L374.0,150.0 L375.0,150.0 L376.0,149.7 L377.0,148.7 L378.0,146.8 L379.0,145.1 L380.0,145.6 L381.0,147.6 L382.0,149.2 L383.0,149.8 L384.0,150.0 L385.0,150.0 L386.0,150.0 L387.0,150.0 L388.0,150.0 L389.0,150.0 L390.0,150.0 L391.0,150.0 L392.0,150.0 L393.0,150.0 L394.0,150.0 L395.0,150.0 L396.0,150.0 L397.0,150.0 L398.0,150.0 L399.0,150.0 L400.0,150.0 L401.0,150.0 L402.0,150.0 L403.0,150.0 L404.0,150.0 L405.0,150.0 L406.0,150.0 L407.0,150.0 L408.0,150.0 L409.0,150.0 L410.0,150.0 L411.0,150.0 L412.0,150.0 L413.0,150.0 L414.0,150.0 L415.0,150.0 L416.0,150.0 L417.0,150.0 L418.0,150.0 L419.0,150.0 L420.0,150.0 L421.0,150.0 L422.0,150.0 L423.0,149.7 L424.0,148.6 L425.0,146.1 L426.0,143.4 L427.0,143.4 L428.0,146.1 L429.0,148.6 L430.0,149.7 L431.0,150.0 L432.0,150.0 L433.0,150.0 L434.0,150.0 L435.0,150.0 L436.0,150.0 L437.0,150.0 L438.0,150.0 L439.0,150.0 L440.0,150.0 L441.0,150.0 L442.0,150.0 L443.0,150.0 L444.0,150.0 L445.0,150.0 L446.0,150.0 L447.0,150.0 L448.0,150.0 L449.0,150.0 L450.0,150.0 L451.0,150.0 L452.0,150.0 L453.0,150.0 L454.0,150.0 L455.0,150.0" fill="none" class="s-blue" stroke-width="2"/>
<text x="64" y="142" font-size="11" class="t-blue">polycrystalline Si</text>
<text x="114.9" y="88.0" text-anchor="middle" font-size="9.5" class="t-blue">(111)</text>
<text x="237.4" y="114.0" text-anchor="middle" font-size="9.5" class="t-blue">(220)</text>
<text x="294.8" y="128.0" text-anchor="middle" font-size="9.5" class="t-blue">(311)</text>
<text x="426.5" y="139.0" text-anchor="middle" font-size="9.5" class="t-blue">(331)</text>
<path d="M60.0,211.3 L62.0,211.0 L64.0,210.8 L66.0,210.4 L68.0,210.0 L70.0,209.6 L72.0,209.0 L74.0,208.4 L76.0,207.6 L78.0,206.8 L80.0,205.9 L82.0,204.9 L84.0,203.7 L86.0,202.5 L88.0,201.3 L90.0,200.0 L92.0,198.7 L94.0,197.3 L96.0,196.0 L98.0,194.8 L100.0,193.6 L102.0,192.6 L104.0,191.7 L106.0,191.0 L108.0,190.4 L110.0,190.1 L112.0,190.0 L114.0,190.1 L116.0,190.4 L118.0,191.0 L120.0,191.7 L122.0,192.6 L124.0,193.6 L126.0,194.8 L128.0,196.0 L130.0,197.3 L132.0,198.7 L134.0,200.0 L136.0,201.3 L138.0,202.5 L140.0,203.7 L142.0,204.9 L144.0,205.9 L146.0,206.8 L148.0,207.6 L150.0,208.4 L152.0,209.0 L154.0,209.6 L156.0,210.0 L158.0,210.4 L160.0,210.8 L162.0,211.0 L164.0,211.2 L166.0,211.4 L168.0,211.6 L170.0,211.7 L172.0,211.7 L174.0,211.8 L176.0,211.8 L178.0,211.9 L180.0,211.9 L182.0,211.9 L184.0,211.9 L186.0,211.9 L188.0,211.9 L190.0,211.9 L192.0,211.9 L194.0,211.8 L196.0,211.8 L198.0,211.7 L200.0,211.7 L202.0,211.6 L204.0,211.5 L206.0,211.4 L208.0,211.3 L210.0,211.2 L212.0,211.0 L214.0,210.8 L216.0,210.6 L218.0,210.4 L220.0,210.2 L222.0,209.9 L224.0,209.6 L226.0,209.3 L228.0,208.9 L230.0,208.6 L232.0,208.2 L234.0,207.7 L236.0,207.3 L238.0,206.9 L240.0,206.4 L242.0,205.9 L244.0,205.5 L246.0,205.0 L248.0,204.6 L250.0,204.1 L252.0,203.7 L254.0,203.3 L256.0,203.0 L258.0,202.7 L260.0,202.5 L262.0,202.3 L264.0,202.1 L266.0,202.0 L268.0,202.0 L270.0,202.0 L272.0,202.1 L274.0,202.3 L276.0,202.5 L278.0,202.7 L280.0,203.0 L282.0,203.3 L284.0,203.7 L286.0,204.1 L288.0,204.6 L290.0,205.0 L292.0,205.5 L294.0,205.9 L296.0,206.4 L298.0,206.9 L300.0,207.3 L302.0,207.7 L304.0,208.2 L306.0,208.6 L308.0,208.9 L310.0,209.3 L312.0,209.6 L314.0,209.9 L316.0,210.2 L318.0,210.4 L320.0,210.6 L322.0,210.8 L324.0,211.0 L326.0,211.2 L328.0,211.3 L330.0,211.4 L332.0,211.5 L334.0,211.6 L336.0,211.7 L338.0,211.7 L340.0,211.8 L342.0,211.8 L344.0,211.9 L346.0,211.9 L348.0,211.9 L350.0,211.9 L352.0,211.9 L354.0,212.0 L356.0,212.0 L358.0,212.0 L360.0,212.0 L362.0,212.0 L364.0,212.0 L366.0,212.0 L368.0,212.0 L370.0,212.0 L372.0,212.0 L374.0,212.0 L376.0,212.0 L378.0,212.0 L380.0,212.0 L382.0,212.0 L384.0,212.0 L386.0,212.0 L388.0,212.0 L390.0,212.0 L392.0,212.0 L394.0,212.0 L396.0,212.0 L398.0,212.0 L400.0,212.0 L402.0,212.0 L404.0,212.0 L406.0,212.0 L408.0,212.0 L410.0,212.0 L412.0,212.0 L414.0,212.0 L416.0,212.0 L418.0,212.0 L420.0,212.0 L422.0,212.0 L424.0,212.0 L426.0,212.0 L428.0,212.0 L430.0,212.0 L432.0,212.0 L434.0,212.0 L436.0,212.0 L438.0,212.0 L440.0,212.0 L442.0,212.0 L444.0,212.0 L446.0,212.0 L448.0,212.0 L450.0,212.0 L452.0,212.0 L454.0,212.0" fill="none" class="s-amber" stroke-width="2"/>
<text x="300" y="185" font-size="11" class="t-amber">amorphous Si: broad humps only</text>
<text x="379.3" y="16" text-anchor="middle" font-size="9.5" class="t-red">(400) 69.1°</text>
</svg>

<h2>4. Instrumentation (powder diffractometer)</h2>
<svg viewBox="0 0 480 240" class="fig" role="img" aria-label="Powder diffractometer in Bragg-Brentano geometry: X-ray tube, nickel filter and slits, flat powder sample at the centre of the goniometer circle, receiving slit and detector, computer plotting intensity against two theta">
<path d="M110.0,170.0 A130,130 0 0 1 370.0,170.0" fill="none" class="s-gray" stroke-width="1.2" stroke-dasharray="5 4"/>
<text x="240" y="30" text-anchor="middle" font-size="10" class="t-mute">goniometer circle (detector moves along it)</text>
<g transform="rotate(32 129.8 101.1)"><rect x="79.8" y="87.1" width="62" height="28" rx="5" class="f-amber s-amber" stroke-width="1.5"/></g>
<text x="119.8" y="71.1" text-anchor="middle" font-size="10.5" class="t-amber">X-ray tube (Cu anode)</text>
<line x1="137.8" y1="106.1" x2="236.0" y2="167.0" class="s-red" stroke-width="2.2"/>
<line x1="183.5" y1="118.2" x2="168.6" y2="141.9" class="s-purple" stroke-width="4"/>
<text x="160" y="150" text-anchor="end" font-size="10" class="t-purple">Ni filter +</text><text x="160" y="162" text-anchor="end" font-size="10" class="t-purple">Soller/divergence slits</text>
<rect x="205" y="172" width="70" height="9" class="f-blue s-blue" stroke-width="1.5"/>
<text x="240" y="216" text-anchor="middle" font-size="10.5" class="t-blue">flat powder sample (turns θ)</text>
<line x1="244.0" y1="167.0" x2="342.2" y2="106.1" class="s-red" stroke-width="2.2"/>
<line x1="311.9" y1="113.3" x2="322.5" y2="130.3" class="s-gray" stroke-width="3"/>
<g transform="rotate(-32 350.2 101.1)"><rect x="344.2" y="87.1" width="48" height="28" rx="5" class="f-green s-green" stroke-width="1.5"/></g>
<text x="370.2" y="71.1" text-anchor="middle" font-size="10.5" class="t-green">detector (turns 2θ)</text>
<text x="325.2" y="141.8" font-size="10" class="t-mute">receiving slit</text>
<text x="190" y="169" text-anchor="end" font-size="13" class="t-red">θ</text><text x="300" y="150" font-size="13" class="t-red">θ</text>
<line x1="240" y1="170" x2="286.6" y2="199.1" class="s-red" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M278.2,193.8 A45,45 0 0 0 278.2,146.2" fill="none" class="s-acc" stroke-width="1.5"/>
<text x="292" y="192" font-size="12" class="t-acc">2θ</text><text x="180" y="234" text-anchor="middle" font-size="10" class="t-acc">2θ: undeviated beam (dashed) to diffracted beam</text>
<rect x="372" y="200" width="100" height="32" rx="5" class="f-teal s-teal" stroke-width="1.2"/><text x="422" y="220" text-anchor="middle" font-size="10" class="t-teal">computer: I vs 2θ</text>
<line x1="365.2" y1="121.1" x2="422" y2="200" class="s-teal" stroke-width="1.2" stroke-dasharray="3 3"/>
</svg>
<ul>
<li><b>X-ray source:</b> sealed tube with Cu (or Mo, Co) anode, water-cooled; Be window.</li>
<li><b>Filter / monochromator:</b> Ni foil (for Cu) removes K$\beta$; or a crystal monochromator.</li>
<li><b>Slits:</b> divergence slit and Soller slits (parallel plates) define and collimate the beam; receiving slit before the detector.</li>
<li><b>Sample holder:</b> flat powder pressed into a holder (or a thin film) at the centre of the goniometer; may spin to improve randomness.</li>
<li><b>Goniometer:</b> in Bragg-Brentano geometry the sample turns through $\theta$ while the detector turns through $2\theta$ (or tube and detector both move by $\theta$), keeping the focusing condition.</li>
<li><b>Detector:</b> scintillation counter, proportional counter or modern silicon strip / area detectors; counts photons vs angle.</li>
<li><b>Data system:</b> plots intensity vs $2\theta$; software matches peaks against the <b>ICDD (JCPDS) database</b>.</li>
</ul>
<h3>Reading a pattern</h3>
<div class="tw"><table>
<tr><th>Feature of pattern</th><th>Information</th></tr>
<tr><td>Peak positions ($2\theta$)</td><td>$d$-spacings $\rightarrow$ phase identity, lattice parameters, unit cell</td></tr>
<tr><td>Peak intensities</td><td>atom positions in the cell, amount of each phase, preferred orientation</td></tr>
<tr><td>Peak widths</td><td>crystallite size (Scherrer, next lesson) and microstrain</td></tr>
<tr><td>Broad hump, no sharp peaks</td><td>amorphous material (glass, amorphous polymer)</td></tr>
</table></div>

<div class="tool"><p class="tt">Cubic peak predictor <span>where will (hkl) appear?</span></p>
<div class="row"><label>a (nm) <input data-x="cp-a" value="0.4078" size="7"></label><label>h <input data-x="cp-h" value="1" size="2"></label><label>k <input data-x="cp-k" value="1" size="2"></label><label>l <input data-x="cp-l" value="1" size="2"></label><label>wavelength (nm) <input data-x="cp-w" value="0.15406" size="8"></label><button class="btn" data-x="cp-go">Predict</button></div>
<div class="out" data-x="cp-out"></div></div>

<div class="tool"><p class="tt">Bragg's law / d-spacing calculator <span>pick the unknown; angles in degrees; lengths in Å</span></p>
<div class="row"><label>solve for <select data-x="bg-u"><option value="d">d (spacing)</option><option value="l">wavelength</option><option value="t">angle</option></select></label><label>order n <input data-x="bg-n" value="1" size="2"></label><label>angle given as <select data-x="bg-a"><option value="th">theta</option><option value="tt">2theta</option></select></label></div>
<div class="row"><label>wavelength <input data-x="bg-l" value="0.9" size="7"></label><label>d <input data-x="bg-d" value="3.69" size="7"></label><label>angle <input data-x="bg-t" value="7" size="7"></label><button class="btn" data-x="bg-go">Solve</button></div>
<div class="out" data-x="bg-out"></div></div>


<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">Gold shows its strongest peak (111) at $2\theta = 38.18°$ with Cu K$\alpha$ radiation ($\lambda = 0.15406$ nm). Find $d_{111}$ and the lattice parameter $a$ (gold is cubic).</p>
<p class="sol">Solution</p>
<ol><li>$\theta = 38.18/2 = 19.09°$; $\sin\theta = 0.32705$.</li>
<li>$d = \lambda/(2\sin\theta) = 0.15406/(2\times0.32705) = 0.2355$ nm (first order).</li>
<li>$a = d\sqrt{h^2+k^2+l^2} = 0.2355\times\sqrt3 = 0.4079$ nm.</li></ol>
<p class="ans">Answer: $d_{111} = 0.2355$ nm; $a = 0.408$ nm (literature 0.4078 nm)</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">NaCl is cubic with $a = 0.5640$ nm. At what $2\theta$ does the (200) reflection appear with Cu K$\alpha$?</p>
<p class="sol">Solution</p>
<ol><li>$d_{200} = 0.5640/\sqrt{4} = 0.2820$ nm.</li>
<li>$\sin\theta = \lambda/2d = 0.15406/0.5640 = 0.27316$; $\theta = 15.85°$.</li></ol>
<p class="ans">Answer: $2\theta = 31.70°$</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">First-order reflection from planes with $d = 0.30$ nm occurs at $\theta = 12.0°$. Find the X-ray wavelength.</p>
<p class="sol">Solution</p>
<ol><li>$\lambda = 2d\sin\theta/n = 2\times0.30\times\sin12.0°/1 = 0.60\times0.20791$.</li></ol>
<p class="ans">Answer: $\lambda = 0.125$ nm</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">For the gold (111) planes ($d = 0.2355$ nm), find the angle of the second-order reflection with Cu K$\alpha$.</p>
<p class="sol">Solution</p>
<ol><li>$\sin\theta_2 = 2\lambda/2d = 0.15406/0.2355 = 0.6542$.</li>
<li>$\theta_2 = 40.86°$, $2\theta_2 = 81.7°$. (In practice it is indexed as the (222) peak, since $d_{222} = d_{111}/2$.)</li></ol>
<p class="ans">Answer: $2\theta \approx 81.7°$</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">X-rays of wavelength 0.9 Å are diffracted in the first order at an angle of 7°. What is the spacing between adjacent planes, in Å?</p>
<p class="sol">Solution</p>
<ol><li>Given $\lambda = 0.9$ Å $= 0.9\times10^{-10}$ m, $\theta = 7°$, $n = 1$.</li>
<li>Bragg: $2d\sin\theta = n\lambda$, so $d = n\lambda/(2\sin\theta)$.</li>
<li>$\sin7° = 0.12187$; $2\sin7° = 0.24374$.</li>
<li>$d = 0.9\times10^{-10}/0.24374 = 3.692\times10^{-10}$ m.</li></ol>
<p class="ans">Answer: $d = 3.69\times10^{-10}$ m = 3.69 Å (0.369 nm)</p></div>

<div class="box danger"><p class="t">Slide check</p>
<p>The slide writes the result as $d = 3.6946\times10^{-10}$ <b>cm</b>. The unit is wrong: $\lambda$ was entered in metres, so $d = 3.69\times10^{-10}$ <b>m</b> = 3.69 Å ($10^{-10}$ cm would be 0.01 Å). The extra digits (3.6946) come from rounding $2\sin7°$ to 0.2436; with $\sin7° = 0.12187$ the value is 3.692 Å. Both round to 3.69 Å.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides)</p>
<p class="q">The slides state that Cu K$\alpha$ has energy 8.04 keV and wavelength 1.5406 Å. Check that these agree.</p>
<p class="sol">Solution</p>
<ol><li>$\lambda = hc/E$; handy form: $\lambda(\text{Å}) = 12.398/E(\text{keV})$.</li>
<li>$\lambda = 12.398/8.04 = 1.542$ Å.</li>
<li>Conversely $E = 12.398/1.5406 = 8.05$ keV.</li></ol>
<p class="ans">Answer: consistent (8.04 to 8.05 keV ↔ 1.54 Å)</p></div>


<div class="wex"><p class="lab">Worked example 7: index polycrystalline silicon</p>
<p class="q">Polycrystalline Si gives its first peak, (111), at $2\theta = 28.44°$ with Cu K$\alpha$ (1.5406 Å). Find $d_{111}$ and the lattice parameter, then predict where (220) appears.</p>
<p class="sol">Solution</p>
<ol><li>$\theta = 14.22°$; $\sin\theta = 0.24565$; $d_{111} = 1.5406/(2\times0.24565) = 3.136$ Å.</li>
<li>$a = d\sqrt{3} = 3.136\times1.732 = 5.431$ Å (the accepted value for Si).</li>
<li>$d_{220} = 5.431/\sqrt8 = 1.920$ Å; $\sin\theta = 1.5406/3.840 = 0.4012$; $\theta = 23.65°$.</li></ol>
<p class="ans">Answer: $d_{111} = 3.136$ Å, $a = 5.431$ Å; (220) at $2\theta = 47.30°$</p></div>

<div class="steps"><p class="t">Worked example 8: how many orders can appear?</p>
<div class="st"><p><b>Question.</b> For the slide data ($d = 3.692$ Å, $\lambda = 0.9$ Å), find the angles of the second- and third-order reflections and the highest possible order.</p></div>
<div class="st"><p><b>n = 2:</b> $\sin\theta = 2\times0.9/(2\times3.692) = 0.2438$; $\theta = 14.11°$.</p></div>
<div class="st"><p><b>n = 3:</b> $\sin\theta = 2.7/7.384 = 0.3657$; $\theta = 21.45°$.</p></div>
<div class="st"><p><b>Highest order:</b> $\sin\theta \le 1$ needs $n \le 2d/\lambda = 7.384/0.9 = 8.2$, so $n_{max} = 8$.</p></div>
<div class="st"><p><b>Answer:</b> 14.11°, 21.45°, and at most 8 orders. For gold (111) with Cu K$\alpha$, $2d/\lambda = 0.4710/0.15406 = 3.06$, so only 3 orders.</p></div>
</div>

<div class="wex"><p class="lab">Worked example 9: cut-off wavelength and line energies</p>
<p class="q">A Cu tube runs at 40 kV. Find $\lambda_{min}$ of the continuous spectrum. Find the photon energy of Mo K$\alpha$ (0.7107 Å).</p>
<p class="sol">Solution</p>
<ol><li>$\lambda_{min} = hc/eV$, i.e. $\lambda_{min}(\text{Å}) = 12.398/V(\text{kV}) = 12.398/40 = 0.310$ Å. (At 30 kV it would be 0.413 Å.)</li>
<li>$E = 12.398/0.7107 = 17.44$ keV.</li></ol>
<p class="ans">Answer: $\lambda_{min} = 0.31$ Å; Mo K$\alpha$ = 17.4 keV. The tube voltage must exceed the K-shell binding energy (8.98 kV for Cu) for K lines to appear at all.</p></div>

<div class="wex"><p class="lab">Worked example 10: same planes, different tube</p>
<p class="q">$\alpha$-Fe is body-centred cubic with $a = 2.814$ Å. Find $d_{110}$ and the (110) peak position with Mo K$\alpha$ (0.7107 Å) and with Cu K$\alpha$ (1.5406 Å).</p>
<p class="sol">Solution</p>
<ol><li>$d_{110} = 2.814/\sqrt2 = 1.990$ Å.</li>
<li>Mo: $\sin\theta = 0.7107/3.980 = 0.1786$; $\theta = 10.29°$, $2\theta = 20.57°$.</li>
<li>Cu: $\sin\theta = 1.5406/3.980 = 0.3871$; $\theta = 22.78°$, $2\theta = 45.55°$.</li></ol>
<p class="ans">Answer: $d = 1.990$ Å; $2\theta = 20.6°$ (Mo) and $45.6°$ (Cu). Shorter wavelength squeezes the pattern to lower angles.</p></div>

<div class="wex"><p class="lab">Worked example 11: is the crystal cubic fcc?</p>
<p class="q">Aluminium (Cu K$\alpha$) shows its first two peaks at $2\theta = 38.47°$ and $44.72°$. Show that the ratio of $\sin^2\theta$ values fits a face-centred cubic lattice and find $a$.</p>
<p class="sol">Solution</p>
<ol><li>$\sin^2(19.235°) = 0.10853$; $\sin^2(22.36°) = 0.14472$.</li>
<li>Ratio $= 0.10853/0.14472 = 0.750 = 3/4$, matching $h^2+k^2+l^2 = 3$ and 4: the (111), (200) pair typical of fcc.</li>
<li>$a^2 = \lambda^2(h^2+k^2+l^2)/(4\sin^2\theta) = 1.5406^2\times3/(4\times0.10853)$, so $a = 4.050$ Å.</li></ol>
<p class="ans">Answer: ratio 3:4, fcc; $a = 4.05$ Å</p></div>

<div class="wex"><p class="lab">Worked example 12: from (hkl) to 2θ</p>
<p class="q">A cubic crystal has $a = 0.500$ nm. Find $d_{112}$ and its first-order $2\theta$ with Cu K$\alpha$.</p>
<p class="sol">Solution</p>
<ol><li>$h^2+k^2+l^2 = 1+1+4 = 6$; $d_{112} = 0.500/\sqrt6 = 0.2041$ nm.</li>
<li>$\sin\theta = 0.15406/(2\times0.2041) = 0.3774$; $\theta = 22.17°$.</li></ol>
<p class="ans">Answer: $d_{112} = 0.2041$ nm; $2\theta = 44.34°$</p></div>

<div class="reveal"><button class="btn">Try it first: d from a peak</button><div hidden>
<p>A peak appears at $2\theta = 40.00°$ with Cu K$\alpha$. $\theta = 20.00°$, $\sin\theta = 0.34202$, $d = 0.15406/(2\times0.34202) = 0.2252$ nm (2.252 Å).</p></div></div>
<div class="reveal"><button class="btn">Try it first: Miller indices</button><div hidden>
<p>Intercepts a, a/2, $\infty$. Reciprocals 1, 2, 0, already whole numbers, so the plane is (120). For a cubic cell $d_{120} = a/\sqrt5$.</p></div></div>
<div class="reveal"><button class="btn">Try it first: too-small spacing</button><div hidden>
<p>Can Cu K$\alpha$ (1.5406 Å) be diffracted by planes with $d = 0.70$ Å? Bragg needs $\lambda \le 2d = 1.40$ Å, so no. With Mo K$\alpha$ (0.7107 Å): $\sin\theta = 0.7107/1.40 = 0.5076$, $\theta = 30.5°$. This is why Mo tubes reach smaller $d$-spacings.</p></div></div>
<div class="reveal"><button class="btn">Try it first: KCl (200)</button><div hidden>
<p>KCl, cubic, $a = 6.29$ Å. $d_{200} = 3.145$ Å; $\sin\theta = 1.5406/6.290 = 0.2449$; $\theta = 14.18°$; $2\theta = 28.36°$.</p></div></div>

<h3>UV-Visible spectroscopy and XRD side by side</h3>
<div class="tw"><table>
<tr><th>Feature</th><th>UV-Visible</th><th>Powder XRD</th></tr>
<tr><td>Radiation</td><td class="b">200 to 800 nm</td><td class="p">about 0.1 nm (Cu K$\alpha$ 0.154 nm)</td></tr>
<tr><td>Interaction</td><td class="b">absorption: electronic transitions</td><td class="p">elastic scattering and interference (diffraction)</td></tr>
<tr><td>Key law</td><td class="b">$A = \varepsilon b c$</td><td class="p">$n\lambda = 2d\sin\theta$</td></tr>
<tr><td>Plot</td><td class="b">absorbance vs wavelength</td><td class="p">intensity vs $2\theta$</td></tr>
<tr><td>Sample</td><td class="b">dilute solution in a cuvette (or film)</td><td class="p">fine powder or thin film; must be crystalline for peaks</td></tr>
<tr><td>Tells you</td><td class="g">conjugation, concentration, band gap</td><td class="g">phase, lattice constants, crystallinity, crystallite size</td></tr>
<tr><td>Destructive?</td><td class="g">no</td><td class="g">no</td></tr>
</table></div>

<div class="box exam"><p class="t">Exam focus</p>
<p>Asked in CAT-2 B2 2026-27 (Q5a: the non-destructive technique to tell single-crystal, polycrystalline and amorphous Si apart), FAT G1 2025-26 (Q6: XRD instrument diagram and Bragg's law) and FAT F1 2025-26 (Q11b: principle and instrumentation of XRD). Draw the Bragg diagram with labelled $d$, $\theta$ and the extra path; label every block of the diffractometer; always convert $2\theta$ to $\theta$ before using Bragg's law.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Putting $2\theta$ into Bragg's law. Use $\theta$, half the reading.</li>
<li>Calculator in radians when entering degrees (or the reverse).</li>
<li>Mixing Å and nm: 1.5406 Å = 0.15406 nm. Keep $\lambda$ and $d$ in the same unit.</li>
<li>Forgetting $\sqrt{\;}$ in $d = a/\sqrt{h^2+k^2+l^2}$.</li>
<li>Saying XRD works on amorphous solids like crystalline ones. They give only broad humps.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Bragg's law</div><div class="bk">$n\lambda = 2d\sin\theta$; $\theta$ is half the $2\theta$ reading.</div></div>
<div class="flip"><div class="fr">Cubic d-spacing</div><div class="bk">$d_{hkl} = a/\sqrt{h^2+k^2+l^2}$</div></div>
<div class="flip"><div class="fr">Cu K$\alpha$ wavelength and energy</div><div class="bk">1.5406 Å (0.15406 nm), 8.05 keV</div></div>
<div class="flip"><div class="fr">Role of the Ni filter</div><div class="bk">Its absorption edge (1.49 Å) lies between Cu K$\beta$ (1.39 Å) and K$\alpha$ (1.54 Å), so it removes K$\beta$.</div></div>
<div class="flip"><div class="fr">Miller indices recipe</div><div class="bk">Intercepts, reciprocals, clear fractions, brackets: (2a, 3b, ∞c) gives (320).</div></div>
<div class="flip"><div class="fr">Single-crystal vs poly vs amorphous Si</div><div class="bk">A few sharp spots; full set of sharp peaks (28.4°, 47.3°, 56.1°); broad humps only.</div></div>
<div class="flip"><div class="fr">Condition for any reflection</div><div class="bk">$n\lambda \le 2d$, so $n_{max}$ = whole part of $2d/\lambda$.</div></div>
<div class="flip"><div class="fr">Cut-off wavelength</div><div class="bk">$\lambda_{min}(\text{Å}) = 12.398/V(\text{kV})$: 0.31 Å at 40 kV.</div></div>
</div>
`,
  quiz: [
    {q: 'In Bragg\'s law $n\\lambda = 2d\\sin\\theta$, $\\theta$ is', o: ['the angle between incident and diffracted beams', 'the angle between the incident beam and the lattice planes', 'the detector angle 2θ', 'the angle of the sample holder from vertical'], a: 1, w: 'θ is the glancing angle between the beam and the planes. The angle between incident and diffracted beams is 2θ, which is what the detector reads; the sample-holder tilt is not part of the law.'},
    {q: 'The wavelength of Cu K$\\alpha$ radiation is', o: ['0.0711 nm', '0.15406 nm', '1.5406 nm', '154 nm'], a: 1, w: '1.5406 Å = 0.15406 nm. 0.0711 nm is Mo Kα; 1.5406 nm confuses Å with nm; 154 nm is ultraviolet, not an X-ray.'},
    {q: 'A Ni filter is used with a Cu tube to', o: ['remove K$\\beta$ radiation', 'increase intensity', 'cool the target', 'remove K$\\alpha$'], a: 0, w: 'The Ni absorption edge (1.49 Å) lies between Cu Kβ (1.39 Å) and Kα (1.54 Å), so Kβ is absorbed. A filter lowers intensity, does nothing for cooling (water does that), and removing Kα would destroy the useful line.'},
    {q: 'For a cubic crystal, $d_{110}$ equals', o: ['$a$', '$a/2$', '$a/\\sqrt2$', '$a\\sqrt2$'], a: 2, w: 'h²+k²+l² = 1+1+0 = 2, so d = a/√2. a is d₁₀₀, a/2 is d₂₀₀, and a√2 is larger than the cell edge, which no plane spacing can be.'},
    {q: 'A peak at $2\\theta = 30°$ with $\\lambda$ = 0.154 nm corresponds to $d$ =', o: ['0.154 nm', '0.298 nm', '0.308 nm', '0.149 nm'], a: 1, w: 'Use θ = 15°: d = 0.154/(2 sin 15°) = 0.154/0.5176 = 0.298 nm. 0.154 nm is just λ; 0.308 nm uses sin 30° = 0.5 wrongly; 0.149 nm forgets the factor 2.'},
    {q: 'An amorphous solid gives an XRD pattern with', o: ['sharp peaks', 'a broad hump', 'no signal at all', 'one sharp peak only'], a: 1, w: 'Amorphous solids have only short-range order, so they scatter X-rays into broad humps. Sharp peaks need repeating planes; there is always some scattered signal.'},
    {q: 'Unknown phases are identified by comparing d-values with the', o: ['ICDD (JCPDS) database', 'periodic table', 'NMR library', 'Beer-Lambert plot'], a: 0, w: 'The ICDD Powder Diffraction File lists d-values and intensities of known phases. The periodic table, NMR libraries and Beer-Lambert plots hold no diffraction data.'},
    {q: String.raw`The Miller indices of a plane with intercepts 2a, 3b and $\infty$c are`, o: ['(230)', '(320)', '(23∞)', '(110)'], a: 1, w: String.raw`Reciprocals 1/2, 1/3, 0; times 6 gives 3, 2, 0. (230) forgets to take reciprocals; ∞ is never written as an index; (110) ignores the actual intercepts.`},
    {q: String.raw`For a cubic crystal with $a$ = 0.500 nm, $d_{112}$ is`, o: ['0.204 nm', '0.289 nm', '0.250 nm', '0.125 nm'], a: 0, w: String.raw`0.500/√6 = 0.204 nm. 0.289 nm uses √3, 0.250 nm divides by 2 (that is $d_{200}$) and 0.125 nm divides by 4 instead of √6.`},
    {q: String.raw`Planes with $d$ = 0.2355 nm and Cu K$\alpha$ (0.15406 nm): the highest order of reflection possible is`, o: ['1', '2', '3', '6'], a: 2, w: String.raw`n ≤ 2d/λ = 3.06, so n = 3. Orders 1 and 2 exist but are not the highest; 6 forgets that sin θ cannot exceed 1.`},
    {q: String.raw`The short-wavelength limit of the continuous X-ray spectrum from a tube at 40 kV is about`, o: ['0.031 Å', '0.31 Å', '1.54 Å', '3.1 Å'], a: 1, w: String.raw`λmin = 12.398/40 = 0.31 Å. 1.54 Å is the Cu Kα line (independent of voltage); 0.031 and 3.1 Å are factor-of-ten slips.`},
    {q: String.raw`A polycrystalline silicon sample (Cu K$\alpha$) differs from a single-crystal Si wafer because it shows`, o: ['broad humps only', 'the full set of sharp peaks such as 28.4°, 47.3°, 56.1°', 'no diffraction at all', 'only one peak at 69.1°'], a: 1, w: String.raw`Random crystallites let every allowed plane satisfy Bragg. Broad humps mean amorphous Si; a lone (400) peak at 69.1° is what a (100) wafer gives; crystalline Si always diffracts.`},
    {q: String.raw`Why does visible light not give Bragg diffraction from crystals?`, o: ['It is not electromagnetic', 'Its wavelength (400 to 700 nm) is far larger than 2d (a few Å)', 'It is absorbed by all crystals', 'Its photons carry too much energy'], a: 1, w: String.raw`Bragg needs λ ≤ 2d. Light is electromagnetic, many crystals are transparent to it, and its photons carry less energy than X-ray photons, not more.`},
    {q: String.raw`In a Bragg-Brentano diffractometer, while the sample turns through $\theta$ the detector turns through`, o: [String.raw`$\theta/2$`, String.raw`$\theta$`, String.raw`$2\theta$`, String.raw`$90° - \theta$`], a: 2, w: String.raw`The diffracted beam makes 2θ with the incident beam, so the detector must move at twice the sample rate. The other choices would lose the reflecting condition as the scan proceeds.`}
  ],
  exam: [
    {q: 'Derive Bragg\'s law with a neat diagram. Explain the principle and instrumentation of a powder X-ray diffractometer.', m: 10, ans: String.raw`<p><b>Derivation:</b> X-rays of wavelength $\lambda$ fall at glancing angle $\theta$ on parallel planes separated by $d$. Ray 1 reflects from the top plane at an atom, ray 2 from the next plane at O. Drop perpendiculars from the upper atom to the incident and reflected parts of ray 2 at A and B. Extra path of ray 2 $= AO + OB$; in the right triangles, $AO = OB = d\sin\theta$. Constructive interference requires the path difference to be $n\lambda$: $n\lambda = 2d\sin\theta$.</p>
<p><b>Principle of powder XRD:</b> a powder has randomly oriented crystallites, so for every set of planes some crystallites satisfy Bragg's condition; each $d$ gives a diffraction cone at $2\theta$. The pattern of $2\theta$ positions and intensities is a fingerprint of the phase.</p>
<p><b>Instrumentation:</b> (1) X-ray tube: heated W filament, electrons accelerated (30 to 45 kV) to Cu anode; Cu K$\alpha$, $\lambda$ = 0.15406 nm. (2) Ni filter removes K$\beta$. (3) Divergence and Soller slits collimate. (4) Flat powder sample at goniometer centre. (5) Goniometer: sample rotates $\theta$, detector $2\theta$ (Bragg-Brentano). (6) Detector: scintillation/proportional/solid-state counter. (7) Recorder: intensity vs $2\theta$; phase identified with the ICDD database.</p>`},
    {q: 'Copper is face-centred cubic with $a = 0.3615$ nm. Calculate the $2\theta$ values of its (111), (200) and (220) reflections with Cu K$\alpha$ radiation (0.15406 nm).', m: 6, ans: String.raw`<p>(111): $d = 0.3615/\sqrt3 = 0.2087$ nm; $\sin\theta = 0.15406/0.4174 = 0.3691$; $2\theta = 43.32°$.</p>
<p>(200): $d = 0.3615/2 = 0.18075$ nm; $\sin\theta = 0.4262$; $2\theta = 50.45°$.</p>
<p>(220): $d = 0.3615/\sqrt8 = 0.1278$ nm; $\sin\theta = 0.6027$; $2\theta = 74.13°$.</p>`},
    {q: 'X-rays of wavelength 0.071 nm (Mo K$\\alpha$) are reflected in the first order from planes of spacing 0.2355 nm. Find the glancing angle. What would it be with Cu K$\\alpha$?', m: 4, ans: String.raw`<p>Mo: $\sin\theta = 0.07107/(2\times0.2355) = 0.1509$; $\theta = 8.68°$ ($2\theta = 17.36°$).</p><p>Cu: $\sin\theta = 0.15406/0.471 = 0.3271$; $\theta = 19.09°$ ($2\theta = 38.18°$). Shorter wavelength gives smaller angles.</p>`},
    {q: String.raw`(CAT-2 B2 2026-27, Q5a, 5 marks) Identify and explain the principle and applications of the non-destructive technique used to differentiate single-crystal, polycrystalline and amorphous silicon.`, m: 5, ans: String.raw`<p><b>Technique:</b> X-ray diffraction (powder XRD).</p>
<p><b>Principle:</b> X-rays (Cu K$\alpha$, 1.5406 Å) are comparable to interplanar spacings; rays reflected from successive planes reinforce only when $2d\sin\theta = n\lambda$ (Bragg). A diffractometer scans $2\theta$ and records intensity.</p>
<p><b>Differentiation:</b> single-crystal Si gives only a few very sharp, intense reflections (one orientation, spots); polycrystalline Si gives the full set of sharp peaks (111) 28.4°, (220) 47.3°, (311) 56.1° (random crystallites, rings); amorphous Si gives only broad humps (no long-range order). Peak width also gives crystallite size (Scherrer).</p>
<p><b>Applications:</b> phase identification with JCPDS/ICDD files, crystalline vs amorphous, lattice parameters and symmetry, crystallite size and strain, texture of polycrystalline films; non-destructive, no vacuum needed.</p>`}
,
    {q: String.raw`Define Miller indices and give the procedure to find them. Find the indices of a plane with intercepts 2a, 3b, ∞c. For a cubic crystal with $a$ = 4.05 Å, calculate $d_{100}$, $d_{110}$ and $d_{111}$ and the $2\theta$ of the (111) reflection with Cu K$\alpha$ (1.5406 Å).`, m: 8, ans: String.raw`<p><b>Definition (1):</b> Miller indices (hkl) are the smallest whole numbers proportional to the reciprocals of the intercepts that a plane makes on the crystal axes, in units of the cell edges; they name a family of parallel planes.</p>
<p><b>Procedure (2):</b> (i) write the intercepts in units of a, b, c (∞ if parallel); (ii) take reciprocals; (iii) clear fractions with the LCM; (iv) enclose in round brackets, bar over negatives.</p>
<p><b>Example (1):</b> 2, 3, ∞ → 1/2, 1/3, 0 → ×6 → (320).</p>
<p><b>d-spacings (2):</b> $d_{100} = 4.05$ Å; $d_{110} = 4.05/\sqrt2 = 2.864$ Å; $d_{111} = 4.05/\sqrt3 = 2.338$ Å.</p>
<p><b>Peak (2):</b> $\sin\theta = 1.5406/(2\times2.338) = 0.3294$; $\theta = 19.23°$; $2\theta = 38.47°$ (the strong (111) peak of aluminium).</p>`},
    {q: String.raw`Silicon is cubic with $a$ = 5.431 Å. Calculate $d$ and $2\theta$ (Cu K$\alpha$, 1.5406 Å) for the (111), (220) and (311) reflections. Explain why a (100)-oriented single-crystal Si wafer scanned in $\theta$-$2\theta$ mode shows only one peak near $69°$.`, m: 7, ans: String.raw`<p><b>(111) (2):</b> $d = 5.431/\sqrt3 = 3.136$ Å; $\sin\theta = 0.2456$; $2\theta = 28.44°$.</p>
<p><b>(220) (1.5):</b> $d = 5.431/\sqrt8 = 1.920$ Å; $\sin\theta = 0.4012$; $2\theta = 47.30°$.</p>
<p><b>(311) (1.5):</b> $d = 5.431/\sqrt{11} = 1.638$ Å; $\sin\theta = 0.4704$; $2\theta = 56.12°$.</p>
<p><b>Wafer (2):</b> in $\theta$-$2\theta$ geometry only planes parallel to the sample surface can reflect into the detector. A (100) wafer is one crystal with its (100) planes parallel to the surface, so only the (h00) family can appear; for silicon's diamond structure (100) and (200) are forbidden, leaving (400): $d = 1.358$ Å, $2\theta = 69.13°$. A powder has crystallites in every orientation, so all allowed planes appear.</p>`},
    {q: String.raw`Explain the production of continuous and characteristic X-rays in an X-ray tube. Why is a nickel filter used with a copper target? Calculate the minimum wavelength emitted at 40 kV.`, m: 5, ans: String.raw`<p><b>Tube (1):</b> electrons from a heated W filament are accelerated through 30 to 45 kV onto a water-cooled Cu anode in an evacuated tube.</p>
<p><b>Continuous (1):</b> electrons decelerated in the fields of target nuclei lose energy in steps of any size, emitting a smooth spread of wavelengths (bremsstrahlung).</p>
<p><b>Characteristic (1):</b> an electron knocks out a K-shell (1s) electron; an L (2p) electron filling the hole emits K$\alpha$ (1.5406 Å for Cu), an M electron emits K$\beta$ (1.392 Å). Sharp lines fixed by the element.</p>
<p><b>Ni filter (1):</b> Ni's K absorption edge (1.488 Å) lies between Cu K$\beta$ and K$\alpha$, so it absorbs K$\beta$ strongly and passes most K$\alpha$, giving a nearly monochromatic beam for Bragg's law.</p>
<p><b>$\lambda_{min}$ (1):</b> $eV = hc/\lambda_{min}$; $\lambda_{min} = 12.398/40 = 0.31$ Å ($3.1\times10^{-11}$ m).</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var go = function () {
      var a = parseFloat(q('cp-a').value), h = parseInt(q('cp-h').value, 10) || 0, k = parseInt(q('cp-k').value, 10) || 0, l = parseInt(q('cp-l').value, 10) || 0, w = parseFloat(q('cp-w').value), out = q('cp-out');
      var s = h * h + k * k + l * l;
      if (!(a > 0) || !(w > 0) || s === 0) { out.textContent = 'Enter a > 0, wavelength > 0 and hkl not all zero.'; return; }
      var d = a / Math.sqrt(s), sn = w / (2 * d);
      if (sn > 1) { out.textContent = 'd = ' + d.toFixed(4) + ' nm, but wavelength/2d = ' + sn.toFixed(3) + ' > 1: this reflection cannot be observed.'; return; }
      var th = Math.asin(sn) * 180 / Math.PI;
      out.textContent = 'h2+k2+l2 = ' + s + ', d = ' + d.toFixed(4) + ' nm, sin(theta) = ' + sn.toFixed(4) + ', theta = ' + th.toFixed(2) + ' deg, 2theta = ' + (2 * th).toFixed(2) + ' deg';
    };
    q('cp-go').addEventListener('click', go);
    go();
    var bg = function () {
      var u = q('bg-u').value, n = parseInt(q('bg-n').value, 10) || 1, as2 = q('bg-a').value === 'tt';
      var l = parseFloat(q('bg-l').value), d = parseFloat(q('bg-d').value), t = parseFloat(q('bg-t').value), out = q('bg-out'), L = [];
      var th = as2 ? t / 2 : t;
      if (u === 'd') {
        if (!(l > 0) || !(th > 0 && th < 90)) { out.textContent = 'Enter wavelength > 0 and an angle (theta between 0 and 90).'; return; }
        var s = Math.sin(th * Math.PI / 180);
        L.push('theta = ' + th.toFixed(4) + ' deg, sin(theta) = ' + s.toFixed(5));
        L.push('d = n x lambda / (2 sin theta) = ' + n + ' x ' + l + ' / ' + (2 * s).toFixed(5) + ' = ' + (n * l / (2 * s)).toFixed(4) + ' (same unit as lambda; Angstrom if lambda in Angstrom) = ' + (n * l / (2 * s) / 10).toFixed(5) + ' nm');
      } else if (u === 'l') {
        if (!(d > 0) || !(th > 0 && th < 90)) { out.textContent = 'Enter d > 0 and an angle.'; return; }
        var s2 = Math.sin(th * Math.PI / 180);
        L.push('theta = ' + th.toFixed(4) + ' deg, sin(theta) = ' + s2.toFixed(5));
        L.push('lambda = 2 d sin(theta) / n = ' + (2 * d * s2 / n).toFixed(4) + ' (unit of d)');
      } else {
        if (!(d > 0) || !(l > 0)) { out.textContent = 'Enter d > 0 and wavelength > 0.'; return; }
        var x = n * l / (2 * d);
        L.push('sin(theta) = n lambda / 2d = ' + x.toFixed(5));
        if (x > 1) { L.push('greater than 1: this order cannot be observed'); }
        else { var tt = Math.asin(x) * 180 / Math.PI; L.push('theta = ' + tt.toFixed(3) + ' deg, so the diffractometer shows the peak at 2theta = ' + (2 * tt).toFixed(3) + ' deg'); }
      }
      out.innerHTML = L.join('<br>');
    };
    q('bg-go').addEventListener('click', bg);
    bg();
  }
});

COURSE.lessons.push({
  id: 'm4-6',
  mod: 4,
  title: 'Crystallite size by the Scherrer equation, and XRD applications',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A perfect large crystal gives razor-sharp XRD peaks. Nanocrystals contain too few planes to cancel the "almost right" angles, so their peaks broaden. The Scherrer equation turns that width into a crystallite size: a favourite CAT-2/FAT numerical.</p>

<h2>1. Why small crystallites give broad peaks</h2>
<div class="box def"><p class="t">Definitions</p>
<p><b>Crystallite:</b> a region of a solid that diffracts X-rays coherently, i.e. a tiny single crystal whose lattice planes run unbroken. <b>FWHM</b> (full width at half maximum, $\beta$): the width of a diffraction peak measured at half its maximum height. <b>Peak broadening:</b> any extra width beyond the instrument's own, caused by small crystallite size or by microstrain (a spread of $d$-values).</p></div>
<p>For a crystal with very many planes, a ray scattered at an angle slightly off $\theta_B$ is cancelled by a ray from some plane deep inside, so intensity appears only at $\theta_B$. A crystallite only a few tens of nm thick has too few planes for complete cancellation, so intensity spreads over a range of angles. The thinner the crystallite, the wider the peak. Other causes of broadening are microstrain (varying $d$) and the instrument itself.</p>
<svg viewBox="0 0 480 220" class="fig" role="img" aria-label="A single XRD peak: the full width at half maximum, beta, is the peak width measured at half the maximum intensity; the peak centre gives 2 theta">
<line x1="40" y1="182" x2="455" y2="182" stroke="currentColor" stroke-width="1.2"/><line x1="40" y1="182" x2="40" y2="20" stroke="currentColor" stroke-width="1.2"/>
<text x="450" y="200" text-anchor="end" font-size="11" fill="currentColor">2θ (degrees)</text><text x="46" y="28" font-size="11" fill="currentColor">intensity</text>
<path d="M40.0,180.0 L42.0,180.0 L44.0,180.0 L46.0,180.0 L48.0,180.0 L50.0,180.0 L52.0,180.0 L54.0,180.0 L56.0,180.0 L58.0,180.0 L60.0,180.0 L62.0,180.0 L64.0,180.0 L66.0,180.0 L68.0,180.0 L70.0,180.0 L72.0,180.0 L74.0,180.0 L76.0,180.0 L78.0,180.0 L80.0,180.0 L82.0,180.0 L84.0,180.0 L86.0,180.0 L88.0,180.0 L90.0,180.0 L92.0,180.0 L94.0,180.0 L96.0,180.0 L98.0,180.0 L100.0,180.0 L102.0,180.0 L104.0,180.0 L106.0,180.0 L108.0,180.0 L110.0,180.0 L112.0,180.0 L114.0,180.0 L116.0,180.0 L118.0,180.0 L120.0,180.0 L122.0,179.9 L124.0,179.9 L126.0,179.9 L128.0,179.9 L130.0,179.8 L132.0,179.8 L134.0,179.7 L136.0,179.7 L138.0,179.6 L140.0,179.5 L142.0,179.3 L144.0,179.2 L146.0,179.0 L148.0,178.7 L150.0,178.4 L152.0,178.1 L154.0,177.7 L156.0,177.2 L158.0,176.7 L160.0,176.0 L162.0,175.2 L164.0,174.3 L166.0,173.3 L168.0,172.1 L170.0,170.8 L172.0,169.3 L174.0,167.6 L176.0,165.6 L178.0,163.5 L180.0,161.1 L182.0,158.4 L184.0,155.5 L186.0,152.3 L188.0,148.8 L190.0,145.1 L192.0,141.1 L194.0,136.8 L196.0,132.2 L198.0,127.5 L200.0,122.4 L202.0,117.2 L204.0,111.9 L206.0,106.3 L208.0,100.7 L210.0,95.1 L212.0,89.4 L214.0,83.8 L216.0,78.3 L218.0,73.0 L220.0,67.9 L222.0,63.1 L224.0,58.6 L226.0,54.4 L228.0,50.8 L230.0,47.6 L232.0,44.9 L234.0,42.8 L236.0,41.2 L238.0,40.3 L240.0,40.0 L242.0,40.3 L244.0,41.2 L246.0,42.8 L248.0,44.9 L250.0,47.6 L252.0,50.8 L254.0,54.4 L256.0,58.6 L258.0,63.1 L260.0,67.9 L262.0,73.0 L264.0,78.3 L266.0,83.8 L268.0,89.4 L270.0,95.1 L272.0,100.7 L274.0,106.3 L276.0,111.9 L278.0,117.2 L280.0,122.4 L282.0,127.5 L284.0,132.2 L286.0,136.8 L288.0,141.1 L290.0,145.1 L292.0,148.8 L294.0,152.3 L296.0,155.5 L298.0,158.4 L300.0,161.1 L302.0,163.5 L304.0,165.6 L306.0,167.6 L308.0,169.3 L310.0,170.8 L312.0,172.1 L314.0,173.3 L316.0,174.3 L318.0,175.2 L320.0,176.0 L322.0,176.7 L324.0,177.2 L326.0,177.7 L328.0,178.1 L330.0,178.4 L332.0,178.7 L334.0,179.0 L336.0,179.2 L338.0,179.3 L340.0,179.5 L342.0,179.6 L344.0,179.7 L346.0,179.7 L348.0,179.8 L350.0,179.8 L352.0,179.9 L354.0,179.9 L356.0,179.9 L358.0,179.9 L360.0,180.0 L362.0,180.0 L364.0,180.0 L366.0,180.0 L368.0,180.0 L370.0,180.0 L372.0,180.0 L374.0,180.0 L376.0,180.0 L378.0,180.0 L380.0,180.0 L382.0,180.0 L384.0,180.0 L386.0,180.0 L388.0,180.0 L390.0,180.0 L392.0,180.0 L394.0,180.0 L396.0,180.0 L398.0,180.0 L400.0,180.0 L402.0,180.0 L404.0,180.0 L406.0,180.0 L408.0,180.0 L410.0,180.0 L412.0,180.0 L414.0,180.0 L416.0,180.0 L418.0,180.0 L420.0,180.0 L422.0,180.0 L424.0,180.0 L426.0,180.0 L428.0,180.0 L430.0,180.0 L432.0,180.0 L434.0,180.0 L436.0,180.0 L438.0,180.0 L440.0,180.0 L442.0,180.0 L444.0,180.0 L446.0,180.0 L448.0,180.0 L450.0,180.0" class="f-blue s-blue" stroke-width="2.2" fill-opacity="0.5"/>
<line x1="40" y1="40" x2="240" y2="40" class="s-gray" stroke-width="1" stroke-dasharray="4 3"/><text x="46" y="36" font-size="10.5" class="t-mute">I_max</text>
<line x1="40" y1="110" x2="282" y2="110" class="s-red" stroke-width="1.2" stroke-dasharray="5 4"/><text x="46" y="106" font-size="10.5" class="t-red">I_max / 2</text>
<line x1="208" y1="110" x2="272" y2="110" class="s-red" stroke-width="2.4"/>
<polygon points="204.7,110 212,106 212,114" class="d-red"/><polygon points="275.3,110 268,106 268,114" class="d-red"/>
<text x="292" y="104" font-size="11.5" class="t-red">β = FWHM, read in degrees;</text><text x="292" y="119" font-size="11.5" class="t-red">× π/180 for Scherrer</text>
<line x1="240" y1="40" x2="240" y2="182" class="s-acc" stroke-width="1.2" stroke-dasharray="3 3"/><text x="240" y="198" text-anchor="middle" font-size="11" class="t-acc">peak centre = 2θ; use θ = half of it</text>
</svg>
<p>The two patterns below make the point: shrinking gold from bulk to about 5 nm leaves every peak where Bragg's law puts it (the $d$-spacings do not change) but spreads each peak out. Notice too that broadening grows with angle, because of the $1/\cos\theta$ factor in the Scherrer equation.</p>
<svg viewBox="0 0 480 245" class="fig" role="img" aria-label="XRD patterns of bulk gold and of 5 nanometre gold particles: the peak positions (38.2, 44.4, 64.6, 77.5 degrees) are the same, but the nanoparticle peaks are much broader and lower">
<line x1="60" y1="215" x2="455" y2="215" stroke="currentColor" stroke-width="1.2"/>
<text x="60" y="229" text-anchor="middle" font-size="10" fill="currentColor">30</text>
<text x="130" y="229" text-anchor="middle" font-size="10" fill="currentColor">40</text>
<text x="200" y="229" text-anchor="middle" font-size="10" fill="currentColor">50</text>
<text x="270" y="229" text-anchor="middle" font-size="10" fill="currentColor">60</text>
<text x="340" y="229" text-anchor="middle" font-size="10" fill="currentColor">70</text>
<text x="410" y="229" text-anchor="middle" font-size="10" fill="currentColor">80</text>
<text x="258" y="243" text-anchor="middle" font-size="11" fill="currentColor">2θ (degrees), Cu Kα</text>
<path d="M60.0,100.0 L60.5,100.0 L61.0,100.0 L61.5,100.0 L62.0,100.0 L62.5,100.0 L63.0,100.0 L63.5,100.0 L64.0,100.0 L64.5,100.0 L65.0,100.0 L65.5,100.0 L66.0,100.0 L66.5,100.0 L67.0,100.0 L67.5,100.0 L68.0,100.0 L68.5,100.0 L69.0,100.0 L69.5,100.0 L70.0,100.0 L70.5,100.0 L71.0,100.0 L71.5,100.0 L72.0,100.0 L72.5,100.0 L73.0,100.0 L73.5,100.0 L74.0,100.0 L74.5,100.0 L75.0,100.0 L75.5,100.0 L76.0,100.0 L76.5,100.0 L77.0,100.0 L77.5,100.0 L78.0,100.0 L78.5,100.0 L79.0,100.0 L79.5,100.0 L80.0,100.0 L80.5,100.0 L81.0,100.0 L81.5,100.0 L82.0,100.0 L82.5,100.0 L83.0,100.0 L83.5,100.0 L84.0,100.0 L84.5,100.0 L85.0,100.0 L85.5,100.0 L86.0,100.0 L86.5,100.0 L87.0,100.0 L87.5,100.0 L88.0,100.0 L88.5,100.0 L89.0,100.0 L89.5,100.0 L90.0,100.0 L90.5,100.0 L91.0,100.0 L91.5,100.0 L92.0,100.0 L92.5,100.0 L93.0,100.0 L93.5,100.0 L94.0,100.0 L94.5,100.0 L95.0,100.0 L95.5,100.0 L96.0,100.0 L96.5,100.0 L97.0,100.0 L97.5,100.0 L98.0,100.0 L98.5,100.0 L99.0,100.0 L99.5,100.0 L100.0,100.0 L100.5,100.0 L101.0,100.0 L101.5,100.0 L102.0,100.0 L102.5,100.0 L103.0,100.0 L103.5,100.0 L104.0,100.0 L104.5,100.0 L105.0,100.0 L105.5,100.0 L106.0,100.0 L106.5,100.0 L107.0,100.0 L107.5,100.0 L108.0,100.0 L108.5,100.0 L109.0,100.0 L109.5,100.0 L110.0,100.0 L110.5,100.0 L111.0,100.0 L111.5,100.0 L112.0,100.0 L112.5,99.9 L113.0,99.7 L113.5,99.0 L114.0,97.2 L114.5,93.1 L115.0,85.4 L115.5,73.2 L116.0,57.5 L116.5,42.1 L117.0,31.8 L117.5,30.8 L118.0,39.4 L118.5,54.3 L119.0,70.2 L119.5,83.3 L120.0,91.9 L120.5,96.6 L121.0,98.8 L121.5,99.6 L122.0,99.9 L122.5,100.0 L123.0,100.0 L123.5,100.0 L124.0,100.0 L124.5,100.0 L125.0,100.0 L125.5,100.0 L126.0,100.0 L126.5,100.0 L127.0,100.0 L127.5,100.0 L128.0,100.0 L128.5,100.0 L129.0,100.0 L129.5,100.0 L130.0,100.0 L130.5,100.0 L131.0,100.0 L131.5,100.0 L132.0,100.0 L132.5,100.0 L133.0,100.0 L133.5,100.0 L134.0,100.0 L134.5,100.0 L135.0,100.0 L135.5,100.0 L136.0,100.0 L136.5,100.0 L137.0,100.0 L137.5,100.0 L138.0,100.0 L138.5,100.0 L139.0,100.0 L139.5,100.0 L140.0,100.0 L140.5,100.0 L141.0,100.0 L141.5,100.0 L142.0,100.0 L142.5,100.0 L143.0,100.0 L143.5,100.0 L144.0,100.0 L144.5,100.0 L145.0,100.0 L145.5,100.0 L146.0,100.0 L146.5,100.0 L147.0,100.0 L147.5,100.0 L148.0,100.0 L148.5,100.0 L149.0,100.0 L149.5,100.0 L150.0,100.0 L150.5,100.0 L151.0,100.0 L151.5,100.0 L152.0,100.0 L152.5,100.0 L153.0,100.0 L153.5,100.0 L154.0,100.0 L154.5,100.0 L155.0,100.0 L155.5,100.0 L156.0,99.9 L156.5,99.8 L157.0,99.4 L157.5,98.3 L158.0,95.8 L158.5,91.4 L159.0,84.7 L159.5,76.5 L160.0,68.9 L160.5,64.4 L161.0,64.9 L161.5,70.2 L162.0,78.2 L162.5,86.2 L163.0,92.5 L163.5,96.5 L164.0,98.6 L164.5,99.5 L165.0,99.8 L165.5,100.0 L166.0,100.0 L166.5,100.0 L167.0,100.0 L167.5,100.0 L168.0,100.0 L168.5,100.0 L169.0,100.0 L169.5,100.0 L170.0,100.0 L170.5,100.0 L171.0,100.0 L171.5,100.0 L172.0,100.0 L172.5,100.0 L173.0,100.0 L173.5,100.0 L174.0,100.0 L174.5,100.0 L175.0,100.0 L175.5,100.0 L176.0,100.0 L176.5,100.0 L177.0,100.0 L177.5,100.0 L178.0,100.0 L178.5,100.0 L179.0,100.0 L179.5,100.0 L180.0,100.0 L180.5,100.0 L181.0,100.0 L181.5,100.0 L182.0,100.0 L182.5,100.0 L183.0,100.0 L183.5,100.0 L184.0,100.0 L184.5,100.0 L185.0,100.0 L185.5,100.0 L186.0,100.0 L186.5,100.0 L187.0,100.0 L187.5,100.0 L188.0,100.0 L188.5,100.0 L189.0,100.0 L189.5,100.0 L190.0,100.0 L190.5,100.0 L191.0,100.0 L191.5,100.0 L192.0,100.0 L192.5,100.0 L193.0,100.0 L193.5,100.0 L194.0,100.0 L194.5,100.0 L195.0,100.0 L195.5,100.0 L196.0,100.0 L196.5,100.0 L197.0,100.0 L197.5,100.0 L198.0,100.0 L198.5,100.0 L199.0,100.0 L199.5,100.0 L200.0,100.0 L200.5,100.0 L201.0,100.0 L201.5,100.0 L202.0,100.0 L202.5,100.0 L203.0,100.0 L203.5,100.0 L204.0,100.0 L204.5,100.0 L205.0,100.0 L205.5,100.0 L206.0,100.0 L206.5,100.0 L207.0,100.0 L207.5,100.0 L208.0,100.0 L208.5,100.0 L209.0,100.0 L209.5,100.0 L210.0,100.0 L210.5,100.0 L211.0,100.0 L211.5,100.0 L212.0,100.0 L212.5,100.0 L213.0,100.0 L213.5,100.0 L214.0,100.0 L214.5,100.0 L215.0,100.0 L215.5,100.0 L216.0,100.0 L216.5,100.0 L217.0,100.0 L217.5,100.0 L218.0,100.0 L218.5,100.0 L219.0,100.0 L219.5,100.0 L220.0,100.0 L220.5,100.0 L221.0,100.0 L221.5,100.0 L222.0,100.0 L222.5,100.0 L223.0,100.0 L223.5,100.0 L224.0,100.0 L224.5,100.0 L225.0,100.0 L225.5,100.0 L226.0,100.0 L226.5,100.0 L227.0,100.0 L227.5,100.0 L228.0,100.0 L228.5,100.0 L229.0,100.0 L229.5,100.0 L230.0,100.0 L230.5,100.0 L231.0,100.0 L231.5,100.0 L232.0,100.0 L232.5,100.0 L233.0,100.0 L233.5,100.0 L234.0,100.0 L234.5,100.0 L235.0,100.0 L235.5,100.0 L236.0,100.0 L236.5,100.0 L237.0,100.0 L237.5,100.0 L238.0,100.0 L238.5,100.0 L239.0,100.0 L239.5,100.0 L240.0,100.0 L240.5,100.0 L241.0,100.0 L241.5,100.0 L242.0,100.0 L242.5,100.0 L243.0,100.0 L243.5,100.0 L244.0,100.0 L244.5,100.0 L245.0,100.0 L245.5,100.0 L246.0,100.0 L246.5,100.0 L247.0,100.0 L247.5,100.0 L248.0,100.0 L248.5,100.0 L249.0,100.0 L249.5,100.0 L250.0,100.0 L250.5,100.0 L251.0,100.0 L251.5,100.0 L252.0,100.0 L252.5,100.0 L253.0,100.0 L253.5,100.0 L254.0,100.0 L254.5,100.0 L255.0,100.0 L255.5,100.0 L256.0,100.0 L256.5,100.0 L257.0,100.0 L257.5,100.0 L258.0,100.0 L258.5,100.0 L259.0,100.0 L259.5,100.0 L260.0,100.0 L260.5,100.0 L261.0,100.0 L261.5,100.0 L262.0,100.0 L262.5,100.0 L263.0,100.0 L263.5,100.0 L264.0,100.0 L264.5,100.0 L265.0,100.0 L265.5,100.0 L266.0,100.0 L266.5,100.0 L267.0,100.0 L267.5,100.0 L268.0,100.0 L268.5,100.0 L269.0,100.0 L269.5,100.0 L270.0,100.0 L270.5,100.0 L271.0,100.0 L271.5,100.0 L272.0,100.0 L272.5,100.0 L273.0,100.0 L273.5,100.0 L274.0,100.0 L274.5,100.0 L275.0,100.0 L275.5,100.0 L276.0,100.0 L276.5,100.0 L277.0,100.0 L277.5,100.0 L278.0,100.0 L278.5,100.0 L279.0,100.0 L279.5,100.0 L280.0,100.0 L280.5,100.0 L281.0,100.0 L281.5,100.0 L282.0,100.0 L282.5,100.0 L283.0,100.0 L283.5,100.0 L284.0,100.0 L284.5,100.0 L285.0,100.0 L285.5,100.0 L286.0,100.0 L286.5,100.0 L287.0,100.0 L287.5,100.0 L288.0,100.0 L288.5,100.0 L289.0,100.0 L289.5,100.0 L290.0,100.0 L290.5,100.0 L291.0,100.0 L291.5,100.0 L292.0,100.0 L292.5,100.0 L293.0,100.0 L293.5,100.0 L294.0,100.0 L294.5,100.0 L295.0,100.0 L295.5,100.0 L296.0,100.0 L296.5,100.0 L297.0,100.0 L297.5,100.0 L298.0,99.8 L298.5,99.5 L299.0,98.7 L299.5,97.0 L300.0,94.0 L300.5,89.7 L301.0,84.6 L301.5,80.2 L302.0,78.1 L302.5,79.0 L303.0,82.7 L303.5,87.7 L304.0,92.4 L304.5,96.0 L305.0,98.2 L305.5,99.3 L306.0,99.8 L306.5,99.9 L307.0,100.0 L307.5,100.0 L308.0,100.0 L308.5,100.0 L309.0,100.0 L309.5,100.0 L310.0,100.0 L310.5,100.0 L311.0,100.0 L311.5,100.0 L312.0,100.0 L312.5,100.0 L313.0,100.0 L313.5,100.0 L314.0,100.0 L314.5,100.0 L315.0,100.0 L315.5,100.0 L316.0,100.0 L316.5,100.0 L317.0,100.0 L317.5,100.0 L318.0,100.0 L318.5,100.0 L319.0,100.0 L319.5,100.0 L320.0,100.0 L320.5,100.0 L321.0,100.0 L321.5,100.0 L322.0,100.0 L322.5,100.0 L323.0,100.0 L323.5,100.0 L324.0,100.0 L324.5,100.0 L325.0,100.0 L325.5,100.0 L326.0,100.0 L326.5,100.0 L327.0,100.0 L327.5,100.0 L328.0,100.0 L328.5,100.0 L329.0,100.0 L329.5,100.0 L330.0,100.0 L330.5,100.0 L331.0,100.0 L331.5,100.0 L332.0,100.0 L332.5,100.0 L333.0,100.0 L333.5,100.0 L334.0,100.0 L334.5,100.0 L335.0,100.0 L335.5,100.0 L336.0,100.0 L336.5,100.0 L337.0,100.0 L337.5,100.0 L338.0,100.0 L338.5,100.0 L339.0,100.0 L339.5,100.0 L340.0,100.0 L340.5,100.0 L341.0,100.0 L341.5,100.0 L342.0,100.0 L342.5,100.0 L343.0,100.0 L343.5,100.0 L344.0,100.0 L344.5,100.0 L345.0,100.0 L345.5,100.0 L346.0,100.0 L346.5,100.0 L347.0,100.0 L347.5,100.0 L348.0,100.0 L348.5,100.0 L349.0,100.0 L349.5,100.0 L350.0,100.0 L350.5,100.0 L351.0,100.0 L351.5,100.0 L352.0,100.0 L352.5,100.0 L353.0,100.0 L353.5,100.0 L354.0,100.0 L354.5,100.0 L355.0,100.0 L355.5,100.0 L356.0,100.0 L356.5,100.0 L357.0,100.0 L357.5,100.0 L358.0,100.0 L358.5,100.0 L359.0,100.0 L359.5,100.0 L360.0,100.0 L360.5,100.0 L361.0,100.0 L361.5,100.0 L362.0,100.0 L362.5,100.0 L363.0,100.0 L363.5,100.0 L364.0,100.0 L364.5,100.0 L365.0,100.0 L365.5,100.0 L366.0,100.0 L366.5,100.0 L367.0,100.0 L367.5,100.0 L368.0,100.0 L368.5,100.0 L369.0,100.0 L369.5,100.0 L370.0,100.0 L370.5,100.0 L371.0,100.0 L371.5,100.0 L372.0,100.0 L372.5,100.0 L373.0,100.0 L373.5,100.0 L374.0,100.0 L374.5,100.0 L375.0,100.0 L375.5,100.0 L376.0,100.0 L376.5,100.0 L377.0,100.0 L377.5,100.0 L378.0,100.0 L378.5,100.0 L379.0,100.0 L379.5,100.0 L380.0,100.0 L380.5,100.0 L381.0,100.0 L381.5,100.0 L382.0,100.0 L382.5,100.0 L383.0,100.0 L383.5,100.0 L384.0,100.0 L384.5,100.0 L385.0,100.0 L385.5,100.0 L386.0,100.0 L386.5,100.0 L387.0,100.0 L387.5,100.0 L388.0,100.0 L388.5,99.9 L389.0,99.7 L389.5,99.0 L390.0,97.5 L390.5,94.8 L391.0,90.4 L391.5,84.8 L392.0,79.3 L392.5,75.7 L393.0,75.3 L393.5,78.4 L394.0,83.7 L394.5,89.4 L395.0,94.0 L395.5,97.1 L396.0,98.8 L396.5,99.6 L397.0,99.9 L397.5,100.0 L398.0,100.0 L398.5,100.0 L399.0,100.0 L399.5,100.0 L400.0,100.0 L400.5,100.0 L401.0,100.0 L401.5,100.0 L402.0,100.0 L402.5,100.0 L403.0,100.0 L403.5,100.0 L404.0,100.0 L404.5,100.0 L405.0,100.0 L405.5,100.0 L406.0,100.0 L406.5,100.0 L407.0,100.0 L407.5,100.0 L408.0,100.0 L408.5,100.0 L409.0,100.0 L409.5,100.0 L410.0,100.0 L410.5,100.0 L411.0,100.0 L411.5,100.0 L412.0,100.0 L412.5,100.0 L413.0,100.0 L413.5,100.0 L414.0,100.0 L414.5,100.0 L415.0,100.0 L415.5,100.0 L416.0,100.0 L416.5,100.0 L417.0,100.0 L417.5,100.0 L418.0,100.0 L418.5,100.0 L419.0,100.0 L419.5,100.0 L420.0,100.0 L420.5,100.0 L421.0,100.0 L421.5,100.0 L422.0,100.0 L422.5,100.0 L423.0,100.0 L423.5,100.0 L424.0,100.0 L424.5,100.0 L425.0,100.0 L425.5,100.0 L426.0,100.0 L426.5,100.0 L427.0,100.0 L427.5,100.0 L428.0,100.0 L428.5,100.0 L429.0,100.0 L429.5,100.0 L430.0,100.0 L430.5,100.0 L431.0,100.0 L431.5,100.0 L432.0,100.0 L432.5,100.0 L433.0,100.0 L433.5,100.0 L434.0,100.0 L434.5,100.0 L435.0,100.0 L435.5,100.0 L436.0,100.0 L436.5,100.0 L437.0,100.0 L437.5,100.0 L438.0,100.0 L438.5,100.0 L439.0,100.0 L439.5,100.0 L440.0,100.0 L440.5,100.0 L441.0,100.0 L441.5,100.0 L442.0,100.0 L442.5,100.0 L443.0,100.0 L443.5,100.0 L444.0,100.0 L444.5,100.0 L445.0,100.0 L445.5,100.0 L446.0,100.0 L446.5,100.0 L447.0,100.0 L447.5,100.0 L448.0,100.0 L448.5,100.0 L449.0,100.0 L449.5,100.0 L450.0,100.0 L450.5,100.0 L451.0,100.0 L451.5,100.0 L452.0,100.0 L452.5,100.0 L453.0,100.0 L453.5,100.0 L454.0,100.0 L454.5,100.0 L455.0,100.0" fill="none" class="s-blue" stroke-width="1.8"/>
<text x="117.3" y="25" text-anchor="middle" font-size="9.5" class="t-blue">(111)</text>
<text x="160.7" y="59" text-anchor="middle" font-size="9.5" class="t-blue">(200)</text>
<text x="302.1" y="73" text-anchor="middle" font-size="9.5" class="t-blue">(220)</text>
<text x="392.8" y="70" text-anchor="middle" font-size="9.5" class="t-blue">(311)</text>
<text x="440" y="48" text-anchor="end" font-size="11" class="t-blue">bulk gold: sharp peaks</text>
<path d="M60.0,205.0 L62.0,205.0 L64.0,205.0 L66.0,205.0 L68.0,205.0 L70.0,205.0 L72.0,205.0 L74.0,205.0 L76.0,205.0 L78.0,205.0 L80.0,205.0 L82.0,205.0 L84.0,205.0 L86.0,205.0 L88.0,205.0 L90.0,204.9 L92.0,204.7 L94.0,204.5 L96.0,203.9 L98.0,202.9 L100.0,201.3 L102.0,198.9 L104.0,195.5 L106.0,191.0 L108.0,185.7 L110.0,179.9 L112.0,174.5 L114.0,170.1 L116.0,167.5 L118.0,167.1 L120.0,169.1 L122.0,173.0 L124.0,178.2 L126.0,184.0 L128.0,189.5 L130.0,194.2 L132.0,197.9 L134.0,200.6 L136.0,202.2 L138.0,203.1 L140.0,203.3 L142.0,202.9 L144.0,202.0 L146.0,200.5 L148.0,198.4 L150.0,195.9 L152.0,193.2 L154.0,190.3 L156.0,187.8 L158.0,186.0 L160.0,185.1 L162.0,185.2 L164.0,186.5 L166.0,188.5 L168.0,191.2 L170.0,194.0 L172.0,196.7 L174.0,199.1 L176.0,201.0 L178.0,202.5 L180.0,203.5 L182.0,204.1 L184.0,204.5 L186.0,204.8 L188.0,204.9 L190.0,204.9 L192.0,205.0 L194.0,205.0 L196.0,205.0 L198.0,205.0 L200.0,205.0 L202.0,205.0 L204.0,205.0 L206.0,205.0 L208.0,205.0 L210.0,205.0 L212.0,205.0 L214.0,205.0 L216.0,205.0 L218.0,205.0 L220.0,205.0 L222.0,205.0 L224.0,205.0 L226.0,205.0 L228.0,205.0 L230.0,205.0 L232.0,205.0 L234.0,205.0 L236.0,205.0 L238.0,205.0 L240.0,205.0 L242.0,205.0 L244.0,205.0 L246.0,205.0 L248.0,205.0 L250.0,205.0 L252.0,205.0 L254.0,205.0 L256.0,205.0 L258.0,205.0 L260.0,205.0 L262.0,205.0 L264.0,205.0 L266.0,205.0 L268.0,205.0 L270.0,204.9 L272.0,204.9 L274.0,204.8 L276.0,204.6 L278.0,204.3 L280.0,204.0 L282.0,203.4 L284.0,202.7 L286.0,201.7 L288.0,200.6 L290.0,199.2 L292.0,197.8 L294.0,196.4 L296.0,195.0 L298.0,194.0 L300.0,193.3 L302.0,193.0 L304.0,193.2 L306.0,193.9 L308.0,194.9 L310.0,196.2 L312.0,197.6 L314.0,199.1 L316.0,200.4 L318.0,201.6 L320.0,202.6 L322.0,203.3 L324.0,203.9 L326.0,204.3 L328.0,204.6 L330.0,204.8 L332.0,204.9 L334.0,204.9 L336.0,205.0 L338.0,205.0 L340.0,205.0 L342.0,205.0 L344.0,205.0 L346.0,205.0 L348.0,205.0 L350.0,205.0 L352.0,205.0 L354.0,205.0 L356.0,204.9 L358.0,204.9 L360.0,204.8 L362.0,204.6 L364.0,204.4 L366.0,204.1 L368.0,203.6 L370.0,203.0 L372.0,202.3 L374.0,201.3 L376.0,200.2 L378.0,198.9 L380.0,197.5 L382.0,196.0 L384.0,194.6 L386.0,193.2 L388.0,192.2 L390.0,191.4 L392.0,191.0 L394.0,191.1 L396.0,191.5 L398.0,192.4 L400.0,193.5 L402.0,194.8 L404.0,196.3 L406.0,197.8 L408.0,199.2 L410.0,200.4 L412.0,201.5 L414.0,202.4 L416.0,203.2 L418.0,203.7 L420.0,204.1 L422.0,204.4 L424.0,204.6 L426.0,204.8 L428.0,204.9 L430.0,204.9 L432.0,205.0 L434.0,205.0 L436.0,205.0 L438.0,205.0 L440.0,205.0 L442.0,205.0 L444.0,205.0 L446.0,205.0 L448.0,205.0 L450.0,205.0 L452.0,205.0 L454.0,205.0" fill="none" class="s-red" stroke-width="2"/>
<text x="440" y="165" text-anchor="end" font-size="11" class="t-red">5 nm gold: same positions, broad peaks</text>
<line x1="117.3" y1="20" x2="117.3" y2="215" class="s-gray" stroke-width="0.8" stroke-dasharray="2 4"/>
<line x1="160.7" y1="20" x2="160.7" y2="215" class="s-gray" stroke-width="0.8" stroke-dasharray="2 4"/>
<line x1="302.1" y1="20" x2="302.1" y2="215" class="s-gray" stroke-width="0.8" stroke-dasharray="2 4"/>
<line x1="392.8" y1="20" x2="392.8" y2="215" class="s-gray" stroke-width="0.8" stroke-dasharray="2 4"/>
<text x="64" y="14" font-size="10" class="t-mute">dotted lines: positions fixed by d (Bragg); width fixed by size (Scherrer)</text>
</svg>

<h3>Crystallite, grain and particle (slide definitions)</h3>
<svg viewBox="0 0 500 240" class="fig" role="img" aria-label="Size hierarchy: a particle contains several grains separated by grain boundaries; a grain contains crystallites with slightly different orientations; a crystallite is built of many unit cells">
<circle cx="120" cy="118" r="95" class="f-blue s-blue" stroke-width="2" fill-opacity="0.35"/>
<line x1="128" y1="112" x2="103.5" y2="24.4" class="s-green" stroke-width="3"/>
<line x1="128" y1="112" x2="42.2" y2="172.5" class="s-green" stroke-width="3"/>
<line x1="128" y1="112" x2="202.3" y2="165.5" class="s-green" stroke-width="3"/>
<line x1="150" y1="95" x2="194" y2="67" class="s-amber" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="160" y1="125" x2="212" y2="120" class="s-amber" stroke-width="1.6" stroke-dasharray="4 3"/>
<line x1="150.0" y1="60.0" x2="170.7" y2="52.5" class="s-amber" stroke-width="1"/><line x1="152.1" y1="65.6" x2="172.7" y2="58.1" class="s-amber" stroke-width="1"/><line x1="154.1" y1="71.3" x2="174.8" y2="63.8" class="s-amber" stroke-width="1"/><line x1="156.2" y1="76.9" x2="176.8" y2="69.4" class="s-amber" stroke-width="1"/>
<line x1="185.0" y1="95.0" x2="204.1" y2="106.0" class="s-amber" stroke-width="1"/><line x1="182.0" y1="100.2" x2="201.1" y2="111.2" class="s-amber" stroke-width="1"/><line x1="179.0" y1="105.4" x2="198.1" y2="116.4" class="s-amber" stroke-width="1"/><line x1="176.0" y1="110.6" x2="195.1" y2="121.6" class="s-amber" stroke-width="1"/>
<line x1="165.0" y1="150.0" x2="176.0" y2="130.9" class="s-amber" stroke-width="1"/><line x1="170.2" y1="153.0" x2="181.2" y2="133.9" class="s-amber" stroke-width="1"/><line x1="175.4" y1="156.0" x2="186.4" y2="136.9" class="s-amber" stroke-width="1"/><line x1="180.6" y1="159.0" x2="191.6" y2="139.9" class="s-amber" stroke-width="1"/>
<line x1="70.0" y1="70.0" x2="85.6" y2="54.4" class="s-gray" stroke-width="1"/><line x1="74.2" y1="74.2" x2="89.8" y2="58.7" class="s-gray" stroke-width="1"/><line x1="78.5" y1="78.5" x2="94.0" y2="62.9" class="s-gray" stroke-width="1"/><line x1="82.7" y1="82.7" x2="98.3" y2="67.2" class="s-gray" stroke-width="1"/>
<line x1="60.0" y1="140.0" x2="82.0" y2="140.0" class="s-gray" stroke-width="1"/><line x1="60.0" y1="146.0" x2="82.0" y2="146.0" class="s-gray" stroke-width="1"/><line x1="60.0" y1="152.0" x2="82.0" y2="152.0" class="s-gray" stroke-width="1"/><line x1="60.0" y1="158.0" x2="82.0" y2="158.0" class="s-gray" stroke-width="1"/>
<line x1="110.0" y1="170.0" x2="121.0" y2="189.1" class="s-gray" stroke-width="1"/><line x1="104.8" y1="173.0" x2="115.8" y2="192.1" class="s-gray" stroke-width="1"/><line x1="99.6" y1="176.0" x2="110.6" y2="195.1" class="s-gray" stroke-width="1"/><line x1="94.4" y1="179.0" x2="105.4" y2="198.1" class="s-gray" stroke-width="1"/>
<text x="120" y="232" text-anchor="middle" font-size="11" class="t-blue">particle (SEM/TEM): 100 nm to µm</text>
<text x="300" y="16" font-size="10.5" class="t-green">green lines: grain boundaries (each grain</text><text x="300" y="29" font-size="10.5" class="t-green">grows from its own nucleation centre)</text>
<line x1="200" y1="90" x2="300" y2="40" class="s-amber" stroke-width="1" stroke-dasharray="3 3"/><line x1="205" y1="110" x2="300" y2="180" class="s-amber" stroke-width="1" stroke-dasharray="3 3"/>
<rect x="300" y="40" width="140" height="140" class="f-amber s-amber" stroke-width="1.6" fill-opacity="0.3"/>
<circle cx="312" cy="52" r="3" class="d-blue"/>
<circle cx="312" cy="72" r="3" class="d-blue"/>
<circle cx="312" cy="92" r="3" class="d-blue"/>
<circle cx="312" cy="112" r="3" class="d-blue"/>
<circle cx="312" cy="132" r="3" class="d-blue"/>
<circle cx="312" cy="152" r="3" class="d-blue"/>
<circle cx="312" cy="172" r="3" class="d-blue"/>
<circle cx="332" cy="52" r="3" class="d-blue"/>
<circle cx="332" cy="72" r="3" class="d-blue"/>
<circle cx="332" cy="92" r="3" class="d-blue"/>
<circle cx="332" cy="112" r="3" class="d-blue"/>
<circle cx="332" cy="132" r="3" class="d-blue"/>
<circle cx="332" cy="152" r="3" class="d-blue"/>
<circle cx="332" cy="172" r="3" class="d-blue"/>
<circle cx="352" cy="52" r="3" class="d-blue"/>
<circle cx="352" cy="72" r="3" class="d-blue"/>
<circle cx="352" cy="92" r="3" class="d-blue"/>
<circle cx="352" cy="112" r="3" class="d-blue"/>
<circle cx="352" cy="132" r="3" class="d-blue"/>
<circle cx="352" cy="152" r="3" class="d-blue"/>
<circle cx="352" cy="172" r="3" class="d-blue"/>
<circle cx="372" cy="52" r="3" class="d-blue"/>
<circle cx="372" cy="72" r="3" class="d-blue"/>
<circle cx="372" cy="92" r="3" class="d-blue"/>
<circle cx="372" cy="112" r="3" class="d-blue"/>
<circle cx="372" cy="132" r="3" class="d-blue"/>
<circle cx="372" cy="152" r="3" class="d-blue"/>
<circle cx="372" cy="172" r="3" class="d-blue"/>
<circle cx="392" cy="52" r="3" class="d-blue"/>
<circle cx="392" cy="72" r="3" class="d-blue"/>
<circle cx="392" cy="92" r="3" class="d-blue"/>
<circle cx="392" cy="112" r="3" class="d-blue"/>
<circle cx="392" cy="132" r="3" class="d-blue"/>
<circle cx="392" cy="152" r="3" class="d-blue"/>
<circle cx="392" cy="172" r="3" class="d-blue"/>
<circle cx="412" cy="52" r="3" class="d-blue"/>
<circle cx="412" cy="72" r="3" class="d-blue"/>
<circle cx="412" cy="92" r="3" class="d-blue"/>
<circle cx="412" cy="112" r="3" class="d-blue"/>
<circle cx="412" cy="132" r="3" class="d-blue"/>
<circle cx="412" cy="152" r="3" class="d-blue"/>
<circle cx="412" cy="172" r="3" class="d-blue"/>
<circle cx="432" cy="52" r="3" class="d-blue"/>
<circle cx="432" cy="72" r="3" class="d-blue"/>
<circle cx="432" cy="92" r="3" class="d-blue"/>
<circle cx="432" cy="112" r="3" class="d-blue"/>
<circle cx="432" cy="132" r="3" class="d-blue"/>
<circle cx="432" cy="152" r="3" class="d-blue"/>
<circle cx="432" cy="172" r="3" class="d-blue"/>
<rect x="352" y="92" width="20" height="20" fill="none" class="s-red" stroke-width="2.4"/>
<text x="370" y="196" text-anchor="middle" font-size="11" class="t-amber">one crystallite (XRD, Scherrer): 1 to 100 nm</text>
<text x="446" y="100" font-size="10.5" class="t-red">unit</text><text x="446" y="113" font-size="10.5" class="t-red">cell</text><text x="446" y="126" font-size="10" class="t-red">~0.5 nm</text>
<text x="370" y="214" text-anchor="middle" font-size="10.5" class="t-acc">particle ≥ grain ≥ crystallite &gt; unit cell</text>
</svg>
<div class="tw"><table>
<tr><th>Term</th><th class="l">Meaning</th><th>Measured by</th></tr>
<tr><td class="y">Crystallite</td><td class="l">the portion of a crystal that diffracts coherently (a small single-crystal domain made of many unit cells)</td><td>XRD peak width (Scherrer)</td></tr>
<tr><td class="g">Grain</td><td class="l">grows from one nucleation centre; may contain several crystallites</td><td>SEM</td></tr>
<tr><td class="b">Particle</td><td class="l">a single crystal or an agglomerate of several grains</td><td>TEM (also SEM, DLS)</td></tr>
</table></div>
<p>So the correct order of size is: <b>particle $\ge$ grain $\ge$ crystallite $>$ unit cell</b>. "Crystal size" in a question usually means the size of the whole crystal or particle seen in a microscope; crystallite size is the coherent domain size from XRD and is never larger than the particle size.</p>
<div class="box danger"><p class="t">Slide check</p>
<p>The slide prints the relation as "Particle $\le$ grain $\le$ crystallite $<$ unit cell". The inequality signs are reversed: the same slide says grains contain several crystallites and particle size is always larger than crystallite size, and a unit cell is the smallest of all.</p></div>

<h2>2. The Scherrer equation</h2>
<div class="box formula"><p class="t">Scherrer equation</p>
$$D = \frac{K\lambda}{\beta\cos\theta}$$
<ul>
<li>$D$ = mean crystallite size (same unit as $\lambda$, usually nm)</li>
<li>$K$ = Scherrer (shape) constant: your slides quote 0.94 for spherical crystallites with cubic symmetry; every supplied CAT/FAT paper gives $K = 0.9$. Always use the value stated in the question.</li>
<li>$\lambda$ = X-ray wavelength (Cu K$\alpha$ 0.15406 nm)</li>
<li>$\beta$ = full width at half maximum (FWHM) of the peak, <b>in radians</b>: $\beta(\text{rad}) = \beta(°)\times\pi/180$</li>
<li>$\theta$ = Bragg angle = half the peak position $2\theta$</li>
</ul>
<p>Instrumental broadening correction (Gaussian peaks): $\beta = \sqrt{\beta_{\text{obs}}^2 - \beta_{\text{inst}}^2}$.</p>
<p>Valid for crystallites up to about 100 to 200 nm. $D$ is the size of coherently diffracting domains, which can be smaller than the particle size seen in an electron microscope (one particle may contain several crystallites).</p></div>
<p><b>Step-by-step recipe:</b> (1) read $2\theta$ and FWHM (both in degrees); (2) $\theta = 2\theta/2$, find $\cos\theta$; (3) convert FWHM to radians; (4) substitute. For strain as well as size, the Williamson-Hall method plots $\beta\cos\theta$ against $4\sin\theta$: $\beta\cos\theta = \dfrac{K\lambda}{D} + 4\varepsilon\sin\theta$.</p>

<div class="steps"><p class="t">Scherrer in five moves: ZnO (100) peak at $2\theta = 31.77°$, FWHM 0.60°, Cu K$\alpha$, $K = 0.9$</p>
<div class="st"><p><b>1. Halve the peak position.</b> $\theta = 31.77/2 = 15.885°$; $\cos\theta = 0.96181$ (calculator in degree mode).</p></div>
<div class="st"><p><b>2. Convert the width.</b> $\beta = 0.60\times\pi/180 = 1.0472\times10^{-2}$ rad (calculator mode does not matter here; this is just multiplication).</p></div>
<div class="st"><p><b>3. Numerator.</b> $K\lambda = 0.9\times0.15406 = 0.13865$ nm.</p></div>
<div class="st"><p><b>4. Denominator.</b> $\beta\cos\theta = 1.0472\times10^{-2}\times0.96181 = 1.0072\times10^{-2}$.</p></div>
<div class="st"><p><b>5. Divide and comment.</b> $D = 0.13865/1.0072\times10^{-2} = 13.8$ nm: nanocrystalline. With $K = 0.94$ the answer would be 14.4 nm, so always state the $K$ you used.</p></div>
</div>

<div class="tool"><p class="tt">Bragg and Scherrer calculator <span>angles in degrees; wavelength in nm</span></p>
<div class="row"><label>2θ <input data-x="xs-tt" value="36.25" size="7"></label><label>FWHM <input data-x="xs-fw" value="0.40" size="6"></label><label>instrumental FWHM <input data-x="xs-fi" value="0" size="5"></label></div>
<div class="row"><label>wavelength <input data-x="xs-l" value="0.15406" size="8"></label><label>K <input data-x="xs-k" value="0.9" size="4"></label><label>order n <input data-x="xs-n" value="1" size="2"></label></div>
<div class="row"><label>optional cubic hkl <input data-x="xs-h" value="" size="2"><input data-x="xs-kk" value="" size="2"><input data-x="xs-ll" value="" size="2"></label><button class="btn" data-x="xs-go">Calculate</button></div>
<div class="out" data-x="xs-out"></div></div>

<div class="wex"><p class="lab">Worked example 1</p>
<p class="q">The (101) peak of ZnO nanoparticles is at $2\theta = 36.25°$ with FWHM $0.40°$ (Cu K$\alpha$, $\lambda = 0.15406$ nm). Find the crystallite size ($K = 0.9$).</p>
<p class="sol">Solution</p>
<ol><li>$\theta = 18.125°$; $\cos\theta = 0.95038$.</li>
<li>$\beta = 0.40\times\pi/180 = 6.981\times10^{-3}$ rad.</li>
<li>$D = \dfrac{0.9\times0.15406}{6.981\times10^{-3}\times0.95038} = \dfrac{0.13865}{6.635\times10^{-3}}$.</li></ol>
<p class="ans">Answer: $D \approx 20.9$ nm</p></div>

<div class="wex"><p class="lab">Worked example 2</p>
<p class="q">Gold nanoparticles show the (111) peak at $2\theta = 38.18°$ with FWHM $0.50°$. Find $D$ and $d_{111}$.</p>
<p class="sol">Solution</p>
<ol><li>$\theta = 19.09°$, $\cos\theta = 0.94501$; $\beta = 0.50\times\pi/180 = 8.727\times10^{-3}$ rad.</li>
<li>$D = 0.9\times0.15406/(8.727\times10^{-3}\times0.94501) = 0.13865/8.247\times10^{-3} = 16.8$ nm.</li>
<li>$d = 0.15406/(2\sin19.09°) = 0.2355$ nm.</li></ol>
<p class="ans">Answer: $D \approx 16.8$ nm, $d_{111} = 0.2355$ nm</p></div>

<div class="wex"><p class="lab">Worked example 3</p>
<p class="q">TiO$_2$ (anatase) shows its (101) peak at $2\theta = 25.3°$ with observed FWHM $0.30°$. The instrument alone gives $0.10°$. Find the crystallite size with and without correction.</p>
<p class="sol">Solution</p>
<ol><li>Corrected $\beta = \sqrt{0.30^2 - 0.10^2} = \sqrt{0.08} = 0.2828°$ $= 4.937\times10^{-3}$ rad.</li>
<li>$\theta = 12.65°$, $\cos\theta = 0.97573$.</li>
<li>$D = 0.13865/(4.937\times10^{-3}\times0.97573) = 28.8$ nm.</li>
<li>Without correction: $\beta = 5.236\times10^{-3}$ rad, $D = 27.1$ nm.</li></ol>
<p class="ans">Answer: 28.8 nm (corrected); ignoring instrumental broadening underestimates the size (27.1 nm)</p></div>

<div class="wex"><p class="lab">Worked example 4</p>
<p class="q">What FWHM (in degrees) would 10 nm crystallites give for a peak at $2\theta = 30°$ (Cu K$\alpha$, $K = 0.9$)?</p>
<p class="sol">Solution</p>
<ol><li>Rearrange: $\beta = K\lambda/(D\cos\theta)$ with $\theta = 15°$, $\cos\theta = 0.96593$.</li>
<li>$\beta = 0.13865/(10\times0.96593) = 1.435\times10^{-2}$ rad.</li>
<li>In degrees: $1.435\times10^{-2}\times180/\pi = 0.822°$.</li></ol>
<p class="ans">Answer: FWHM $\approx 0.82°$ (smaller crystallites would give even broader peaks)</p></div>

<h3>Every Scherrer numerical from your slides and the supplied papers, solved</h3>
<p>Recipe for all of them: $\theta = 2\theta/2$; $\cos\theta$ in degree mode; $\beta(\text{rad}) = \text{FWHM}(°)\times\pi/180$; $D = K\lambda/(\beta\cos\theta)$, with $\lambda$ in nm so $D$ comes out in nm.</p>

<div class="wex"><p class="lab">Worked example 5 (from your class slides)</p>
<p class="q">Estimate the crystallite size from p-XRD data: peak position $2\theta = 21.61°$, FWHM = 2.51°, $k = 0.9$, $\lambda = 1.5406$ Å.</p>
<p class="sol">Solution</p>
<ol><li>$\theta = 10.805°$; $\cos\theta = 0.98227$.</li>
<li>$\beta = 2.51\times\pi/180 = 0.043808$ rad.</li>
<li>$\lambda = 1.5406$ Å $= 0.15406$ nm; $K\lambda = 0.9\times0.15406 = 0.13865$ nm.</li>
<li>$\beta\cos\theta = 0.043808\times0.98227 = 0.043031$.</li>
<li>$D = 0.13865/0.043031 = 3.22$ nm.</li></ol>
<p class="ans">Answer: $D \approx 3.22$ nm (with $K = 0.94$ it would be 3.37 nm)</p></div>

<div class="box danger"><p class="t">Slide check</p>
<p>The slide's question gives $k = 0.9$, but its working writes "0.94 $\times$ 0.15406" and lists "k = 0.94" under Given. With 0.94 the answer would be 3.37 nm; the slide's final 3.22 nm is what $k = 0.9$ gives, so 3.22 nm is right for the data as stated. (The slide's $\beta = 0.043825$ rad is a small slip; $2.51°\times\pi/180 = 0.043808$ rad.)</p></div>

<div class="wex"><p class="lab">Worked example 6 (CAT-2 B1 2026-27, Q5b)</p>
<p class="q">A crystalline material gives a peak at $2\theta = 44.60°$ with FWHM 0.95° using X-rays of energy 6.93 keV. With $k = 0.9$, find the X-ray wavelength and the crystallite size, and comment. ($h = 6.626\times10^{-34}$ J s, 1 eV = $1.602\times10^{-19}$ J, $c = 3.00\times10^{8}$ m s$^{-1}$)</p>
<p class="sol">Solution</p>
<ol><li>$E = 6.93\times10^{3}\times1.602\times10^{-19} = 1.1102\times10^{-15}$ J.</li>
<li>$\lambda = hc/E = 6.626\times10^{-34}\times3.00\times10^{8}/1.1102\times10^{-15} = 1.7905\times10^{-10}$ m = 0.1790 nm (1.79 Å: this is Co K$\alpha$).</li>
<li>$\theta = 22.30°$, $\cos\theta = 0.92521$; $\beta = 0.95\times\pi/180 = 0.016581$ rad.</li>
<li>$D = 0.9\times0.17905/(0.016581\times0.92521) = 0.16115/0.015341 = 10.5$ nm.</li>
<li>Comment: about 10 nm, well inside the nanoscale (below 100 nm). Such small crystallites have a large surface-to-volume ratio, broadened peaks and possibly size-dependent optical, electrical and catalytic behaviour.</li></ol>
<p class="ans">Answer: $\lambda = 0.179$ nm (1.79 Å); $D \approx 10.5$ nm</p></div>

<div class="wex"><p class="lab">Worked example 7 (CAT-2 G1 2025-26, Q5b)</p>
<p class="q">A p-XRD peak appears at $2\theta = 36.50°$ with FWHM 0.85°; $\lambda = 1.5406$ Å, $k = 0.9$. Find the crystallite size and comment.</p>
<p class="sol">Solution</p>
<ol><li>$\theta = 18.25°$, $\cos\theta = 0.94970$.</li>
<li>$\beta = 0.85\times\pi/180 = 0.014835$ rad.</li>
<li>$D = 0.13865/(0.014835\times0.94970) = 0.13865/0.014089 = 9.84$ nm.</li></ol>
<p class="ans">Answer: $D \approx 9.8$ nm: a nanocrystalline material (well below 100 nm)</p></div>

<div class="wex"><p class="lab">Worked example 8 (CAT-2 B2 2026-27, Q5b)</p>
<p class="q">Find the average crystallite size of gold nanoparticles: $\lambda = 0.15406$ nm, diffraction angle 38.2°, FWHM 0.45°, shape factor 0.9.</p>
<p class="sol">Solution</p>
<ol><li>38.2° is where the gold (111) peak appears on a $2\theta$ scan, so take $2\theta = 38.2°$, $\theta = 19.1°$, $\cos\theta = 0.94495$.</li>
<li>$\beta = 0.45\times\pi/180 = 7.854\times10^{-3}$ rad.</li>
<li>$D = 0.13865/(7.854\times10^{-3}\times0.94495) = 0.13865/7.4216\times10^{-3} = 18.7$ nm.</li>
<li>If an examiner intends 38.2° to be $\theta$ itself, $\cos38.2° = 0.78586$ and $D = 22.5$ nm. State your assumption in the answer.</li></ol>
<p class="ans">Answer: $D \approx 18.7$ nm (taking 38.2° as $2\theta$)</p></div>

<div class="wex"><p class="lab">Worked example 9 (FAT F1 2025-26, Q06)</p>
<p class="q">Find the crystallite size: $2\theta = 21.81°$, FWHM 2.81°, $k = 0.9$, $\lambda = 1.5406$ Å.</p>
<p class="sol">Solution</p>
<ol><li>$\theta = 10.905°$, $\cos\theta = 0.98194$.</li>
<li>$\beta = 2.81\times\pi/180 = 0.049044$ rad.</li>
<li>$D = 0.13865/(0.049044\times0.98194) = 0.13865/0.048158 = 2.88$ nm.</li></ol>
<p class="ans">Answer: $D \approx 2.9$ nm (a very broad peak means very small crystallites)</p></div>

<div class="wex"><p class="lab">Worked example 10 (FAT G1 Nov 2025, Q6)</p>
<p class="q">Estimate the crystallite size: $2\theta = 25.61°$, FWHM 0.85°, $k = 0.9$, $\lambda = 1.5406$ Å.</p>
<p class="sol">Solution</p>
<ol><li>$\theta = 12.805°$, $\cos\theta = 0.97513$.</li>
<li>$\beta = 0.85\times\pi/180 = 0.014835$ rad.</li>
<li>$D = 0.13865/(0.014835\times0.97513) = 0.13865/0.014466 = 9.58$ nm.</li></ol>
<p class="ans">Answer: $D \approx 9.6$ nm</p></div>


<div class="wex"><p class="lab">Worked example 11: anatase or rutile, which is finer?</p>
<p class="q">A TiO$_2$ powder shows anatase (101) at $2\theta = 25.3°$ with FWHM 0.50° and rutile (110) at $27.4°$ with FWHM 0.25° (Cu K$\alpha$, $K = 0.9$). Find both crystallite sizes.</p>
<p class="sol">Solution</p>
<ol><li>Anatase: $\theta = 12.65°$, $\cos\theta = 0.97573$; $\beta = 8.727\times10^{-3}$ rad; $D = 0.13865/(8.727\times10^{-3}\times0.97573) = 16.3$ nm.</li>
<li>Rutile: $\theta = 13.70°$, $\cos\theta = 0.97155$; $\beta = 4.363\times10^{-3}$ rad; $D = 0.13865/(4.363\times10^{-3}\times0.97155) = 32.7$ nm.</li></ol>
<p class="ans">Answer: anatase 16.3 nm, rutile 32.7 nm. Half the width, about twice the size: the two phases have grown differently.</p></div>

<div class="wex"><p class="lab">Worked example 12: instrument correction matters</p>
<p class="q">Silicon nanocrystals give the (220) peak at $2\theta = 47.30°$ with observed FWHM 0.35°. A standard (large-grained) Si sample gives 0.08° on the same instrument. Find $D$ with and without correction ($K = 0.9$).</p>
<p class="sol">Solution</p>
<ol><li>$\beta = \sqrt{0.35^2 - 0.08^2} = 0.3407°$ $= 5.947\times10^{-3}$ rad.</li>
<li>$\theta = 23.65°$, $\cos\theta = 0.91601$.</li>
<li>$D = 0.13865/(5.947\times10^{-3}\times0.91601) = 25.5$ nm; uncorrected ($\beta = 6.109\times10^{-3}$ rad) $D = 24.8$ nm.</li></ol>
<p class="ans">Answer: 25.5 nm (corrected), 24.8 nm (uncorrected). The correction matters most when the peak is only slightly wider than the instrument's.</p></div>

<div class="wex"><p class="lab">Worked example 13: Williamson-Hall separates size from strain</p>
<p class="q">Gold nanoparticles (Cu K$\alpha$) show (111) at $2\theta = 38.18°$, FWHM 0.58°, and (220) at $64.58°$, FWHM 0.76°. Using $\beta\cos\theta = K\lambda/D + 4\varepsilon\sin\theta$ ($K = 0.9$), find $D$ and the microstrain $\varepsilon$. Compare with Scherrer on (111) alone.</p>
<p class="sol">Solution</p>
<ol><li>(111): $\cos\theta = 0.94501$, $\beta = 0.010123$ rad, $\beta\cos\theta = 9.566\times10^{-3}$; $4\sin\theta = 1.3082$.</li>
<li>(220): $\cos\theta = 0.84536$, $\beta = 0.013265$ rad, $\beta\cos\theta = 1.1213\times10^{-2}$; $4\sin\theta = 2.1368$.</li>
<li>Slope $\varepsilon = (1.1213 - 0.9566)\times10^{-2}/(2.1368 - 1.3082) = 1.99\times10^{-3}$.</li>
<li>Intercept $= 9.566\times10^{-3} - 1.99\times10^{-3}\times1.3082 = 6.97\times10^{-3}$; $D = 0.13865/6.97\times10^{-3} = 19.9$ nm.</li>
<li>Scherrer alone on (111): $D = 0.13865/9.566\times10^{-3} = 14.5$ nm.</li></ol>
<p class="ans">Answer: $D \approx 20$ nm, $\varepsilon \approx 0.2\%$. Ignoring strain blames all the width on size and underestimates $D$ (14.5 nm).</p></div>

<div class="wex"><p class="lab">Worked example 14: from size to expected width</p>
<p class="q">What FWHM should 25 nm nickel crystallites give for the (111) peak at $2\theta = 44.50°$ (Cu K$\alpha$, $K = 0.9$)? What width would 200 nm crystallites give at $2\theta = 40°$?</p>
<p class="sol">Solution</p>
<ol><li>$\cos22.25° = 0.92554$; $\beta = 0.13865/(25\times0.92554) = 5.992\times10^{-3}$ rad $= 0.343°$.</li>
<li>For 200 nm at $\theta = 20°$: $\beta = 0.13865/(200\times0.93969) = 7.38\times10^{-4}$ rad $= 0.042°$.</li></ol>
<p class="ans">Answer: 0.34° for 25 nm; only 0.04° for 200 nm, below a typical instrument's own width (about 0.05° to 0.1°). That is why Scherrer stops working above roughly 100 to 200 nm.</p></div>

<div class="reveal"><button class="btn">Try it first: a quick Scherrer</button><div hidden>
<p>Peak at $2\theta = 30.00°$, FWHM 0.30°, Cu K$\alpha$, $K = 0.9$. $\cos15° = 0.96593$; $\beta = 5.236\times10^{-3}$ rad; $D = 0.13865/(5.236\times10^{-3}\times0.96593) = 27.4$ nm.</p></div></div>
<div class="reveal"><button class="btn">Try it first: the slide example with K = 0.94</button><div hidden>
<p>$2\theta = 21.61°$, FWHM 2.51°: $D = 0.94\times0.15406/(0.043808\times0.98227) = 0.14482/0.043031 = 3.37$ nm. Same data with $K = 0.9$: 3.22 nm. The constant changes the answer by about 4%.</p></div></div>
<div class="reveal"><button class="btn">Try it first: which peak is from smaller crystallites?</button><div hidden>
<p>Two samples, same peak at $2\theta = 36°$: FWHM 0.30° and 1.20°. $D \propto 1/\beta$, so the 1.20° sample has crystallites four times smaller. No calculator needed.</p></div></div>
<div class="reveal"><button class="btn">Try it first: very broad peak</button><div hidden>
<p>CeO$_2$ (111) at $2\theta = 28.55°$ with FWHM 1.20°: $\cos14.275° = 0.96912$, $\beta = 0.020944$ rad, $D = 0.13865/(0.020944\times0.96912) = 6.8$ nm.</p></div></div>

<h3>Which size does each technique give?</h3>
<div class="tw"><table>
<tr><th>Technique</th><th>What it measures</th><th>Typical result for the same powder</th></tr>
<tr><td class="y">XRD (Scherrer, W-H)</td><td>coherent crystallite (domain) size, volume-averaged</td><td>smallest number, e.g. 15 nm</td></tr>
<tr><td class="g">SEM</td><td>grains and particle surfaces</td><td>e.g. 40 to 80 nm grains</td></tr>
<tr><td class="b">TEM</td><td>individual particles; lattice fringes show crystallites</td><td>e.g. 20 to 60 nm particles</td></tr>
<tr><td class="p">DLS (in liquid)</td><td>hydrodynamic size of particles and agglomerates</td><td>largest number, e.g. 150 nm</td></tr>
</table></div>
<p>The numbers in the last column are illustrative only; the point is the order: XRD crystallite size is the smallest, because each particle may hold several crystallites.</p>

<div class="box tip"><p class="t">Calculator routine that never fails</p>
<p>Write $K\lambda$ once (0.13865 nm for Cu K$\alpha$ with $K = 0.9$; 0.14482 nm with 0.94). Then each numerical is one line: $D = K\lambda/(\text{FWHM}\times0.017453\times\cos\theta)$, since $\pi/180 = 0.017453$. Quote $D$ in nm to 3 significant figures and say "nanocrystalline" if it is below 100 nm.</p></div>

<div class="box exam"><p class="t">Exam focus</p>
<p>Asked in CAT-2 B1 2026-27 (Q5b), CAT-2 G1 2025-26 (Q5b), CAT-2 B2 2026-27 (Q5b), FAT F1 2025-26 (Q6) and FAT G1 2025-26 (Q6): every supplied paper has a Scherrer numerical, usually 5 marks, with $K = 0.9$ and $\lambda = 1.5406$ Å. Marks go for: $\theta$ halved, $\beta$ in radians, correct substitution with units, the final size in nm and a one-line comment (nanocrystalline, below 100 nm). FAT F1 also asked crystallite vs crystal size.</p></div>

<h2>3. Applications of powder XRD</h2>
<ul>
<li><b>Phase identification:</b> fingerprint matching with the ICDD database (e.g. anatase vs rutile TiO$_2$, polymorphs of drugs).</li>
<li><b>Crystallinity and purity:</b> sharp peaks for crystalline, humps for amorphous; extra peaks reveal impurity phases.</li>
<li><b>Lattice parameters and unit cell:</b> from $d$-values; shifts reveal doping or solid solutions (Vegard's law).</li>
<li><b>Crystallite size</b> (Scherrer) and <b>microstrain</b> (Williamson-Hall) of nanomaterials.</li>
<li><b>Quantitative phase analysis</b> (Rietveld refinement), phase transitions with temperature, residual stress, thin-film texture.</li>
<li>Industry: cement, ceramics, pharmaceuticals, minerals, batteries, forensic analysis.</li>
</ul>
<p><b>Slide summary.</b> Applications: crystalline vs amorphous; unit-cell dimensions, atom positions and symmetry; texture of polycrystalline materials; strain and small grain size. Advantages: low cost, convenient, widely used; little air absorption so no vacuum chamber; non-destructive. Disadvantage: X-rays interact weakly with light elements (H, Li), so these are hard to locate.</p>


<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using FWHM in degrees. It <b>must</b> be in radians.</li>
<li>Using $\cos(2\theta)$ instead of $\cos\theta$.</li>
<li>Calculator in radian mode when finding $\cos$ of a degree value (or vice versa).</li>
<li>Reporting $D$ in Å when $\lambda$ was in Å but the question asks for nm: $D$ takes the unit of $\lambda$.</li>
<li>Equating crystallite size with particle size from TEM; they need not be equal.</li>
</ul></div>
<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Scherrer equation</div><div class="bk">$D = K\lambda/(\beta\cos\theta)$</div></div>
<div class="flip"><div class="fr">Units of β</div><div class="bk">Radians: FWHM(°) × π/180</div></div>
<div class="flip"><div class="fr">Which angle goes in cos?</div><div class="bk">$\theta$, half of the peak position $2\theta$</div></div>
<div class="flip"><div class="fr">K values to know</div><div class="bk">0.9 in every supplied paper; slides quote 0.94 (spherical, cubic). Use what the question gives.</div></div>
<div class="flip"><div class="fr">Size order</div><div class="bk">particle ≥ grain ≥ crystallite &gt; unit cell (the slide has the signs reversed)</div></div>
<div class="flip"><div class="fr">Upper limit of Scherrer</div><div class="bk">About 100 to 200 nm; larger crystallites give widths below the instrument's own.</div></div>
<div class="flip"><div class="fr">Instrument correction</div><div class="bk">$\beta^2 = \beta_{obs}^2 - \beta_{inst}^2$ (Gaussian peaks)</div></div>
<div class="flip"><div class="fr">Williamson-Hall</div><div class="bk">Plot $\beta\cos\theta$ vs $4\sin\theta$: intercept $K\lambda/D$, slope = strain $\varepsilon$.</div></div>
</div>
`,
  quiz: [
    {q: 'In the Scherrer equation, $\\beta$ must be expressed in', o: ['degrees', 'radians', 'nm', 'Å'], a: 1, w: 'The derivation uses angular width in radians; degrees give a size about 57 times too small. nm and Å are lengths, not angles.'},
    {q: 'As crystallite size decreases, XRD peaks become', o: ['sharper', 'broader', 'shifted to zero', 'unchanged'], a: 1, w: 'D ∝ 1/β, so smaller crystallites give broader peaks. Size does not move peaks to zero or leave their width unchanged; sharper peaks would mean larger crystallites.'},
    {q: 'The usual value of the Scherrer constant K is about', o: ['0.5', '0.9', '1.5', '2.0'], a: 1, w: 'K is about 0.9 (0.94 for spherical cubic crystallites, as on the slides). 0.5, 1.5 and 2.0 are not used shape factors.'},
    {q: String.raw`A peak with FWHM 0.20° gives $D$ = 40 nm. If FWHM were 0.40° at the same angle, $D$ would be`, o: ['80 nm', '20 nm', '40 nm', '10 nm'], a: 1, w: 'D ∝ 1/β: doubling β halves D to 20 nm. 80 nm has the relation upside down, 40 nm ignores the change, 10 nm squares it.'},
    {q: 'In $D = K\\lambda/(\\beta\\cos\\theta)$, $\\theta$ is', o: ['the peak position 2θ', 'half the peak position', 'the FWHM', 'the sample tilt'], a: 1, w: 'Use the Bragg angle θ, half the 2θ reading. Using 2θ itself is a classic slip; the FWHM is β, and sample tilt is not in the equation.'},
    {q: 'Which method separates size and strain broadening?', o: ['Beer-Lambert plot', 'Williamson-Hall plot', 'Tauc plot', 'Arrhenius plot'], a: 1, w: 'Williamson-Hall plots β cosθ against 4 sinθ: intercept gives size, slope gives strain. Beer-Lambert (absorbance), Tauc (band gap) and Arrhenius (activation energy) plots have nothing to do with peak width.'},
    {q: String.raw`A peak at $2\theta = 30.00°$ has FWHM 0.30° (Cu K$\alpha$, $K = 0.9$). The crystallite size is about`, o: ['27 nm', '1.6 nm', '14 nm', '0.27 nm'], a: 0, w: String.raw`D = 0.13865/(0.005236 × cos 15°) = 27.4 nm. 1.6 nm comes from leaving β in degrees; 14 nm from a factor-of-2 slip such as using FWHM × 2; 0.27 nm treats the answer as Å.`},
    {q: String.raw`The correct order of sizes is`, o: ['unit cell > crystallite ≥ grain ≥ particle', 'particle ≥ grain ≥ crystallite > unit cell', 'grain > particle > crystallite > unit cell', 'crystallite ≥ particle ≥ grain > unit cell'], a: 1, w: String.raw`A particle may hold several grains, a grain several crystallites, and every crystallite many unit cells. The first option is the reversed version printed on the slide; the others break the containment.`},
    {q: String.raw`Two samples of the same material give a peak at the same $2\theta$; FWHM 0.30° and 0.90°. The ratio $D_1/D_2$ is`, o: ['1/3', '3', '9', '1'], a: 1, w: String.raw`D ∝ 1/β, so the narrower peak (0.30°) has crystallites 3 times larger. 1/3 inverts the relation, 9 squares it, and 1 ignores the width entirely.`},
    {q: String.raw`Nanoparticle XRD peaks, compared with bulk peaks of the same phase, appear`, o: ['at different 2θ positions', 'at the same positions but broader', 'only at low angles', 'sharper and taller'], a: 1, w: String.raw`Positions depend on d (unchanged by size); width depends on size. Peaks do not move to new positions, vanish at high angle, or sharpen when crystallites shrink.`},
    {q: String.raw`An observed FWHM of 0.30° and an instrumental FWHM of 0.10° give a corrected $\beta$ (Gaussian) of`, o: ['0.20°', '0.283°', '0.40°', '0.316°'], a: 1, w: String.raw`√(0.30² − 0.10²) = √0.08 = 0.283°. Simple subtraction (0.20°) applies only to Lorentzian peaks; adding widths (0.40°) or √(0.30² + 0.10²) = 0.316° is the wrong sign.`},
    {q: String.raw`Why does the Scherrer equation fail for crystallites larger than about 200 nm?`, o: ['X-rays cannot penetrate them', 'The size broadening becomes smaller than the instrumental width', 'Bragg\'s law no longer holds', 'The peaks shift to 2θ = 0'], a: 1, w: String.raw`200 nm crystallites broaden a peak by only about 0.04°, below typical instrumental widths. X-rays still penetrate micrometres, Bragg's law still holds, and peak positions do not move.`},
    {q: String.raw`X-rays of energy 6.93 keV have a wavelength of about`, o: ['0.154 nm', '0.179 nm', '1.79 nm', '0.0179 nm'], a: 1, w: String.raw`λ(nm) = 1.2398/E(keV) = 1.2398/6.93 = 0.179 nm (Co Kα). 0.154 nm is Cu Kα (8.05 keV); the other two are factor-of-ten slips.`},
    {q: String.raw`In a Williamson-Hall plot of $\beta\cos\theta$ against $4\sin\theta$, the crystallite size comes from`, o: ['the slope', 'the intercept', 'the area under the line', 'the x-intercept only'], a: 1, w: String.raw`Intercept = Kλ/D, so D = Kλ/intercept. The slope gives microstrain ε; area and x-intercept have no physical meaning here.`}
  ],
  exam: [
    {q: 'Explain how powder XRD is used to determine the crystallite size of nanomaterials. Write the Scherrer equation, explain each term, and state its limitations. CdS nanoparticles show a peak at $2\\theta = 26.5°$ with FWHM $0.85°$ (Cu K$\\alpha$ 0.15406 nm). Calculate the crystallite size (K = 0.9).', m: 10, ans: String.raw`<p><b>Principle:</b> finite crystallites contain a limited number of diffracting planes, so destructive interference away from the exact Bragg angle is incomplete and peaks broaden; the broadening is inversely proportional to crystallite thickness.</p>
<p><b>Scherrer equation:</b> $D = K\lambda/(\beta\cos\theta)$, with $D$ = crystallite size, $K \approx 0.9$ shape factor, $\lambda$ = X-ray wavelength, $\beta$ = FWHM in radians (corrected for instrumental broadening, $\beta^2 = \beta_{\text{obs}}^2 - \beta_{\text{inst}}^2$), $\theta$ = Bragg angle.</p>
<p><b>Limitations:</b> valid only up to about 100 to 200 nm; ignores strain broadening (use Williamson-Hall); gives a volume-averaged lower bound of domain size, not particle size; $K$ depends on shape; requires accurate instrumental correction.</p>
<p><b>Calculation:</b> $\theta = 13.25°$, $\cos\theta = 0.97338$; $\beta = 0.85\times\pi/180 = 1.4835\times10^{-2}$ rad. $D = 0.9\times0.15406/(1.4835\times10^{-2}\times0.97338) = 0.13865/0.014440 = 9.60$ nm.</p>`},
    {q: 'Silicon nanocrystals show the (111) peak at $2\\theta = 28.44°$ with FWHM $0.25°$. Calculate (a) the d-spacing, (b) the lattice parameter (Si is cubic), (c) the crystallite size. ($\\lambda$ = 0.15406 nm, K = 0.9)', m: 8, ans: String.raw`<p>(a) $\theta = 14.22°$, $\sin\theta = 0.24566$; $d = 0.15406/(2\times0.24566) = 0.3136$ nm.</p>
<p>(b) $a = d\sqrt3 = 0.5431$ nm.</p>
<p>(c) $\beta = 0.25\times\pi/180 = 4.363\times10^{-3}$ rad; $\cos\theta = 0.96936$; $D = 0.13865/(4.363\times10^{-3}\times0.96936) = 32.8$ nm.</p>`},
    {q: 'List five applications of powder X-ray diffraction in materials chemistry.', m: 5, ans: String.raw`<p>(1) Identification of crystalline phases by matching d-values with ICDD files; (2) determination of lattice parameters and unit-cell type, and detecting doping from peak shifts; (3) estimation of crystallite size (Scherrer) and strain (Williamson-Hall) of nanomaterials; (4) degree of crystallinity vs amorphous content, phase purity; (5) quantitative phase analysis (e.g. anatase:rutile ratio) and following phase transitions or reactions with temperature. Others: polymorph screening of drugs, residual stress, thin-film texture.</p>`},
    {q: String.raw`(CAT-2 B1 2026-27, Q5b, 5 marks) A crystalline material gives a peak at $2\theta = 44.60°$ with FWHM 0.95° using X-rays of energy 6.93 keV. With k = 0.9, determine the X-ray wavelength and the average crystallite size, and comment on its significance. ($h = 6.626\times10^{-34}$ J s, 1 eV = $1.602\times10^{-19}$ J)`, m: 5, ans: String.raw`<p>$E = 6.93\times10^3\times1.602\times10^{-19} = 1.110\times10^{-15}$ J; $\lambda = hc/E = (6.626\times10^{-34})(3\times10^8)/1.110\times10^{-15} = 1.79\times10^{-10}$ m = 0.179 nm.</p>
<p>$\theta = 22.30°$, $\cos\theta = 0.9252$; $\beta = 0.95\pi/180 = 0.01658$ rad.</p>
<p>$D = 0.9\times0.179/(0.01658\times0.9252) = 10.5$ nm.</p>
<p>Comment: about 10 nm, a nanocrystalline material; high surface-to-volume ratio and possible quantum-size effects, so properties (optical, catalytic, melting point) can differ from the bulk.</p>`},
    {q: String.raw`(CAT-2 G1 2025-26, Q5b, 5 marks) A material shows a p-XRD peak at $2\theta = 36.50°$ with FWHM 0.85°; $\lambda = 1.5406$ Å, k = 0.9. Determine the crystallite size and comment on it.`, m: 5, ans: String.raw`<p>$\theta = 18.25°$, $\cos\theta = 0.9497$; $\beta = 0.85\times\pi/180 = 0.014835$ rad; $\lambda = 0.15406$ nm.</p><p>$D = K\lambda/(\beta\cos\theta) = 0.13865/0.014089 = 9.84$ nm. The material is nanocrystalline (1 to 100 nm range).</p>`},
    {q: String.raw`(CAT-2 B2 2026-27, Q5b, 5 marks) Calculate the average crystallite size of a gold nanoparticle sample: $\lambda$ = 0.15406 nm, diffraction angle 38.2°, FWHM 0.45°, shape factor 0.9.`, m: 5, ans: String.raw`<p>Taking 38.2° as the peak position $2\theta$ (gold 111): $\theta = 19.1°$, $\cos\theta = 0.94495$; $\beta = 0.45\pi/180 = 7.854\times10^{-3}$ rad.</p><p>$D = 0.9\times0.15406/(7.854\times10^{-3}\times0.94495) = 18.7$ nm. (If 38.2° is read as $\theta$: $D = 22.5$ nm.)</p>`},
    {q: String.raw`(FAT F1 2025-26, Q06, 5 marks) What is the difference between crystallite size and crystal size? Find the crystallite size from p-XRD data: $2\theta = 21.81°$, FWHM 2.81°, k = 0.9, $\lambda = 1.5406$ Å.`, m: 5, ans: String.raw`<p>Crystallite size = size of a coherently diffracting single-crystal domain, obtained from XRD peak broadening. Crystal (particle) size = size of the whole crystal or particle, which may contain many crystallites and grains, seen by SEM/TEM. Particle $\ge$ grain $\ge$ crystallite.</p>
<p>$\theta = 10.905°$, $\cos\theta = 0.98194$; $\beta = 2.81\pi/180 = 0.049044$ rad; $D = 0.13865/(0.049044\times0.98194) = 2.88$ nm.</p>`},
    {q: String.raw`(FAT G1 Nov 2025, Q6, 10 marks) Give a neat diagram of the components of an XRD instrument and explain its working on the basis of Bragg's equation. Estimate the crystallite size from p-XRD data: $2\theta = 25.61°$, FWHM 0.85°, k = 0.9, $\lambda = 1.5406$ Å.`, m: 10, ans: String.raw`<p><b>Diagram and components (4):</b> X-ray tube (W filament cathode, Cu anode, 25 to 45 kV, Be window) $\rightarrow$ Ni filter/monochromator and divergence slit $\rightarrow$ powder sample on the goniometer centre $\rightarrow$ receiving slit $\rightarrow$ detector on the goniometer arm (scintillation/gas/semiconductor) $\rightarrow$ computer plotting intensity vs $2\theta$.</p>
<p><b>Working (3):</b> monochromatic Cu K$\alpha$ ($\lambda$ = 1.5406 Å) strikes randomly oriented crystallites; planes with spacing $d$ reflect constructively when $n\lambda = 2d\sin\theta$ (derive from path difference $CB + BD = 2d\sin\theta$). The sample turns through $\theta$ while the detector turns through $2\theta$; peaks give $d$-values (phase by JCPDS), intensities and widths.</p>
<p><b>Numerical (3):</b> $\theta = 12.805°$, $\cos\theta = 0.97513$; $\beta = 0.85\pi/180 = 0.014835$ rad; $D = 0.9\times0.15406/(0.014835\times0.97513) = 9.58$ nm.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var go = function () {
      var tt = parseFloat(q('xs-tt').value), fw = parseFloat(q('xs-fw').value), fi = parseFloat(q('xs-fi').value) || 0, lam = parseFloat(q('xs-l').value), K = parseFloat(q('xs-k').value), n = parseInt(q('xs-n').value, 10) || 1, out = q('xs-out');
      if (!(tt > 0 && tt < 180) || !(lam > 0) || !(K > 0)) { out.textContent = 'Enter 2theta between 0 and 180 degrees, a positive wavelength and K.'; return; }
      var th = tt / 2 * Math.PI / 180, s = Math.sin(th), c = Math.cos(th), d = n * lam / (2 * s);
      var lines = ['theta = ' + (tt / 2).toFixed(3) + ' deg, sin(theta) = ' + s.toFixed(5) + ', cos(theta) = ' + c.toFixed(5), 'd = n x lambda / (2 sin theta) = ' + d.toFixed(4) + ' nm'];
      var h = parseInt(q('xs-h').value, 10), k = parseInt(q('xs-kk').value, 10), l = parseInt(q('xs-ll').value, 10);
      if (isFinite(h) && isFinite(k) && isFinite(l) && (h * h + k * k + l * l) > 0) lines.push('cubic a = d x sqrt(h2+k2+l2) = ' + (d * Math.sqrt(h * h + k * k + l * l)).toFixed(4) + ' nm');
      if (fw > 0) {
        if (fi >= fw) { lines.push('instrumental width must be smaller than the observed FWHM'); }
        else {
          var bdeg = Math.sqrt(fw * fw - fi * fi), b = bdeg * Math.PI / 180, D = K * lam / (b * c);
          lines.push('beta = ' + bdeg.toFixed(4) + ' deg = ' + b.toExponential(4) + ' rad' + (fi > 0 ? ' (after instrumental correction)' : ''));
          lines.push('Scherrer D = K lambda / (beta cos theta) = ' + D.toFixed(2) + ' nm' + (D > 200 ? ' (too large for reliable Scherrer analysis)' : ''));
        }
      }
      out.innerHTML = lines.join('<br>');
    };
    q('xs-go').addEventListener('click', go);
    go();
  }
});
