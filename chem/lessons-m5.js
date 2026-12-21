/* BACHY105 Applied Chemistry - Module 5: Computational chemistry, basics to applications */

COURSE.lessons.push({
  id: 'm5-1',
  mod: 5,
  title: 'What computational chemistry is: merits, resources and the family of methods',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Computational chemistry does chemistry on a computer: it turns the laws of physics into numbers for energy, structure, spectra and reactivity. This lesson gives you the definition, the merits over bench chemistry (asked in FAT G1 Nov 2025), the hardware and software, and the map of methods (molecular mechanics, molecular dynamics, ab initio, semi-empirical, DFT, QM/MM) that every later lesson uses.</p>

<h2>1. Definition and where it came from</h2>
<div class="box def"><p class="t">Definition (learn one of these word for word)</p>
<ul>
<li><b>IUPAC:</b> computational chemistry is the use of mathematical models and computer simulations to study the structures, properties and reactions of chemical systems.</li>
<li><b>Jensen:</b> a branch of chemistry that uses computer simulation to assist in solving chemical problems.</li>
<li><b>Lewars (your intro slides):</b> the study, prediction and understanding of chemical reactions, molecular structures and material properties by computer, using simulations based on quantum mechanics, classical physics and statistical mechanics instead of laboratory experiments.</li>
</ul>
<p>The common word in every definition is <b>computer</b>; the common aim is to <b>calculate properties of molecules and solids</b> from theory.</p></div>

<p>Your intro slides tell the story in three pictures: Newton's $F = ma$ works for planets but fails for the electron that Thomson discovered; Schrödinger's equation $\hat H\Psi = E\Psi$ replaced it for electrons; and computers finally made that equation solvable for real molecules.</p>

<svg class="fig" viewBox="0 0 640 190" role="img" aria-label="Timeline from Newton to the 2024 Nobel prize for AI protein structure prediction">
<line x1="30" y1="95" x2="615" y2="95" stroke="currentColor" stroke-width="2"/>
<circle cx="60" cy="95" r="8" class="d-gray"/><text x="60" y="70" text-anchor="middle" font-size="12" class="t-mute">1687</text><text x="60" y="122" text-anchor="middle" font-size="12">Newton</text><text x="60" y="138" text-anchor="middle" font-size="11" class="t-mute">F = ma</text>
<circle cx="160" cy="95" r="8" class="d-amber"/><text x="160" y="70" text-anchor="middle" font-size="12" class="t-amber">1897</text><text x="160" y="122" text-anchor="middle" font-size="12">Thomson</text><text x="160" y="138" text-anchor="middle" font-size="11" class="t-mute">electron</text>
<circle cx="260" cy="95" r="8" class="d-blue"/><text x="260" y="70" text-anchor="middle" font-size="12" class="t-blue">1926</text><text x="260" y="122" text-anchor="middle" font-size="12">Schrödinger</text><text x="260" y="138" text-anchor="middle" font-size="11" class="t-mute">HΨ = EΨ</text>
<circle cx="370" cy="95" r="8" class="d-purple"/><text x="370" y="70" text-anchor="middle" font-size="12" class="t-purple">1998 Nobel</text><text x="370" y="122" text-anchor="middle" font-size="12">Kohn, Pople</text><text x="370" y="138" text-anchor="middle" font-size="11" class="t-mute">DFT, quantum chem.</text>
<circle cx="480" cy="95" r="8" class="d-teal"/><text x="480" y="70" text-anchor="middle" font-size="12" class="t-teal">2013 Nobel</text><text x="480" y="122" text-anchor="middle" font-size="12">Karplus, Levitt,</text><text x="480" y="138" text-anchor="middle" font-size="12">Warshel</text><text x="480" y="154" text-anchor="middle" font-size="11" class="t-mute">multiscale (QM/MM)</text>
<circle cx="590" cy="95" r="8" class="d-green"/><text x="590" y="70" text-anchor="middle" font-size="12" class="t-green">2024 Nobel</text><text x="590" y="122" text-anchor="middle" font-size="12">Baker, Hassabis,</text><text x="590" y="138" text-anchor="middle" font-size="12">Jumper</text><text x="590" y="154" text-anchor="middle" font-size="11" class="t-mute">AI protein design</text>
<text x="320" y="182" text-anchor="middle" font-size="12" class="t-acc">classical physics → quantum mechanics → computers → AI</text>
</svg>

<h2>2. Why compute? Merits over conventional chemistry</h2>
<div class="box exam"><p class="t">Asked in FAT G1, Nov 2025, Q5a</p><p>"List out the merits of computational chemistry in comparison to conventional chemistry." It is also Model Question 1 on your Module 5 slides.</p></div>
<div class="cards">
<div class="card2 green"><b>Easy</b>Calculations are easy to set up and run; many experiments are difficult or need rare equipment.</div>
<div class="card2 green"><b>Safe</b>No explosions, no toxic exposure: you can study explosives, radioactive or poisonous species.</div>
<div class="card2 green"><b>Cheaper and getting cheaper</b>Computing costs fall every year while chemicals, instruments and waste disposal cost more.</div>
<div class="card2 green"><b>Faster</b>Screen thousands of molecules before making one; saves time in drug and material design.</div>
<div class="card2 blue"><b>Any system</b>Works for unstable intermediates, transition states, hypothetical molecules, high pressure or interstellar conditions, which are hard or impossible to study experimentally.</div>
<div class="card2 blue"><b>Direct, atomic detail</b>Gives structure, charge distribution and orbitals directly; experiments often need uncertain interpretation.</div>
<div class="card2 blue"><b>Isolated molecules</b>Fundamental information about a molecule without solvent or crystal-packing effects (which can be added back when wanted).</div>
<div class="card2 purple"><b>Predictive</b>Predicts properties of new materials and drugs before synthesis; guides which experiment to do next.</div>
</div>
<div class="box note"><p class="t">Limits (write two lines on these for full marks)</p><p>Results are only as good as the approximations (method, basis set, solvent model). Cost rises steeply with accuracy and system size. Calculations must be validated against experiment. They complement, not replace, the laboratory.</p></div>

<h2>3. What can be calculated?</h2>
<p>Lewars puts it as five questions: <i>What is the energy of this geometry? How does the energy change when the geometry changes? Which geometries are stable? How do atoms rearrange into new molecules? How do structure, energy and properties change with time?</i> In practice:</p>
<div class="tw"><table>
<tr><th class="l">Property calculated</th><th class="l">Example on your slides</th><th class="l">Lesson</th></tr>
<tr><td class="l">Molecular structure</td><td class="l">geometry optimisation: bond lengths, angles</td><td>m5-7</td></tr>
<tr><td class="l">Energies</td><td class="l">total energy, relative stability of isomers</td><td>m5-2</td></tr>
<tr><td class="l">Spectroscopic properties</td><td class="l">vibrational frequencies, IR/Raman, NMR, UV-Vis excitations</td><td>m5-7</td></tr>
<tr><td class="l">Reaction mechanism</td><td class="l">pathways, intermediates, transition states</td><td>m5-8</td></tr>
<tr><td class="l">Thermodynamics and kinetics</td><td class="l">ΔH, ΔG (spontaneity), activation energy, rate constants</td><td>m5-8</td></tr>
<tr><td class="l">Electronic structure</td><td class="l">HOMO, LUMO, dipole moment, charge and electrostatic potential maps</td><td>m5-3 to m5-5</td></tr>
<tr><td class="l">Materials</td><td class="l">band gaps of semiconductors, battery and catalyst design</td><td>m5-9</td></tr>
<tr><td class="l">Biology and drugs</td><td class="l">protein structure, DNA simulation, protein-ligand binding</td><td>m5-1</td></tr>
</table></div>

<h2>4. Resources needed</h2>
<svg class="fig" viewBox="0 0 640 170" role="img" aria-label="Hardware ladder: laptop for small molecules, workstation for moderate systems, HPC cluster for large systems">
<rect x="20" y="100" width="170" height="55" rx="8" class="s-green f-green" stroke-width="2"/><text x="105" y="124" text-anchor="middle" font-size="13" class="t-green">Desktop / laptop</text><text x="105" y="142" text-anchor="middle" font-size="11">small molecules (H₂O, NH₃)</text>
<rect x="235" y="65" width="170" height="90" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="320" y="100" text-anchor="middle" font-size="13" class="t-amber">Workstation</text><text x="320" y="120" text-anchor="middle" font-size="11">moderate systems</text><text x="320" y="136" text-anchor="middle" font-size="11">(organic molecules)</text>
<rect x="450" y="25" width="170" height="130" rx="8" class="s-red f-red" stroke-width="2"/><text x="535" y="70" text-anchor="middle" font-size="13" class="t-red">HPC cluster</text><text x="535" y="92" text-anchor="middle" font-size="11">large systems: proteins,</text><text x="535" y="108" text-anchor="middle" font-size="11">solids, long MD runs</text><text x="535" y="130" text-anchor="middle" font-size="11" class="t-mute">many CPUs/GPUs in parallel</text>
<text x="320" y="20" text-anchor="middle" font-size="12" class="t-acc">bigger system or higher accuracy → more computing power</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Need</th><th class="l">What your slides list</th></tr>
<tr><td class="l b">Knowledge</td><td class="l">mathematics, quantum mechanics, basic chemistry; programming preferred (Fortran, Python, C/C++)</td></tr>
<tr><td class="l">Quantum chemistry software</td><td class="l">Gaussian, ORCA, Molpro, TURBOMOLE, Q-Chem, NWChem, Psi4, GAMESS, CP2K</td></tr>
<tr><td class="l">Molecular dynamics software</td><td class="l">GROMACS, LAMMPS, AMBER, NAMD</td></tr>
<tr><td class="l">Visualisation</td><td class="l">GaussView, Avogadro, VMD, XCrySDen, Jmol</td></tr>
<tr><td class="l">Plotting and analysis</td><td class="l">XMGrace, Gnuplot, MATLAB, Python</td></tr>
<tr><td class="l">Numerical libraries, compilers, OS</td><td class="l">BLAS, LAPACK, MPI, OpenMP; gfortran, ifort, GCC; Ubuntu, CentOS, Debian, Windows</td></tr>
</table></div>
<div class="box tip"><p class="t">Exam tip</p><p>Name two programs in each class: "Gaussian and ORCA (quantum chemistry), GROMACS and AMBER (MD), Avogadro and VMD (visualisation)". Examiners give a mark for correct examples.</p></div>

<h2>5. The family of computational methods</h2>
<svg class="fig" viewBox="0 0 640 260" role="img" aria-label="Classification tree: computational methods split into quantum mechanics (ab initio, DFT, semi-empirical) and classical mechanics (molecular mechanics, molecular dynamics), with QM/MM joining both">
<rect x="230" y="10" width="180" height="36" rx="8" class="s-acc f-acc" stroke-width="2"/><text x="320" y="33" text-anchor="middle" font-size="13" class="t-acc">Computational methods</text>
<line x1="320" y1="46" x2="160" y2="80" class="s-gray" stroke-width="1.5"/><line x1="320" y1="46" x2="480" y2="80" class="s-gray" stroke-width="1.5"/>
<rect x="60" y="80" width="200" height="34" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="160" y="102" text-anchor="middle" font-size="13" class="t-blue">Quantum mechanics (electrons)</text>
<rect x="380" y="80" width="200" height="34" rx="8" class="s-green f-green" stroke-width="2"/><text x="480" y="102" text-anchor="middle" font-size="13" class="t-green">Classical mechanics (atoms)</text>
<line x1="160" y1="114" x2="60" y2="150" class="s-gray" stroke-width="1.5"/><line x1="160" y1="114" x2="160" y2="150" class="s-gray" stroke-width="1.5"/><line x1="160" y1="114" x2="262" y2="150" class="s-gray" stroke-width="1.5"/>
<rect x="10" y="150" width="100" height="58" rx="6" class="s-blue f-blue"/><text x="60" y="170" text-anchor="middle" font-size="12" class="t-blue">Ab initio</text><text x="60" y="186" text-anchor="middle" font-size="10">HF, MP2, CI,</text><text x="60" y="199" text-anchor="middle" font-size="10">CC, CASSCF</text>
<rect x="115" y="150" width="92" height="58" rx="6" class="s-purple f-purple"/><text x="161" y="170" text-anchor="middle" font-size="12" class="t-purple">DFT</text><text x="161" y="186" text-anchor="middle" font-size="10">B3LYP, PBE,</text><text x="161" y="199" text-anchor="middle" font-size="10">TD-DFT</text>
<rect x="212" y="150" width="100" height="58" rx="6" class="s-teal f-teal"/><text x="262" y="170" text-anchor="middle" font-size="12" class="t-teal">Semi-empirical</text><text x="262" y="186" text-anchor="middle" font-size="10">AM1, PM3,</text><text x="262" y="199" text-anchor="middle" font-size="10">PM6</text>
<line x1="480" y1="114" x2="420" y2="150" class="s-gray" stroke-width="1.5"/><line x1="480" y1="114" x2="560" y2="150" class="s-gray" stroke-width="1.5"/>
<rect x="365" y="150" width="110" height="58" rx="6" class="s-green f-green"/><text x="420" y="172" text-anchor="middle" font-size="12" class="t-green">Molecular</text><text x="420" y="188" text-anchor="middle" font-size="12" class="t-green">mechanics (MM)</text>
<rect x="505" y="150" width="120" height="58" rx="6" class="s-green f-green"/><text x="565" y="172" text-anchor="middle" font-size="12" class="t-green">Molecular</text><text x="565" y="188" text-anchor="middle" font-size="12" class="t-green">dynamics (MD)</text>
<rect x="230" y="222" width="180" height="32" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="320" y="243" text-anchor="middle" font-size="12" class="t-amber">QM/MM hybrid (both)</text>
<line x1="262" y1="208" x2="290" y2="222" class="s-amber" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="420" y1="208" x2="360" y2="222" class="s-amber" stroke-width="1.5" stroke-dasharray="4 3"/>
</svg>

<div class="steps">
<div class="st"><b>Molecular mechanics (MM).</b> Molecule = balls (atoms) joined by springs (bonds). Classical mechanics gives the energy from how far each bond length, angle and torsion deviates from its ideal value (a <i>force field</i>, parameterised from experiment). Geometry optimisation = move atoms until the energy is lowest. Fast; handles thousands of atoms; <b>no electrons</b>, so no bond breaking, no orbitals, no spectra from electrons.</div>
<div class="st"><b>Molecular dynamics (MD).</b> Applies Newton's laws of motion to the atoms over time (femtosecond steps): molecules move, vibrate, change shape, diffuse. Used for proteins, DNA, liquids, polymers. Classical MD is <b>not an electronic-structure method</b>: covalent bond making and breaking cannot be studied; for reactions the forces must come from semi-empirical, ab initio or DFT calculations.</div>
<div class="st"><b>Ab initio ("from the beginning").</b> Solves the Schrödinger equation from first principles: only fundamental constants, atomic numbers and positions are input, <b>no experimental data</b>. Output: energy and wavefunction; from the wavefunction, the electron distribution, polarity, and the sites attacked by nucleophiles or electrophiles. Examples: Hartree-Fock (HF), MP2, CI, coupled cluster (CC), MCSCF, CASSCF.</div>
<div class="st"><b>Semi-empirical.</b> Starts from Hartree-Fock but approximates or omits many integrals and plugs in experimental values (<i>parameterisation</i>). Faster than ab initio, slower than MM. Examples: AM1, PM3, PM6.</div>
<div class="st"><b>Density functional theory (DFT).</b> The electronic structure is fully determined by the <b>electron density</b> $\rho(\mathbf r)$, a function of only 3 coordinates, instead of the many-electron wavefunction. Functionals (functions of a function) connect density to energy. Usually more accurate than HF, close to advanced ab initio methods, at much lower cost. The workhorse of chemistry and materials science.</div>
<div class="st"><b>QM/MM (hybrid).</b> Split the system: a small <b>QM region</b> where bonds break or electrons move (the active site), and a large <b>MM region</b> (protein, solvent) treated with a force field. The two regions are coupled (mechanical, electrostatic or more advanced embedding). Cheaper than all-QM, more realistic than all-MM. Used for enzymes, catalysis, drugs, photochemistry and reactions in solution. (2013 Nobel prize.)</div>
</div>

<svg class="fig" viewBox="0 0 520 220" role="img" aria-label="QM/MM partition: a small QM region with a breaking bond inside a large MM region of protein and solvent">
<rect x="20" y="15" width="480" height="190" rx="20" class="s-green f-green" stroke-width="2"/>
<text x="40" y="40" font-size="13" class="t-green">MM region: protein + solvent (force field)</text>
<circle cx="80" cy="90" r="5" class="d-green"/><circle cx="120" cy="160" r="5" class="d-green"/><circle cx="440" cy="70" r="5" class="d-green"/><circle cx="430" cy="170" r="5" class="d-green"/><circle cx="380" cy="185" r="5" class="d-green"/><circle cx="70" cy="180" r="5" class="d-green"/>
<ellipse cx="260" cy="115" rx="120" ry="60" class="s-blue f-blue" stroke-width="2"/>
<text x="260" y="78" text-anchor="middle" font-size="13" class="t-blue">QM region (DFT / ab initio)</text>
<circle cx="215" cy="125" r="9" class="d-blue"/><circle cx="305" cy="125" r="9" class="d-red"/>
<line x1="224" y1="125" x2="296" y2="125" class="s-red" stroke-width="3" stroke-dasharray="6 4"/>
<text x="260" y="150" text-anchor="middle" font-size="12" class="t-red">bond breaking / forming</text>
<text x="260" y="198" text-anchor="middle" font-size="11" class="t-amber">coupled by electrostatic and van der Waals terms (embedding)</text>
</svg>

<div class="tw"><table>
<tr><th class="l">Method</th><th class="l">Based on</th><th>Electrons?</th><th>Bond breaking?</th><th>Relative cost</th><th class="l">Typical use</th></tr>
<tr><td class="l">MM</td><td class="l">balls and springs, force field</td><td class="r">no</td><td class="r">no</td><td class="g">lowest</td><td class="l">conformations of large molecules, proteins</td></tr>
<tr><td class="l">MD</td><td class="l">Newton's laws over time</td><td class="r">no (classical)</td><td class="r">no</td><td class="g">low per step, many steps</td><td class="l">motion, folding, diffusion, liquids</td></tr>
<tr><td class="l">Semi-empirical</td><td class="l">simplified HF + parameters</td><td class="g">yes</td><td class="g">yes</td><td class="y">low</td><td class="l">quick screening of big organic molecules</td></tr>
<tr><td class="l">DFT</td><td class="l">electron density + functional</td><td class="g">yes</td><td class="g">yes</td><td class="y">moderate</td><td class="l">geometry, energies, band gaps, catalysis</td></tr>
<tr><td class="l">Ab initio (HF to CC)</td><td class="l">Schrödinger equation, no fitting</td><td class="g">yes</td><td class="g">yes</td><td class="r">high to very high</td><td class="l">benchmark accuracy for small molecules</td></tr>
<tr><td class="l">QM/MM</td><td class="l">QM core + MM surroundings</td><td class="g">in QM part</td><td class="g">in QM part</td><td class="y">moderate</td><td class="l">enzyme reactions, reactions in solution</td></tr>
</table></div>

<h2>6. Cost versus accuracy</h2>
<p>Every method is a compromise. A useful rule: cost grows as a power of the system size, $N^k$, where $N$ is the number of basis functions (lesson m5-2) and $k$ depends on the method.</p>
<svg class="fig" viewBox="0 0 560 250" role="img" aria-label="Ladder of methods: accuracy and cost rise together from molecular mechanics to coupled cluster CCSD(T)">
<line x1="60" y1="220" x2="540" y2="220" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="220" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="300" y="244" text-anchor="middle" font-size="12">computational cost (and scaling) →</text>
<text x="22" y="120" font-size="12" transform="rotate(-90 22 120)" text-anchor="middle">accuracy →</text>
<rect x="80" y="180" width="70" height="28" rx="5" class="s-green f-green"/><text x="115" y="199" text-anchor="middle" font-size="11" class="t-green">MM</text>
<rect x="155" y="152" width="80" height="28" rx="5" class="s-teal f-teal"/><text x="195" y="171" text-anchor="middle" font-size="11" class="t-teal">semi-emp.</text>
<rect x="240" y="124" width="70" height="28" rx="5" class="s-blue f-blue"/><text x="275" y="143" text-anchor="middle" font-size="11" class="t-blue">HF N⁴</text>
<rect x="250" y="88" width="90" height="28" rx="5" class="s-purple f-purple"/><text x="295" y="107" text-anchor="middle" font-size="11" class="t-purple">DFT N³-N⁴</text>
<rect x="350" y="72" width="70" height="28" rx="5" class="s-amber f-amber"/><text x="385" y="91" text-anchor="middle" font-size="11" class="t-amber">MP2 N⁵</text>
<rect x="420" y="44" width="80" height="28" rx="5" class="s-red f-red"/><text x="460" y="63" text-anchor="middle" font-size="11" class="t-red">CCSD N⁶</text>
<rect x="440" y="14" width="96" height="28" rx="5" class="s-red f-red" stroke-width="2"/><text x="488" y="33" text-anchor="middle" font-size="11" class="t-red">CCSD(T) N⁷</text>
</svg>
<div class="box formula"><p class="t">Scaling rule</p>
$$\frac{t_2}{t_1} = \left(\frac{N_2}{N_1}\right)^k \qquad k \approx 4 \ (\text{HF}),\ 3\text{-}4\ (\text{DFT}),\ 5\ (\text{MP2}),\ 6\ (\text{CCSD}),\ 7\ (\text{CCSD(T)})$$
<p>Doubling the system multiplies the time by $2^k$: 16 for HF, 128 for CCSD(T).</p></div>

<div class="tool"><p class="tt">Cost scaling estimator <span>how long will the bigger job take?</span></p>
<div class="row">Method <select data-x="m"><option value="2">MM (about N²)</option><option value="3">DFT, best case (N³)</option><option value="4" selected>HF or DFT (N⁴)</option><option value="5">MP2 (N⁵)</option><option value="6">CCSD (N⁶)</option><option value="7">CCSD(T) (N⁷)</option></select></div>
<div class="row">Known job: size N₁ <input data-x="n1" type="number" value="50" min="1" style="width:80px"> took <input data-x="t1" type="number" value="1" step="any" min="0" style="width:80px"> minutes. New size N₂ <input data-x="n2" type="number" value="200" min="1" style="width:80px"> <button class="btn p" data-x="go">Estimate</button></div>
<div class="out" data-x="out"></div>
</div>

<h2>7. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (scaling)</p>
<p class="q">A Hartree-Fock calculation with 50 basis functions takes 1 minute. Estimate the time for 200 basis functions with HF and with CCSD(T) (assume the same 1 minute at 50 functions).</p>
<p class="sol">Solution</p>
<ol><li>Size ratio $N_2/N_1 = 200/50 = 4$.</li>
<li>HF ($k=4$): $4^4 = 256$, so $t = 256$ min ≈ 4.3 h.</li>
<li>CCSD(T) ($k=7$): $4^7 = 16384$ min $= 16384/1440$ ≈ 11.4 days.</li></ol>
<p class="ans">Answer: about 4.3 hours (HF) versus about 11 days (CCSD(T)). This is why DFT is used for large systems and CCSD(T) only for small benchmarks.</p></div>

<div class="wex"><p class="lab">Worked example 2 (molecular mechanics energy)</p>
<p class="q">A force field treats a C-C bond as a spring: $E_{str} = \tfrac12 k_b(l - l_0)^2$ with $k_b$ = 2594 kJ mol⁻¹ Å⁻² and $l_0$ = 1.526 Å. Find the strain energy when the bond is stretched to 1.556 Å. What else does a full force field add?</p>
<p class="sol">Solution</p>
<ol><li>$\Delta l = 1.556 - 1.526 = 0.030$ Å.</li>
<li>$E_{str} = 0.5 \times 2594 \times (0.030)^2 = 0.5 \times 2594 \times 0.0009 = 1.17$ kJ mol⁻¹.</li>
<li>Full force field: $E = E_{stretch} + E_{bend} + E_{torsion} + E_{van\ der\ Waals} + E_{electrostatic}$, each measuring deviation from ideal values.</li></ol>
<p class="ans">Answer: about 1.17 kJ mol⁻¹. MM never mentions electrons: the "chemistry" is hidden in the parameters.</p></div>

<div class="wex"><p class="lab">Worked example 3 (choose the method)</p>
<p class="q">Pick the most suitable method for each task and justify in one line: (a) folding motion of a 20 000-atom protein in water over 100 ns; (b) the bond-breaking step in an enzyme active site; (c) the band gap of TiO₂; (d) quick ranking of 10 000 organic dye molecules; (e) a benchmark binding energy of the water dimer.</p>
<p class="sol">Solution</p>
<ol><li>(a) MD with a force field: many atoms, long times, no bonds broken.</li>
<li>(b) QM/MM: QM for the few reacting atoms, MM for the rest of the protein.</li>
<li>(c) DFT: electronic structure of a solid at moderate cost.</li>
<li>(d) Semi-empirical (or ML, lesson m5-9): fast enough for thousands of molecules.</li>
<li>(e) CCSD(T) with a large basis: tiny system, highest accuracy wanted.</li></ol>
<p class="ans">Answer: MD, QM/MM, DFT, semi-empirical, CCSD(T).</p></div>

<div class="wex"><p class="lab">Worked example 4 (FAT-style 10 marks, from your class slides)</p>
<p class="q">Discuss the various methods employed in computational chemistry (Model Question 2).</p>
<p class="sol">Solution (how to lay out the answer)</p>
<ol><li>Draw the classification tree (QM vs classical; QM/MM bridging): 2 marks.</li>
<li>One paragraph each for MM, MD, ab initio, semi-empirical, DFT, QM/MM: what it is based on, what it gives, one example program or method: 6 marks.</li>
<li>Close with the cost-accuracy ladder and one line on choosing a method: 2 marks.</li></ol>
<p class="ans">Answer: see the six steps above; give examples (HF, MP2, CCSD(T); B3LYP; AM1, PM3; AMBER, GROMACS).</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Saying MM or classical MD can describe bond breaking. They cannot: there are no electrons in a force field.</li>
<li>Calling DFT "ab initio without approximations". DFT is exact in principle but the functional is approximate; semi-empirical methods use experimental parameters, ab initio methods do not.</li>
<li>Writing "computational chemistry replaces experiments". It complements them; results need validation.</li>
<li>Mixing up MM (energy of a static structure) and MD (motion over time).</li>
</ul></div>

<details class="ans"><summary>Try yourself: which methods can give the HOMO and LUMO of benzene?</summary><p>Any method with electrons: semi-empirical, HF, DFT, post-HF. MM and classical MD cannot, because they have no orbitals.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Computational chemistry (IUPAC)</div><div class="bk">Use of mathematical models and computer simulations to study structures, properties and reactions of chemical systems.</div></div>
<div class="flip"><div class="fr">Ab initio means</div><div class="bk">"From the beginning": solve the Schrödinger equation from first principles, no experimental parameters.</div></div>
<div class="flip"><div class="fr">Parameterisation</div><div class="bk">Plugging experimental values into the method to get the best results (semi-empirical and MM).</div></div>
<div class="flip"><div class="fr">DFT works with</div><div class="bk">Electron density ρ(r) instead of the wavefunction; functionals link density to energy.</div></div>
<div class="flip"><div class="fr">QM/MM</div><div class="bk">QM for the reactive region, MM force field for the surroundings; coupled by embedding.</div></div>
<div class="flip"><div class="fr">Why MD cannot break bonds</div><div class="bk">Classical force fields have no electrons; bonds are fixed springs.</div></div>
<div class="flip"><div class="fr">HF and CCSD(T) scaling</div><div class="bk">N⁴ and N⁷: doubling size costs 16× and 128×.</div></div>
<div class="flip"><div class="fr">Three Nobel prizes</div><div class="bk">1998 Kohn and Pople (DFT, quantum chemistry); 2013 Karplus, Levitt, Warshel (multiscale); 2024 Baker, Hassabis, Jumper (AI protein structure).</div></div>
<div class="flip"><div class="fr">Two MD programs, two QM programs</div><div class="bk">GROMACS, AMBER (or LAMMPS, NAMD); Gaussian, ORCA (or GAMESS, Psi4).</div></div>
</div>
`,
  quiz: [
    {q: 'The word common to every definition of computational chemistry on your slides is', o: ['Experiment', 'Computer', 'Spectroscopy', 'Synthesis'], a: 1, w: 'All six definitions use computers (mathematical models and simulations) to calculate chemical properties.'},
    {q: 'Ab initio methods use', o: ['Experimental parameters fitted to data', 'Only fundamental constants, atomic numbers and atomic positions', 'Balls and springs', 'Newton\'s laws of motion'], a: 1, w: 'Ab initio = from first principles; no experimental input apart from physical constants.'},
    {q: 'Which method treats a molecule as balls joined by springs?', o: ['DFT', 'Hartree-Fock', 'Molecular mechanics', 'Coupled cluster'], a: 2, w: 'MM uses a classical force field: bond stretch, angle bend, torsion and non-bonded terms.'},
    {q: 'Classical molecular dynamics cannot study', o: ['Protein folding', 'Diffusion in liquids', 'Covalent bond breaking', 'Conformational change'], a: 2, w: 'MD with a force field is not an electronic-structure method, so bond making and breaking need QM forces.'},
    {q: 'Semi-empirical methods are', o: ['Faster than MM', 'Slower than MM but much faster than ab initio', 'More accurate than CCSD(T)', 'Free of approximations'], a: 1, w: 'They simplify HF by omitting integrals and add parameters: slower than MM (also parameterised) but much faster than ab initio.'},
    {q: 'DFT replaces the many-electron wavefunction by', o: ['The force field', 'The electron density', 'The Hessian matrix', 'The partition function'], a: 1, w: 'Hohenberg-Kohn idea: the ground-state density determines the electronic structure; functionals give the energy.'},
    {q: 'In QM/MM, the QM region usually contains', o: ['The solvent', 'The whole protein', 'The atoms where bonds break or electrons transfer', 'Nothing; it is optional'], a: 2, w: 'The reactive centre needs electrons; the environment is cheap MM.'},
    {q: 'AM1, PM3 and PM6 are examples of', o: ['Ab initio methods', 'Semi-empirical methods', 'Force fields', 'Basis sets'], a: 1, w: 'They are parameterised (semi-empirical) quantum methods.'},
    {q: 'GROMACS and AMBER are mainly used for', o: ['Quantum chemistry', 'Molecular dynamics', 'Visualisation', 'Plotting'], a: 1, w: 'Both are MD packages; Gaussian and ORCA are quantum chemistry programs.'},
    {q: 'An HF job (scaling N⁴) takes 2 min. Roughly how long if the system is doubled?', o: ['4 min', '8 min', '32 min', '256 min'], a: 2, w: '2⁴ = 16, so 16 × 2 = 32 minutes.'},
    {q: 'The 1998 Nobel prize in chemistry honoured', o: ['Karplus, Levitt and Warshel', 'Kohn and Pople', 'Baker, Hassabis and Jumper', 'Schrödinger and Dirac'], a: 1, w: 'Kohn for DFT and Pople for computational methods in quantum chemistry.'},
    {q: 'Spot the false merit of computational chemistry', o: ['It is safe for toxic or explosive systems', 'It can study unstable transition states', 'Its results never need experimental validation', 'It gives fundamental information about isolated molecules'], a: 2, w: 'All results depend on approximations and should be validated against experiment.'},
    {q: 'Which method would you choose for the band gap of a new oxide semiconductor?', o: ['MM', 'Classical MD', 'DFT', 'Ball-and-stick model'], a: 2, w: 'Band gaps need electrons; DFT handles solids at moderate cost.'},
    {q: 'Avogadro, VMD and GaussView are', o: ['Compilers', 'Visualisation software', 'Numerical libraries', 'Operating systems'], a: 1, w: 'They build and display molecules, orbitals and trajectories.'}
  ],
  exam: [
    {q: 'List out the merits of computational chemistry in comparison to conventional chemistry. (5 marks) [Asked in FAT G1, Nov 2025, Q5a]', m: 5, ans: String.raw`<p><b>Definition</b> (1 mark): computational chemistry uses mathematical models and computer simulations, based on quantum and classical physics, to study structures, properties and reactions of chemical systems.</p>
<p><b>Merits</b> (any 6 with a line each, 3 marks):</p><ol>
<li>Easy: calculations are simple to perform; many experiments are difficult.</li>
<li>Safe: no explosions or toxic exposure; dangerous or radioactive species can be studied.</li>
<li>Cheaper: computing cost falls while chemicals and instruments cost more; less waste.</li>
<li>Fast: thousands of candidates can be screened before synthesis (drugs, materials).</li>
<li>Any system: unstable intermediates, transition states, hypothetical molecules, extreme conditions.</li>
<li>Direct atomic information: geometry, charges, orbitals, without uncertain interpretation of spectra.</li>
<li>Isolated molecules: intrinsic properties without solvent, which can be added if needed.</li>
<li>Predictive: properties (IR, UV, NMR, ΔH, ΔG, Ea) predicted before experiment.</li></ol>
<p><b>Limitation</b> (1 mark): accuracy depends on method and basis; cost rises steeply; results must be validated by experiment.</p>`},
    {q: 'Discuss the various methods employed in computational chemistry with a classification chart. (10 marks)', m: 10, ans: String.raw`<p><b>Chart</b> (2): Computational methods → Quantum mechanical (ab initio: HF, MP2, CI, CC, MCSCF, CASSCF; DFT: B3LYP, TD-DFT; semi-empirical: AM1, PM3, PM6) and Classical (molecular mechanics, molecular dynamics); QM/MM combines both.</p>
<p><b>MM</b> (1.5): atoms as balls, bonds as springs; energy from deviations of bond lengths, angles, torsions plus non-bonded terms; parameterised force field; fast, large systems; no electrons.</p>
<p><b>MD</b> (1.5): Newton's equations integrated over time; motion, folding, diffusion; not an electronic-structure method, so no bond breaking unless forces come from QM.</p>
<p><b>Ab initio</b> (1.5): solve the Schrödinger equation from first principles, input only constants, atomic numbers and positions; gives energy and wavefunction, hence electron distribution, polarity, reactive sites; accurate but expensive.</p>
<p><b>Semi-empirical</b> (1): HF with integrals approximated or omitted and experimental parameters added; faster than ab initio, slower than MM.</p>
<p><b>DFT</b> (1.5): energy from electron density via functionals; better than HF, close to post-HF, at lower cost; geometries, band gaps, catalysis.</p>
<p><b>QM/MM</b> (1): QM for the reactive region, MM for environment; enzymes, solution chemistry.</p>`},
    {q: 'Compare molecular mechanics and ab initio methods under the headings: basis, input, output, cost, system size and limitations. (5 marks)', m: 5, ans: String.raw`<div class="tw"><table><tr><th class="l">Heading</th><th class="l">Molecular mechanics</th><th class="l">Ab initio</th></tr>
<tr><td class="l">Basis</td><td class="l">classical mechanics, ball-and-spring force field</td><td class="l">quantum mechanics, Schrödinger equation</td></tr>
<tr><td class="l">Input</td><td class="l">atom types, connectivity, fitted parameters</td><td class="l">physical constants, atomic numbers, positions</td></tr>
<tr><td class="l">Output</td><td class="l">steric energy, geometry</td><td class="l">energy and wavefunction: charges, orbitals, spectra</td></tr>
<tr><td class="l">Cost</td><td class="l">very low</td><td class="l">high (N⁴ for HF, up to N⁷)</td></tr>
<tr><td class="l">Size</td><td class="l">thousands to millions of atoms</td><td class="l">tens of atoms (higher levels)</td></tr>
<tr><td class="l">Limitation</td><td class="l">no electrons: no bond breaking, orbitals, UV spectra</td><td class="l">slow; needs large computers for accuracy</td></tr></table></div><p><i>1 mark per two rows, 2 marks for correct table form and examples.</i></p>`},
    {q: 'What is QM/MM? Explain why it is used for enzyme reactions and name two ways the regions can be coupled. (5 marks)', m: 5, ans: String.raw`<p>QM/MM is a hybrid method that divides a large system into a small quantum-mechanical region (the atoms that react: bonds breaking or forming, electron transfer) treated with DFT or ab initio, and the remaining environment (protein, solvent) treated with an MM force field (2).</p>
<p>Enzymes have tens of thousands of atoms, too many for full QM, but the reaction itself needs electrons, which MM lacks. QM/MM gives a realistic reactive centre at affordable cost (2).</p>
<p>Coupling: mechanical embedding (MM charges do not polarise the QM region) and electrostatic embedding (MM point charges enter the QM Hamiltonian); more advanced polarisable schemes exist (1).</p>`},
    {q: 'A DFT calculation (scaling N⁴) on a molecule with 120 basis functions takes 30 minutes. Estimate the time for a related molecule with 300 basis functions, and for an MP2 (N⁵) run on the larger molecule if MP2 also takes 30 minutes at 120 functions. Comment. (5 marks)', m: 5, ans: String.raw`<p>Ratio $300/120 = 2.5$.</p>
<p>DFT: $2.5^4 = 39.06$; $t = 39.06 \times 30 = 1172$ min ≈ 19.5 h (2).</p>
<p>MP2: $2.5^5 = 97.66$; $t = 97.66 \times 30 = 2930$ min ≈ 48.8 h ≈ 2 days (2).</p>
<p>Comment: a modest 2.5× growth in size costs 40× to 100× more time; the higher the method, the faster cost rises, so the method is chosen to suit size and accuracy needed (1).</p>`},
    {q: 'What resources (knowledge, hardware and software) are required for computational chemistry? Give two examples in each software category. (5 marks)', m: 5, ans: String.raw`<p><b>Knowledge</b> (1): mathematics, quantum mechanics, basic chemistry; programming (Python, Fortran, C/C++) preferred.</p>
<p><b>Hardware</b> (1): desktop/laptop for small molecules, workstation for moderate systems, high-performance computing (HPC) cluster for large systems.</p>
<p><b>Software</b> (3): quantum chemistry (Gaussian, ORCA, GAMESS, Psi4); molecular dynamics (GROMACS, LAMMPS, AMBER, NAMD); visualisation (GaussView, Avogadro, VMD, Jmol); plotting (Gnuplot, Python, MATLAB); libraries (BLAS, LAPACK, MPI, OpenMP); compilers (gfortran, GCC); operating systems (Ubuntu, CentOS).</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function run() {
      var k = parseInt(g('m').value, 10), n1 = parseFloat(g('n1').value), n2 = parseFloat(g('n2').value), t1 = parseFloat(g('t1').value), out = g('out');
      if (!(n1 > 0) || !(n2 > 0) || !(t1 >= 0)) { out.textContent = 'Enter positive sizes and a time.'; return; }
      var r = Math.pow(n2 / n1, k), t2 = r * t1, s;
      if (t2 < 120) s = t2.toFixed(1) + ' min'; else if (t2 < 2880) s = (t2 / 60).toFixed(1) + ' h'; else if (t2 < 525600) s = (t2 / 1440).toFixed(1) + ' days'; else s = (t2 / 525600).toFixed(1) + ' years';
      out.innerHTML = 'Size ratio = ' + (n2 / n1).toFixed(3) + ', cost factor = (' + (n2 / n1).toFixed(3) + ')<sup>' + k + '</sup> = ' + (r < 1e5 ? r.toFixed(1) : r.toExponential(2)) + '<br><b>Estimated time ≈ ' + s + '</b>';
    }
    g('go').addEventListener('click', run);
    g('m').addEventListener('change', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm5-2',
  mod: 5,
  title: 'Quantum mechanical calculations: Schrödinger equation, methods and basis sets',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">Every quantum chemical calculation is an attempt to solve one equation, $\hat H\Psi = E\Psi$. This lesson explains the time-dependent and time-independent forms, why only a few systems can be solved exactly, the approximations (Born-Oppenheimer, variational principle, Hartree-Fock, DFT, correlated methods) and the basis sets that turn the problem into numbers a computer can handle. "B3LYP/6-31G*" will mean something to you by the end.</p>

<h2>1. The Schrödinger equation: two forms</h2>
<div class="cards">
<div class="card2 blue"><b>Time-dependent (TDSE)</b>$$i\hbar\frac{\partial \Psi(\mathbf r,t)}{\partial t} = \hat H\Psi(\mathbf r,t)$$Describes how a quantum system evolves in time. Used for time-dependent phenomena: interaction of atoms and molecules with electromagnetic radiation, quantum transitions and dynamics.</div>
<div class="card2 green"><b>Time-independent (TISE)</b>$$\hat H\psi(\mathbf r) = E\psi(\mathbf r)$$Gives the allowed (quantised) energies $E$ (eigenvalues) and stationary-state wavefunctions $\psi$ (eigenfunctions). Used for particle in a box, harmonic oscillator, H atom, and almost all of computational chemistry.</div>
</div>
<div class="box formula"><p class="t">Hamiltonian for one particle of mass m</p>
$$\hat H = \underbrace{-\frac{\hbar^2}{2m}\nabla^2}_{\text{kinetic energy}} + \underbrace{V(\mathbf r)}_{\text{potential energy}}, \qquad \nabla^2 = \frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}, \quad \hbar = \frac{h}{2\pi}$$
<p><b>TDSE → TISE</b> is possible when the potential (hence $\hat H$) does not depend on time. Then $\Psi(\mathbf r, t) = \psi(\mathbf r)\,e^{-iEt/\hbar}$; substituting, the time part cancels and leaves $\hat H\psi = E\psi$.</p></div>

<div class="steps">
<div class="st"><b>Step 1.</b> Assume $V = V(\mathbf r)$ only. Try a product $\Psi(\mathbf r,t) = \psi(\mathbf r)f(t)$.</div>
<div class="st"><b>Step 2.</b> Substitute into the TDSE: $i\hbar\,\psi\,\dfrac{df}{dt} = f\,\hat H\psi$. Divide by $\psi f$: $\dfrac{i\hbar}{f}\dfrac{df}{dt} = \dfrac{\hat H\psi}{\psi}$.</div>
<div class="st"><b>Step 3.</b> The left side depends only on $t$, the right only on $\mathbf r$, so both equal a constant, called $E$.</div>
<div class="st"><b>Step 4.</b> Right side: $\hat H\psi = E\psi$ (the TISE). Left side: $f(t) = e^{-iEt/\hbar}$, a pure phase, so $|\Psi|^2 = |\psi|^2$ does not change with time: a <b>stationary state</b>.</div>
</div>

<h2>2. The molecular problem and why it needs approximations</h2>
<p>For a molecule the Hamiltonian contains five terms:</p>
$$\hat H = \hat T_{nuc} + \hat T_{el} + \hat V_{el\text{-}nuc} + \hat V_{el\text{-}el} + \hat V_{nuc\text{-}nuc}$$
<p>The electron-electron repulsion couples every electron to every other one, so the equation can be solved <b>exactly only for simple systems</b>: particle in a box, harmonic oscillator, rigid rotor and the hydrogen atom (one electron). For many-electron atoms and molecules we use approximations and solve numerically; accuracy can still be excellent, but <span class="hl-y">cost rises with accuracy and with system size</span>.</p>
<div class="box def"><p class="t">Three key approximations</p>
<ul>
<li><b>Born-Oppenheimer:</b> nuclei are thousands of times heavier than electrons, so fix the nuclei and solve for the electrons. The electronic energy at each nuclear arrangement gives the <b>potential energy surface</b> (lesson m5-6). This is exactly the slide's first step: "the two nuclei are held at a certain fixed distance".</li>
<li><b>Variational principle:</b> for any trial wavefunction, $E_{trial} = \dfrac{\langle\Psi|\hat H|\Psi\rangle}{\langle\Psi|\Psi\rangle} \ge E_{exact}$. The lower the energy, the better the wavefunction; this is equation (2) on your MO slides.</li>
<li><b>Orbital (LCAO) approximation:</b> each electron moves in a molecular orbital built from atomic-like functions, the <b>basis set</b> (section 5 and lesson m5-3).</li>
</ul></div>

<h2>3. What is a "quantum chemical calculation"?</h2>
<p>Your slides define quantum chemical calculations as computational procedures that determine chemical properties (energy, frequency, ...) of atoms, molecules and ions using the principles of quantum mechanics. They come in these types:</p>
<svg class="fig" viewBox="0 0 640 210" role="img" aria-label="Ten types of quantum chemical calculation arranged around a central box">
<rect x="250" y="85" width="140" height="40" rx="10" class="s-acc f-acc" stroke-width="2"/><text x="320" y="103" text-anchor="middle" font-size="12" class="t-acc">Quantum chemical</text><text x="320" y="118" text-anchor="middle" font-size="12" class="t-acc">calculations</text>
<g font-size="12" text-anchor="middle">
<rect x="20" y="15" width="130" height="30" rx="6" class="s-blue f-blue"/><text x="85" y="35" class="t-blue">Energy</text>
<rect x="20" y="60" width="130" height="30" rx="6" class="s-blue f-blue"/><text x="85" y="80" class="t-blue">Geometry optimisation</text>
<rect x="20" y="105" width="130" height="30" rx="6" class="s-blue f-blue"/><text x="85" y="125" class="t-blue">Frequency</text>
<rect x="20" y="150" width="130" height="30" rx="6" class="s-blue f-blue"/><text x="85" y="170" class="t-blue">Molecular properties</text>
<rect x="245" y="160" width="150" height="30" rx="6" class="s-purple f-purple"/><text x="320" y="180" class="t-purple">Excited states</text>
<rect x="490" y="15" width="130" height="30" rx="6" class="s-green f-green"/><text x="555" y="35" class="t-green">Reaction path</text>
<rect x="490" y="60" width="130" height="30" rx="6" class="s-green f-green"/><text x="555" y="80" class="t-green">Solvent effects</text>
<rect x="490" y="105" width="130" height="30" rx="6" class="s-green f-green"/><text x="555" y="125" class="t-green">MO analysis</text>
<rect x="490" y="150" width="130" height="30" rx="6" class="s-green f-green"/><text x="555" y="170" class="t-green">Spectroscopic props</text>
</g>
<g class="s-gray" stroke-width="1.2"><line x1="150" y1="30" x2="250" y2="95"/><line x1="150" y1="75" x2="250" y2="100"/><line x1="150" y1="120" x2="250" y2="110"/><line x1="150" y1="165" x2="250" y2="118"/><line x1="320" y1="125" x2="320" y2="160"/><line x1="490" y1="30" x2="390" y2="95"/><line x1="490" y1="75" x2="390" y2="100"/><line x1="490" y1="120" x2="390" y2="110"/><line x1="490" y1="165" x2="390" y2="118"/></g>
</svg>

<h2>4. The methods (your slide table, explained)</h2>
<p>Every calculation is specified as <b>method/basis set</b>, e.g. <span class="tag purple">B3LYP/6-31G*</span> (the methane HOMO/LUMO on your slides) or <span class="tag blue">HF/6-31G*</span> (the S<sub>N</sub>2 curve in lesson m5-8).</p>
<div class="tw"><table>
<tr><th class="l">Method</th><th class="l">Idea</th><th class="l">Applications (slides)</th></tr>
<tr><td class="l b">Hartree-Fock (HF)</td><td class="l">fundamental ab initio method; each electron feels the <b>average</b> field of the others (mean field); solved iteratively (SCF); misses electron correlation</td><td class="l">MO and total energy, dipole moments, starting point for post-HF</td></tr>
<tr><td class="l p">Density functional theory (DFT)</td><td class="l">energy from electron density through an exchange-correlation functional (B3LYP, PBE); includes correlation approximately</td><td class="l">geometry, structure, surface chemistry and catalysis, band structure of materials</td></tr>
<tr><td class="l">Configuration interaction (CI)</td><td class="l">post-HF: mixes the HF configuration with excited configurations to include correlation</td><td class="l">excited states, electronic spectroscopy, accurate energies</td></tr>
<tr><td class="l">Perturbation theory (MP2, MP3)</td><td class="l">post-HF: adds correlation as a small correction (Møller-Plesset)</td><td class="l">reaction energies, weak intermolecular interactions</td></tr>
<tr><td class="l">Coupled cluster (CCSD, CCSD(T))</td><td class="l">post-HF; exponential treatment of excitations; CCSD(T) is the "gold standard"</td><td class="l">high-precision energies, barriers, benchmarks, spectroscopic properties</td></tr>
<tr><td class="l">MCSCF</td><td class="l">several electronic configurations optimised together when one is not enough</td><td class="l">bond breaking, excited states, photochemistry</td></tr>
<tr><td class="l">CASSCF</td><td class="l">special case of MCSCF: all configurations within a chosen "complete active space" of orbitals and electrons</td><td class="l">photochemistry, dissociation, reaction mechanisms</td></tr>
</table></div>
<div class="box formula"><p class="t">Electron correlation and energy units</p>
$$E_{corr} = E_{exact} - E_{HF} \ (\lt 0) \qquad 1\ E_h\ (\text{hartree}) = 27.211\ \text{eV} = 2625.5\ \text{kJ mol}^{-1} = 627.5\ \text{kcal mol}^{-1}$$
<p>HF energies are always above the exact energy (variational principle); post-HF methods recover part of $E_{corr}$.</p></div>

<svg class="fig" viewBox="0 0 600 200" role="img" aria-label="Self-consistent field cycle: guess orbitals, build Fock operator, solve for new orbitals, check convergence, loop back if not converged">
<rect x="10" y="80" width="110" height="40" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="65" y="98" text-anchor="middle" font-size="12" class="t-blue">Guess</text><text x="65" y="113" text-anchor="middle" font-size="12" class="t-blue">orbitals</text>
<rect x="160" y="80" width="120" height="40" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="220" y="98" text-anchor="middle" font-size="12" class="t-purple">Average field</text><text x="220" y="113" text-anchor="middle" font-size="12" class="t-purple">of all electrons</text>
<rect x="320" y="80" width="120" height="40" rx="8" class="s-teal f-teal" stroke-width="2"/><text x="380" y="98" text-anchor="middle" font-size="12" class="t-teal">Solve for new</text><text x="380" y="113" text-anchor="middle" font-size="12" class="t-teal">orbitals, energy</text>
<polygon points="530,70 590,100 530,130 470,100" class="s-amber f-amber" stroke-width="2"/><text x="530" y="98" text-anchor="middle" font-size="11" class="t-amber">energy</text><text x="530" y="111" text-anchor="middle" font-size="11" class="t-amber">same?</text>
<g class="s-gray" stroke-width="1.5"><line x1="120" y1="100" x2="158" y2="100"/><line x1="280" y1="100" x2="318" y2="100"/><line x1="440" y1="100" x2="468" y2="100"/></g>
<path d="M530 130 L530 170 L220 170 L220 122" fill="none" class="s-red" stroke-width="1.5" stroke-dasharray="5 3"/>
<text x="375" y="188" text-anchor="middle" font-size="12" class="t-red">no: use the new orbitals and repeat</text>
<line x1="530" y1="70" x2="530" y2="35" class="s-green" stroke-width="1.5"/><text x="530" y="28" text-anchor="middle" font-size="12" class="t-green">yes: self-consistent (converged)</text>
</svg>

<h2>5. Basis sets</h2>
<div class="box def"><p class="t">Basis set (slide definition)</p><p>A basis set is a set of mathematical functions used to represent the atomic orbitals of electrons in a molecule. Basis sets differ in size, flexibility and accuracy. Each MO is written as a combination of these functions, $\psi_i = \sum_\mu c_{\mu i}\phi_\mu$, and the calculation finds the coefficients $c$.</p></div>
<p>Real atomic orbitals are Slater-type (STO, $e^{-\zeta r}$), but integrals over them are slow; programs use Gaussian-type functions (GTO, $e^{-\alpha r^2}$) and add several Gaussians together to imitate one STO.</p>
<svg class="fig" viewBox="0 0 560 200" role="img" aria-label="A Slater-type orbital has a cusp at the nucleus and slow decay; a single Gaussian is flat at the nucleus and decays too fast; a sum of three Gaussians (STO-3G) imitates the Slater function">
<line x1="40" y1="170" x2="540" y2="170" stroke="currentColor" stroke-width="1.5"/><line x1="40" y1="170" x2="40" y2="20" stroke="currentColor" stroke-width="1.5"/>
<text x="530" y="188" text-anchor="end" font-size="12">r from nucleus →</text>
<path d="M40 30 C80 80 120 115 180 138 C260 158 360 167 530 169" fill="none" class="s-blue" stroke-width="3"/>
<path d="M40 60 C90 62 130 110 170 150 C200 166 260 169 530 170" fill="none" class="s-red" stroke-width="2.5" stroke-dasharray="6 4"/>
<path d="M40 36 C78 80 118 116 180 140 C260 159 360 167 530 169" fill="none" class="s-green" stroke-width="2" stroke-dasharray="2 3"/>
<text x="300" y="60" font-size="12" class="t-blue">Slater (STO): cusp, slow tail</text>
<text x="300" y="80" font-size="12" class="t-red">one Gaussian: no cusp, dies too fast</text>
<text x="300" y="100" font-size="12" class="t-green">3 Gaussians added (STO-3G): close fit</text>
</svg>

<div class="tw"><table>
<tr><th class="l">Basis set type</th><th class="l">What it adds</th><th class="l">Examples</th><th class="l">Use (slides)</th></tr>
<tr><td class="l g">Minimal</td><td class="l">one function per occupied atomic orbital</td><td class="l">STO-3G, STO-6G</td><td class="l">fast, low accuracy; small molecules H₂, H₂O, NH₃</td></tr>
<tr><td class="l b">Split-valence</td><td class="l">two or more functions for each valence orbital (more flexible size)</td><td class="l">3-21G, 4-31G, 6-31G, 6-311G</td><td class="l">widely used; organic molecules</td></tr>
<tr><td class="l p">Polarisation</td><td class="l">higher-l functions (d on C, N, O; p on H) so orbitals can distort in bonds</td><td class="l">6-31G*, 6-31G**, 6-311G(d,p)</td><td class="l">bonding, geometries, bond bending, lone pairs</td></tr>
<tr><td class="l y">Diffuse</td><td class="l">very spread-out functions for electrons far from the nucleus</td><td class="l">6-31+G, 6-31++G, 6-311++G</td><td class="l">anions (OH⁻, F⁻, CN⁻, NO₃⁻), excited states, weak interactions</td></tr>
<tr><td class="l r">Correlation-consistent</td><td class="l">built to converge systematically for correlated methods</td><td class="l">cc-pVDZ, cc-pVTZ, cc-pVQZ</td><td class="l">high-accuracy ab initio (MP2, CCSD(T))</td></tr>
<tr><td class="l">Effective core potential (ECP)</td><td class="l">replaces core electrons by an effective potential</td><td class="l">LANL2DZ, Stuttgart-Dresden, def2 family</td><td class="l">transition metals and heavy atoms (Fe, Co, Ni)</td></tr>
</table></div>

<div class="box formula"><p class="t">Decoding Pople notation</p>
<ul>
<li><b>STO-3G</b>: each Slater orbital approximated by <b>3</b> Gaussians.</li>
<li><b>6-31G</b>: core orbitals = 1 function made of <b>6</b> Gaussians; each valence orbital split into an inner part (<b>3</b> Gaussians) and an outer part (<b>1</b> Gaussian).</li>
<li><b>6-311G</b>: triple split valence (3 + 1 + 1).</li>
<li><b>*</b> or (d): d functions on heavy atoms; <b>**</b> or (d,p): also p functions on H.</li>
<li><b>+</b>: diffuse s,p on heavy atoms; <b>++</b>: also diffuse s on H.</li>
</ul>
<p>Counts (6 Cartesian d): H = 1 (STO-3G), 2 (6-31G), 5 (6-31G**); C, N, O = 5 (STO-3G), 9 (6-31G), 15 (6-31G*), 19 (6-31+G*).</p></div>

<div class="tool"><p class="tt">Basis-function counter <span>molecules with H, first-row (Li-Ne) and second-row (Na-Ar) atoms</span></p>
<div class="row">H atoms <input data-x="h" type="number" min="0" value="2" style="width:60px"> Li-Ne atoms <input data-x="a" type="number" min="0" value="1" style="width:60px"> Na-Ar atoms <input data-x="b" type="number" min="0" value="0" style="width:60px"></div>
<div class="row"><button class="btn p" data-x="go">Count for every basis</button></div>
<div class="out" data-x="out"></div>
<p><small>Default is H₂O. HF cost grows roughly as N⁴, shown relative to STO-3G.</small></p>
</div>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (an exactly solvable system: H atom)</p>
<p class="q">The TISE for the hydrogen atom gives $E_n = -13.6/n^2$ eV. Find the energy and wavelength of the photon emitted for $n = 2 \to 1$ and $n = 3 \to 2$.</p>
<p class="sol">Solution</p>
<ol><li>$\Delta E(2\to1) = 13.6(1 - \tfrac14) = 10.2$ eV; $\lambda = 1240/10.2 = 121.6$ nm (Lyman-α, UV).</li>
<li>$\Delta E(3\to2) = 13.6(\tfrac14 - \tfrac19) = 1.889$ eV; $\lambda = 1240/1.889 = 656$ nm (red Balmer line).</li></ol>
<p class="ans">Answer: 10.2 eV (122 nm) and 1.89 eV (656 nm): quantised energies come straight from the TISE.</p></div>

<div class="wex"><p class="lab">Worked example 2 (particle in a box)</p>
<p class="q">A π electron in a conjugated dye is modelled as a particle in a 1-D box of length 1.0 nm, $E_n = n^2h^2/(8m_eL^2)$. Find $E_1$ and the wavelength for the $n = 1 \to 2$ absorption.</p>
<p class="sol">Solution</p>
<ol><li>$E_1 = \dfrac{(6.626\times10^{-34})^2}{8\times9.109\times10^{-31}\times(1.0\times10^{-9})^2} = 6.02\times10^{-20}$ J $= 0.376$ eV.</li>
<li>$\Delta E = E_2 - E_1 = (4-1)E_1 = 1.81\times10^{-19}$ J $= 1.13$ eV.</li>
<li>$\lambda = hc/\Delta E = 1240/1.13 \approx 1100$ nm.</li></ol>
<p class="ans">Answer: $E_1$ = 0.376 eV; absorption near 1100 nm (near-IR). A longer box (more conjugation) shifts it further to the red, as in Module 4.</p></div>

<div class="wex"><p class="lab">Worked example 3 (counting basis functions)</p>
<p class="q">How many basis functions does H₂O have in STO-3G, 6-31G, 6-31G* and 6-31G**? Roughly how much more expensive (HF, $N^4$) is 6-31G* than STO-3G?</p>
<p class="sol">Solution</p>
<ol><li>STO-3G: O has 1s, 2s, 2p<sub>x,y,z</sub> = 5; each H has 1s = 1. Total $5 + 2 = 7$.</li>
<li>6-31G: O = 1 (core) + 2×4 (split valence s,p) = 9; H = 2 each. Total $9 + 4 = 13$.</li>
<li>6-31G*: add 6 d functions on O: $15 + 4 = 19$. 6-31G**: add 3 p on each H: $15 + 2\times5 = 25$.</li>
<li>Cost ratio $(19/7)^4 = 54$.</li></ol>
<p class="ans">Answer: 7, 13, 19, 25 functions; 6-31G* costs about 54 times more than STO-3G for HF.</p></div>

<div class="wex"><p class="lab">Worked example 4 (correlation energy and units)</p>
<p class="q">With the same basis, a molecule gives $E_{HF} = -76.0100\ E_h$ and $E_{CCSD(T)} = -76.2400\ E_h$. Estimate the correlation energy in $E_h$, eV and kJ mol⁻¹. Which energy is closer to the exact value and why?</p>
<p class="sol">Solution</p>
<ol><li>$E_{corr} \approx -76.2400 - (-76.0100) = -0.2300\ E_h$.</li>
<li>In eV: $-0.2300 \times 27.211 = -6.26$ eV. In kJ mol⁻¹: $-0.2300\times2625.5 = -604$ kJ mol⁻¹.</li>
<li>By the variational principle the lower energy (CCSD(T)) is closer to the exact value; HF misses the correlated motion of electrons.</li></ol>
<p class="ans">Answer: about −0.230 $E_h$ = −6.26 eV = −604 kJ mol⁻¹. Small in % of the total, but as large as several chemical bonds, so it matters.</p></div>

<div class="box danger"><p class="t">Slide check</p><p>One slide lists DFT examples as "(e.g. TD, TD-DFT)". TD-DFT (time-dependent DFT) is the DFT extension for excited states and UV-Vis spectra; ordinary ground-state examples are functionals such as B3LYP and PBE. Another heading calls the CASSCF method "complete active space self consistence field": the correct name is self-<b>consistent</b> field.</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Writing the TISE with $i\hbar\,\partial/\partial t$: that is the time-dependent form.</li>
<li>Saying HF includes electron correlation. It does not; MP2, CI, CC and (approximately) DFT do.</li>
<li>Thinking a bigger basis is always "the method". Method (HF, B3LYP) and basis set (6-31G*) are two separate choices.</li>
<li>Using a diffuse basis is optional for neutral molecules but essential for anions; forgetting it gives poor anion energies.</li>
<li>Reading 6-31G as "6 + 31 Gaussians": it means 6 for core, 3 + 1 for valence.</li>
</ul></div>

<details class="ans"><summary>Try yourself: decode "6-311++G(d,p)" in one line</summary><p>Triple-split valence (3+1+1 Gaussians), core of 6 Gaussians, diffuse functions on heavy atoms and on H (++), d polarisation on heavy atoms and p on H.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">TISE</div><div class="bk">$\hat H\psi = E\psi$: energies (eigenvalues) and stationary wavefunctions.</div></div>
<div class="flip"><div class="fr">When can TDSE reduce to TISE?</div><div class="bk">When the potential (Hamiltonian) is independent of time.</div></div>
<div class="flip"><div class="fr">Exactly solvable systems</div><div class="bk">Particle in a box, harmonic oscillator, rigid rotor, hydrogen atom.</div></div>
<div class="flip"><div class="fr">Born-Oppenheimer</div><div class="bk">Fix the heavy nuclei, solve for the electrons; gives the PES.</div></div>
<div class="flip"><div class="fr">Variational principle</div><div class="bk">Any trial energy is at or above the exact ground-state energy.</div></div>
<div class="flip"><div class="fr">Correlation energy</div><div class="bk">$E_{exact} - E_{HF}$; recovered by MP2, CI, CC.</div></div>
<div class="flip"><div class="fr">Basis set</div><div class="bk">Set of functions representing atomic orbitals in a molecule.</div></div>
<div class="flip"><div class="fr">* in 6-31G*</div><div class="bk">d polarisation functions on heavy atoms.</div></div>
<div class="flip"><div class="fr">+ in 6-31+G</div><div class="bk">Diffuse functions: anions, excited states, weak interactions.</div></div>
<div class="flip"><div class="fr">LANL2DZ</div><div class="bk">ECP basis: core electrons replaced by a potential; heavy atoms, transition metals.</div></div>
</div>
`,
  quiz: [
    {q: 'The time-independent Schrödinger equation is', o: [String.raw`$i\hbar\,\partial\Psi/\partial t = \hat H\Psi$`, String.raw`$\hat H\psi = E\psi$`, '$F = ma$', String.raw`$E = h\nu$`], a: 1, w: 'TISE: Hamiltonian acting on the wavefunction gives energy times the wavefunction.'},
    {q: 'The TDSE can be reduced to the TISE when', o: ['The system has one electron', 'The potential energy does not depend on time', 'The molecule is linear', 'The basis set is minimal'], a: 1, w: 'With a time-independent potential the variables separate; the time part is a pure phase.'},
    {q: 'Which system can NOT be solved exactly?', o: ['Particle in a box', 'Hydrogen atom', 'Harmonic oscillator', 'Helium atom'], a: 3, w: 'Helium has two electrons; electron-electron repulsion prevents an exact analytic solution.'},
    {q: 'The Born-Oppenheimer approximation assumes', o: ['Electrons are fixed', 'Nuclei are fixed while electrons are solved for', 'All electrons are independent', 'The basis set is complete'], a: 1, w: 'Nuclei are much heavier and slower; fixing them gives the electronic energy at each geometry.'},
    {q: 'Hartree-Fock theory treats electron-electron repulsion as', o: ['Exactly', 'An average field (mean field)', 'Zero', 'A force-field spring'], a: 1, w: 'Each electron feels the average field of the others; instantaneous correlation is missing.'},
    {q: 'Correlation energy is defined as', o: [String.raw`$E_{HF} - E_{exact}$`, String.raw`$E_{exact} - E_{HF}$`, String.raw`$E_{DFT} - E_{HF}$`, 'The zero-point energy'], a: 1, w: 'It is negative because the exact energy is below the HF energy.'},
    {q: 'The "gold standard" of quantum chemistry is', o: ['STO-3G', 'HF', 'CCSD(T)', 'AM1'], a: 2, w: 'Coupled cluster with singles, doubles and perturbative triples gives benchmark accuracy for small molecules.'},
    {q: 'In 6-31G, the "6" refers to', o: ['Six valence functions', 'Six Gaussians in each core function', 'Six d functions', 'Six atoms'], a: 1, w: '6 Gaussians for the core; valence split into 3 + 1 Gaussians.'},
    {q: 'A diffuse basis set (6-31+G) is most important for', o: ['Cations', 'Anions such as F⁻ and OH⁻', 'Noble gases only', 'Metals in the bulk'], a: 1, w: 'Extra electron density extends far from the nucleus in anions, excited states and weak complexes.'},
    {q: 'How many basis functions does CH₄ have in STO-3G?', o: ['5', '8', '9', '17'], a: 2, w: 'C: 1s, 2s, 2p×3 = 5; 4 H × 1 = 4; total 9.'},
    {q: 'LANL2DZ is an example of', o: ['A polarised basis', 'An effective core potential basis', 'A semi-empirical method', 'A force field'], a: 1, w: 'ECP basis sets replace core electrons of heavy atoms (Fe, Co, Ni) by a potential.'},
    {q: '1 hartree equals about', o: ['96.5 kJ/mol', '2625.5 kJ/mol', '27.2 kJ/mol', '8.314 kJ/mol'], a: 1, w: '1 Eh = 27.211 eV = 2625.5 kJ/mol (and 96.485 kJ/mol = 1 eV).'},
    {q: 'In "B3LYP/6-31G*", B3LYP is', o: ['The basis set', 'The DFT functional (the method)', 'The software', 'The molecule'], a: 1, w: 'Notation is method/basis: B3LYP functional with the 6-31G* basis set.'},
    {q: 'Spot the error: "By the variational principle, a Hartree-Fock energy can lie below the exact energy."', o: ['Correct statement', 'Wrong: the trial (HF) energy is always at or above the exact energy', 'Wrong: HF is exact', 'Wrong: the variational principle applies only to DFT'], a: 1, w: 'Variational methods give upper bounds to the exact ground-state energy.'},
    {q: 'Which method is designed for systems where one electronic configuration is not enough (bond breaking)?', o: ['HF', 'MP2', 'CASSCF', 'STO-3G'], a: 2, w: 'CASSCF (a type of MCSCF) mixes several configurations in an active space.'}
  ],
  exam: [
    {q: 'Write the time-dependent and time-independent Schrödinger equations, define each term, and show how the TISE follows from the TDSE. State the relevance of each to chemistry. (10 marks)', m: 10, ans: String.raw`<p><b>TDSE</b> (2): $i\hbar\,\partial\Psi(\mathbf r,t)/\partial t = \hat H\Psi(\mathbf r,t)$; $\Psi$ wavefunction of position and time, $\hbar = h/2\pi$, $\hat H = -\frac{\hbar^2}{2m}\nabla^2 + V$ (kinetic + potential).</p>
<p><b>TISE</b> (2): $\hat H\psi(\mathbf r) = E\psi(\mathbf r)$; $E$ energy eigenvalue, $\psi$ stationary-state wavefunction.</p>
<p><b>Separation</b> (3): for $V = V(\mathbf r)$, put $\Psi = \psi(\mathbf r)f(t)$; dividing by $\psi f$ gives $\frac{i\hbar}{f}\frac{df}{dt} = \frac{\hat H\psi}{\psi} = E$ (constant). Hence $\hat H\psi = E\psi$ and $f = e^{-iEt/\hbar}$; $|\Psi|^2$ is time-independent.</p>
<p><b>Relevance</b> (3): TDSE describes time evolution: interaction with light, transitions, dynamics. TISE gives quantised energies of particle in a box, harmonic oscillator, rigid rotor and H atom, and is the equation solved (approximately) in computational chemistry for structures and properties.</p>`},
    {q: 'What is a basis set? Classify basis sets with one example and one use each, and decode the notation 6-31G** and 6-31+G*. (10 marks)', m: 10, ans: String.raw`<p><b>Definition</b> (2): a set of mathematical functions (usually Gaussians) representing atomic orbitals; each MO $= \sum c_\mu\phi_\mu$. Larger, more flexible sets give better accuracy at higher cost.</p>
<p><b>Types</b> (6): minimal (STO-3G; small molecules, fast), split-valence (6-31G; organic molecules), polarisation (6-31G*; bonding, geometries, lone pairs), diffuse (6-31+G; anions, excited states, weak interactions), correlation-consistent (cc-pVDZ; high-level ab initio), ECP (LANL2DZ; transition metals, heavy atoms).</p>
<p><b>Decoding</b> (2): 6-31G**: core 6 Gaussians, valence split 3+1, d on heavy atoms and p on H. 6-31+G*: same split valence, diffuse s,p on heavy atoms, d polarisation on heavy atoms.</p>`},
    {q: 'Tabulate the quantum chemical methods HF, DFT, CI, MP2, CC, MCSCF and CASSCF with a one-line description and one application each. (10 marks)', m: 10, ans: String.raw`<div class="tw"><table><tr><th class="l">Method</th><th class="l">Description</th><th class="l">Application</th></tr>
<tr><td class="l">HF</td><td class="l">fundamental ab initio, mean field, SCF</td><td class="l">MOs, total energy, dipole, start for post-HF</td></tr>
<tr><td class="l">DFT</td><td class="l">energy from electron density via functional</td><td class="l">geometry, catalysis, band structure</td></tr>
<tr><td class="l">CI</td><td class="l">post-HF, mixes excited configurations</td><td class="l">excited states, spectroscopy</td></tr>
<tr><td class="l">MP2/MP3</td><td class="l">post-HF perturbation correction for correlation</td><td class="l">reaction energies, weak interactions</td></tr>
<tr><td class="l">CC (CCSD(T))</td><td class="l">post-HF, most reliable high-precision method</td><td class="l">benchmark energies, barriers</td></tr>
<tr><td class="l">MCSCF</td><td class="l">several configurations optimised together</td><td class="l">bond breaking, excited states</td></tr>
<tr><td class="l">CASSCF</td><td class="l">MCSCF with complete active space</td><td class="l">photochemistry, dissociation, mechanisms</td></tr></table></div>
<p><i>About 1.5 marks per correct row; mention that HF lacks correlation and post-HF methods add it.</i></p>`},
    {q: 'Count the basis functions for NH₃ and for benzene (C₆H₆) in STO-3G, 6-31G and 6-31G*. If an HF/STO-3G calculation on benzene takes 10 s, estimate the HF/6-31G* time (N⁴ scaling). (5 marks)', m: 5, ans: String.raw`<p>Per atom: H 1, 2, 2; C/N 5, 9, 15 (STO-3G, 6-31G, 6-31G*).</p>
<p>NH₃: STO-3G $5+3 = 8$; 6-31G $9+6 = 15$; 6-31G* $15+6 = 21$ (2).</p>
<p>C₆H₆: STO-3G $30+6 = 36$; 6-31G $54+12 = 66$; 6-31G* $90+12 = 102$ (2).</p>
<p>Time: $(102/36)^4 = 2.833^4 = 64.4$; $64.4\times10$ s ≈ 644 s ≈ 11 min (1).</p>`},
    {q: 'State the variational principle and explain its role in quantum chemical calculations. Why does Hartree-Fock not give the exact energy? (5 marks)', m: 5, ans: String.raw`<p>Variational principle (2): for any normalisable trial wavefunction, $E_{trial} = \langle\Psi|\hat H|\Psi\rangle/\langle\Psi|\Psi\rangle \ge E_0$. Lowering $E_{trial}$ by varying parameters (e.g. LCAO coefficients) improves the wavefunction; it underlies HF, LCAO and geometry optimisation of orbitals.</p>
<p>Role (1): gives a criterion (lowest energy) and guarantees an upper bound.</p>
<p>HF (2): uses a single determinant in which each electron feels only the average field of the others; instantaneous electron-electron correlation is missing, so $E_{HF} \gt E_{exact}$; the difference is the correlation energy, partly recovered by MP2, CI, CC.</p>`},
    {q: 'The 1→2 transition of an electron in a one-dimensional box of length 0.8 nm is used to model a dye. Calculate the transition energy (eV) and the wavelength. (5 marks)', m: 5, ans: String.raw`<p>$E_n = n^2h^2/(8m_eL^2)$. $E_1 = (6.626\times10^{-34})^2/(8\times9.109\times10^{-31}\times(0.8\times10^{-9})^2) = 9.41\times10^{-20}$ J = 0.588 eV (2).</p>
<p>$\Delta E = 3E_1 = 2.82\times10^{-19}$ J = 1.76 eV (2).</p>
<p>$\lambda = hc/\Delta E = 1240/1.763 = 703$ nm (red edge of visible) (1).</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var B = [['STO-3G', 1, 5, 9], ['3-21G', 2, 9, 13], ['6-31G', 2, 9, 13], ['6-31G*', 2, 15, 19], ['6-31G**', 5, 15, 19], ['6-31+G*', 2, 19, 23], ['cc-pVDZ', 5, 14, 18]];
    function run() {
      var h = parseInt(g('h').value, 10) || 0, a = parseInt(g('a').value, 10) || 0, b = parseInt(g('b').value, 10) || 0, out = g('out');
      if (h < 0 || a < 0 || b < 0 || h + a + b === 0) { out.textContent = 'Enter at least one atom (non-negative counts).'; return; }
      var n0 = h * B[0][1] + a * B[0][2] + b * B[0][3], rows = '';
      for (var i = 0; i < B.length; i++) {
        var n = h * B[i][1] + a * B[i][2] + b * B[i][3];
        rows += '<tr><td>' + B[i][0] + '</td><td>' + n + '</td><td>' + Math.pow(n / n0, 4).toFixed(1) + '×</td></tr>';
      }
      out.innerHTML = '<div class="tw"><table><tr><th>Basis</th><th>Functions N</th><th>HF cost vs STO-3G</th></tr>' + rows + '</table></div>';
    }
    g('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm5-3',
  mod: 5,
  title: 'Atomic orbitals and molecular orbital theory: LCAO, α, β, S and orbital interactions',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Molecular orbital (MO) theory builds the orbitals of a molecule by adding and subtracting atomic orbitals (AOs). This lesson starts from the quantum numbers of AOs, sets out the three conditions for orbitals to combine, and derives, from the time-independent Schrödinger equation, the energies $E = (\alpha\pm\beta)/(1\pm S)$ of a diatomic. That derivation was asked in FAT G1 Nov 2025 (Q5b), and it is the base for every MO diagram in lessons m5-4 and m5-5.</p>

<h2>1. Atomic orbitals</h2>
<div class="box def"><p class="t">Quantum numbers (slides)</p>
<ul>
<li>Principal $n = 1, 2, 3, \ldots$ (shell, size, energy).</li>
<li>Azimuthal $l = 0, 1, 2, \ldots, (n-1)$: s, p, d, f (shape).</li>
<li>Magnetic $m_l = -l, \ldots, 0, \ldots, +l$: $2l+1$ values (orientation).</li>
<li>Spin $m_s = +\tfrac12, -\tfrac12$.</li>
</ul>
<p>$(n, l, m_l)$ defines a <b>spatial orbital</b>; $(n, l, m_l, m_s)$ defines a <b>spin-orbital</b>. A shell has $n^2$ orbitals and holds $2n^2$ electrons. Nodes: radial $= n - l - 1$, angular $= l$, total $= n - 1$.</p></div>
<p>Electrons fill AOs by three rules: <b>Aufbau</b> (lowest $n + l$ first; equal $n + l$, lower $n$ first: 1s 2s 2p 3s 3p 4s 3d 4p ...), <b>Pauli exclusion</b> (no two electrons with the same four quantum numbers, so at most 2 per orbital with opposite spins) and <b>Hund's rule</b> (in degenerate orbitals, occupy singly with parallel spins before pairing).</p>

<svg class="fig" viewBox="0 0 620 170" role="img" aria-label="Shapes of s, p and d orbitals; blue and red lobes show opposite signs (phases) of the wavefunction">
<circle cx="70" cy="80" r="45" class="s-blue f-blue" stroke-width="2"/><text x="70" y="85" text-anchor="middle" font-size="13" class="t-blue">+</text><text x="70" y="150" text-anchor="middle" font-size="12">s (l = 0): sphere</text>
<ellipse cx="230" cy="52" rx="22" ry="36" class="s-blue f-blue" stroke-width="2"/><ellipse cx="230" cy="112" rx="22" ry="36" class="s-red f-red" stroke-width="2"/><text x="230" y="56" text-anchor="middle" font-size="13" class="t-blue">+</text><text x="230" y="116" text-anchor="middle" font-size="13" class="t-red">−</text><text x="230" y="163" text-anchor="middle" font-size="12">p<tspan font-size="9" dy="3">z</tspan><tspan dy="-3"> (l = 1): 1 nodal plane</tspan></text>
<line x1="185" y1="82" x2="275" y2="82" class="s-gray" stroke-dasharray="4 3"/>
<g transform="translate(430 80)"><ellipse cx="-30" cy="-30" rx="16" ry="30" transform="rotate(-45 -30 -30)" class="s-blue f-blue" stroke-width="2"/><ellipse cx="30" cy="30" rx="16" ry="30" transform="rotate(-45 30 30)" class="s-blue f-blue" stroke-width="2"/><ellipse cx="30" cy="-30" rx="16" ry="30" transform="rotate(45 30 -30)" class="s-red f-red" stroke-width="2"/><ellipse cx="-30" cy="30" rx="16" ry="30" transform="rotate(45 -30 30)" class="s-red f-red" stroke-width="2"/></g>
<text x="430" y="163" text-anchor="middle" font-size="12">d<tspan font-size="9" dy="3">xy</tspan><tspan dy="-3"> (l = 2): 2 nodal planes</tspan></text>
<text x="560" y="60" text-anchor="middle" font-size="11" class="t-blue">blue = + phase</text><text x="560" y="80" text-anchor="middle" font-size="11" class="t-red">red = − phase</text>
</svg>

<h2>2. Molecular orbital theory and LCAO</h2>
<div class="box def"><p class="t">MO theory</p><p>Developed by <b>F. Hund and R. S. Mulliken</b> (partly because valence bond theory could not explain, for example, the paramagnetism of O₂). Electrons in a molecule occupy <b>molecular orbitals</b> that spread over the whole molecule. MOs are the solutions of the Schrödinger equation for one electron; electrons are then placed in them by the Aufbau and Pauli principles and Hund's rule. MO theory predicts electron distribution, bond order, magnetism and molecular properties.</p></div>
<div class="box formula"><p class="t">LCAO: linear combination of atomic orbitals</p>
$$\Psi = c_1\varphi_1 + c_2\varphi_2$$
<p>$\varphi_1, \varphi_2$ = AOs of the two atoms; $c_1, c_2$ = coefficients giving each AO's contribution. <b>Constructive</b> interference (in phase, +) gives a <span class="hl-b">bonding MO</span>; <b>destructive</b> interference (out of phase, −) gives an <span class="hl-r">antibonding MO</span>.</p></div>

<h3>Three conditions for AOs to combine (slides)</h3>
<div class="cards">
<div class="card2 blue"><b>1. Comparable energy</b>2p combines with 2p; 1s of one atom does not combine usefully with 2p of the other if their energies are far apart.</div>
<div class="card2 green"><b>2. Same symmetry about the molecular axis</b>Take z as the bond axis: 2p<sub>z</sub> combines with 2p<sub>z</sub>, not with 2p<sub>x</sub> or 2p<sub>y</sub>, even though all three have the same energy.</div>
<div class="card2 purple"><b>3. Effective overlap</b>Proper orientation and closeness; greater overlap gives stronger interaction and a more stabilised bonding MO.</div>
</div>

<svg class="fig" viewBox="0 0 640 230" role="img" aria-label="Orbital overlaps: s plus s gives sigma, p_z plus p_z end-on gives sigma, p_x plus p_x side-on gives pi, s with p_x gives zero net overlap">
<g font-size="12" text-anchor="middle">
<circle cx="40" cy="60" r="20" class="s-blue f-blue"/><circle cx="72" cy="60" r="20" class="s-blue f-blue"/><text x="56" y="110" class="t-green">s + s: σ</text><text x="56" y="126" class="t-mute">positive overlap</text>
<ellipse cx="160" cy="60" rx="20" ry="13" class="s-red f-red"/><ellipse cx="196" cy="60" rx="20" ry="13" class="s-blue f-blue"/><ellipse cx="232" cy="60" rx="20" ry="13" class="s-blue f-blue"/><ellipse cx="268" cy="60" rx="20" ry="13" class="s-red f-red"/><text x="214" y="110" class="t-green">p<tspan font-size="9" dy="3">z</tspan><tspan dy="-3"> + p</tspan><tspan font-size="9" dy="3">z</tspan><tspan dy="-3"> end-on: σ</tspan></text><text x="214" y="126" class="t-mute">along the axis</text>
<ellipse cx="360" cy="40" rx="13" ry="20" class="s-blue f-blue"/><ellipse cx="360" cy="80" rx="13" ry="20" class="s-red f-red"/><ellipse cx="392" cy="40" rx="13" ry="20" class="s-blue f-blue"/><ellipse cx="392" cy="80" rx="13" ry="20" class="s-red f-red"/><text x="376" y="118" class="t-green">p<tspan font-size="9" dy="3">x</tspan><tspan dy="-3"> + p</tspan><tspan font-size="9" dy="3">x</tspan><tspan dy="-3"> side-on: π</tspan></text><text x="376" y="134" class="t-mute">above and below axis</text>
<circle cx="500" cy="60" r="20" class="s-blue f-blue"/><ellipse cx="545" cy="40" rx="13" ry="20" class="s-blue f-blue"/><ellipse cx="545" cy="80" rx="13" ry="20" class="s-red f-red"/><text x="522" y="118" class="t-red">s + p<tspan font-size="9" dy="3">x</tspan><tspan dy="-3">: zero overlap</tspan></text><text x="522" y="134" class="t-mute">(+) and (−) cancel</text>
</g>
<line x1="10" y1="60" x2="620" y2="60" class="s-gray" stroke-width="1" stroke-dasharray="3 4"/>
<text x="320" y="170" text-anchor="middle" font-size="12" class="t-acc">σ: cylindrically symmetric about the bond axis; π: one nodal plane containing the axis</text>
<text x="320" y="195" text-anchor="middle" font-size="12">Symmetry mismatch (s with p<tspan font-size="9" dy="3">x</tspan><tspan dy="-3">) gives no MO, however close the energies are.</tspan></text>
</svg>

<h2>3. Deriving the MO energies of a homonuclear diatomic (A₂)</h2>
<p>This is the "molecular orbital treatment of diatomic bond formation using the time-independent Schrödinger equation" (slides; FAT G1 Q5b). Follow the steps.</p>
<div class="steps">
<div class="st"><b>Step 1.</b> Hold the two nuclei at a fixed distance (Born-Oppenheimer). Write the TISE for the molecule, $\hat H\Psi = E\Psi$ (1), multiply by $\Psi$ and integrate over all space: $$\langle\Psi|\hat H|\Psi\rangle = E\langle\Psi|\Psi\rangle \quad (2) \quad\Rightarrow\quad E = \frac{\int\Psi\hat H\Psi\,d\tau}{\int\Psi^2\,d\tau}$$</div>
<div class="st"><b>Step 2.</b> Write the MO as an LCAO, $\Psi = c_1\varphi_1 + c_2\varphi_2$ (3), and substitute: $$E = \frac{c_1^2H_{11} + 2c_1c_2H_{12} + c_2^2H_{22}}{c_1^2 + 2c_1c_2S + c_2^2}$$ with the integrals $H_{11} = H_{22} = \alpha$, $H_{12} = \beta$, $S_{12} = S$ (and $S_{11} = 1$ for normalised AOs).</div>
<div class="st"><b>Step 3.</b> Variational principle: choose $c_1, c_2$ to make $E$ a minimum: $\partial E/\partial c_1 = \partial E/\partial c_2 = 0$. This gives the <b>secular equations</b> $$(\alpha - E)c_1 + (\beta - ES)c_2 = 0$$ $$(\beta - ES)c_1 + (\alpha - E)c_2 = 0$$</div>
<div class="st"><b>Step 4.</b> A non-zero solution needs the <b>secular determinant</b> to vanish: $$\begin{vmatrix}\alpha - E & \beta - ES\\ \beta - ES & \alpha - E\end{vmatrix} = 0 \;\Rightarrow\; \alpha - E = \pm(\beta - ES)$$</div>
<div class="st"><b>Step 5.</b> Solve: $$E_1 = \frac{\alpha + \beta}{1 + S}, \qquad E_2 = \frac{\alpha - \beta}{1 - S} \quad (4)$$ These are the only energies an electron of the diatomic can have (in this model).</div>
<div class="st"><b>Step 6.</b> Back-substitute: $E_1$ gives $c_1 = c_2$, $E_2$ gives $c_1 = -c_2$. Normalising ($\int\Psi^2 d\tau = 1$): $$\Psi_1 = \frac{\varphi_1 + \varphi_2}{\sqrt{2(1+S)}}\ (\text{bonding}), \qquad \Psi_2 = \frac{\varphi_1 - \varphi_2}{\sqrt{2(1-S)}}\ (\text{antibonding}) \quad (5)$$</div>
</div>

<div class="box formula"><p class="t">The three integrals</p>
<ul>
<li><b>Coulomb integral</b> $\alpha = \int\varphi_A\hat H\varphi_A\,d\tau$: to a first approximation the energy of an electron in the AO of the isolated atom. Always negative; larger in magnitude (more negative) for more electronegative atoms.</li>
<li><b>Resonance integral</b> $\beta = \int\varphi_A\hat H\varphi_B\,d\tau$: negative; $|\beta|$ measures the strength of the A-B bonding interaction from overlap.</li>
<li><b>Overlap integral</b> $S = \int\varphi_A\varphi_B\,d\tau$: between 0 and 1; comes almost entirely from the region where both orbitals are large (region 4 on your slide). $S = 0$ for no overlap or a symmetry mismatch.</li>
</ul></div>

<svg class="fig" viewBox="0 0 560 280" role="img" aria-label="Energy diagram of a homonuclear diatomic: two atomic orbitals at energy alpha combine to a bonding MO lowered by a smaller amount and an antibonding MO raised by a larger amount">
<line x1="40" y1="20" x2="40" y2="260" stroke="currentColor" stroke-width="1.5"/><text x="30" y="140" font-size="12" transform="rotate(-90 30 140)" text-anchor="middle">energy</text>
<line x1="70" y1="140" x2="150" y2="140" class="s-blue" stroke-width="3"/><text x="110" y="132" text-anchor="middle" font-size="12" class="t-blue">φ₁ (α)</text>
<line x1="410" y1="140" x2="490" y2="140" class="s-blue" stroke-width="3"/><text x="450" y="132" text-anchor="middle" font-size="12" class="t-blue">φ₂ (α)</text>
<line x1="240" y1="60" x2="320" y2="60" class="s-red" stroke-width="3"/><text x="280" y="50" text-anchor="middle" font-size="12" class="t-red">Ψ₂ antibonding, E₂ = (α − β)/(1 − S)</text>
<line x1="240" y1="200" x2="320" y2="200" class="s-green" stroke-width="3"/><text x="280" y="225" text-anchor="middle" font-size="12" class="t-green">Ψ₁ bonding, E₁ = (α + β)/(1 + S)</text>
<g class="s-gray" stroke-width="1" stroke-dasharray="4 3"><line x1="150" y1="140" x2="240" y2="60"/><line x1="150" y1="140" x2="240" y2="200"/><line x1="410" y1="140" x2="320" y2="60"/><line x1="410" y1="140" x2="320" y2="200"/><line x1="150" y1="140" x2="410" y2="140"/></g>
<line x1="350" y1="140" x2="350" y2="62" class="s-red" stroke-width="2"/><text x="356" y="104" font-size="12" class="t-red">destabilised more</text>
<line x1="210" y1="140" x2="210" y2="198" class="s-green" stroke-width="2"/><text x="204" y="176" font-size="12" text-anchor="end" class="t-green">stabilised less</text>
<line x1="275" y1="196" x2="275" y2="186" class="s-acc" stroke-width="2"/><line x1="285" y1="186" x2="285" y2="196" class="s-acc" stroke-width="2"/>
<text x="280" y="262" text-anchor="middle" font-size="12" class="t-acc">because 1 − S &lt; 1 + S: antibonding is raised more than bonding is lowered</text>
</svg>
<p>Consequences (your slides): with 2 electrons (H₂) both sit in $\Psi_1$: net stabilisation, a bond. With 3 electrons, two are stabilised and one destabilised: a weaker bond. With 4 electrons (He₂) the destabilisation of $\Psi_2$ outweighs the stabilisation of $\Psi_1$: no bond. <span class="hl-g">A bond forms when stabilisation from bonding interactions outweighs destabilisation from antibonding interactions.</span></p>

<div class="box danger"><p class="t">Slide check</p>
<ul>
<li>The LCAO slides say destructive interference produces a "non-bonding" MO. It produces an <b>antibonding</b> MO (raised in energy, with a node between the nuclei). A non-bonding MO is one that does not change energy because it has no partner of matching symmetry or energy.</li>
<li>The normalised MOs (equation 5) are printed with the same factor $1/\sqrt{2(1+S)}$ for both. The antibonding MO needs $1/\sqrt{2(1-S)}$, because $\int(\varphi_1-\varphi_2)^2d\tau = 2 - 2S$.</li>
<li>For the heteronuclear case the slide writes $\alpha_A - E_1 \approx (\beta-\alpha_AS)^2/(\alpha_A-\alpha_B)$. With $\alpha_A \lt \alpha_B$ the right side is negative, which would put $E_1$ above $\alpha_A$. The consistent form is $E_1 - \alpha_A \approx \dfrac{(\beta-\alpha_AS)^2}{\alpha_A-\alpha_B}$ (negative: $E_1$ lies below $\alpha_A$). See worked example 4.</li>
</ul></div>

<h2>4. Heteronuclear diatomic (AB)</h2>
<p>Now $\varphi_A$ has energy $\alpha_A$ and $\varphi_B$ has $\alpha_B$, with A more electronegative ($\alpha_A \lt \alpha_B$). The secular determinant becomes $$(\alpha_A - E)(\alpha_B - E) - (\beta - ES)^2 = 0 \quad (6)$$ With $S \approx 0$: $$E_{1,2} = \frac{\alpha_A + \alpha_B}{2} \mp \sqrt{\left(\frac{\alpha_A - \alpha_B}{2}\right)^2 + \beta^2}$$</p>
<svg class="fig" viewBox="0 0 560 270" role="img" aria-label="Heteronuclear MO diagram: phi A lower in energy, phi B higher; bonding MO below phi A with mostly A character; antibonding above phi B with mostly B character">
<line x1="70" y1="170" x2="150" y2="170" class="s-blue" stroke-width="3"/><text x="110" y="192" text-anchor="middle" font-size="12" class="t-blue">φ<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> (α</tspan><tspan font-size="9" dy="3">A</tspan><tspan dy="-3">), more electronegative</tspan></text>
<line x1="410" y1="100" x2="490" y2="100" class="s-purple" stroke-width="3"/><text x="450" y="92" text-anchor="middle" font-size="12" class="t-purple">φ<tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> (α</tspan><tspan font-size="9" dy="3">B</tspan><tspan dy="-3">)</tspan></text>
<line x1="240" y1="45" x2="320" y2="45" class="s-red" stroke-width="3"/><text x="280" y="35" text-anchor="middle" font-size="12" class="t-red">Ψ₂: mostly φ<tspan font-size="9" dy="3">B</tspan></text>
<line x1="240" y1="215" x2="320" y2="215" class="s-green" stroke-width="3"/><text x="280" y="240" text-anchor="middle" font-size="12" class="t-green">Ψ₁: mostly φ<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> + a little φ</tspan><tspan font-size="9" dy="3">B</tspan></text>
<g class="s-gray" stroke-width="1" stroke-dasharray="4 3"><line x1="150" y1="170" x2="240" y2="215"/><line x1="150" y1="170" x2="240" y2="45"/><line x1="410" y1="100" x2="320" y2="45"/><line x1="410" y1="100" x2="320" y2="215"/></g>
<line x1="520" y1="100" x2="520" y2="170" class="s-amber" stroke-width="2"/><line x1="490" y1="170" x2="530" y2="170" class="s-amber" stroke-dasharray="3 3"/><text x="526" y="140" font-size="12" class="t-amber">gap</text>
<text x="280" y="262" text-anchor="middle" font-size="12" class="t-acc">smaller α<tspan font-size="9" dy="3">A</tspan><tspan dy="-3"> − α</tspan><tspan font-size="9" dy="3">B</tspan><tspan dy="-3"> gap → stronger mixing, larger stabilisation</tspan></text>
</svg>
<ul>
<li>$\Psi_1$ lies below $\alpha_A$ and is mainly $\varphi_A$ with a small in-phase share of $\varphi_B$: bonding electrons sit closer to the electronegative atom (bond polarity).</li>
<li>$\Psi_2$ lies above $\alpha_B$ and is mainly $\varphi_B$ with a small out-of-phase share of $\varphi_A$.</li>
<li>The destabilisation of $\Psi_2$ (relative to $\alpha_B$) is always larger than the stabilisation of $\Psi_1$ (relative to $\alpha_A$) when $S \gt 0$.</li>
<li>Both effects grow as the gap $\alpha_A - \alpha_B$ <b>decreases</b>; very different energies hardly interact (condition 1).</li>
</ul>

<h2>5. Hückel method, Mulliken charges, and AO vs MO</h2>
<p><b>Hückel (1931)</b> treats only the delocalised π electrons of conjugated molecules, sets $S = 0$, all carbon $\alpha$ equal, $\beta$ only between bonded neighbours. It gives quick "back of an envelope" answers. Heteroatoms X are handled by $\alpha_X = \alpha + k\beta$ (9) and $\beta_{CX} = h\beta$ (10). Ethylene: $E = \alpha \pm \beta$. Butadiene: $E = \alpha \pm 1.618\beta,\ \alpha \pm 0.618\beta$.</p>
<p><b>Mulliken population analysis</b> splits the electron density (including overlap populations) between atoms to give approximate atomic charges, a rough picture of charge distribution.</p>
<p>The slides also show the <b>HOMO and LUMO of methane</b> from a B3LYP/6-31G* calculation: real programs give MO shapes and energies directly.</p>
<div class="tw"><table>
<tr><th class="l">Topic</th><th class="l">Atomic orbital</th><th class="l">Molecular orbital</th></tr>
<tr><td class="l">Scope</td><td class="l">individual atom</td><td class="l">molecules and compounds</td></tr>
<tr><td class="l">Formation</td><td class="l">localised around one nucleus</td><td class="l">LCAO, delocalised over nuclei</td></tr>
<tr><td class="l">Energy levels</td><td class="l">discrete atomic levels</td><td class="l">bonding below, antibonding above the AOs</td></tr>
<tr><td class="l">Electron configuration</td><td class="l">within atoms (1s² 2s² ...)</td><td class="l">within molecules (σ1s² σ*1s² ...)</td></tr>
<tr><td class="l">Chemical bonding</td><td class="l">atom level</td><td class="l">molecular level (bond order)</td></tr>
<tr><td class="l">Application</td><td class="l">atomic physics, quantum chemistry</td><td class="l">molecular chemistry, materials science, quantum chemistry</td></tr>
<tr><td class="l">Materials science</td><td class="l">limited</td><td class="l">significant (bands are MOs of solids)</td></tr>
</table></div>

<div class="tool"><p class="tt">LCAO two-orbital calculator <span>solves the 2 × 2 secular determinant</span></p>
<div class="row">α<sub>A</sub> (eV) <input data-x="aa" type="number" step="any" value="-10" style="width:80px"> α<sub>B</sub> (eV) <input data-x="ab" type="number" step="any" value="-10" style="width:80px"> β (eV) <input data-x="b" type="number" step="any" value="-3" style="width:80px"> S <input data-x="s" type="number" step="0.05" min="0" max="0.95" value="0.2" style="width:70px"></div>
<div class="row">Electrons in the two MOs <select data-x="ne"><option>1</option><option selected>2</option><option>3</option><option>4</option></select> <button class="btn p" data-x="go">Solve</button></div>
<div class="out" data-x="out"></div>
<p><small>Try α<sub>A</sub> = α<sub>B</sub> with S = 0.2 and 4 electrons (He₂), then α<sub>A</sub> = −15, α<sub>B</sub> = −10, β = −2, S = 0 (polar bond).</small></p>
</div>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (quantum numbers and nodes)</p>
<p class="q">For a 3d and a 4s orbital give $n$, $l$, the possible $m_l$, and the numbers of radial and angular nodes. How many spin-orbitals are there in the n = 3 shell?</p>
<p class="sol">Solution</p>
<ol><li>3d: $n = 3$, $l = 2$, $m_l = -2, -1, 0, +1, +2$ (5 orbitals); radial nodes $3-2-1 = 0$, angular nodes 2.</li>
<li>4s: $n = 4$, $l = 0$, $m_l = 0$; radial nodes $4-0-1 = 3$, angular 0.</li>
<li>n = 3 shell: $n^2 = 9$ spatial orbitals, each with two spins: 18 spin-orbitals.</li></ol>
<p class="ans">Answer: 3d has 0 radial and 2 angular nodes; 4s has 3 radial nodes; 18 spin-orbitals in n = 3.</p></div>

<div class="wex"><p class="lab">Worked example 2 (homonuclear LCAO energies)</p>
<p class="q">For a homonuclear diatomic, $\alpha$ = −10.0 eV, $\beta$ = −3.0 eV, $S$ = 0.20. Find $E_1$, $E_2$, the stabilisation of the bonding MO and the destabilisation of the antibonding MO.</p>
<p class="sol">Solution</p>
<ol><li>$E_1 = (\alpha + \beta)/(1+S) = -13.0/1.2 = -10.833$ eV.</li>
<li>$E_2 = (\alpha - \beta)/(1-S) = -7.0/0.8 = -8.750$ eV.</li>
<li>Stabilisation $= \alpha - E_1 = 0.833$ eV; destabilisation $= E_2 - \alpha = 1.250$ eV.</li></ol>
<p class="ans">Answer: $E_1$ = −10.83 eV, $E_2$ = −8.75 eV; the antibonding MO is raised (1.25 eV) more than the bonding MO is lowered (0.83 eV).</p></div>

<div class="wex"><p class="lab">Worked example 3 (why H₂ exists and He₂ does not, using example 2's numbers)</p>
<p class="q">Using the energies of example 2, find the net energy change for 2, 3 and 4 electrons relative to the separated atoms.</p>
<p class="sol">Solution</p>
<ol><li>2 electrons (H₂-like): $2(-0.833) = -1.667$ eV: stable bond.</li>
<li>3 electrons (He₂⁺-like): $2(-0.833) + 1(+1.250) = -0.417$ eV: weaker, but still bound.</li>
<li>4 electrons (He₂-like): $2(-0.833) + 2(+1.250) = +0.833$ eV: net destabilisation, no bond.</li>
<li>Normalisation factors: $1/\sqrt{2(1.2)} = 0.645$ for $\Psi_1$, $1/\sqrt{2(0.8)} = 0.791$ for $\Psi_2$.</li></ol>
<p class="ans">Answer: −1.67, −0.42 and +0.83 eV; this is the energy-level reason behind bond order 1, 0.5 and 0 (lesson m5-4).</p></div>

<div class="wex"><p class="lab">Worked example 4 (heteronuclear, S ≈ 0)</p>
<p class="q">$\alpha_A$ = −15.0 eV, $\alpha_B$ = −10.0 eV, $\beta$ = −2.0 eV, $S$ = 0. Find $E_1$, $E_2$, the composition of the bonding MO, and compare with the approximate formula $E_1 \approx \alpha_A + \beta^2/(\alpha_A - \alpha_B)$.</p>
<p class="sol">Solution</p>
<ol><li>Mean $= -12.5$ eV; half-gap $= -2.5$ eV; root $= \sqrt{6.25 + 4.00} = 3.202$ eV.</li>
<li>$E_1 = -12.5 - 3.202 = -15.70$ eV; $E_2 = -12.5 + 3.202 = -9.30$ eV.</li>
<li>From $(\alpha_A - E_1)c_A + \beta c_B = 0$: $c_B/c_A = -(\alpha_A - E_1)/\beta = -(0.702)/(-2.0) = 0.351$. Normalising: $c_A = 0.944$, $c_B = 0.331$, so $c_A^2 = 0.89$: the bonding MO is 89% $\varphi_A$.</li>
<li>Approximate: $-15 + 4/(-5) = -15.80$ eV, close to the exact −15.70 eV.</li></ol>
<p class="ans">Answer: $E_1$ = −15.70 eV (89% on the electronegative atom A), $E_2$ = −9.30 eV (mostly B); the second-order formula gives −15.8 eV.</p></div>

<div class="wex"><p class="lab">Worked example 5 (Hückel delocalisation)</p>
<p class="q">Using Hückel energies, compare the π energy of butadiene with that of two isolated ethylene π bonds. ($\beta \lt 0$.)</p>
<p class="sol">Solution</p>
<ol><li>Ethylene: 2 π electrons in $\alpha + \beta$: $E_\pi = 2\alpha + 2\beta$; two ethylenes: $4\alpha + 4\beta$.</li>
<li>Butadiene: 4 π electrons fill $\alpha + 1.618\beta$ and $\alpha + 0.618\beta$: $E_\pi = 4\alpha + 2(1.618 + 0.618)\beta = 4\alpha + 4.472\beta$.</li>
<li>Difference $= 0.472\beta$ (negative): butadiene is more stable.</li></ol>
<p class="ans">Answer: delocalisation energy = 0.472β; spreading π electrons over four atoms lowers the energy.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Combining 2p<sub>z</sub> with 2p<sub>x</sub> because they have the same energy: symmetry must match too.</li>
<li>Writing $E_1 = \alpha + \beta$ when $S$ is given: with overlap, divide by $(1 + S)$ and $(1 - S)$.</li>
<li>Thinking $\beta$ is positive. Both $\alpha$ and $\beta$ are negative energies; $\alpha + \beta$ is the lower level.</li>
<li>Saying the bonding MO of HF or CO is shared equally: it lies closer to (has more character of) the more electronegative atom's AO.</li>
<li>Drawing the antibonding MO the same distance above $\alpha$ as the bonding MO is below it. With overlap it is pushed further up.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Spatial orbital vs spin-orbital</div><div class="bk">(n, l, m<sub>l</sub>) vs (n, l, m<sub>l</sub>, m<sub>s</sub>).</div></div>
<div class="flip"><div class="fr">Radial and angular nodes</div><div class="bk">n − l − 1 radial; l angular; n − 1 total.</div></div>
<div class="flip"><div class="fr">LCAO</div><div class="bk">Ψ = c₁φ₁ + c₂φ₂; in phase → bonding, out of phase → antibonding.</div></div>
<div class="flip"><div class="fr">Three LCAO conditions</div><div class="bk">Comparable energy, same symmetry about the axis, effective overlap.</div></div>
<div class="flip"><div class="fr">E₁ and E₂</div><div class="bk">(α + β)/(1 + S) and (α − β)/(1 − S).</div></div>
<div class="flip"><div class="fr">α, β, S</div><div class="bk">Coulomb (AO energy), resonance (bond strength), overlap (shared region).</div></div>
<div class="flip"><div class="fr">Why He₂ has no bond</div><div class="bk">Antibonding destabilisation exceeds bonding stabilisation when both MOs are full.</div></div>
<div class="flip"><div class="fr">Heteronuclear bonding MO</div><div class="bk">Below α of the electronegative atom; mainly its AO.</div></div>
<div class="flip"><div class="fr">Hückel ethylene</div><div class="bk">E = α ± β (S = 0, π electrons only).</div></div>
<div class="flip"><div class="fr">Who developed MO theory?</div><div class="bk">F. Hund and R. S. Mulliken.</div></div>
</div>
`,
  quiz: [
    {q: 'For n = 3, the allowed values of l are', o: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3', '−2 to +2'], a: 1, w: 'l = 0 to n − 1.'},
    {q: 'How many radial nodes does a 3p orbital have?', o: ['0', '1', '2', '3'], a: 1, w: 'n − l − 1 = 3 − 1 − 1 = 1.'},
    {q: 'A spin-orbital is defined by', o: ['n only', 'n and l', 'n, l, m_l', 'n, l, m_l, m_s'], a: 3, w: 'Adding the spin quantum number to a spatial orbital gives a spin-orbital.'},
    {q: 'Which pair can NOT combine to form an MO (z = bond axis)?', o: ['2s + 2s', '2p_z + 2p_z', '2p_x + 2p_x', '2s + 2p_x'], a: 3, w: 'Positive and negative overlaps cancel: symmetry mismatch gives zero net overlap.'},
    {q: 'Destructive (out-of-phase) combination of two AOs gives', o: ['A bonding MO', 'An antibonding MO', 'A non-bonding MO', 'No orbital'], a: 1, w: 'Out of phase gives a node between nuclei and a higher-energy antibonding MO (the slide wording "non-bonding" is wrong).'},
    {q: String.raw`With overlap S, the bonding MO energy is`, o: [String.raw`$\alpha + \beta$`, String.raw`$(\alpha + \beta)/(1 + S)$`, String.raw`$(\alpha - \beta)/(1 - S)$`, String.raw`$(\alpha + \beta)(1 + S)$`], a: 1, w: 'Solving the secular determinant gives E₁ = (α + β)/(1 + S).'},
    {q: 'The normalisation factor of the antibonding MO is', o: [String.raw`$1/\sqrt{2(1+S)}$`, String.raw`$1/\sqrt{2(1-S)}$`, String.raw`$1/\sqrt{2}$ always`, String.raw`$\sqrt{2(1-S)}$`], a: 1, w: '∫(φ₁ − φ₂)² dτ = 2 − 2S.'},
    {q: 'The Coulomb integral α becomes more negative when', o: ['The atom is less electronegative', 'The atom is more electronegative', 'The overlap increases', 'The bond lengthens'], a: 1, w: 'Electrons are held more tightly by electronegative atoms.'},
    {q: 'The quantity whose magnitude measures bond strength in simple MO theory is', o: ['α', 'β', 'S', 'n'], a: 1, w: '|β|, the resonance integral, measures the bonding interaction.'},
    {q: 'With S > 0, compared with the bonding MO stabilisation, the antibonding MO destabilisation is', o: ['Smaller', 'Equal', 'Larger', 'Zero'], a: 2, w: 'Because 1 − S < 1 + S; this is why He₂ is not bound.'},
    {q: 'α = −10 eV, β = −2 eV, S = 0. E₁ and E₂ are', o: ['−12 and −8 eV', '−8 and −12 eV', '−10 and −10 eV', '−12 and −10 eV'], a: 0, w: 'E = α ± β with S = 0: −12 (bonding) and −8 eV (antibonding).'},
    {q: 'In HF, the bonding σ MO has more character of', o: ['H 1s', 'F 2p', 'Both equally', 'Neither'], a: 1, w: 'The bonding MO lies closer to the lower-energy AO of the more electronegative atom.'},
    {q: 'As the energy gap between two AOs grows, their interaction', o: ['Grows', 'Weakens', 'Is unchanged', 'Becomes antibonding only'], a: 1, w: 'Stabilisation ≈ β²/gap: large gaps give little mixing.'},
    {q: 'In Hückel theory, a heteroatom X is treated by', o: [String.raw`$\alpha_X = \alpha + k\beta$`, String.raw`$\alpha_X = k\alpha$`, String.raw`$S = k$`, 'Ignoring it'], a: 0, w: 'Slide equations (9) and (10): αX = α + kβ, βCX = hβ.'},
    {q: 'MO theory was developed mainly by', o: ['Heitler and London', 'Hund and Mulliken', 'Lewis and Langmuir', 'Pauling and Slater'], a: 1, w: 'Heitler-London and Pauling-Slater are associated with valence bond theory.'},
    {q: 'Mulliken population analysis is used to estimate', o: ['Vibrational frequencies', 'Atomic charges', 'Reaction rates', 'Band gaps'], a: 1, w: 'It divides electron density between atoms to give approximate charges.'}
  ],
  exam: [
    {q: 'Illustrate the molecular orbital treatment of bond formation in a diatomic molecule using the time-independent Schrödinger equation. Derive the energies and wavefunctions of the bonding and antibonding MOs and draw the energy diagram. (10 marks) [Asked in FAT G1, Nov 2025, Q5b; Model Question 3]', m: 10, ans: String.raw`<p><b>Set-up</b> (2): fix nuclei at distance R. TISE $\hat H\Psi = E\Psi$; multiply by $\Psi$ and integrate: $E = \langle\Psi|\hat H|\Psi\rangle/\langle\Psi|\Psi\rangle$. LCAO $\Psi = c_1\varphi_1 + c_2\varphi_2$.</p>
<p><b>Integrals</b> (1): $\alpha = \int\varphi_1\hat H\varphi_1d\tau$ (Coulomb), $\beta = \int\varphi_1\hat H\varphi_2d\tau$ (resonance), $S = \int\varphi_1\varphi_2d\tau$ (overlap).</p>
<p><b>Secular equations</b> (2): minimising E w.r.t. $c_1, c_2$: $(\alpha-E)c_1 + (\beta-ES)c_2 = 0$; $(\beta-ES)c_1 + (\alpha-E)c_2 = 0$; determinant $= 0 \Rightarrow \alpha - E = \pm(\beta - ES)$.</p>
<p><b>Results</b> (2): $E_1 = (\alpha+\beta)/(1+S)$, $\Psi_1 = (\varphi_1+\varphi_2)/\sqrt{2(1+S)}$ (bonding); $E_2 = (\alpha-\beta)/(1-S)$, $\Psi_2 = (\varphi_1-\varphi_2)/\sqrt{2(1-S)}$ (antibonding).</p>
<p><b>Diagram and interpretation</b> (3): two AOs at α; Ψ₁ below, Ψ₂ above, Ψ₂ raised more than Ψ₁ is lowered. 2 electrons (H₂): bond; 3: weaker bond; 4 (He₂): no bond. Bond forms when bonding stabilisation exceeds antibonding destabilisation.</p>`},
    {q: 'State and explain the conditions for the linear combination of atomic orbitals, with examples of allowed and forbidden combinations. (5 marks)', m: 5, ans: String.raw`<p>(1) <b>Comparable energy</b>: e.g. 2p with 2p of the other atom; 1s (core) with 2p does not mix effectively (1.5).</p>
<p>(2) <b>Same symmetry about the molecular axis</b> (z): 2p<sub>z</sub> + 2p<sub>z</sub> (σ), 2p<sub>x</sub> + 2p<sub>x</sub> (π) allowed; 2p<sub>z</sub> + 2p<sub>x</sub> or s + p<sub>x</sub> forbidden (zero net overlap) (2).</p>
<p>(3) <b>Effective overlap</b>: proper orientation and distance; greater overlap → stronger bonding (1.5). A sketch of the overlaps earns credit.</p>`},
    {q: 'Define the Coulomb, resonance and overlap integrals. How does each affect the MO energies? (5 marks)', m: 5, ans: String.raw`<p>$\alpha_A = \int\varphi_A\hat H\varphi_A d\tau$: energy of an electron in the AO of isolated A; negative, more negative for electronegative atoms; sets the starting level of the MO diagram (2).</p>
<p>$\beta = \int\varphi_A\hat H\varphi_B d\tau$: negative; |β| measures bonding interaction; the splitting of MOs grows with |β| (1.5).</p>
<p>$S = \int\varphi_A\varphi_Bd\tau$: 0 to 1; from the region where both AOs are large; makes the antibonding MO rise more than the bonding MO falls, via (1 ± S) (1.5).</p>`},
    {q: 'For a homonuclear diatomic α = −12.0 eV, β = −4.0 eV and S = 0.25. (a) Calculate E₁ and E₂. (b) Calculate the net energy change on forming the molecule with 2, 3 and 4 valence electrons. (c) Comment. (10 marks)', m: 10, ans: String.raw`<p>(a) $E_1 = (-12-4)/1.25 = -12.80$ eV; $E_2 = (-12+4)/0.75 = -10.67$ eV (3).</p>
<p>Stabilisation $= -12.0 - (-12.8) = 0.80$ eV; destabilisation $= -10.67 + 12.0 = 1.33$ eV (2).</p>
<p>(b) 2 e: $2(-0.80) = -1.60$ eV; 3 e: $-1.60 + 1.33 = -0.27$ eV; 4 e: $-1.60 + 2.67 = +1.07$ eV (3).</p>
<p>(c) Two electrons give a strong bond, three a weak bond, four no bond (repulsive), matching bond orders 1, 0.5, 0 (2).</p>`},
    {q: 'Draw and explain the MO energy diagram of a heteronuclear diatomic molecule AB (A more electronegative). How do the energies and compositions of the MOs depend on the AO energy gap? (10 marks)', m: 10, ans: String.raw`<p><b>Diagram</b> (3): φ<sub>A</sub> lower (α<sub>A</sub>), φ<sub>B</sub> higher (α<sub>B</sub>); Ψ₁ below α<sub>A</sub>, Ψ₂ above α<sub>B</sub>.</p>
<p><b>Equation</b> (2): $(\alpha_A - E)(\alpha_B - E) - (\beta - ES)^2 = 0$; for S = 0, $E = \frac{\alpha_A+\alpha_B}{2} \mp \sqrt{(\frac{\alpha_A-\alpha_B}{2})^2 + \beta^2}$; approximately $E_1 \approx \alpha_A + \beta^2/(\alpha_A - \alpha_B)$.</p>
<p><b>Composition</b> (3): Ψ₁ mainly φ<sub>A</sub> with a small in-phase φ<sub>B</sub> contribution (bonding electrons nearer A: bond polarity); Ψ₂ mainly φ<sub>B</sub> with a small out-of-phase φ<sub>A</sub> contribution. Destabilisation of Ψ₂ exceeds stabilisation of Ψ₁ when S &gt; 0.</p>
<p><b>Gap</b> (2): stabilisation and mixing grow as the gap decreases (homonuclear limit gives maximum mixing, 50:50); very large gap → nearly ionic, little covalent mixing.</p>`},
    {q: 'Mention the key differences between atomic and molecular orbitals. (5 marks) [Model Question 4]', m: 5, ans: String.raw`<p>Any five, 1 mark each: scope (one atom vs whole molecule); formation (localised AO vs LCAO, delocalised); energy (atomic levels vs bonding below and antibonding above the AOs); electron configuration (1s² 2s² ... vs σ1s² σ*1s² ...); influence of nuclei (one vs two or more); shapes (s, p, d vs σ, π, δ); bonding (atom level vs molecular level, bond order); applications (atomic physics vs molecular chemistry and materials science).</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function run() {
      var aA = parseFloat(g('aa').value), aB = parseFloat(g('ab').value), b = parseFloat(g('b').value), S = parseFloat(g('s').value), ne = parseInt(g('ne').value, 10), out = g('out');
      if (![aA, aB, b, S].every(isFinite) || S < 0 || S >= 1) { out.textContent = 'Enter numbers; S must be between 0 and 0.95.'; return; }
      var A = 1 - S * S, B = -(aA + aB - 2 * b * S), C = aA * aB - b * b, D = B * B - 4 * A * C;
      if (D < 0) D = 0;
      var E1 = (-B - Math.sqrt(D)) / (2 * A), E2 = (-B + Math.sqrt(D)) / (2 * A);
      function coef(E) {
        var ca, cb;
        if (Math.abs(b - E * S) > 1e-12) { ca = 1; cb = -(aA - E) / (b - E * S); } else if (Math.abs(aA - E) < 1e-9) { ca = 1; cb = 0; } else { ca = 0; cb = 1; }
        var n = Math.sqrt(ca * ca + cb * cb + 2 * ca * cb * S); return [ca / n, cb / n];
      }
      var c1 = coef(E1), c2 = coef(E2);
      var lo = Math.min(aA, aB), hi = Math.max(aA, aB);
      var occ1 = Math.min(ne, 2), occ2 = ne - occ1;
      var net = occ1 * (E1 - lo) + occ2 * (E2 - hi);
      var netSym = aA === aB ? (occ1 * (E1 - aA) + occ2 * (E2 - aA)) : null;
      out.innerHTML = 'E₁ (bonding) = <b>' + E1.toFixed(3) + ' eV</b>, Ψ₁ = ' + c1[0].toFixed(3) + ' φA ' + (c1[1] >= 0 ? '+ ' : '− ') + Math.abs(c1[1]).toFixed(3) + ' φB<br>' +
        'E₂ (antibonding) = <b>' + E2.toFixed(3) + ' eV</b>, Ψ₂ = ' + c2[0].toFixed(3) + ' φA ' + (c2[1] >= 0 ? '+ ' : '− ') + Math.abs(c2[1]).toFixed(3) + ' φB<br>' +
        'Stabilisation of Ψ₁ below the lower AO = ' + (lo - E1).toFixed(3) + ' eV; destabilisation of Ψ₂ above the higher AO = ' + (E2 - hi).toFixed(3) + ' eV<br>' +
        (netSym !== null ? 'Net energy change for ' + ne + ' electron(s) = <b>' + netSym.toFixed(3) + ' eV</b> ' + (netSym < 0 ? '(bound)' : '(not bound)') : 'Electrons: ' + occ1 + ' in Ψ₁, ' + occ2 + ' in Ψ₂');
      void net;
    }
    g('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm5-4',
  mod: 5,
  title: 'MO energy diagrams of homonuclear diatomics: H₂, He₂, N₂, O₂ and their ions, bond order and magnetism',
  min: 50,
  hy: true,
  html: String.raw`
<p class="lead">Fill the molecular orbitals of a diatomic in the right order and four predictions fall out: bond order (stability, length, strength), magnetism (para or dia), HOMO and LUMO. "Draw the MO diagram of O₂ and predict its bond order and magnetic property" appeared in both FATs you have, so this is the most examined topic of Module 5.</p>

<div class="box exam"><p class="t">Asked in FAT F1, Nov/Dec 2025, Q7 (5 marks)</p><p>"Draw the molecular orbital energy diagram for O₂, and predict its bond order and magnetic property." Worked example 1 below is the full model answer.</p></div>

<h2>1. The recipe (use it every time)</h2>
<div class="steps">
<div class="st"><b>Step 1. Count electrons.</b> Total = sum of atomic numbers − charge. (O₂: 16; O₂⁻: 17; N₂⁺: 13.) For the valence diagram, count valence electrons only (O₂: 12).</div>
<div class="st"><b>Step 2. Choose the energy order.</b> Up to N₂ (total electrons ≤ 14, atoms Li to N): π2p below σ2p (s-p mixing). O₂, F₂, Ne₂: σ2p below π2p.</div>
<div class="st"><b>Step 3. Fill</b> from the bottom: Aufbau (lowest first), Pauli (2 per MO, opposite spins), Hund (singly into each degenerate π before pairing).</div>
<div class="st"><b>Step 4. Bond order</b> $= \dfrac{N_b - N_a}{2}$ where $N_b$, $N_a$ = electrons in bonding and antibonding MOs. BO &gt; 0: molecule can exist; BO = 0: it does not.</div>
<div class="st"><b>Step 5. Magnetism.</b> Any unpaired electron: paramagnetic (attracted into a magnetic field); all paired: diamagnetic. Spin-only moment $\mu = \sqrt{n(n+2)}$ BM for $n$ unpaired electrons.</div>
<div class="st"><b>Step 6. HOMO and LUMO.</b> Highest occupied and lowest unoccupied MO; their character (bonding or antibonding) tells you what happens on ionisation or reduction.</div>
</div>

<div class="box formula"><p class="t">Formulas and orders to memorise</p>
$$\text{Bond order} = \frac{(\text{bonding electrons}) - (\text{antibonding electrons})}{2}$$
<p><b>Li₂ to N₂ (s-p mixing):</b> $\sigma1s \lt \sigma^*1s \lt \sigma2s \lt \sigma^*2s \lt \pi2p_x = \pi2p_y \lt \sigma2p_z \lt \pi^*2p_x = \pi^*2p_y \lt \sigma^*2p_z$</p>
<p><b>O₂, F₂, Ne₂:</b> $\sigma1s \lt \sigma^*1s \lt \sigma2s \lt \sigma^*2s \lt \sigma2p_z \lt \pi2p_x = \pi2p_y \lt \pi^*2p_x = \pi^*2p_y \lt \sigma^*2p_z$</p>
<p>Higher bond order → shorter bond, higher bond energy, higher vibrational frequency. $\mu_{spin} = \sqrt{n(n+2)}$ BM.</p></div>

<h2>2. First-row diatomics: H₂⁺, H₂, He₂⁺, He₂</h2>
<svg class="fig" viewBox="0 0 640 200" role="img" aria-label="MO diagrams of H2 plus, H2, He2 plus and He2 with bond orders 0.5, 1, 0.5 and 0"><text x="80" y="22" text-anchor="middle" font-size="13" class="t-acc">H₂⁺ (1 e⁻)</text><line x1="10" y1="100" x2="40" y2="100" class="s-blue" stroke-width="3"/><line x1="120" y1="100" x2="150" y2="100" class="s-blue" stroke-width="3"/><text x="25" y="118" text-anchor="middle" font-size="11" class="t-blue">1s</text><text x="135" y="118" text-anchor="middle" font-size="11" class="t-blue">1s</text><line x1="60" y1="60" x2="100" y2="60" class="s-red" stroke-width="3"/><line x1="60" y1="140" x2="100" y2="140" class="s-green" stroke-width="3"/><text x="80" y="137" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="80" y="48" text-anchor="middle" font-size="11" class="t-red">σ*1s</text><text x="80" y="160" text-anchor="middle" font-size="11" class="t-green">σ1s</text><g class="s-gray" stroke-width="1" stroke-dasharray="3 4"><line x1="40" y1="100" x2="60" y2="60"/><line x1="40" y1="100" x2="60" y2="140"/><line x1="120" y1="100" x2="100" y2="60"/><line x1="120" y1="100" x2="100" y2="140"/></g><text x="80" y="185" text-anchor="middle" font-size="12">BO = (1 − 0)/2 = 0.5</text><text x="240" y="22" text-anchor="middle" font-size="13" class="t-acc">H₂ (2 e⁻)</text><line x1="170" y1="100" x2="200" y2="100" class="s-blue" stroke-width="3"/><line x1="280" y1="100" x2="310" y2="100" class="s-blue" stroke-width="3"/><text x="185" y="118" text-anchor="middle" font-size="11" class="t-blue">1s</text><text x="295" y="118" text-anchor="middle" font-size="11" class="t-blue">1s</text><line x1="220" y1="60" x2="260" y2="60" class="s-red" stroke-width="3"/><line x1="220" y1="140" x2="260" y2="140" class="s-green" stroke-width="3"/><text x="240" y="137" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="240" y="48" text-anchor="middle" font-size="11" class="t-red">σ*1s</text><text x="240" y="160" text-anchor="middle" font-size="11" class="t-green">σ1s</text><g class="s-gray" stroke-width="1" stroke-dasharray="3 4"><line x1="200" y1="100" x2="220" y2="60"/><line x1="200" y1="100" x2="220" y2="140"/><line x1="280" y1="100" x2="260" y2="60"/><line x1="280" y1="100" x2="260" y2="140"/></g><text x="240" y="185" text-anchor="middle" font-size="12">BO = (2 − 0)/2 = 1</text><text x="400" y="22" text-anchor="middle" font-size="13" class="t-acc">He₂⁺ (3 e⁻)</text><line x1="330" y1="100" x2="360" y2="100" class="s-blue" stroke-width="3"/><line x1="440" y1="100" x2="470" y2="100" class="s-blue" stroke-width="3"/><text x="345" y="118" text-anchor="middle" font-size="11" class="t-blue">1s</text><text x="455" y="118" text-anchor="middle" font-size="11" class="t-blue">1s</text><line x1="380" y1="60" x2="420" y2="60" class="s-red" stroke-width="3"/><text x="400" y="57" text-anchor="middle" font-size="16" class="t-acc">↑</text><line x1="380" y1="140" x2="420" y2="140" class="s-green" stroke-width="3"/><text x="400" y="137" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="400" y="48" text-anchor="middle" font-size="11" class="t-red">σ*1s</text><text x="400" y="160" text-anchor="middle" font-size="11" class="t-green">σ1s</text><g class="s-gray" stroke-width="1" stroke-dasharray="3 4"><line x1="360" y1="100" x2="380" y2="60"/><line x1="360" y1="100" x2="380" y2="140"/><line x1="440" y1="100" x2="420" y2="60"/><line x1="440" y1="100" x2="420" y2="140"/></g><text x="400" y="185" text-anchor="middle" font-size="12">BO = (2 − 1)/2 = 0.5</text><text x="560" y="22" text-anchor="middle" font-size="13" class="t-acc">He₂ (4 e⁻)</text><line x1="490" y1="100" x2="520" y2="100" class="s-blue" stroke-width="3"/><line x1="600" y1="100" x2="630" y2="100" class="s-blue" stroke-width="3"/><text x="505" y="118" text-anchor="middle" font-size="11" class="t-blue">1s</text><text x="615" y="118" text-anchor="middle" font-size="11" class="t-blue">1s</text><line x1="540" y1="60" x2="580" y2="60" class="s-red" stroke-width="3"/><text x="560" y="57" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><line x1="540" y1="140" x2="580" y2="140" class="s-green" stroke-width="3"/><text x="560" y="137" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="560" y="48" text-anchor="middle" font-size="11" class="t-red">σ*1s</text><text x="560" y="160" text-anchor="middle" font-size="11" class="t-green">σ1s</text><g class="s-gray" stroke-width="1" stroke-dasharray="3 4"><line x1="520" y1="100" x2="540" y2="60"/><line x1="520" y1="100" x2="540" y2="140"/><line x1="600" y1="100" x2="580" y2="60"/><line x1="600" y1="100" x2="580" y2="140"/></g><text x="560" y="185" text-anchor="middle" font-size="12">BO = (2 − 2)/2 = 0</text></svg>
<p>Your slides: for H₂, bond order $= (2-0)/2 = 1$. He₂ has $\sigma1s^2\sigma^{*}1s^2$, bond order 0: the antibonding pair cancels (and, from lesson m5-3, slightly outweighs) the bonding pair, so He₂ does not exist as a stable molecule while He₂⁺ (BO 0.5) is seen in discharge tubes.</p>

<h2>3. Why two energy orders? s-p mixing</h2>
<p>The σ2s and σ2p<sub>z</sub> MOs have the same symmetry (both σ, along the axis), so they can interact. In Li, Be, B, C and N the 2s and 2p AOs are close in energy, the interaction is strong: σ2s is pushed down and σ2p<sub>z</sub> pushed up, above π2p. In O and F the 2s-2p gap is large (2s is much more tightly held), mixing is weak and σ2p<sub>z</sub> stays below π2p.</p>
<div class="box tip"><p class="t">The evidence: B₂ and C₂</p><p>B₂ is paramagnetic and C₂ is diamagnetic. Only the mixed order predicts this: B₂'s last two electrons go singly into the degenerate π2p pair (2 unpaired); C₂ fills π2p⁴ (all paired). The unmixed order would give the opposite magnetism for both.</p></div>
<svg class="fig" viewBox="0 0 600 420" role="img" aria-label="Valence MO diagram of N2 with pi 2p below sigma 2p, all electrons paired"><text x="300" y="24" text-anchor="middle" font-size="14" class="t-acc">N₂ (with s-p mixing): 10 valence electrons</text><line x1="56" y1="330" x2="102" y2="330" class="s-blue" stroke-width="3"/><text x="79" y="327" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="79" y="348" text-anchor="middle" font-size="12" class="t-blue">2s</text><line x1="10" y1="195" x2="50" y2="195" class="s-blue" stroke-width="3"/><text x="30" y="192" text-anchor="middle" font-size="16" class="t-acc">↑</text><line x1="56" y1="195" x2="96" y2="195" class="s-blue" stroke-width="3"/><text x="76" y="192" text-anchor="middle" font-size="16" class="t-acc">↑</text><line x1="102" y1="195" x2="142" y2="195" class="s-blue" stroke-width="3"/><text x="122" y="192" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="76" y="213" text-anchor="middle" font-size="12" class="t-blue">2p</text><line x1="504" y1="330" x2="550" y2="330" class="s-blue" stroke-width="3"/><text x="527" y="327" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="527" y="348" text-anchor="middle" font-size="12" class="t-blue">2s</text><line x1="458" y1="195" x2="498" y2="195" class="s-blue" stroke-width="3"/><text x="478" y="192" text-anchor="middle" font-size="16" class="t-acc">↑</text><line x1="504" y1="195" x2="544" y2="195" class="s-blue" stroke-width="3"/><text x="524" y="192" text-anchor="middle" font-size="16" class="t-acc">↑</text><line x1="550" y1="195" x2="590" y2="195" class="s-blue" stroke-width="3"/><text x="570" y="192" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="524" y="213" text-anchor="middle" font-size="12" class="t-blue">2p</text><line x1="277" y1="360" x2="323" y2="360" class="s-green" stroke-width="3"/><text x="300" y="357" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="329" y="364" font-size="12" class="t-green">σ2s</text><line x1="277" y1="300" x2="323" y2="300" class="s-red" stroke-width="3"/><text x="300" y="297" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="329" y="304" font-size="12" class="t-red">σ*2s</text><line x1="250" y1="245" x2="296" y2="245" class="s-green" stroke-width="3"/><text x="273" y="242" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><line x1="304" y1="245" x2="350" y2="245" class="s-green" stroke-width="3"/><text x="327" y="242" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="356" y="249" font-size="12" class="t-green">π2p</text><line x1="277" y1="212" x2="323" y2="212" class="s-green" stroke-width="3"/><text x="300" y="209" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="329" y="216" font-size="12" class="t-green">σ2p</text><line x1="250" y1="150" x2="296" y2="150" class="s-red" stroke-width="3"/><line x1="304" y1="150" x2="350" y2="150" class="s-red" stroke-width="3"/><text x="356" y="154" font-size="12" class="t-red">π*2p</text><line x1="277" y1="100" x2="323" y2="100" class="s-red" stroke-width="3"/><text x="329" y="104" font-size="12" class="t-red">σ*2p</text><g class="s-gray" stroke-width="1" stroke-dasharray="3 4"><line x1="102" y1="330" x2="277" y2="360"/><line x1="102" y1="330" x2="277" y2="300"/><line x1="504" y1="330" x2="323" y2="360"/><line x1="504" y1="330" x2="323" y2="300"/><line x1="142" y1="195" x2="250" y2="150"/><line x1="142" y1="195" x2="250" y2="245"/><line x1="142" y1="195" x2="277" y2="100"/><line x1="142" y1="195" x2="277" y2="212"/><line x1="458" y1="195" x2="350" y2="150"/><line x1="458" y1="195" x2="350" y2="245"/><line x1="458" y1="195" x2="323" y2="100"/><line x1="458" y1="195" x2="323" y2="212"/></g><text x="300" y="400" text-anchor="middle" font-size="12" class="t-acc">BO = (8 − 2)/2 = 3; all paired: diamagnetic; HOMO = σ2p</text><text x="76" y="60" text-anchor="middle" font-size="12" class="t-blue">atom A</text><text x="524" y="60" text-anchor="middle" font-size="12" class="t-blue">atom B</text><text x="300" y="60" text-anchor="middle" font-size="12">molecule</text></svg>
<svg class="fig" viewBox="0 0 600 420" role="img" aria-label="Valence MO diagram of O2 with sigma 2p below pi 2p, two unpaired electrons in the pi star orbitals"><text x="300" y="24" text-anchor="middle" font-size="14" class="t-acc">O₂ (no s-p mixing): 12 valence electrons</text><line x1="56" y1="330" x2="102" y2="330" class="s-blue" stroke-width="3"/><text x="79" y="327" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="79" y="348" text-anchor="middle" font-size="12" class="t-blue">2s</text><line x1="10" y1="200" x2="50" y2="200" class="s-blue" stroke-width="3"/><text x="30" y="197" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><line x1="56" y1="200" x2="96" y2="200" class="s-blue" stroke-width="3"/><text x="76" y="197" text-anchor="middle" font-size="16" class="t-acc">↑</text><line x1="102" y1="200" x2="142" y2="200" class="s-blue" stroke-width="3"/><text x="122" y="197" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="76" y="218" text-anchor="middle" font-size="12" class="t-blue">2p</text><line x1="504" y1="330" x2="550" y2="330" class="s-blue" stroke-width="3"/><text x="527" y="327" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="527" y="348" text-anchor="middle" font-size="12" class="t-blue">2s</text><line x1="458" y1="200" x2="498" y2="200" class="s-blue" stroke-width="3"/><text x="478" y="197" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><line x1="504" y1="200" x2="544" y2="200" class="s-blue" stroke-width="3"/><text x="524" y="197" text-anchor="middle" font-size="16" class="t-acc">↑</text><line x1="550" y1="200" x2="590" y2="200" class="s-blue" stroke-width="3"/><text x="570" y="197" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="524" y="218" text-anchor="middle" font-size="12" class="t-blue">2p</text><line x1="277" y1="360" x2="323" y2="360" class="s-green" stroke-width="3"/><text x="300" y="357" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="329" y="364" font-size="12" class="t-green">σ2s</text><line x1="277" y1="300" x2="323" y2="300" class="s-red" stroke-width="3"/><text x="300" y="297" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="329" y="304" font-size="12" class="t-red">σ*2s</text><line x1="277" y1="255" x2="323" y2="255" class="s-green" stroke-width="3"/><text x="300" y="252" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="329" y="259" font-size="12" class="t-green">σ2p</text><line x1="250" y1="218" x2="296" y2="218" class="s-green" stroke-width="3"/><text x="273" y="215" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><line x1="304" y1="218" x2="350" y2="218" class="s-green" stroke-width="3"/><text x="327" y="215" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="356" y="222" font-size="12" class="t-green">π2p</text><line x1="250" y1="150" x2="296" y2="150" class="s-red" stroke-width="3"/><text x="273" y="147" text-anchor="middle" font-size="16" class="t-acc">↑</text><line x1="304" y1="150" x2="350" y2="150" class="s-red" stroke-width="3"/><text x="327" y="147" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="356" y="154" font-size="12" class="t-red">π*2p</text><line x1="277" y1="100" x2="323" y2="100" class="s-red" stroke-width="3"/><text x="329" y="104" font-size="12" class="t-red">σ*2p</text><g class="s-gray" stroke-width="1" stroke-dasharray="3 4"><line x1="102" y1="330" x2="277" y2="360"/><line x1="102" y1="330" x2="277" y2="300"/><line x1="504" y1="330" x2="323" y2="360"/><line x1="504" y1="330" x2="323" y2="300"/><line x1="142" y1="200" x2="250" y2="150"/><line x1="142" y1="200" x2="250" y2="218"/><line x1="142" y1="200" x2="277" y2="100"/><line x1="142" y1="200" x2="277" y2="255"/><line x1="458" y1="200" x2="350" y2="150"/><line x1="458" y1="200" x2="350" y2="218"/><line x1="458" y1="200" x2="323" y2="100"/><line x1="458" y1="200" x2="323" y2="255"/></g><text x="300" y="400" text-anchor="middle" font-size="12" class="t-acc">BO = (8 − 4)/2 = 2; two unpaired e⁻ in π*2p: paramagnetic</text><text x="76" y="60" text-anchor="middle" font-size="12" class="t-blue">atom A</text><text x="524" y="60" text-anchor="middle" font-size="12" class="t-blue">atom B</text><text x="300" y="60" text-anchor="middle" font-size="12">molecule</text></svg>
<p><small>Blue: atomic orbitals; green: bonding MOs; red: antibonding MOs; arrows: electrons; dashed lines show which AOs make each MO.</small></p>

<h2>4. Results you must know</h2>
<div class="tw"><table>
<tr><th>Species</th><th>Total e⁻</th><th class="l">Valence configuration (KK = σ1s² σ*1s²)</th><th>BO</th><th>Unpaired</th><th>Magnetism</th></tr>
<tr><td>H₂⁺</td><td>1</td><td class="l">σ1s¹</td><td>0.5</td><td>1</td><td class="p">para</td></tr>
<tr><td>H₂</td><td>2</td><td class="l">σ1s²</td><td>1</td><td>0</td><td class="b">dia</td></tr>
<tr><td>He₂⁺</td><td>3</td><td class="l">σ1s² σ*1s¹</td><td>0.5</td><td>1</td><td class="p">para</td></tr>
<tr><td>He₂</td><td>4</td><td class="l">σ1s² σ*1s²</td><td class="r">0</td><td>0</td><td class="r">does not exist</td></tr>
<tr><td>Li₂</td><td>6</td><td class="l">KK σ2s²</td><td>1</td><td>0</td><td class="b">dia</td></tr>
<tr><td>Be₂</td><td>8</td><td class="l">KK σ2s² σ*2s²</td><td class="r">0</td><td>0</td><td class="r">not stable</td></tr>
<tr><td>B₂</td><td>10</td><td class="l">KK σ2s² σ*2s² π2p²</td><td>1</td><td>2</td><td class="p">para</td></tr>
<tr><td>C₂</td><td>12</td><td class="l">KK σ2s² σ*2s² π2p⁴</td><td>2</td><td>0</td><td class="b">dia</td></tr>
<tr class="hl"><td>N₂</td><td>14</td><td class="l">KK σ2s² σ*2s² π2p⁴ σ2p²</td><td>3</td><td>0</td><td class="b">dia</td></tr>
<tr><td>N₂⁺</td><td>13</td><td class="l">KK σ2s² σ*2s² π2p⁴ σ2p¹</td><td>2.5</td><td>1</td><td class="p">para</td></tr>
<tr><td>O₂⁺</td><td>15</td><td class="l">KK σ2s² σ*2s² σ2p² π2p⁴ π*2p¹</td><td>2.5</td><td>1</td><td class="p">para</td></tr>
<tr class="hl"><td>O₂</td><td>16</td><td class="l">KK σ2s² σ*2s² σ2p² π2p⁴ π*2p²</td><td>2</td><td>2</td><td class="p">para</td></tr>
<tr><td>O₂⁻ (superoxide)</td><td>17</td><td class="l">... π*2p³</td><td>1.5</td><td>1</td><td class="p">para</td></tr>
<tr><td>O₂²⁻ (peroxide)</td><td>18</td><td class="l">... π*2p⁴</td><td>1</td><td>0</td><td class="b">dia</td></tr>
<tr><td>F₂</td><td>18</td><td class="l">KK σ2s² σ*2s² σ2p² π2p⁴ π*2p⁴</td><td>1</td><td>0</td><td class="b">dia</td></tr>
<tr><td>Ne₂</td><td>20</td><td class="l">... π*2p⁴ σ*2p²</td><td class="r">0</td><td>0</td><td class="r">does not exist</td></tr>
</table></div>
<svg class="fig" viewBox="0 0 600 300" role="img" aria-label="Bar chart: bond order and bond dissociation energy for Li2 to Ne2; both peak at N2"><line x1="50" y1="250" x2="580" y2="250" stroke="currentColor" stroke-width="1.5"/><text x="20" y="24" font-size="12" class="t-blue">bond order (×60 px)</text><text x="580" y="24" font-size="12" text-anchor="end" class="t-amber">bond energy, kJ/mol (approx.)</text><rect x="60" y="190" width="24" height="60" class="s-blue f-blue"/><rect x="86" y="229" width="24" height="21" class="s-amber f-amber"/><text x="72" y="186" text-anchor="middle" font-size="11" class="t-blue">1</text><text x="98" y="225" text-anchor="middle" font-size="10" class="t-amber">105</text><text x="85" y="268" text-anchor="middle" font-size="12">Li₂</text><text x="85" y="283" text-anchor="middle" font-size="10" class="t-mute">267 pm</text><text x="138" y="246" text-anchor="middle" font-size="11" class="t-blue">0</text><text x="151" y="268" text-anchor="middle" font-size="12">Be₂</text><text x="151" y="283" text-anchor="middle" font-size="10" class="t-mute">unstable</text><rect x="192" y="190" width="24" height="60" class="s-blue f-blue"/><rect x="218" y="192" width="24" height="58" class="s-amber f-amber"/><text x="204" y="186" text-anchor="middle" font-size="11" class="t-blue">1</text><text x="230" y="188" text-anchor="middle" font-size="10" class="t-amber">290</text><text x="217" y="268" text-anchor="middle" font-size="12">B₂</text><text x="217" y="283" text-anchor="middle" font-size="10" class="t-mute">159 pm</text><rect x="258" y="130" width="24" height="120" class="s-blue f-blue"/><rect x="284" y="130" width="24" height="120" class="s-amber f-amber"/><text x="270" y="126" text-anchor="middle" font-size="11" class="t-blue">2</text><text x="296" y="126" text-anchor="middle" font-size="10" class="t-amber">600</text><text x="283" y="268" text-anchor="middle" font-size="12">C₂</text><text x="283" y="283" text-anchor="middle" font-size="10" class="t-mute">124 pm</text><rect x="324" y="70" width="24" height="180" class="s-blue f-blue"/><rect x="350" y="61" width="24" height="189" class="s-amber f-amber"/><text x="336" y="66" text-anchor="middle" font-size="11" class="t-blue">3</text><text x="362" y="57" text-anchor="middle" font-size="10" class="t-amber">945</text><text x="349" y="268" text-anchor="middle" font-size="12">N₂</text><text x="349" y="283" text-anchor="middle" font-size="10" class="t-mute">110 pm</text><rect x="390" y="130" width="24" height="120" class="s-blue f-blue"/><rect x="416" y="150" width="24" height="99" class="s-amber f-amber"/><text x="402" y="126" text-anchor="middle" font-size="11" class="t-blue">2</text><text x="428" y="146" text-anchor="middle" font-size="10" class="t-amber">498</text><text x="415" y="268" text-anchor="middle" font-size="12">O₂</text><text x="415" y="283" text-anchor="middle" font-size="10" class="t-mute">121 pm</text><rect x="456" y="190" width="24" height="60" class="s-blue f-blue"/><rect x="482" y="218" width="24" height="31" class="s-amber f-amber"/><text x="468" y="186" text-anchor="middle" font-size="11" class="t-blue">1</text><text x="494" y="214" text-anchor="middle" font-size="10" class="t-amber">159</text><text x="481" y="268" text-anchor="middle" font-size="12">F₂</text><text x="481" y="283" text-anchor="middle" font-size="10" class="t-mute">142 pm</text><text x="534" y="246" text-anchor="middle" font-size="11" class="t-blue">0</text><text x="547" y="268" text-anchor="middle" font-size="12">Ne₂</text><text x="547" y="283" text-anchor="middle" font-size="10" class="t-mute">unstable</text><text x="300" y="296" text-anchor="middle" font-size="12" class="t-acc">higher bond order → stronger, shorter bond (bond length in grey)</text></svg>
<p>Bond lengths (approximate): O₂⁺ 112 pm &lt; O₂ 121 pm &lt; O₂⁻ about 133 pm &lt; O₂²⁻ about 149 pm, exactly the reverse of bond order 2.5 &gt; 2 &gt; 1.5 &gt; 1.</p>
<div class="box def"><p class="t">The O₂ triumph of MO theory</p><p>The Lewis structure O=O pairs every electron and predicts a diamagnetic molecule, yet liquid oxygen is pulled into the gap of a magnet. MO theory puts the last two electrons singly in the degenerate π*2p pair (Hund's rule): two unpaired electrons, paramagnetic, while still giving a double bond (BO 2). Spin-only moment $\sqrt{2\times4} = 2.83$ BM.</p></div>

<div class="tool"><p class="tt">MO filler and diagram drawer <span>pick a diatomic and its charge</span></p>
<div class="row"><label>Atom <select data-x="el"><option value="1">H</option><option value="2">He</option><option value="3">Li</option><option value="4">Be</option><option value="5">B</option><option value="6">C</option><option value="7">N</option><option value="8" selected>O</option><option value="9">F</option><option value="10">Ne</option></select></label>
<label>Charge <select data-x="ch"><option value="2">+2</option><option value="1">+1</option><option value="0" selected>0</option><option value="-1">−1</option><option value="-2">−2</option></select></label><button class="btn p" data-x="go">Fill and draw</button></div>
<div class="out" data-x="out"></div></div>

<div class="tool"><p class="tt">Bond-order drill <span>random species, check yourself</span></p>
<div class="row"><button class="btn" data-x="new">New species</button> <b data-x="sp"></b></div>
<div class="row">Bond order <input data-x="ans" type="number" step="0.5" style="width:70px"> Magnetism <select data-x="mag"><option value="p">paramagnetic</option><option value="d">diamagnetic</option></select> <button class="btn p" data-x="chk">Check</button></div>
<div class="out" data-x="fb"></div></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (FAT F1 Nov/Dec 2025 Q7: O₂)</p>
<p class="q">Draw the MO energy diagram for O₂ and predict its bond order and magnetic property.</p>
<p class="sol">Solution</p>
<ol><li>O: 1s² 2s² 2p⁴; O₂ has 16 electrons (12 valence). Use the no-mixing order (σ2p below π2p).</li>
<li>Configuration: $\sigma1s^2\sigma^*1s^2\sigma2s^2\sigma^*2s^2\sigma2p_z^2\pi2p_x^2\pi2p_y^2\pi^*2p_x^1\pi^*2p_y^1$.</li>
<li>Diagram: two O atoms (2s, 2p) at the sides, MOs in the middle as in the O₂ figure above; π*2p<sub>x</sub> and π*2p<sub>y</sub> each hold one electron (Hund).</li>
<li>$N_b$ = 2 (σ1s) + 2 (σ2s) + 2 (σ2p) + 4 (π2p) = 10; $N_a$ = 2 (σ*1s) + 2 (σ*2s) + 2 (π*2p) = 6. BO = (10 − 6)/2 = 2.</li>
<li>Two unpaired electrons: paramagnetic; $\mu = \sqrt{2(4)} = 2.83$ BM. HOMO π*2p, LUMO σ*2p.</li></ol>
<p class="ans">Answer: BO = 2 (O=O double bond), paramagnetic with two unpaired π* electrons. <i>Marking: diagram 2, configuration 1, BO 1, magnetism with reason 1.</i></p></div>

<div class="wex"><p class="lab">Worked example 2 (N₂)</p>
<p class="q">Write the MO configuration of N₂; find its bond order and magnetic nature and identify the HOMO and LUMO.</p>
<p class="sol">Solution</p>
<ol><li>14 electrons; N uses the s-p mixed order.</li>
<li>$\sigma1s^2\sigma^*1s^2\sigma2s^2\sigma^*2s^2\pi2p_x^2\pi2p_y^2\sigma2p_z^2$.</li>
<li>$N_b = 2+2+4+2 = 10$, $N_a = 2+2 = 4$; BO = (10 − 4)/2 = 3.</li>
<li>All paired: diamagnetic. HOMO = σ2p<sub>z</sub> (bonding); LUMO = π*2p.</li></ol>
<p class="ans">Answer: BO 3 (N≡N, about 945 kJ mol⁻¹, 110 pm), diamagnetic; HOMO σ2p<sub>z</sub>, LUMO π*2p.</p></div>

<div class="wex"><p class="lab">Worked example 3 (the oxygen family)</p>
<p class="q">Compare O₂⁺, O₂, O₂⁻ and O₂²⁻: bond order, magnetic behaviour, and the order of bond length and bond energy.</p>
<p class="sol">Solution</p>
<ol><li>All have $N_b$ = 10. $N_a$ = 4 (σ*1s, σ*2s) + the π* electrons.</li>
<li>O₂⁺ (π*¹): $N_a$ = 5, BO = 2.5, 1 unpaired. O₂ (π*²): BO = 2, 2 unpaired.</li>
<li>O₂⁻ (π*³): BO = 1.5, 1 unpaired. O₂²⁻ (π*⁴): BO = 1, 0 unpaired.</li>
<li>Higher BO → shorter, stronger bond.</li></ol>
<p class="ans">Answer: BO 2.5 > 2 > 1.5 > 1; O₂⁺, O₂, O₂⁻ paramagnetic, O₂²⁻ diamagnetic; bond length O₂⁺ &lt; O₂ &lt; O₂⁻ &lt; O₂²⁻; bond energy in the reverse order.</p></div>

<div class="wex"><p class="lab">Worked example 4 (ionisation: N₂ vs O₂)</p>
<p class="q">Removing one electron strengthens the bond in O₂ but weakens it in N₂. Explain with bond orders.</p>
<p class="sol">Solution</p>
<ol><li>O₂'s HOMO is antibonding (π*2p). Losing an antibonding electron: BO 2 → 2.5. Bond becomes stronger and shorter (121 → 112 pm).</li>
<li>N₂'s HOMO is bonding (σ2p<sub>z</sub>). Losing a bonding electron: BO 3 → 2.5. Bond becomes weaker and longer (110 → 112 pm).</li></ol>
<p class="ans">Answer: it depends on whether the HOMO is antibonding (O₂) or bonding (N₂).</p></div>

<div class="wex"><p class="lab">Worked example 5 (B₂ and C₂: proof of s-p mixing)</p>
<p class="q">Predict the magnetism of B₂ and C₂ with each energy order and decide which order is correct, given that B₂ is paramagnetic and C₂ diamagnetic.</p>
<p class="sol">Solution</p>
<ol><li>B₂ has 6 valence electrons: σ2s² σ*2s² + 2 more.</li>
<li>Mixed order: 2 electrons in π2p<sub>x</sub>, π2p<sub>y</sub> singly: paramagnetic. Unmixed: σ2p² : diamagnetic.</li>
<li>C₂ (8 valence): mixed: π2p⁴ (diamagnetic); unmixed: σ2p² π2p² (two unpaired, paramagnetic).</li>
<li>Experiment matches the mixed order for both.</li></ol>
<p class="ans">Answer: B₂ and C₂ require π2p below σ2p (s-p mixing); both have the bond orders 1 and 2 either way.</p></div>

<div class="wex"><p class="lab">Worked example 6 (existence)</p>
<p class="q">Using MO theory show that He₂ and Ne₂ do not exist but He₂⁺ and Li₂ can. Is F₂ para- or diamagnetic?</p>
<p class="sol">Solution</p>
<ol><li>He₂: σ1s² σ*1s², BO = 0. Ne₂: every bonding MO matched by a filled antibonding MO, BO = 0.</li>
<li>He₂⁺: σ1s² σ*1s¹, BO = 0.5 (weak bond). Li₂: KK σ2s², BO = 1.</li>
<li>F₂: 18 electrons, π*2p⁴, all paired, BO = 1: diamagnetic, weak bond (about 159 kJ mol⁻¹).</li></ol>
<p class="ans">Answer: BO 0 for He₂ and Ne₂ (unstable); He₂⁺ 0.5 and Li₂ 1 (exist); F₂ diamagnetic, BO 1.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Using the O₂ order for B₂, C₂, N₂ (or the N₂ order for O₂). It changes the magnetism of B₂ and C₂ and the HOMO of N₂.</li>
<li>Pairing the two π* electrons of O₂ in one orbital and calling O₂ diamagnetic (breaks Hund's rule).</li>
<li>Counting only valence electrons for one and total for the other: both $N_b$ and $N_a$ change by the same 2 for the 1s core, so either way gives the same BO, but be consistent.</li>
<li>Getting ion electron counts wrong: cations have fewer electrons (O₂⁺ = 15), anions more (O₂²⁻ = 18).</li>
<li>Drawing the π levels as one line holding four electrons. Draw two degenerate lines (π<sub>x</sub>, π<sub>y</sub>).</li>
</ul></div>

<details class="ans"><summary>Try yourself: arrange N₂, N₂⁺ and N₂⁻ by bond length</summary><p>N₂ BO 3; N₂⁺ (13 e) BO 2.5; N₂⁻ (15 e, one π* electron) BO 2.5. N₂ is shortest; N₂⁺ and N₂⁻ have equal bond order.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Bond order formula</div><div class="bk">(N<sub>b</sub> − N<sub>a</sub>)/2</div></div>
<div class="flip"><div class="fr">O₂: BO and magnetism</div><div class="bk">2; paramagnetic (two unpaired π* electrons), 2.83 BM.</div></div>
<div class="flip"><div class="fr">N₂: BO and HOMO</div><div class="bk">3; HOMO σ2p<sub>z</sub> (bonding), diamagnetic.</div></div>
<div class="flip"><div class="fr">Which molecules use the π-below-σ order?</div><div class="bk">Li₂ to N₂ (s-p mixing).</div></div>
<div class="flip"><div class="fr">He₂ bond order</div><div class="bk">0: does not exist; He₂⁺ = 0.5.</div></div>
<div class="flip"><div class="fr">Evidence for s-p mixing</div><div class="bk">B₂ paramagnetic, C₂ diamagnetic.</div></div>
<div class="flip"><div class="fr">O₂⁺, O₂, O₂⁻, O₂²⁻ bond orders</div><div class="bk">2.5, 2, 1.5, 1.</div></div>
<div class="flip"><div class="fr">F₂</div><div class="bk">BO 1, diamagnetic, weak bond.</div></div>
<div class="flip"><div class="fr">Higher bond order means</div><div class="bk">Shorter bond, larger bond energy, higher stretching frequency.</div></div>
<div class="flip"><div class="fr">Spin-only magnetic moment</div><div class="bk">√(n(n+2)) BM, n = unpaired electrons.</div></div>
</div>
`,
  quiz: [
    {q: 'Bond order of O₂ is', o: ['1', '1.5', '2', '3'], a: 2, w: 'N_b = 10, N_a = 6: (10 − 6)/2 = 2.'},
    {q: 'O₂ is paramagnetic because', o: ['It has an odd number of electrons', 'Two electrons occupy the degenerate π* orbitals singly', 'Its σ2p orbital is half filled', 'It has a triple bond'], a: 1, w: 'Hund\'s rule puts one electron in each π*2p orbital: two unpaired electrons.'},
    {q: 'The bond order of N₂ is', o: ['2', '2.5', '3', '3.5'], a: 2, w: '10 bonding, 4 antibonding: (10 − 4)/2 = 3.'},
    {q: 'The HOMO of N₂ is', o: ['π2p', 'σ2p_z', 'π*2p', 'σ*2s'], a: 1, w: 'With s-p mixing, σ2p_z lies above π2p and holds the last two electrons.'},
    {q: 'Which species does NOT exist according to MO theory?', o: ['He₂⁺', 'H₂⁺', 'He₂', 'Li₂'], a: 2, w: 'He₂ has bond order 0.'},
    {q: 'Which of these is diamagnetic?', o: ['B₂', 'O₂', 'C₂', 'O₂⁻'], a: 2, w: 'C₂ has π2p⁴ with all electrons paired (mixed order).'},
    {q: 'The bond order of O₂⁻ (superoxide) is', o: ['1', '1.5', '2', '2.5'], a: 1, w: '17 electrons, π*³: (10 − 7)/2 = 1.5.'},
    {q: 'Arrange by bond length: O₂, O₂⁺, O₂²⁻', o: ['O₂ < O₂⁺ < O₂²⁻', 'O₂⁺ < O₂ < O₂²⁻', 'O₂²⁻ < O₂ < O₂⁺', 'All equal'], a: 1, w: 'Bond orders 2.5 > 2 > 1, so lengths increase in that order.'},
    {q: 'Removing an electron from N₂ to give N₂⁺', o: ['Increases bond order to 3.5', 'Decreases bond order to 2.5', 'Leaves it at 3', 'Makes it 0'], a: 1, w: 'The electron comes from the bonding σ2p_z HOMO.'},
    {q: 'Which pair is isoelectronic and has the same bond order?', o: ['N₂ and O₂', 'O₂²⁻ and F₂', 'O₂ and F₂', 'He₂ and H₂'], a: 1, w: 'Both have 18 electrons and bond order 1.'},
    {q: 's-p mixing places π2p below σ2p_z for', o: ['O₂ and F₂', 'Li₂ to N₂', 'Only H₂', 'Ne₂'], a: 1, w: 'Small 2s-2p gap in Li to N allows σ2s-σ2p interaction.'},
    {q: 'The spin-only magnetic moment of O₂ is about', o: ['0 BM', '1.73 BM', '2.83 BM', '3.87 BM'], a: 2, w: 'n = 2: √(2 × 4) = √8 = 2.83 BM.'},
    {q: 'Bond order of B₂ and its magnetism are', o: ['1, paramagnetic', '1, diamagnetic', '2, paramagnetic', '0, diamagnetic'], a: 0, w: 'σ2s² σ*2s² π2p¹π2p¹: BO 1, two unpaired.'},
    {q: 'Spot the error: "F₂ has bond order 1 and two unpaired electrons."', o: ['No error', 'F₂ has bond order 2', 'F₂ has no unpaired electrons', 'F₂ has bond order 0'], a: 2, w: 'π*2p⁴ is full; F₂ is diamagnetic with BO 1.'},
    {q: 'How many electrons are in antibonding MOs of O₂²⁻ (count 1s too)?', o: ['6', '7', '8', '10'], a: 2, w: 'σ*1s² + σ*2s² + π*2p⁴ = 8; BO = (10 − 8)/2 = 1.'},
    {q: 'The LUMO of O₂ is', o: ['π*2p', 'σ*2p', 'σ2p', 'π2p'], a: 1, w: 'π*2p is half-filled (it is the HOMO, partly occupied); the empty level above is σ*2p.'}
  ],
  exam: [
    {q: 'Draw the molecular orbital energy diagram for O₂ and predict its bond order and magnetic property. (5 marks) [Asked in FAT F1, Nov/Dec 2025, Q7]', m: 5, ans: String.raw`<p><b>Diagram</b> (2): two O atoms (2s², 2p⁴) at the sides; MOs: σ2s, σ*2s, σ2p<sub>z</sub>, π2p<sub>x</sub> = π2p<sub>y</sub>, π*2p<sub>x</sub> = π*2p<sub>y</sub>, σ*2p<sub>z</sub> (σ2p below π2p for O₂); 12 valence electrons filled with one electron each in π*2p<sub>x</sub> and π*2p<sub>y</sub>.</p>
<p><b>Configuration</b> (1): KK σ2s² σ*2s² σ2p<sub>z</sub>² π2p<sub>x</sub>² π2p<sub>y</sub>² π*2p<sub>x</sub>¹ π*2p<sub>y</sub>¹.</p>
<p><b>Bond order</b> (1): (10 − 6)/2 = 2 (or valence: (8 − 4)/2 = 2).</p>
<p><b>Magnetism</b> (1): two unpaired electrons → paramagnetic, μ = 2.83 BM; MO theory explains what the Lewis structure cannot.</p>`},
    {q: 'Draw the MO diagrams of N₂ and O₂ side by side. Explain why the order of σ2p and π2p differs between them, and compare their bond orders, magnetic properties and HOMOs. (10 marks)', m: 10, ans: String.raw`<p><b>Diagrams</b> (4): N₂: σ2s² σ*2s² π2p⁴ σ2p² (π below σ). O₂: σ2s² σ*2s² σ2p² π2p⁴ π*2p² (σ below π).</p>
<p><b>Reason</b> (2): σ2s and σ2p<sub>z</sub> have the same symmetry; in N (small 2s-2p gap) they mix, pushing σ2p<sub>z</sub> above π2p; in O (large gap) mixing is negligible.</p>
<p><b>Comparison</b> (4): <div class="tw"><table><tr><th></th><th>N₂</th><th>O₂</th></tr><tr><td>BO</td><td>3</td><td>2</td></tr><tr><td>Unpaired</td><td>0, diamagnetic</td><td>2, paramagnetic</td></tr><tr><td>HOMO</td><td>σ2p<sub>z</sub> (bonding)</td><td>π*2p (antibonding)</td></tr><tr><td>Bond energy / length</td><td>945 kJ mol⁻¹, 110 pm</td><td>498 kJ mol⁻¹, 121 pm</td></tr></table></div></p>`},
    {q: 'Using MO theory, calculate the bond orders of O₂⁺, O₂, O₂⁻ and O₂²⁻. Arrange them in order of bond length and bond dissociation energy and predict their magnetic behaviour. (10 marks)', m: 10, ans: String.raw`<p>Electrons: 15, 16, 17, 18 (2). Configurations differ only in π*2p: 1, 2, 3, 4 electrons (2).</p>
<p>Bond orders: (10−5)/2 = 2.5; (10−6)/2 = 2; (10−7)/2 = 1.5; (10−8)/2 = 1 (3).</p>
<p>Bond length: O₂⁺ &lt; O₂ &lt; O₂⁻ &lt; O₂²⁻; bond energy: O₂⁺ &gt; O₂ &gt; O₂⁻ &gt; O₂²⁻ (2).</p>
<p>Magnetism: O₂⁺ (1 unpaired), O₂ (2), O₂⁻ (1) paramagnetic; O₂²⁻ diamagnetic (1).</p>`},
    {q: 'Explain on the basis of MO theory why He₂ does not exist whereas He₂⁺ does. Sketch both diagrams. (5 marks)', m: 5, ans: String.raw`<p>Sketch (2): 1s AOs of two He; σ1s and σ*1s MOs.</p>
<p>He₂: 4 e⁻, σ1s² σ*1s²; BO = (2−2)/2 = 0; antibonding destabilisation is slightly greater than bonding stabilisation (1 − S &lt; 1 + S), so no bond (1.5).</p>
<p>He₂⁺: 3 e⁻, σ1s² σ*1s¹; BO = 0.5; net stabilisation; paramagnetic; exists (observed in discharge) (1.5).</p>`},
    {q: 'B₂ is paramagnetic and C₂ is diamagnetic. Show how this supports s-p mixing, giving MO configurations and bond orders. (5 marks)', m: 5, ans: String.raw`<p>s-p mixing (1): σ2s and σ2p<sub>z</sub> interact for light atoms, raising σ2p<sub>z</sub> above π2p.</p>
<p>B₂ (10 e⁻) (2): mixed: KK σ2s² σ*2s² π2p<sub>x</sub>¹ π2p<sub>y</sub>¹ → 2 unpaired (paramagnetic, matches), BO 1. Unmixed would give σ2p² (diamagnetic, wrong).</p>
<p>C₂ (12 e⁻) (2): mixed: KK σ2s² σ*2s² π2p⁴ → diamagnetic (matches), BO 2. Unmixed: σ2p² π2p² → paramagnetic (wrong).</p>`},
    {q: 'Arrange N₂, N₂⁺, O₂, O₂⁺ and F₂ in increasing order of bond order and explain what happens to bond strength when an electron is removed from N₂ and from O₂. (10 marks)', m: 10, ans: String.raw`<p>Bond orders (5): F₂ 1, O₂ 2, N₂⁺ 2.5, O₂⁺ 2.5, N₂ 3. Increasing: F₂ &lt; O₂ &lt; N₂⁺ = O₂⁺ &lt; N₂ (with configurations: F₂ ...π*⁴; O₂ ...π*²; N₂⁺ ...σ2p¹; O₂⁺ ...π*¹; N₂ ...σ2p²).</p>
<p>N₂ → N₂⁺ (2.5): electron removed from the bonding HOMO σ2p<sub>z</sub>: BO falls 3 → 2.5; bond weaker and longer (110 → 112 pm) (2.5).</p>
<p>O₂ → O₂⁺ (2.5): electron removed from the antibonding HOMO π*2p: BO rises 2 → 2.5; bond stronger and shorter (121 → 112 pm) (2.5).</p>`},
    {q: 'Define bond order. How is it related to bond length, bond energy and stability? Illustrate with the second-period homonuclear diatomics Li₂ to Ne₂. (5 marks)', m: 5, ans: String.raw`<p>BO = (N<sub>b</sub> − N<sub>a</sub>)/2: the net number of bonding electron pairs (1).</p>
<p>Higher BO → shorter bond, larger dissociation energy, higher stretching frequency; BO = 0 → no stable molecule (1.5).</p>
<p>Series (2.5): Li₂ 1, Be₂ 0, B₂ 1, C₂ 2, N₂ 3, O₂ 2, F₂ 1, Ne₂ 0. Bond energy peaks at N₂ (about 945 kJ mol⁻¹) and length is shortest at N₂ (110 pm); Be₂ and Ne₂ are not stable.</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var names = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'];
    var mixed = [['σ1s', 1, 1], ['σ*1s', 0, 1], ['σ2s', 1, 1], ['σ*2s', 0, 1], ['π2p', 1, 2], ['σ2p', 1, 1], ['π*2p', 0, 2], ['σ*2p', 0, 1]];
    var normal = [['σ1s', 1, 1], ['σ*1s', 0, 1], ['σ2s', 1, 1], ['σ*2s', 0, 1], ['σ2p', 1, 1], ['π2p', 1, 2], ['π*2p', 0, 2], ['σ*2p', 0, 1]];
    function solve(Z, q) {
      var ne = 2 * Z - q, order = Z <= 7 ? mixed : normal, left = ne, nb = 0, na = 0, unp = 0, fill = [], homo = '', lumo = '';
      for (var i = 0; i < order.length; i++) {
        var o = order[i], cap = 2 * o[2], e = Math.min(left, cap); left -= e;
        if (o[1]) nb += e; else na += e;
        unp += o[2] === 1 ? (e === 1 ? 1 : 0) : (e <= 2 ? e : 4 - e);
        fill.push(e);
        if (e > 0) homo = o[0] + (e < cap ? ' (partly filled)' : ''); else if (!lumo) lumo = o[0];
      }
      return {ne: ne, order: order, fill: fill, nb: nb, na: na, unp: unp, bo: (nb - na) / 2, homo: homo, lumo: lumo || 'none in this set'};
    }
    function label(Z, q) { return names[Z] + '₂' + (q === 0 ? '' : (Math.abs(q) === 2 ? '²' : '') + (q > 0 ? '⁺' : '⁻')); }
    function draw(r, Z) {
      var show = Z <= 2 ? 2 : 8, ys = [], s = '<svg class="fig" viewBox="0 0 360 ' + (show === 2 ? 150 : 330) + '" role="img" aria-label="MO diagram">';
      var yv = Z <= 2 ? [110, 40] : [305, 280, 245, 215, 165, 140, 95, 55];
      for (var i = 0; i < show; i++) {
        var o = r.order[i], e = r.fill[i], cls = o[1] ? 's-green' : 's-red', tc = o[1] ? 't-green' : 't-red', y = yv[i];
        if (o[2] === 1) {
          s += '<line x1="140" y1="' + y + '" x2="190" y2="' + y + '" class="' + cls + '" stroke-width="3"/>';
          s += '<text x="165" y="' + (y - 3) + '" text-anchor="middle" font-size="16" class="t-acc">' + (e === 2 ? '↑↓' : e === 1 ? '↑' : '') + '</text>';
          s += '<text x="200" y="' + (y + 4) + '" font-size="12" class="' + tc + '">' + o[0] + '</text>';
        } else {
          var a = e >= 1 ? (e >= 3 ? '↑↓' : '↑') : '', b = e >= 2 ? (e >= 4 ? '↑↓' : '↑') : '';
          s += '<line x1="110" y1="' + y + '" x2="160" y2="' + y + '" class="' + cls + '" stroke-width="3"/><line x1="170" y1="' + y + '" x2="220" y2="' + y + '" class="' + cls + '" stroke-width="3"/>';
          s += '<text x="135" y="' + (y - 3) + '" text-anchor="middle" font-size="16" class="t-acc">' + a + '</text><text x="195" y="' + (y - 3) + '" text-anchor="middle" font-size="16" class="t-acc">' + b + '</text>';
          s += '<text x="230" y="' + (y + 4) + '" font-size="12" class="' + tc + '">' + o[0] + '</text>';
        }
      }
      s += '<text x="20" y="20" font-size="12" class="t-mute">energy ↑ (not to scale)</text></svg>';
      return s;
    }
    function go() {
      var Z = parseInt(g('el').value, 10), q = parseInt(g('ch').value, 10), out = g('out'), ne = 2 * Z - q;
      if (ne <= 0) { out.textContent = label(Z, q) + ' has no electrons.'; return; }
      if (ne > 20) { out.textContent = label(Z, q) + ' would need ' + ne + ' electrons, more than fit in the n = 1, 2 MOs.'; return; }
      var r = solve(Z, q), conf = [];
      for (var i = 0; i < r.order.length; i++) if (r.fill[i]) conf.push(r.order[i][0] + '<sup>' + r.fill[i] + '</sup>');
      out.innerHTML = '<p><b>' + label(Z, q) + '</b>: ' + r.ne + ' electrons; order: ' + (Z <= 2 ? '1s only' : (Z <= 7 ? 'π2p below σ2p (s-p mixing)' : 'σ2p below π2p')) + '</p>' + draw(r, Z) +
        '<p>' + conf.join(' ') + '</p><p>Bonding e⁻ = ' + r.nb + ', antibonding e⁻ = ' + r.na + ', <b>bond order = ' + r.bo + '</b>' + (r.bo <= 0 ? ' (no stable molecule)' : '') + '</p>' +
        '<p>Unpaired = ' + r.unp + ': <b>' + (r.unp ? 'paramagnetic' : 'diamagnetic') + '</b>' + (r.unp ? ', μ = ' + Math.sqrt(r.unp * (r.unp + 2)).toFixed(2) + ' BM' : '') + '. HOMO ' + r.homo + '; LUMO ' + r.lumo + '.</p>';
    }
    var pool = [[1, 1], [1, 0], [1, -1], [2, 1], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [6, -2], [7, 0], [7, 1], [7, -1], [8, 1], [8, 0], [8, -1], [8, -2], [8, 2], [9, 0], [9, 1], [10, 0]], cur = null;
    function nw() { cur = pool[Math.floor(Math.random() * pool.length)]; g('sp').textContent = label(cur[0], cur[1]); g('ans').value = ''; g('fb').textContent = 'Enter the bond order and magnetism.'; }
    function chk() {
      if (!cur) nw();
      var r = solve(cur[0], cur[1]), v = parseFloat(g('ans').value), m = g('mag').value, okB = Math.abs(v - r.bo) < 1e-6, okM = (m === 'p') === (r.unp > 0);
      g('fb').innerHTML = (okB ? '✓ bond order ' : '✗ bond order is ') + r.bo + '; ' + (okM ? '✓ ' : '✗ ') + (r.unp ? 'paramagnetic (' + r.unp + ' unpaired)' : 'diamagnetic') + '. ' + r.ne + ' electrons: N<sub>b</sub> = ' + r.nb + ', N<sub>a</sub> = ' + r.na + '.';
    }
    g('go').addEventListener('click', go); g('el').addEventListener('change', go); g('ch').addEventListener('change', go);
    g('new').addEventListener('click', nw); g('chk').addEventListener('click', chk);
    go(); nw();
  }
});

COURSE.lessons.push({
  id: 'm5-5',
  mod: 5,
  title: 'Orbital interactions in heteronuclear molecules (HF, CO, NO), HOMO-LUMO and electrostatic potential maps',
  min: 45,
  html: String.raw`
<p class="lead">When the two atoms differ, the MO diagram becomes lopsided: bonding MOs lean towards the electronegative atom, some AOs find no partner and stay non-bonding, and the frontier orbitals (HOMO and LUMO) decide reactivity. The electrostatic potential (ESP) map then shows, in red and blue, where a molecule will be attacked. Both are standard outputs of every quantum chemistry program.</p>

<h2>1. Orbital interaction: the general rules</h2>
<div class="box def"><p class="t">Orbital interaction (slides)</p><p>Orbital interaction is the interaction between atomic orbitals of different atoms as they approach, which forms molecular orbitals and, under suitable conditions, chemical bonds. It needs <b>comparable energies</b>, <b>suitable symmetry</b> and <b>effective overlap</b>. Constructive overlap gives a bonding MO (lower than the AOs); destructive overlap gives an antibonding MO (higher than the AOs). A stable bond forms when the stabilisation from bonding interactions outweighs the destabilisation from antibonding interactions.</p></div>
<div class="cards">
<div class="card2 green"><b>Two-electron interaction</b>One filled + one empty orbital (or two half-filled): both electrons drop into the bonding MO. Net stabilisation: bonds, Lewis acid-base adducts, HOMO→LUMO donation.</div>
<div class="card2 red"><b>Four-electron interaction</b>Two filled orbitals: two electrons go up into the antibonding MO, which rises more than the bonding MO falls. Net repulsion: steric repulsion, He₂, lone pair-lone pair clash.</div>
<div class="card2 blue"><b>Size of the effect</b>Stabilisation grows with overlap (|β| or S) and shrinks with the energy gap: roughly $\Delta E \approx \beta^2/|\alpha_A - \alpha_B|$ (lesson m5-3).</div>
<div class="card2 amber"><b>No partner = non-bonding</b>An AO with no partner of matching symmetry and similar energy stays at its own energy: a non-bonding MO (a lone pair).</div>
</div>

<h2>2. HF: a polar single bond and non-bonding lone pairs</h2>
<svg class="fig" viewBox="0 0 560 330" role="img" aria-label="MO diagram of HF: H 1s high, F 2p lower; sigma bonding MO below F 2p, two non-bonding F 2p lone-pair orbitals at the F 2p energy, sigma star above H 1s, F 2s non-bonding at the bottom">
<text x="80" y="20" text-anchor="middle" font-size="13" class="t-blue">H</text><text x="480" y="20" text-anchor="middle" font-size="13" class="t-purple">F</text><text x="280" y="20" text-anchor="middle" font-size="13">HF</text>
<line x1="55" y1="110" x2="105" y2="110" class="s-blue" stroke-width="3"/><text x="80" y="106" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="80" y="128" text-anchor="middle" font-size="12" class="t-blue">1s (−13.6 eV)</text>
<line x1="420" y1="180" x2="450" y2="180" class="s-purple" stroke-width="3"/><line x1="458" y1="180" x2="488" y2="180" class="s-purple" stroke-width="3"/><line x1="496" y1="180" x2="526" y2="180" class="s-purple" stroke-width="3"/>
<text x="435" y="176" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="473" y="176" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="511" y="176" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="473" y="198" text-anchor="middle" font-size="12" class="t-purple">2p (−18.7 eV)</text>
<line x1="448" y1="290" x2="498" y2="290" class="s-purple" stroke-width="3"/><text x="473" y="286" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="473" y="308" text-anchor="middle" font-size="12" class="t-purple">2s (−40 eV)</text>
<line x1="255" y1="70" x2="305" y2="70" class="s-red" stroke-width="3"/><text x="312" y="74" font-size="12" class="t-red">σ* (mostly H 1s)</text>
<line x1="225" y1="180" x2="265" y2="180" class="s-amber" stroke-width="3"/><line x1="275" y1="180" x2="315" y2="180" class="s-amber" stroke-width="3"/><text x="245" y="176" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="295" y="176" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="322" y="171" font-size="12" class="t-amber">non-bonding</text><text x="322" y="185" font-size="12" class="t-amber">F 2pₓ, 2p<tspan font-size="9" dy="3">y</tspan><tspan dy="-3"> (HOMO)</tspan></text>
<line x1="255" y1="230" x2="305" y2="230" class="s-green" stroke-width="3"/><text x="280" y="226" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="312" y="234" font-size="12" class="t-green">σ (mostly F 2p<tspan font-size="9" dy="3">z</tspan><tspan dy="-3">)</tspan></text>
<line x1="255" y1="290" x2="305" y2="290" class="s-amber" stroke-width="3"/><text x="280" y="286" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="312" y="294" font-size="12" class="t-amber">F 2s (nb)</text>
<g class="s-gray" stroke-width="1" stroke-dasharray="3 4"><line x1="105" y1="110" x2="255" y2="70"/><line x1="105" y1="110" x2="255" y2="230"/><line x1="420" y1="180" x2="305" y2="70"/><line x1="420" y1="180" x2="305" y2="230"/><line x1="420" y1="180" x2="315" y2="180"/><line x1="448" y1="290" x2="305" y2="290"/></g>
<text x="280" y="325" text-anchor="middle" font-size="12" class="t-acc">BO = (2 − 0)/2 = 1; bonding pair sits mostly on F: H(δ+)-F(δ−)</text>
</svg>
<p>Only F 2p<sub>z</sub> (along the bond) has the right symmetry and a close enough energy to mix with H 1s. F 2p<sub>x</sub> and 2p<sub>y</sub> have π symmetry and H has no π orbital, so they stay <b>non-bonding</b> (two lone pairs); F 2s is too low to mix much. The bonding σ MO is mostly F 2p<sub>z</sub>, so the shared pair sits nearer F: this is the MO picture of a <b>polar bond</b> (dipole 1.82 D).</p>

<h2>3. CO, NO and the isoelectronic series</h2>
<p>For two second-row atoms, the AOs of the more electronegative atom (O) lie lower. Bonding MOs then have more O character; antibonding MOs more C (or N) character. CO is <b>isoelectronic</b> with N₂ (14 electrons) and is drawn with the same (s-p mixed) order.</p>
<svg class="fig" viewBox="0 0 580 400" role="img" aria-label="MO diagram of CO: carbon orbitals higher on the left, oxygen orbitals lower on the right; HOMO is the sigma orbital mostly on carbon, LUMO the pi star orbital larger on carbon">
<text x="80" y="20" text-anchor="middle" font-size="13" class="t-blue">C</text><text x="500" y="20" text-anchor="middle" font-size="13" class="t-red">O (more electronegative)</text><text x="290" y="20" text-anchor="middle" font-size="13">CO</text>
<line x1="55" y1="290" x2="105" y2="290" class="s-blue" stroke-width="3"/><text x="80" y="286" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="80" y="308" text-anchor="middle" font-size="12" class="t-blue">2s</text>
<line x1="15" y1="170" x2="55" y2="170" class="s-blue" stroke-width="3"/><line x1="60" y1="170" x2="100" y2="170" class="s-blue" stroke-width="3"/><line x1="105" y1="170" x2="145" y2="170" class="s-blue" stroke-width="3"/><text x="35" y="166" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="80" y="166" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="80" y="188" text-anchor="middle" font-size="12" class="t-blue">2p</text>
<line x1="478" y1="345" x2="528" y2="345" class="s-red" stroke-width="3"/><text x="503" y="341" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="503" y="363" text-anchor="middle" font-size="12" class="t-red">2s</text>
<line x1="438" y1="215" x2="478" y2="215" class="s-red" stroke-width="3"/><line x1="483" y1="215" x2="523" y2="215" class="s-red" stroke-width="3"/><line x1="528" y1="215" x2="568" y2="215" class="s-red" stroke-width="3"/><text x="458" y="211" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="503" y="211" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="548" y="211" text-anchor="middle" font-size="16" class="t-acc">↑</text><text x="503" y="233" text-anchor="middle" font-size="12" class="t-red">2p</text>
<line x1="267" y1="365" x2="313" y2="365" class="s-green" stroke-width="3"/><text x="290" y="361" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="320" y="369" font-size="12" class="t-green">σ2s</text>
<line x1="267" y1="300" x2="313" y2="300" class="s-red" stroke-width="3"/><text x="290" y="296" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="320" y="304" font-size="12" class="t-red">σ*2s</text>
<line x1="240" y1="250" x2="286" y2="250" class="s-green" stroke-width="3"/><line x1="294" y1="250" x2="340" y2="250" class="s-green" stroke-width="3"/><text x="263" y="246" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="317" y="246" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="346" y="254" font-size="12" class="t-green">π2p</text>
<line x1="267" y1="205" x2="313" y2="205" class="s-green" stroke-width="3"/><text x="290" y="201" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="320" y="200" font-size="12" class="t-green">σ2p: HOMO,</text><text x="320" y="214" font-size="12" class="t-green">lone pair on C</text>
<line x1="240" y1="130" x2="286" y2="130" class="s-red" stroke-width="3"/><line x1="294" y1="130" x2="340" y2="130" class="s-red" stroke-width="3"/><text x="346" y="134" font-size="12" class="t-red">π*2p: LUMO, larger on C</text>
<line x1="267" y1="75" x2="313" y2="75" class="s-red" stroke-width="3"/><text x="320" y="79" font-size="12" class="t-red">σ*2p</text>
<g class="s-gray" stroke-width="1" stroke-dasharray="3 4"><line x1="105" y1="290" x2="267" y2="300"/><line x1="145" y1="170" x2="240" y2="130"/><line x1="145" y1="170" x2="240" y2="250"/><line x1="145" y1="170" x2="267" y2="205"/><line x1="478" y1="345" x2="313" y2="365"/><line x1="438" y1="215" x2="340" y2="250"/><line x1="438" y1="215" x2="340" y2="130"/></g>
<text x="290" y="394" text-anchor="middle" font-size="12" class="t-acc">10 valence e⁻: BO = (8 − 2)/2 = 3; diamagnetic</text>
</svg>
<div class="tw"><table>
<tr><th>Species</th><th>e⁻</th><th class="l">Valence configuration</th><th>BO</th><th>Unpaired</th><th>Note</th></tr>
<tr class="hl"><td>CO</td><td>14</td><td class="l">σ2s² σ*2s² π2p⁴ σ2p²</td><td>3</td><td>0</td><td class="l">113 pm; about 1072 kJ mol⁻¹, one of the strongest bonds known</td></tr>
<tr><td>CN⁻</td><td>14</td><td class="l">same as CO, N₂</td><td>3</td><td>0</td><td class="l">isoelectronic with N₂, CO, NO⁺</td></tr>
<tr><td>NO⁺</td><td>14</td><td class="l">same as CO</td><td>3</td><td>0</td><td class="l">nitrosonium; 106 pm</td></tr>
<tr><td>NO</td><td>15</td><td class="l">... π*2p¹</td><td>2.5</td><td>1</td><td class="l">stable free radical, paramagnetic; 115 pm</td></tr>
<tr><td>NO⁻</td><td>16</td><td class="l">... π*2p²</td><td>2</td><td>2</td><td class="l">paramagnetic (like O₂)</td></tr>
</table></div>
<ul>
<li><b>CO binds metals through C.</b> Its HOMO (σ2p, labelled 5σ in research papers) is concentrated on carbon, a carbon lone pair, so CO donates through C (σ-donation). Its LUMO (π*) is also larger on C and accepts d electrons from the metal (π back-bonding). This explains metal carbonyls such as Ni(CO)₄ and CO poisoning (CO binds the Fe of haemoglobin about 200 times more strongly than O₂).</li>
<li><b>NO</b> has one electron in an antibonding π* orbital (mainly on N): a radical, paramagnetic. Losing it gives NO⁺ (BO 3, shorter bond), which is why NO is easily oxidised. (Books differ on whether σ2p or π2p lies lower in NO; the bond order 2.5 and one unpaired π* electron are the same either way.)</li>
</ul>

<h2>4. Frontier orbitals: HOMO, LUMO and the gap</h2>
<div class="box formula"><p class="t">Frontier-orbital descriptors (from computed orbital energies)</p>
$$E_{gap} = E_{LUMO} - E_{HOMO}, \qquad \lambda\,(\text{nm}) \approx \frac{1240}{E_{gap}\,(\text{eV})}$$
$$I \approx -E_{HOMO}, \quad A \approx -E_{LUMO}\ \ (\text{Koopmans}), \qquad \eta = \frac{E_{LUMO} - E_{HOMO}}{2}, \quad \mu = \frac{E_{HOMO} + E_{LUMO}}{2} = -\chi, \quad \omega = \frac{\mu^2}{2\eta}$$
<p>$\eta$ = chemical hardness, $\mu$ = chemical potential ($\chi$ = electronegativity), $\omega$ = electrophilicity index; softness $S = 1/(2\eta)$ (some books use $1/\eta$).</p></div>
<div class="cards">
<div class="card2 green"><b>Large gap</b>kinetically stable, hard, unreactive, colourless (absorbs only UV), insulating.</div>
<div class="card2 amber"><b>Small gap</b>reactive, soft, polarisable, often coloured, semiconducting. Extending conjugation shrinks the gap (Hückel: ethene $2|\beta|$, butadiene $1.236|\beta|$, hexatriene $0.890|\beta|$): the UV-Vis red shift of Module 4.</div>
</div>
<p><b>Frontier orbital theory (Fukui):</b> most reactions are driven by electron flow from the HOMO of the nucleophile (donor) into the LUMO of the electrophile (acceptor); the smaller this HOMO-LUMO separation and the better the overlap, the easier the reaction. The molecular HOMO-LUMO gap is the analogue of the band gap of a solid (HOMO → top of valence band, LUMO → bottom of conduction band), which links to semiconductor screening in lesson m5-9. Your slides show the HOMO and LUMO of methane from a B3LYP/6-31G* calculation: programs plot these orbitals directly.</p>
<svg class="fig" viewBox="0 0 560 200" role="img" aria-label="Frontier orbital interaction: HOMO of nucleophile donates into LUMO of electrophile; smaller energy gap gives stronger interaction">
<text x="110" y="20" text-anchor="middle" font-size="13" class="t-blue">nucleophile</text><text x="450" y="20" text-anchor="middle" font-size="13" class="t-red">electrophile</text>
<line x1="80" y1="60" x2="140" y2="60" class="s-gray" stroke-width="3" stroke-dasharray="5 3"/><text x="110" y="52" text-anchor="middle" font-size="12" class="t-mute">LUMO</text>
<line x1="80" y1="140" x2="140" y2="140" class="s-blue" stroke-width="3"/><text x="110" y="136" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="110" y="160" text-anchor="middle" font-size="12" class="t-blue">HOMO (donor)</text>
<line x1="420" y1="100" x2="480" y2="100" class="s-red" stroke-width="3"/><text x="450" y="92" text-anchor="middle" font-size="12" class="t-red">LUMO (acceptor)</text>
<line x1="420" y1="175" x2="480" y2="175" class="s-gray" stroke-width="3"/><text x="450" y="171" text-anchor="middle" font-size="16" class="t-acc">↑↓</text><text x="450" y="194" text-anchor="middle" font-size="12" class="t-mute">HOMO</text>
<path d="M145 138 C250 120 330 108 415 101" fill="none" class="s-green" stroke-width="2.5"/><polygon points="415,101 404,96 405,107" class="d-green"/>
<text x="280" y="105" text-anchor="middle" font-size="12" class="t-green">electron flow: HOMO → LUMO</text>
<text x="280" y="150" text-anchor="middle" font-size="12" class="t-acc">smaller gap + good overlap = faster reaction</text>
</svg>

<div class="tool"><p class="tt">HOMO-LUMO descriptor calculator <span>orbital energies in eV (negative)</span></p>
<div class="row">E(HOMO) <input data-x="ho" type="number" step="0.01" value="-6.5" style="width:80px"> E(LUMO) <input data-x="lu" type="number" step="0.01" value="-1.2" style="width:80px"> <button class="btn p" data-x="go">Compute</button></div>
<div class="out" data-x="out"></div></div>

<h2>5. Electrostatic potentials and MEP maps</h2>
<div class="box def"><p class="t">Electrostatic potential (slide definition)</p><p>The electrostatic potential at a point is the work done in bringing a unit positive test charge from infinity to that point in the space around a molecule, without acceleration. It is the potential energy per unit charge at that point, and it varies through space because the charge distribution in a molecule is uneven.</p>
$$V(\mathbf r) = \sum_A \frac{Z_A}{|\mathbf r - \mathbf R_A|} - \int \frac{\rho(\mathbf r')}{|\mathbf r - \mathbf r'|}\,d\mathbf r' \quad (\text{atomic units})$$
<p>First term: positive nuclei; second: the electron cloud computed from the wavefunction. With point charges $q_i$ (in units of e) at distances $r_i$ (Å): $V = 14.40\sum_i q_i/r_i$ volts.</p></div>
<p>The ESP is mapped onto a surface of constant electron density and colour-coded: <span class="hl-r">red = negative potential, electron-rich (nucleophilic site, attacked by electrophiles and H⁺)</span>; <span class="hl-b">blue = positive potential, electron-deficient (electrophilic site, attacked by nucleophiles)</span>; green or yellow near zero.</p>
<svg class="fig" viewBox="0 0 620 230" role="img" aria-label="Sketch of electrostatic potential maps of ammonia and water: red region at the nitrogen or oxygen lone pairs, blue regions around the hydrogens, with a colour scale from red negative to blue positive">
<text x="150" y="20" text-anchor="middle" font-size="13">NH₃</text><text x="440" y="20" text-anchor="middle" font-size="13">H₂O</text>
<ellipse cx="150" cy="120" rx="95" ry="75" class="s-gray f-gray"/>
<ellipse cx="150" cy="70" rx="45" ry="30" class="d-red" opacity="0.55"/>
<circle cx="90" cy="160" r="26" class="d-blue" opacity="0.5"/><circle cx="210" cy="160" r="26" class="d-blue" opacity="0.5"/><circle cx="150" cy="178" r="22" class="d-blue" opacity="0.4"/>
<circle cx="150" cy="115" r="13" class="s-purple f-purple" stroke-width="2"/><text x="150" y="119" text-anchor="middle" font-size="12" fill="currentColor">N</text>
<text x="150" y="60" text-anchor="middle" font-size="11">lone pair</text>
<ellipse cx="440" cy="120" rx="100" ry="72" class="s-gray f-gray"/>
<ellipse cx="440" cy="72" rx="55" ry="30" class="d-red" opacity="0.6"/>
<circle cx="380" cy="160" r="28" class="d-blue" opacity="0.55"/><circle cx="500" cy="160" r="28" class="d-blue" opacity="0.55"/>
<circle cx="440" cy="115" r="13" class="s-red f-red" stroke-width="2"/><text x="440" y="119" text-anchor="middle" font-size="12" fill="currentColor">O</text>
<text x="440" y="60" text-anchor="middle" font-size="11">two lone pairs</text>
<rect x="160" y="205" width="60" height="14" class="d-red" opacity="0.6"/><rect x="220" y="205" width="60" height="14" class="d-amber" opacity="0.5"/><rect x="280" y="205" width="60" height="14" class="d-green" opacity="0.5"/><rect x="340" y="205" width="60" height="14" class="d-blue" opacity="0.6"/>
<text x="150" y="216" text-anchor="end" font-size="11" class="t-red">negative</text><text x="410" y="216" font-size="11" class="t-blue">positive</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Significance (slides)</th><th class="l">What the map tells you</th></tr>
<tr><td class="l">Charge distribution</td><td class="l">which atoms carry partial negative (red) or positive (blue) charge; polarity, dipole direction</td></tr>
<tr><td class="l">Chemical reactivity</td><td class="l">red = nucleophilic site (electrophiles and H⁺ attack there); blue = electrophilic site (nucleophiles attack there)</td></tr>
<tr><td class="l">Non-covalent interactions</td><td class="l">H-bond donors (blue H on O-H, N-H) and acceptors (red lone pairs); dipole-dipole and van der Waals contacts</td></tr>
<tr><td class="l">Drug-receptor interaction</td><td class="l">molecular recognition: complementary red and blue patches on drug and binding site</td></tr>
</table></div>

<div class="tool"><p class="tt">ESP probe (point-charge model) <span>place a test point near HF or H₂O, coordinates in Å</span></p>
<div class="row">Molecule <select data-x="mol"><option value="hf">HF (H at 0,0; F at 0.917,0; q = +0.45, −0.45)</option><option value="w">H₂O (O at 0,0; H at ±0.757, 0.586; q = −0.834, +0.417)</option></select></div>
<div class="row">x <input data-x="px" type="number" step="0.1" value="1.917" style="width:80px"> y <input data-x="py" type="number" step="0.1" value="0" style="width:80px"> <button class="btn p" data-x="pr">Probe</button></div>
<div class="out" data-x="pout"></div></div>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (CO)</p>
<p class="q">Give the MO configuration of CO, its bond order and magnetic behaviour. Why does CO bind to metals through carbon?</p>
<p class="sol">Solution</p>
<ol><li>Valence electrons $4 + 6 = 10$ (14 in all), isoelectronic with N₂: KK σ2s² σ*2s² π2p⁴ σ2p².</li>
<li>BO $= (8 - 2)/2 = 3$; all paired: diamagnetic.</li>
<li>The HOMO σ2p is concentrated on C (the less electronegative atom), so the donated lone pair comes from C; the low-lying π* LUMO, also larger on C, accepts back-donation from metal d orbitals.</li></ol>
<p class="ans">Answer: BO 3, diamagnetic; binds through C because both frontier orbitals are larger on carbon.</p></div>

<div class="wex"><p class="lab">Worked example 2 (NO family)</p>
<p class="q">Find the bond orders and magnetic behaviour of NO, NO⁺ and NO⁻ and arrange them by bond length.</p>
<p class="sol">Solution</p>
<ol><li>NO: 15 e⁻, π*¹: BO $(10-5)/2 = 2.5$, one unpaired: paramagnetic.</li>
<li>NO⁺: 14 e⁻, isoelectronic with N₂ and CO: BO 3, diamagnetic.</li>
<li>NO⁻: 16 e⁻, π*² (one in each π*, Hund): BO 2, two unpaired: paramagnetic.</li></ol>
<p class="ans">Answer: BO 3 (NO⁺) &gt; 2.5 (NO) &gt; 2 (NO⁻); bond length NO⁺ &lt; NO &lt; NO⁻.</p></div>

<div class="wex"><p class="lab">Worked example 3 (descriptors from a DFT run)</p>
<p class="q">A DFT calculation gives $E_{HOMO}$ = −6.5 eV and $E_{LUMO}$ = −1.2 eV. Find the gap, the corresponding absorption wavelength, $I$, $A$, $\eta$, $\mu$ and $\omega$.</p>
<p class="sol">Solution</p>
<ol><li>Gap $= -1.2 - (-6.5) = 5.3$ eV; $\lambda = 1240/5.3 = 234$ nm (UV, so colourless).</li>
<li>$I \approx 6.5$ eV, $A \approx 1.2$ eV.</li>
<li>$\eta = 5.3/2 = 2.65$ eV; $\mu = (-6.5 - 1.2)/2 = -3.85$ eV.</li>
<li>$\omega = \mu^2/2\eta = 14.82/5.30 = 2.80$ eV.</li></ol>
<p class="ans">Answer: gap 5.3 eV (234 nm), η = 2.65 eV, μ = −3.85 eV, ω = 2.80 eV.</p></div>

<div class="wex"><p class="lab">Worked example 4 (comparing two molecules)</p>
<p class="q">Molecule B has $E_{HOMO}$ = −7.2 eV and $E_{LUMO}$ = −2.8 eV. Compare it with the molecule in example 3: which is more reactive, and which is the better electrophile?</p>
<p class="sol">Solution</p>
<ol><li>Gap(B) = 4.4 eV (282 nm), smaller than 5.3 eV.</li>
<li>$\eta_B = 2.2$ eV (softer); $\mu_B = -5.0$ eV; $\omega_B = 25.0/4.4 = 5.68$ eV.</li></ol>
<p class="ans">Answer: B is softer and more reactive (smaller gap) and a much stronger electrophile (ω 5.68 vs 2.80 eV, lower LUMO).</p></div>

<div class="wex"><p class="lab">Worked example 5 (ESP from point charges)</p>
<p class="q">Model HF as H (+0.45e) at x = 0 and F (−0.45e) at x = 0.917 Å. Find the ESP at 1.0 Å beyond F (x = 1.917 Å) and 1.0 Å beyond H (x = −1.0 Å). Which end is red on an MEP map? Then for water (O −0.834e at the origin, H +0.417e at (±0.757, 0.586) Å) find V at (0, −1.0) Å, on the lone-pair side.</p>
<p class="sol">Solution</p>
<ol><li>Beyond F: $V = 14.40\left(\dfrac{0.45}{1.917} - \dfrac{0.45}{1.000}\right) = 14.40(0.2347 - 0.4500) = -3.10$ V.</li>
<li>Beyond H: by symmetry of the two distances, $V = +3.10$ V.</li>
<li>Water: $r_O = 1.000$ Å, $r_H = \sqrt{0.757^2 + 1.586^2} = 1.757$ Å; $V = 14.40\left(-0.834 + \dfrac{2\times0.417}{1.757}\right) = 14.40(-0.834 + 0.475) = -5.18$ V.</li></ol>
<p class="ans">Answer: −3.10 V near F (red), +3.10 V near H (blue); −5.2 V on the lone-pair side of water, where H-bond donors and H⁺ approach.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Putting CO's HOMO on oxygen because O is more electronegative. The HOMO lone pair is mostly on C.</li>
<li>Getting a negative gap: gap = E(LUMO) − E(HOMO), always positive.</li>
<li>Reading ESP colours backwards: red is negative (electron-rich), blue is positive.</li>
<li>Calling the F 2p<sub>x</sub>, 2p<sub>y</sub> orbitals of HF bonding: they have no partner of π symmetry on H and are non-bonding lone pairs.</li>
<li>Treating the orbital-energy gap as an exact excitation energy; it is an estimate (TD-DFT is better for UV-Vis).</li>
</ul></div>

<details class="ans"><summary>Try yourself: on the ESP map of formaldehyde (H₂C=O), where is it most negative and where does a nucleophile attack?</summary><p>Most negative (red) at the oxygen lone pairs, where H⁺ attaches; the carbonyl carbon is positive (blue) and is where nucleophiles attack, which is also where the C=O π* LUMO is largest.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Non-bonding MO</div><div class="bk">AO with no partner of matching symmetry or energy; stays at its own energy (lone pair).</div></div>
<div class="flip"><div class="fr">HF bond order</div><div class="bk">1; bonding σ mostly F 2p<sub>z</sub>; F 2p<sub>x</sub>, 2p<sub>y</sub> non-bonding.</div></div>
<div class="flip"><div class="fr">CO bond order, HOMO</div><div class="bk">3; HOMO σ lone pair on C.</div></div>
<div class="flip"><div class="fr">NO</div><div class="bk">15 e⁻, BO 2.5, one unpaired π* electron: radical.</div></div>
<div class="flip"><div class="fr">Isoelectronic with N₂</div><div class="bk">CO, CN⁻, NO⁺, C₂²⁻ (all BO 3).</div></div>
<div class="flip"><div class="fr">Hardness η</div><div class="bk">(E<sub>LUMO</sub> − E<sub>HOMO</sub>)/2</div></div>
<div class="flip"><div class="fr">Electrophilicity ω</div><div class="bk">μ²/2η with μ = (E<sub>HOMO</sub> + E<sub>LUMO</sub>)/2</div></div>
<div class="flip"><div class="fr">ESP definition</div><div class="bk">Work to bring a unit positive charge from infinity to the point without acceleration.</div></div>
<div class="flip"><div class="fr">MEP colours</div><div class="bk">Red negative (nucleophilic site), blue positive (electrophilic site).</div></div>
<div class="flip"><div class="fr">Four-electron interaction</div><div class="bk">Two filled orbitals: net repulsion.</div></div>
</div>
`,
  quiz: [
    {q: 'In a heteronuclear diatomic, the bonding MO has more character of', o: ['The less electronegative atom', 'The more electronegative atom', 'Both equally', 'Neither'], a: 1, w: 'The electronegative atom\'s AOs lie lower and dominate the bonding MO.'},
    {q: 'The F 2pₓ and 2p_y orbitals in HF are', o: ['Bonding', 'Antibonding', 'Non-bonding', 'Empty'], a: 2, w: 'H has no π-symmetry orbital to combine with; they remain lone pairs.'},
    {q: 'Bond order of HF from MO theory is', o: ['0.5', '1', '2', '3'], a: 1, w: 'One bonding σ pair, no antibonding electrons.'},
    {q: 'CO is isoelectronic with', o: ['O₂', 'N₂', 'NO', 'F₂'], a: 1, w: 'Both have 14 electrons and bond order 3.'},
    {q: 'CO binds to metals through carbon because', o: ['C is more electronegative', 'The HOMO lone pair is concentrated on C', 'O has no lone pairs', 'CO is paramagnetic'], a: 1, w: 'The σ HOMO is mostly a carbon lone pair; the π* LUMO is also larger on C.'},
    {q: 'NO has bond order and magnetism', o: ['3, dia', '2.5, para', '2, para', '2.5, dia'], a: 1, w: '15 electrons: one unpaired π* electron.'},
    {q: 'Which has the shortest bond?', o: ['NO⁻', 'NO', 'NO⁺', 'All equal'], a: 2, w: 'NO⁺ has bond order 3.'},
    {q: String.raw`If $E_{HOMO}$ = −6.0 eV and $E_{LUMO}$ = −2.0 eV, hardness η is`, o: ['4.0 eV', '2.0 eV', '−4.0 eV', '8.0 eV'], a: 1, w: 'η = (−2.0 − (−6.0))/2 = 2.0 eV.'},
    {q: 'A HOMO-LUMO gap of 3.1 eV corresponds to absorption near', o: ['200 nm', '400 nm', '620 nm', '1000 nm'], a: 1, w: '1240/3.1 = 400 nm.'},
    {q: 'Frontier orbital theory says reactions mainly involve', o: ['HOMO of electrophile → LUMO of nucleophile', 'HOMO of nucleophile → LUMO of electrophile', 'Core orbitals', 'Only σ* orbitals'], a: 1, w: 'The donor (nucleophile) HOMO gives electrons to the acceptor (electrophile) LUMO.'},
    {q: 'On an MEP map, red regions are', o: ['Positive, electron-poor', 'Negative, electron-rich', 'Neutral', 'Where nuclei are'], a: 1, w: 'Red = negative potential: nucleophilic sites, H-bond acceptors.'},
    {q: 'The electrostatic potential at a point is', o: ['Force on an electron there', 'Work to bring a unit positive test charge from infinity to the point', 'Electron density there', 'The orbital energy'], a: 1, w: 'Slide definition: potential energy per unit positive charge.'},
    {q: 'Where would a nucleophile attack formaldehyde?', o: ['Oxygen (red region)', 'Carbonyl carbon (blue region)', 'Hydrogen atoms only', 'Nowhere'], a: 1, w: 'Nucleophiles seek positive (blue) regions; the carbonyl C is electron-poor.'},
    {q: 'A four-electron (filled-filled) orbital interaction gives', o: ['A strong bond', 'Net repulsion', 'No change', 'A radical'], a: 1, w: 'The antibonding MO rises more than the bonding falls.'},
    {q: 'Point charges +0.5e at 2.0 Å and −0.5e at 1.0 Å from a point give V of about', o: ['+3.6 V', '−3.6 V', '−7.2 V', '0 V'], a: 1, w: 'V = 14.40(0.5/2.0 − 0.5/1.0) = 14.40(−0.25) = −3.6 V.'}
  ],
  exam: [
    {q: 'Draw the MO energy diagram of CO. Find its bond order and magnetic nature, identify the HOMO and LUMO, and explain why CO coordinates to metals through carbon. (10 marks)', m: 10, ans: String.raw`<p><b>Diagram</b> (4): C AOs higher, O AOs lower; MOs σ2s, σ*2s, π2p (×2), σ2p, π*2p (×2), σ*2p in the N₂-like order; 10 valence electrons.</p>
<p><b>Configuration and BO</b> (2): KK σ2s² σ*2s² π2p⁴ σ2p²; BO = (8 − 2)/2 = 3; all paired: diamagnetic.</p>
<p><b>HOMO and LUMO</b> (2): HOMO σ2p (5σ), mostly a carbon lone pair; LUMO π*2p, larger on C.</p>
<p><b>Binding</b> (2): σ-donation of the C lone pair to an empty metal d orbital and π back-donation from filled metal d into CO π*; both orbitals larger on C, so M-C-O bonding (metal carbonyls, CO poisoning of haemoglobin).</p>`},
    {q: 'Draw the MO diagram of HF and explain the terms bonding, antibonding and non-bonding orbitals with reference to it. Why is the H-F bond polar? (5 marks)', m: 5, ans: String.raw`<p>Diagram (2): H 1s (−13.6 eV) and F 2p (−18.7 eV); σ from H 1s + F 2p<sub>z</sub> below F 2p; σ* above H 1s; F 2p<sub>x</sub>, 2p<sub>y</sub> non-bonding at F 2p energy; F 2s non-bonding low. 8 valence electrons: F 2s², σ², nb⁴.</p>
<p>Terms (2): bonding = lower than parent AOs (σ); antibonding = higher (σ*, empty); non-bonding = AO with no symmetry/energy partner, unchanged energy (F lone pairs).</p>
<p>Polarity (1): σ is mostly F 2p<sub>z</sub> because F's AO is lower, so the bonding pair lies closer to F: H(δ+)-F(δ−), BO 1.</p>`},
    {q: 'Using MO theory, compare NO⁺, NO and NO⁻ (electrons, bond order, magnetism, bond length). Name two species isoelectronic with NO⁺. (5 marks)', m: 5, ans: String.raw`<p>NO⁺: 14 e⁻, ... π2p⁴ σ2p², BO 3, diamagnetic (1.5).</p>
<p>NO: 15 e⁻, ... π*¹, BO 2.5, paramagnetic (1.5).</p>
<p>NO⁻: 16 e⁻, ... π*², BO 2, paramagnetic (two unpaired) (1).</p>
<p>Bond length NO⁺ &lt; NO &lt; NO⁻; isoelectronic with NO⁺: N₂, CO, CN⁻ (C₂²⁻) (1).</p>`},
    {q: 'Define electrostatic potential. How are molecular electrostatic potential (MEP) maps generated and interpreted? Discuss their significance with the example of ammonia or water. (10 marks)', m: 10, ans: String.raw`<p><b>Definition</b> (2): work done to bring a unit positive test charge from infinity to a point near the molecule without acceleration; potential energy per unit charge; $V(\mathbf r) = \sum Z_A/|\mathbf r - \mathbf R_A| - \int\rho(\mathbf r')/|\mathbf r - \mathbf r'|d\mathbf r'$.</p>
<p><b>Generation</b> (2): compute the wavefunction/density (HF or DFT), evaluate V on a constant-density surface, colour-code: red negative, blue positive, green near zero.</p>
<p><b>Interpretation</b> (2): red = electron-rich, nucleophilic site, attacked by electrophiles and H⁺; blue = electron-poor, electrophilic site, attacked by nucleophiles.</p>
<p><b>Significance</b> (2): charge distribution and polarity; reactivity prediction; non-covalent interactions (H-bonding, dipole-dipole, van der Waals); drug-receptor recognition.</p>
<p><b>Example</b> (2): NH₃: red lobe at the N lone pair (base, H-bond acceptor, coordinates to metals), blue around the three H (H-bond donors). Water: red over the two O lone pairs, blue at H.</p>`},
    {q: 'A DFT calculation on a dye gives E(HOMO) = −5.40 eV and E(LUMO) = −2.90 eV. Calculate the HOMO-LUMO gap, the wavelength of the lowest absorption (estimate), ionisation energy, electron affinity, hardness, chemical potential and electrophilicity index. Is the dye coloured? (5 marks)', m: 5, ans: String.raw`<p>Gap = −2.90 − (−5.40) = 2.50 eV; λ ≈ 1240/2.50 = 496 nm (1.5).</p>
<p>I ≈ 5.40 eV, A ≈ 2.90 eV (1).</p>
<p>η = 1.25 eV; μ = (−5.40 − 2.90)/2 = −4.15 eV; ω = 4.15²/(2 × 1.25) = 17.22/2.50 = 6.89 eV (2).</p>
<p>Absorbs near 496 nm (blue-green), so it appears coloured (orange-red, the complementary colour) (0.5).</p>`},
    {q: 'State the conditions for effective orbital interaction and explain the difference between two-electron and four-electron interactions with energy diagrams. (5 marks)', m: 5, ans: String.raw`<p>Conditions (2): comparable energy, matching symmetry about the bond axis, effective overlap; stabilisation ≈ β²/gap grows with overlap and falls with gap.</p>
<p>Two-electron (1.5): filled + empty (or two singly occupied) orbitals; both electrons enter the bonding MO: net stabilisation (bond, donor-acceptor, HOMO→LUMO).</p>
<p>Four-electron (1.5): two filled orbitals; two electrons must occupy the antibonding MO, raised more than the bonding is lowered: net repulsion (He₂, steric clash). Diagrams show the two cases.</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function hl() {
      var h = parseFloat(g('ho').value), l = parseFloat(g('lu').value), out = g('out');
      if (!isFinite(h) || !isFinite(l)) { out.textContent = 'Enter both energies.'; return; }
      if (l <= h) { out.textContent = 'E(LUMO) must be above E(HOMO).'; return; }
      var gap = l - h, eta = gap / 2, mu = (h + l) / 2, om = mu * mu / (2 * eta), lam = 1240 / gap;
      out.innerHTML = 'Gap = <b>' + gap.toFixed(2) + ' eV</b> → λ ≈ ' + lam.toFixed(0) + ' nm (' + (lam < 400 ? 'UV: colourless' : lam <= 700 ? 'visible: coloured' : 'near-IR') + ')<br>I ≈ ' + (-h).toFixed(2) + ' eV, A ≈ ' + (-l).toFixed(2) + ' eV<br>η = ' + eta.toFixed(2) + ' eV, softness 1/2η = ' + (1 / (2 * eta)).toFixed(3) + ' eV⁻¹<br>μ = ' + mu.toFixed(2) + ' eV (χ = ' + (-mu).toFixed(2) + ' eV), ω = <b>' + om.toFixed(2) + ' eV</b>';
    }
    var M = {hf: [[0, 0, 0.45, 'H'], [0.917, 0, -0.45, 'F']], w: [[0, 0, -0.834, 'O'], [0.757, 0.586, 0.417, 'H'], [-0.757, 0.586, 0.417, 'H']]};
    function probe() {
      var m = M[g('mol').value], x = parseFloat(g('px').value), y = parseFloat(g('py').value), out = g('pout');
      if (!isFinite(x) || !isFinite(y)) { out.textContent = 'Enter x and y.'; return; }
      var V = 0, close = '';
      for (var i = 0; i < m.length; i++) {
        var r = Math.sqrt(Math.pow(x - m[i][0], 2) + Math.pow(y - m[i][1], 2));
        if (r < 0.5) close = m[i][3];
        V += 14.40 * m[i][2] / Math.max(r, 1e-6);
      }
      var cls = V < -0.5 ? 'red' : (V > 0.5 ? 'blue' : 'green');
      var svg = '<svg class="fig" viewBox="-3 -2.2 6 4.4" role="img" aria-label="probe position"><line x1="-3" y1="0" x2="3" y2="0" class="s-gray" stroke-width="0.01"/>';
      for (var j = 0; j < m.length; j++) svg += '<circle cx="' + m[j][0] + '" cy="' + (-m[j][1]) + '" r="0.18" class="d-' + (m[j][2] < 0 ? 'red' : 'blue') + '"/><text x="' + m[j][0] + '" y="' + (-m[j][1] - 0.25) + '" font-size="0.3" text-anchor="middle" fill="currentColor">' + m[j][3] + '</text>';
      svg += '<circle cx="' + x + '" cy="' + (-y) + '" r="0.14" class="d-' + cls + '"/></svg>';
      out.innerHTML = 'V = <b>' + V.toFixed(2) + ' V</b>: ' + (cls === 'red' ? 'negative (red, electron-rich)' : cls === 'blue' ? 'positive (blue, electron-poor)' : 'near zero (green)') + (close ? '<br>Warning: inside the ' + close + ' atom; point charges are unreliable this close.' : '') + svg;
    }
    g('go').addEventListener('click', hl); g('pr').addEventListener('click', probe); g('mol').addEventListener('change', probe);
    hl(); probe();
  }
});

COURSE.lessons.push({
  id: 'm5-6',
  mod: 5,
  title: 'Potential energy curves, surfaces and hypersurfaces',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Energy as a function of where the nuclei are is the landscape on which all of chemistry happens: valleys are stable molecules, mountain passes are transition states, and the path between them is a reaction. For a diatomic the landscape is a curve, for a triatomic a surface, for anything larger a hypersurface. "Define a PES and explain its significance" was a 7-mark question in FAT F1 Nov/Dec 2025.</p>

<div class="box exam"><p class="t">Asked in FAT F1, Nov/Dec 2025, Q12a (7 marks)</p><p>"Define a potential energy surface (PES) and explain its significance in understanding chemical reactions." Your slides also give Model Questions 5 (describe PEC/PES/hypersurface with examples) and 6 (potential energy profile for ozone → iso-ozone).</p></div>

<h2>1. Potential energy curve (PEC) of a diatomic</h2>
<div class="box def"><p class="t">Definition</p><p>A <b>potential energy curve</b> is a graph of the potential energy of a diatomic molecule as a function of the internuclear distance $r$ between the two atoms. Only one coordinate is needed, so a 2-D graph (E vs r) suffices. Example: H₂.</p></div>
<svg class="fig" viewBox="0 0 580 330" role="img" aria-label="Potential energy curve of H2: Morse curve with repulsive wall, minimum at 0.741 angstrom and depth 4.75 eV, levelling off to the dissociation limit; a harmonic parabola fits only near the minimum"><line x1="60" y1="105.2" x2="560" y2="105.2" stroke="currentColor" stroke-width="1"/><line x1="60" y1="30" x2="60" y2="290" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="290" x2="560" y2="290" stroke="currentColor" stroke-width="1.5"/><text x="555" y="310" text-anchor="end" font-size="12">internuclear distance r (Å) →</text><text x="22" y="160" font-size="12" text-anchor="middle" transform="rotate(-90 22 160)">energy (eV)</text><text x="78.0" y="304" text-anchor="middle" font-size="10" class="t-mute">0.5</text><text x="168.0" y="304" text-anchor="middle" font-size="10" class="t-mute">1</text><text x="258.0" y="304" text-anchor="middle" font-size="10" class="t-mute">1.5</text><text x="348.0" y="304" text-anchor="middle" font-size="10" class="t-mute">2</text><text x="438.0" y="304" text-anchor="middle" font-size="10" class="t-mute">2.5</text><text x="528.0" y="304" text-anchor="middle" font-size="10" class="t-mute">3</text><text x="55" y="43.0" text-anchor="end" font-size="10" class="t-mute">2</text><text x="55" y="108.2" text-anchor="end" font-size="10" class="t-mute">0</text><text x="55" y="173.4" text-anchor="end" font-size="10" class="t-mute">-2</text><text x="55" y="238.6" text-anchor="end" font-size="10" class="t-mute">-4</text><path d="M60.0 192.2 L61.3 195.0 L62.5 197.8 L63.8 200.4 L65.1 203.0 L66.4 205.6 L67.6 208.1 L68.9 210.5 L70.2 212.9 L71.5 215.2 L72.8 217.5 L74.0 219.7 L75.3 221.8 L76.6 223.9 L77.8 225.9 L79.1 227.9 L80.4 229.8 L81.7 231.6 L83.0 233.4 L84.2 235.2 L85.5 236.8 L86.8 238.5 L88.1 240.0 L89.3 241.5 L90.6 243.0 L91.9 244.3 L93.2 245.7 L94.4 246.9 L95.7 248.1 L97.0 249.3 L98.2 250.4 L99.5 251.4 L100.8 252.4 L102.1 253.3 L103.3 254.2 L104.6 255.0 L105.9 255.7 L107.2 256.4 L108.5 257.0 L109.7 257.6 L111.0 258.1 L112.3 258.5 L113.5 258.9 L114.8 259.2 L116.1 259.5 L117.4 259.7 L118.7 259.9 L119.9 260.0 L121.2 260.0 L122.5 260.0 L123.8 259.9 L125.0 259.8 L126.3 259.6 L127.6 259.3 L128.8 259.0 L130.1 258.6 L131.4 258.2 L132.7 257.7 L133.9 257.2 L135.2 256.6 L136.5 255.9 L137.8 255.2 L139.0 254.4 L140.3 253.5 L141.6 252.6 L142.9 251.7 L144.2 250.7 L145.4 249.6 L146.7 248.5 L148.0 247.3 L149.2 246.0 L150.5 244.7 L151.8 243.4 L153.1 241.9 L154.3 240.5 L155.6 238.9 L156.9 237.3 L158.2 235.7 L159.4 233.9 L160.7 232.2 L162.0 230.3 L163.3 228.4 L164.6 226.5 L165.8 224.5 L167.1 222.4 L168.4 220.3 L169.7 218.1 L170.9 215.9 L172.2 213.6 L173.5 211.2 L174.8 208.8 L176.0 206.3 L177.3 203.8 L178.6 201.2 L179.9 198.5 L181.1 195.8 L182.4 193.0 L183.7 190.2 L184.9 187.3 L186.2 184.4 L187.5 181.4 L188.8 178.3 L190.1 175.2 L191.3 172.0 L192.6 168.8 L193.9 165.5 L195.2 162.1 L196.4 158.7 L197.7 155.3 L199.0 151.7 L200.2 148.1 L201.5 144.5 L202.8 140.8 L204.1 137.0 L205.3 133.2 L206.6 129.3 L207.9 125.4 L209.2 121.4 L210.4 117.3 L211.7 113.2 L213.0 109.0" fill="none" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/><path d="M63.6 144.4 L65.9 156.4 L68.2 167.5 L70.6 177.7 L72.9 187.0 L75.2 195.6 L77.5 203.5 L79.9 210.7 L82.2 217.2 L84.5 223.1 L86.8 228.5 L89.1 233.3 L91.5 237.6 L93.8 241.4 L96.1 244.8 L98.4 247.8 L100.8 250.4 L103.1 252.6 L105.4 254.5 L107.7 256.1 L110.0 257.4 L112.4 258.4 L114.7 259.1 L117.0 259.6 L119.3 259.9 L121.6 260.0 L124.0 259.9 L126.3 259.6 L128.6 259.1 L130.9 258.5 L133.3 257.8 L135.6 256.9 L137.9 255.9 L140.2 254.8 L142.5 253.6 L144.9 252.3 L147.2 250.9 L149.5 249.4 L151.8 247.9 L154.2 246.3 L156.5 244.6 L158.8 242.9 L161.1 241.2 L163.4 239.4 L165.8 237.6 L168.1 235.8 L170.4 233.9 L172.7 232.0 L175.1 230.1 L177.4 228.2 L179.7 226.3 L182.0 224.4 L184.3 222.4 L186.7 220.5 L189.0 218.5 L191.3 216.6 L193.6 214.7 L196.0 212.8 L198.3 210.9 L200.6 209.0 L202.9 207.1 L205.2 205.2 L207.6 203.3 L209.9 201.5 L212.2 199.7 L214.5 197.9 L216.9 196.1 L219.2 194.3 L221.5 192.5 L223.8 190.8 L226.1 189.1 L228.5 187.4 L230.8 185.8 L233.1 184.1 L235.4 182.5 L237.8 180.9 L240.1 179.4 L242.4 177.8 L244.7 176.3 L247.0 174.8 L249.4 173.3 L251.7 171.9 L254.0 170.5 L256.3 169.1 L258.6 167.7 L261.0 166.3 L263.3 165.0 L265.6 163.7 L267.9 162.4 L270.3 161.2 L272.6 159.9 L274.9 158.7 L277.2 157.5 L279.5 156.4 L281.9 155.2 L284.2 154.1 L286.5 153.0 L288.8 151.9 L291.2 150.9 L293.5 149.8 L295.8 148.8 L298.1 147.8 L300.4 146.9 L302.8 145.9 L305.1 145.0 L307.4 144.1 L309.7 143.2 L312.1 142.3 L314.4 141.4 L316.7 140.6 L319.0 139.8 L321.3 139.0 L323.7 138.2 L326.0 137.4 L328.3 136.7 L330.6 135.9 L333.0 135.2 L335.3 134.5 L337.6 133.8 L339.9 133.2 L342.2 132.5 L344.6 131.9 L346.9 131.2 L349.2 130.6 L351.5 130.0 L353.9 129.4 L356.2 128.9 L358.5 128.3 L360.8 127.7 L363.1 127.2 L365.5 126.7 L367.8 126.2 L370.1 125.7 L372.4 125.2 L374.7 124.7 L377.1 124.2 L379.4 123.8 L381.7 123.3 L384.0 122.9 L386.4 122.5 L388.7 122.1 L391.0 121.7 L393.3 121.3 L395.6 120.9 L398.0 120.5 L400.3 120.1 L402.6 119.8 L404.9 119.4 L407.3 119.1 L409.6 118.7 L411.9 118.4 L414.2 118.1 L416.5 117.8 L418.9 117.5 L421.2 117.2 L423.5 116.9 L425.8 116.6 L428.2 116.3 L430.5 116.1 L432.8 115.8 L435.1 115.5 L437.4 115.3 L439.8 115.0 L442.1 114.8 L444.4 114.6 L446.7 114.3 L449.1 114.1 L451.4 113.9 L453.7 113.7 L456.0 113.5 L458.3 113.3 L460.7 113.1 L463.0 112.9 L465.3 112.7 L467.6 112.5 L469.9 112.3 L472.3 112.2 L474.6 112.0 L476.9 111.8 L479.2 111.7 L481.6 111.5 L483.9 111.3 L486.2 111.2 L488.5 111.0 L490.8 110.9 L493.2 110.8 L495.5 110.6 L497.8 110.5 L500.1 110.4 L502.5 110.2 L504.8 110.1 L507.1 110.0 L509.4 109.9 L511.7 109.8 L514.1 109.6 L516.4 109.5 L518.7 109.4 L521.0 109.3 L523.4 109.2 L525.7 109.1 L528.0 109.0" fill="none" class="s-blue" stroke-width="3"/><line x1="101.5" y1="251.1" x2="146.8" y2="251.1" class="s-green" stroke-width="2"/><text x="152.8" y="255.1" font-size="11" class="t-green">v = 0 (ZPE 0.27 eV)</text><line x1="330.0" y1="105.2" x2="330.0" y2="260.0" class="s-red" stroke-width="1.5"/><line x1="121.4" y1="260.0" x2="370.0" y2="260.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="336.0" y="189.9" font-size="12" class="t-red">Dₑ = 4.75 eV</text><line x1="402.0" y1="105.2" x2="402.0" y2="251.1" class="s-amber" stroke-width="1.5"/><line x1="146.8" y1="251.1" x2="407.0" y2="251.1" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="408.0" y="150.8" font-size="12" class="t-amber">D₀ = 4.48 eV</text><circle cx="121.4" cy="260.0" r="4" class="d-acc"/><text x="113.4" y="278.0" font-size="11" class="t-acc">rₑ = 0.741 Å</text><text x="86.0" y="66.1" font-size="12" class="t-purple">repulsive wall</text><text x="267.0" y="210.0" font-size="12" class="t-blue">attractive region</text><text x="366.0" y="97.2" font-size="12" class="t-teal">dissociation limit (H + H)</text><text x="173.4" y="53.0" font-size="11" class="t-mute">harmonic ½k(r − rₑ)²</text></svg>
<div class="cards">
<div class="card2 blue"><b>Features</b><ul><li><b>Minimum</b> at the equilibrium bond distance $r_e$: the most stable configuration.</li><li><b>Repulsive region</b> ($r \lt r_e$): nuclear-nuclear and electron-electron repulsion, a steep wall.</li><li><b>Attractive region</b> ($r \gt r_e$): bonding pulls the atoms back.</li><li><b>Dissociation limit</b>: at large $r$ the atoms no longer interact; well depth = dissociation energy.</li></ul></div>
<div class="card2 green"><b>Importance</b><ul><li>Chemical bonding: depth and position give bond strength and length.</li><li>Vibrational motion of diatomics (curvature = force constant).</li><li>Molecular (diatom) stability: a well means a bound molecule; no well means none (He₂).</li><li>Spectroscopic transitions: vibrational levels sit inside the well.</li></ul></div>
</div>
<div class="box formula"><p class="t">Harmonic and Morse curves</p>
$$\text{Harmonic: } V = \tfrac12 k(r - r_e)^2 \qquad \text{Morse: } V = D_e\left[1 - e^{-a(r - r_e)}\right]^2, \quad k = 2D_ea^2$$
$$\tilde\nu = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}}, \quad \mu = \frac{m_1m_2}{m_1 + m_2}, \quad \text{ZPE} = \tfrac12hc\tilde\nu, \quad D_0 = D_e - \text{ZPE}$$
<p>Units: 1 eV Å⁻² = 16.02 N m⁻¹; $c$ = 2.998 × 10¹⁰ cm s⁻¹; 1 amu = 1.6605 × 10⁻²⁷ kg; 1 eV = 96.485 kJ mol⁻¹.</p></div>
<p>Your slides compare the harmonic approximation with the exact PEC: <span class="hl-y">all real bonds are anharmonic, and chemistry exists because of anharmonicity</span>. A parabola never levels off, so a harmonic bond could never break; the real curve flattens to the dissociation limit. The parabola is a good description only near the minimum, which is why frequency calculations (lesson m5-7) use it there.</p>
<p>A molecule cannot sit at the very bottom of the well: its lowest vibrational level is a <b>zero-point energy</b> above it. So the measured bond dissociation energy is $D_0 = D_e - \text{ZPE}$, slightly less than the well depth $D_e$.</p>

<h2>2. From curve to surface to hypersurface</h2>
<div class="box def"><p class="t">Potential energy surface (slides)</p><p>A PES is a multidimensional surface that gives the potential energy of a molecular system as a function of its nuclear coordinates: $$E = f(R_1, R_2, R_3, \ldots, R_N)$$ It is built from the Born-Oppenheimer approximation: solve the electronic Schrödinger equation at many fixed nuclear arrangements. Think of a landscape of hills and valleys, with height = energy.</p></div>
<div class="steps">
<div class="st"><b>Counting coordinates.</b> N atoms have 3N coordinates. 3 describe translation of the whole molecule and 3 its rotation (only 2 for a linear molecule); these do not change the energy. The remaining <b>3N − 6</b> (non-linear) or <b>3N − 5</b> (linear) internal coordinates are the vibrations, and the PES is a function of these.</div>
<div class="st"><b>H₂ (diatomic):</b> 3(2) − 5 = 1 coordinate (bond length) → a <b>curve</b>, plotted on a 2-D graph. A PEC is a special (limiting) case of a PES.</div>
<div class="st"><b>H₂O (triatomic):</b> 3(3) − 6 = 3 coordinates. Your slide keeps both O-H lengths equal: 1 bond length + 1 bond angle = 2 parameters → a 2-D object that needs a <b>3-D graph</b> (two coordinates + energy): a true <b>surface</b>.</div>
<div class="st"><b>HOF:</b> O-H length, O-F length and H-O-F angle = 3 parameters → a <b>4-D graph</b>, which cannot be drawn: a <b>potential energy hypersurface</b>. In general $E = f(q_1, q_2, \ldots, q_n)$ needs $n + 1$ dimensions.</div>
<div class="st"><b>Ozone (slide):</b> non-linear, 3(3) − 6 = 3 vibrational degrees of freedom. Keeping one O-O distance fixed (or both equal) leaves 2 coordinates, so the PES can be drawn as a surface; the slide plots energy against a reaction coordinate.</div>
</div>

<h2>3. Features of a PES and why we need it</h2>
<svg class="fig" viewBox="0 0 560 300" role="img" aria-label="Contour diagram of a model potential energy surface with a reactant minimum, a deeper product minimum, a saddle point (transition state) between them and the minimum energy path">
<text x="280" y="18" text-anchor="middle" font-size="13" class="t-acc">contour map of E(q₁, q₂): each line joins points of equal energy</text>
<g fill="none" stroke-width="1.5">
<ellipse cx="150" cy="170" rx="95" ry="70" transform="rotate(-15 150 170)" class="s-blue"/>
<ellipse cx="150" cy="170" rx="62" ry="45" transform="rotate(-15 150 170)" class="s-blue"/>
<ellipse cx="150" cy="170" rx="30" ry="21" transform="rotate(-15 150 170)" class="s-blue"/>
<ellipse cx="415" cy="140" rx="110" ry="85" transform="rotate(10 415 140)" class="s-green"/>
<ellipse cx="415" cy="140" rx="75" ry="58" transform="rotate(10 415 140)" class="s-green"/>
<ellipse cx="415" cy="140" rx="42" ry="32" transform="rotate(10 415 140)" class="s-green"/>
<ellipse cx="415" cy="140" rx="14" ry="10" transform="rotate(10 415 140)" class="s-green"/>
<path d="M265 60 Q290 150 265 250" class="s-gray" stroke-dasharray="4 3"/>
<path d="M318 60 Q292 150 318 250" class="s-gray" stroke-dasharray="4 3"/>
</g>
<path d="M150 170 C200 150 250 152 291 152 C330 152 370 145 415 140" fill="none" class="s-red" stroke-width="3" stroke-dasharray="7 4"/>
<circle cx="150" cy="170" r="6" class="d-blue"/><text x="150" y="200" text-anchor="middle" font-size="12" class="t-blue">reactant (local minimum)</text>
<circle cx="415" cy="140" r="6" class="d-green"/><text x="415" y="250" text-anchor="middle" font-size="12" class="t-green">product (global minimum)</text>
<circle cx="291" cy="152" r="7" class="d-amber"/><text x="291" y="282" text-anchor="middle" font-size="12" class="t-amber">saddle point = transition state</text><line x1="291" y1="160" x2="291" y2="268" class="s-amber" stroke-width="1"/>
<text x="300" y="138" font-size="12" class="t-red">MEP</text>
<text x="40" y="290" font-size="11" class="t-mute">q₁, q₂ = two internal coordinates (e.g. two bond lengths)</text>
</svg>
<div class="tw"><table>
<tr><th class="l">Feature (slides)</th><th class="l">Meaning</th><th class="l">Chemistry</th></tr>
<tr><td class="l g">Global minimum</td><td class="l">lowest point on the whole surface</td><td class="l">most stable structure (isomer, conformer)</td></tr>
<tr><td class="l b">Local minima</td><td class="l">valleys higher than the global minimum</td><td class="l">less stable isomers, conformers, reaction intermediates</td></tr>
<tr><td class="l y">Saddle point</td><td class="l">maximum along one direction, minimum along all others (a mountain pass)</td><td class="l">transition state (TS)</td></tr>
<tr><td class="l r">Reaction pathway / minimum energy path (MEP)</td><td class="l">lowest-energy route from one minimum through a saddle to another</td><td class="l">the reaction mechanism</td></tr>
<tr><td class="l">Energy barrier</td><td class="l">height of the saddle above the starting minimum</td><td class="l">activation energy, hence rate</td></tr>
<tr><td class="l">Surface curvature</td><td class="l">second derivatives (Hessian)</td><td class="l">vibrational frequencies; distinguishes minimum from TS</td></tr>
</table></div>
<p><b>Why we need it (slides):</b> to understand how energy changes with atom positions; to identify transition states and intermediates; to predict reaction rates (barrier heights); to find the most stable configuration; to follow energy pathways; for analysis of molecular stability, spectroscopic analysis, molecular dynamics simulations, drug design and materials science.</p>
<p><b>Contour diagrams</b> (slides: NO₂ and H₂O): a 2-D drawing of a 3-D surface, like a map with height lines. Closed rings around a point mark a minimum (the equilibrium structure); lines that cross in an X shape mark a saddle point.</p>

<h2>4. Ozone to iso-ozone: a potential energy profile (Model Question 6)</h2>
<svg class="fig" viewBox="0 0 560 280" role="img" aria-label="Energy profile for open ozone converting to cyclic iso-ozone: open ozone is lowest, a transition state lies higher, and cyclic ozone is a local minimum about 1.3 eV above open ozone">
<line x1="50" y1="250" x2="540" y2="250" stroke="currentColor" stroke-width="1.5"/><line x1="50" y1="250" x2="50" y2="30" stroke="currentColor" stroke-width="1.5"/>
<text x="295" y="272" text-anchor="middle" font-size="12">reaction coordinate (O-O-O bond angle closing: 117° → 60°)</text>
<text x="24" y="140" font-size="12" text-anchor="middle" transform="rotate(-90 24 140)">energy</text>
<path d="M70 215 C110 215 120 205 150 200 C210 185 240 60 290 60 C330 60 360 130 400 140 C430 145 460 140 500 135" fill="none" class="s-blue" stroke-width="3"/>
<circle cx="130" cy="207" r="5" class="d-green"/><text x="130" y="232" text-anchor="middle" font-size="12" class="t-green">open ozone (global min)</text><text x="130" y="246" text-anchor="middle" font-size="10" class="t-mute">C₂ᵥ, ∠ 117°, O-O 1.28 Å</text>
<circle cx="290" cy="60" r="6" class="d-amber"/><text x="290" y="48" text-anchor="middle" font-size="12" class="t-amber">transition state (saddle)</text>
<circle cx="440" cy="142" r="5" class="d-purple"/><text x="455" y="120" text-anchor="middle" font-size="12" class="t-purple">iso-ozone (ring, local min)</text><text x="455" y="170" text-anchor="middle" font-size="10" class="t-mute">D₃ₕ, equilateral, ∠ 60°</text>
<line x1="520" y1="207" x2="520" y2="142" class="s-red" stroke-width="1.5"/><line x1="130" y1="207" x2="525" y2="207" class="s-gray" stroke-dasharray="3 3"/><text x="526" y="182" font-size="11" class="t-red">≈1.3 eV</text>
<line x1="200" y1="207" x2="200" y2="62" class="s-amber" stroke-width="1.5"/><line x1="200" y1="60" x2="290" y2="60" class="s-gray" stroke-dasharray="3 3"/><text x="194" y="140" font-size="11" text-anchor="end" class="t-amber">Eₐ</text>
</svg>
<p>How a computational chemist would build this profile: (1) optimise open ozone and ring ozone (both minima; frequency check: no imaginary frequency); (2) scan the O-O-O angle (or locate the TS directly) and confirm the TS has exactly one imaginary frequency; (3) plot energy along the reaction coordinate and read $\Delta E$ and $E_a$. High-level calculations place ring ozone roughly 1.3 eV (about 125 kJ mol⁻¹) above open ozone, so iso-ozone is a metastable local minimum that has never been isolated in bulk.</p>

<div class="tool"><p class="tt">Morse curve explorer <span>change the bond parameters and see the curve</span></p>
<div class="row">Preset <select data-x="pre"><option value="h2">H₂</option><option value="d2">D₂ (same curve, heavier)</option><option value="hcl">H³⁵Cl</option></select></div>
<div class="row">Dₑ (eV) <input data-x="de" type="number" step="0.01" value="4.75" style="width:70px"> a (Å⁻¹) <input data-x="a" type="number" step="0.01" value="1.94" style="width:70px"> rₑ (Å) <input data-x="re" type="number" step="0.001" value="0.741" style="width:70px"> m₁ <input data-x="m1" type="number" step="0.001" value="1.008" style="width:70px"> m₂ <input data-x="m2" type="number" step="0.001" value="1.008" style="width:70px"> amu</div>
<div class="row">Energy at r = <input data-x="r" type="number" step="0.05" value="1.2" style="width:70px"> Å <button class="btn p" data-x="go">Compute and draw</button></div>
<div class="out" data-x="out"></div></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (dimensions of the PES, from your class slides)</p>
<p class="q">How many internal coordinates define the PES of H₂, H₂O, HOF, O₃, CO₂ and CH₄? Which give a curve, a surface or a hypersurface?</p>
<p class="sol">Solution</p>
<ol><li>H₂ (linear): 3(2) − 5 = 1 → curve (2-D graph).</li>
<li>H₂O: 3(3) − 6 = 3; with equal O-H lengths, 2 → surface (3-D graph). Full PES is a hypersurface.</li>
<li>HOF: 3 (O-H, O-F, angle) → hypersurface (4-D graph). O₃: 3 (2 if one O-O fixed).</li>
<li>CO₂ (linear): 3(3) − 5 = 4 → hypersurface. CH₄: 3(5) − 6 = 9 → hypersurface (10-D).</li></ol>
<p class="ans">Answer: 1, 3 (2), 3, 3, 4, 9 coordinates; only H₂ gives a curve.</p></div>

<div class="wex"><p class="lab">Worked example 2 (Morse curve of H₂)</p>
<p class="q">For H₂, $D_e$ = 4.75 eV, $a$ = 1.94 Å⁻¹, $r_e$ = 0.741 Å, $m_H$ = 1.008 amu. Find the force constant, harmonic wavenumber, zero-point energy and $D_0$.</p>
<p class="sol">Solution</p>
<ol><li>$k = 2D_ea^2 = 2(4.75)(1.94)^2 = 35.75$ eV Å⁻² $= 35.75\times16.02 = 573$ N m⁻¹.</li>
<li>$\mu = 1.008/2 = 0.504$ amu $= 8.37\times10^{-28}$ kg.</li>
<li>$\tilde\nu = \dfrac{1}{2\pi c}\sqrt{k/\mu} = \dfrac{\sqrt{573/8.37\times10^{-28}}}{2\pi(2.998\times10^{10})} = 4392$ cm⁻¹.</li>
<li>ZPE $= \tfrac12hc\tilde\nu = 0.272$ eV; $D_0 = 4.75 - 0.27 = 4.48$ eV (432 kJ mol⁻¹).</li></ol>
<p class="ans">Answer: k ≈ 573 N m⁻¹, ν̃ ≈ 4390 cm⁻¹, ZPE ≈ 0.27 eV, D₀ ≈ 4.48 eV (the experimental value is 4.48 eV).</p></div>

<div class="wex"><p class="lab">Worked example 3 (harmonic vs Morse: where the parabola fails)</p>
<p class="q">Using the H₂ parameters, compare the Morse and harmonic energies (relative to the minimum) at r = 0.6, 0.9 and 1.5 Å.</p>
<p class="sol">Solution</p>
<ol><li>r = 0.6 Å: Morse $4.75(1 - e^{1.94\times0.141})^2 = 0.47$ eV; harmonic $\tfrac12(35.75)(0.141)^2 = 0.36$ eV.</li>
<li>r = 0.9 Å: Morse 0.33 eV; harmonic 0.45 eV.</li>
<li>r = 1.5 Å: Morse 2.82 eV; harmonic 10.3 eV (far too high: the real curve is flattening towards 4.75 eV).</li></ol>
<p class="ans">Answer: close near r<sub>e</sub>; the Morse wall is steeper at short r and much softer at long r. Only the anharmonic curve allows the bond to break.</p></div>

<div class="wex"><p class="lab">Worked example 4 (isotopes share one PES)</p>
<p class="q">D₂ has the same PES as H₂ (Born-Oppenheimer: the electrons do not know the nuclear mass). With $m_D$ = 2.014 amu, find $\tilde\nu$, ZPE and $D_0$ for D₂. Which molecule needs more energy to dissociate?</p>
<p class="sol">Solution</p>
<ol><li>Same $k$ = 573 N m⁻¹; $\mu$ = 1.007 amu (about twice H₂).</li>
<li>$\tilde\nu_{D_2} = 4392/\sqrt{2} \approx 3107$ cm⁻¹; ZPE = 0.193 eV.</li>
<li>$D_0 = 4.75 - 0.19 = 4.56$ eV.</li></ol>
<p class="ans">Answer: D₂: 3107 cm⁻¹, ZPE 0.19 eV, D₀ 4.56 eV, larger than H₂ (4.48 eV) because D₂ sits lower in the same well.</p></div>

<div class="wex"><p class="lab">Worked example 5 (reading a computed scan)</p>
<p class="q">A scan of a diatomic gives E (eV, relative to separated atoms): r = 0.9 Å: +1.20; 1.0: −1.80; 1.1: −2.95; 1.2: −3.10; 1.3: −2.80; 1.6: −1.60; 2.5: −0.20; 4.0: 0.00. Estimate $r_e$ and $D_e$ and label the regions.</p>
<p class="sol">Solution</p>
<ol><li>Lowest point at about r = 1.2 Å, E = −3.10 eV: $r_e$ ≈ 1.2 Å.</li>
<li>Dissociation limit is 0 eV, so $D_e$ ≈ 3.10 eV (about 299 kJ mol⁻¹).</li>
<li>r &lt; 1.2 Å: repulsive region (energy rises steeply, positive by 0.9 Å); r &gt; 1.2 Å: attractive region rising gently to the limit at 4 Å.</li></ol>
<p class="ans">Answer: r<sub>e</sub> ≈ 1.2 Å, D<sub>e</sub> ≈ 3.1 eV; a finer scan near the minimum (or a geometry optimisation) would pin these down.</p></div>

<div class="box danger"><p class="t">Slide check</p><p>The intermediate/TS table on your slides says a transition state "lies at an energy maximum". It is a maximum <b>only along the reaction coordinate</b>; along every other direction it is a minimum. That is why it is a <b>saddle point</b> (first-order saddle), not a hilltop.</p></div>
<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Calling the PEC a PES "of 2 dimensions" for H₂: H₂ has 1 coordinate; the graph is 2-D only because energy is the second axis.</li>
<li>Using 3N − 6 for linear molecules (CO₂, H₂, HCN): use 3N − 5.</li>
<li>Confusing $D_e$ (from the bottom of the well) with $D_0$ (from the zero-point level, the measured value).</li>
<li>Drawing the dissociation limit below the minimum, or the repulsive wall on the right side.</li>
<li>Thinking the harmonic parabola describes bond breaking. It never levels off.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">PEC</div><div class="bk">Energy of a diatomic vs internuclear distance; 1 coordinate, 2-D graph.</div></div>
<div class="flip"><div class="fr">PES</div><div class="bk">Energy as a function of nuclear coordinates, E = f(R₁, ..., R<sub>N</sub>); 3N − 6 (3N − 5) internal coordinates.</div></div>
<div class="flip"><div class="fr">Hypersurface</div><div class="bk">PES with 3 or more coordinates (needs 4-D or higher graph), e.g. HOF.</div></div>
<div class="flip"><div class="fr">Saddle point</div><div class="bk">Max along the reaction coordinate, min along all others: transition state.</div></div>
<div class="flip"><div class="fr">MEP</div><div class="bk">Minimum energy path: lowest route between minima through the saddle.</div></div>
<div class="flip"><div class="fr">D₀ vs Dₑ</div><div class="bk">D₀ = Dₑ − ZPE.</div></div>
<div class="flip"><div class="fr">Morse potential</div><div class="bk">Dₑ[1 − e<sup>−a(r−rₑ)</sup>]²; k = 2Dₑa².</div></div>
<div class="flip"><div class="fr">Contour diagram</div><div class="bk">2-D map of a 3-D surface; rings = minima, X-crossing = saddle.</div></div>
<div class="flip"><div class="fr">Why anharmonicity matters</div><div class="bk">Real curves level off, so bonds can break: "chemistry exists due to anharmonicity".</div></div>
</div>
`,
  quiz: [
    {q: 'A potential energy curve plots the energy of a diatomic against', o: ['Time', 'Internuclear distance', 'Temperature', 'Bond angle'], a: 1, w: 'One coordinate, r, is enough for a diatomic.'},
    {q: 'The minimum of a PEC corresponds to', o: ['The dissociation limit', 'The equilibrium bond length', 'The transition state', 'Zero energy'], a: 1, w: 'r_e is where the energy is lowest: the most stable configuration.'},
    {q: 'At very short r, the energy rises steeply because of', o: ['Bond formation', 'Nuclear and electron repulsion', 'Zero-point energy', 'Dissociation'], a: 1, w: 'This is the repulsive region.'},
    {q: 'D₀ (measured dissociation energy) equals', o: ['Dₑ + ZPE', 'Dₑ − ZPE', 'ZPE', '2Dₑ'], a: 1, w: 'The molecule dissociates from its zero-point level, not from the well bottom.'},
    {q: 'How many internal coordinates define the PES of H₂O?', o: ['1', '2', '3', '9'], a: 2, w: '3N − 6 = 3 (two O-H lengths and the angle).'},
    {q: 'The PES of HOF (O-H, O-F, angle) requires a graph of', o: ['2 dimensions', '3 dimensions', '4 dimensions', '9 dimensions'], a: 2, w: 'Three coordinates plus energy: a hypersurface.'},
    {q: 'CO₂ (linear) has how many vibrational coordinates?', o: ['3', '4', '5', '6'], a: 1, w: '3N − 5 = 9 − 5 = 4.'},
    {q: 'A transition state on a PES is', o: ['A global minimum', 'A local minimum', 'A first-order saddle point', 'Any maximum'], a: 2, w: 'Maximum along the reaction coordinate, minimum in all other directions.'},
    {q: 'A reaction intermediate on a PES is', o: ['A saddle point', 'A local minimum', 'The dissociation limit', 'A hilltop'], a: 1, w: 'It sits in a valley, higher than the global minimum.'},
    {q: 'In a contour diagram, closed rings of contour lines around a point indicate', o: ['A saddle point', 'A minimum', 'The dissociation limit', 'Zero energy'], a: 1, w: 'Rings encircle a valley floor (or a peak); on a PES map they mark minima such as equilibrium structures.'},
    {q: 'For a Morse potential, the force constant k equals', o: ['Dₑa', '2Dₑa²', 'Dₑ/a²', 'a²/2Dₑ'], a: 1, w: 'The second derivative at rₑ is 2Dₑa².'},
    {q: 'Why does a harmonic potential fail to describe bond breaking?', o: ['It has no minimum', 'It rises forever and never reaches a dissociation limit', 'It is too flat', 'It ignores nuclei'], a: 1, w: 'Only an anharmonic curve levels off.'},
    {q: 'H₂ and D₂ have', o: ['Different PES', 'The same PES but different vibrational levels', 'The same frequency', 'The same D₀'], a: 1, w: 'Born-Oppenheimer: same electronic energy curve; heavier D lowers ν̃ and ZPE.'},
    {q: 'The ozone → iso-ozone profile shows iso-ozone as', o: ['The global minimum', 'A local minimum higher in energy', 'A transition state', 'A dissociation product'], a: 1, w: 'Ring ozone is a metastable minimum about 1.3 eV above open ozone.'},
    {q: 'Which is NOT a use of a PES listed on your slides?', o: ['Identifying transition states', 'Predicting reaction rates', 'Finding the most stable configuration', 'Measuring the melting point directly'], a: 3, w: 'PES uses: TS, intermediates, rates, stable structures, pathways, spectroscopy, MD, design.'}
  ],
  exam: [
    {q: 'Define a potential energy surface (PES) and explain its significance in understanding chemical reactions. (7 marks) [Asked in FAT F1, Nov/Dec 2025, Q12a]', m: 7, ans: String.raw`<p><b>Definition</b> (2): a multidimensional surface giving the potential energy of a molecular system as a function of nuclear coordinates, $E = f(R_1, \ldots, R_N)$; obtained by solving the electronic Schrödinger equation at fixed nuclear positions (Born-Oppenheimer); 3N − 6 (3N − 5 linear) internal coordinates.</p>
<p><b>Features</b> (2) with a sketch (contour or profile): global and local minima (stable molecules, intermediates), first-order saddle points (transition states), minimum energy path (reaction pathway), energy barrier, curvature.</p>
<p><b>Significance</b> (3): shows how energy changes as atoms move; locates reactants, products, intermediates and TS, so the mechanism; barrier height gives activation energy and rate (Arrhenius/Eyring); finds the most stable structure; curvature gives vibrational frequencies and IR spectra; basis of molecular dynamics, catalyst and drug design.</p>`},
    {q: 'Describe a potential energy curve, surface and hypersurface with suitable examples. (10 marks) [Model Question 5]', m: 10, ans: String.raw`<p><b>PEC</b> (3): energy of a diatomic vs internuclear distance; example H₂; one coordinate, 2-D graph; sketch showing repulsive wall, minimum at r<sub>e</sub>, attractive region, dissociation limit, D<sub>e</sub>, D₀, ZPE.</p>
<p><b>PES</b> (3): energy as a function of two internal coordinates: e.g. H₂O with equal O-H lengths (bond length + angle) needs a 3-D plot; contour diagram as a 2-D map; ozone with one O-O fixed.</p>
<p><b>Hypersurface</b> (2): three or more coordinates: HOF (O-H, O-F, H-O-F angle) needs a 4-D graph; in general $E = f(q_1 \ldots q_n)$ with $n = 3N - 6$.</p>
<p><b>Relation</b> (2): PEC is the limiting case of a PES; the dimensionality grows with atoms; only cuts or contour maps can be drawn for large molecules.</p>`},
    {q: 'Draw a labelled potential energy curve for a diatomic molecule. Mark rₑ, Dₑ, D₀ and the zero-point level. Explain why real bonds are anharmonic and why this matters. (5 marks)', m: 5, ans: String.raw`<p>Sketch (2): steep repulsive wall at small r, minimum at r<sub>e</sub>, curve rising and levelling at the dissociation limit; D<sub>e</sub> from the well bottom to the limit; v = 0 level a ZPE above the bottom; D₀ from v = 0 to the limit.</p>
<p>Anharmonicity (2): the harmonic parabola $\tfrac12k(r - r_e)^2$ fits only near r<sub>e</sub>; the real (Morse-like) curve is steeper at short r and flattens at long r.</p>
<p>Importance (1): only a curve that levels off allows dissociation: "chemistry exists due to anharmonicity"; also gives overtones and decreasing level spacing.</p>`},
    {q: 'For HCl, Dₑ = 4.62 eV, a = 1.867 Å⁻¹, rₑ = 1.275 Å, m(H) = 1.008 amu, m(Cl) = 34.97 amu. Calculate (a) the force constant in N m⁻¹, (b) the harmonic vibrational wavenumber, (c) the zero-point energy and D₀. (10 marks)', m: 10, ans: String.raw`<p>(a) $k = 2D_ea^2 = 2(4.62)(1.867)^2 = 32.21$ eV Å⁻² $= 32.21\times16.02 = 516$ N m⁻¹ (3).</p>
<p>(b) $\mu = 1.008\times34.97/35.978 = 0.9798$ amu $= 1.627\times10^{-27}$ kg; $\tilde\nu = \sqrt{516/1.627\times10^{-27}}/(2\pi\times2.998\times10^{10}) = 2990$ cm⁻¹ (4).</p>
<p>(c) ZPE $= \tfrac12hc\tilde\nu = 0.5\times6.626\times10^{-34}\times2.998\times10^{10}\times2990 = 2.97\times10^{-20}$ J $= 0.185$ eV; $D_0 = 4.62 - 0.19 = 4.43$ eV (3).</p>`},
    {q: 'Determine (sketch and explain) the potential energy profile for the conversion of ozone into iso-ozone. How would computational chemistry be used to obtain it? (10 marks) [Model Question 6]', m: 10, ans: String.raw`<p><b>Species</b> (2): open ozone (C₂ᵥ, bent, ∠O-O-O ≈ 117°, O-O ≈ 1.28 Å), the global minimum; iso-ozone (ring, D₃ₕ, equilateral, 60°), a higher local minimum.</p>
<p><b>Profile</b> (3): energy vs reaction coordinate (closing angle): open ozone low; rises to a transition state (saddle); falls to ring ozone, which lies roughly 1.3 eV (≈ 125 kJ mol⁻¹) above open ozone; label E<sub>a</sub> and ΔE.</p>
<p><b>Computation</b> (4): optimise both minima (same method and basis); frequency check: no imaginary frequency (minima); scan the angle or search for the TS; confirm the TS with exactly one imaginary frequency whose motion closes the ring; IRC to connect TS to both minima; compute ΔE and E<sub>a</sub> (add ZPE).</p>
<p><b>Conclusion</b> (1): iso-ozone is metastable; the barrier prevents easy conversion.</p>`},
    {q: 'How many vibrational degrees of freedom do H₂, O₃, CO₂, NH₃ and CH₄ have? State, for each, whether its PES is a curve, a surface or a hypersurface. (5 marks)', m: 5, ans: String.raw`<p>H₂: 3(2) − 5 = 1: curve. O₃ (bent): 3(3) − 6 = 3: hypersurface (surface if one O-O fixed or both equal). CO₂ (linear): 3(3) − 5 = 4: hypersurface. NH₃: 3(4) − 6 = 6: hypersurface. CH₄: 3(5) − 6 = 9: hypersurface. <i>1 mark each.</i></p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var P = {h2: [4.75, 1.94, 0.741, 1.008, 1.008], d2: [4.75, 1.94, 0.741, 2.014, 2.014], hcl: [4.62, 1.867, 1.275, 1.008, 34.97]};
    function preset() { var p = P[g('pre').value]; g('de').value = p[0]; g('a').value = p[1]; g('re').value = p[2]; g('m1').value = p[3]; g('m2').value = p[4]; run(); }
    function run() {
      var De = parseFloat(g('de').value), a = parseFloat(g('a').value), re = parseFloat(g('re').value), m1 = parseFloat(g('m1').value), m2 = parseFloat(g('m2').value), r = parseFloat(g('r').value), out = g('out');
      if (!(De > 0 && a > 0 && re > 0 && m1 > 0 && m2 > 0)) { out.textContent = 'Enter positive parameters.'; return; }
      var k = 2 * De * a * a, kSI = k * 16.02177, mu = m1 * m2 / (m1 + m2) * 1.66054e-27;
      var nu = Math.sqrt(kSI / mu) / (2 * Math.PI * 2.99792e10), zpe = 0.5 * 6.62607e-34 * 2.99792e10 * nu / 1.602177e-19;
      var vmax = Math.floor(De / zpe - 0.5);
      var morse = function (x) { var e = 1 - Math.exp(-a * (x - re)); return De * e * e - De; }, harm = function (x) { return 0.5 * k * (x - re) * (x - re) - De; };
      var r0 = Math.max(0.05, re - 0.45), r1 = re + 2.8, W = 520, H = 240;
      var X = function (x) { return 40 + (x - r0) / (r1 - r0) * (W - 60); }, Y = function (E) { return 20 + (0.4 * De - E) / (1.4 * De) * (H - 40); };
      function path(f) { var s = '', first = true; for (var i = 0; i <= 160; i++) { var x = r0 + (r1 - r0) * i / 160, E = f(x); if (E > 0.4 * De) { first = true; continue; } s += (first ? 'M' : 'L') + X(x).toFixed(1) + ' ' + Y(E).toFixed(1) + ' '; first = false; } return s; }
      var svg = '<svg class="fig" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Morse and harmonic curves">' +
        '<line x1="40" y1="' + Y(0).toFixed(1) + '" x2="' + (W - 10) + '" y2="' + Y(0).toFixed(1) + '" class="s-gray" stroke-dasharray="4 3"/>' +
        '<path d="' + path(harm) + '" fill="none" class="s-gray" stroke-width="2" stroke-dasharray="6 4"/>' +
        '<path d="' + path(morse) + '" fill="none" class="s-blue" stroke-width="3"/>' +
        '<line x1="' + X(re - 0.3).toFixed(1) + '" y1="' + Y(-De + zpe).toFixed(1) + '" x2="' + X(re + 0.35).toFixed(1) + '" y2="' + Y(-De + zpe).toFixed(1) + '" class="s-green" stroke-width="2"/>' +
        '<text x="' + (W - 12) + '" y="' + (Y(0) - 6).toFixed(1) + '" text-anchor="end" font-size="11" class="t-mute">dissociation limit</text>' +
        '<text x="45" y="' + (H - 6) + '" font-size="11" class="t-mute">r from ' + r0.toFixed(2) + ' to ' + r1.toFixed(2) + ' Å; blue Morse, grey dashed harmonic, green v = 0</text></svg>';
      var line = '';
      if (isFinite(r) && r > 0) line = '<br>At r = ' + r + ' Å: Morse ' + (morse(r) + De).toFixed(3) + ' eV, harmonic ' + (harm(r) + De).toFixed(3) + ' eV above the minimum';
      out.innerHTML = 'k = 2Dₑa² = ' + k.toFixed(2) + ' eV Å⁻² = <b>' + kSI.toFixed(0) + ' N m⁻¹</b>; μ = ' + (m1 * m2 / (m1 + m2)).toFixed(4) + ' amu<br>ν̃ = <b>' + nu.toFixed(0) + ' cm⁻¹</b>; ZPE = ' + zpe.toFixed(3) + ' eV; D₀ = Dₑ − ZPE = <b>' + (De - zpe).toFixed(3) + ' eV</b> (' + ((De - zpe) * 96.485).toFixed(0) + ' kJ mol⁻¹)<br>Morse model: about ' + (vmax + 1) + ' bound vibrational levels' + line + svg;
    }
    g('pre').addEventListener('change', preset); g('go').addEventListener('click', run);
    run();
  }
});

COURSE.lessons.push({
  id: 'm5-7',
  mod: 5,
  title: 'Geometry optimisation and frequency calculations',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Almost every computational study begins with the same two jobs. <b>Geometry optimisation</b> walks downhill on the potential energy surface until the forces on the atoms vanish. A <b>frequency calculation</b> then checks the curvature at that point: is it a real valley (a stable molecule or intermediate) or a mountain pass (a transition state)? It also gives the IR spectrum and the zero-point energy.</p>

<div class="box exam"><p class="t">Asked in FAT F1, Nov/Dec 2025, Q12b (8 marks)</p><p>"Discuss how geometry optimization is performed to locate the minimum energy structure of a molecule." The intermediate vs transition state table and the 3N − 6 mode count from your slides are also common short questions.</p></div>

<h2>1. What geometry optimisation is</h2>
<div class="box def"><p class="t">Definition (slides)</p><p><b>Geometry optimisation</b> is the process of adjusting the relative positions of the atoms in a molecule to find the arrangement with <b>minimum potential energy</b> on its potential energy surface. In simple terms it finds the most stable molecular geometry: bond lengths, bond angles and dihedral angles.</p></div>
<svg class="fig" viewBox="0 0 640 210" role="img" aria-label="Geometry optimisation workflow: initial guess, compute energy and forces, test convergence, if not converged move atoms downhill and repeat, if converged go to frequency check"><rect x="10" y="30" width="120" height="60" rx="8" class="s-blue f-blue" stroke-width="1.5"/><text x="70" y="56" text-anchor="middle" font-size="12">initial guess</text><text x="70" y="72" text-anchor="middle" font-size="12">of structure</text><line x1="130.0" y1="60.0" x2="143.0" y2="60.0" class="s-gray" stroke-width="2"/><polygon points="150.0,60.0 143.0,63.9 143.0,56.1" class="d-gray"/><rect x="150" y="30" width="130" height="60" rx="8" class="s-teal f-teal" stroke-width="1.5"/><text x="215" y="48" text-anchor="middle" font-size="12">compute energy</text><text x="215" y="64" text-anchor="middle" font-size="12">and force on</text><text x="215" y="80" text-anchor="middle" font-size="12">each atom</text><line x1="280.0" y1="60.0" x2="293.0" y2="60.0" class="s-gray" stroke-width="2"/><polygon points="300.0,60.0 293.0,63.9 293.0,56.1" class="d-gray"/><rect x="300" y="25" width="150" height="70" rx="8" class="s-amber f-amber" stroke-width="1.5"/><text x="375" y="48" text-anchor="middle" font-size="12">converged?</text><text x="375" y="64" text-anchor="middle" font-size="12">forces ≈ 0 and</text><text x="375" y="80" text-anchor="middle" font-size="12">ΔE, step &lt; tolerance</text><line x1="450.0" y1="60.0" x2="473.0" y2="60.0" class="s-green" stroke-width="2"/><polygon points="480.0,60.0 473.0,63.9 473.0,56.1" class="d-green"/><text x="465" y="50" text-anchor="middle" font-size="11" class="t-green">yes</text><rect x="480" y="30" width="150" height="60" rx="8" class="s-green f-green" stroke-width="1.5"/><text x="555" y="56" text-anchor="middle" font-size="12">optimised structure</text><text x="555" y="72" text-anchor="middle" font-size="12">→ frequency check</text><line x1="375.0" y1="95.0" x2="375.0" y2="143.0" class="s-red" stroke-width="2"/><polygon points="375.0,150.0 371.1,143.0 378.9,143.0" class="d-red"/><text x="384" y="127" font-size="11" class="t-red">no</text><rect x="255" y="150" width="240" height="48" rx="8" class="s-red f-red" stroke-width="1.5"/><text x="375" y="170" text-anchor="middle" font-size="12">move atoms slightly downhill</text><text x="375" y="186" text-anchor="middle" font-size="12">(step along −gradient)</text><polyline points="255,174 215,174 215,100" fill="none" class="s-gray" stroke-width="2"/><line x1="215.0" y1="110.0" x2="215.0" y2="97.0" class="s-gray" stroke-width="2"/><polygon points="215.0,90.0 218.8,97.0 211.2,97.0" class="d-gray"/><text x="20" y="18" font-size="11" class="t-mute">one pass round the loop = one optimisation cycle</text></svg>
<div class="steps">
<div class="st"><b>Step 1: initial guess.</b> Build a reasonable starting structure (from a drawing program, a crystal structure, or a quick molecular mechanics clean-up). Choose the method and basis set, e.g. B3LYP/6-31G*.</div>
<div class="st"><b>Step 2: energy and forces.</b> Solve the electronic problem (SCF) at this geometry to get the energy $E$ and its gradient $g = \partial E/\partial x$ for every atomic coordinate. The force on each atom is $F = -g$.</div>
<div class="st"><b>Step 3: move the atoms.</b> Shift each atom slightly in the direction that lowers the energy (along the force). How far depends on the algorithm (section 3).</div>
<div class="st"><b>Step 4: test convergence.</b> Stop when the maximum force and the RMS force are below set thresholds, and the energy change and step size between cycles are very small (within the predetermined tolerance). Otherwise go back to step 2.</div>
<div class="st"><b>Step 5: verify.</b> Run a frequency calculation at the final geometry with the <b>same method and basis set</b>. No imaginary frequency means a true minimum.</div>
</div>
<p>Your slides show two different starting geometries, run with the same method and basis set, ending at the same optimised structure and energy. That works when both starts lie in the same valley. If they start in different valleys they can end in different local minima (for example two conformers of butane), so for flexible molecules several starting structures are tried and the lowest result is taken as the global minimum.</p>

<h2>2. Features and importance of the optimised geometry</h2>
<div class="cards">
<div class="card2 blue"><b>Features (slides)</b><ul><li>Represents the structure with minimum energy: a <b>stationary point</b> on the PES.</li><li>The <b>net forces on all atoms are zero</b> (gradient = 0).</li><li>Usually the stable structure, but a stationary point can also be a <b>transition state</b>, so a frequency check is needed.</li><li>Further calculations (frequency, spectra, properties) start from it.</li></ul></div>
<div class="card2 green"><b>Importance (slides)</b><ul><li>Molecular structure determination: bond lengths, angles.</li><li>Stability: lower energy means more stable; compare isomers and conformers.</li><li>Starting point for frequency, spectroscopic and property calculations.</li><li>Reaction mechanism: locates reactants, products, intermediates and transition states.</li></ul></div>
</div>

<h2>3. How the program decides where to move</h2>
<div class="box formula"><p class="t">Step rules (one coordinate x)</p>
$$\text{Steepest descent: } x_{\text{new}} = x - \alpha\,g \qquad \text{Newton-Raphson: } x_{\text{new}} = x - \frac{g}{H}, \quad H = \frac{\partial^2E}{\partial x^2}$$
<p>For many coordinates $g$ is a vector and $H$ is the <b>Hessian matrix</b> of second derivatives: $\mathbf{x}_{\text{new}} = \mathbf{x} - \mathbf{H}^{-1}\mathbf{g}$.</p></div>
<div class="tw"><table>
<tr><th class="l">Method</th><th class="l">Uses</th><th class="l">Behaviour</th></tr>
<tr><td class="l">Steepest descent</td><td class="l">gradient only</td><td class="l">always goes downhill; cheap per step; slow near the minimum (zig-zags in narrow valleys)</td></tr>
<tr><td class="l">Newton-Raphson</td><td class="l">gradient + exact Hessian</td><td class="l">exact in one step for a parabola; very fast near the minimum; Hessian is expensive; can jump the wrong way where curvature is negative</td></tr>
<tr><td class="l g">Quasi-Newton (BFGS)</td><td class="l">gradient + Hessian estimate updated each cycle</td><td class="l">the default in Gaussian, ORCA etc.: nearly Newton speed at gradient cost; step limited by a trust radius</td></tr>
<tr><td class="l">Conjugate gradient</td><td class="l">gradient + previous step</td><td class="l">avoids zig-zag; common for large systems and molecular mechanics</td></tr>
</table></div>
<svg class="fig" viewBox="0 0 600 240" role="img" aria-label="Steepest descent and Newton steps on the curve E = 300 (r minus 1.10) squared, starting at r = 1.20 angstrom: Newton reaches 1.10 in one step, steepest descent goes 1.14, 1.116, 1.106"><line x1="60" y1="190" x2="560" y2="190" stroke="currentColor"/><line x1="60" y1="190" x2="60" y2="20" stroke="currentColor"/><text x="60.0" y="206" text-anchor="middle" font-size="11">1.00</text><text x="156.0" y="206" text-anchor="middle" font-size="11">1.05</text><text x="252.0" y="206" text-anchor="middle" font-size="11">1.10</text><text x="348.0" y="206" text-anchor="middle" font-size="11">1.15</text><text x="444.0" y="206" text-anchor="middle" font-size="11">1.20</text><text x="540.0" y="206" text-anchor="middle" font-size="11">1.25</text><text x="310" y="228" text-anchor="middle" font-size="12">bond length r (Å)</text><text x="22" y="105" font-size="12" text-anchor="middle" transform="rotate(-90 22 105)">E (kJ/mol)</text><polyline points="60.0,121.4 64.8,124.8 69.6,128.1 74.4,131.3 79.2,134.5 84.0,137.5 88.8,140.5 93.6,143.3 98.4,146.1 103.2,148.8 108.0,151.4 112.8,154.0 117.6,156.4 122.4,158.8 127.2,161.0 132.0,163.2 136.8,165.3 141.6,167.3 146.4,169.3 151.2,171.1 156.0,172.9 160.8,174.5 165.6,176.1 170.4,177.6 175.2,179.0 180.0,180.4 184.8,181.6 189.6,182.8 194.4,183.8 199.2,184.8 204.0,185.7 208.8,186.5 213.6,187.3 218.4,187.9 223.2,188.5 228.0,188.9 232.8,189.3 237.6,189.6 242.4,189.8 247.2,190.0 252.0,190.0 256.8,190.0 261.6,189.8 266.4,189.6 271.2,189.3 276.0,188.9 280.8,188.5 285.6,187.9 290.4,187.3 295.2,186.5 300.0,185.7 304.8,184.8 309.6,183.8 314.4,182.8 319.2,181.6 324.0,180.4 328.8,179.0 333.6,177.6 338.4,176.1 343.2,174.5 348.0,172.9 352.8,171.1 357.6,169.3 362.4,167.3 367.2,165.3 372.0,163.2 376.8,161.0 381.6,158.8 386.4,156.4 391.2,154.0 396.0,151.4 400.8,148.8 405.6,146.1 410.4,143.3 415.2,140.5 420.0,137.5 424.8,134.5 429.6,131.3 434.4,128.1 439.2,124.8 444.0,121.4 448.8,118.0 453.6,114.4 458.4,110.8 463.2,107.0 468.0,103.2 472.8,99.3 477.6,95.3 482.4,91.3 487.2,87.1 492.0,82.9 496.8,78.5 501.6,74.1 506.4,69.6 511.2,65.0 516.0,60.4 520.8,55.6 525.6,50.8 530.4,45.8 535.2,40.8 540.0,35.7" fill="none" class="s-blue" stroke-width="3"/><line x1="444.0" y1="117.4" x2="336.0" y2="171.5" class="s-amber" stroke-width="2"/><polygon points="328.8,175.0 334.0,167.5 337.9,175.4" class="d-amber"/><line x1="328.8" y1="175.0" x2="290.6" y2="182.7" class="s-amber" stroke-width="2"/><polygon points="282.7,184.2 289.7,178.4 291.4,187.0" class="d-amber"/><line x1="282.7" y1="184.2" x2="272.3" y2="185.1" class="s-amber" stroke-width="2"/><polygon points="264.3,185.7 271.9,180.7 272.6,189.5" class="d-amber"/><circle cx="444.0" cy="121.4" r="4" class="d-amber"/><circle cx="328.8" cy="179.0" r="4" class="d-amber"/><circle cx="282.7" cy="188.2" r="4" class="d-amber"/><circle cx="264.3" cy="189.7" r="4" class="d-amber"/><path d="M444.0 111.4 Q348.0 40.0 252.0 180.0" fill="none" class="s-purple" stroke-width="2" stroke-dasharray="5 4"/><circle cx="252.0" cy="190.0" r="5" class="d-purple"/><text x="404.0" y="107.4" font-size="12" class="t-amber">start r = 1.20 (g = 60)</text><text x="222.0" y="52" font-size="12" class="t-purple">Newton: one step to 1.10</text><text x="70" y="30" font-size="11" class="t-amber">steepest descent (α = 0.001): 1.14 → 1.116 → 1.106 ...</text></svg>
<p>Typical default convergence criteria (Gaussian-style, atomic units): maximum force 4.5 × 10⁻⁴ Hartree/Bohr, RMS force 3.0 × 10⁻⁴, maximum displacement 1.8 × 10⁻³ Bohr, RMS displacement 1.2 × 10⁻³. "Tight" criteria are used before frequency calculations on floppy molecules.</p>

<div class="tool"><p class="tt">Optimiser stepper <span>H–Cl bond on a Morse PES (Dₑ 4.62 eV, a 1.867 Å⁻¹, rₑ 1.275 Å)</span></p>
<div class="row">Start r (Å) <input data-x="r0" type="number" step="0.05" value="1.50" style="width:70px"> Method <select data-x="meth"><option value="sd">steepest descent</option><option value="nr">Newton-Raphson (no step limit)</option><option value="tr">Newton with 0.2 Å step limit</option></select> α (Å² eV⁻¹) <input data-x="al" type="number" step="0.005" value="0.02" style="width:70px"></div>
<div class="row"><button class="btn" data-x="step">One cycle</button><button class="btn p" data-x="run">Run to convergence</button><button class="btn" data-x="reset">Reset</button></div>
<div class="out" data-x="out"></div></div>

<h2>4. Frequency calculations</h2>
<div class="box def"><p class="t">Vibrational frequency (slides)</p><p>Atoms in a molecule are never stationary; they vibrate continuously about their equilibrium positions. The <b>vibrational frequency</b> is the number of complete vibrational cycles performed per unit time. Real vibrations are anharmonic but can be treated as harmonic near the minimum.</p></div>
<div class="box formula"><p class="t">Harmonic approximation</p>
$$\nu = \frac{1}{2\pi}\sqrt{\frac{k}{\mu}} \ (\text{Hz}) \qquad \tilde\nu = \frac{\nu}{c} = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}} \ (\text{cm}^{-1}) \qquad \mu = \frac{m_1m_2}{m_1+m_2}$$
<p>Higher force constant (stronger, stiffer bond) → higher frequency. Higher reduced mass → lower frequency. Number of modes: $3N - 6$ (non-linear), $3N - 5$ (linear).</p></div>
<p><b>What the program does:</b> at the optimised geometry it computes the Hessian (all second derivatives of the energy with respect to the 3N coordinates), divides by the atomic masses (mass-weighting), and diagonalises it. The eigenvectors are the <b>normal modes</b> (how the atoms move) and the eigenvalues give $\omega^2 = k/\mu$, hence the frequencies. Six (five) eigenvalues are close to zero: translation and rotation.</p>
<div class="box note"><p class="t">Where does an imaginary frequency come from?</p><p>If the curvature along one mode is negative ($k \lt 0$), then $\sqrt{k/\mu}$ is the square root of a negative number: an <b>imaginary</b> frequency. Programs print it as a negative number, e.g. "−450 cm⁻¹" meaning 450i cm⁻¹. Negative curvature means the energy goes down if the atoms move along that mode, so the structure is a maximum in that direction.</p></div>
<svg class="fig" viewBox="0 0 600 215" role="img" aria-label="Curvature at a minimum and at a transition state: a minimum curves upward in every direction; a transition state curves downward along the reaction coordinate and upward along all other directions"><text x="100" y="24" text-anchor="middle" font-size="12" class="t-green">Minimum: any direction</text><line x1="20" y1="170" x2="180" y2="170" class="s-gray"/><path d="M30 60 Q100 220 170 60" fill="none" class="s-green" stroke-width="3"/><circle cx="100" cy="140" r="5" class="d-green"/><text x="100" y="190" text-anchor="middle" font-size="11">k &gt; 0 in every direction</text><text x="100" y="206" text-anchor="middle" font-size="11" class="t-mute">all frequencies real</text><text x="300" y="24" text-anchor="middle" font-size="12" class="t-red">TS: along reaction coordinate</text><line x1="220" y1="170" x2="380" y2="170" class="s-gray"/><path d="M230 160 Q300 0 370 160" fill="none" class="s-red" stroke-width="3"/><circle cx="300" cy="80" r="5" class="d-red"/><text x="300" y="190" text-anchor="middle" font-size="11">k &lt; 0 in this one direction</text><text x="300" y="206" text-anchor="middle" font-size="11" class="t-mute">one imaginary frequency</text><text x="500" y="24" text-anchor="middle" font-size="12" class="t-amber">TS: every other direction</text><line x1="420" y1="170" x2="580" y2="170" class="s-gray"/><path d="M430 60 Q500 220 570 60" fill="none" class="s-amber" stroke-width="3"/><circle cx="500" cy="140" r="5" class="d-amber"/><text x="500" y="190" text-anchor="middle" font-size="11">k &gt; 0</text><text x="500" y="206" text-anchor="middle" font-size="11" class="t-mute">real frequencies</text></svg>

<h3>Methane: the computed frequencies on your slides (ORCA, B3LYP/6-31G*)</h3>
<div class="tw"><table>
<tr><th>Mode</th><th>Type</th><th>Frequency (cm⁻¹)</th><th>Degeneracy (symmetry)</th></tr>
<tr><td>1, 2, 3</td><td>bending</td><td>1372.17, 1372.44, 1372.77</td><td>3 (T₂), IR active</td></tr>
<tr><td>4, 5</td><td>bending</td><td>1592.84, 1593.04</td><td>2 (E), IR inactive</td></tr>
<tr><td>6</td><td>symmetric stretch</td><td>3050.93</td><td>1 (A₁), IR inactive</td></tr>
<tr><td>7, 8, 9</td><td>asymmetric stretch</td><td>3159.36, 3159.95, 3160.16</td><td>3 (T₂), IR active</td></tr>
</table></div>
<svg class="fig" viewBox="0 0 620 230" role="img" aria-label="Computed vibrational frequencies of methane (B3LYP/6-31G*): 1372 triply degenerate IR active, 1593 doubly degenerate IR inactive, 3051 IR inactive, 3159 triply degenerate IR active"><line x1="50" y1="180" x2="580" y2="180" stroke="currentColor"/><line x1="50.0" y1="180" x2="50.0" y2="185" stroke="currentColor"/><text x="50.0" y="198" text-anchor="middle" font-size="11">0</text><line x1="124.3" y1="180" x2="124.3" y2="185" stroke="currentColor"/><text x="124.3" y="198" text-anchor="middle" font-size="11">500</text><line x1="198.6" y1="180" x2="198.6" y2="185" stroke="currentColor"/><text x="198.6" y="198" text-anchor="middle" font-size="11">1000</text><line x1="272.9" y1="180" x2="272.9" y2="185" stroke="currentColor"/><text x="272.9" y="198" text-anchor="middle" font-size="11">1500</text><line x1="347.1" y1="180" x2="347.1" y2="185" stroke="currentColor"/><text x="347.1" y="198" text-anchor="middle" font-size="11">2000</text><line x1="421.4" y1="180" x2="421.4" y2="185" stroke="currentColor"/><text x="421.4" y="198" text-anchor="middle" font-size="11">2500</text><line x1="495.7" y1="180" x2="495.7" y2="185" stroke="currentColor"/><text x="495.7" y="198" text-anchor="middle" font-size="11">3000</text><line x1="570.0" y1="180" x2="570.0" y2="185" stroke="currentColor"/><text x="570.0" y="198" text-anchor="middle" font-size="11">3500</text><text x="315" y="218" text-anchor="middle" font-size="12">wavenumber (cm⁻¹), computed (unscaled)</text><line x1="253.8" y1="180" x2="253.8" y2="70" class="s-red" stroke-width="4"/><text x="247.8" y="74" text-anchor="end" font-size="11" class="t-red">1372 (×3)</text><text x="247.8" y="87" text-anchor="end" font-size="10" class="t-mute">bend, IR active</text><line x1="286.7" y1="180" x2="286.7" y2="130" class="s-gray" stroke-width="4" stroke-dasharray="4 3"/><text x="292.7" y="134" text-anchor="start" font-size="11" class="t-mute">1593 (×2)</text><text x="292.7" y="147" text-anchor="start" font-size="10" class="t-mute">bend, IR silent</text><line x1="503.3" y1="180" x2="503.3" y2="130" class="s-gray" stroke-width="4" stroke-dasharray="4 3"/><text x="497.3" y="134" text-anchor="end" font-size="11" class="t-mute">3051 (×1)</text><text x="497.3" y="147" text-anchor="end" font-size="10" class="t-mute">sym. stretch, IR silent</text><line x1="519.3" y1="180" x2="519.3" y2="40" class="s-red" stroke-width="4"/><text x="525.3" y="44" text-anchor="start" font-size="11" class="t-red">3159 (×3)</text><text x="525.3" y="57" text-anchor="start" font-size="10" class="t-mute">asym. stretch, IR active</text><text x="60" y="22" font-size="11" class="t-mute">9 modes, 4 distinct frequencies; only the two T₂ sets absorb IR (heights schematic)</text></svg>
<p>Two lessons hide in this table. First, 3(5) − 6 = 9 modes but only 4 distinct frequencies, because the high symmetry of CH₄ makes modes degenerate (tiny differences such as 1372.17 vs 1372.77 are numerical noise). Second, only modes that change the dipole moment absorb IR, so the computed IR spectrum of methane has just two bands. Computed harmonic values are higher than experiment (experimental: 1306, 1534, 2917, 3019 cm⁻¹) because real bonds are anharmonic and B3LYP/6-31G* is approximate; multiplying by a scaling factor of about 0.96 brings them close (1317, 1529, 2929, 3033 cm⁻¹).</p>

<h3>Normal modes of ammonia</h3>
<svg class="fig" viewBox="0 0 620 215" role="img" aria-label="Normal modes of ammonia: symmetric stretch, umbrella bend, asymmetric stretch (doubly degenerate), asymmetric bend (doubly degenerate)"><line x1="77" y1="60" x2="32" y2="125" class="s-gray" stroke-width="3"/><line x1="77" y1="60" x2="77" y2="140" class="s-gray" stroke-width="3"/><line x1="77" y1="60" x2="122" y2="125" class="s-gray" stroke-width="3"/><line x1="32.0" y1="125.0" x2="23.5" y2="137.3" class="s-red" stroke-width="2"/><polygon points="19.5,143.1 20.3,135.1 26.6,139.5" class="d-red"/><line x1="77.0" y1="140.0" x2="77.0" y2="155.0" class="s-red" stroke-width="2"/><polygon points="77.0,162.0 73.2,155.0 80.8,155.0" class="d-red"/><line x1="122.0" y1="125.0" x2="130.5" y2="137.3" class="s-red" stroke-width="2"/><polygon points="134.5,143.1 127.4,139.5 133.7,135.1" class="d-red"/><circle cx="77" cy="60" r="13" class="s-blue f-blue" stroke-width="2"/><text x="77" y="64" text-anchor="middle" font-size="12">N</text><circle cx="32" cy="125" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="32" y="129" text-anchor="middle" font-size="10">H</text><circle cx="77" cy="140" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="77" y="144" text-anchor="middle" font-size="10">H</text><circle cx="122" cy="125" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="122" y="129" text-anchor="middle" font-size="10">H</text><text x="77" y="22" text-anchor="middle" font-size="12" class="t-purple">ν₁ sym. stretch</text><text x="77" y="190" text-anchor="middle" font-size="11" class="t-mute">A₁, 3337 cm⁻¹</text><line x1="232" y1="60" x2="187" y2="125" class="s-gray" stroke-width="3"/><line x1="232" y1="60" x2="232" y2="140" class="s-gray" stroke-width="3"/><line x1="232" y1="60" x2="277" y2="125" class="s-gray" stroke-width="3"/><line x1="187.0" y1="125.0" x2="187.0" y2="108.0" class="s-red" stroke-width="2"/><polygon points="187.0,101.0 190.8,108.0 183.2,108.0" class="d-red"/><line x1="232.0" y1="140.0" x2="232.0" y2="123.0" class="s-red" stroke-width="2"/><polygon points="232.0,116.0 235.8,123.0 228.2,123.0" class="d-red"/><line x1="277.0" y1="125.0" x2="277.0" y2="108.0" class="s-red" stroke-width="2"/><polygon points="277.0,101.0 280.9,108.0 273.1,108.0" class="d-red"/><line x1="232.0" y1="60.0" x2="232.0" y2="75.0" class="s-red" stroke-width="2"/><polygon points="232.0,82.0 228.2,75.0 235.8,75.0" class="d-red"/><circle cx="232" cy="60" r="13" class="s-blue f-blue" stroke-width="2"/><text x="232" y="64" text-anchor="middle" font-size="12">N</text><circle cx="187" cy="125" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="187" y="129" text-anchor="middle" font-size="10">H</text><circle cx="232" cy="140" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="232" y="144" text-anchor="middle" font-size="10">H</text><circle cx="277" cy="125" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="277" y="129" text-anchor="middle" font-size="10">H</text><text x="232" y="22" text-anchor="middle" font-size="12" class="t-purple">ν₂ umbrella</text><text x="232" y="190" text-anchor="middle" font-size="11" class="t-mute">A₁, 950 cm⁻¹</text><line x1="387" y1="60" x2="342" y2="125" class="s-gray" stroke-width="3"/><line x1="387" y1="60" x2="387" y2="140" class="s-gray" stroke-width="3"/><line x1="387" y1="60" x2="432" y2="125" class="s-gray" stroke-width="3"/><line x1="342.0" y1="125.0" x2="333.5" y2="137.3" class="s-red" stroke-width="2"/><polygon points="329.5,143.1 330.3,135.1 336.6,139.5" class="d-red"/><line x1="432.0" y1="125.0" x2="440.5" y2="137.3" class="s-red" stroke-width="2"/><polygon points="444.5,143.1 437.4,139.5 443.7,135.1" class="d-red"/><line x1="387.0" y1="140.0" x2="387.0" y2="125.0" class="s-red" stroke-width="2"/><polygon points="387.0,118.0 390.9,125.0 383.1,125.0" class="d-red"/><circle cx="387" cy="60" r="13" class="s-blue f-blue" stroke-width="2"/><text x="387" y="64" text-anchor="middle" font-size="12">N</text><circle cx="342" cy="125" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="342" y="129" text-anchor="middle" font-size="10">H</text><circle cx="387" cy="140" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="387" y="144" text-anchor="middle" font-size="10">H</text><circle cx="432" cy="125" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="432" y="129" text-anchor="middle" font-size="10">H</text><text x="387" y="22" text-anchor="middle" font-size="12" class="t-purple">ν₃ asym. stretch</text><text x="387" y="190" text-anchor="middle" font-size="11" class="t-mute">E (×2), 3444 cm⁻¹</text><line x1="542" y1="60" x2="497" y2="125" class="s-gray" stroke-width="3"/><line x1="542" y1="60" x2="542" y2="140" class="s-gray" stroke-width="3"/><line x1="542" y1="60" x2="587" y2="125" class="s-gray" stroke-width="3"/><line x1="497.0" y1="125.0" x2="510.5" y2="130.4" class="s-red" stroke-width="2"/><polygon points="517.0,133.0 509.1,134.0 511.9,126.8" class="d-red"/><line x1="587.0" y1="125.0" x2="600.5" y2="119.6" class="s-red" stroke-width="2"/><polygon points="607.0,117.0 601.9,123.2 599.1,116.0" class="d-red"/><line x1="542.0" y1="140.0" x2="527.0" y2="140.0" class="s-red" stroke-width="2"/><polygon points="520.0,140.0 527.0,136.2 527.0,143.8" class="d-red"/><circle cx="542" cy="60" r="13" class="s-blue f-blue" stroke-width="2"/><text x="542" y="64" text-anchor="middle" font-size="12">N</text><circle cx="497" cy="125" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="497" y="129" text-anchor="middle" font-size="10">H</text><circle cx="542" cy="140" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="542" y="144" text-anchor="middle" font-size="10">H</text><circle cx="587" cy="125" r="9" class="s-gray f-gray" stroke-width="1.5"/><text x="587" y="129" text-anchor="middle" font-size="10">H</text><text x="542" y="22" text-anchor="middle" font-size="12" class="t-purple">ν₄ asym. bend</text><text x="542" y="190" text-anchor="middle" font-size="11" class="t-mute">E (×2), 1627 cm⁻¹</text><text x="310" y="208" text-anchor="middle" font-size="10" class="t-mute">experimental gas-phase values; 1 + 1 + 2 + 2 = 6 = 3N − 6</text></svg>
<p>NH₃ (N = 4, non-linear) has 3(4) − 6 = 6 modes: two non-degenerate (symmetric stretch and umbrella) and two doubly degenerate pairs (asymmetric stretch and asymmetric bend). Your slide overlays a calculated IR spectrum on the experimental one: the band pattern matches, which is how frequency calculations help assign spectra.</p>

<h2>5. Intermediate or transition state?</h2>
<div class="tw"><table>
<tr><th class="l">Feature</th><th class="l">Reaction intermediate</th><th class="l">Transition state</th></tr>
<tr><td class="l">Nature on the PES</td><td class="l g">local minimum</td><td class="l r">first-order saddle point</td></tr>
<tr><td class="l">Number of imaginary frequencies</td><td class="l">zero</td><td class="l">exactly one</td></tr>
<tr><td class="l">Sign of frequencies</td><td class="l">all real (positive)</td><td class="l">one imaginary, printed as a negative value in cm⁻¹</td></tr>
<tr><td class="l">Position on the PES</td><td class="l">bottom of a local energy valley</td><td class="l">energy maximum along the reaction coordinate, minimum in all other directions</td></tr>
<tr><td class="l">Chemical significance</td><td class="l">relatively stable species formed during the reaction; can sometimes be detected or isolated</td><td class="l">unstable structure at the top of the energy barrier between reactant and product; lifetime about one vibration</td></tr>
</table></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide table says a transition state "lies at an energy maximum". Strictly it is a maximum <b>only along the reaction coordinate</b> and a minimum along every other direction: that is what "first-order saddle point" means and why it has exactly one (not several) imaginary frequency. Two or more imaginary frequencies mean a higher-order saddle, which is not a transition state.</p></div>
<div class="cards">
<div class="card2 blue"><b>Importance of optimisation (slides)</b><ul><li>Determination of stable structures</li><li>Identification of intermediates</li><li>Identification of transition-state geometries</li><li>Analysis of bond lengths and bond angles</li><li>Energy comparison between structures</li></ul></div>
<div class="card2 purple"><b>Importance of frequency calculation (slides)</b><ul><li>Confirmation of minima (global or local)</li><li>Identification of transition states</li><li>Identification of the reaction coordinate (the motion of the imaginary mode)</li><li>Verification of optimised structures</li><li>IR/Raman spectra, zero-point energy and thermochemistry (H, S, G)</li></ul></div>
</div>

<div class="tool"><p class="tt">Stationary point classifier <span>paste the frequency list printed by a program</span></p>
<div class="row">Atoms N <input data-x="n" type="number" value="5" style="width:60px"> <label><input data-x="lin" type="checkbox"> linear</label></div>
<div class="row">Frequencies (cm⁻¹, comma separated) <input data-x="fl" type="text" value="1372.17, 1372.44, 1372.77, 1592.84, 1593.04, 3050.93, 3159.36, 3159.95, 3160.16" style="width:100%"></div>
<div class="row"><button class="btn p" data-x="cls">Classify</button></div>
<div class="out" data-x="cout"></div></div>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (H³⁵Cl)</p>
<p class="q">The force constant of H³⁵Cl is 516 N m⁻¹ ($m_H$ = 1.008, $m_{Cl}$ = 34.97 amu). Find its harmonic wavenumber.</p>
<p class="sol">Solution</p>
<ol><li>$\mu = 1.008\times34.97/35.978 = 0.9798$ amu $= 1.627\times10^{-27}$ kg.</li>
<li>$\sqrt{k/\mu} = \sqrt{516/1.627\times10^{-27}} = 5.632\times10^{14}$ s⁻¹.</li>
<li>$\tilde\nu = 5.632\times10^{14}/(2\pi\times2.998\times10^{10}) = 2990$ cm⁻¹.</li></ol>
<p class="ans">Answer: about 2990 cm⁻¹ (experimental fundamental 2886 cm⁻¹; the gap is anharmonicity).</p></div>

<div class="wex"><p class="lab">Worked example 2 (isotope shift, D³⁵Cl)</p>
<p class="q">Predict the wavenumber of D³⁵Cl ($m_D$ = 2.014 amu) with the same force constant.</p>
<p class="sol">Solution</p>
<ol><li>Isotopes share the same PES (Born-Oppenheimer), so $k$ is unchanged.</li>
<li>$\mu_D = 2.014\times34.97/36.984 = 1.904$ amu.</li>
<li>$\tilde\nu_D = 2990\sqrt{0.9798/1.904} = 2990\times0.7173 = 2145$ cm⁻¹.</li></ol>
<p class="ans">Answer: about 2145 cm⁻¹. Deuteration lowers frequencies by nearly √2, a trick used to assign spectra.</p></div>

<div class="wex"><p class="lab">Worked example 3 (one optimisation cycle by hand)</p>
<p class="q">Along one bond, $E(r) = 300(r - 1.10)^2$ kJ mol⁻¹ ($r$ in Å). From $r$ = 1.20 Å take one Newton-Raphson step and three steepest-descent steps with $\alpha$ = 0.001 Å² mol kJ⁻¹.</p>
<p class="sol">Solution</p>
<ol><li>$g = 600(r - 1.10) = 60$ kJ mol⁻¹ Å⁻¹ at 1.20 Å; $H = 600$.</li>
<li>Newton: $r = 1.20 - 60/600 = 1.10$ Å: the exact minimum in one step (the surface is a parabola).</li>
<li>Steepest descent: $1.20 - 0.001(60) = 1.14$; then $g = 24$: $1.14 - 0.024 = 1.116$; then $g = 9.6$: $1.106$.</li></ol>
<p class="ans">Answer: Newton 1.10 Å in one step; steepest descent 1.14 → 1.116 → 1.106 Å, each step 40% of the remaining distance.</p></div>

<div class="wex"><p class="lab">Worked example 4 (classify from the output)</p>
<p class="q">Three structures of a 6-atom non-linear molecule give: (A) 12 real frequencies; (B) −512, then 11 real; (C) −230, −95, then 10 real. Identify each.</p>
<p class="sol">Solution</p>
<ol><li>Expected modes: 3(6) − 6 = 12. All lists have 12 entries.</li>
<li>A: no imaginary frequency → minimum (stable molecule, conformer or intermediate).</li>
<li>B: exactly one imaginary (512i cm⁻¹) → transition state; animate that mode to see the reaction coordinate.</li>
<li>C: two imaginary → second-order saddle: not a TS; distort along the −230 mode and re-optimise.</li></ol>
<p class="ans">Answer: A minimum, B transition state, C higher-order saddle (re-optimise).</p></div>

<div class="wex"><p class="lab">Worked example 5 (zero-point energy of methane from the slide table)</p>
<p class="q">Use the nine computed frequencies of CH₄ to find its zero-point energy in kJ mol⁻¹ (1 cm⁻¹ = 11.963 J mol⁻¹).</p>
<p class="sol">Solution</p>
<ol><li>ZPE $= \tfrac12 hc\sum\tilde\nu_i$ (sum over all modes, counting degenerate modes separately).</li>
<li>$\sum\tilde\nu = 3(1372.46) + 2(1592.94) + 3050.93 + 3(3159.82) = 19\,833.7$ cm⁻¹.</li>
<li>ZPE $= 0.5\times19\,833.7\times11.963 = 118\,630$ J mol⁻¹.</li></ol>
<p class="ans">Answer: about 118.6 kJ mol⁻¹ (unscaled harmonic; slightly too large, like the frequencies themselves).</p></div>

<div class="wex"><p class="lab">Worked example 6 (bond strength from frequency)</p>
<p class="q">A C=O stretch appears at 1715 cm⁻¹ and a C–O stretch at about 1100 cm⁻¹. Estimate both force constants ($m_C$ = 12.000, $m_O$ = 15.995 amu) and comment.</p>
<p class="sol">Solution</p>
<ol><li>$k = (2\pi c\tilde\nu)^2\mu$, with $\mu = 12\times15.995/27.995 = 6.856$ amu $= 1.138\times10^{-26}$ kg.</li>
<li>C=O: $(2\pi\times2.998\times10^{10}\times1715)^2\times1.138\times10^{-26} = 1188$ N m⁻¹.</li>
<li>C–O: same with 1100 cm⁻¹: 489 N m⁻¹.</li></ol>
<p class="ans">Answer: about 1190 and 490 N m⁻¹: the double bond is about 2.4 times stiffer. Same atoms, so the frequency ratio reflects only k (treating each stretch as an isolated C–O oscillator is an approximation).</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Thinking a finished optimisation is automatically a minimum. Optimisation finds a stationary point; only frequencies tell minimum from saddle.</li>
<li>Running the frequency job with a different method or basis set from the optimisation: the geometry is then not a stationary point at that level, and the frequencies are meaningless.</li>
<li>Reading a negative frequency as a negative energy: it is an imaginary frequency (negative curvature).</li>
<li>Using total mass instead of reduced mass, or amu without converting to kg; using c in m s⁻¹ for cm⁻¹ (use 2.998 × 10¹⁰ cm s⁻¹).</li>
<li>Using 3N − 6 for linear molecules (CO₂ has 4 modes, not 3).</li>
<li>Assuming the optimised structure is the global minimum; it is only the nearest minimum to the starting guess.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Geometry optimisation</div><div class="bk">Adjust atom positions until energy is minimum and forces ≈ 0 on the PES.</div></div>
<div class="flip"><div class="fr">Convergence criteria</div><div class="bk">Max and RMS force, max and RMS displacement, energy change all below thresholds.</div></div>
<div class="flip"><div class="fr">Newton-Raphson step</div><div class="bk">x − g/H; exact for a parabola; needs the Hessian.</div></div>
<div class="flip"><div class="fr">Steepest descent step</div><div class="bk">x − αg; always downhill, slow near the minimum.</div></div>
<div class="flip"><div class="fr">ν (harmonic)</div><div class="bk">(1/2π)√(k/μ); ν̃ = ν/c.</div></div>
<div class="flip"><div class="fr">Number of modes</div><div class="bk">3N − 6; linear 3N − 5. H₂O 3, NH₃ 6, CH₄ 9, CO₂ 4.</div></div>
<div class="flip"><div class="fr">Minimum</div><div class="bk">Zero gradient, all frequencies real.</div></div>
<div class="flip"><div class="fr">Transition state</div><div class="bk">Zero gradient, exactly one imaginary frequency (printed negative).</div></div>
<div class="flip"><div class="fr">Scaling factor</div><div class="bk">≈ 0.96 for B3LYP harmonic frequencies, to match experiment.</div></div>
<div class="flip"><div class="fr">Isotope effect</div><div class="bk">Same k, larger μ: ν̃(D) ≈ ν̃(H)/√2 for X–H bonds.</div></div>
</div>
`,
  quiz: [
    {q: 'Geometry optimisation looks for the arrangement of atoms where', o: ['Energy is maximum', 'Forces on all atoms are zero and energy is a minimum', 'The dipole moment is zero', 'All frequencies are imaginary'], a: 1, w: 'A minimum on the PES: zero gradient, lowest energy nearby.'},
    {q: 'The force on an atom equals', o: ['The energy', 'Minus the energy gradient', 'The Hessian', 'The frequency'], a: 1, w: 'F = −∂E/∂x.'},
    {q: 'Which is NOT a usual convergence criterion?', o: ['Maximum force', 'RMS displacement', 'Energy change between cycles', 'Number of electrons'], a: 3, w: 'Forces, displacements and energy change are tested.'},
    {q: 'For E = 300(r − 1.10)² starting at r = 1.20 Å, one Newton-Raphson step gives', o: ['1.14 Å', '1.10 Å', '1.00 Å', '1.20 Å'], a: 1, w: '1.20 − 60/600 = 1.10: exact for a parabola.'},
    {q: 'Quasi-Newton methods such as BFGS', o: ['Use no gradient', 'Build up an estimate of the Hessian as they go', 'Compute the exact Hessian every step', 'Only work for diatomics'], a: 1, w: 'Nearly Newton speed at gradient cost.'},
    {q: 'Two optimisations with the same method and basis but different starting geometries end at different energies. The most likely reason is', o: ['A bug', 'They found different local minima', 'The basis set changed', 'Energy is not conserved'], a: 1, w: 'Each start descends into its nearest valley (e.g. different conformers).'},
    {q: 'The number of vibrational modes of NH₃ is', o: ['3', '4', '6', '9'], a: 2, w: '3(4) − 6 = 6.'},
    {q: 'The number of vibrational modes of CO₂ is', o: ['3', '4', '5', '6'], a: 1, w: 'Linear: 3(3) − 5 = 4.'},
    {q: 'In ν = (1/2π)√(k/μ), increasing the force constant', o: ['Lowers the frequency', 'Raises the frequency', 'Has no effect', 'Makes it imaginary'], a: 1, w: 'Stiffer (stronger) bond vibrates faster.'},
    {q: 'A frequency printed as −450 cm⁻¹ means', o: ['Negative energy', 'An imaginary frequency: negative curvature along that mode', 'An IR-inactive mode', 'A rotation'], a: 1, w: 'k < 0 gives √(negative) = imaginary.'},
    {q: 'A structure with exactly one imaginary frequency is', o: ['A global minimum', 'A local minimum', 'A transition state', 'A second-order saddle'], a: 2, w: 'First-order saddle point.'},
    {q: 'A reaction intermediate has', o: ['One imaginary frequency', 'Zero imaginary frequencies', 'Two imaginary frequencies', 'No frequencies'], a: 1, w: 'It is a local minimum.'},
    {q: 'Methane (slide table) has 9 modes but only 4 distinct frequencies because', o: ['Some modes failed', 'Its symmetry makes modes degenerate', 'It is linear', 'Only stretches are counted'], a: 1, w: 'T₂ (×3), E (×2), A₁, T₂ (×3).'},
    {q: 'Computed B3LYP harmonic frequencies are usually multiplied by about', o: ['0.96', '1.5', '2', '0.5'], a: 0, w: 'They overestimate experiment because of anharmonicity and method error.'},
    {q: 'D³⁵Cl absorbs at lower wavenumber than H³⁵Cl because', o: ['The force constant is smaller', 'The reduced mass is larger', 'The bond is longer', 'The PES is different'], a: 1, w: 'Same k (same PES), larger μ.'},
    {q: 'Why must the frequency job use the same method and basis set as the optimisation?', o: ['To save time', 'The geometry is a stationary point only at that level of theory', 'Programs require it for output', 'It does not matter'], a: 1, w: 'At another level the gradient is not zero, so the harmonic analysis is invalid.'}
  ],
  exam: [
    {q: 'Discuss how geometry optimization is performed to locate the minimum energy structure of a molecule. (8 marks) [Asked in FAT F1, Nov/Dec 2025, Q12b]', m: 8, ans: String.raw`<p><b>Definition</b> (1): adjusting atomic positions to the arrangement of minimum potential energy on the PES (stable bond lengths, angles, dihedrals).</p>
<p><b>Procedure</b> (4), with a flowchart: (i) initial guess structure; choose method/basis (e.g. B3LYP/6-31G*); (ii) SCF energy and gradient (forces $F = -\partial E/\partial x$) on every atom; (iii) move atoms downhill: steepest descent $x - \alpha g$, Newton-Raphson $x - H^{-1}g$, in practice quasi-Newton (BFGS) with a trust radius; (iv) convergence test: max/RMS force, max/RMS displacement and energy change below tolerance; else repeat.</p>
<p><b>Verification</b> (2): frequency calculation at the same level: zero imaginary frequencies = minimum; one = transition state; optimisation finds only the nearest minimum, so try several starting conformers for the global minimum.</p>
<p><b>Outcome/importance</b> (1): equilibrium structure, relative stability, starting point for spectra and mechanism studies.</p>`},
    {q: 'Distinguish between a reaction intermediate and a transition state in terms of their position on the PES and their vibrational frequencies. Why are optimisation and frequency calculations both needed? (6 marks)', m: 6, ans: String.raw`<p>Table (4): intermediate = local minimum, zero imaginary frequencies, all real, relatively stable, sometimes detectable; TS = first-order saddle point, exactly one imaginary frequency (printed negative), maximum along the reaction coordinate but minimum in all other directions, unstable, at the top of the barrier.</p>
<p>Need for both (2): optimisation finds stationary points (zero gradient) but cannot say which kind; the frequency (Hessian) calculation classifies them, gives the reaction coordinate (imaginary mode), ZPE and thermal corrections, and IR spectra.</p>`},
    {q: 'Define vibrational frequency. Write its expression under the harmonic approximation and explain the effect of force constant and reduced mass. Calculate the number of vibrational modes of H₂O, NH₃, CO₂ and CH₄. (8 marks)', m: 8, ans: String.raw`<p>Definition (1): number of complete vibrational cycles of the atoms per unit time; atoms vibrate about equilibrium positions.</p>
<p>Expression (2): $\nu = \frac{1}{2\pi}\sqrt{k/\mu}$ Hz, $\tilde\nu = \nu/c$ cm⁻¹, $\mu = m_1m_2/(m_1 + m_2)$.</p>
<p>Effects (2): larger k (stronger bond) → higher ν; larger μ (heavier atoms) → lower ν (e.g. C–H 3000 vs C–D 2200 cm⁻¹).</p>
<p>Modes (3): H₂O 3(3) − 6 = 3; NH₃ 3(4) − 6 = 6; CO₂ (linear) 3(3) − 5 = 4; CH₄ 3(5) − 6 = 9.</p>`},
    {q: 'The force constant of H³⁵Cl is 516 N m⁻¹. Calculate the vibrational wavenumbers of H³⁵Cl and D³⁵Cl (m: H 1.008, D 2.014, Cl 34.97 amu). (6 marks)', m: 6, ans: String.raw`<p>HCl: μ = 0.9798 amu = 1.627 × 10⁻²⁷ kg; $\tilde\nu = \sqrt{516/1.627\times10^{-27}}/(2\pi\times2.998\times10^{10}) = 2990$ cm⁻¹ (3).</p>
<p>DCl: same k (same PES); μ = 1.904 amu; $\tilde\nu = 2990\sqrt{0.9798/1.904} = 2145$ cm⁻¹ (3).</p>`},
    {q: 'Explain how a frequency calculation is carried out and what it tells us. Using the computed frequencies of methane (1372 ×3, 1593 ×2, 3051, 3159 ×3 cm⁻¹), explain degeneracy, IR activity and the need for scaling. (10 marks)', m: 10, ans: String.raw`<p>Procedure (3): at the optimised geometry compute the Hessian (second derivatives of E), mass-weight and diagonalise; eigenvectors = normal modes, eigenvalues give frequencies; 6 near-zero values are translations and rotations.</p>
<p>Uses (3): minima vs TS (number of imaginary frequencies); reaction coordinate; ZPE and thermochemistry (H, S, G); IR/Raman prediction and assignment (e.g. NH₃ computed vs experimental IR).</p>
<p>Methane (4): 9 modes but only 4 distinct values: tetrahedral symmetry makes T₂ (×3), E (×2), A₁ and T₂ (×3) sets; only the T₂ modes change the dipole, so two IR bands (≈1372 and ≈3159 cm⁻¹); computed harmonic values exceed experiment (1306, 1534, 2917, 3019) because of anharmonicity and method error; × ≈0.96 gives 1317, 1529, 2929, 3033 cm⁻¹.</p>`},
    {q: 'Compare steepest descent and Newton-Raphson optimisation. For E = 300(r − 1.10)² kJ mol⁻¹, starting at r = 1.20 Å, perform one Newton step and two steepest descent steps (α = 0.001 Å² mol kJ⁻¹). (6 marks)', m: 6, ans: String.raw`<p>Comparison (3): SD uses only the gradient, always downhill, slow and zig-zagging near the minimum; NR uses gradient and Hessian, exact for a quadratic, fast near the minimum but costly and unreliable where curvature is negative; quasi-Newton (BFGS) is the practical compromise.</p>
<p>Numbers (3): g = 60, H = 600: NR r = 1.10 Å. SD: 1.20 − 0.060 = 1.14 Å; g = 24: 1.14 − 0.024 = 1.116 Å.</p>`},
    {q: 'Calculate the number of normal modes of vibration of a water molecule and of CO₂, and clarify how these modes can be identified and analysed using computational methods. (8 marks) [Model Question 7]', m: 8, ans: String.raw`<p><b>Counting</b> (2): H₂O non-linear, 3(3) − 6 = 3; CO₂ linear, 3(3) − 5 = 4 (one fewer rotation about the molecular axis).</p>
<p><b>The modes</b> (3): H₂O: symmetric stretch (≈3657 cm⁻¹), bend (≈1595), asymmetric stretch (≈3756), all IR active. CO₂: symmetric stretch (≈1333, no dipole change: IR inactive, Raman active), doubly degenerate bend (≈667, IR active), asymmetric stretch (≈2349, IR active). (Experimental gas-phase values.)</p>
<p><b>Computational analysis</b> (3): optimise the geometry; compute the Hessian at the same level; mass-weight and diagonalise to get frequencies and normal-mode vectors; animate each mode (Avogadro, GaussView, Gabedit) to see which atoms move; check no imaginary frequency (true minimum); read IR intensities (dipole derivative) and Raman activities; scale (≈0.96) and compare with experimental spectra to assign bands.</p>`},
    {q: 'A frequency calculation on a 5-atom non-linear molecule prints: −312, 410, 655, 902, 1050, 1210, 1340, 2980, 3050 cm⁻¹. Is the structure a minimum? What would you do next? (4 marks)', m: 4, ans: String.raw`<p>3(5) − 6 = 9 modes, all printed (1). One imaginary frequency (312i cm⁻¹) → first-order saddle point, i.e. a transition state, not a minimum (1). If a minimum was wanted: displace the atoms along the imaginary mode and re-optimise (1). If a TS was wanted: animate the mode to check it moves atoms along the expected reaction, then run an IRC (1).</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var De = 4.62, A = 1.867, RE = 1.275, r, n, hist, done;
    function E(x) { var e = 1 - Math.exp(-A * (x - RE)); return De * e * e; }
    function G(x) { var q = Math.exp(-A * (x - RE)); return 2 * De * A * q * (1 - q); }
    function H(x) { var q = Math.exp(-A * (x - RE)); return 2 * De * A * A * q * (2 * q - 1); }
    function reset() { r = parseFloat(g('r0').value); n = 0; done = false; hist = []; if (!(r > 0.6 && r < 4)) { g('out').textContent = 'Choose a start between 0.6 and 4 Å.'; r = NaN; return; } show('Start: r = ' + r.toFixed(4) + ' Å, E = ' + E(r).toFixed(5) + ' eV, g = ' + G(r).toFixed(4) + ' eV/Å'); }
    function show(extra) { var s = extra ? extra + '<br>' : ''; s += hist.slice(-12).join('<br>'); g('out').innerHTML = s; }
    function step() {
      if (isNaN(r) || done) return;
      var m = g('meth').value, al = parseFloat(g('al').value), gr = G(r), h = H(r), dx, note = '';
      if (m === 'sd') { dx = -al * gr; }
      else { if (h <= 0) { dx = -0.05 * (gr > 0 ? 1 : -1); note = ' (H ≤ 0: Newton would go uphill; took a small downhill step)'; } else { dx = -gr / h; } if (m === 'tr' && Math.abs(dx) > 0.2) { dx = 0.2 * (dx > 0 ? 1 : -1); note += ' (step capped at 0.2 Å)'; } }
      var e0 = E(r); r = r + dx; n++;
      if (r < 0.5) { r = 0.5; note += ' (hit the repulsive wall)'; }
      var dE = E(r) - e0, gn = G(r);
      hist.push('Cycle ' + n + ': r = ' + r.toFixed(4) + ' Å, E = ' + E(r).toFixed(5) + ' eV, |g| = ' + Math.abs(gn).toFixed(4) + ', ΔE = ' + dE.toExponential(2) + note);
      if (Math.abs(gn) < 0.01 && Math.abs(dE) < 1e-5) { done = true; hist.push('<b>Converged</b> in ' + n + ' cycles: r = ' + r.toFixed(4) + ' Å (true rₑ = 1.2750 Å).'); }
      else if (n >= 200) { done = true; hist.push('Stopped after 200 cycles without convergence (try a larger α or a Newton method).'); }
      show('');
    }
    function run() { var c = 0; while (!done && c < 250 && !isNaN(r)) { step(); c++; } }
    g('reset').addEventListener('click', reset); g('step').addEventListener('click', step); g('run').addEventListener('click', run);
    g('r0').addEventListener('change', reset); g('meth').addEventListener('change', reset);
    reset();
    g('cls').addEventListener('click', function () {
      var N = parseInt(g('n').value, 10), lin = g('lin').checked, out = g('cout');
      if (!(N >= 2)) { out.textContent = 'Enter the number of atoms (2 or more).'; return; }
      var exp = N === 2 ? 1 : (lin ? 3 * N - 5 : 3 * N - 6);
      var parts = g('fl').value.split(','), f = [], i, v;
      for (i = 0; i < parts.length; i++) { v = parseFloat(parts[i]); if (!isNaN(v)) f.push(v); }
      var im = 0, sum = 0;
      for (i = 0; i < f.length; i++) { if (f[i] < 0) im++; else sum += f[i]; }
      var s = 'Expected modes: ' + exp + (N === 2 ? ' (diatomic, 3N − 5)' : (lin ? ' (linear, 3N − 5)' : ' (non-linear, 3N − 6)')) + '; you entered ' + f.length + '.';
      if (f.length !== exp) s += ' <b>Count mismatch</b>: check the list (translations/rotations should not be included).';
      s += '<br>Imaginary (negative) frequencies: ' + im + '. ';
      if (im === 0) s += '<b>Minimum</b> (stable structure, conformer or intermediate).';
      else if (im === 1) s += '<b>Transition state</b> (first-order saddle point); animate the imaginary mode and run an IRC.';
      else s += '<b>Higher-order saddle point</b>: not a TS. Distort along an imaginary mode and re-optimise.';
      s += '<br>ZPE from real modes = ½hcΣν̃ = ' + (0.5 * sum * 11.9627 / 1000).toFixed(2) + ' kJ mol⁻¹ (unscaled; × 0.96 scaled: ' + (0.5 * sum * 11.9627 / 1000 * 0.96).toFixed(2) + ')';
      out.innerHTML = s;
    });
  }
});

COURSE.lessons.push({
  id: 'm5-8',
  mod: 5,
  title: 'Reaction mechanisms by computation: SN2, solvent effects and keto-enol tautomerism',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Predicting how a reaction happens, step by step, is one of the central goals of computational chemistry. With geometry optimisation (lesson m5-7) we find the valleys; with transition state searches we find the passes; joining them gives an energy profile from which barriers, rates and the preferred pathway follow. Your slides use two case studies: the S<sub>N</sub>2 reaction (gas phase vs solution) and ketone enolisation.</p>

<div class="box exam"><p class="t">Where this is examined</p><p>Model Question 8 on your slides: "Discuss gas-phase and solvation influence using computational study for the SN2 reaction with suitable examples." Numerical parts (barrier from Hartree energies, rate ratios) suit 5-mark Section I questions.</p></div>

<h2>1. The step-wise procedure (slides)</h2>
<svg class="fig" viewBox="0 0 640 230" role="img" aria-label="Five-step procedure for computing a reaction mechanism: optimise reactants and products, propose steps, locate transition states with one imaginary frequency, run IRC, build the energy profile"><rect x="10" y="20" width="200" height="70" rx="8" class="s-blue f-blue" stroke-width="1.5"/><text x="110" y="43" text-anchor="middle" font-size="12">1. optimise</text><text x="110" y="59" text-anchor="middle" font-size="12">reactants and</text><text x="110" y="75" text-anchor="middle" font-size="12">products</text><rect x="220" y="20" width="200" height="70" rx="8" class="s-teal f-teal" stroke-width="1.5"/><text x="320" y="43" text-anchor="middle" font-size="12">2. propose steps</text><text x="320" y="59" text-anchor="middle" font-size="12">(bonds broken/formed,</text><text x="320" y="75" text-anchor="middle" font-size="12">intermediates)</text><rect x="430" y="20" width="200" height="70" rx="8" class="s-amber f-amber" stroke-width="1.5"/><text x="530" y="43" text-anchor="middle" font-size="12">3. locate each TS</text><text x="530" y="59" text-anchor="middle" font-size="12">(exactly one</text><text x="530" y="75" text-anchor="middle" font-size="12">imaginary frequency)</text><rect x="430" y="140" width="200" height="70" rx="8" class="s-purple f-purple" stroke-width="1.5"/><text x="530" y="163" text-anchor="middle" font-size="12">4. IRC: follow</text><text x="530" y="179" text-anchor="middle" font-size="12">TS → products and</text><text x="530" y="195" text-anchor="middle" font-size="12">TS → reactants</text><rect x="220" y="140" width="200" height="70" rx="8" class="s-green f-green" stroke-width="1.5"/><text x="320" y="163" text-anchor="middle" font-size="12">5. energy profile:</text><text x="320" y="179" text-anchor="middle" font-size="12">Eₐ, ΔE, ΔG; compare</text><text x="320" y="195" text-anchor="middle" font-size="12">pathways</text><line x1="210.0" y1="55.0" x2="213.0" y2="55.0" class="s-gray" stroke-width="2"/><polygon points="220.0,55.0 213.0,58.9 213.0,51.1" class="d-gray"/><line x1="420.0" y1="55.0" x2="423.0" y2="55.0" class="s-gray" stroke-width="2"/><polygon points="430.0,55.0 423.0,58.9 423.0,51.1" class="d-gray"/><line x1="530.0" y1="90.0" x2="530.0" y2="133.0" class="s-gray" stroke-width="2"/><polygon points="530.0,140.0 526.1,133.0 533.9,133.0" class="d-gray"/><line x1="430.0" y1="175.0" x2="427.0" y2="175.0" class="s-gray" stroke-width="2"/><polygon points="420.0,175.0 427.0,171.2 427.0,178.8" class="d-gray"/><polyline points="220,175 110,175 110,100" fill="none" class="s-gray" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="110.0" y1="110.0" x2="110.0" y2="97.0" class="s-gray" stroke-width="2"/><polygon points="110.0,90.0 113.8,97.0 106.2,97.0" class="d-gray"/><text x="20" y="168" font-size="11" class="t-mute">wrong connection or</text><text x="20" y="182" font-size="11" class="t-mute">too-high barrier:</text><text x="20" y="196" font-size="11" class="t-mute">propose another path</text><text x="320" y="225" text-anchor="middle" font-size="10" class="t-mute">after Du and Zhang, Comput. Theor. Chem. 1127, 235 (2017), as summarised on your slides</text></svg>
<div class="steps">
<div class="st"><b>1. Optimise reactants and products</b> (and check each has no imaginary frequency: they are minima).</div>
<div class="st"><b>2. Propose possible steps</b> from chemical intuition: which bonds break and form, possible intermediates, rearrangements.</div>
<div class="st"><b>3. Locate the transition state</b> for each step: start from a guessed structure between the two minima and search for a saddle point. Methods: a relaxed scan of the bond being formed or broken; synchronous transit (QST2 from reactant + product, QST3 with a TS guess); eigenvector following; nudged elastic band (NEB) for surfaces and solids. A genuine TS has <b>exactly one imaginary frequency</b>, and animating it shows the expected bond change.</div>
<div class="st"><b>4. IRC (intrinsic reaction coordinate)</b>: follow the steepest-descent path from the TS down both sides (TS → products and TS → reactants) to prove it connects the intended minima.</div>
<div class="st"><b>5. Construct the energy profile</b>: reactants → intermediates/TS → products. Read off $E_a$, $\Delta E$, $\Delta G$. Compare alternative pathways: the lowest-barrier path dominates. Catalysts work by opening a lower path.</div>
</div>
<div class="box formula"><p class="t">Energetics</p>
$$E_a = E_{\text{TS}} - E_{\text{R}} \qquad \Delta E = E_{\text{P}} - E_{\text{R}} \qquad 1\ \text{Hartree} = 2625.5\ \text{kJ mol}^{-1} = 627.5\ \text{kcal mol}^{-1} = 27.211\ \text{eV}$$
$$\text{Arrhenius: } \frac{k_2}{k_1} = e^{(E_{a1} - E_{a2})/RT} \ (\text{same } A) \qquad \text{Eyring: } k = \frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}, \quad \frac{k_BT}{h} = 6.21\times10^{12}\ \text{s}^{-1}\ (298\ \text{K})$$
<p>Add zero-point and thermal corrections from the frequency job to convert electronic energies into $\Delta H^\ddagger$ and $\Delta G^\ddagger$. Hammond postulate: a TS resembles the neighbouring species closer to it in energy (reactant-like for an exothermic step).</p></div>
<svg class="fig" viewBox="0 0 620 250" role="img" aria-label="Two-step energy profile: reactant 0, TS1 82.4, intermediate 54.3, TS2 110.8, product minus 70.4 kilojoules per mole; TS2 is the highest point so step 2 controls the rate"><line x1="40" y1="225" x2="600" y2="225" stroke="currentColor"/><line x1="40" y1="225" x2="40" y2="15" stroke="currentColor"/><text x="320" y="244" text-anchor="middle" font-size="12">reaction coordinate</text><text x="18" y="120" font-size="12" text-anchor="middle" transform="rotate(-90 18 120)">energy (kJ/mol)</text><path d="M50 132.0 L80 132.0 C135.0 132.0 135.0 62.0 190 62.0 L190 62.0 C245.0 62.0 245.0 85.8 300 85.8 L300 85.8 C355.0 85.8 355.0 37.8 410 37.8 L410 37.8 C470.0 37.8 470.0 191.8 530 191.8 L570 191.8" fill="none" class="s-blue" stroke-width="3"/><circle cx="80" cy="132.0" r="5" class="d-green"/><text x="80" y="152.0" text-anchor="middle" font-size="12" class="t-green">reactants (0)</text><circle cx="190" cy="62.0" r="5" class="d-amber"/><text x="190" y="50.0" text-anchor="middle" font-size="12" class="t-amber">TS1 (+82.4)</text><circle cx="300" cy="85.8" r="5" class="d-purple"/><text x="300" y="105.8" text-anchor="middle" font-size="12" class="t-purple">intermediate (+54.3)</text><circle cx="410" cy="37.8" r="5" class="d-red"/><text x="410" y="25.8" text-anchor="middle" font-size="12" class="t-red">TS2 (+110.8)</text><circle cx="530" cy="191.8" r="5" class="d-green"/><text x="530" y="211.8" text-anchor="middle" font-size="12" class="t-green">products (-70.4)</text><line x1="80" y1="132.0" x2="590" y2="132.0" class="s-gray" stroke-dasharray="3 3"/><line x1="590.0" y1="132.0" x2="590.0" y2="45.8" class="s-red" stroke-width="1.5"/><polygon points="590.0,39.8 593.3,45.8 586.7,45.8" class="d-red"/><text x="586" y="85.2" text-anchor="end" font-size="11" class="t-red">overall barrier 110.8</text></svg>
<p>In a multistep profile the rate is controlled by the <b>highest transition state measured from the lowest state before it</b>, not by the largest individual step barrier. Above, step 2's own barrier from the intermediate is only 56.4 kJ mol⁻¹ (smaller than step 1's 82.4), yet TS2 is the highest point, so the overall barrier is 110.8 kJ mol⁻¹ and step 2 is rate-limiting.</p>

<div class="tool"><p class="tt">Energy profile builder <span>type energies in Hartree from your output files</span></p>
<div class="row">Reactants <input data-x="e0" type="number" step="0.0001" value="-232.4512" style="width:110px"> TS1 <input data-x="e1" type="number" step="0.0001" value="-232.4198" style="width:110px"> Intermediate <input data-x="e2" type="number" step="0.0001" value="-232.4305" style="width:110px"></div>
<div class="row">TS2 <input data-x="e3" type="number" step="0.0001" value="-232.4090" style="width:110px"> Products <input data-x="e4" type="number" step="0.0001" value="-232.4780" style="width:110px"> T (K) <input data-x="t" type="number" value="298.15" style="width:80px"> <label><input data-x="one" type="checkbox"> one-step (ignore TS2 and intermediate)</label></div>
<div class="row"><button class="btn p" data-x="prof">Build profile</button></div>
<div class="out" data-x="pout"></div></div>

<h2>2. Nucleophilic reactions involving anions</h2>
<p>Anions (negatively charged nucleophiles) donate an electron pair to an electrophilic (δ+) carbon. Your slides list three families:</p>
<div class="tw"><table>
<tr><th class="l">Type</th><th class="l">Carbon attacked</th><th class="l">Timing</th></tr>
<tr><td class="l">S<sub>N</sub>1 / S<sub>N</sub>2 substitution</td><td class="l">sp³</td><td class="l">S<sub>N</sub>1: bond breaks first, then forms; S<sub>N</sub>2: breaks and forms simultaneously</td></tr>
<tr><td class="l">Addition</td><td class="l">sp² or sp (1,2- and 1,4-additions)</td><td class="l">nucleophile adds, then an electrophile follows</td></tr>
<tr><td class="l">Addition-elimination (at carbonyls)</td><td class="l">sp² carbonyl of acid derivatives</td><td class="l">bond forms first, then the leaving group departs</td></tr>
</table></div>
<p><b>Why S<sub>N</sub> reactions matter computationally (slides):</b> they are the first mechanisms taught and the key models for understanding mechanisms; calculations predict regioselectivity, stereoselectivity, rates and solvent effects. Most quantum calculations are done in the gas phase, and there <b>S<sub>N</sub>1 is rare</b>: breaking C–X into a free carbocation and anion costs a huge amount of energy because of the electrostatic attraction between the separating ions (ion-pair separation barrier). So <b>S<sub>N</sub>2 is preferred</b> in computational studies.</p>

<h2>3. Gas-phase S<sub>N</sub>2: the double well</h2>
<svg class="fig" viewBox="0 0 560 170" role="img" aria-label="Backside attack in SN2: nucleophile approaches carbon opposite the leaving group; the transition state has a trigonal bipyramidal carbon with partial bonds to both; product has inverted configuration"><line x1="105" y1="85" x2="145" y2="85" class="s-gray" stroke-width="3"/><line x1="105" y1="85" x2="83" y2="55" class="s-gray" stroke-width="2"/><circle cx="83" cy="55" r="9" class="s-gray f-gray" stroke-width="2"/><text x="83" y="59" text-anchor="middle" font-size="12">H</text><line x1="105" y1="85" x2="83" y2="115" class="s-gray" stroke-width="2"/><circle cx="83" cy="115" r="9" class="s-gray f-gray" stroke-width="2"/><text x="83" y="119" text-anchor="middle" font-size="12">H</text><line x1="105" y1="85" x2="75" y2="91" class="s-gray" stroke-width="2"/><circle cx="75" cy="91" r="9" class="s-gray f-gray" stroke-width="2"/><text x="75" y="95" text-anchor="middle" font-size="12">H</text><circle cx="105" cy="85" r="15" class="s-blue f-blue" stroke-width="2"/><text x="105" y="89" text-anchor="middle" font-size="12">C</text><circle cx="150" cy="85" r="15" class="s-green f-green" stroke-width="2"/><text x="150" y="89" text-anchor="middle" font-size="12">Cl</text><circle cx="30" cy="85" r="15" class="s-red f-red" stroke-width="2"/><text x="30" y="89" text-anchor="middle" font-size="12">Cl⁻</text><line x1="48.0" y1="70.0" x2="74.0" y2="70.0" class="s-red" stroke-width="1.5"/><polygon points="80.0,70.0 74.0,73.3 74.0,66.7" class="d-red"/><text x="95" y="155" text-anchor="middle" font-size="11" class="t-mute">backside attack</text><line x1="185.0" y1="85.0" x2="198.0" y2="85.0" class="s-gray" stroke-width="2"/><polygon points="205.0,85.0 198.0,88.8 198.0,81.2" class="d-gray"/><line x1="235" y1="85" x2="325" y2="85" class="s-amber" stroke-width="2" stroke-dasharray="4 3"/><line x1="280" y1="85" x2="280" y2="47" class="s-gray" stroke-width="2"/><circle cx="280" cy="47" r="9" class="s-gray f-gray" stroke-width="2"/><text x="280" y="51" text-anchor="middle" font-size="12">H</text><line x1="280" y1="85" x2="262" y2="117" class="s-gray" stroke-width="2"/><circle cx="262" cy="117" r="9" class="s-gray f-gray" stroke-width="2"/><text x="262" y="121" text-anchor="middle" font-size="12">H</text><line x1="280" y1="85" x2="298" y2="117" class="s-gray" stroke-width="2"/><circle cx="298" cy="117" r="9" class="s-gray f-gray" stroke-width="2"/><text x="298" y="121" text-anchor="middle" font-size="12">H</text><circle cx="280" cy="85" r="15" class="s-blue f-blue" stroke-width="2"/><text x="280" y="89" text-anchor="middle" font-size="12">C</text><circle cx="235" cy="85" r="15" class="s-red f-red" stroke-width="2"/><text x="235" y="89" text-anchor="middle" font-size="12">Cl</text><circle cx="325" cy="85" r="15" class="s-green f-green" stroke-width="2"/><text x="325" y="89" text-anchor="middle" font-size="12">Cl</text><text x="280" y="155" text-anchor="middle" font-size="11" class="t-amber">TS: trigonal bipyramidal C, one imaginary mode</text><text x="282" y="18" text-anchor="middle" font-size="12" class="t-amber">[Cl···CH₃···Cl]⁻ ‡</text><line x1="355.0" y1="85.0" x2="368.0" y2="85.0" class="s-gray" stroke-width="2"/><polygon points="375.0,85.0 368.0,88.8 368.0,81.2" class="d-gray"/><line x1="410" y1="85" x2="450" y2="85" class="s-gray" stroke-width="3"/><line x1="450" y1="85" x2="472" y2="55" class="s-gray" stroke-width="2"/><circle cx="472" cy="55" r="9" class="s-gray f-gray" stroke-width="2"/><text x="472" y="59" text-anchor="middle" font-size="12">H</text><line x1="450" y1="85" x2="472" y2="115" class="s-gray" stroke-width="2"/><circle cx="472" cy="115" r="9" class="s-gray f-gray" stroke-width="2"/><text x="472" y="119" text-anchor="middle" font-size="12">H</text><line x1="450" y1="85" x2="480" y2="91" class="s-gray" stroke-width="2"/><circle cx="480" cy="91" r="9" class="s-gray f-gray" stroke-width="2"/><text x="480" y="95" text-anchor="middle" font-size="12">H</text><circle cx="450" cy="85" r="15" class="s-blue f-blue" stroke-width="2"/><text x="450" y="89" text-anchor="middle" font-size="12">C</text><circle cx="410" cy="85" r="15" class="s-red f-red" stroke-width="2"/><text x="410" y="89" text-anchor="middle" font-size="12">Cl</text><circle cx="535" cy="85" r="15" class="s-green f-green" stroke-width="2"/><text x="535" y="89" text-anchor="middle" font-size="12">Cl⁻</text><text x="470" y="155" text-anchor="middle" font-size="11" class="t-mute">inverted (umbrella flipped)</text></svg>
<div class="steps">
<div class="st">The nucleophile Y⁻ and substrate RX come together and form a stable <b>ion-dipole complex (ID1)</b>, lower in energy than the separated species (the anion is attracted to the C–X dipole).</div>
<div class="st">Y⁻ attacks the central carbon from the <b>back side</b>, pushing X out through a <b>single transition state</b> with a trigonal bipyramidal carbon (Walden inversion).</div>
<div class="st">An <b>exit ion-dipole complex (ID2)</b> [YR···X⁻] forms before the products separate.</div>
<div class="st">The PES therefore has a <b>double-well shape</b>: two valleys (ID1, ID2) and one peak (TS). This shape is universal for gas-phase S<sub>N</sub>2.</div>
</div>
<svg class="fig" viewBox="0 0 620 260" role="img" aria-label="Gas-phase SN2 potential energy surface has a double well: ion-dipole complex ID1, central transition state, ion-dipole complex ID2. In water the wells vanish and a single much higher barrier remains"><line x1="40" y1="230" x2="600" y2="230" stroke="currentColor"/><line x1="40" y1="230" x2="40" y2="15" stroke="currentColor"/><text x="320" y="250" text-anchor="middle" font-size="12">reaction coordinate</text><text x="18" y="120" font-size="12" text-anchor="middle" transform="rotate(-90 18 120)">energy</text><path d="M60 150 C110 150 120 205 170 205 C230 205 260 125 320 125 C380 125 410 205 470 205 C520 205 530 150 580 150" fill="none" class="s-blue" stroke-width="3"/><path d="M60 150 C150 150 230 35 320 35 C410 35 490 150 580 150" fill="none" class="s-red" stroke-width="2.5" stroke-dasharray="7 5"/><line x1="60" y1="150" x2="580" y2="150" class="s-gray" stroke-dasharray="3 3"/><text x="62" y="142" font-size="11">Y⁻ + RX</text><text x="578" y="142" text-anchor="end" font-size="11">YR + X⁻</text><circle cx="170" cy="205" r="5" class="d-green"/><text x="170" y="222" text-anchor="middle" font-size="11" class="t-green">ID1 [Y⁻···RX]</text><circle cx="470" cy="205" r="5" class="d-green"/><text x="470" y="222" text-anchor="middle" font-size="11" class="t-green">ID2 [YR···X⁻]</text><circle cx="320" cy="125" r="5" class="d-amber"/><text x="320" y="113" text-anchor="middle" font-size="11" class="t-amber">gas-phase TS [Y···R···X]⁻</text><text x="320" y="28" text-anchor="middle" font-size="11" class="t-red">in water: one much higher barrier, no wells</text><text x="400" y="80" font-size="11" class="t-blue">gas phase: double well</text></svg>
<p>For the identity reaction Cl⁻ + CH₃Cl, high-level calculations put the ion-dipole complex roughly 40-45 kJ mol⁻¹ below the separated reactants and the central barrier (complex → TS) roughly 55 kJ mol⁻¹, so the TS lies only slightly above the reactants. Because the TS is almost level with the starting energy, gas-phase S<sub>N</sub>2 reactions can be very fast.</p>

<h2>4. Effect of solvent on S<sub>N</sub>2</h2>
<div class="cards">
<div class="card2 blue"><b>Gas phase</b><ul><li>Very fast: nothing stabilises the reactant anion.</li><li>Double-well PES, low overall barrier.</li><li>Hard to control (poor selectivity).</li></ul></div>
<div class="card2 red"><b>Solution (e.g. water)</b><ul><li>Rate can drop by up to <b>20 orders of magnitude</b>.</li><li>Reason: solvation strongly stabilises the small, charge-concentrated nucleophile (e.g. Cl⁻), but stabilises the large, charge-spread TS much less, so the barrier rises.</li><li>The ion-dipole wells disappear; the computed free-energy curve (potential of mean force) has one high barrier.</li></ul></div>
</div>
<p>Your slide figure compares HF/6-31G* gas-phase energies (dashed) with the potential of mean force in water (solid). Twenty orders of magnitude in rate corresponds to $\Delta\Delta G^\ddagger = RT\ln10^{20} = 8.314\times298\times46.05 = 114$ kJ mol⁻¹ of extra barrier from solvation.</p>
<div class="tw"><table>
<tr><th class="l">Gas phase (slides)</th><th class="l">Solution phase (slides)</th></tr>
<tr><td class="l">Baseline without bulk-solvent stabilisation</td><td class="l">Bulk solvent modelled with an implicit continuum model (PCM, SMD); explicit solvent molecules added when specific H-bonds or proton shuttles matter</td></tr>
<tr><td class="l">Reveals intrinsic pathways (e.g. intrinsic proton-transfer routes) and conformational effects</td><td class="l">Solvation can stabilise ions and polar transition states, changing relative barriers and which pathway is preferred</td></tr>
<tr><td class="l">Charge-separated structures are costly; results depend on whether a catalyst or explicit molecule is included</td><td class="l">Solvent effects are system-dependent: do not assume the barrier always decreases (for S<sub>N</sub>2 with anions it increases)</td></tr>
</table></div>

<h2>5. Ketone enolisation (keto ⇌ enol)</h2>
<p>R–CO–CH₂R′ ⇌ R–C(OH)=CHR′, catalysed by H⁺ or base. Computation identifies the possible pathways, intermediates and transition states:</p>
<div class="cards">
<div class="card2 teal"><b>What calculations contribute (slides)</b><ul><li>Geometry optimisation locates keto, enol, ionic (enolate, protonated ketone) and proton-transfer structures.</li><li>Frequency analysis classifies minima (zero imaginary modes) and candidate TS (one imaginary mode).</li><li>IRC checks connect each TS to the intended structures.</li></ul></div>
<div class="card2 amber"><b>Mechanistic questions tested (slides)</b><ul><li>Direct intramolecular proton transfer versus acid- or base-assisted routes.</li><li>Which proton-transfer steps are rate-limiting; whether a discrete intermediate exists.</li><li>How catalyst, geometry and hydrogen bonding change the pathway.</li></ul></div>
</div>
<p>A direct 1,3-hydrogen shift from C to O must pass through a strained four-membered ring TS and has a very high barrier. One or two water molecules acting as a <b>proton shuttle</b> give a six- or eight-membered ring TS with a much lower barrier, and acid or base catalysis lowers it further (via protonated ketone or enolate). Workflow (slides): propose structures → optimise → frequencies → verify TS connectivity → compare energies.</p>
<p><b>Think first:</b> simple ketones exist almost entirely as the keto form. What does that say about ΔG for keto → enol?</p><div class="reveal"><button type="button" class="btn">Show answer</button><div hidden><p>It is positive. For acetone in water the measured enol content is tiny ($K_E$ ≈ 5 × 10⁻⁹, p$K_E$ ≈ 8.3), which means $\Delta G = -RT\ln K_E \approx +47$ kJ mol⁻¹. A good calculation (with solvation) should reproduce this sign and rough size; a large error signals a missing solvent effect or an inadequate method.</p></div></div>

<div class="tool"><p class="tt">Barrier ↔ rate converter</p>
<div class="row">ΔG‡ or Eₐ (kJ mol⁻¹) <input data-x="g1" type="number" value="80" style="width:80px"> change in barrier (kJ mol⁻¹, − = lowered) <input data-x="dg" type="number" value="-10" style="width:80px"> T (K) <input data-x="tk" type="number" value="298" style="width:70px"> <button class="btn p" data-x="rate">Compute</button></div>
<div class="out" data-x="rout"></div></div>

<h2>6. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (barrier from Hartree energies)</p>
<p class="q">DFT energies (Hartree): reactants −100.2000, TS −100.1720, products −100.2350. Find $E_a$ and $\Delta E$ in kJ mol⁻¹ and describe the TS.</p>
<p class="sol">Solution</p>
<ol><li>$E_a = (-100.1720) - (-100.2000) = 0.0280$ Ha × 2625.5 = 73.5 kJ mol⁻¹.</li>
<li>$\Delta E = (-100.2350) - (-100.2000) = -0.0350$ Ha = −91.9 kJ mol⁻¹: exothermic.</li>
<li>Reverse barrier = 73.5 + 91.9 = 165.4 kJ mol⁻¹. Hammond: TS is reactant-like.</li></ol>
<p class="ans">Answer: Eₐ = 73.5 kJ mol⁻¹, ΔE = −91.9 kJ mol⁻¹ (exothermic, early TS).</p></div>

<div class="wex"><p class="lab">Worked example 2 (which step controls the rate?)</p>
<p class="q">Energies (Hartree): R −232.4512, TS1 −232.4198, I −232.4305, TS2 −232.4090, P −232.4780. Draw the profile and find the rate-limiting step and overall barrier.</p>
<p class="sol">Solution</p>
<ol><li>Relative to R (× 2625.5): TS1 +82.4, I +54.3, TS2 +110.8, P −70.4 kJ mol⁻¹.</li>
<li>Step barriers: R → TS1 82.4; I → TS2 56.4.</li>
<li>The intermediate lies above R, so the effective barrier for step 2 is measured from R: 110.8 kJ mol⁻¹.</li></ol>
<p class="ans">Answer: step 2 (via TS2) is rate-limiting; overall barrier 110.8 kJ mol⁻¹; reaction exothermic by 70.4 kJ mol⁻¹.</p></div>

<div class="wex"><p class="lab">Worked example 3 (catalysis)</p>
<p class="q">A computed catalytic route lowers the barrier by 10 kJ mol⁻¹. By what factor does the rate increase at 298 K? And for 20 kJ mol⁻¹?</p>
<p class="sol">Solution</p>
<ol><li>$k_2/k_1 = e^{10000/(8.314\times298)} = e^{4.036} = 57$.</li>
<li>For 20 kJ mol⁻¹: $e^{8.07} = 3200$.</li></ol>
<p class="ans">Answer: about 57 times and about 3200 times faster: rates are exponentially sensitive to barriers, so barrier errors of a few kJ mol⁻¹ matter.</p></div>

<div class="wex"><p class="lab">Worked example 4 (Eyring rate and half-life)</p>
<p class="q">A computed ΔG‡ is 80 kJ mol⁻¹ for a first-order step. Find k and the half-life at 298 K.</p>
<p class="sol">Solution</p>
<ol><li>$k = 6.21\times10^{12}\,e^{-80000/(8.314\times298.15)} = 6.21\times10^{12}\times9.6\times10^{-15} = 0.060$ s⁻¹.</li>
<li>$t_{1/2} = \ln2/k = 0.693/0.060 = 11.6$ s.</li></ol>
<p class="ans">Answer: k ≈ 0.060 s⁻¹, t½ ≈ 12 s. (ΔG‡ = 60 kJ mol⁻¹ would give ≈ 4 ms; 100 kJ mol⁻¹ ≈ 10 h.)</p></div>

<div class="wex"><p class="lab">Worked example 5 (solvent effect in numbers)</p>
<p class="q">An S<sub>N</sub>2 reaction is 10²⁰ times slower in water than in the gas phase at 298 K. How much extra free-energy barrier does solvation create?</p>
<p class="sol">Solution</p>
<ol><li>$k_{gas}/k_{aq} = e^{\Delta\Delta G^\ddagger/RT}$, so $\Delta\Delta G^\ddagger = RT\ln10^{20}$.</li>
<li>$= 8.314\times298\times46.05 = 114\,100$ J mol⁻¹.</li></ol>
<p class="ans">Answer: about 114 kJ mol⁻¹, because water stabilises the small anion far more than the diffuse TS.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Reporting $E_a$ as $E_{\text{TS}} - E_{\text{P}}$: that is the barrier of the reverse reaction.</li>
<li>Calling a structure with one imaginary frequency an intermediate. It is a TS (or a failed optimisation).</li>
<li>Skipping the IRC: a TS can connect different minima from the ones you assumed.</li>
<li>Picking the rate-limiting step by the largest individual step barrier instead of the highest TS relative to the lowest earlier state.</li>
<li>Assuming solvent always lowers barriers. For anionic S<sub>N</sub>2 it raises them; the effect is system-dependent.</li>
<li>Forgetting to convert Hartree differences (× 2625.5 for kJ mol⁻¹).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Mechanism workflow</div><div class="bk">Optimise R and P → propose steps → find TS (1 imaginary) → IRC → energy profile (Eₐ, ΔE, ΔG).</div></div>
<div class="flip"><div class="fr">IRC</div><div class="bk">Steepest-descent path from the TS down both sides; proves which minima it connects.</div></div>
<div class="flip"><div class="fr">TS search methods</div><div class="bk">Scan, QST2/QST3, eigenvector following, NEB.</div></div>
<div class="flip"><div class="fr">Why SN2 in gas-phase studies?</div><div class="bk">SN1 needs ion-pair separation: huge electrostatic barrier in the gas phase.</div></div>
<div class="flip"><div class="fr">Gas-phase SN2 PES</div><div class="bk">Double well: ID1 complex, central TS, ID2 complex.</div></div>
<div class="flip"><div class="fr">SN2 in water</div><div class="bk">Up to 10²⁰ slower: anion solvated more than TS; single high barrier.</div></div>
<div class="flip"><div class="fr">Implicit vs explicit solvent</div><div class="bk">PCM/SMD continuum for bulk; explicit molecules for H-bonds and proton shuttles.</div></div>
<div class="flip"><div class="fr">Keto-enol computation</div><div class="bk">Direct 1,3-H shift (4-ring TS, high) vs water/acid/base-assisted (lower).</div></div>
<div class="flip"><div class="fr">1 Hartree</div><div class="bk">2625.5 kJ mol⁻¹ = 627.5 kcal mol⁻¹ = 27.211 eV.</div></div>
</div>
`,
  quiz: [
    {q: 'The first step in computing a reaction mechanism (slides) is', o: ['Running an IRC', 'Optimising reactants and products', 'Training an ML model', 'Computing NMR shifts'], a: 1, w: 'Minima first, then steps, TS, IRC, profile.'},
    {q: 'A located transition state must have', o: ['No imaginary frequency', 'Exactly one imaginary frequency', 'Two imaginary frequencies', 'Zero energy'], a: 1, w: 'First-order saddle point.'},
    {q: 'An IRC calculation', o: ['Finds the global minimum', 'Follows the path from the TS down to both connected minima', 'Computes band gaps', 'Adds solvent'], a: 1, w: 'It verifies TS connectivity.'},
    {q: 'Eₐ from a computed profile equals', o: ['E(P) − E(R)', 'E(TS) − E(R)', 'E(TS) − E(P)', 'E(R) − E(TS)'], a: 1, w: 'Measured from the reactant minimum.'},
    {q: '0.0280 Hartree is about', o: ['7.4 kJ/mol', '73.5 kJ/mol', '735 kJ/mol', '0.76 kJ/mol'], a: 1, w: '0.0280 × 2625.5 = 73.5.'},
    {q: 'Why is SN1 rare in gas-phase calculations?', o: ['Carbocations do not exist', 'Separating the ion pair costs a large electrostatic energy', 'SN1 needs light', 'Gas-phase reactions are always SN2 by definition'], a: 1, w: 'No solvent to stabilise the separating ions.'},
    {q: 'The gas-phase SN2 PES has', o: ['A single well', 'A double-well shape: two ion-dipole complexes and one TS', 'Three transition states', 'No barrier'], a: 1, w: 'ID1, TS, ID2.'},
    {q: 'The SN2 transition state at carbon is', o: ['Tetrahedral', 'Trigonal bipyramidal', 'Linear', 'Square planar'], a: 1, w: 'Nucleophile and leaving group partially bonded on opposite sides.'},
    {q: 'In water, an anionic SN2 reaction can be slower than in the gas phase by up to', o: ['2 times', '10³ times', '10²⁰ times', 'It is faster'], a: 2, w: 'Slides: up to 20 orders of magnitude.'},
    {q: 'The main reason water slows anionic SN2 is', o: ['Water reacts with the substrate', 'The small anion is solvated more strongly than the diffuse TS', 'Water raises the temperature', 'The TS becomes linear'], a: 1, w: 'Reactant stabilised more than the TS → higher barrier.'},
    {q: 'PCM and SMD are', o: ['Basis sets', 'Implicit (continuum) solvent models', 'ML algorithms', 'TS search methods'], a: 1, w: 'They model bulk solvent as a polarisable continuum.'},
    {q: 'Explicit solvent molecules are added when', o: ['Never', 'Specific H-bonds or proton shuttles matter', 'The molecule is linear', 'Using HF only'], a: 1, w: 'e.g. water-assisted proton transfer in enolisation.'},
    {q: 'A direct intramolecular 1,3-proton shift in keto-enol tautomerism has a high barrier because', o: ['It is exothermic', 'The TS is a strained four-membered ring', 'Enols do not exist', 'It needs light'], a: 1, w: 'Water or acid/base catalysis gives larger, less strained rings.'},
    {q: 'Lowering a barrier by 10 kJ/mol at 298 K speeds a reaction by about', o: ['2 times', '10 times', '57 times', '1000 times'], a: 2, w: 'exp(10000/(8.314 × 298)) ≈ 57.'},
    {q: 'In a multistep profile the rate-limiting step is the one whose', o: ['Individual barrier is largest', 'TS is highest relative to the lowest preceding state', 'Product is lowest', 'Intermediate is lowest'], a: 1, w: 'Compare TS energies on the whole profile, not isolated step barriers.'},
    {q: 'By the Hammond postulate, the TS of a strongly exothermic step resembles', o: ['The products', 'The reactants', 'The solvent', 'Neither'], a: 1, w: 'It is closer in energy to the reactants.'}
  ],
  exam: [
    {q: 'Discuss gas-phase and solvation influence using computational study for the SN2 reaction with suitable examples. (10 marks) [Model Question 8]', m: 10, ans: String.raw`<p><b>Why SN2</b> (1): most QM calculations are gas phase; SN1 needs ion-pair separation (large electrostatic barrier), so SN2 is the model reaction.</p>
<p><b>Gas-phase mechanism</b> (3): Y⁻ + RX form an ion-dipole complex ID1; backside attack through one TS with trigonal bipyramidal carbon (Walden inversion, one imaginary frequency); exit complex ID2; products. Double-well PES sketch (universal for gas-phase SN2). Example Cl⁻ + CH₃Cl (identity) or Cl⁻ + CH₃Br.</p>
<p><b>Solvent effect</b> (3): in water the rate falls by up to 10²⁰ (ΔΔG‡ ≈ RT ln 10²⁰ ≈ 114 kJ mol⁻¹ at 298 K); the small anion (Cl⁻) is strongly solvated, the charge-dispersed TS much less, so the barrier rises; wells vanish; potential of mean force (solid) vs HF/6-31G* gas energies (dashed) sketch.</p>
<p><b>How it is computed</b> (2): optimise, frequencies, TS search, IRC in gas phase; solvent via implicit models (PCM/SMD) plus explicit waters or QM/MM-MD for free-energy profiles.</p>
<p><b>Conclusion</b> (1): gas phase gives intrinsic reactivity; solvent can change barriers and even mechanism; effects are system-dependent.</p>`},
    {q: 'Outline the step-wise procedure used to predict a reaction mechanism computationally. Explain the role of the transition state, frequency calculation and IRC. (8 marks)', m: 8, ans: String.raw`<p>Steps (5): (1) optimise reactants and products (no imaginary frequencies); (2) propose elementary steps by chemical intuition (bonds broken/formed, intermediates); (3) locate each TS (scan, QST2/QST3, eigenvector following, NEB) and confirm exactly one imaginary frequency whose motion is the expected bond change; (4) IRC from TS to both sides to verify connectivity; (5) build the energy profile, read Eₐ, ΔE, ΔG (with ZPE/thermal corrections and solvation), compare pathways.</p>
<p>Roles (3): TS gives the barrier and so the rate (Eyring/Arrhenius); frequencies classify stationary points and supply ZPE/thermochemistry; IRC proves the TS links the intended minima.</p>`},
    {q: 'DFT energies (Hartree): reactant −100.2000, TS −100.1720, product −100.2350. Calculate Eₐ, ΔE and the reverse barrier in kJ mol⁻¹. If a catalyst lowers Eₐ by 10 kJ mol⁻¹, by what factor does the rate increase at 298 K? (5 marks)', m: 5, ans: String.raw`<p>Eₐ = 0.0280 × 2625.5 = 73.5 kJ mol⁻¹ (1); ΔE = −0.0350 × 2625.5 = −91.9 kJ mol⁻¹, exothermic (1); reverse barrier = 0.0630 × 2625.5 = 165.4 kJ mol⁻¹ (1); rate factor = exp(10000/(8.314 × 298)) = e<sup>4.04</sup> ≈ 57 (2).</p>`},
    {q: 'How can computational chemistry help to establish the mechanism of ketone enolisation? Compare gas-phase and solution-phase treatments. (8 marks)', m: 8, ans: String.raw`<p>Keto ⇌ enol, R–CO–CH₂R′ ⇌ R–C(OH)=CHR′, catalysed by H⁺ or base (1).</p>
<p>Calculations (3): optimise keto, enol, enolate/protonated ketone and proton-transfer structures; frequencies classify minima (0 imaginary) and TS (1 imaginary); IRC confirms each TS connects the intended species; compare energies of direct 1,3-H shift (strained 4-membered TS, high barrier) vs water-assisted shuttle and acid/base routes (lower).</p>
<p>Questions answered (2): direct vs assisted transfer; which proton-transfer step is rate-limiting; whether a discrete intermediate exists; effect of catalyst, geometry, H-bonding.</p>
<p>Gas vs solution (2): gas = intrinsic baseline, charge-separated species costly; solution = implicit PCM/SMD plus explicit waters for H-bonds/proton shuttles; solvation stabilises ions and polar TS, can change preferred path; effect is system-dependent.</p>`},
    {q: 'A two-step reaction has relative energies (kJ mol⁻¹): R 0, TS1 +82.4, I +54.3, TS2 +110.8, P −70.4. Sketch the profile, identify the rate-limiting step and the overall barrier, and state the nature of each stationary point in terms of imaginary frequencies. (6 marks)', m: 6, ans: String.raw`<p>Sketch with labels (2). Step barriers 82.4 (R → TS1) and 56.4 (I → TS2), but TS2 is the highest point and I is above R, so overall barrier = 110.8 kJ mol⁻¹ and step 2 is rate-limiting (2). R, I, P: minima, 0 imaginary frequencies; TS1, TS2: one imaginary frequency each (1). Overall exothermic by 70.4 kJ mol⁻¹ (1).</p>`},
    {q: 'A computed free energy of activation is 80 kJ mol⁻¹ for a unimolecular step. Using the Eyring equation, calculate the rate constant and half-life at 298 K. How would they change if solvation raised ΔG‡ by 20 kJ mol⁻¹? (5 marks)', m: 5, ans: String.raw`<p>k = (k<sub>B</sub>T/h) e<sup>−ΔG‡/RT</sup> = 6.21 × 10¹² × e<sup>−32.3</sup> = 0.060 s⁻¹ (2); t½ = ln2/k = 11.6 s (1). With 100 kJ mol⁻¹: k = 1.9 × 10⁻⁵ s⁻¹, t½ ≈ 3.7 × 10⁴ s ≈ 10 h, about 3200 times slower (2).</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var HA = 2625.5, R = 8.314, KB = 1.380649e-23, H = 6.62607e-34;
    g('prof').addEventListener('click', function () {
      var one = g('one').checked, T = parseFloat(g('t').value), out = g('pout');
      var names = one ? ['R', 'TS', 'P'] : ['R', 'TS1', 'I', 'TS2', 'P'], keys = one ? ['e0', 'e1', 'e4'] : ['e0', 'e1', 'e2', 'e3', 'e4'], E = [], i;
      for (i = 0; i < keys.length; i++) { E.push(parseFloat(g(keys[i]).value)); if (isNaN(E[i])) { out.textContent = 'Fill in every energy.'; return; } }
      if (!(T > 0)) { out.textContent = 'Enter a temperature in K.'; return; }
      var rel = [];
      for (i = 0; i < E.length; i++) rel.push((E[i] - E[0]) * HA);
      var lo = 1e9, best = -1e9, bi = 0, low = 0;
      for (i = 0; i < rel.length; i++) { if (i % 2 === 0) { if (rel[i] < lo) lo = rel[i]; } else { if (rel[i] - lo > best) { best = rel[i] - lo; bi = i; low = lo; } } }
      var mn = Math.min.apply(null, rel), mx = Math.max.apply(null, rel), span = Math.max(mx - mn, 1);
      var W = 520, Hh = 200, n = rel.length, xs = [], ys = [];
      for (i = 0; i < n; i++) { xs.push(50 + i * (W - 100) / (n - 1)); ys.push(30 + (mx - rel[i]) / span * (Hh - 70)); }
      var d = 'M' + (xs[0] - 30) + ' ' + ys[0].toFixed(1) + ' L' + xs[0] + ' ' + ys[0].toFixed(1);
      for (i = 1; i < n; i++) { var m = (xs[i - 1] + xs[i]) / 2; d += ' C' + m.toFixed(1) + ' ' + ys[i - 1].toFixed(1) + ' ' + m.toFixed(1) + ' ' + ys[i].toFixed(1) + ' ' + xs[i].toFixed(1) + ' ' + ys[i].toFixed(1); }
      d += ' L' + (xs[n - 1] + 30) + ' ' + ys[n - 1].toFixed(1);
      var svg = '<svg class="fig" viewBox="0 0 ' + W + ' ' + Hh + '" role="img" aria-label="Computed energy profile"><path d="' + d + '" fill="none" class="s-blue" stroke-width="3"/>';
      for (i = 0; i < n; i++) { var ts = i % 2 === 1; svg += '<circle cx="' + xs[i].toFixed(1) + '" cy="' + ys[i].toFixed(1) + '" r="5" class="' + (i === bi ? 'd-red' : (ts ? 'd-amber' : 'd-green')) + '"/><text x="' + xs[i].toFixed(1) + '" y="' + (ts ? ys[i] - 10 : ys[i] + 20).toFixed(1) + '" text-anchor="middle" font-size="12">' + names[i] + ' ' + (rel[i] >= 0 ? '+' : '') + rel[i].toFixed(1) + '</text>'; }
      svg += '</svg>';
      var k = KB * T / H * Math.exp(-best * 1000 / (R * T));
      var s = 'Relative energies (kJ mol⁻¹): ';
      for (i = 0; i < n; i++) s += names[i] + ' ' + rel[i].toFixed(1) + (i < n - 1 ? ', ' : '');
      s += '<br>ΔE (reaction) = <b>' + rel[n - 1].toFixed(1) + ' kJ mol⁻¹</b> (' + (rel[n - 1] < 0 ? 'exothermic' : 'endothermic') + '); = ' + (rel[n - 1] / 4.184).toFixed(1) + ' kcal mol⁻¹';
      s += '<br>Rate-limiting TS: <b>' + names[bi] + '</b>, effective barrier ' + best.toFixed(1) + ' kJ mol⁻¹ measured from the lowest earlier state (' + low.toFixed(1) + ')';
      if (best <= 0) s += '<br>No positive barrier: check your energies.';
      else s += '<br>Treating this barrier as ΔG‡ (Eyring, T = ' + T + ' K): k ≈ ' + k.toExponential(2) + ' s⁻¹, t½ ≈ ' + (Math.LN2 / k).toExponential(2) + ' s';
      out.innerHTML = s + svg;
    });
    g('rate').addEventListener('click', function () {
      var G1 = parseFloat(g('g1').value), dG = parseFloat(g('dg').value), T = parseFloat(g('tk').value), out = g('rout');
      if (isNaN(G1) || isNaN(dG) || !(T > 0)) { out.textContent = 'Enter numbers (T in K).'; return; }
      var k1 = KB * T / H * Math.exp(-G1 * 1000 / (R * T)), k2 = KB * T / H * Math.exp(-(G1 + dG) * 1000 / (R * T)), f = Math.exp(-dG * 1000 / (R * T));
      out.innerHTML = 'k<sub>B</sub>T/h = ' + (KB * T / H).toExponential(3) + ' s⁻¹<br>Barrier ' + G1 + ': k = ' + k1.toExponential(3) + ' s⁻¹, t½ = ' + (Math.LN2 / k1).toExponential(3) + ' s<br>Barrier ' + (G1 + dG) + ': k = ' + k2.toExponential(3) + ' s⁻¹, t½ = ' + (Math.LN2 / k2).toExponential(3) + ' s<br>Rate ratio new/old = <b>' + (f >= 1e4 || f < 1e-3 ? f.toExponential(2) : f.toFixed(3)) + '</b>';
    });
    g('prof').click(); g('rate').click();
  }
});

COURSE.lessons.push({
  id: 'm5-9',
  mod: 5,
  title: 'AI and machine learning to screen semiconductors',
  min: 40,
  hy: true,
  html: String.raw`
<p class="lead">A DFT band-gap calculation takes minutes to hours per material, but the number of possible compounds (elements mixed in different ratios and crystal structures) runs into millions. Machine learning learns the link between a material's composition or structure and its properties from existing data, then predicts new materials almost instantly. Quantum chemistry and AI are partners: one supplies accurate data, the other searches fast.</p>

<div class="box exam"><p class="t">Where this is examined</p><p>Model Question 9 on your slides: "Examine the role of AI/ML in identifying novel materials." Expect the workflow, the properties table and the methods list; a numerical twist (MAE/RMSE, band gap to wavelength, tolerance factor) suits a 5-mark part.</p></div>

<h2>1. Computational chemistry and AI/ML (slides)</h2>
<svg class="fig" viewBox="0 0 560 250" role="img" aria-label="Speed versus accuracy: computational chemistry is accurate but slow, machine learning is fast but data-dependent, combining them gives accuracy with speed"><line x1="60" y1="210" x2="530" y2="210" stroke="currentColor"/><line x1="60" y1="210" x2="60" y2="20" stroke="currentColor"/><line x1="470.0" y1="210.0" x2="523.0" y2="210.0" class="s-gray" stroke-width="1.5"/><polygon points="530.0,210.0 523.0,213.8 523.0,206.2" class="d-gray"/><line x1="60.0" y1="60.0" x2="60.0" y2="27.0" class="s-gray" stroke-width="1.5"/><polygon points="60.0,20.0 63.9,27.0 56.1,27.0" class="d-gray"/><text x="300" y="235" text-anchor="middle" font-size="12">speed (candidates per day) →</text><text x="28" y="120" font-size="12" text-anchor="middle" transform="rotate(-90 28 120)">accuracy →</text><circle cx="130" cy="60" r="34" class="s-blue f-blue" stroke-width="2"/><text x="130" y="56" text-anchor="middle" font-size="11">quantum</text><text x="130" y="70" text-anchor="middle" font-size="11">chemistry</text><text x="175" y="40" font-size="11" class="t-blue">physics-based: accurate, slow</text><circle cx="450" cy="160" r="34" class="s-amber f-amber" stroke-width="2"/><text x="450" y="164" text-anchor="middle" font-size="12">AI/ML</text><text x="410" y="112" text-anchor="middle" font-size="11" class="t-amber">data-driven: fast, data-dependent</text><circle cx="400" cy="65" r="34" class="s-green f-green" stroke-width="2"/><text x="400" y="61" text-anchor="middle" font-size="11">combined</text><text x="400" y="75" text-anchor="middle" font-size="11">effort</text><text x="400" y="28" text-anchor="middle" font-size="11" class="t-green">accuracy with speed</text><line x1="164.0" y1="72.0" x2="359.0" y2="68.1" class="s-green" stroke-width="1.5"/><polygon points="366.0,68.0 359.1,72.0 358.9,64.3" class="d-green"/><line x1="436.0" y1="132.0" x2="417.9" y2="104.8" class="s-green" stroke-width="1.5"/><polygon points="414.0,99.0 421.1,102.7 414.7,107.0" class="d-green"/></svg>
<div class="tw"><table>
<tr><th class="l">Approach</th><th class="l">How it works</th><th class="l">Strength / weakness</th></tr>
<tr><td class="l b">Computational chemistry</td><td class="l">physics-based methods (QM, MM, MD) to investigate chemical systems</td><td class="l">high accuracy but slow</td></tr>
<tr><td class="l y">AI/ML approach</td><td class="l">data-driven: learns patterns from examples and makes predictions</td><td class="l">fast but data-dependent</td></tr>
<tr><td class="l g">Combined effort</td><td class="l">QM generates training data and checks the best hits; ML searches the huge space</td><td class="l">accuracy with speed</td></tr>
</table></div>
<div class="cards">
<div class="card2 blue"><b>Advantages AI/ML gives computational chemistry (slides)</b><ul><li>Faster prediction of molecular properties (energy, spectra, geometry).</li><li>Drug discovery and material design; prediction of biological activity.</li><li>Faster reaction pathway analysis; efficient molecular dynamics (ML force fields).</li><li>Accelerates quantum chemistry: prediction of wave functions or electron densities.</li></ul></div>
<div class="card2 green"><b>What is AI-driven screening? (slides)</b><p>A computational approach that uses existing materials data and trained machine-learning models to <b>predict the properties of potential new materials</b>. AI/ML makes the search faster and more systematic: Data → AI model → Decision/prediction.</p></div>
</div>

<h2>2. The screening workflow</h2>
<svg class="fig" viewBox="0 0 640 250" role="img" aria-label="AI screening workflow: define goal, collect data, prepare data, train model, screen candidates, validate predictions, with feedback from validation to data"><rect x="20" y="20" width="180" height="70" rx="8" class="s-blue f-blue" stroke-width="1.5"/><text x="110" y="43" text-anchor="middle" font-size="12">1. define goal</text><text x="110" y="59" text-anchor="middle" font-size="12">application + target</text><text x="110" y="75" text-anchor="middle" font-size="12">properties</text><rect x="230" y="20" width="180" height="70" rx="8" class="s-teal f-teal" stroke-width="1.5"/><text x="320" y="43" text-anchor="middle" font-size="12">2. data collection</text><text x="320" y="59" text-anchor="middle" font-size="12">databases, papers,</text><text x="320" y="75" text-anchor="middle" font-size="12">DFT calculations</text><rect x="440" y="20" width="180" height="70" rx="8" class="s-purple f-purple" stroke-width="1.5"/><text x="530" y="43" text-anchor="middle" font-size="12">3. data preparation</text><text x="530" y="59" text-anchor="middle" font-size="12">clean, standardise,</text><text x="530" y="75" text-anchor="middle" font-size="12">descriptors</text><rect x="440" y="150" width="180" height="70" rx="8" class="s-amber f-amber" stroke-width="1.5"/><text x="530" y="173" text-anchor="middle" font-size="12">4. model training</text><text x="530" y="189" text-anchor="middle" font-size="12">learn composition/</text><text x="530" y="205" text-anchor="middle" font-size="12">structure → property</text><rect x="230" y="150" width="180" height="70" rx="8" class="s-green f-green" stroke-width="1.5"/><text x="320" y="173" text-anchor="middle" font-size="12">5. candidate screening</text><text x="320" y="189" text-anchor="middle" font-size="12">predict and rank</text><text x="320" y="205" text-anchor="middle" font-size="12">unseen materials</text><rect x="20" y="150" width="180" height="70" rx="8" class="s-red f-red" stroke-width="1.5"/><text x="110" y="173" text-anchor="middle" font-size="12">6. validation</text><text x="110" y="189" text-anchor="middle" font-size="12">high-level calculation</text><text x="110" y="205" text-anchor="middle" font-size="12">and experiment</text><line x1="200.0" y1="55.0" x2="223.0" y2="55.0" class="s-gray" stroke-width="2"/><polygon points="230.0,55.0 223.0,58.9 223.0,51.1" class="d-gray"/><line x1="410.0" y1="55.0" x2="433.0" y2="55.0" class="s-gray" stroke-width="2"/><polygon points="440.0,55.0 433.0,58.9 433.0,51.1" class="d-gray"/><line x1="530.0" y1="90.0" x2="530.0" y2="143.0" class="s-gray" stroke-width="2"/><polygon points="530.0,150.0 526.1,143.0 533.9,143.0" class="d-gray"/><line x1="440.0" y1="185.0" x2="417.0" y2="185.0" class="s-gray" stroke-width="2"/><polygon points="410.0,185.0 417.0,181.2 417.0,188.8" class="d-gray"/><line x1="230.0" y1="185.0" x2="207.0" y2="185.0" class="s-gray" stroke-width="2"/><polygon points="200.0,185.0 207.0,181.2 207.0,188.8" class="d-gray"/><path d="M110 150 C110 120 300 120 315 92" fill="none" class="s-gray" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="312.0" y1="100.0" x2="314.4" y2="96.0" class="s-gray" stroke-width="2"/><polygon points="318.0,90.0 317.7,98.0 311.1,94.0" class="d-gray"/><text x="150" y="132" font-size="11" class="t-mute">feedback: new data (active learning)</text><text x="320" y="242" text-anchor="middle" font-size="11" class="t-mute">workflow as on your slides (data → AI model → decision/prediction)</text></svg>
<div class="steps">
<div class="st"><b>1. Object/goal defining:</b> select the application and the required properties, e.g. a band gap of 1.1-1.7 eV and good stability for a solar absorber.</div>
<div class="st"><b>2. Data collection:</b> obtain reliable structures and properties from databases (Materials Project, AFLOW, OQMD, JARVIS, C2DB for 2-D materials), publications, or new computational calculations.</div>
<div class="st"><b>3. Data preparation:</b> remove duplicates, standardise units, deal with missing values, and build <b>descriptors</b> (features): composition-based (electronegativity, ionic radius, valence electron count, atomic mass, ionisation energy) or structure-based (coordination, bond lengths, tolerance factor, or the crystal as a graph of atoms and bonds).</div>
<div class="st"><b>4. Model training:</b> teach the model, from known examples, how composition and structure relate to the property. Hold back a test set (or use cross-validation) and measure the error (MAE, RMSE, R²).</div>
<div class="st"><b>5. Candidate screening:</b> predict properties for previously unexamined materials (10⁵-10⁶ of them in minutes) and rank them against the screening criteria.</div>
<div class="st"><b>6. Validation of prediction:</b> check the shortlist with high-level calculations (e.g. hybrid HSE06 DFT, because standard PBE underestimates gaps) and experimental measurement before drawing conclusions. New results feed back into the data (active learning).</div>
</div>

<h2>3. Properties used in semiconductor screening (slides)</h2>
<div class="tw"><table>
<tr><th class="l">Property</th><th class="l">Significance</th></tr>
<tr><td class="l">Band gap</td><td class="l">minimum photon energy needed to excite an electron across the gap: $E_g = hc/\lambda$, i.e. $\lambda_{max}$ (nm) ≈ 1240/E<sub>g</sub> (eV)</td></tr>
<tr><td class="l">Band-edge positions</td><td class="l">whether the material suits electronic contacts, photocatalysis (edges must straddle the water redox levels) or solar energy conversion</td></tr>
<tr><td class="l">Carrier mobility</td><td class="l">how readily electrons and holes move through the material</td></tr>
<tr><td class="l">Optical absorption</td><td class="l">how effectively the material absorbs light at different wavelengths (direct vs indirect gap)</td></tr>
<tr><td class="l">Structural stability</td><td class="l">whether the crystal structure is energetically (energy above the convex hull) or dynamically (no imaginary phonons) viable</td></tr>
<tr><td class="l">Defect properties</td><td class="l">how vacancies, impurities and dopants affect electronic behaviour</td></tr>
<tr><td class="l">Thermal stability</td><td class="l">whether properties survive operating conditions</td></tr>
<tr><td class="l">Elemental abundance and toxicity</td><td class="l">cost, availability and environmental suitability (e.g. avoid Pb, Cd; In and Te are scarce)</td></tr>
</table></div>
<svg class="fig" viewBox="0 0 620 230" role="img" aria-label="Band gap windows: 1.1 to 1.7 eV for single-junction solar cells, about 1.8 to 3 eV for water-splitting photocatalysts, above 3 eV for wide-gap power electronics and UV devices, with example materials placed on the scale"><rect x="188.5" y="30" width="81.0" height="120" class="f-green"/><rect x="283.0" y="30" width="162.0" height="120" class="f-blue"/><rect x="445.0" y="30" width="135.0" height="120" class="f-purple"/><text x="229.0" y="22" text-anchor="middle" font-size="11" class="t-green">solar cell 1.1-1.7</text><text x="364.0" y="22" text-anchor="middle" font-size="11" class="t-blue">photocatalyst ≈1.8-3</text><text x="512.5" y="22" text-anchor="middle" font-size="11" class="t-purple">wide gap &gt; 3</text><line x1="40" y1="150" x2="580" y2="150" stroke="currentColor"/><line x1="40.0" y1="150" x2="40.0" y2="156" stroke="currentColor"/><text x="40.0" y="170" text-anchor="middle" font-size="11">0</text><line x1="175.0" y1="150" x2="175.0" y2="156" stroke="currentColor"/><text x="175.0" y="170" text-anchor="middle" font-size="11">1</text><line x1="310.0" y1="150" x2="310.0" y2="156" stroke="currentColor"/><text x="310.0" y="170" text-anchor="middle" font-size="11">2</text><line x1="445.0" y1="150" x2="445.0" y2="156" stroke="currentColor"/><text x="445.0" y="170" text-anchor="middle" font-size="11">3</text><line x1="580.0" y1="150" x2="580.0" y2="156" stroke="currentColor"/><text x="580.0" y="170" text-anchor="middle" font-size="11">4</text><text x="310" y="190" text-anchor="middle" font-size="12">band gap (eV)</text><circle cx="130.4" cy="82" r="4" class="d-red"/><text x="130.4" y="75" text-anchor="middle" font-size="10">Ge 0.67</text><circle cx="191.2" cy="58" r="4" class="d-red"/><text x="191.2" y="51" text-anchor="middle" font-size="10">Si 1.12</text><circle cx="215.5" cy="106" r="4" class="d-red"/><text x="215.5" y="99" text-anchor="middle" font-size="10">CsSnI₃ 1.30</text><circle cx="231.7" cy="82" r="4" class="d-red"/><text x="231.7" y="75" text-anchor="middle" font-size="10">GaAs 1.42</text><circle cx="256.0" cy="130" r="4" class="d-red"/><text x="256.0" y="123" text-anchor="middle" font-size="10">MAPbI₃ 1.60</text><circle cx="323.5" cy="82" r="4" class="d-red"/><text x="323.5" y="75" text-anchor="middle" font-size="10">Cu₂O 2.10</text><circle cx="364.0" cy="106" r="4" class="d-red"/><text x="364.0" y="99" text-anchor="middle" font-size="10">BiVO₄ 2.40</text><circle cx="472.0" cy="82" r="4" class="d-red"/><text x="472.0" y="75" text-anchor="middle" font-size="10">TiO₂ 3.20</text><circle cx="499.0" cy="130" r="4" class="d-red"/><text x="499.0" y="123" text-anchor="middle" font-size="10">GaN 3.40</text><circle cx="494.9" cy="58" r="4" class="d-red"/><text x="494.9" y="51" text-anchor="middle" font-size="10">ZnO 3.37</text><text x="310" y="215" text-anchor="middle" font-size="10" class="t-mute">approximate experimental room-temperature gaps; windows are typical targets, not strict limits</text></svg>

<h2>4. Methods and advantages</h2>
<div class="cards">
<div class="card2 purple"><b>Common methods (slides)</b><ul><li><b>Linear regression</b>: property as a weighted sum of descriptors; simple baseline.</li><li><b>Random forest</b>: many decision trees vote/average; robust on small tabular data.</li><li><b>Gradient boosting</b>: trees added one by one, each correcting the last.</li><li><b>Neural networks</b>: layers of weighted sums with non-linear activations.</li><li><b>Graph neural networks</b> (CGCNN, MEGNet, ALIGNN): the crystal is a graph (atoms = nodes, bonds = edges).</li><li><b>Active learning</b>: the model picks which new calculation would teach it most.</li></ul></div>
<div class="card2 green"><b>Advantages (slides)</b><ul><li><b>Speed</b>: milliseconds per prediction vs hours per DFT job.</li><li><b>Reduced computational cost</b>: expensive methods only on the shortlist.</li><li><b>Efficient exploration</b> of huge chemical spaces.</li></ul><b>Limits</b><ul><li>Only as good as the training data (PBE gap errors propagate).</li><li>Unreliable far outside the training data.</li><li>Predictions must be verified; synthesisability not guaranteed.</li></ul></div>
</div>
<div class="box formula"><p class="t">Numbers used in screening</p>
$$\text{MAE} = \frac1n\sum|y_{pred} - y_{true}| \qquad \text{RMSE} = \sqrt{\frac1n\sum(y_{pred} - y_{true})^2} \qquad R^2 = 1 - \frac{\sum(y_{pred} - y_{true})^2}{\sum(y_{true} - \bar y)^2}$$
$$\lambda_{max}\,(\text{nm}) = \frac{1239.8}{E_g\,(\text{eV})} \qquad \text{Goldschmidt: } t = \frac{r_A + r_X}{\sqrt2\,(r_B + r_X)}, \ \text{perovskite ABX}_3 \text{ likely for } 0.8 \lesssim t \lesssim 1.0$$</div>
<svg class="fig" viewBox="0 0 420 400" role="img" aria-label="Parity plot of ML-predicted versus DFT band gaps for five materials, with the ideal y = x line and a band of plus or minus the MAE"><line x1="60" y1="360" x2="370" y2="360" stroke="currentColor"/><line x1="60" y1="360" x2="60" y2="50" stroke="currentColor"/><polygon points="60.0,346.8 346.8,60.0 360.0,73.2 73.2,360.0" class="f-amber"/><line x1="60.0" y1="360.0" x2="360.0" y2="60.0" class="s-gray" stroke-dasharray="5 4"/><text x="60.0" y="378" text-anchor="middle" font-size="11">0</text><text x="50" y="364.0" text-anchor="end" font-size="11">0</text><text x="135.0" y="378" text-anchor="middle" font-size="11">1</text><text x="50" y="289.0" text-anchor="end" font-size="11">1</text><text x="210.0" y="378" text-anchor="middle" font-size="11">2</text><text x="50" y="214.0" text-anchor="end" font-size="11">2</text><text x="285.0" y="378" text-anchor="middle" font-size="11">3</text><text x="50" y="139.0" text-anchor="end" font-size="11">3</text><text x="360.0" y="378" text-anchor="middle" font-size="11">4</text><text x="50" y="64.0" text-anchor="end" font-size="11">4</text><text x="215" y="396" text-anchor="middle" font-size="12">DFT (reference) gap, eV</text><text x="20" y="205" font-size="12" text-anchor="middle" transform="rotate(-90 20 205)">ML-predicted gap, eV</text><circle cx="144.0" cy="262.5" r="6" class="d-blue"/><circle cx="236.2" cy="202.5" r="6" class="d-blue"/><circle cx="131.2" cy="296.2" r="6" class="d-blue"/><circle cx="292.5" cy="105.0" r="6" class="d-blue"/><circle cx="195.0" cy="228.8" r="6" class="d-blue"/><text x="90" y="70" font-size="11" class="t-amber">shaded: within ±MAE (0.18 eV)</text><text x="90" y="86" font-size="11" class="t-mute">dashed: perfect prediction (y = x)</text></svg>
<p>RMSE ≥ MAE always; RMSE punishes large errors more. A model with MAE 0.18 eV cannot reliably decide whether a gap of 1.75 eV is inside a 1.1-1.7 eV window, so borderline candidates are kept for DFT checking rather than thrown away.</p>

<div class="tool"><p class="tt">Screening simulator <span>20 known semiconductors (approximate experimental gaps) standing in for ML predictions</span></p>
<div class="row">Gap window from <input data-x="lo" type="number" step="0.05" value="1.1" style="width:70px"> to <input data-x="hi" type="number" step="0.05" value="1.7" style="width:70px"> eV; model MAE <input data-x="mae" type="number" step="0.05" value="0.2" style="width:70px"> eV</div>
<div class="row"><label><input data-x="tox" type="checkbox" checked> exclude toxic (Pb, Cd, As)</label> <label><input data-x="sc" type="checkbox"> exclude scarce (In, Te, Ga, Ge)</label> <button class="btn p" data-x="scr">Screen</button></div>
<div class="out" data-x="sout"></div></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (model error)</p>
<p class="q">An ML model predicts band gaps (eV) of five materials as 1.30, 2.10, 0.85, 3.40, 1.75; their DFT values are 1.12, 2.35, 0.95, 3.10, 1.80. Find MAE, RMSE and R². Which pass a 1.1-1.7 eV solar screen?</p>
<p class="sol">Solution</p>
<ol><li>Absolute errors: 0.18, 0.25, 0.10, 0.30, 0.05; MAE = 0.88/5 = 0.176 eV.</li>
<li>Squares: 0.0324, 0.0625, 0.0100, 0.0900, 0.0025; mean 0.03948; RMSE = 0.199 eV.</li>
<li>Mean of DFT values 1.864; $\sum(y - \bar y)^2$ = 3.157; R² = 1 − 0.1974/3.157 = 0.94.</li>
<li>Predictions in 1.1-1.7: only material 1 (1.30). Material 5 (1.75) is within one MAE of the edge: keep it as borderline.</li></ol>
<p class="ans">Answer: MAE 0.18 eV, RMSE 0.20 eV, R² 0.94; material 1 passes, material 5 is borderline.</p></div>

<div class="wex"><p class="lab">Worked example 2 (band gap and light)</p>
<p class="q">Find the longest wavelength absorbed by Si (1.12 eV), GaAs (1.42 eV) and TiO₂ (anatase, 3.2 eV). Which could use visible light?</p>
<p class="sol">Solution</p>
<ol><li>Si: 1239.8/1.12 = 1107 nm (near IR, absorbs all visible).</li>
<li>GaAs: 1239.8/1.42 = 873 nm.</li>
<li>TiO₂: 1239.8/3.2 = 387 nm: ultraviolet only.</li></ol>
<p class="ans">Answer: Si and GaAs absorb visible light; TiO₂ needs UV, which is why screening for visible-light photocatalysts targets smaller gaps (about 1.8-3 eV) with suitable band edges.</p></div>

<div class="wex"><p class="lab">Worked example 3 (tolerance factor as a descriptor)</p>
<p class="q">Radii (Å): Cs⁺ 1.88, MA⁺ 2.17, FA⁺ 2.53, Pb²⁺ 1.19, I⁻ 2.20. Compute t for CsPbI₃, MAPbI₃ and FAPbI₃.</p>
<p class="sol">Solution</p>
<ol><li>Denominator $\sqrt2(1.19 + 2.20) = 4.794$.</li>
<li>CsPbI₃: 4.08/4.794 = 0.851; MAPbI₃: 4.37/4.794 = 0.912; FAPbI₃: 4.73/4.794 = 0.987.</li></ol>
<p class="ans">Answer: 0.85, 0.91, 0.99: all in the perovskite window. Such descriptors are cheap to compute for every candidate and are fed to ML models (with Shannon radii Sr²⁺ 1.44, Ti⁴⁺ 0.605, O²⁻ 1.40 Å, SrTiO₃ gives t = 1.00, the ideal cubic perovskite).</p></div>

<div class="wex"><p class="lab">Worked example 4 (why screen with ML at all?)</p>
<p class="q">A PBE band-gap calculation takes about 1 CPU-hour per material; an ML prediction takes about 1 ms. Compare the cost of screening 10⁵ hypothetical compounds.</p>
<p class="sol">Solution</p>
<ol><li>DFT: 10⁵ CPU-hours ≈ 11.4 CPU-years (still weeks on a large cluster).</li>
<li>ML: 10⁵ × 1 ms = 100 s on a laptop.</li>
<li>Then run accurate (HSE06) DFT on, say, the top 50: 50 jobs.</li></ol>
<p class="ans">Answer: about 10⁶ times faster for the search step; the costly method is spent only on the shortlist (illustrative timings).</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Believing ML replaces DFT or experiment. It narrows the search; hits must be verified (slides: "validation of prediction").</li>
<li>Training on PBE gaps and forgetting they are systematically too small (Si: about 0.6 eV with PBE vs 1.12 eV experimental).</li>
<li>Screening on band gap alone: stability, band edges, toxicity, abundance and defects decide whether a material is useful.</li>
<li>Throwing away candidates just outside the window when the model error is comparable to the distance.</li>
<li>Confusing MAE and RMSE, or quoting training-set error instead of test-set error.</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">AI-driven screening</div><div class="bk">Use existing data + trained ML models to predict properties of new materials quickly.</div></div>
<div class="flip"><div class="fr">Workflow (6)</div><div class="bk">Goal → data collection → data preparation → model training → candidate screening → validation.</div></div>
<div class="flip"><div class="fr">Comp chem vs ML</div><div class="bk">Physics-based, accurate, slow vs data-driven, fast, data-dependent; combined = accuracy with speed.</div></div>
<div class="flip"><div class="fr">Screening properties</div><div class="bk">Band gap, band edges, mobility, absorption, structural and thermal stability, defects, abundance/toxicity.</div></div>
<div class="flip"><div class="fr">Methods</div><div class="bk">Linear regression, random forest, gradient boosting, neural networks, graph neural networks, active learning.</div></div>
<div class="flip"><div class="fr">Advantages</div><div class="bk">Speed, reduced computational cost, efficient exploration.</div></div>
<div class="flip"><div class="fr">Solar window</div><div class="bk">About 1.1-1.7 eV (Si 1.12, GaAs 1.42, MAPbI₃ ≈1.6).</div></div>
<div class="flip"><div class="fr">MAE / RMSE</div><div class="bk">Mean absolute error; root mean square error (≥ MAE).</div></div>
<div class="flip"><div class="fr">λ from Eg</div><div class="bk">λ (nm) ≈ 1240 / Eg (eV).</div></div>
</div>
`,
  quiz: [
    {q: 'AI-driven screening of materials means', o: ['Synthesising every compound', 'Using existing data and trained ML models to predict properties of new materials', 'Running DFT on all compounds', 'Reading the literature by hand'], a: 1, w: 'Slides definition.'},
    {q: 'Computational chemistry vs AI/ML (slides): AI/ML is', o: ['Slow but physics-based', 'Fast but data-dependent', 'Exact', 'Only for small molecules'], a: 1, w: 'Comp chem: accurate but slow; ML: fast but data-dependent.'},
    {q: 'The first step of the screening workflow is', o: ['Model training', 'Defining the goal (application and properties)', 'Validation', 'Synthesis'], a: 1, w: 'Object/goal defining comes first.'},
    {q: 'Removing duplicates, standardising units and building descriptors belongs to', o: ['Data collection', 'Data preparation', 'Candidate screening', 'Validation'], a: 1, w: 'Data preparation.'},
    {q: 'The band gap determines', o: ['Crystal density', 'The minimum photon energy that can excite an electron across the gap', 'Melting point', 'Toxicity'], a: 1, w: 'λmax ≈ 1240/Eg nm.'},
    {q: 'Band-edge positions matter most for deciding suitability for', o: ['Photocatalysis and contacts', 'Density', 'Colour of the powder only', 'Magnetism'], a: 0, w: 'Edges must straddle water redox levels for water splitting.'},
    {q: 'Which is NOT listed as an ML method on your slides?', o: ['Random forest', 'Gradient boosting', 'Graph neural networks', 'Hartree-Fock'], a: 3, w: 'HF is a quantum chemistry method, not ML.'},
    {q: 'In a graph neural network for crystals, atoms are', o: ['Edges', 'Nodes', 'Labels', 'Ignored'], a: 1, w: 'Atoms = nodes, bonds = edges.'},
    {q: 'Shortlisted ML hits are re-checked with hybrid functionals (HSE06) because', o: ['They are faster than PBE', 'PBE underestimates band gaps', 'They need no basis set', 'ML requires it'], a: 1, w: 'Standard GGA gaps are too small.'},
    {q: 'A typical band-gap window for single-junction solar absorbers is', o: ['0-0.5 eV', '1.1-1.7 eV', '3-4 eV', 'Above 5 eV'], a: 1, w: 'Si 1.12, GaAs 1.42, perovskites ≈1.6.'},
    {q: 'The longest wavelength absorbed by a 1.42 eV semiconductor is about', o: ['420 nm', '620 nm', '873 nm', '1400 nm'], a: 2, w: '1239.8/1.42 = 873 nm.'},
    {q: 'Errors 0.18, 0.25, 0.10, 0.30, 0.05 eV give an MAE of', o: ['0.18 eV', '0.20 eV', '0.88 eV', '0.05 eV'], a: 0, w: '0.88/5 = 0.176.'},
    {q: 'RMSE compared with MAE for the same errors is', o: ['Always smaller', 'Equal or larger', 'Unrelated', 'Always zero'], a: 1, w: 'Squaring weights large errors more.'},
    {q: 'Elemental abundance and toxicity are screened to assess', o: ['Band gap', 'Cost, availability and environmental suitability', 'Mobility', 'Defects'], a: 1, w: 'Slides property table.'},
    {q: 'Which is an advantage of ML screening listed on your slides?', o: ['Guaranteed synthesisability', 'Reduced computational cost', 'No need for data', 'Exact band gaps'], a: 1, w: 'Speed, reduced cost, efficient exploration.'}
  ],
  exam: [
    {q: 'Examine the role of AI/ML in identifying novel materials. (10 marks) [Model Question 9]', m: 10, ans: String.raw`<p><b>Need</b> (1): millions of possible compounds; DFT takes minutes-hours each; experiments slower still.</p>
<p><b>Comp chem vs ML</b> (2): physics-based, accurate, slow vs data-driven, fast, data-dependent; combined = accuracy with speed; ML also speeds property prediction, MD (ML force fields), wave function/density prediction, drug and material design.</p>
<p><b>Workflow</b> (4, with diagram): goal (e.g. Eg 1.1-1.7 eV, stable, non-toxic) → data collection (Materials Project, AFLOW, OQMD, literature, DFT) → data preparation (clean, standardise, descriptors: electronegativity, radii, tolerance factor, crystal graphs) → model training and testing (MAE/RMSE) → screening of 10⁵-10⁶ candidates and ranking → validation by HSE06 DFT and experiment, feedback (active learning).</p>
<p><b>Methods</b> (1): linear regression, random forest, gradient boosting, neural networks, graph neural networks, active learning.</p>
<p><b>Advantages and limits</b> (2): speed, reduced cost, efficient exploration; data quality (PBE gap errors), poor extrapolation, need for verification, synthesisability. Examples: lead-free halide perovskites, wide-gap oxides/nitrides, 2-D semiconductors, photocatalysts.</p>`},
    {q: 'List the properties used in AI-based screening of semiconductors and state the significance of each. (8 marks)', m: 8, ans: String.raw`<p>1 mark each: band gap (minimum photon energy for excitation, λ ≈ 1240/Eg); band-edge positions (contacts, photocatalysis, solar conversion); carrier mobility (ease of electron/hole transport); optical absorption (how well light of each wavelength is absorbed); structural stability (energetic/dynamic viability of the structure); defect properties (effect of vacancies, impurities, dopants); thermal stability (properties retained under operating conditions); elemental abundance and toxicity (cost, availability, environmental suitability).</p>`},
    {q: 'Describe, with a flow diagram, the workflow for screening semiconductors using machine learning. (6 marks)', m: 6, ans: String.raw`<p>Diagram (1). Goal defining: application and target properties (1); data collection: reliable structures and properties from databases, publications or calculations (1); data preparation: remove duplicates, standardise units, missing values, descriptors (1); model training on known examples with test-set validation (1); candidate screening and ranking, then validation of predictions by high-level calculations and experiment, with feedback (1).</p>`},
    {q: 'An ML model predicts band gaps 1.30, 2.10, 0.85, 3.40, 1.75 eV for materials whose DFT gaps are 1.12, 2.35, 0.95, 3.10, 1.80 eV. Calculate the MAE and RMSE and identify candidates for a 1.1-1.7 eV solar absorber. (5 marks)', m: 5, ans: String.raw`<p>|errors| 0.18, 0.25, 0.10, 0.30, 0.05: MAE = 0.176 eV (2). Squares sum 0.1974, mean 0.0395, RMSE = 0.199 eV (2). Material 1 (1.30) passes; material 5 (1.75) is within one MAE of the window and should be checked with DFT (1).</p>`},
    {q: 'Compare computational chemistry and AI/ML approaches and explain how their combination benefits material discovery. Give the advantages AI/ML provides to computational chemistry. (6 marks)', m: 6, ans: String.raw`<p>Comparison (2): physics-based, high accuracy, slow vs data-driven pattern learning, fast, data-dependent.</p>
<p>Combination (2): QM supplies training data and verifies hits; ML screens vast spaces quickly; active learning chooses the next calculations: accuracy with speed.</p>
<p>Advantages (2): faster prediction of energies, spectra, geometries; drug and material design, bioactivity prediction; faster reaction-path analysis and MD (ML potentials); accelerated quantum chemistry (predicted wave functions/densities).</p>`}
  ],
  init: function (root) {
    var g = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var D = [['Ge', 0.67, 0, 1], ['Si', 1.12, 0, 0], ['Sb₂Se₃', 1.2, 0, 0], ['CsSnI₃', 1.3, 0, 0], ['InP', 1.34, 0, 1], ['GaAs', 1.42, 1, 1], ['CdTe', 1.5, 1, 1], ['CuInS₂', 1.5, 0, 1], ['Cu₂ZnSnS₄', 1.5, 0, 0], ['MAPbI₃', 1.6, 1, 0], ['CsPbI₃', 1.73, 1, 0], ['Cs₂AgBiBr₆', 2.0, 0, 0], ['Cu₂O', 2.1, 0, 0], ['α-Fe₂O₃', 2.1, 0, 0], ['BiVO₄', 2.4, 0, 0], ['TiO₂ (anatase)', 3.2, 0, 0], ['4H-SiC', 3.26, 0, 0], ['ZnO', 3.37, 0, 0], ['GaN', 3.4, 0, 1], ['Diamond', 5.5, 0, 0]];
    g('scr').addEventListener('click', function () {
      var lo = parseFloat(g('lo').value), hi = parseFloat(g('hi').value), mae = parseFloat(g('mae').value), tox = g('tox').checked, sc = g('sc').checked, out = g('sout');
      if (isNaN(lo) || isNaN(hi) || hi <= lo) { out.textContent = 'Enter a window with upper > lower.'; return; }
      if (isNaN(mae) || mae < 0) mae = 0;
      var pass = [], border = [], rej = 0, i, d;
      for (i = 0; i < D.length; i++) {
        d = D[i];
        if ((tox && d[2]) || (sc && d[3])) { rej++; continue; }
        if (d[1] >= lo && d[1] <= hi) pass.push(d[0] + ' (' + d[1] + ' eV, λmax ≈ ' + Math.round(1239.8 / d[1]) + ' nm)');
        else if (d[1] >= lo - mae && d[1] <= hi + mae) border.push(d[0] + ' (' + d[1] + ')');
      }
      out.innerHTML = '<b>Pass (' + pass.length + '):</b> ' + (pass.join('; ') || 'none') + '<br><b>Borderline within ±MAE (' + border.length + '):</b> ' + (border.join('; ') || 'none') + ' → send to HSE06 DFT check<br>Removed by toxicity/scarcity filters: ' + rej + ' of ' + D.length + '<br>Next step: validate the shortlist with accurate calculations and experiment.';
    });
    g('scr').click();
  }
});

