/* BAMAT207 Probability and Statistics - Module 1: Probability and Random Variables */

COURSE.lessons.push({
  id: 'm1-1',
  mod: 1,
  title: 'Basic probability: sample spaces, events and the axioms',
  min: 30,
  hy: true,
  html: String.raw`
<p class="lead">Probability is a number between 0 and 1 that measures how likely an event is. Everything in this course (Bayes, random variables, distributions) is built on three simple axioms, so learn them and their consequences first.</p>

<h2>1. The language: experiment, sample space, event</h2>
<svg class="fig" viewBox="0 0 484 122" role="img" aria-label="Block diagram: experiment, sample space, event, probability"><text x="10.0" y="16.0" font-size="12" class="t-acc">A probability space (S, F, P): from experiment to a number in [0, 1]</text><rect x="10.0" y="34.0" width="104.0" height="54.0" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="62.0" y="56.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">Experiment</text><text x="62.0" y="76.0" font-size="11" text-anchor="middle" fill="currentColor">roll a die</text><rect x="130.0" y="34.0" width="104.0" height="54.0" rx="8" class="s-green f-green" stroke-width="2"/><text x="182.0" y="56.0" font-size="12" text-anchor="middle" class="t-green" font-weight="600">Sample space S</text><text x="182.0" y="76.0" font-size="11" text-anchor="middle" fill="currentColor">{1,2,3,4,5,6}</text><rect x="250.0" y="34.0" width="104.0" height="54.0" rx="8" class="s-amber f-amber" stroke-width="2"/><text x="302.0" y="56.0" font-size="12" text-anchor="middle" class="t-amber" font-weight="600">Event A ⊆ S</text><text x="302.0" y="76.0" font-size="11" text-anchor="middle" fill="currentColor">"even" = {2,4,6}</text><rect x="370.0" y="34.0" width="104.0" height="54.0" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="422.0" y="56.0" font-size="12" text-anchor="middle" class="t-purple" font-weight="600">P(A)</text><text x="422.0" y="76.0" font-size="11" text-anchor="middle" fill="currentColor">3/6 = 0.5</text><line x1="114.0" y1="61.0" x2="128.0" y2="61.0" class="s-gray" stroke-width="2"/><path d="M124 56 L130 61 L124 66 Z" class="d-gray"/><line x1="234.0" y1="61.0" x2="248.0" y2="61.0" class="s-gray" stroke-width="2"/><path d="M244 56 L250 61 L244 66 Z" class="d-gray"/><line x1="354.0" y1="61.0" x2="368.0" y2="61.0" class="s-gray" stroke-width="2"/><path d="M364 56 L370 61 L364 66 Z" class="d-gray"/><text x="10.0" y="112.0" font-size="11" class="t-mute">Axioms: P(A) ≥ 0,  P(S) = 1,  P(A₁ ∪ A₂ ∪ …) = Σ P(Aᵢ) for disjoint events</text></svg>
<div class="box def"><p class="t">Definitions (your slides' wording)</p>
<ul>
<li><b>Random experiment</b>: an action whose result cannot be predicted exactly, but whose possible results are known. Examples: sending a network packet (delivered or lost), rolling a die, generating a random password.</li>
<li><b>Sample space</b> $S$ (or $\Omega$): the set of all possible outcomes. Rolling a die: $S=\{1,2,3,4,5,6\}$. Sending 2 packets: $S=\{DD, DL, LD, LL\}$ (D = delivered, L = lost).</li>
<li><b>Event</b>: any subset of $S$. "At least one packet lost" $=\{DL, LD, LL\}$.</li>
<li><b>Mutually exclusive</b> events cannot happen together: $A\cap B=\emptyset$.</li>
<li><b>Exhaustive</b> events cover the whole sample space: $A_1\cup A_2\cup\dots\cup A_n=S$.</li>
<li><b>Complement</b> $A^c$ (also written $\bar A$ or $A'$): "A does not happen".</li>
</ul></div>
<div class="cards"><div class="card2 blue"><b>Mutually exclusive</b>$A\cap B=\emptyset$. They cannot happen together. A Venn picture shows two separate circles.</div><div class="card2 green"><b>Exhaustive</b>$A_1\cup\dots\cup A_n=S$. Something in the list always happens.</div><div class="card2 purple"><b>Partition</b>Both at once: exactly one of $A_1,\dots,A_n$ happens. Needed for total probability and Bayes.</div><div class="card2 amber"><b>Independent</b>$P(A\cap B)=P(A)P(B)$. A statement about probabilities, not about the picture.</div></div>

<svg class="fig" viewBox="0 0 480 186" role="img" aria-label="Venn diagram of A and B with the overlap A intersect B"><rect x="10.0" y="26.0" width="340.0" height="150.0" rx="8" class="s-gray f-bg" stroke-width="1.5"/><text x="20.0" y="18.0" font-size="12" class="t-acc">Two events A and B inside the sample space S</text><circle cx="140.0" cy="100.0" r="62.0" class="s-blue f-blue" stroke-width="2"/><circle cx="220.0" cy="100.0" r="62.0" class="s-green f-green" stroke-width="2"/><text x="24.0" y="44.0" font-size="13" class="t-mute" font-weight="600">S</text><text x="105.0" y="100.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">A only</text><text x="105.0" y="116.0" font-size="10" text-anchor="middle" class="t-blue">A ∩ Bᶜ</text><text x="180.0" y="100.0" font-size="12" text-anchor="middle" class="t-purple" font-weight="600">A ∩ B</text><text x="255.0" y="100.0" font-size="12" text-anchor="middle" class="t-green" font-weight="600">B only</text><text x="255.0" y="116.0" font-size="10" text-anchor="middle" class="t-green">Aᶜ ∩ B</text><text x="300.0" y="166.0" font-size="11" text-anchor="middle" class="t-mute">neither</text><text x="140.0" y="36.0" font-size="10" fill="currentColor"></text><text x="360.0" y="60.0" font-size="12" fill="currentColor">P(A ∪ B) =</text><text x="360.0" y="78.0" font-size="12" class="t-blue">P(A) + P(B)</text><text x="360.0" y="96.0" font-size="12" class="t-purple">− P(A ∩ B)</text><text x="360.0" y="124.0" font-size="11" class="t-mute">overlap counted</text><text x="360.0" y="138.0" font-size="11" class="t-mute">twice, so subtract</text><text x="360.0" y="152.0" font-size="11" class="t-mute">it once</text></svg>

<h2>2. Classical (equally likely) probability</h2>
<p>If all $n(S)$ outcomes are equally likely and event $A$ contains $n(A)$ of them:</p>
<div class="box formula"><p class="t">Classical definition</p>
$$P(A)=\frac{n(A)}{n(S)}=\frac{\text{favourable outcomes}}{\text{total outcomes}}$$
<p>Counting tools: $n$ choices for each of $k$ positions with repetition gives $n^k$; choosing $r$ from $n$ without order gives $\binom{n}{r}=\frac{n!}{r!\,(n-r)!}$.</p></div>
<p>The <b>relative frequency</b> view: if an event happened $m$ times in $N$ trials, $P(A)\approx m/N$ for large $N$. Packet-loss rates measured by a router are relative frequencies.</p>

<h2>3. Axioms of probability (Kolmogorov)</h2>
<div class="box formula"><p class="t">The three axioms</p>
<p>A probability function $P$ on a sample space $S$ satisfies:</p>
<ol>
<li>$P(A)\ge 0$ for every event $A$ (non-negativity).</li>
<li>$P(S)=1$ (certainty).</li>
<li>If $A_1, A_2, \dots$ are mutually exclusive, $P(A_1\cup A_2\cup\dots)=P(A_1)+P(A_2)+\dots$ (additivity).</li>
</ol>
<p>The triple $(S,\mathcal{F},P)$, sample space, collection of events, probability function, is called a <b>probability space</b>.</p></div>

<h3>Consequences you must be able to prove</h3>
<div class="box formula"><p class="t">Theorems from the axioms</p>
<ul>
<li>$P(\emptyset)=0$.</li>
<li>$P(A^c)=1-P(A)$.</li>
<li>$0\le P(A)\le 1$.</li>
<li>If $A\subseteq B$ then $P(A)\le P(B)$.</li>
<li>Addition rule: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.</li>
<li>Three events: $P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(A\cap B)-P(B\cap C)-P(A\cap C)+P(A\cap B\cap C)$.</li>
<li>$P(A\cap B^c)=P(A)-P(A\cap B)$; De Morgan: $P(A^c\cap B^c)=1-P(A\cup B)$.</li>
</ul></div>
<div class="box note"><p class="t">Your slides vs the textbook</p><p>Your slides list the first axiom as $0\le P(A)\le1$. The textbook axiom is only $P(A)\ge0$; the upper bound $P(A)\le1$ then follows from $P(A)+P(A^c)=1$. Either version is accepted in the exam, but if you are asked to <i>prove</i> $P(A)\le1$, use the textbook form.</p></div>
<p><b>Proof of the addition rule</b> (tap through, one line at a time; each line uses an axiom or an earlier line):</p>
<div class="steps">
<div class="st">Split $A\cup B$ into two disjoint pieces: $A\cup B=A\cup(A^c\cap B)$. They are disjoint because one is inside $A$ and the other inside $A^c$.</div>
<div class="st">Axiom 3 (additivity): $P(A\cup B)=P(A)+P(A^c\cap B)$. Call this (1).</div>
<div class="st">Split $B$ the same way: $B=(A\cap B)\cup(A^c\cap B)$, again disjoint, so $P(B)=P(A\cap B)+P(A^c\cap B)$.</div>
<div class="st">Rearrange: $P(A^c\cap B)=P(B)-P(A\cap B)$. Call this (2).</div>
<div class="st">Substitute (2) into (1): $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. The overlap was counted twice in $P(A)+P(B)$, so it is subtracted once.</div>
</div>
<p><b>Three events.</b> Apply the two-event rule to $(A\cup B)\cup C$ and expand; the pairwise overlaps are subtracted and the triple overlap, removed three times and added back twice, must be added once more. The Venn picture in section 5 shows each region counted exactly once.</p>
<p><b>Proof of the complement rule.</b> $A$ and $A^c$ are disjoint and $A\cup A^c=S$, so $P(A)+P(A^c)=P(S)=1$.</p>

<h2>4. Worked examples</h2>
<div class="reveal"><button type="button" class="btn">Try it first: a hint for every example below</button><div hidden><p>Ask three questions before calculating: (1) Are the outcomes equally likely? If yes, count. (2) Is the event an "or" (use the addition rule) or a "not" (use the complement)? (3) Does the question say "at least one"? Then compute $1-P(\text{none})$.</p></div></div>
<div class="wex"><p class="lab">Worked example 1 (password strength estimation)</p>
<p class="q">A website allows passwords of exactly 6 lowercase letters. An attacker makes random guesses at $10^6$ distinct passwords per second. What is the probability that a particular password is cracked within one minute?</p>
<p class="sol">Solution</p>
<ol><li>Total passwords $n(S)=26^6=308{,}915{,}776$ (26 choices for each of 6 positions).</li>
<li>In one minute the attacker tries $60\times10^6=6\times10^7$ distinct passwords; the target is equally likely to be any of them.</li>
<li>$P(\text{cracked})=\dfrac{6\times10^7}{308{,}915{,}776}\approx 0.1942$.</li>
<li>For comparison, 8 characters from 62 symbols (a to z, A to Z, 0 to 9) give $62^8\approx2.18\times10^{14}$ passwords, so the same attack covers a negligible fraction.</li></ol>
<p class="ans">Answer: about 0.1942, nearly 1 chance in 5. Longer passwords over a bigger alphabet grow the sample space exponentially.</p></div>

<div class="wex"><p class="lab">Worked example 2 (network packets, addition rule)</p>
<p class="q">Of 1000 packets sent, 30 were lost, 50 were delayed and 10 were both lost and delayed. A packet is picked at random. Find the probability that it was lost or delayed, and that it was neither.</p>
<p class="sol">Solution</p>
<ol><li>$P(L)=0.03$, $P(D)=0.05$, $P(L\cap D)=0.01$.</li>
<li>$P(L\cup D)=0.03+0.05-0.01=0.07$.</li>
<li>$P(\text{neither})=P(L^c\cap D^c)=1-P(L\cup D)=0.93$.</li></ol>
<p class="ans">Answer: 0.07 and 0.93.</p></div>

<div class="wex"><p class="lab">Worked example 3 (using the theorems)</p>
<p class="q">$P(A)=0.5$, $P(B)=0.4$, $P(A\cap B)=0.2$. Find $P(A\cap B^c)$, $P(A^c\cap B^c)$ and $P(A^c\cup B^c)$.</p>
<p class="sol">Solution</p>
<ol><li>$P(A\cap B^c)=P(A)-P(A\cap B)=0.5-0.2=0.3$.</li>
<li>$P(A\cup B)=0.5+0.4-0.2=0.7$, so $P(A^c\cap B^c)=1-0.7=0.3$.</li>
<li>$P(A^c\cup B^c)=P\big((A\cap B)^c\big)=1-0.2=0.8$.</li></ol>
<p class="ans">Answer: 0.3, 0.3, 0.8.</p></div>

<div class="wex"><p class="lab">Worked example 4 (drawing without replacement)</p>
<p class="q">A box has 5 working and 3 faulty RAM chips. Two chips are taken at random. Find the probability that both work.</p>
<p class="sol">Solution</p>
<ol><li>Total ways to choose 2 of 8: $\binom{8}{2}=28$.</li>
<li>Favourable: choose 2 of the 5 working chips, $\binom{5}{2}=10$.</li>
<li>$P=\dfrac{10}{28}=\dfrac{5}{14}\approx0.3571$.</li></ol>
<p class="ans">Answer: $5/14$.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: mutually exclusive or not?)</p>
<p class="q">Two unbiased coins are tossed, $S=\{HH,HT,TH,TT\}$. (i) $A=\{HH\}$, $B=\{HT\}$. (ii) $A=\{HH\}$, $B=\{TT\}$. (iii) $A=$ "at least one head", $B=$ "first coin is a head". Decide in each case whether $A$ and $B$ are mutually exclusive, and find $P(A\cup B)$.</p>
<p class="sol">Solution</p>
<ol><li>Events are sets of <b>outcomes</b>. An outcome here is a pair like $HT$, not a single letter.</li>
<li>(i) $\{HH\}\cap\{HT\}=\emptyset$: no outcome is in both, so they are mutually exclusive. $P(A\cup B)=\frac14+\frac14=\frac12$.</li>
<li>(ii) $\{HH\}\cap\{TT\}=\emptyset$: mutually exclusive. $P(A\cup B)=\frac12$.</li>
<li>(iii) $A=\{HH,HT,TH\}$, $B=\{HH,HT\}$, $A\cap B=\{HH,HT\}\ne\emptyset$: not mutually exclusive. $P(A\cup B)=\frac34+\frac24-\frac24=\frac34$.</li></ol>
<p class="ans">Answer: (i) and (ii) are mutually exclusive (each union has probability 1/2); (iii) is not, $P(A\cup B)=3/4$.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>Your slide writes $A\cap B=\{H\}\ne\Phi$ for $A=\{HH\}$, $B=\{HT\}$ and calls them not mutually exclusive. That is wrong: the common letter H is not an outcome. $\{HH\}\cap\{HT\}=\emptyset$, so these two events <i>are</i> mutually exclusive.</p></div>

<h2>5. More worked examples: three events, "at least one" and counting</h2>
<svg class="fig" viewBox="0 0 560 282" role="img" aria-label="Three-set Venn diagram with region counts 25, 18, 13, 10, 5, 7, 5 and 17 outside"><rect x="10.0" y="24.0" width="360.0" height="250.0" rx="8" class="s-gray f-bg" stroke-width="1.5"/><text x="20.0" y="16.0" font-size="12" class="t-acc">Survey of 100 students: C, Python, Java (counts in each region)</text><circle cx="150.0" cy="120.0" r="75.0" class="s-blue f-blue" stroke-width="2"/><circle cx="230.0" cy="120.0" r="75.0" class="s-green f-green" stroke-width="2"/><circle cx="190.0" cy="185.0" r="75.0" class="s-amber f-amber" stroke-width="2"/><text x="95.0" y="60.0" font-size="14" text-anchor="middle" class="t-blue" font-weight="600">C</text><text x="285.0" y="60.0" font-size="14" text-anchor="middle" class="t-green" font-weight="600">Python</text><text x="190.0" y="272.0" font-size="13" text-anchor="middle" class="t-amber" font-weight="600">Java</text><text x="120.0" y="112.0" font-size="14" text-anchor="middle" fill="currentColor" font-weight="600">25</text><text x="260.0" y="112.0" font-size="14" text-anchor="middle" fill="currentColor" font-weight="600">18</text><text x="190.0" y="228.0" font-size="14" text-anchor="middle" fill="currentColor" font-weight="600">13</text><text x="190.0" y="98.0" font-size="14" text-anchor="middle" class="t-purple" font-weight="600">10</text><text x="146.0" y="172.0" font-size="14" text-anchor="middle" class="t-purple" font-weight="600">5</text><text x="234.0" y="172.0" font-size="14" text-anchor="middle" class="t-purple" font-weight="600">7</text><text x="190.0" y="150.0" font-size="14" text-anchor="middle" class="t-red" font-weight="700">5</text><text x="340.0" y="262.0" font-size="13" text-anchor="middle" class="t-mute">17</text><text x="390.0" y="70.0" font-size="11" fill="currentColor">only one: 25+18+13 = 56</text><text x="390.0" y="90.0" font-size="11" class="t-purple">exactly two: 10+5+7 = 22</text><text x="390.0" y="110.0" font-size="11" class="t-red">all three: 5</text><text x="390.0" y="130.0" font-size="11" class="t-mute">none: 17</text><text x="390.0" y="156.0" font-size="12" class="t-acc" font-weight="600">at least one = 83</text></svg>
<div class="wex"><p class="lab">Worked example 6 (three events, inclusion and exclusion)</p>
<p class="q">In a class of 100 students, 45 know C, 40 know Python and 30 know Java; 15 know C and Python, 10 know C and Java, 12 know Python and Java, and 5 know all three. A student is chosen at random. Find the probability that the student knows (a) at least one language, (b) exactly one, (c) none.</p>
<p class="sol">Solution</p>
<ol><li>(a) $P(C\cup P\cup J)=0.45+0.40+0.30-0.15-0.10-0.12+0.05=0.83$.</li>
<li>(b) Fill the Venn diagram from the centre outwards: all three $=5$; C and P only $=15-5=10$; C and J only $=10-5=5$; P and J only $=12-5=7$.</li>
<li>C only $=45-10-5-5=25$; Python only $=40-10-7-5=18$; Java only $=30-5-7-5=13$. Exactly one $=25+18+13=56$, so $P=0.56$.</li>
<li>(c) None $=1-0.83=0.17$. Check: $56+22+5+17=100$.</li></ol>
<p class="ans">Answer: (a) 0.83, (b) 0.56, (c) 0.17.</p></div>

<div class="wex"><p class="lab">Worked example 7 (hash collisions: the birthday problem)</p>
<p class="q">A hash function sends each key to one of $365$ buckets, all equally likely and independent. With 23 keys, find the probability that at least two keys share a bucket.</p>
<p class="sol">Solution</p>
<ol><li>"At least one collision" is messy; its complement "all 23 buckets different" is easy.</li>
<li>Count ordered outcomes: total $365^{23}$; all different $365\times364\times\dots\times343$ (23 factors).</li>
<li>$P(\text{no collision})=\prod_{k=0}^{22}\frac{365-k}{365}\approx0.4927$.</li>
<li>$P(\text{collision})=1-0.4927=0.5073$.</li></ol>
<p class="ans">Answer: about 0.5073: more likely than not with only 23 keys. With $2^{16}=65536$ buckets, about 300 keys already give a collision chance near 0.496.</p></div>

<div class="wex"><p class="lab">Worked example 8 (choosing a team, combinations)</p>
<p class="q">A 5-member project team is chosen at random from 6 men and 4 women. Find the probability that it has exactly 2 women, and that it has at least 1 woman.</p>
<p class="sol">Solution</p>
<ol><li>Total teams $\binom{10}{5}=252$.</li>
<li>Exactly 2 women: $\binom42\binom63=6\times20=120$, so $P=\frac{120}{252}=\frac{10}{21}\approx0.4762$.</li>
<li>No women: $\binom65=6$ teams, so $P(\text{at least one woman})=1-\frac{6}{252}=\frac{41}{42}\approx0.9762$.</li></ol>
<p class="ans">Answer: $10/21\approx0.4762$ and $41/42\approx0.9762$.</p></div>

<div class="tw"><table><tr><th class="l">Question words</th><th>Set operation</th><th>Formula to use</th></tr>
<tr><td class="l">A or B (at least one)</td><td class="b">$A\cup B$</td><td>$P(A)+P(B)-P(A\cap B)$</td></tr>
<tr><td class="l">A and B (both)</td><td class="p">$A\cap B$</td><td>given, or $P(A)P(B\mid A)$</td></tr>
<tr><td class="l">A but not B (A only)</td><td class="g">$A\cap B^c$</td><td>$P(A)-P(A\cap B)$</td></tr>
<tr><td class="l">neither A nor B</td><td class="y">$A^c\cap B^c$</td><td>$1-P(A\cup B)$</td></tr>
<tr><td class="l">not both</td><td class="y">$A^c\cup B^c$</td><td>$1-P(A\cap B)$</td></tr>
<tr><td class="l">exactly one</td><td class="r">$(A\cap B^c)\cup(A^c\cap B)$</td><td>$P(A)+P(B)-2P(A\cap B)$</td></tr></table></div>

<div class="box tip"><p class="t">Exam tip</p><p>In a 10-mark question, write the formula first, then substitute, then the final number. Draw a quick Venn diagram for any question with "only", "exactly one" or "neither": it earns marks and prevents double counting.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Adding $P(A)+P(B)$ for events that overlap. Subtract $P(A\cap B)$ unless they are mutually exclusive.</li>
<li>Confusing <i>mutually exclusive</i> (cannot happen together) with <i>independent</i> (one does not change the chance of the other). Two exclusive events with positive probabilities are never independent.</li>
<li>Using the classical formula when outcomes are not equally likely (for example, "the sum of two dice is 7 or not 7" is not a 50:50 split).</li>
<li>Forgetting that "at least one" is usually easiest as $1-P(\text{none})$.</li>
<li>Treating "exactly one" as $P(A\cup B)$. That still includes the overlap; subtract $2P(A\cap B)$ from $P(A)+P(B)$.</li>
<li>Getting a probability above 1 or below 0. If $P(A)+P(B)-P(A\cap B)$ comes out above 1, the given numbers are inconsistent or you misread them.</li>
</ul></div>

<details class="ans"><summary>Try yourself: P(A)=0.6, P(B)=0.5, P(A∪B)=0.8. Find P(A∩B) and P(B only).</summary>
<p>$P(A\cap B)=0.6+0.5-0.8=0.3$; $P(B\cap A^c)=0.5-0.3=0.2$.</p></details>
<details class="ans"><summary>Try yourself: can $P(A)=0.7$, $P(B)=0.6$ and $P(A\cap B)=0.2$ all hold?</summary>
<p>No. $P(A\cup B)=0.7+0.6-0.2=1.1\gt1$, which breaks the axioms. For these $P(A)$, $P(B)$ the overlap must be at least $0.3$.</p></details>
<details class="ans"><summary>Try yourself: a 4-digit OTP (0000 to 9999) is random. P(all four digits different)?</summary>
<p>$\frac{10\times9\times8\times7}{10^4}=\frac{5040}{10000}=0.504$.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">The three axioms</div><div class="bk">$P(A)\ge0$; $P(S)=1$; additivity for mutually exclusive events.</div></div>
<div class="flip"><div class="fr">$P(A\cup B)$</div><div class="bk">$P(A)+P(B)-P(A\cap B)$</div></div>
<div class="flip"><div class="fr">$P(A\cap B^c)$ ("A only")</div><div class="bk">$P(A)-P(A\cap B)$</div></div>
<div class="flip"><div class="fr">$P(A^c\cap B^c)$ (neither)</div><div class="bk">$1-P(A\cup B)$ by De Morgan</div></div>
<div class="flip"><div class="fr">Mutually exclusive vs independent</div><div class="bk">Exclusive: $P(A\cap B)=0$. Independent: $P(A\cap B)=P(A)P(B)$. With positive probabilities they cannot both hold.</div></div>
<div class="flip"><div class="fr">"At least one" trick</div><div class="bk">$1-P(\text{none})$</div></div>
<div class="flip"><div class="fr">Classical probability</div><div class="bk">$n(A)/n(S)$, only when outcomes are equally likely</div></div>
<div class="flip"><div class="fr">Three-event union</div><div class="bk">Add singles, subtract pairs, add the triple.</div></div>
</div>
`,
  quiz: [
    {q: 'Which of these is NOT one of the three axioms of probability?', o: ['P(A) ≥ 0', 'P(S) = 1', 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'Additivity for mutually exclusive events'], a: 2, w: 'The general addition rule is a theorem derived from the axioms (proof above). Non-negativity, P(S) = 1 and additivity for disjoint events are the three axioms.'},
    {q: String.raw`If $P(A)=0.35$, then $P(A^c)$ is`, o: ['0.35', '0.65', '0.70', 'cannot be found'], a: 1, w: String.raw`$P(A^c)=1-P(A)=0.65$. 0.35 repeats $P(A)$; 0.70 doubles it.`},
    {q: String.raw`$P(A)=0.4$, $P(B)=0.3$, $P(A\cap B)=0.1$. Then $P(A\cup B)$ is`, o: ['0.7', '0.6', '0.12', '0.8'], a: 1, w: '0.4 + 0.3 − 0.1 = 0.6. 0.7 forgets to subtract the overlap; 0.12 multiplies, which is only P(A∩B) for independent events.'},
    {q: 'A 4-digit PIN (digits 0 to 9, repetition allowed) is guessed at random once. The chance of success is', o: ['1/4', '1/40', '1/1000', '1/10000'], a: 3, w: 'Each of 4 positions has 10 choices: 10^4 = 10000 equally likely PINs, one of which is right. 1/40 adds the choices instead of multiplying.'},
    {q: 'Two mutually exclusive events each with positive probability are', o: ['always independent', 'never independent', 'independent only if P = 0.5', 'complements of each other'], a: 1, w: 'If A∩B is empty, P(A∩B) = 0 but P(A)P(B) > 0, so the product rule fails. Complements are exclusive too, but exclusive events need not be complements.'},
    {q: String.raw`$P(A)=0.5$, $P(A\cap B)=0.2$. Then $P(A\cap B^c)$ is`, o: ['0.3', '0.7', '0.1', '0.25'], a: 0, w: String.raw`$P(A\cap B^c)=P(A)-P(A\cap B)=0.3$. 0.7 adds instead of subtracting; 0.1 and 0.25 have no basis.`},
    {q: String.raw`$P(A)=0.6$, $P(B)=0.5$, $P(A\cap B)=0.2$. P(exactly one of A, B) is`, o: ['0.9', '0.7', '0.5', '0.3'], a: 1, w: String.raw`$0.6+0.5-2(0.2)=0.7$. 0.9 is $P(A\cup B)$, which still contains the overlap; 0.5 and 0.3 use the wrong multiple of the overlap.`},
    {q: 'In two tosses of a coin, A = {HH} and B = {HT}. Which statement is correct?', o: ['A ∩ B = {H}, so they are not mutually exclusive', 'A ∩ B = ∅, so they are mutually exclusive', 'They are independent', 'They are exhaustive'], a: 1, w: 'Outcomes are pairs; no pair is in both sets. The common letter H is not an outcome (this is the slide error). They are not independent (P(A∩B)=0 ≠ 1/16) and not exhaustive (TH, TT are missing).'},
    {q: String.raw`If $A\subseteq B$, $P(A)=0.2$ and $P(B)=0.5$, then $P(B\cap A^c)$ is`, o: ['0.3', '0.7', '0.1', '0.5'], a: 0, w: String.raw`Since $A\subseteq B$, $B=A\cup(B\cap A^c)$ (disjoint), so $P(B\cap A^c)=0.5-0.2=0.3$.`},
    {q: String.raw`$P(A)=0.5$, $P(B)=0.6$. The smallest possible value of $P(A\cap B)$ is`, o: ['0', '0.1', '0.3', '0.5'], a: 1, w: String.raw`$P(A\cap B)=P(A)+P(B)-P(A\cup B)\ge 1.1-1=0.1$ because $P(A\cup B)\le1$. Zero would force $P(A\cup B)=1.1$.`},
    {q: 'Three fair coins are tossed. P(at least one head) is', o: ['3/8', '1/2', '7/8', '1'], a: 2, w: '1 − P(TTT) = 1 − 1/8 = 7/8. 3/8 is P(exactly one head).'},
    {q: 'A 5-card hand is dealt from a 52-card deck. The number of possible hands is', o: ['52^5', '52!/47!', 'C(52,5) = 2,598,960', '5!'], a: 2, w: 'Order does not matter in a hand, so use combinations. 52!/47! counts ordered deals and 52^5 allows repeats.'},
    {q: String.raw`For three events, $P(A\cup B\cup C)$ equals singles minus pairs plus`, o: [String.raw`$P(A\cap B\cap C)$`, String.raw`$2P(A\cap B\cap C)$`, '0', String.raw`$-P(A\cap B\cap C)$`], a: 0, w: 'The centre is added 3 times and subtracted 3 times by the pair terms, so it must be added back once.'},
    {q: 'Which value can NOT be a probability given by these axioms?', o: ['0', '1', '0.999', '1.2'], a: 3, w: 'Every probability lies in [0, 1]: P(A) ≥ 0 and P(A) = 1 − P(A^c) ≤ 1.'},
    {q: 'The relative frequency of an event in 1000 trials was 0.031. This value is best described as', o: ['the exact probability', 'an estimate of the probability that improves as trials increase', 'a conditional probability', 'always smaller than the true probability'], a: 1, w: 'Relative frequency m/N approximates P(A) for large N; it is neither exact nor biased downwards.'}
  ],
  exam: [
    {q: 'State the axioms of probability. Using them, prove that (i) P(∅) = 0, (ii) P(A^c) = 1 − P(A), (iii) P(A ∪ B) = P(A) + P(B) − P(A ∩ B), (iv) if A ⊆ B then P(A) ≤ P(B).', m: 10, ans: String.raw`
<p><b>Axioms.</b> (1) $P(A)\ge0$; (2) $P(S)=1$; (3) for mutually exclusive $A_1,A_2,\dots$, $P(\cup A_i)=\sum P(A_i)$.</p>
<p><b>(i)</b> $S=S\cup\emptyset$ with $S\cap\emptyset=\emptyset$, so $P(S)=P(S)+P(\emptyset)$, giving $P(\emptyset)=0$.</p>
<p><b>(ii)</b> $A\cup A^c=S$, $A\cap A^c=\emptyset$, so $P(A)+P(A^c)=P(S)=1$ and $P(A^c)=1-P(A)$.</p>
<p><b>(iii)</b> $A\cup B=A\cup(A^c\cap B)$, disjoint, so $P(A\cup B)=P(A)+P(A^c\cap B)$. Also $B=(A\cap B)\cup(A^c\cap B)$, disjoint, so $P(A^c\cap B)=P(B)-P(A\cap B)$. Substituting, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.</p>
<p><b>(iv)</b> If $A\subseteq B$, $B=A\cup(A^c\cap B)$, disjoint, so $P(B)=P(A)+P(A^c\cap B)\ge P(A)$ because $P(A^c\cap B)\ge0$ by axiom 1.</p>`},
    {q: 'A system accepts 8-character passwords made of the 26 lowercase letters and the 10 digits (repetition allowed). (a) How many passwords are possible? (b) An attacker can test 10^9 distinct passwords per second. How long does an exhaustive search take? (c) If a password is generated uniformly at random, find the probability that it contains no digit, and the probability that it contains at least one digit.', m: 10, ans: String.raw`
<p><b>(a)</b> 36 symbols in each of 8 positions: $36^8=2{,}821{,}109{,}907{,}456\approx2.82\times10^{12}$.</p>
<p><b>(b)</b> Time $=\dfrac{2.821\times10^{12}}{10^9}\approx2821$ s $\approx47.0$ minutes. (On average the password is found halfway, about 23.5 minutes.)</p>
<p><b>(c)</b> No digit means every position is a letter: $P=\dfrac{26^8}{36^8}=\left(\dfrac{26}{36}\right)^8\approx0.0740$.</p>
<p>At least one digit: $1-0.0740=0.9260$.</p>`},
    {q: 'For three events A, B, C: P(A) = P(B) = P(C) = 1/4, P(A ∩ B) = P(B ∩ C) = 0 and P(A ∩ C) = 1/8. Find the probability that at least one of A, B, C occurs.', m: 5, ans: String.raw`
<p>Since $P(A\cap B)=0$, also $P(A\cap B\cap C)=0$ (it is a subset of $A\cap B$).</p>
<p>$P(A\cup B\cup C)=\tfrac14+\tfrac14+\tfrac14-0-0-\tfrac18+0=\tfrac34-\tfrac18=\tfrac58$.</p>
<p>Answer: $5/8=0.625$.</p>`},
    {q: 'In a group of 100 students, 45 know C, 40 know Python, 30 know Java, 15 know C and Python, 10 know C and Java, 12 know Python and Java and 5 know all three. A student is picked at random. Find the probability that the student knows (a) at least one, (b) exactly one, (c) exactly two, (d) none of the languages. Draw the Venn diagram.', m: 10, ans: String.raw`
<p><b>Venn regions</b> (fill from the centre; 3 marks): all three 5; C and P only $15-5=10$; C and J only $10-5=5$; P and J only $12-5=7$; C only $45-10-5-5=25$; P only $40-10-7-5=18$; J only $30-5-7-5=13$.</p>
<p><b>(a)</b> $P(C\cup P\cup J)=0.45+0.40+0.30-0.15-0.10-0.12+0.05=0.83$ (2 marks).</p>
<p><b>(b)</b> Exactly one: $(25+18+13)/100=0.56$ (2 marks).</p>
<p><b>(c)</b> Exactly two: $(10+5+7)/100=0.22$ (2 marks).</p>
<p><b>(d)</b> None: $1-0.83=0.17$ (1 mark). Check: $0.56+0.22+0.05+0.17=1$.</p>`},
    {q: 'Distinguish between mutually exclusive and independent events with one example of each. Show that two events with positive probabilities cannot be both mutually exclusive and independent. (Two coins are tossed: decide whether A = {HH} and B = {HT} are mutually exclusive.)', m: 5, ans: String.raw`
<p><b>Mutually exclusive:</b> $A\cap B=\emptyset$, so $P(A\cap B)=0$. Example: one die, A = "even", B = "odd".</p>
<p><b>Independent:</b> $P(A\cap B)=P(A)P(B)$. Example: two coins, A = "first is H", B = "second is H": $\frac14=\frac12\cdot\frac12$.</p>
<p><b>Cannot be both:</b> if exclusive, $P(A\cap B)=0$; if also independent, $P(A)P(B)=0$, so one of them has probability 0, contradicting positive probabilities.</p>
<p><b>Coins:</b> $S=\{HH,HT,TH,TT\}$; $\{HH\}\cap\{HT\}=\emptyset$, so A and B are mutually exclusive (the shared letter H is not an outcome).</p>`},
    {q: 'A hash table has 365 equally likely buckets and keys are hashed independently. (a) Find the probability that 23 keys all land in different buckets. (b) Hence find the probability of at least one collision. (c) Explain why the complement is used.', m: 5, ans: String.raw`
<p><b>(a)</b> $P=\dfrac{365\cdot364\cdots343}{365^{23}}=\prod_{k=0}^{22}\left(1-\frac{k}{365}\right)\approx0.4927$.</p>
<p><b>(b)</b> $1-0.4927=0.5073$.</p>
<p><b>(c)</b> "At least one collision" covers many overlapping cases (one pair, two pairs, a triple, ...). Its complement "no collision" is a single product, so $P=1-P(\text{none})$ is far quicker.</p>`},
    {q: 'From 6 men and 4 women, a committee of 5 is chosen at random. Find the probability that the committee contains (a) exactly 2 women, (b) at least one woman, (c) more women than men.', m: 6, ans: String.raw`
<p>Total committees $\binom{10}{5}=252$.</p>
<p><b>(a)</b> $\binom42\binom63=6\cdot20=120$; $P=120/252=10/21\approx0.4762$.</p>
<p><b>(b)</b> All men: $\binom65=6$; $P=1-6/252=41/42\approx0.9762$.</p>
<p><b>(c)</b> More women: 3 or 4 women. $\binom43\binom62+\binom44\binom61=4\cdot15+1\cdot6=66$; $P=66/252=11/42\approx0.2619$.</p>`}
  ]
});


COURSE.lessons.push({
  id: 'm1-2',
  mod: 1,
  title: 'Conditional probability, independence and total probability',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Conditional probability updates a probability once you know something has happened. It gives the multiplication rule, the idea of independence, and the theorem of total probability, which together lead to Bayes' theorem.</p>

<h2>1. Conditional probability</h2>
<div class="box def"><p class="t">Definition</p>
$$P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(B)\gt 0$$
<p>Read: "probability of A given B". Knowing B happened shrinks the sample space to B.</p></div>
<svg class="fig" viewBox="0 0 514 272" role="img" aria-label="6 by 6 grid of two-dice outcomes with the sum-8 cells highlighted"><text x="10.0" y="16.0" font-size="12" class="t-acc">Two dice. Given B = "sum is 8", only the 5 blue cells remain</text><text x="77.0" y="32.0" font-size="12" text-anchor="middle" class="t-mute" font-weight="600">1</text><text x="111.0" y="32.0" font-size="12" text-anchor="middle" class="t-mute" font-weight="600">2</text><text x="145.0" y="32.0" font-size="12" text-anchor="middle" class="t-mute" font-weight="600">3</text><text x="179.0" y="32.0" font-size="12" text-anchor="middle" class="t-mute" font-weight="600">4</text><text x="213.0" y="32.0" font-size="12" text-anchor="middle" class="t-mute" font-weight="600">5</text><text x="247.0" y="32.0" font-size="12" text-anchor="middle" class="t-mute" font-weight="600">6</text><text x="50.0" y="61.0" font-size="12" text-anchor="end" class="t-mute" font-weight="600">1</text><text x="50.0" y="95.0" font-size="12" text-anchor="end" class="t-mute" font-weight="600">2</text><text x="50.0" y="129.0" font-size="12" text-anchor="end" class="t-mute" font-weight="600">3</text><text x="50.0" y="163.0" font-size="12" text-anchor="end" class="t-mute" font-weight="600">4</text><text x="50.0" y="197.0" font-size="12" text-anchor="end" class="t-mute" font-weight="600">5</text><text x="50.0" y="231.0" font-size="12" text-anchor="end" class="t-mute" font-weight="600">6</text><text x="162.0" y="262.0" font-size="11" text-anchor="middle" class="t-mute">second die</text><text x="14.0" y="142.0" font-size="11" class="t-mute">first</text><text x="14.0" y="156.0" font-size="11" class="t-mute">die</text><rect x="60.0" y="40.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="94.0" y="40.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="128.0" y="40.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="162.0" y="40.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="196.0" y="40.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="230.0" y="40.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="60.0" y="74.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="94.0" y="74.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="128.0" y="74.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="162.0" y="74.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="196.0" y="74.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="230.0" y="74.0" width="34.0" height="34.0" rx="0" class="s-blue f-blue" stroke-width="1"/><text x="247.0" y="95.0" font-size="10" text-anchor="middle" fill="currentColor">2,6</text><rect x="60.0" y="108.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="94.0" y="108.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="128.0" y="108.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="162.0" y="108.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="196.0" y="108.0" width="34.0" height="34.0" rx="0" class="s-amber f-amber" stroke-width="1"/><text x="213.0" y="129.0" font-size="10" text-anchor="middle" fill="currentColor">3,5</text><rect x="230.0" y="108.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="60.0" y="142.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="94.0" y="142.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="128.0" y="142.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="162.0" y="142.0" width="34.0" height="34.0" rx="0" class="s-blue f-blue" stroke-width="1"/><text x="179.0" y="163.0" font-size="10" text-anchor="middle" fill="currentColor">4,4</text><rect x="196.0" y="142.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="230.0" y="142.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="60.0" y="176.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="94.0" y="176.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="128.0" y="176.0" width="34.0" height="34.0" rx="0" class="s-amber f-amber" stroke-width="1"/><text x="145.0" y="197.0" font-size="10" text-anchor="middle" fill="currentColor">5,3</text><rect x="162.0" y="176.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="196.0" y="176.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="230.0" y="176.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="60.0" y="210.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="94.0" y="210.0" width="34.0" height="34.0" rx="0" class="s-blue f-blue" stroke-width="1"/><text x="111.0" y="231.0" font-size="10" text-anchor="middle" fill="currentColor">6,2</text><rect x="128.0" y="210.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="162.0" y="210.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="196.0" y="210.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="230.0" y="210.0" width="34.0" height="34.0" rx="0" class="s-gray f-bg" stroke-width="1"/><rect x="288.0" y="60.0" width="16.0" height="16.0" rx="0" class="s-blue f-blue" stroke-width="1"/><text x="312.0" y="73.0" font-size="11" fill="currentColor">in B (sum 8): 5 cells</text><rect x="288.0" y="86.0" width="16.0" height="16.0" rx="0" class="s-amber f-amber" stroke-width="1"/><text x="312.0" y="99.0" font-size="11" fill="currentColor">in A ∩ B (a 3 shows): 2 cells</text><text x="288.0" y="134.0" font-size="13" class="t-acc" font-weight="600">P(A | B) = 2/5 = 0.4</text><text x="288.0" y="156.0" font-size="11" class="t-mute">compare P(A) = 11/36 ≈ 0.31</text><text x="288.0" y="178.0" font-size="11" class="t-mute">Knowing B changed the</text><text x="288.0" y="192.0" font-size="11" class="t-mute">chance, so A, B are</text><text x="288.0" y="206.0" font-size="11" class="t-mute">not independent.</text></svg>
<p>$P(A\mid B)$ is itself a probability: it satisfies all three axioms with $B$ as the new sample space. So $P(A^c\mid B)=1-P(A\mid B)$.</p>

<h2>2. Multiplication rule</h2>
<div class="box formula"><p class="t">Multiplication rule</p>
$$P(A\cap B)=P(B)\,P(A\mid B)=P(A)\,P(B\mid A)$$
$$P(A_1\cap A_2\cap A_3)=P(A_1)\,P(A_2\mid A_1)\,P(A_3\mid A_1\cap A_2)$$</div>
<p>A <b>probability tree</b> is the multiplication rule drawn out: each branch carries a conditional probability, you multiply along a path and add the paths you want.</p>
<svg class="fig" viewBox="0 0 470 230" role="img" aria-label="Two-level probability tree for drawing chips without replacement"><text x="10.0" y="16.0" font-size="12" class="t-acc">No replacement: 10 chips, 3 defective (D), 7 good (G)</text><circle cx="24.0" cy="110.0" r="6.0" class="d-acc" stroke-width="0"/><line x1="30.0" y1="110.0" x2="136.0" y2="55.0" class="s-red" stroke-width="2"/><text x="82.0" y="76.5" font-size="11" text-anchor="middle" class="t-red">3/10</text><rect x="136.0" y="43.0" width="28.0" height="24.0" rx="6" class="s-red f-red" stroke-width="2"/><text x="150.0" y="60.0" font-size="12" text-anchor="middle" class="t-red" font-weight="600">D</text><line x1="164.0" y1="55.0" x2="288.0" y2="29.0" class="s-red" stroke-width="1.5"/><text x="226.0" y="37.0" font-size="11" text-anchor="middle" class="t-red">2/9</text><rect x="288.0" y="18.0" width="28.0" height="22.0" rx="6" class="s-red f-red" stroke-width="1.5"/><text x="302.0" y="33.0" font-size="12" text-anchor="middle" class="t-red" font-weight="600">D</text><text x="330.0" y="33.0" font-size="11" class="t-acc">DD: 6/90 = 1/15</text><line x1="164.0" y1="55.0" x2="288.0" y2="81.0" class="s-green" stroke-width="1.5"/><text x="226.0" y="63.0" font-size="11" text-anchor="middle" class="t-green">7/9</text><rect x="288.0" y="70.0" width="28.0" height="22.0" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="302.0" y="85.0" font-size="12" text-anchor="middle" class="t-green" font-weight="600">G</text><text x="330.0" y="85.0" font-size="11" fill="currentColor">DG: 21/90</text><line x1="30.0" y1="110.0" x2="136.0" y2="165.0" class="s-green" stroke-width="2"/><text x="82.0" y="131.5" font-size="11" text-anchor="middle" class="t-green">7/10</text><rect x="136.0" y="153.0" width="28.0" height="24.0" rx="6" class="s-green f-green" stroke-width="2"/><text x="150.0" y="170.0" font-size="12" text-anchor="middle" class="t-green" font-weight="600">G</text><line x1="164.0" y1="165.0" x2="288.0" y2="139.0" class="s-red" stroke-width="1.5"/><text x="226.0" y="147.0" font-size="11" text-anchor="middle" class="t-red">3/9</text><rect x="288.0" y="128.0" width="28.0" height="22.0" rx="6" class="s-red f-red" stroke-width="1.5"/><text x="302.0" y="143.0" font-size="12" text-anchor="middle" class="t-red" font-weight="600">D</text><text x="330.0" y="143.0" font-size="11" fill="currentColor">GD: 21/90</text><line x1="164.0" y1="165.0" x2="288.0" y2="191.0" class="s-green" stroke-width="1.5"/><text x="226.0" y="173.0" font-size="11" text-anchor="middle" class="t-green">6/9</text><rect x="288.0" y="180.0" width="28.0" height="22.0" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="302.0" y="195.0" font-size="12" text-anchor="middle" class="t-green" font-weight="600">G</text><text x="330.0" y="195.0" font-size="11" fill="currentColor">GG: 42/90</text><text x="10.0" y="222.0" font-size="11" class="t-mute">Multiply along a path; add paths. The four products sum to 90/90 = 1.</text></svg>

<h2>3. Independent events</h2>
<div class="box def"><p class="t">Independence</p>
<p>$A$ and $B$ are independent if $P(A\cap B)=P(A)\,P(B)$, equivalently $P(A\mid B)=P(A)$.</p>
<p>If $A,B$ are independent, so are $A$ and $B^c$, $A^c$ and $B$, $A^c$ and $B^c$.</p>
<p>$A,B,C$ are <b>mutually independent</b> if all three pairs satisfy the product rule <i>and</i> $P(A\cap B\cap C)=P(A)P(B)P(C)$. Pairwise independence alone is not enough.</p></div>
<p><b>Reliability of systems</b> (a standard application): for independent components with working probabilities $p_1,p_2,\dots$</p>
<ul><li>Series (all must work): $R=p_1p_2\cdots p_n$.</li>
<li>Parallel (at least one must work): $R=1-(1-p_1)(1-p_2)\cdots(1-p_n)$.</li></ul>
<svg class="fig" viewBox="0 0 440 180" role="img" aria-label="Series-parallel reliability diagram"><text x="10.0" y="16.0" font-size="12" class="t-acc">Reliability block diagram: (Web1 || Web2) → DB → (PSU1 || PSU2)</text><line x1="10.0" y1="80.0" x2="40.0" y2="80.0" stroke="currentColor" stroke-width="2"/><line x1="40.0" y1="52.0" x2="40.0" y2="108.0" stroke="currentColor" stroke-width="2"/><line x1="40.0" y1="52.0" x2="60.0" y2="52.0" stroke="currentColor" stroke-width="2"/><line x1="40.0" y1="108.0" x2="60.0" y2="108.0" stroke="currentColor" stroke-width="2"/><rect x="60.0" y="35.0" width="74.0" height="34.0" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="97.0" y="50.0" font-size="11" text-anchor="middle" class="t-blue" font-weight="600">Web1</text><text x="97.0" y="63.0" font-size="10" text-anchor="middle" fill="currentColor">0.9</text><rect x="60.0" y="91.0" width="74.0" height="34.0" rx="6" class="s-blue f-blue" stroke-width="2"/><text x="97.0" y="106.0" font-size="11" text-anchor="middle" class="t-blue" font-weight="600">Web2</text><text x="97.0" y="119.0" font-size="10" text-anchor="middle" fill="currentColor">0.9</text><line x1="134.0" y1="52.0" x2="154.0" y2="52.0" stroke="currentColor" stroke-width="2"/><line x1="134.0" y1="108.0" x2="154.0" y2="108.0" stroke="currentColor" stroke-width="2"/><line x1="154.0" y1="52.0" x2="154.0" y2="108.0" stroke="currentColor" stroke-width="2"/><line x1="154.0" y1="80.0" x2="184.0" y2="80.0" stroke="currentColor" stroke-width="2"/><rect x="184.0" y="63.0" width="74.0" height="34.0" rx="6" class="s-green f-green" stroke-width="2"/><text x="221.0" y="78.0" font-size="11" text-anchor="middle" class="t-green" font-weight="600">DB</text><text x="221.0" y="91.0" font-size="10" text-anchor="middle" fill="currentColor">0.98</text><line x1="258.0" y1="80.0" x2="288.0" y2="80.0" stroke="currentColor" stroke-width="2"/><line x1="288.0" y1="52.0" x2="288.0" y2="108.0" stroke="currentColor" stroke-width="2"/><line x1="288.0" y1="52.0" x2="308.0" y2="52.0" stroke="currentColor" stroke-width="2"/><line x1="288.0" y1="108.0" x2="308.0" y2="108.0" stroke="currentColor" stroke-width="2"/><rect x="308.0" y="35.0" width="74.0" height="34.0" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="345.0" y="50.0" font-size="11" text-anchor="middle" class="t-amber" font-weight="600">PSU1</text><text x="345.0" y="63.0" font-size="10" text-anchor="middle" fill="currentColor">0.95</text><rect x="308.0" y="91.0" width="74.0" height="34.0" rx="6" class="s-amber f-amber" stroke-width="2"/><text x="345.0" y="106.0" font-size="11" text-anchor="middle" class="t-amber" font-weight="600">PSU2</text><text x="345.0" y="119.0" font-size="10" text-anchor="middle" fill="currentColor">0.95</text><line x1="382.0" y1="52.0" x2="402.0" y2="52.0" stroke="currentColor" stroke-width="2"/><line x1="382.0" y1="108.0" x2="402.0" y2="108.0" stroke="currentColor" stroke-width="2"/><line x1="402.0" y1="52.0" x2="402.0" y2="108.0" stroke="currentColor" stroke-width="2"/><line x1="402.0" y1="80.0" x2="430.0" y2="80.0" stroke="currentColor" stroke-width="2"/><text x="97.0" y="146.0" font-size="11" text-anchor="middle" class="t-blue">1 − 0.1² = 0.99</text><text x="221.0" y="146.0" font-size="11" text-anchor="middle" class="t-green">0.98</text><text x="345.0" y="146.0" font-size="11" text-anchor="middle" class="t-amber">1 − 0.05² = 0.9975</text><text x="10.0" y="170.0" font-size="12" class="t-acc" font-weight="600">R = 0.99 × 0.98 × 0.9975 ≈ 0.9678</text></svg>
<div class="tw"><table><tr><th class="l">Check</th><th>Mutually exclusive</th><th>Independent</th></tr>
<tr><td class="l">Defining equation</td><td class="b">$P(A\cap B)=0$</td><td class="g">$P(A\cap B)=P(A)P(B)$</td></tr>
<tr><td class="l">$P(A\mid B)$</td><td class="b">$0$</td><td class="g">$P(A)$</td></tr>
<tr><td class="l">Seen in a Venn diagram?</td><td class="b">Yes: no overlap</td><td class="r">No: depends on the numbers</td></tr>
<tr><td class="l">$P(A\cup B)$</td><td class="b">$P(A)+P(B)$</td><td class="g">$P(A)+P(B)-P(A)P(B)$</td></tr>
<tr><td class="l">Typical example</td><td class="b">one die: even, odd</td><td class="g">two separate coin tosses</td></tr></table></div>

<h2>4. Theorem of total probability</h2>
<div class="box formula"><p class="t">Total probability</p>
<p>If $B_1,\dots,B_n$ are mutually exclusive and exhaustive (a <b>partition</b> of $S$) with $P(B_i)\gt0$, then for any event $A$</p>
$$P(A)=\sum_{i=1}^{n}P(B_i)\,P(A\mid B_i)$$</div>
<p>Think of it as: split by cause, weight each cause by its chance, add.</p>
<svg class="fig" viewBox="0 0 460 192" role="img" aria-label="Sample space split into three routes with the loss event crossing all three"><text x="10.0" y="16.0" font-size="12" class="t-acc">Total probability: cut S into a partition, add the pieces of L</text><rect x="20.0" y="30.0" width="210.0" height="130.0" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="125.0" y="48.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">Route A</text><text x="125.0" y="64.0" font-size="11" text-anchor="middle" class="t-blue">P = 0.5</text><text x="125.0" y="150.0" font-size="11" text-anchor="middle" fill="currentColor">0.5×0.01</text><rect x="230.0" y="30.0" width="126.0" height="130.0" rx="0" class="s-green f-green" stroke-width="1.5"/><text x="293.0" y="48.0" font-size="12" text-anchor="middle" class="t-green" font-weight="600">Route B</text><text x="293.0" y="64.0" font-size="11" text-anchor="middle" class="t-green">P = 0.3</text><text x="293.0" y="150.0" font-size="11" text-anchor="middle" fill="currentColor">0.3×0.02</text><rect x="356.0" y="30.0" width="84.0" height="130.0" rx="0" class="s-purple f-purple" stroke-width="1.5"/><text x="398.0" y="48.0" font-size="12" text-anchor="middle" class="t-purple" font-weight="600">Route C</text><text x="398.0" y="64.0" font-size="11" text-anchor="middle" class="t-purple">P = 0.2</text><text x="398.0" y="150.0" font-size="11" text-anchor="middle" fill="currentColor">0.2×0.05</text><ellipse cx="230" cy="106" rx="190" ry="26" class="s-red f-red" stroke-width="2"/><text x="230.0" y="110.0" font-size="12" text-anchor="middle" class="t-red" font-weight="600">L = packet lost (overlaps every route)</text><text x="20.0" y="182.0" font-size="12" class="t-acc" font-weight="600">P(L) = 0.005 + 0.006 + 0.010 = 0.021</text></svg>
<p>Tap through the calculation behind the picture:</p>
<div class="steps">
<div class="st">Name the partition: $B_1$ = route A, $B_2$ = route B, $B_3$ = route C. They do not overlap and cover every packet.</div>
<div class="st">Write the event of interest: $L$ = packet lost. Then $L=(L\cap B_1)\cup(L\cap B_2)\cup(L\cap B_3)$, a disjoint union.</div>
<div class="st">Axiom 3: $P(L)=P(L\cap B_1)+P(L\cap B_2)+P(L\cap B_3)$.</div>
<div class="st">Multiplication rule on each piece: $P(L\cap B_i)=P(B_i)P(L\mid B_i)$, giving $0.5(0.01)$, $0.3(0.02)$, $0.2(0.05)$.</div>
<div class="st">Add: $0.005+0.006+0.010=0.021$. That is the theorem of total probability.</div>
</div>
<div class="reveal"><button type="button" class="btn">Try it first: a quick test before the worked examples</button><div hidden><p>$P(A)=0.3$, $P(B\mid A)=0.4$, $P(B\mid A^c)=0.2$. Find $P(B)$ and $P(A\cap B)$.</p><p>$P(B)=0.3(0.4)+0.7(0.2)=0.26$ and $P(A\cap B)=0.3(0.4)=0.12$.</p></div></div>

<h2>5. Worked examples</h2>
<div class="wex"><p class="lab">Worked example 1 (spam words, conditional probability from a table)</p>
<p class="q">Of 200 emails, 80 contain the word "free" and 60 of those are spam. Of the 120 without "free", 30 are spam. Find $P(\text{spam}\mid \text{free})$ and $P(\text{free}\mid\text{spam})$.</p>
<p class="sol">Solution</p>
<ol><li>$P(\text{spam}\cap\text{free})=60/200=0.3$; $P(\text{free})=80/200=0.4$.</li>
<li>$P(\text{spam}\mid\text{free})=0.3/0.4=0.75$.</li>
<li>Total spam $=60+30=90$, so $P(\text{spam})=0.45$ and $P(\text{free}\mid\text{spam})=0.3/0.45=2/3\approx0.6667$.</li></ol>
<p class="ans">Answer: 0.75 and 0.6667. Note $P(A\mid B)\ne P(B\mid A)$ in general.</p></div>

<div class="wex"><p class="lab">Worked example 2 (series and parallel routers)</p>
<p class="q">Two routers work independently with probabilities 0.95 and 0.90. Find the probability that a path works if the routers are (a) in series, (b) in parallel.</p>
<p class="sol">Solution</p>
<ol><li>Series: $0.95\times0.90=0.855$.</li>
<li>Parallel: $1-(0.05)(0.10)=1-0.005=0.995$.</li></ol>
<p class="ans">Answer: (a) 0.855, (b) 0.995. Redundancy (parallel) raises reliability.</p></div>

<div class="wex"><p class="lab">Worked example 3 (multiplication rule, without replacement)</p>
<p class="q">A tray of 10 chips has 3 defective ones. Two chips are drawn one after another without replacement. Find the probability that both are defective.</p>
<p class="sol">Solution</p>
<ol><li>$P(D_1)=3/10$.</li>
<li>Given the first was defective, 2 defective remain among 9: $P(D_2\mid D_1)=2/9$.</li>
<li>$P(D_1\cap D_2)=\frac{3}{10}\cdot\frac{2}{9}=\frac{6}{90}=\frac{1}{15}$.</li></ol>
<p class="ans">Answer: $1/15\approx0.0667$.</p></div>

<div class="wex"><p class="lab">Worked example 4 (network packet loss, total probability)</p>
<p class="q">Packets travel over routes A, B, C with probabilities 0.5, 0.3, 0.2. The loss probabilities on these routes are 0.01, 0.02 and 0.05. Find the overall packet-loss probability.</p>
<p class="sol">Solution</p>
<ol><li>The routes form a partition, so use total probability.</li>
<li>$P(L)=0.5(0.01)+0.3(0.02)+0.2(0.05)=0.005+0.006+0.010$.</li>
<li>$P(L)=0.021$.</li></ol>
<p class="ans">Answer: 0.021 (2.1% of packets are lost). The next lesson asks the reverse question: given a loss, which route was it?</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: independent coin tosses)</p>
<p class="q">A coin is tossed twice and $X$ = number of heads. Then the coin is tossed two more times and $Y$ = number of heads in these two tosses. Find $P(X\lt2 \text{ and } Y\gt1)$.</p>
<p class="sol">Solution</p>
<ol><li>$X$ and $Y$ come from different tosses, so the events $\{X\lt2\}$ and $\{Y\gt1\}$ are independent: $P(X\lt2,\,Y\gt1)=P(X\lt2)\,P(Y\gt1)$.</li>
<li>Two tosses: $P(0)=\frac14$, $P(1)=\frac12$, $P(2)=\frac14$.</li>
<li>$P(X\lt2)=\frac14+\frac12=\frac34$; $P(Y\gt1)=P(Y=2)=\frac14$.</li>
<li>Product: $\frac34\times\frac14=\frac{3}{16}$.</li></ol>
<p class="ans">Answer: $3/16=0.1875$.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides: conditional probability from a joint table)</p>
<p class="q">$p(0,0)=0.4$, $p(0,1)=0.2$, $p(1,0)=0.1$, $p(1,1)=0.3$ is the joint pmf of $X$ and $Y$. Find the conditional pmf of $X$ given $Y=1$.</p>
<p class="sol">Solution</p>
<ol><li>The given event is $\{Y=1\}$: $P(Y=1)=p(0,1)+p(1,1)=0.2+0.3=0.5$.</li>
<li>$P(X=0\mid Y=1)=\dfrac{p(0,1)}{P(Y=1)}=\dfrac{0.2}{0.5}=\dfrac25$.</li>
<li>$P(X=1\mid Y=1)=\dfrac{0.3}{0.5}=\dfrac35$. Check: $\frac25+\frac35=1$.</li></ol>
<p class="ans">Answer: $P(X=0\mid Y=1)=2/5$, $P(X=1\mid Y=1)=3/5$.</p></div>

<h2>6. More worked examples</h2>
<div class="wex"><p class="lab">Worked example 7 (shrinking the sample space: two dice)</p>
<p class="q">Two fair dice are rolled. Given that the sum is 8, find the probability that at least one die shows 3. Are the events "sum is 8" and "a 3 shows" independent?</p>
<p class="sol">Solution</p>
<ol><li>$B$ = sum 8 $=\{(2,6),(3,5),(4,4),(5,3),(6,2)\}$, so $P(B)=5/36$.</li>
<li>$A\cap B=\{(3,5),(5,3)\}$, $P(A\cap B)=2/36$.</li>
<li>$P(A\mid B)=\dfrac{2/36}{5/36}=\dfrac25=0.4$ (the grid picture above).</li>
<li>Unconditionally $P(A)=1-(5/6)^2=11/36\approx0.306\ne0.4$, so the events are not independent.</li></ol>
<p class="ans">Answer: $2/5$; not independent.</p></div>

<div class="wex"><p class="lab">Worked example 8 (pairwise but not mutually independent)</p>
<p class="q">Two fair coins are tossed. $A$ = first coin H, $B$ = second coin H, $C$ = both coins show the same face. Show that $A,B,C$ are pairwise independent but not mutually independent.</p>
<p class="sol">Solution</p>
<ol><li>$P(A)=P(B)=P(C)=\frac12$ ($C=\{HH,TT\}$).</li>
<li>$A\cap B=\{HH\}$, $A\cap C=\{HH\}$, $B\cap C=\{HH\}$: each has probability $\frac14=\frac12\cdot\frac12$. So every pair is independent.</li>
<li>$A\cap B\cap C=\{HH\}$ has probability $\frac14$, but $P(A)P(B)P(C)=\frac18$.</li></ol>
<p class="ans">Answer: pairwise independent, not mutually independent. Once you know A and B, C is certain.</p></div>

<div class="wex"><p class="lab">Worked example 9 (series-parallel reliability, the diagram above)</p>
<p class="q">Two web servers (each 0.9) work in parallel; they feed a database (0.98); the whole thing needs at least one of two power units (each 0.95). All work independently. Find the system reliability.</p>
<p class="sol">Solution</p>
<ol><li>Web pair (parallel): $1-(0.1)(0.1)=0.99$.</li>
<li>Power pair (parallel): $1-(0.05)(0.05)=0.9975$.</li>
<li>The three blocks are in series: $R=0.99\times0.98\times0.9975\approx0.9678$.</li></ol>
<p class="ans">Answer: $R\approx0.9678$; failure probability $\approx0.0322$. The single database is the weakest link.</p></div>

<div class="wex"><p class="lab">Worked example 10 (total probability with a transfer)</p>
<p class="q">Bag 1 has 3 white and 2 red balls, bag 2 has 4 white and 4 red. A ball is moved at random from bag 1 to bag 2, then a ball is drawn from bag 2. Find the probability that it is white.</p>
<p class="sol">Solution</p>
<ol><li>Partition by the moved ball: $W_1$ (white moved, $P=3/5$) or $R_1$ (red moved, $P=2/5$).</li>
<li>If white was moved, bag 2 has 5 white of 9: $P(W\mid W_1)=5/9$. If red, 4 white of 9: $P(W\mid R_1)=4/9$.</li>
<li>$P(W)=\frac35\cdot\frac59+\frac25\cdot\frac49=\frac{15}{45}+\frac{8}{45}=\frac{23}{45}\approx0.5111$.</li></ol>
<p class="ans">Answer: $23/45$.</p></div>

<div class="wex"><p class="lab">Worked example 11 (chain rule: guessing a password from a short list)</p>
<p class="q">A user remembers that the password is one of 10 candidates and tries them in random order without repeating. Find the probability that the first success comes on the 3rd attempt, and within 3 attempts.</p>
<p class="sol">Solution</p>
<ol><li>First two wrong, third right: $\frac{9}{10}\cdot\frac{8}{9}\cdot\frac{1}{8}=\frac{1}{10}$.</li>
<li>By the same cancellation each attempt number 1 to 10 has probability $\frac1{10}$.</li>
<li>Within 3 attempts: $3\times\frac1{10}=\frac3{10}$.</li></ol>
<p class="ans">Answer: $0.1$ and $0.3$. Compare: with replacement (forgetting what was tried) the third-attempt probability is $0.9^2(0.1)=0.081$.</p></div>

<div class="box tip"><p class="t">Exam tip</p><p>When a question gives "the probability of X <i>if</i> Y" it is giving you a conditional probability $P(X\mid Y)$. Write every given number in $P(\cdot)$ or $P(\cdot\mid\cdot)$ notation before you start: it shows the examiner you know which formula applies.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Swapping $P(A\mid B)$ and $P(B\mid A)$. Always divide by the probability of the event you are <i>given</i>.</li>
<li>Multiplying probabilities of events that are not independent (for example, draws without replacement). Use the conditional probability for the second draw.</li>
<li>Using total probability when the cases do not cover everything or overlap. The $B_i$ must be a partition.</li>
<li>Thinking pairwise independence implies mutual independence of three events.</li>
</ul></div>

<details class="ans"><summary>Try yourself: P(A)=0.4, P(B)=0.5, A and B independent. Find P(A∪B) and P(A^c ∩ B^c).</summary>
<p>$P(A\cap B)=0.2$, $P(A\cup B)=0.4+0.5-0.2=0.7$, $P(A^c\cap B^c)=0.6\times0.5=0.3$ (also $=1-0.7$).</p></details>
<details class="ans"><summary>Try yourself: 3 chips are drawn without replacement from 10 (3 defective). P(all good)?</summary>
<p>$\frac{7}{10}\cdot\frac{6}{9}\cdot\frac{5}{8}=\frac{210}{720}=\frac{7}{24}\approx0.2917$.</p></details>
<details class="ans"><summary>Try yourself: P(king on the 2nd draw) from a deck, without replacement?</summary>
<p>Total probability over the first card: $\frac{4}{52}\cdot\frac{3}{51}+\frac{48}{52}\cdot\frac{4}{51}=\frac{204}{2652}=\frac1{13}$, the same as the first draw.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$P(A\mid B)$</div><div class="bk">$P(A\cap B)/P(B)$, with $P(B)\gt0$</div></div>
<div class="flip"><div class="fr">Multiplication rule</div><div class="bk">$P(A\cap B)=P(B)P(A\mid B)=P(A)P(B\mid A)$</div></div>
<div class="flip"><div class="fr">Independence test</div><div class="bk">$P(A\cap B)=P(A)P(B)$, or $P(A\mid B)=P(A)$</div></div>
<div class="flip"><div class="fr">Mutual independence of A, B, C</div><div class="bk">All 3 pairs multiply AND $P(A\cap B\cap C)=P(A)P(B)P(C)$</div></div>
<div class="flip"><div class="fr">Series reliability</div><div class="bk">$p_1p_2\cdots p_n$</div></div>
<div class="flip"><div class="fr">Parallel reliability</div><div class="bk">$1-(1-p_1)\cdots(1-p_n)$</div></div>
<div class="flip"><div class="fr">Total probability</div><div class="bk">$P(A)=\sum P(B_i)P(A\mid B_i)$ over a partition</div></div>
<div class="flip"><div class="fr">Tree rule</div><div class="bk">Multiply along a path, add across paths</div></div>
</div>
`,
  quiz: [
    {q: String.raw`$P(A\cap B)=0.12$ and $P(B)=0.4$. Then $P(A\mid B)$ is`, o: ['0.048', '0.3', '0.52', '0.28'], a: 1, w: String.raw`$P(A\mid B)=P(A\cap B)/P(B)=0.12/0.4=0.3$. 0.048 multiplies instead of dividing; 0.52 and 0.28 add or subtract.`},
    {q: String.raw`A and B are independent with $P(A)=0.3$, $P(B)=0.6$. $P(A\cap B)$ is`, o: ['0.9', '0.18', '0.5', '0.3'], a: 1, w: 'For independent events multiply: 0.3 × 0.6 = 0.18. 0.9 is the sum (not even a valid union here), and 0.3 would mean A ⊆ B.'},
    {q: 'Three components each work with probability 0.9, independently, connected in parallel. The system works with probability', o: ['0.729', '0.999', '0.9', '0.271'], a: 1, w: 'Parallel fails only if all fail: 1 − 0.1³ = 0.999. 0.729 = 0.9³ is the series answer; 0.271 is the series failure probability.'},
    {q: 'Total probability P(A) = Σ P(B_i) P(A|B_i) needs the events B_i to be', o: ['independent', 'equally likely', 'mutually exclusive and exhaustive', 'subsets of A'], a: 2, w: 'The B_i must partition S so every outcome is counted exactly once. Independence or equal likelihood is not needed.'},
    {q: 'From a pack of 52 cards, two are drawn without replacement. P(both aces) is', o: ['1/169', '1/221', '4/52', '1/13'], a: 1, w: '(4/52)(3/51) = 12/2652 = 1/221. 1/169 = (1/13)² treats the draws as with replacement.'},
    {q: String.raw`If A and B are independent, which pair is NOT guaranteed to be independent?`, o: ['A and B^c', 'A^c and B^c', 'A^c and B', 'A and A ∩ B'], a: 3, w: 'Complements of independent events stay independent (proved in the exam answer). A and A∩B usually are not: P(A ∩ (A∩B)) = P(A∩B), not P(A)P(A∩B).'},
    {q: 'Two dice are rolled. Given that the sum is 8, the probability that one die shows 3 is', o: ['2/36', '11/36', '2/5', '1/6'], a: 2, w: 'Given sum 8 the sample space shrinks to 5 outcomes; (3,5) and (5,3) qualify: 2/5. 2/36 is the unconditional P(A ∩ B); 11/36 is P(a 3 shows) ignoring the condition.'},
    {q: String.raw`$P(A)=1/3$, $P(B)=3/4$, $P(A\cup B)=11/12$. Then $P(B\mid A)$ is`, o: ['1/6', '2/9', '1/2', '3/4'], a: 2, w: String.raw`$P(A\cap B)=\frac13+\frac34-\frac{11}{12}=\frac16$, so $P(B\mid A)=\frac{1/6}{1/3}=\frac12$. 2/9 is $P(A\mid B)$; 1/6 is the intersection itself.`},
    {q: 'Two fair coins: A = first is H, B = second is H, C = both show the same face. Which is true?', o: ['A, B, C are mutually independent', 'A, B, C are pairwise independent but not mutually independent', 'A and C are dependent', 'B and C are mutually exclusive'], a: 1, w: 'Each pair multiplies (1/4 = 1/2 · 1/2), but P(A∩B∩C) = P(HH) = 1/4 ≠ 1/8. B and C share HH, so they are not exclusive.'},
    {q: String.raw`$P(A)=0.3$, $P(B\mid A)=0.4$, $P(B\mid A^c)=0.2$. Then $P(B)$ is`, o: ['0.6', '0.26', '0.12', '0.3'], a: 1, w: 'Total probability: 0.3(0.4) + 0.7(0.2) = 0.12 + 0.14 = 0.26. 0.12 forgets the A^c branch; 0.6 adds the conditionals, which is meaningless.'},
    {q: 'Two machines work independently with probability 0.9 each and are connected in series. The system reliability is', o: ['0.99', '0.81', '0.9', '0.18'], a: 1, w: 'Series needs both: 0.9 × 0.9 = 0.81. 0.99 is the parallel answer.'},
    {q: String.raw`If $P(A\mid B)=P(A)$ and $P(B)\gt0$, then`, o: ['A and B are mutually exclusive', 'A and B are independent', 'A ⊆ B', String.raw`$P(B\mid A)=1$`], a: 1, w: String.raw`$P(A\mid B)=P(A)$ means $P(A\cap B)=P(A)P(B)$, the definition of independence. Exclusive events would give $P(A\mid B)=0$.`},
    {q: 'Bag 1 has 3 white and 2 red balls; bag 2 has 4 white and 4 red. One ball is moved from bag 1 to bag 2, then one ball is drawn from bag 2. P(white) is', o: ['1/2', '23/45', '5/9', '4/9'], a: 1, w: 'Condition on the moved ball: (3/5)(5/9) + (2/5)(4/9) = 15/45 + 8/45 = 23/45. 5/9 and 4/9 are only the two branch values.'},
    {q: String.raw`$P(A\cap B\cap C)$ by the multiplication rule equals`, o: [String.raw`$P(A)P(B)P(C)$ always`, String.raw`$P(A)P(B\mid A)P(C\mid A\cap B)$`, String.raw`$P(C)P(B\mid C)P(A\mid C)$`, String.raw`$P(A\mid B)P(B\mid C)P(C)$`], a: 1, w: 'Chain rule: each factor is conditioned on everything before it. The plain product needs mutual independence; the others drop part of the conditioning.'}
  ],
  exam: [
    {q: 'Define independence of two events. Prove that if A and B are independent then (i) A and B^c, (ii) A^c and B^c are independent. If P(A) = 0.4, P(B) = 0.5 and A, B are independent, find P(A ∪ B) and P(exactly one of A, B).', m: 10, ans: String.raw`
<p><b>Definition.</b> $A,B$ are independent if $P(A\cap B)=P(A)P(B)$.</p>
<p><b>(i)</b> $P(A\cap B^c)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)\,[1-P(B)]=P(A)P(B^c)$.</p>
<p><b>(ii)</b> $P(A^c\cap B^c)=1-P(A\cup B)=1-P(A)-P(B)+P(A)P(B)=[1-P(A)][1-P(B)]=P(A^c)P(B^c)$.</p>
<p><b>Numerical.</b> $P(A\cap B)=0.2$; $P(A\cup B)=0.4+0.5-0.2=0.7$.</p>
<p>Exactly one: $P(A\cup B)-P(A\cap B)=0.7-0.2=0.5$. (Check: $0.4(0.5)+0.6(0.5)=0.5$.)</p>`},
    {q: 'Three students A, B, C attempt a problem independently with probabilities 1/2, 1/3 and 1/4 of solving it. Find the probability that (a) the problem is solved, (b) exactly one of them solves it.', m: 6, ans: String.raw`
<p><b>(a)</b> Not solved only if all fail: $\tfrac12\cdot\tfrac23\cdot\tfrac34=\tfrac14$. So $P(\text{solved})=1-\tfrac14=\tfrac34$.</p>
<p><b>(b)</b> Exactly one:</p>
<p>$\tfrac12\cdot\tfrac23\cdot\tfrac34+\tfrac12\cdot\tfrac13\cdot\tfrac34+\tfrac12\cdot\tfrac23\cdot\tfrac14=\tfrac{6}{24}+\tfrac{3}{24}+\tfrac{2}{24}=\tfrac{11}{24}\approx0.4583$.</p>`},
    {q: 'A server cluster has two machines in parallel, working independently with reliabilities 0.9 and 0.8. This pair is connected in series with a load balancer of reliability 0.95. Find the reliability of the whole system. Also find the probability that the system fails.', m: 5, ans: String.raw`
<p>Parallel pair: $1-(0.1)(0.2)=0.98$.</p>
<p>In series with the balancer: $R=0.98\times0.95=0.931$.</p>
<p>Failure probability $=1-0.931=0.069$.</p>`},
    {q: String.raw`If $P(A)=\frac13$, $P(B)=\frac34$ and $P(A\cup B)=\frac{11}{12}$, find $P(A\mid B)$, $P(B\mid A)$ and $P(A^c\mid B^c)$. Are A and B independent?`, m: 6, ans: String.raw`
<p>$P(A\cap B)=\frac13+\frac34-\frac{11}{12}=\frac{4+9-11}{12}=\frac16$.</p>
<p>$P(A\mid B)=\dfrac{1/6}{3/4}=\dfrac29$; $P(B\mid A)=\dfrac{1/6}{1/3}=\dfrac12$.</p>
<p>$P(A^c\cap B^c)=1-\frac{11}{12}=\frac1{12}$, $P(B^c)=\frac14$, so $P(A^c\mid B^c)=\dfrac{1/12}{1/4}=\dfrac13$.</p>
<p>$P(A)P(B)=\frac13\cdot\frac34=\frac14\ne\frac16$: <b>not independent</b>.</p>`},
    {q: 'Define pairwise and mutual independence of three events. Two fair coins are tossed; A = first coin shows H, B = second coin shows H, C = the two coins show the same face. Show that A, B, C are pairwise independent but not mutually independent.', m: 8, ans: String.raw`
<p><b>Definitions (2 marks).</b> Pairwise: $P(A\cap B)=P(A)P(B)$, $P(B\cap C)=P(B)P(C)$, $P(A\cap C)=P(A)P(C)$. Mutual: these three <i>and</i> $P(A\cap B\cap C)=P(A)P(B)P(C)$.</p>
<p><b>Sets (2 marks).</b> $S=\{HH,HT,TH,TT\}$; $A=\{HH,HT\}$, $B=\{HH,TH\}$, $C=\{HH,TT\}$; each has probability $\frac12$.</p>
<p><b>Pairs (2 marks).</b> $A\cap B=A\cap C=B\cap C=\{HH\}$, probability $\frac14=\frac12\cdot\frac12$. Pairwise independent.</p>
<p><b>Triple (2 marks).</b> $P(A\cap B\cap C)=P(HH)=\frac14\ne\frac18$. Not mutually independent.</p>`},
    {q: 'Bag 1 contains 3 white and 2 red balls and bag 2 contains 4 white and 4 red balls. One ball is transferred at random from bag 1 to bag 2 and then a ball is drawn from bag 2. (a) Find the probability that it is white. (b) Given that it is white, find the probability that the transferred ball was red.', m: 8, ans: String.raw`
<p>Let $W_1$, $R_1$ = white or red ball transferred: $P(W_1)=\frac35$, $P(R_1)=\frac25$.</p>
<p>$P(W\mid W_1)=\frac59$ (bag 2 then has 5 white of 9); $P(W\mid R_1)=\frac49$.</p>
<p><b>(a)</b> Total probability: $P(W)=\frac35\cdot\frac59+\frac25\cdot\frac49=\frac{15+8}{45}=\frac{23}{45}\approx0.5111$.</p>
<p><b>(b)</b> Bayes (next lesson): $P(R_1\mid W)=\dfrac{\frac25\cdot\frac49}{23/45}=\dfrac{8/45}{23/45}=\dfrac8{23}\approx0.3478$.</p>`},
    {q: 'A web service needs: at least one of two web servers (reliability 0.9 each), a database (0.98), and at least one of two power units (0.95 each). Components fail independently. Draw the reliability block diagram and find the probability that the service is up. Which single upgrade helps most: a third web server, a second database in parallel, or a third power unit?', m: 10, ans: String.raw`
<p><b>Diagram (2 marks):</b> (Web1 || Web2) in series with DB in series with (PSU1 || PSU2).</p>
<p><b>Blocks (3 marks):</b> web pair $1-0.1^2=0.99$; DB $0.98$; power pair $1-0.05^2=0.9975$.</p>
<p><b>System (2 marks):</b> $R=0.99\times0.98\times0.9975\approx0.9678$.</p>
<p><b>Upgrades (3 marks):</b></p>
<ul><li>Third web server: web block $1-0.1^3=0.999$, $R=0.999(0.98)(0.9975)\approx0.9766$.</li>
<li>Second DB in parallel: DB block $1-0.02^2=0.9996$, $R=0.99(0.9996)(0.9975)\approx0.9871$.</li>
<li>Third PSU: power block $1-0.05^3\approx0.999875$, $R\approx0.99(0.98)(0.999875)\approx0.9701$.</li></ul>
<p>The duplicated database helps most because it removes the only single point of failure.</p>`}
  ]
});


COURSE.lessons.push({
  id: 'm1-3',
  mod: 1,
  title: "Bayes' theorem: spam filters and disease tests",
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Bayes' theorem turns "probability of the evidence given the cause" into "probability of the cause given the evidence". It is a guaranteed CAT/FAT question and the maths behind spam filters and medical test interpretation.</p>

<h2>1. The theorem</h2>
<div class="box formula"><p class="t">Bayes' theorem</p>
<p>Let $B_1,\dots,B_n$ be mutually exclusive and exhaustive events (the possible causes) with $P(B_i)\gt0$, and let $A$ be an event (the evidence) with $P(A)\gt0$. Then</p>
$$P(B_k\mid A)=\frac{P(B_k)\,P(A\mid B_k)}{\sum_{i=1}^{n}P(B_i)\,P(A\mid B_i)}$$
<ul><li>$P(B_k)$: <b>prior</b> probability (before seeing the evidence).</li>
<li>$P(A\mid B_k)$: <b>likelihood</b> of the evidence under cause $k$.</li>
<li>$P(B_k\mid A)$: <b>posterior</b> probability (after seeing the evidence).</li>
<li>The denominator is $P(A)$ from the theorem of total probability.</li></ul></div>
<div class="cards"><div class="card2 blue"><b>Prior $P(B_k)$</b>What you believed before the evidence: machine shares, prevalence, fraction of spam.</div><div class="card2 green"><b>Likelihood $P(A\mid B_k)$</b>How well each cause explains the evidence: defect rate, sensitivity, word frequency.</div><div class="card2 purple"><b>Posterior $P(B_k\mid A)$</b>Updated belief: path product divided by the sum of all paths that end in $A$.</div></div>
<p><b>Proof (write this in exams).</b> By the definition of conditional probability and the multiplication rule, $P(B_k\mid A)=\dfrac{P(B_k\cap A)}{P(A)}=\dfrac{P(B_k)P(A\mid B_k)}{P(A)}$. Since the $B_i$ partition $S$, $A=\bigcup_i (A\cap B_i)$ with disjoint pieces, so $P(A)=\sum_i P(B_i)P(A\mid B_i)$. Substituting gives the result.</p>

<h2>2. The tree method</h2>
<p>Draw one branch per cause (labelled with the prior), then from each cause a branch for the evidence (labelled with the likelihood). Multiply along a path to get $P(B_i\cap A)$. The posterior is one path's product divided by the sum of all paths that end in $A$.</p>
<svg class="fig" viewBox="0 0 480 174" role="img" aria-label="Disease test tree: prior, then likelihood; multiply along each path"><text x="10.0" y="16.0" font-size="12" class="t-acc">Disease test tree: prior, then likelihood; multiply along each path</text><circle cx="28.0" cy="82.0" r="7.0" class="d-acc" stroke-width="0"/><text x="28.0" y="104.0" font-size="10" text-anchor="middle" class="t-mute">start</text><line x1="35.0" y1="82.0" x2="140.0" y2="54.0" class="s-red" stroke-width="2"/><rect x="140.0" y="43.0" width="64.0" height="22.0" rx="6" class="s-red f-red" stroke-width="1.5"/><text x="172.0" y="58.0" font-size="12" text-anchor="middle" class="t-red" font-weight="600">Disease</text><text x="91.5" y="64.0" font-size="11" text-anchor="middle" class="t-red">0.01</text><line x1="204.0" y1="54.0" x2="332.0" y2="40.0" class="s-red" stroke-width="1.5"/><text x="340.0" y="44.0" font-size="12" fill="currentColor" font-weight="600">+</text><text x="272.0" y="44.0" font-size="10" text-anchor="middle" class="t-mute">P(+|D) = 0.95</text><text x="366.0" y="44.0" font-size="11" class="t-red">D and +: 0.0095</text><line x1="204.0" y1="54.0" x2="332.0" y2="68.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="340.0" y="72.0" font-size="11" class="t-mute">+'</text><text x="272.0" y="73.0" font-size="10" text-anchor="middle" class="t-mute">0.05</text><line x1="35.0" y1="82.0" x2="140.0" y2="110.0" class="s-green" stroke-width="2"/><rect x="140.0" y="99.0" width="64.0" height="22.0" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="172.0" y="114.0" font-size="12" text-anchor="middle" class="t-green" font-weight="600">Healthy</text><text x="91.5" y="92.0" font-size="11" text-anchor="middle" class="t-green">0.99</text><line x1="204.0" y1="110.0" x2="332.0" y2="96.0" class="s-green" stroke-width="1.5"/><text x="340.0" y="100.0" font-size="12" fill="currentColor" font-weight="600">+</text><text x="272.0" y="100.0" font-size="10" text-anchor="middle" class="t-mute">P(+|H) = 0.05</text><text x="366.0" y="100.0" font-size="11" class="t-green">H and +: 0.0495</text><line x1="204.0" y1="110.0" x2="332.0" y2="124.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="340.0" y="128.0" font-size="11" class="t-mute">+'</text><text x="272.0" y="129.0" font-size="10" text-anchor="middle" class="t-mute">0.95</text><text x="10.0" y="166.0" font-size="11" class="t-mute">P(D | +) = 0.0095 / (0.0095 + 0.0495) = 0.0095 / 0.059 ≈ 0.161</text></svg>
<svg class="fig" viewBox="0 0 480 156" role="img" aria-label="Natural frequency picture of a positive test"><text x="10.0" y="16.0" font-size="12" class="t-acc">The base-rate effect with 10 000 people (prevalence 1%, test 95% / 5%)</text><rect x="20.0" y="30.0" width="440.0" height="30.0" rx="4" class="s-gray f-bg" stroke-width="1"/><rect x="20.0" y="30.0" width="30.0" height="30.0" rx="4" class="s-red f-red" stroke-width="1.5"/><text x="35.0" y="50.0" font-size="11" text-anchor="middle" class="t-red" font-weight="600">100</text><rect x="50.0" y="30.0" width="410.0" height="30.0" rx="4" class="s-green f-green" stroke-width="1.5"/><text x="255.0" y="50.0" font-size="12" text-anchor="middle" class="t-green" font-weight="600">9 900 healthy</text><text x="20.0" y="74.0" font-size="10" class="t-red">diseased (drawn wider than scale)</text><rect x="20.0" y="90.0" width="440.0" height="30.0" rx="4" class="s-gray f-bg" stroke-width="1"/><rect x="20.0" y="90.0" width="40.0" height="30.0" rx="4" class="s-red f-red" stroke-width="1.5"/><text x="40.0" y="110.0" font-size="11" text-anchor="middle" class="t-red" font-weight="600">95</text><rect x="60.0" y="90.0" width="120.0" height="30.0" rx="4" class="s-amber f-amber" stroke-width="1.5"/><text x="120.0" y="110.0" font-size="11" text-anchor="middle" class="t-amber" font-weight="600">495 false +</text><text x="190.0" y="110.0" font-size="11" fill="currentColor">← everyone who tests positive: 95 + 495 = 590</text><text x="20.0" y="146.0" font-size="12" class="t-acc" font-weight="600">P(disease | +) = 95/590 ≈ 0.161: most positives are healthy.</text></svg>

<p>Why is the answer only 16%? Count people instead of probabilities (natural frequencies): out of 10 000, the 1% prevalence gives 100 patients, of whom 95 test positive, while 5% of the 9 900 healthy people (495) also test positive.</p>
<div class="box tip"><p class="t">Exam tip: the table method</p><p>For three or more causes a table is faster than a tree and is what most model answers show: columns Cause, Prior, Likelihood, Product, Posterior. The Product column total is $P(A)$; each posterior is a product divided by that total; the posterior column must add to 1. Write the check.</p></div>

<h2>3. Worked examples</h2>
<div class="reveal"><button type="button" class="btn">Try it first: the four-step recipe</button><div hidden><ol><li>Name the causes $B_1,\dots,B_n$ (they must be a partition) and the evidence $A$.</li><li>Write priors $P(B_i)$ and likelihoods $P(A\mid B_i)$ from the question.</li><li>Products $P(B_i)P(A\mid B_i)$, then add them to get $P(A)$.</li><li>Posterior = product / $P(A)$; check the posteriors add to 1.</li></ol></div></div>
<div class="wex"><p class="lab">Worked example 1 (disease prediction)</p>
<p class="q">A disease affects 1% of a population. A test detects it in 95% of patients who have it (sensitivity) and gives a false positive for 5% of healthy people. A person tests positive. Find the probability that the person has the disease.</p>
<p class="sol">Solution</p>
<ol><li>Causes: $D$ with $P(D)=0.01$, $H$ with $P(H)=0.99$. Evidence: positive test $+$.</li>
<li>$P(+\mid D)=0.95$, $P(+\mid H)=0.05$.</li>
<li>$P(+)=0.01(0.95)+0.99(0.05)=0.0095+0.0495=0.059$.</li>
<li>$P(D\mid +)=\dfrac{0.0095}{0.059}\approx0.1610$.</li></ol>
<p class="ans">Answer: about 0.1610. Only 16% of positives are real cases, because the disease is rare: most positives come from the large healthy group. This is the base-rate effect.</p></div>

<div class="wex"><p class="lab">Worked example 2 (spam filtering)</p>
<p class="q">40% of incoming email is spam. The word "winner" appears in 25% of spam emails and in 2% of genuine (ham) emails. An email contains "winner". Find the probability it is spam.</p>
<p class="sol">Solution</p>
<ol><li>$P(S)=0.4$, $P(H)=0.6$, $P(W\mid S)=0.25$, $P(W\mid H)=0.02$.</li>
<li>$P(W)=0.4(0.25)+0.6(0.02)=0.100+0.012=0.112$.</li>
<li>$P(S\mid W)=\dfrac{0.100}{0.112}\approx0.8929$.</li></ol>
<p class="ans">Answer: about 0.8929. A filter might move the email to the spam folder if this posterior exceeds a threshold such as 0.9, so one word alone is not quite enough here.</p></div>

<div class="wex"><p class="lab">Worked example 3 (from your class slides: the bolt factory; also FAT F1 Nov 2026 Q1a)</p>
<p class="q">In a bolt factory, machines A, B and C manufacture 25%, 35% and 40% of the total output, and 5%, 4% and 2% of their outputs are defective. A bolt drawn at random is defective. Find the probability that it came from each machine.</p>
<p class="sol">Solution</p>
<ol><li>Path products: A: $0.25(0.05)=0.0125$; B: $0.35(0.04)=0.0140$; C: $0.40(0.02)=0.0080$.</li>
<li>$P(D)=0.0125+0.0140+0.0080=0.0345$.</li>
<li>$P(A\mid D)=0.0125/0.0345\approx0.3623$; $P(B\mid D)=0.0140/0.0345\approx0.4058$; $P(C\mid D)=0.0080/0.0345\approx0.2319$.</li>
<li>Check: $0.3623+0.4058+0.2319=1.0000$.</li></ol>
<p class="ans">Answer: A 0.3623 (=25/69), B 0.4058 (=28/69), C 0.2319 (=16/69). B is the most likely source. Your slide asks only for B: 0.406.</p></div>
<svg class="fig" viewBox="0 0 480 230" role="img" aria-label="Bolt factory (your slides; FAT F1 Nov 2026 Q1a): D = defective"><text x="10.0" y="16.0" font-size="12" class="t-acc">Bolt factory (your slides; FAT F1 Nov 2026 Q1a): D = defective</text><circle cx="28.0" cy="110.0" r="7.0" class="d-acc" stroke-width="0"/><text x="28.0" y="132.0" font-size="10" text-anchor="middle" class="t-mute">bolt</text><line x1="35.0" y1="110.0" x2="140.0" y2="54.0" class="s-blue" stroke-width="2"/><rect x="140.0" y="43.0" width="64.0" height="22.0" rx="6" class="s-blue f-blue" stroke-width="1.5"/><text x="172.0" y="58.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">A</text><text x="91.5" y="78.0" font-size="11" text-anchor="middle" class="t-blue">0.25</text><line x1="204.0" y1="54.0" x2="332.0" y2="40.0" class="s-blue" stroke-width="1.5"/><text x="340.0" y="44.0" font-size="12" fill="currentColor" font-weight="600">D</text><text x="272.0" y="44.0" font-size="10" text-anchor="middle" class="t-mute">0.05</text><text x="366.0" y="44.0" font-size="11" class="t-blue">A and D: 0.0125</text><line x1="204.0" y1="54.0" x2="332.0" y2="68.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="340.0" y="72.0" font-size="11" class="t-mute">D'</text><text x="272.0" y="73.0" font-size="10" text-anchor="middle" class="t-mute">0.95</text><line x1="35.0" y1="110.0" x2="140.0" y2="110.0" class="s-purple" stroke-width="2"/><rect x="140.0" y="99.0" width="64.0" height="22.0" rx="6" class="s-purple f-purple" stroke-width="1.5"/><text x="172.0" y="114.0" font-size="12" text-anchor="middle" class="t-purple" font-weight="600">B</text><text x="91.5" y="106.0" font-size="11" text-anchor="middle" class="t-purple">0.35</text><line x1="204.0" y1="110.0" x2="332.0" y2="96.0" class="s-purple" stroke-width="1.5"/><text x="340.0" y="100.0" font-size="12" fill="currentColor" font-weight="600">D</text><text x="272.0" y="100.0" font-size="10" text-anchor="middle" class="t-mute">0.04</text><text x="366.0" y="100.0" font-size="11" class="t-purple">B and D: 0.0140</text><line x1="204.0" y1="110.0" x2="332.0" y2="124.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="340.0" y="128.0" font-size="11" class="t-mute">D'</text><text x="272.0" y="129.0" font-size="10" text-anchor="middle" class="t-mute">0.96</text><line x1="35.0" y1="110.0" x2="140.0" y2="166.0" class="s-teal" stroke-width="2"/><rect x="140.0" y="155.0" width="64.0" height="22.0" rx="6" class="s-teal f-teal" stroke-width="1.5"/><text x="172.0" y="170.0" font-size="12" text-anchor="middle" class="t-teal" font-weight="600">C</text><text x="91.5" y="134.0" font-size="11" text-anchor="middle" class="t-teal">0.40</text><line x1="204.0" y1="166.0" x2="332.0" y2="152.0" class="s-teal" stroke-width="1.5"/><text x="340.0" y="156.0" font-size="12" fill="currentColor" font-weight="600">D</text><text x="272.0" y="156.0" font-size="10" text-anchor="middle" class="t-mute">0.02</text><text x="366.0" y="156.0" font-size="11" class="t-teal">C and D: 0.0080</text><line x1="204.0" y1="166.0" x2="332.0" y2="180.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="340.0" y="184.0" font-size="11" class="t-mute">D'</text><text x="272.0" y="185.0" font-size="10" text-anchor="middle" class="t-mute">0.98</text><text x="10.0" y="222.0" font-size="11" class="t-mute">P(D) = 0.0345;  P(A|D) = 25/69,  P(B|D) = 28/69,  P(C|D) = 16/69</text></svg>
<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="A defective bolt shifts belief to the sloppier machines"><line x1="44.0" y1="184.0" x2="444.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="40.0" x2="44.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="112.0" x2="444.0" y2="112.0" class="s-gray" stroke-width="0.5" stroke-dasharray="2 3"/><text x="39.0" y="116.0" font-size="10" text-anchor="end" class="t-mute">0.25</text><line x1="44.0" y1="40.0" x2="444.0" y2="40.0" class="s-gray" stroke-width="0.5" stroke-dasharray="2 3"/><text x="39.0" y="44.0" font-size="10" text-anchor="end" class="t-mute">0.5</text><rect x="60.7" y="112.0" width="46.0" height="72.0" rx="0" class="s-gray f-gray" stroke-width="1.5"/><text x="83.7" y="108.0" font-size="10" text-anchor="middle" class="t-gray">0.250</text><rect x="110.7" y="79.7" width="46.0" height="104.3" rx="0" class="s-purple f-purple" stroke-width="1.5"/><text x="133.7" y="75.7" font-size="10" text-anchor="middle" class="t-purple">0.362</text><text x="110.7" y="199.0" font-size="12" text-anchor="middle" fill="currentColor" font-weight="600">A</text><rect x="194.0" y="83.2" width="46.0" height="100.8" rx="0" class="s-gray f-gray" stroke-width="1.5"/><text x="217.0" y="79.2" font-size="10" text-anchor="middle" class="t-gray">0.350</text><rect x="244.0" y="67.1" width="46.0" height="116.9" rx="0" class="s-purple f-purple" stroke-width="1.5"/><text x="267.0" y="63.1" font-size="10" text-anchor="middle" class="t-purple">0.406</text><text x="244.0" y="199.0" font-size="12" text-anchor="middle" fill="currentColor" font-weight="600">B</text><rect x="327.3" y="68.8" width="46.0" height="115.2" rx="0" class="s-gray f-gray" stroke-width="1.5"/><text x="350.3" y="64.8" font-size="10" text-anchor="middle" class="t-gray">0.400</text><rect x="377.3" y="117.2" width="46.0" height="66.8" rx="0" class="s-purple f-purple" stroke-width="1.5"/><text x="400.3" y="113.2" font-size="10" text-anchor="middle" class="t-purple">0.232</text><text x="377.3" y="199.0" font-size="12" text-anchor="middle" fill="currentColor" font-weight="600">C</text><rect x="50.0" y="24.0" width="12.0" height="12.0" rx="0" class="s-gray f-gray" stroke-width="1"/><text x="66.0" y="34.0" font-size="11" class="t-gray">prior P(machine)</text><rect x="200.0" y="24.0" width="12.0" height="12.0" rx="0" class="s-purple f-purple" stroke-width="1"/><text x="216.0" y="34.0" font-size="11" class="t-purple">posterior P(machine | D)</text><text x="44.0" y="16.0" font-size="12" class="t-acc">A defective bolt shifts belief to the sloppier machines</text><text x="44.0" y="214.0" font-size="11" class="t-mute">A and B gain; C (best quality) loses, though it makes most bolts.</text></svg>
<div class="box exam"><p class="t">Asked in FAT F1 Nov 2026, Q1(a) (10 marks)</p><p>The bolt factory above appeared word for word, with the (OR) option Q1(b) on women and men getting an A (worked example 9). Both are pure Bayes; a full answer defines the events, states the theorem, shows the tree or table and checks that the posteriors add to 1.</p></div>

<div class="wex"><p class="lab">Worked example 4 (which route lost the packet?)</p>
<p class="q">From the previous lesson: routes A, B, C carry 50%, 30%, 20% of packets with loss probabilities 0.01, 0.02, 0.05, and $P(L)=0.021$. A packet is lost. Which route most likely carried it?</p>
<p class="sol">Solution</p>
<ol><li>$P(A\mid L)=0.005/0.021\approx0.2381$.</li>
<li>$P(B\mid L)=0.006/0.021\approx0.2857$.</li>
<li>$P(C\mid L)=0.010/0.021\approx0.4762$.</li></ol>
<p class="ans">Answer: route C (0.4762), even though it carries only 20% of the traffic.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: four boxes of fuses)</p>
<p class="q">Boxes A, B, C, D contain 5000, 3000, 2000 and 1000 fuses, of which 3%, 2%, 1% and 5% are defective. A box is chosen at random and one fuse is drawn from it. The fuse is defective. Find the probability that it came from box D.</p>
<p class="sol">Solution</p>
<ol><li>"A box is chosen at random" and no selection ratio is given, so the slide takes $P(A)=P(B)=P(C)=P(D)=\frac14$. The box sizes are then not needed.</li>
<li>Let $E$ = defective. $P(E)=\frac14(0.03+0.02+0.01+0.05)=\frac14(0.11)=0.0275$.</li>
<li>$P(D\mid E)=\dfrac{\frac14(0.05)}{0.0275}=\dfrac{0.0125}{0.0275}=0.4545$.</li>
<li>Different reading: if the fuse is picked at random from all 11000 fuses, priors are proportional to box sizes. Defectives: $150+60+20+50=280$, so $P(D\mid E)=50/280=0.1786$. State your assumption in the exam.</li></ol>
<p class="ans">Answer: 0.4545 with equally likely boxes (the slide's assumption).</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The "(OR)" version of this question on your slide gives box D's defect rate as 0.5%, but the solution uses 5%. With 0.5%: $P(E)=\frac14(0.065)=0.01625$ and $P(D\mid E)=0.00125/0.01625=0.0769$. Use whichever rate your question paper prints.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides: two bags)</p>
<p class="q">Bag A contains 2 white and 3 red balls; bag B contains 4 white and 5 red balls. One ball is drawn at random from one of the bags and is red. Find the probability that it came from bag B.</p>
<p class="sol">Solution</p>
<ol><li>$P(B_1)=P(B_2)=\frac12$ (bag A, bag B). Let $R$ = red.</li>
<li>$P(R\mid B_1)=\frac{^3C_1}{^5C_1}=\frac35$, $P(R\mid B_2)=\frac{^5C_1}{^9C_1}=\frac59$.</li>
<li>$P(R)=\frac12\cdot\frac35+\frac12\cdot\frac59=\frac{3}{10}+\frac{5}{18}=\frac{27+25}{90}=\frac{52}{90}$.</li>
<li>$P(B_2\mid R)=\dfrac{5/18}{52/90}=\dfrac{25}{90}\cdot\dfrac{90}{52}=\dfrac{25}{52}$.</li></ol>
<p class="ans">Answer: $25/52\approx0.4808$.</p></div>

<div class="wex"><p class="lab">Worked example 7 (asked in CAT-1 F1 2026-27, Q1: the late doctor)</p>
<p class="q">A doctor comes by train, bus, scooter or other means with probabilities $\frac{3}{10},\frac15,\frac1{10},\frac25$. The probabilities that he is late are $\frac14,\frac13,\frac1{12}$ by train, bus and scooter; by other means he is never late. (a) Find the probability that he is late on a given day. (b) Given that he is late, find the probability that he came by train or bus.</p>
<p class="sol">Solution</p>
<ol><li>(a) Total probability: $P(L)=\frac{3}{10}\cdot\frac14+\frac15\cdot\frac13+\frac1{10}\cdot\frac1{12}+\frac25\cdot0=\frac{3}{40}+\frac{1}{15}+\frac{1}{120}$.</li>
<li>Common denominator 120: $\frac{9+8+1}{120}=\frac{18}{120}=\frac{3}{20}=0.15$.</li>
<li>(b) Train and bus are mutually exclusive, so add their posteriors: $P(T\cup B\mid L)=\dfrac{\frac{9}{120}+\frac{8}{120}}{\frac{18}{120}}=\dfrac{17}{18}$.</li></ol>
<p class="ans">Answer: (a) 0.15; (b) $17/18\approx0.9444$.</p></div>
<div class="box exam"><p class="t">Asked in CAT-1 F1 2026-27, Q1 (10 marks)</p><p>The answer key splits the marks 2 (writing the priors and likelihoods), 3 (total probability, $P(L)=3/20$) and 5 (Bayes for train or bus, $17/18$). Notice part (b) asks for a union of two causes: add the two posteriors.</p></div>

<h2>4. More past-paper Bayes problems</h2>
<div class="wex"><p class="lab">Worked example 8 (asked in CAT-1 G1 2026-27, Q1: lots of twenty)</p>
<p class="q">Components are shipped in lots of 20. 60% of lots have no defective, 30% have one and 10% have two. From a lot picked at random, two components are tested and neither is defective. Find the probability that the lot has 0, 1 and 2 defectives.</p>
<p class="sol">Solution (tap through)</p>
<div class="steps">
<div class="st">Causes: $L_0,L_1,L_2$ (0, 1, 2 defectives) with priors $0.6,\ 0.3,\ 0.1$. Evidence $N$: both tested components are good.</div>
<div class="st">Likelihood under $L_0$: every component is good, so $P(N\mid L_0)=1$.</div>
<div class="st">Under $L_1$: 19 good of 20, choose 2 without replacement: $P(N\mid L_1)=\binom{19}{2}/\binom{20}{2}=171/190=0.9$.</div>
<div class="st">Under $L_2$: 18 good of 20: $P(N\mid L_2)=\binom{18}{2}/\binom{20}{2}=153/190\approx0.8053$.</div>
<div class="st">Total probability: $P(N)=0.6(1)+0.3(0.9)+0.1(153/190)=0.6+0.27+0.08053=903/950\approx0.95053$.</div>
<div class="st">Posteriors: $P(L_0\mid N)=0.6/0.95053=190/301\approx0.6312$; $P(L_1\mid N)=0.27/0.95053=171/602\approx0.2841$; $P(L_2\mid N)=51/602\approx0.0847$. Sum $=1$.</div>
</div>
<p class="ans">Answer: 0.6312, 0.2841, 0.0847. Two good components make a clean lot a little more likely than its prior 0.6.</p></div>

<div class="wex"><p class="lab">Worked example 9 (asked in FAT F1 Nov 2026, Q1(b))</p>
<p class="q">30% of the women in a class received an A and 25% of the men did. The class is 60% women. A student chosen at random received an A. Find the probability that the student is a woman.</p>
<p class="sol">Solution</p>
<ol><li>$P(W)=0.6$, $P(M)=0.4$, $P(A\mid W)=0.30$, $P(A\mid M)=0.25$.</li>
<li>$P(A)=0.6(0.30)+0.4(0.25)=0.18+0.10=0.28$.</li>
<li>$P(W\mid A)=0.18/0.28=9/14\approx0.6429$.</li></ol>
<p class="ans">Answer: $9/14\approx0.6429$.</p></div>

<div class="wex"><p class="lab">Worked example 10 (three coins)</p>
<p class="q">A bag has three coins: one two-headed, one fair, and one with $P(H)=0.75$. A coin is chosen at random and tossed; it shows heads. Find the probability that it is the two-headed coin.</p>
<p class="sol">Solution</p>
<ol><li>Priors $\frac13$ each; likelihoods $1,\ 0.5,\ 0.75$.</li>
<li>$P(H)=\frac13(1+0.5+0.75)=0.75$.</li>
<li>$P(\text{two-headed}\mid H)=\dfrac{1/3}{0.75}=\dfrac49\approx0.4444$.</li></ol>
<p class="ans">Answer: $4/9$. One head raises the two-headed coin from $1/3$ to $4/9$.</p></div>

<div class="wex"><p class="lab">Worked example 11 (knowing versus guessing)</p>
<p class="q">In an MCQ test with 4 options, a student knows the answer with probability $\frac34$ and otherwise guesses at random. Given that the student answered correctly, find the probability that the student actually knew the answer.</p>
<p class="sol">Solution</p>
<ol><li>Causes: knows ($\frac34$, likelihood 1) or guesses ($\frac14$, likelihood $\frac14$).</li>
<li>$P(C)=\frac34+\frac1{16}=\frac{13}{16}$.</li>
<li>$P(K\mid C)=\dfrac{3/4}{13/16}=\dfrac{12}{13}\approx0.9231$.</li></ol>
<p class="ans">Answer: $12/13$.</p></div>

<div class="tw"><table><tr><th class="l">Problem</th><th>Causes (partition)</th><th>Evidence</th><th>Answer</th></tr>
<tr><td class="l">Disease test</td><td class="b">D, H</td><td>positive</td><td class="g">0.1610</td></tr>
<tr><td class="l">Bolt factory (FAT)</td><td class="b">A, B, C</td><td>defective</td><td class="g">25/69, 28/69, 16/69</td></tr>
<tr><td class="l">Late doctor (CAT-1 F1)</td><td class="b">T, B, S, O</td><td>late</td><td class="g">17/18 for T or B</td></tr>
<tr><td class="l">Lots of 20 (CAT-1 G1)</td><td class="b">$L_0, L_1, L_2$</td><td>2 tested good</td><td class="g">0.6312, 0.2841, 0.0847</td></tr>
<tr><td class="l">Women with an A (FAT)</td><td class="b">W, M</td><td>grade A</td><td class="g">9/14</td></tr></table></div>

<div class="tool"><p class="tt">Bayes' theorem calculator <span>enter priors and likelihoods, get the table and the tree</span></p>
<div class="row"><label>Number of causes <select data-x="bn"><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option></select></label>
<label>Evidence E <input data-x="be" value="positive test" size="14"></label></div>
<div class="row" data-x="br0"><label>Cause 1 <input data-x="bh0" value="Disease" size="9"></label><label>P(H) <input data-x="bp0" value="0.01" size="6"></label><label>P(E|H) <input data-x="bl0" value="0.95" size="6"></label></div>
<div class="row" data-x="br1"><label>Cause 2 <input data-x="bh1" value="Healthy" size="9"></label><label>P(H) <input data-x="bp1" value="0.99" size="6"></label><label>P(E|H) <input data-x="bl1" value="0.05" size="6"></label></div>
<div class="row" data-x="br2"><label>Cause 3 <input data-x="bh2" value="C" size="9"></label><label>P(H) <input data-x="bp2" value="0" size="6"></label><label>P(E|H) <input data-x="bl2" value="0" size="6"></label></div>
<div class="row" data-x="br3"><label>Cause 4 <input data-x="bh3" value="D" size="9"></label><label>P(H) <input data-x="bp3" value="0" size="6"></label><label>P(E|H) <input data-x="bl3" value="0" size="6"></label></div>
<div class="row"><button class="btn" data-x="bgo">Compute</button><button class="btn" data-x="bx1">Load: disease test</button><button class="btn" data-x="bx2">Load: 3 machines</button><button class="btn" data-x="bx3">Load: spam word</button></div>
<div class="out" data-x="bout">Press Compute.</div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Reporting $P(A\mid B_k)$ (the likelihood) as the answer. The question "given defective, from machine B?" wants $P(B\mid D)$.</li>
<li>Forgetting the false-positive branch in the denominator. $P(+)$ includes positives from healthy people.</li>
<li>Using percentages and decimals mixed in the same line. Convert everything to decimals first.</li>
<li>Posteriors not adding to 1. Always check the sum; it catches arithmetic slips.</li>
<li>Treating "a box is chosen at random" and "a fuse is chosen at random from all fuses" as the same. The first gives equal priors, the second priors proportional to box sizes.</li>
<li>In without-replacement evidence (two components tested), squaring the single-draw probability. Use $\binom{19}{2}/\binom{20}{2}$, not $(19/20)^2$.</li>
</ul></div>
<details class="ans"><summary>Try yourself: in the bolt factory, given a bolt is NOT defective, P(it came from C)?</summary>
<p>$P(D^c)=1-0.0345=0.9655$; $P(C\cap D^c)=0.40(0.98)=0.392$; $P(C\mid D^c)=0.392/0.9655\approx0.4060$.</p></details>
<details class="ans"><summary>Try yourself: the disease test with prevalence 10% instead of 1%?</summary>
<p>$P(+)=0.1(0.95)+0.9(0.05)=0.14$; $P(D\mid +)=0.095/0.14\approx0.6786$. A higher prior gives a much higher posterior.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Bayes' theorem</div><div class="bk">$P(B_k\mid A)=\dfrac{P(B_k)P(A\mid B_k)}{\sum_i P(B_i)P(A\mid B_i)}$</div></div>
<div class="flip"><div class="fr">Prior / likelihood / posterior</div><div class="bk">$P(B_k)$ / $P(A\mid B_k)$ / $P(B_k\mid A)$</div></div>
<div class="flip"><div class="fr">Denominator of Bayes</div><div class="bk">$P(A)$ by total probability: sum of all paths ending in A</div></div>
<div class="flip"><div class="fr">Bolt factory answer</div><div class="bk">25/69, 28/69, 16/69 (B most likely)</div></div>
<div class="flip"><div class="fr">Base-rate effect</div><div class="bk">Small prior: even a good test gives a small posterior (0.161 for 1% prevalence)</div></div>
<div class="flip"><div class="fr">Union of causes given A</div><div class="bk">Add the posteriors (causes are exclusive): late doctor 17/18</div></div>
<div class="flip"><div class="fr">Check to write</div><div class="bk">Posteriors add to 1</div></div>
</div>
`,
  quiz: [
    {q: 'In Bayes\' theorem, the denominator Σ P(B_i) P(A|B_i) equals', o: ['P(B_k)', 'P(A)', 'P(A|B_k)', '1 always'], a: 1, w: 'It is the total probability of the evidence A (sum of all paths ending in A). It equals 1 only if A is certain.'},
    {q: 'Machines X and Y make 60% and 40% of items with defect rates 1% and 3%. Given an item is defective, P(from Y) is', o: ['0.40', '0.6667', '0.0120', '0.3333'], a: 1, w: 'Y path 0.4(0.03) = 0.012, X path 0.006, total 0.018; 0.012/0.018 = 0.6667. 0.40 is the prior; 0.012 is the joint path, not divided by P(D).'},
    {q: 'A rare disease has a very accurate test. A positive result often still means a low chance of disease because', o: ['the test is biased', 'the prior probability of disease is small', 'likelihoods add to more than 1', 'Bayes\' theorem does not apply'], a: 1, w: 'With a small prior, false positives from the huge healthy group outnumber true positives (95 vs 495 in the 10 000-people picture).'},
    {q: 'In a spam filter, P(spam) is called the', o: ['likelihood', 'posterior', 'prior', 'evidence'], a: 2, w: 'It is known before reading the email: the prior. P(word | spam) is the likelihood; P(spam | word) is the posterior.'},
    {q: 'Box I has 3 white and 2 black balls; Box II has 4 white and 6 black. A box is chosen at random and a white ball drawn. P(Box I | white) is', o: ['0.5', '0.6', '0.3', '0.4'], a: 1, w: '(0.5)(0.6) / [(0.5)(0.6) + (0.5)(0.4)] = 0.3/0.5 = 0.6. 0.3 is the joint path only; 0.5 is the prior.'},
    {q: 'Posterior probabilities over all causes must', o: ['add to 1', 'equal the priors', 'be smaller than the priors', 'add to P(A)'], a: 0, w: 'Given A, exactly one cause happened, so P(B_1|A) + ... + P(B_n|A) = 1. Posteriors can be larger or smaller than priors.'},
    {q: 'A student knows the answer to an MCQ with probability 3/4 and otherwise guesses among 4 options. Given the answer is correct, P(the student knew it) is', o: ['3/4', '12/13', '13/16', '1/4'], a: 1, w: 'P(correct) = 3/4 + (1/4)(1/4) = 13/16; P(knew | correct) = (3/4)/(13/16) = 12/13. 13/16 is P(correct) itself.'},
    {q: 'A bag has 3 coins: two-headed, fair, and one with P(H) = 0.75. A coin is picked at random and shows heads. P(it is two-headed) is', o: ['1/3', '4/9', '1/2', '2/3'], a: 1, w: 'Paths: (1/3)(1), (1/3)(0.5), (1/3)(0.75); total 0.75. Posterior = (1/3)/0.75 = 4/9. 1/3 is the prior.'},
    {q: 'In the CAT-1 F1 doctor problem, P(late) = 3/20 and the train path is 9/120. P(train | late) is', o: ['9/120', '1/2', '3/10', '1/4'], a: 1, w: '(9/120)/(18/120) = 1/2. 3/10 is the prior P(train) and 1/4 is the likelihood P(late | train).'},
    {q: 'If the evidence A is equally likely under every cause (P(A|B_i) the same for all i), then the posteriors', o: ['are all equal', 'equal the priors', 'are all zero', 'reverse the order of the priors'], a: 1, w: 'The common likelihood cancels top and bottom, so P(B_k|A) = P(B_k): uninformative evidence does not change belief.'},
    {q: 'A test has sensitivity 0.9 and false-positive rate 0.1 for a condition with prevalence 0.5. P(condition | positive) is', o: ['0.5', '0.9', '0.45', '0.1'], a: 1, w: '0.5(0.9) / [0.5(0.9) + 0.5(0.1)] = 0.45/0.5 = 0.9. With a 50% prior, the posterior equals the sensitivity here; 0.45 is the joint path.'},
    {q: 'Which quantity in Bayes\' theorem is computed with the theorem of total probability?', o: ['the prior', 'the likelihood', 'the denominator P(A)', 'the posterior of the most likely cause'], a: 2, w: 'P(A) = Σ P(B_i)P(A|B_i) is total probability; priors and likelihoods are given in the question.'},
    {q: 'In the CAT-1 G1 lots problem, P(both tested good | lot has 1 defective in 20) is', o: ['19/20', '171/190 = 0.9', '18/20', '1/2'], a: 1, w: 'Two draws without replacement: C(19,2)/C(20,2) = 171/190 = 0.9, which is also (19/20)(18/19). 19/20 covers only one component.'},
    {q: 'A spam filter flags an email when P(spam | words) exceeds 0.9. Prior 0.4, P(word | spam) = 0.25, P(word | ham) = 0.02. The email is', o: ['flagged, posterior 0.8929', 'not flagged, posterior 0.8929', 'flagged, posterior 0.925', 'not flagged, posterior 0.1'], a: 1, w: '0.1/(0.1 + 0.012) = 0.8929, just below the 0.9 threshold, so it is not flagged.'}
  ],
  exam: [
    {q: "(FAT F1 Nov 2026 Q1a asks the bolt part.) State and prove Bayes' theorem. In a bolt factory, machines A, B and C manufacture 25%, 35% and 40% of the output, of which 5%, 4% and 2% respectively are defective. A bolt drawn at random is found defective. What are the probabilities that it was manufactured by A, B and C?", m: 10, ans: String.raw`
<p><b>Statement and proof:</b> see section 1 of this lesson. With partition $B_1,\dots,B_n$ and event $A$: $P(B_k\mid A)=\dfrac{P(B_k)P(A\mid B_k)}{\sum_i P(B_i)P(A\mid B_i)}$. Proof uses $P(B_k\cap A)=P(B_k)P(A\mid B_k)$ and total probability for $P(A)$.</p>
<div class="tw"><table><tr><th>Machine</th><th>Prior</th><th>P(D | machine)</th><th>Product</th><th>Posterior</th></tr>
<tr><td>A</td><td>0.25</td><td>0.05</td><td>0.0125</td><td>0.3623</td></tr>
<tr><td>B</td><td>0.35</td><td>0.04</td><td>0.0140</td><td>0.4058</td></tr>
<tr><td>C</td><td>0.40</td><td>0.02</td><td>0.0080</td><td>0.2319</td></tr>
<tr><td>Total</td><td>1</td><td></td><td>0.0345</td><td>1.0000</td></tr></table></div>
<p>$P(D)=0.0345$; $P(A\mid D)=\frac{0.0125}{0.0345}=\frac{25}{69}$, $P(B\mid D)=\frac{28}{69}$, $P(C\mid D)=\frac{16}{69}$.</p>`},
    {q: 'A naive Bayes spam filter assumes words occur independently given the class. 30% of mail is spam. The word "offer" appears in 40% of spam and 5% of ham; the word "urgent" appears in 30% of spam and 10% of ham. An email contains both words. Find the probability that it is spam.', m: 8, ans: String.raw`
<p>Conditional independence: $P(\text{both}\mid S)=0.4\times0.3=0.12$; $P(\text{both}\mid H)=0.05\times0.1=0.005$.</p>
<p>Spam path: $0.3\times0.12=0.036$. Ham path: $0.7\times0.005=0.0035$.</p>
<p>$P(\text{both})=0.036+0.0035=0.0395$.</p>
<p>$P(S\mid\text{both})=\dfrac{0.036}{0.0395}\approx0.9114$.</p>
<p>Two moderately "spammy" words together push the posterior above 0.9.</p>`},
    {q: 'A disease has prevalence 2%. A test has sensitivity 90% and a false-positive rate of 8%. (a) A person tests positive; find the probability of disease. (b) The person takes a second, independent test of the same kind and it is also positive. Find the updated probability.', m: 10, ans: String.raw`
<p><b>(a)</b> $P(+)=0.02(0.9)+0.98(0.08)=0.018+0.0784=0.0964$. $P(D\mid +)=\dfrac{0.018}{0.0964}\approx0.1867$.</p>
<p><b>(b)</b> Use the posterior from (a) as the new prior (or treat two positives at once). Two positives: $P(++\mid D)=0.9^2=0.81$, $P(++\mid H)=0.08^2=0.0064$.</p>
<p>$P(D\mid ++)=\dfrac{0.02(0.81)}{0.02(0.81)+0.98(0.0064)}=\dfrac{0.0162}{0.0162+0.006272}=\dfrac{0.0162}{0.022472}\approx0.7209$.</p>
<p>A repeated positive raises the probability from about 19% to about 72%.</p>`},
    {q: 'Box I contains 3 white and 2 black balls, Box II contains 4 white and 6 black balls. A box is chosen at random and a ball drawn from it is white. Find the probability that it came from Box I.', m: 5, ans: String.raw`
<p>$P(I)=P(II)=\tfrac12$; $P(W\mid I)=\tfrac35$, $P(W\mid II)=\tfrac{4}{10}$.</p>
<p>$P(W)=\tfrac12\cdot\tfrac35+\tfrac12\cdot\tfrac25=0.3+0.2=0.5$.</p>
<p>$P(I\mid W)=0.3/0.5=0.6$.</p>`},
    {q: 'Asked in CAT-1 G1 2026-27, Q1. A producer of electronic components ships to suppliers in lots of twenty. 60% of all lots contain no defective component, 30% contain one and 10% contain two defective components. A lot is picked, two components from it are randomly selected and tested, and neither is defective. Find the probability that the lot has (a) zero, (b) one, (c) two defective components.', m: 10, ans: String.raw`
<p>Let $L_0,L_1,L_2$ = lot has 0, 1, 2 defectives; $N$ = both tested components are good. Priors $0.6, 0.3, 0.1$.</p>
<p>Likelihoods (choose 2 of 20 without replacement):</p>
<ul><li>$P(N\mid L_0)=1$.</li>
<li>$P(N\mid L_1)=\dfrac{\binom{19}{2}}{\binom{20}{2}}=\dfrac{171}{190}=0.9$.</li>
<li>$P(N\mid L_2)=\dfrac{\binom{18}{2}}{\binom{20}{2}}=\dfrac{153}{190}=0.8053$.</li></ul>
<p>Total probability: $P(N)=0.6(1)+0.3(0.9)+0.1(0.8053)=0.6+0.27+0.08053=0.95053$.</p>
<p>(a) $P(L_0\mid N)=0.6/0.95053=0.6312$. (b) $P(L_1\mid N)=0.27/0.95053=0.2841$. (c) $P(L_2\mid N)=0.08053/0.95053=0.0847$. Check: the three add to 1.</p>`},
    {q: 'Asked in FAT F1 Nov 2026, Q1(b). 30% of the women in a class received an A on the test and 25% of the men received an A. The class is 60% women. Given that a person chosen at random received an A, find the probability that this person is a woman.', m: 10, ans: String.raw`
<p>$P(W)=0.6$, $P(M)=0.4$, $P(A\mid W)=0.30$, $P(A\mid M)=0.25$.</p>
<p>Total probability: $P(A)=0.6(0.30)+0.4(0.25)=0.18+0.10=0.28$.</p>
<p>Bayes: $P(W\mid A)=\dfrac{0.18}{0.28}=\dfrac{9}{14}\approx0.6429$.</p>
<p>(For a full 10 marks also state Bayes' theorem, define the events, and draw the two-branch tree.)</p>`},
    {q: 'In an MCQ examination with four options per question, a candidate knows the answer with probability 3/4 and otherwise guesses at random. (a) Find the probability that the candidate answers a question correctly. (b) Given a correct answer, find the probability that the candidate guessed.', m: 6, ans: String.raw`
<p>Let $K$ = knows, $G$ = guesses, $C$ = correct. $P(K)=\frac34$, $P(G)=\frac14$, $P(C\mid K)=1$, $P(C\mid G)=\frac14$.</p>
<p><b>(a)</b> $P(C)=\frac34(1)+\frac14\cdot\frac14=\frac{13}{16}=0.8125$.</p>
<p><b>(b)</b> $P(G\mid C)=\dfrac{1/16}{13/16}=\dfrac1{13}\approx0.0769$ (so $P(K\mid C)=12/13$).</p>`},
    {q: 'A bag contains three coins: a two-headed coin, a fair coin and a biased coin with P(H) = 0.75. A coin is selected at random and tossed twice, giving two heads. Find the probability that it is (a) the two-headed coin, (b) the fair coin.', m: 8, ans: String.raw`
<p>Priors $\frac13$ each. Likelihood of HH: two-headed $1$; fair $0.25$; biased $0.75^2=0.5625$.</p>
<p>$P(HH)=\frac13(1+0.25+0.5625)=\frac13(1.8125)=0.60417$.</p>
<p><b>(a)</b> $P(\text{two-headed}\mid HH)=\dfrac{1}{1.8125}=\dfrac{16}{29}\approx0.5517$.</p>
<p><b>(b)</b> $P(\text{fair}\mid HH)=\dfrac{0.25}{1.8125}=\dfrac{4}{29}\approx0.1379$. (Biased: $9/29\approx0.3103$; the three add to 1.)</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    var N = 4;
    function f4(v) { return (Math.round(v * 10000) / 10000).toFixed(4); }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function rows() {
      var n = parseInt(q('bn').value, 10) || 2;
      for (var i = 0; i < N; i++) q('br' + i).style.display = i < n ? '' : 'none';
    }
    function load(n, names, pr, lk, ev) {
      q('bn').value = String(n);
      for (var i = 0; i < N; i++) {
        q('bh' + i).value = names[i] || ('H' + (i + 1));
        q('bp' + i).value = pr[i] !== undefined ? pr[i] : '0';
        q('bl' + i).value = lk[i] !== undefined ? lk[i] : '0';
      }
      q('be').value = ev;
      rows(); calc();
    }
    function calc() {
      var out = q('bout');
      var n = parseInt(q('bn').value, 10) || 2;
      var H = [], pr = [], lk = [], s = 0, i;
      for (i = 0; i < n; i++) {
        var p = parseFloat(q('bp' + i).value), l = parseFloat(q('bl' + i).value);
        if (!(p >= 0 && p <= 1) || !(l >= 0 && l <= 1)) { out.innerHTML = 'Every prior and likelihood must be a number from 0 to 1 (check cause ' + (i + 1) + ').'; return; }
        H.push(String(q('bh' + i).value || ('H' + (i + 1))));
        pr.push(p); lk.push(l); s += p;
      }
      if (Math.abs(s - 1) > 1e-6) { out.innerHTML = 'The priors add up to ' + f4(s) + '. They must add up to 1 because the causes are mutually exclusive and exhaustive.'; return; }
      var jt = [], tot = 0;
      for (i = 0; i < n; i++) { jt.push(pr[i] * lk[i]); tot += jt[i]; }
      if (tot <= 0) { out.innerHTML = 'P(E) = 0, so the evidence is impossible and the posterior is undefined.'; return; }
      var ev = esc(q('be').value || 'E');
      var h = '<div class="tw"><table><tr><th class="l">Cause H</th><th>Prior P(H)</th><th>P(E|H)</th><th>P(H)P(E|H)</th><th>Posterior P(H|E)</th></tr>';
      var best = 0;
      for (i = 0; i < n; i++) {
        if (jt[i] > jt[best]) best = i;
        h += '<tr' + (i === best ? ' class="hl"' : '') + '><td class="l">' + esc(H[i]) + '</td><td>' + f4(pr[i]) + '</td><td>' + f4(lk[i]) + '</td><td>' + f4(jt[i]) + '</td><td><b>' + f4(jt[i] / tot) + '</b></td></tr>';
      }
      h += '<tr><td class="l">Total</td><td>' + f4(s) + '</td><td></td><td>' + f4(tot) + '</td><td>1.0000</td></tr></table></div>';
      h += '<p>Evidence E = ' + ev + '. P(E) = ' + f4(tot) + ' by total probability. Most likely cause given E: <b>' + esc(H[best]) + '</b>.</p>';
      var rowH = 26, Ht = n * 2 * rowH + 20, W = 470;
      var svg = '<svg viewBox="0 0 ' + W + ' ' + Ht + '" class="fig" role="img" aria-label="Probability tree">';
      var ry = Ht / 2;
      for (i = 0; i < n; i++) {
        var yi = 10 + 2 * i * rowH + rowH, y1 = yi - rowH / 2, y2 = yi + rowH / 2;
        svg += '<line x1="15" y1="' + ry + '" x2="140" y2="' + yi + '" class="' + (i === best ? 's-acc' : 's-gray') + '" stroke-width="' + (i === best ? 2.5 : 1.5) + '"/>';
        svg += '<text x="' + 62 + '" y="' + ((ry + yi) / 2 - 3) + '" fill="currentColor" font-size="10">' + f4(pr[i]) + '</text>';
        svg += '<text x="143" y="' + (yi + 4) + '" class="' + (i === best ? 't-acc' : 't-blue') + '" font-size="11" font-weight="600">' + esc(H[i].slice(0, 10)) + '</text>';
        svg += '<line x1="215" y1="' + yi + '" x2="300" y2="' + y1 + '" class="s-green" stroke-width="1.5"/>';
        svg += '<line x1="215" y1="' + yi + '" x2="300" y2="' + y2 + '" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/>';
        svg += '<text x="228" y="' + (y1 + 2) + '" fill="currentColor" font-size="10">' + f4(lk[i]) + '</text>';
        svg += '<text x="228" y="' + (y2 + 9) + '" fill="currentColor" font-size="10">' + f4(1 - lk[i]) + '</text>';
        svg += '<text x="305" y="' + (y1 + 4) + '" class="t-green" font-size="10">E: ' + f4(jt[i]) + '</text>';
        svg += '<text x="305" y="' + (y2 + 4) + '" class="t-mute" font-size="10">not E: ' + f4(pr[i] * (1 - lk[i])) + '</text>';
      }
      svg += '</svg>';
      out.innerHTML = h + svg;
    }
    q('bn').addEventListener('change', function () { rows(); calc(); });
    q('bgo').addEventListener('click', calc);
    q('bx1').addEventListener('click', function () { load(2, ['Disease', 'Healthy'], ['0.01', '0.99'], ['0.95', '0.05'], 'positive test'); });
    q('bx2').addEventListener('click', function () { load(3, ['Machine A', 'Machine B', 'Machine C'], ['0.25', '0.35', '0.40'], ['0.05', '0.04', '0.02'], 'defective chip'); });
    q('bx3').addEventListener('click', function () { load(2, ['Spam', 'Ham'], ['0.4', '0.6'], ['0.25', '0.02'], 'contains winner'); });
    rows(); calc();
  }
});


COURSE.lessons.push({
  id: 'm1-4',
  mod: 1,
  title: 'Discrete random variables: pmf, CDF, mean and variance',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">A random variable attaches a number to each outcome, such as "number of lost packets". For a discrete random variable you list its values with probabilities (the pmf) and then compute the CDF, mean and variance. "Find k, then the mean and variance" is a standard 10-mark CAT question.</p>

<h2>1. Random variable</h2>
<div class="box def"><p class="t">Definition</p><p>A <b>random variable</b> (RV) $X$ is a function $X:S\to\mathbb{R}$ that assigns a real number to every outcome. Example: send 3 packets; $X$ = number lost. The outcome DLD gives $X=1$.</p></div>
<svg class="fig" viewBox="0 0 470 214" role="img" aria-label="Mapping from outcomes HH, HT, TH, TT to the numbers 2, 1, 1, 0"><text x="10.0" y="16.0" font-size="12" class="t-acc">A random variable is a function X : S → ℝ (X = number of heads)</text><ellipse cx="80" cy="95" rx="60" ry="68" class="s-blue f-blue" stroke-width="2"/><text x="80.0" y="40.0" font-size="13" text-anchor="middle" class="t-blue" font-weight="600">S</text><line x1="270.0" y1="150.0" x2="450.0" y2="150.0" stroke="currentColor" stroke-width="2"/><line x1="300.0" y1="145.0" x2="300.0" y2="155.0" stroke="currentColor" stroke-width="2"/><text x="300.0" y="170.0" font-size="13" text-anchor="middle" fill="currentColor" font-weight="600">0</text><line x1="360.0" y1="145.0" x2="360.0" y2="155.0" stroke="currentColor" stroke-width="2"/><text x="360.0" y="170.0" font-size="13" text-anchor="middle" fill="currentColor" font-weight="600">1</text><line x1="420.0" y1="145.0" x2="420.0" y2="155.0" stroke="currentColor" stroke-width="2"/><text x="420.0" y="170.0" font-size="13" text-anchor="middle" fill="currentColor" font-weight="600">2</text><text x="80.0" y="66.0" font-size="12" text-anchor="middle" fill="currentColor" font-weight="600">HH</text><line x1="100.0" y1="62.0" x2="416.0" y2="146.0" class="s-purple" stroke-width="1.5"/><circle cx="420" cy="150" r="5" class="d-purple"/><text x="80.0" y="90.0" font-size="12" text-anchor="middle" fill="currentColor" font-weight="600">HT</text><line x1="100.0" y1="86.0" x2="356.0" y2="146.0" class="s-green" stroke-width="1.5"/><circle cx="360" cy="150" r="5" class="d-green"/><text x="80.0" y="114.0" font-size="12" text-anchor="middle" fill="currentColor" font-weight="600">TH</text><line x1="100.0" y1="110.0" x2="356.0" y2="146.0" class="s-green" stroke-width="1.5"/><circle cx="360" cy="150" r="5" class="d-green"/><text x="80.0" y="138.0" font-size="12" text-anchor="middle" fill="currentColor" font-weight="600">TT</text><line x1="100.0" y1="134.0" x2="296.0" y2="146.0" class="s-amber" stroke-width="1.5"/><circle cx="300" cy="150" r="5" class="d-amber"/><text x="300.0" y="190.0" font-size="11" text-anchor="middle" class="t-mute">P(X=0) = 1/4   P(X=1) = 2/4   P(X=2) = 1/4</text><text x="300.0" y="206.0" font-size="10" text-anchor="middle" class="t-mute">two outcomes (HT, TH) map to the same value 1</text></svg>
<ul><li><b>Discrete RV</b>: takes a finite or countably infinite set of values (0, 1, 2, ...). Counts are discrete.</li>
<li><b>Continuous RV</b>: takes any value in an interval. Times and lengths are continuous (next lesson).</li></ul>

<h2>2. Probability mass function (pmf)</h2>
<div class="box def"><p class="t">pmf conditions</p>
<p>$p(x_i)=P(X=x_i)$ is a pmf if</p>
<ol><li>$p(x_i)\ge0$ for all $i$, and</li><li>$\sum_i p(x_i)=1$.</li></ol></div>

<h2>3. Cumulative distribution function (CDF)</h2>
<div class="box formula"><p class="t">CDF</p>
$$F(x)=P(X\le x)=\sum_{x_i\le x}p(x_i)$$
<p>Properties: $0\le F(x)\le1$; $F$ is non-decreasing; $F(-\infty)=0$, $F(\infty)=1$; for a discrete RV $F$ is a step function that jumps by $p(x_i)$ at each $x_i$. Also $P(a\lt X\le b)=F(b)-F(a)$ and $p(x_i)=F(x_i)-F(x_{i-1})$.</p></div>

<h2>4. Mean and variance</h2>
<div class="box formula"><p class="t">Formulas</p>
$$E(X)=\mu=\sum_i x_i\,p(x_i),\qquad E(X^2)=\sum_i x_i^2\,p(x_i)$$
$$\operatorname{Var}(X)=\sigma^2=E\big[(X-\mu)^2\big]=E(X^2)-[E(X)]^2,\qquad \sigma=\sqrt{\operatorname{Var}(X)}$$</div>
<p>The mean is the long-run average value; the variance measures spread about the mean. A convenient exam layout is a table with columns $x$, $p(x)$, $x\,p(x)$, $x^2p(x)$.</p>

<div class="cards"><div class="card2 blue"><b>pmf $p(x)$</b>Height of each bar. Must be $\ge0$ and add to 1.</div><div class="card2 green"><b>CDF $F(x)$</b>Running total of the bars from the left. A staircase from 0 to 1.</div><div class="card2 purple"><b>Mean $E(X)$</b>Balance point of the bars: $\sum x\,p(x)$.</div><div class="card2 amber"><b>Variance</b>Average squared distance from the mean: $E(X^2)-\mu^2$.</div></div>

<h2>5. Worked examples</h2>
<div class="reveal"><button type="button" class="btn">Try it first: the standard order for a "find k" question</button><div hidden><ol><li>Add all probabilities and set the sum to 1. Solve for $k$; reject any root that makes a probability negative or above 1.</li><li>Write the numerical pmf table.</li><li>Answer the probability parts by adding the right columns (watch $\lt$ versus $\le$).</li><li>CDF row = running totals.</li><li>Mean and variance with the columns $xp$ and $x^2p$.</li></ol></div></div>
<div class="wex"><p class="lab">Worked example 1 (from your class slides: find k)</p>
<p class="q">A random variable $X$ has the distribution below. Find (i) $k$, (ii) $P(X\lt6)$, $P(X\ge6)$, $P(0\lt X\lt5)$, (iii) the smallest $a$ with $P(X\le a)\gt\tfrac12$, (iv) $E(X)$ and $\operatorname{Var}(X)$.</p>
<div class="tw"><table><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr><th>P(X=x)</th><td>0</td><td>k</td><td>2k</td><td>2k</td><td>3k</td><td>k²</td><td>2k²</td><td>7k²+k</td></tr></table></div>
<p class="sol">Solution</p>
<ol><li>Sum $=1$: $10k^2+9k-1=0\Rightarrow(10k-1)(k+1)=0$. Since $k\ge0$, $k=0.1$.</li>
<li>Probabilities: 0, 0.1, 0.2, 0.2, 0.3, 0.01, 0.02, 0.17.</li>
<li>$P(X\lt6)=0+0.1+0.2+0.2+0.3+0.01=0.81$; $P(X\ge6)=1-0.81=0.19$; $P(0\lt X\lt5)=0.1+0.2+0.2+0.3=0.8$.</li>
<li>CDF: $F(0)=0$, $F(1)=0.1$, $F(2)=0.3$, $F(3)=0.5$, $F(4)=0.8$. $F(3)=0.5$ is not greater than 0.5, so $a=4$.</li>
<li>$E(X)=0.1+0.4+0.6+1.2+0.05+0.12+1.19=3.66$.</li>
<li>$E(X^2)=0.1+0.8+1.8+4.8+0.25+0.72+8.33=16.8$; $\operatorname{Var}(X)=16.8-3.66^2=16.8-13.3956=3.4044$.</li></ol>
<p class="ans">Answer: $k=0.1$; 0.81, 0.19, 0.8; $a=4$; $E(X)=3.66$, $\operatorname{Var}(X)=3.4044$.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="pmf of the slide example (k = 0.1)"><line x1="44.0" y1="174.0" x2="444.0" y2="174.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="174.0" stroke="currentColor" stroke-width="1.5"/><rect x="54.0" y="174.0" width="30.0" height="0.0" rx="0" class="s-gray f-gray" stroke-width="1.5"/><text x="69.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><text x="69.0" y="170.0" font-size="10" text-anchor="middle" class="t-mute">0</text><rect x="104.0" y="131.1" width="30.0" height="42.9" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="119.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">1</text><text x="119.0" y="127.1" font-size="10" text-anchor="middle" class="t-mute">0.1</text><rect x="154.0" y="88.2" width="30.0" height="85.8" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="169.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><text x="169.0" y="84.2" font-size="10" text-anchor="middle" class="t-mute">0.2</text><rect x="204.0" y="88.2" width="30.0" height="85.8" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="219.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">3</text><text x="219.0" y="84.2" font-size="10" text-anchor="middle" class="t-mute">0.2</text><rect x="254.0" y="45.3" width="30.0" height="128.7" rx="0" class="s-purple f-purple" stroke-width="1.5"/><text x="269.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">4</text><text x="269.0" y="41.3" font-size="10" text-anchor="middle" class="t-mute">0.3</text><rect x="304.0" y="169.7" width="30.0" height="4.3" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="319.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">5</text><text x="319.0" y="165.7" font-size="10" text-anchor="middle" class="t-mute">0.01</text><rect x="354.0" y="165.4" width="30.0" height="8.6" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="369.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">6</text><text x="369.0" y="161.4" font-size="10" text-anchor="middle" class="t-mute">0.02</text><rect x="404.0" y="101.1" width="30.0" height="72.9" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="419.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">7</text><text x="419.0" y="97.1" font-size="10" text-anchor="middle" class="t-mute">0.17</text><text x="44.0" y="16.0" font-size="12" class="t-acc">pmf of the slide example (k = 0.1)</text><text x="44.0" y="204.0" font-size="11" class="t-mute">Bars are probabilities: they add to 1. Mode at x = 4.</text></svg>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="CDF F(x) = P(X ≤ x): a right-continuous staircase"><line x1="44.0" y1="174.0" x2="444.0" y2="174.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="174.0" stroke="currentColor" stroke-width="1.5"/><line x1="41.0" y1="26.0" x2="44.0" y2="26.0" stroke="currentColor" stroke-width="1.5"/><text x="38.0" y="30.0" font-size="10" text-anchor="end" class="t-mute">1</text><line x1="44.0" y1="174.0" x2="88.4" y2="174.0" class="s-blue" stroke-width="2.5"/><line x1="88.4" y1="174.0" x2="88.4" y2="174.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="88.4" y1="174.0" x2="132.9" y2="174.0" class="s-blue" stroke-width="2.5"/><circle cx="88.4" cy="174.0" r="3.5" class="d-blue"/><circle cx="88.4" cy="174.0" r="3.5" class="f-bg s-blue" stroke-width="1.5"/><text x="88.4" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><text x="93.4" y="169.0" font-size="10" class="t-mute">0</text><line x1="132.9" y1="174.0" x2="132.9" y2="159.2" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="132.9" y1="159.2" x2="177.3" y2="159.2" class="s-blue" stroke-width="2.5"/><circle cx="132.9" cy="159.2" r="3.5" class="d-blue"/><circle cx="132.9" cy="174.0" r="3.5" class="f-bg s-blue" stroke-width="1.5"/><text x="132.9" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">1</text><text x="137.9" y="154.2" font-size="10" class="t-mute">0.1</text><line x1="177.3" y1="159.2" x2="177.3" y2="129.6" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="177.3" y1="129.6" x2="221.8" y2="129.6" class="s-blue" stroke-width="2.5"/><circle cx="177.3" cy="129.6" r="3.5" class="d-blue"/><circle cx="177.3" cy="159.2" r="3.5" class="f-bg s-blue" stroke-width="1.5"/><text x="177.3" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><text x="182.3" y="124.6" font-size="10" class="t-mute">0.3</text><line x1="221.8" y1="129.6" x2="221.8" y2="100.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="221.8" y1="100.0" x2="266.2" y2="100.0" class="s-blue" stroke-width="2.5"/><circle cx="221.8" cy="100.0" r="3.5" class="d-blue"/><circle cx="221.8" cy="129.6" r="3.5" class="f-bg s-blue" stroke-width="1.5"/><text x="221.8" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">3</text><text x="226.8" y="95.0" font-size="10" class="t-mute">0.5</text><line x1="266.2" y1="100.0" x2="266.2" y2="55.6" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="266.2" y1="55.6" x2="310.7" y2="55.6" class="s-blue" stroke-width="2.5"/><circle cx="266.2" cy="55.6" r="3.5" class="d-blue"/><circle cx="266.2" cy="100.0" r="3.5" class="f-bg s-blue" stroke-width="1.5"/><text x="266.2" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">4</text><text x="271.2" y="50.6" font-size="10" class="t-mute">0.8</text><line x1="310.7" y1="55.6" x2="310.7" y2="54.1" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="310.7" y1="54.1" x2="355.1" y2="54.1" class="s-blue" stroke-width="2.5"/><circle cx="310.7" cy="54.1" r="3.5" class="d-blue"/><circle cx="310.7" cy="55.6" r="3.5" class="f-bg s-blue" stroke-width="1.5"/><text x="310.7" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">5</text><text x="315.7" y="49.1" font-size="10" class="t-mute">0.81</text><line x1="355.1" y1="54.1" x2="355.1" y2="51.2" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="355.1" y1="51.2" x2="399.6" y2="51.2" class="s-blue" stroke-width="2.5"/><circle cx="355.1" cy="51.2" r="3.5" class="d-blue"/><circle cx="355.1" cy="54.1" r="3.5" class="f-bg s-blue" stroke-width="1.5"/><text x="355.1" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">6</text><text x="360.1" y="46.2" font-size="10" class="t-mute">0.83</text><line x1="399.6" y1="51.2" x2="399.6" y2="26.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="399.6" y1="26.0" x2="444.0" y2="26.0" class="s-blue" stroke-width="2.5"/><circle cx="399.6" cy="26.0" r="3.5" class="d-blue"/><circle cx="399.6" cy="51.2" r="3.5" class="f-bg s-blue" stroke-width="1.5"/><text x="399.6" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">7</text><text x="404.6" y="21.0" font-size="10" class="t-mute">1</text><text x="44.0" y="16.0" font-size="12" class="t-acc">CDF F(x) = P(X ≤ x): a right-continuous staircase</text><text x="44.0" y="204.0" font-size="11" class="t-mute">Filled dot: value at the jump. F(3) = 0.5 is not &gt; 1/2, so x = 4.</text></svg>
<div class="box danger"><p class="t">Slide check</p><p>Your slide also asks for $P(1.5\lt X\lt4.5\mid X\gt2)=\dfrac{P(X=3)+P(X=4)}{P(X\gt2)}=\dfrac{0.5}{0.7}=\dfrac57$ and $P(1\lt X\lt5)=0.7$ (correct). It then says "the value of $k=4$ when $P[X\lt k]\gt\frac12$". With a strict $\lt$ that is not right: $P(X\lt4)=F(3)=0.5$, which is not greater than 0.5, so the smallest such value is 5. The answer 4 is correct for $P(X\le k)\gt\frac12$. Read the inequality sign carefully.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides; asked in CAT-1 G1 2026-27, Q2)</p>
<p class="q">$X$ takes the values $0,1,\dots,8$ with $P(X=x)=a,3a,5a,7a,9a,11a,13a,15a,17a$. Find (a) $a$; (b) $P(X\lt3)$, $P(0\lt X\lt3)$, $P(X\ge3)$; (c) the CDF; (d) $P(0.5\lt X\lt5.75\mid X\gt2.5)$; (e) the least $\lambda$ with $P(X\le\lambda)\gt\frac12$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $a(1+3+\dots+17)=81a=1$, so $a=\frac1{81}$.</li>
<li>(b) $P(X\lt3)=a+3a+5a=\frac{9}{81}=\frac19$; $P(0\lt X\lt3)=3a+5a=\frac{8}{81}$; $P(X\ge3)=1-\frac{9}{81}=\frac{72}{81}=\frac89$.</li>
<li>(c) The partial sums of odd numbers are squares: $F(x)=\dfrac{(x+1)^2}{81}$ at $x=0,1,\dots,8$, that is $\frac1{81},\frac4{81},\frac9{81},\frac{16}{81},\frac{25}{81},\frac{36}{81},\frac{49}{81},\frac{64}{81},1$ (constant between the integers).</li>
<li>(d) $X\gt2.5$ means $X\in\{3,\dots,8\}$; together with $0.5\lt X\lt5.75$ it means $X\in\{3,4,5\}$. So the answer is $\dfrac{(7+9+11)a}{72a}=\dfrac{27}{72}=\dfrac38$.</li>
<li>(e) $F(5)=\frac{36}{81}=0.444$, $F(6)=\frac{49}{81}=0.605$. The least value is $\lambda=6$.</li></ol>
<p class="ans">Answer: $a=1/81$; 1/9, 8/81, 8/9; $F(x)=(x+1)^2/81$; 3/8; $\lambda=6$.</p></div>
<div class="box exam"><p class="t">Asked in CAT-1 G1 2026-27, Q2 (10 marks)</p><p>The same table as your slide, but part (b) became the conditional probability $P(0.5\lt X\lt5.75\mid X\gt2.5)$ and part (d) the least $\lambda$ with $P(X\le\lambda)\gt\frac12$. For a conditional probability on one variable, intersect the two sets of values first, then divide.</p></div>

<div class="wex"><p class="lab">Worked example 5 (asked in CAT-1 F1 2026-27, Q2: unusual values)</p>
<p class="q">$X$ takes the values $1,\,2,\,-3,\,4.3,\,-5,\,\pi,\,\frac{21}{4}$ with probabilities $m,\,2m,\,2m,\,3m,\,m^2,\,2m^2,\,7m^2+m$, and 0 elsewhere. Find (i) $m$, (ii) $P(X\le3.14)$, (iii) the CDF, (iv) $P(X\text{ is even})$.</p>
<p class="sol">Solution</p>
<ol><li>(i) Sum: $9m+10m^2=1\Rightarrow(10m-1)(m+1)=0\Rightarrow m=\frac1{10}$ (reject $-1$).</li>
<li>Probabilities: $P(1)=0.1$, $P(2)=0.2$, $P(-3)=0.2$, $P(4.3)=0.3$, $P(-5)=0.01$, $P(\pi)=0.02$, $P(5.25)=0.17$.</li>
<li>(ii) Values $\le3.14$: $-5,-3,1,2$ (note $\pi=3.14159\ldots\gt3.14$). $P=0.01+0.2+0.1+0.2=0.51$.</li>
<li>(iii) Sort the values first: $-5,-3,1,2,\pi,4.3,5.25$. $F(x)=0$ for $x\lt-5$; $0.01$ on $[-5,-3)$; $0.21$ on $[-3,1)$; $0.31$ on $[1,2)$; $0.51$ on $[2,\pi)$; $0.53$ on $[\pi,4.3)$; $0.83$ on $[4.3,5.25)$; $1$ for $x\ge5.25$.</li>
<li>(iv) The only even value with positive probability is 2: $P=2m=0.2$.</li></ol>
<p class="ans">Answer: $m=0.1$; 0.51; step CDF above; 0.2.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="CAT-1 F1 Q2: sort the values first, then accumulate"><line x1="44.0" y1="174.0" x2="444.0" y2="174.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="174.0" stroke="currentColor" stroke-width="1.5"/><line x1="41.0" y1="26.0" x2="44.0" y2="26.0" stroke="currentColor" stroke-width="1.5"/><text x="38.0" y="30.0" font-size="10" text-anchor="end" class="t-mute">1</text><line x1="44.0" y1="174.0" x2="90.2" y2="174.0" class="s-purple" stroke-width="2.5"/><line x1="90.2" y1="174.0" x2="90.2" y2="172.5" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="90.2" y1="172.5" x2="151.7" y2="172.5" class="s-purple" stroke-width="2.5"/><circle cx="90.2" cy="172.5" r="3.5" class="d-purple"/><circle cx="90.2" cy="174.0" r="3.5" class="f-bg s-purple" stroke-width="1.5"/><text x="90.2" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">-5</text><text x="95.2" y="167.5" font-size="10" class="t-mute">.01</text><line x1="151.7" y1="172.5" x2="151.7" y2="142.9" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="151.7" y1="142.9" x2="274.8" y2="142.9" class="s-purple" stroke-width="2.5"/><circle cx="151.7" cy="142.9" r="3.5" class="d-purple"/><circle cx="151.7" cy="172.5" r="3.5" class="f-bg s-purple" stroke-width="1.5"/><text x="151.7" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">-3</text><text x="156.7" y="137.9" font-size="10" class="t-mute">.21</text><line x1="274.8" y1="142.9" x2="274.8" y2="128.1" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="274.8" y1="128.1" x2="305.5" y2="128.1" class="s-purple" stroke-width="2.5"/><circle cx="274.8" cy="128.1" r="3.5" class="d-purple"/><circle cx="274.8" cy="142.9" r="3.5" class="f-bg s-purple" stroke-width="1.5"/><text x="274.8" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">1</text><text x="279.8" y="123.1" font-size="10" class="t-mute">.31</text><line x1="305.5" y1="128.1" x2="305.5" y2="98.5" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="305.5" y1="98.5" x2="340.7" y2="98.5" class="s-purple" stroke-width="2.5"/><circle cx="305.5" cy="98.5" r="3.5" class="d-purple"/><circle cx="305.5" cy="128.1" r="3.5" class="f-bg s-purple" stroke-width="1.5"/><text x="305.5" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><text x="310.5" y="93.5" font-size="10" class="t-mute">.51</text><line x1="340.7" y1="98.5" x2="340.7" y2="95.6" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="340.7" y1="95.6" x2="376.3" y2="95.6" class="s-purple" stroke-width="2.5"/><circle cx="340.7" cy="95.6" r="3.5" class="d-purple"/><circle cx="340.7" cy="98.5" r="3.5" class="f-bg s-purple" stroke-width="1.5"/><text x="340.7" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">π</text><text x="345.7" y="90.6" font-size="10" class="t-mute">.53</text><line x1="376.3" y1="95.6" x2="376.3" y2="51.2" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="376.3" y1="51.2" x2="405.5" y2="51.2" class="s-purple" stroke-width="2.5"/><circle cx="376.3" cy="51.2" r="3.5" class="d-purple"/><circle cx="376.3" cy="95.6" r="3.5" class="f-bg s-purple" stroke-width="1.5"/><text x="376.3" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">4.3</text><text x="381.3" y="46.2" font-size="10" class="t-mute">.83</text><line x1="405.5" y1="51.2" x2="405.5" y2="26.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><line x1="405.5" y1="26.0" x2="444.0" y2="26.0" class="s-purple" stroke-width="2.5"/><circle cx="405.5" cy="26.0" r="3.5" class="d-purple"/><circle cx="405.5" cy="51.2" r="3.5" class="f-bg s-purple" stroke-width="1.5"/><text x="405.5" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">21/4</text><text x="410.5" y="21.0" font-size="10" class="t-mute">1</text><text x="44.0" y="16.0" font-size="12" class="t-acc">CAT-1 F1 Q2: sort the values first, then accumulate</text><text x="44.0" y="204.0" font-size="11" class="t-mute">P(X ≤ 3.14) = F(2) = 0.51 because π &gt; 3.14.</text></svg>
<p>Build the CAT-1 F1 CDF one jump at a time (tap through):</p>
<div class="steps">
<div class="st">Sort the values: $-5\lt-3\lt1\lt2\lt\pi\lt4.3\lt5.25$. Their probabilities in this order: $0.01,\ 0.2,\ 0.1,\ 0.2,\ 0.02,\ 0.3,\ 0.17$.</div>
<div class="st">Before the first value: $F(x)=0$ for $x\lt-5$.</div>
<div class="st">Running totals: $0.01$, then $0.01+0.2=0.21$, then $0.31$, then $0.51$.</div>
<div class="st">Continue: $0.51+0.02=0.53$ at $\pi$, $0.53+0.3=0.83$ at $4.3$, $0.83+0.17=1$ at $21/4$.</div>
<div class="st">Write each value on its interval, closed on the left: $0.51$ for $2\le x\lt\pi$, and so on. The final value must be 1.</div>
</div>
<div class="box exam"><p class="t">Asked in CAT-1 F1 2026-27, Q2 (10 marks)</p><p>Answer-key marks: 2 for $m$, 3 for $P(X\le3.14)$, 3 for the CDF, 2 for $P(X\text{ even})$. The trap is the order of the values: the CDF must be built on the sorted values, not in the order the table prints them.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides and problem set: ratios of probabilities)</p>
<p class="q">$X$ takes the values 1, 2, 3, 4 with $2P(X=1)=3P(X=2)=P(X=3)=5P(X=4)$. Find the probability distribution and the CDF.</p>
<p class="sol">Solution</p>
<ol><li>Call the common value $k$: $P(1)=\frac k2$, $P(2)=\frac k3$, $P(3)=k$, $P(4)=\frac k5$.</li>
<li>Sum: $k\left(\frac12+\frac13+1+\frac15\right)=k\cdot\frac{15+10+30+6}{30}=\frac{61k}{30}=1\Rightarrow k=\frac{30}{61}$.</li>
<li>pmf: $\frac{15}{61},\frac{10}{61},\frac{30}{61},\frac{6}{61}$.</li>
<li>CDF: $F=0$ for $x\lt1$; $\frac{15}{61}$ on $[1,2)$; $\frac{25}{61}$ on $[2,3)$; $\frac{55}{61}$ on $[3,4)$; 1 for $x\ge4$.</li></ol>
<p class="ans">Answer: 15/61, 10/61, 30/61, 6/61.</p></div>
<div class="box danger"><p class="t">Problem-set check</p><p>Problem 6.5.4 of your problem set prints $P(x_1)=\frac{15}{16}$ at one step; it should be $\frac{15}{61}$ (the later lines use 15/61).</p></div>

<div class="wex"><p class="lab">Worked example 7 (from your class slides: an infinite distribution)</p>
<p class="q">$P(X=j)=\left(\frac12\right)^j$, $j=1,2,3,\dots$. Verify that the total probability is 1 and find the mean, the variance, $P(X\text{ even})$, $P(X\text{ divisible by }3)$ and $P(X\ge5)$.</p>
<p class="sol">Solution</p>
<ol><li>Geometric series: $\sum_{j\ge1}(\frac12)^j=\frac{1/2}{1-1/2}=1$.</li>
<li>Mean: $\sum j(\frac12)^j=\frac12(1-\frac12)^{-2}=\frac12\cdot4=2$, using $1+2x+3x^2+\dots=(1-x)^{-2}$.</li>
<li>$E(X^2)=\frac12(1+\frac12)(1-\frac12)^{-3}=\frac12\cdot\frac32\cdot8=6$, using $1+4x+9x^2+\dots=(1+x)(1-x)^{-3}$. $\operatorname{Var}(X)=6-4=2$.</li>
<li>Even: $\frac14+\frac1{16}+\dots=\frac{1/4}{1-1/4}=\frac13$. Divisible by 3: $\frac18+\frac1{64}+\dots=\frac{1/8}{1-1/8}=\frac17$.</li>
<li>$P(X\ge5)=\frac1{32}+\frac1{64}+\dots=\frac{1/32}{1/2}=\frac1{16}$.</li></ol>
<p class="ans">Answer: mean 2, variance 2, 1/3, 1/7, 1/16.</p></div>

<div class="wex"><p class="lab">Worked example 8 (from your problem set, 6.5.5: sampling defectives)</p>
<p class="q">A lot of 10 items contains 3 defectives. 4 items are drawn at random (without replacement). $X$ = number of defectives in the sample. Find the distribution of $X$.</p>
<p class="sol">Solution</p>
<ol><li>Total samples: $\binom{10}{4}=210$. $X$ can be 0, 1, 2, 3.</li>
<li>$P(X=x)=\dfrac{\binom3x\binom{7}{4-x}}{210}$: $P(0)=\frac{35}{210}=\frac16$, $P(1)=\frac{3\cdot35}{210}=\frac12$, $P(2)=\frac{3\cdot21}{210}=\frac3{10}$, $P(3)=\frac{7}{210}=\frac1{30}$.</li>
<li>Check: $\frac16+\frac12+\frac3{10}+\frac1{30}=\frac{5+15+9+1}{30}=1$.</li></ol>
<p class="ans">Answer: 1/6, 1/2, 3/10, 1/30 (a hypergeometric distribution).</p></div>

<div class="wex"><p class="lab">Worked example 2 (packet-loss burst)</p>
<p class="q">The number of packets lost in a burst, $X$, has pmf $p(x)=k(x+1)$ for $x=0,1,2,3$. Find $k$, the mean and the variance.</p>
<p class="sol">Solution</p>
<ol><li>$k(1+2+3+4)=10k=1\Rightarrow k=0.1$. So $p=0.1,0.2,0.3,0.4$.</li>
<li>$E(X)=0(0.1)+1(0.2)+2(0.3)+3(0.4)=2.0$.</li>
<li>$E(X^2)=0.2+1.2+3.6=5.0$; $\operatorname{Var}(X)=5-4=1$.</li></ol>
<p class="ans">Answer: $k=0.1$, mean 2, variance 1.</p></div>

<div class="wex"><p class="lab">Worked example 3 (building the pmf from an experiment)</p>
<p class="q">A batch of 6 SSDs contains 2 faulty ones. Two are tested, chosen at random without replacement. $X$ = number of faulty SSDs tested. Find the pmf, mean and variance.</p>
<p class="sol">Solution</p>
<ol><li>$\binom{6}{2}=15$ equally likely pairs.</li>
<li>$P(X=0)=\binom42/15=6/15$; $P(X=1)=\binom41\binom21/15=8/15$; $P(X=2)=\binom22/15=1/15$.</li>
<li>$E(X)=8/15+2/15=10/15=2/3$.</li>
<li>$E(X^2)=8/15+4/15=12/15=0.8$; $\operatorname{Var}(X)=0.8-4/9=16/45\approx0.3556$.</li></ol>
<p class="ans">Answer: pmf 6/15, 8/15, 1/15; mean 2/3; variance 16/45.</p></div>

<h2>6. More examples from your problem set and slides</h2>
<div class="wex"><p class="lab">Worked example 9 (from your problem set, 6.5.2: negative values)</p>
<p class="q">$X$ takes the values $-2,-1,0,1,2,3$ with probabilities $0.1,\ k,\ 0.2,\ 2k,\ 0.3,\ k$. Find $k$, $P(-1\le X\le2)$, $E(X)$ and $\operatorname{Var}(X)$.</p>
<p class="sol">Solution</p>
<ol><li>$0.6+4k=1\Rightarrow k=0.1$. pmf: $0.1,\ 0.1,\ 0.2,\ 0.2,\ 0.3,\ 0.1$.</li>
<li>$P(-1\le X\le2)=P(-1)+P(0)+P(1)+P(2)=0.1+0.2+0.2+0.3=0.8$.</li>
<li>$E(X)=-0.2-0.1+0+0.2+0.6+0.3=0.8$.</li>
<li>$E(X^2)=0.4+0.1+0+0.2+1.2+0.9=2.8$; $\operatorname{Var}(X)=2.8-0.64=2.16$.</li></ol>
<p class="ans">Answer: $k=0.1$; 0.8; $E(X)=0.8$; $\operatorname{Var}(X)=2.16$.</p></div>
<div class="box danger"><p class="t">Problem-set check</p><p>The printed solution of 6.5.2 adds $0.1+0.2+0.1+0.3=0.7$, using $0.1$ for $P(X=1)$. But $P(X=1)=2k=0.2$, so the correct value is $0.8$.</p></div>

<div class="wex"><p class="lab">Worked example 10 (from your problem set, 6.8.2: a conditional probability)</p>
<p class="q">$P(X=x)=\frac{x}{15}$ for $x=1,2,3,4,5$. Find the CDF and $P\left(\frac12\lt X\lt\frac52\;\middle|\;X\gt1\right)$.</p>
<p class="sol">Solution</p>
<ol><li>CDF: $F=0$ for $x\lt1$; $\frac1{15}$ on $[1,2)$; $\frac3{15}$ on $[2,3)$; $\frac6{15}$ on $[3,4)$; $\frac{10}{15}$ on $[4,5)$; $1$ for $x\ge5$.</li>
<li>$\{\frac12\lt X\lt\frac52\}\cap\{X\gt1\}=\{X=2\}$, probability $\frac2{15}$.</li>
<li>$P(X\gt1)=1-\frac1{15}=\frac{14}{15}$. Answer $=\dfrac{2/15}{14/15}=\dfrac17$.</li></ol>
<p class="ans">Answer: $1/7\approx0.1429$.</p></div>

<div class="wex"><p class="lab">Worked example 11 (the larger of two dice)</p>
<p class="q">Two fair dice are rolled; $X$ is the larger of the two scores. Find the pmf, the CDF, $E(X)$ and $\operatorname{Var}(X)$.</p>
<p class="sol">Solution</p>
<ol><li>CDF first: $X\le k$ means both dice $\le k$, so $F(k)=\frac{k^2}{36}$.</li>
<li>pmf from the jumps: $P(X=k)=\frac{k^2-(k-1)^2}{36}=\frac{2k-1}{36}$: $\frac1{36},\frac3{36},\dots,\frac{11}{36}$.</li>
<li>$E(X)=\frac{1+6+15+28+45+66}{36}=\frac{161}{36}\approx4.4722$.</li>
<li>$E(X^2)=\frac{1+12+45+112+225+396}{36}=\frac{791}{36}$; $\operatorname{Var}(X)=\frac{791}{36}-\left(\frac{161}{36}\right)^2=\frac{2555}{1296}\approx1.9715$.</li></ol>
<p class="ans">Answer: $P(X=k)=(2k-1)/36$; mean $\approx4.4722$; variance $\approx1.9715$.</p></div>
<svg class="fig" viewBox="0 0 460 210" role="img" aria-label="X = larger score on two dice: P(X = k) = (2k − 1)/36"><line x1="44.0" y1="174.0" x2="444.0" y2="174.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="174.0" stroke="currentColor" stroke-width="1.5"/><rect x="57.3" y="162.6" width="40.0" height="11.4" rx="0" class="s-teal f-teal" stroke-width="1.5"/><text x="77.3" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">1</text><text x="77.3" y="158.6" font-size="10" text-anchor="middle" class="t-mute">1/36</text><rect x="124.0" y="139.7" width="40.0" height="34.3" rx="0" class="s-teal f-teal" stroke-width="1.5"/><text x="144.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><text x="144.0" y="135.7" font-size="10" text-anchor="middle" class="t-mute">3/36</text><rect x="190.7" y="116.9" width="40.0" height="57.1" rx="0" class="s-teal f-teal" stroke-width="1.5"/><text x="210.7" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">3</text><text x="210.7" y="112.9" font-size="10" text-anchor="middle" class="t-mute">5/36</text><rect x="257.3" y="94.1" width="40.0" height="79.9" rx="0" class="s-teal f-teal" stroke-width="1.5"/><text x="277.3" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">4</text><text x="277.3" y="90.1" font-size="10" text-anchor="middle" class="t-mute">7/36</text><rect x="324.0" y="71.2" width="40.0" height="102.8" rx="0" class="s-teal f-teal" stroke-width="1.5"/><text x="344.0" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">5</text><text x="344.0" y="67.2" font-size="10" text-anchor="middle" class="t-mute">9/36</text><rect x="390.7" y="48.4" width="40.0" height="125.6" rx="0" class="s-teal f-teal" stroke-width="1.5"/><text x="410.7" y="188.0" font-size="11" text-anchor="middle" fill="currentColor">6</text><text x="410.7" y="44.4" font-size="10" text-anchor="middle" class="t-mute">11/36</text><text x="44.0" y="16.0" font-size="12" class="t-acc">X = larger score on two dice: P(X = k) = (2k − 1)/36</text><text x="44.0" y="204.0" font-size="11" class="t-mute">Odd numerators again (as in CAT-1 G1 Q2): F(k) = k²/36.</text></svg>

<div class="wex"><p class="lab">Worked example 12 (from your class slides: three tosses, number of tails)</p>
<p class="q">A fair coin is tossed three times and $X$ = number of tails. Find the distribution, $E(X)$ and $\operatorname{Var}(X)$.</p>
<p class="sol">Solution</p>
<ol><li>8 equally likely outcomes; $X=0$: HHH; $X=1$: HHT, HTH, THH; $X=2$: HTT, THT, TTH; $X=3$: TTT.</li>
<li>pmf $\frac18,\frac38,\frac38,\frac18$.</li>
<li>$E(X)=\frac{0+3+6+3}{8}=1.5$; $E(X^2)=\frac{0+3+12+9}{8}=3$; $\operatorname{Var}(X)=3-2.25=0.75$.</li></ol>
<p class="ans">Answer: mean 1.5, variance 0.75. (The slide lists TTH twice for $X=2$; the third outcome is HTT.)</p></div>

<div class="tool"><p class="tt">pmf calculator <span>values and probabilities (fractions like 1/81 allowed), get mean, variance and CDF</span></p>
<div class="row"><label>Values x <input data-x="px" value="0,1,2,3,4,5,6,7" size="28"></label></div>
<div class="row"><label>P(X=x) <input data-x="pp" value="0,0.1,0.2,0.2,0.3,0.01,0.02,0.17" size="28"></label></div>
<div class="row"><button type="button" class="btn p" data-x="pgo">Compute</button><button type="button" class="btn" data-x="pe1">Load: CAT-1 G1 (a = 1/81)</button><button type="button" class="btn" data-x="pe2">Load: CAT-1 F1 (m = 0.1)</button></div>
<div class="out" data-x="pout">Press Compute.</div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Accepting a negative root for $k$. Probabilities cannot be negative, so reject it.</li>
<li>Computing $\operatorname{Var}(X)=E(X^2)-E(X)$. It is $E(X^2)$ minus the <i>square</i> of the mean.</li>
<li>Mixing up $P(X\lt a)$ and $P(X\le a)$. For discrete variables the endpoint matters.</li>
<li>Writing $E(X^2)$ as $[E(X)]^2$. They are equal only if the variance is 0.</li>
<li>Building the CDF in the order the table prints the values. Sort them first (CAT-1 F1 had $-5$ and $-3$ in the middle of the table).</li>
<li>Writing $F(x)$ only at the values. A full answer gives $F$ on every interval, including $x$ below the smallest value (0) and above the largest (1).</li>
</ul></div>
<details class="ans"><summary>Try yourself: for the slide distribution (k = 0.1), find P(1.5 &lt; X &lt; 4.5 | X &gt; 2).</summary>
<p>Intersection: $X\in\{3,4\}$, probability $0.2+0.3=0.5$; $P(X\gt2)=0.7$; answer $5/7$.</p></details>
<details class="ans"><summary>Try yourself: X takes 0, 1, 2 with P = 1/4, 1/2, 1/4. Find E(X) and Var(X).</summary>
<p>$E(X)=1$; $E(X^2)=\frac12+1=\frac32$; $\operatorname{Var}(X)=\frac12$.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">pmf conditions</div><div class="bk">$p(x_i)\ge0$ and $\sum p(x_i)=1$</div></div>
<div class="flip"><div class="fr">CDF of a discrete RV</div><div class="bk">$F(x)=\sum_{x_i\le x}p(x_i)$: non-decreasing step function from 0 to 1</div></div>
<div class="flip"><div class="fr">pmf from the CDF</div><div class="bk">$p(x_i)=F(x_i)-F(x_{i-1})$ (the jump)</div></div>
<div class="flip"><div class="fr">$P(a\lt X\le b)$</div><div class="bk">$F(b)-F(a)$</div></div>
<div class="flip"><div class="fr">Mean</div><div class="bk">$\sum x\,p(x)$</div></div>
<div class="flip"><div class="fr">Variance shortcut</div><div class="bk">$E(X^2)-[E(X)]^2$</div></div>
<div class="flip"><div class="fr">"Find k" quadratic</div><div class="bk">$10k^2+9k-1=0\Rightarrow k=0.1$ (reject $-1$)</div></div>
<div class="flip"><div class="fr">$1+3+5+\dots+(2n-1)$</div><div class="bk">$n^2$ (so $81a=1$ in CAT-1 G1)</div></div>
</div>
`,
  quiz: [
    {q: 'X takes values 1, 2, 3 with probabilities 0.2, 0.5, 0.3. E(X) is', o: ['2.0', '2.1', '1.9', '2.3'], a: 1, w: 'Σ x p(x) = 0.2 + 1.0 + 0.9 = 2.1. 2.0 is the middle value, not the weighted mean.'},
    {q: 'For the same X (values 1, 2, 3 with 0.2, 0.5, 0.3), Var(X) is', o: ['0.49', '4.9', '0.7', '4.41'], a: 0, w: 'E(X²) = 0.2 + 2 + 2.7 = 4.9; Var = 4.9 − 2.1² = 0.49. 4.9 is E(X²), 4.41 is the squared mean and 0.7 is the standard deviation.'},
    {q: 'p(x) = kx for x = 1, 2, 3, 4 is a pmf when k equals', o: ['1/4', '1/10', '1/16', '1/24'], a: 1, w: 'k(1+2+3+4) = 10k = 1. 1/4 forgets the weights x; 1/24 multiplies them.'},
    {q: 'The CDF of a discrete random variable is', o: ['a continuous curve', 'a non-decreasing step function', 'always equal to the pmf', 'decreasing'], a: 1, w: 'It jumps by p(x_i) at each value and is flat in between; a CDF can never decrease.'},
    {q: 'If F(2) = 0.6 and F(5) = 0.9, then P(2 < X ≤ 5) is', o: ['0.3', '1.5', '0.54', '0.9'], a: 0, w: 'P(a < X ≤ b) = F(b) − F(a) = 0.3. Adding or multiplying CDF values has no meaning.'},
    {q: 'Which is always true for a random variable?', o: ['E(X²) ≥ [E(X)]²', 'E(X²) = [E(X)]²', 'Var(X) can be negative', 'E(X) lies in [0, 1]'], a: 0, w: 'Var(X) = E(X²) − [E(X)]² ≥ 0. Equality holds only for a constant; E(X) can be any real number.'},
    {q: 'X has pmf a, 3a, 5a, ..., 17a on x = 0, 1, ..., 8 (CAT-1 G1). The value of a is', o: ['1/9', '1/81', '1/17', '1/45'], a: 1, w: 'The odd numbers 1 + 3 + ... + 17 add to 9² = 81. 1/9 counts the values, not the weights.'},
    {q: 'In CAT-1 F1 Q2 the values include π. P(X ≤ 3.14) does NOT include P(X = π) because', o: ['π is irrational', 'π > 3.14', 'π has probability 0', 'the CDF is not defined at π'], a: 1, w: 'π = 3.14159... is larger than 3.14, so it lies to the right of 3.14; its probability 2m² = 0.02 is positive.'},
    {q: 'For a discrete X with F(3) = 0.5 and F(4) = 0.8, the least λ with P(X ≤ λ) > 1/2 is', o: ['3', '4', '3.5', '0.5'], a: 1, w: 'F(3) = 0.5 is equal to, not greater than, 1/2. The first value where F exceeds 1/2 is 4.'},
    {q: 'P(X = j) = (1/2)^j for j = 1, 2, 3, .... P(X is even) is', o: ['1/2', '1/3', '2/3', '1/4'], a: 1, w: 'Geometric series 1/4 + 1/16 + ... = (1/4)/(1 − 1/4) = 1/3. It is not 1/2 because small values are more likely.'},
    {q: 'A discrete X has F(x) = 0.31 on [1, 2) and 0.51 on [2, π). P(X = 2) is', o: ['0.51', '0.31', '0.20', '0.82'], a: 2, w: 'The jump at 2: F(2) − F(2⁻) = 0.51 − 0.31 = 0.20.'},
    {q: 'In the problem-set table x = −2, −1, 0, 1, 2, 3 with p = 0.1, k, 0.2, 2k, 0.3, k, the value k is', o: ['0.1', '0.2', '0.4', '0.15'], a: 0, w: '4k + 0.6 = 1 gives k = 0.1. 0.4 is 4k, the total of the unknown terms.'},
    {q: 'Two dice are rolled and X = the larger score. P(X = 6) is', o: ['1/6', '11/36', '1/36', '6/36'], a: 1, w: 'At least one 6: 36 − 25 = 11 outcomes. 1/36 is only (6, 6); 1/6 treats one die alone.'},
    {q: 'Var(X) = 0 means', o: ['X is always 0', 'X takes a single value with probability 1', 'E(X) = 0', 'the pmf is uniform'], a: 1, w: 'Zero spread: every probability sits on one value, which need not be 0.'}
  ],
  exam: [
    {q: 'From your class slides. A random variable X has the probability distribution: x = 0, 1, 2, 3, 4, 5, 6, 7 with P(X = x) = 0, k, 2k, 2k, 3k, k², 2k², 7k² + k. Find (i) k, (ii) P(X < 6), P(X ≥ 6), P(0 < X < 5), (iii) the distribution function, (iv) the smallest a such that P(X ≤ a) > 1/2, (v) the mean and variance.', m: 10, ans: String.raw`
<p><b>(i)</b> $\sum p=10k^2+9k=1\Rightarrow(10k-1)(k+1)=0\Rightarrow k=0.1$ ($k=-1$ rejected).</p>
<p><b>(ii)</b> $P(X\lt6)=0.81$, $P(X\ge6)=0.19$, $P(0\lt X\lt5)=0.8$.</p>
<p><b>(iii)</b></p>
<div class="tw"><table><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td></tr>
<tr><th>p(x)</th><td>0</td><td>0.1</td><td>0.2</td><td>0.2</td><td>0.3</td><td>0.01</td><td>0.02</td><td>0.17</td></tr>
<tr><th>F(x)</th><td>0</td><td>0.1</td><td>0.3</td><td>0.5</td><td>0.8</td><td>0.81</td><td>0.83</td><td>1</td></tr></table></div>
<p><b>(iv)</b> $F(3)=0.5$ is not $\gt0.5$; $F(4)=0.8\gt0.5$, so $a=4$.</p>
<p><b>(v)</b> $E(X)=\sum xp=3.66$; $E(X^2)=\sum x^2p=16.8$; $\operatorname{Var}(X)=16.8-13.3956=3.4044$.</p>`},
    {q: 'The pmf of X is P(X = x) = kx for x = 1, 2, 3, 4, 5 and 0 otherwise. Find k, the CDF, P(2 ≤ X ≤ 4), E(X) and Var(X).', m: 8, ans: String.raw`
<p>$k(1+2+3+4+5)=15k=1\Rightarrow k=\tfrac1{15}$.</p>
<p>CDF: $F(1)=\tfrac1{15}$, $F(2)=\tfrac3{15}$, $F(3)=\tfrac6{15}$, $F(4)=\tfrac{10}{15}$, $F(5)=1$ (step function).</p>
<p>$P(2\le X\le4)=\tfrac{2+3+4}{15}=\tfrac{9}{15}=0.6$.</p>
<p>$E(X)=\sum x\cdot\tfrac{x}{15}=\tfrac{55}{15}=\tfrac{11}{3}\approx3.6667$.</p>
<p>$E(X^2)=\sum\tfrac{x^3}{15}=\tfrac{225}{15}=15$; $\operatorname{Var}(X)=15-\tfrac{121}{9}=\tfrac{14}{9}\approx1.5556$.</p>`},
    {q: 'Three packets are sent over a link; each is lost independently with probability 0.1. Let X be the number of lost packets. Derive the probability distribution of X from first principles and find its mean and variance.', m: 6, ans: String.raw`
<p>Each outcome is a string of 3 letters (D/L). $P(\text{specific string with } j \text{ losses})=0.1^j\,0.9^{3-j}$ and there are $\binom3j$ such strings.</p>
<p>$P(X=0)=0.9^3=0.729$; $P(X=1)=3(0.1)(0.81)=0.243$; $P(X=2)=3(0.01)(0.9)=0.027$; $P(X=3)=0.001$. Sum $=1$.</p>
<p>$E(X)=0.243+0.054+0.003=0.3$.</p>
<p>$E(X^2)=0.243+0.108+0.009=0.36$; $\operatorname{Var}(X)=0.36-0.09=0.27$.</p>
<p>(This is the binomial distribution with $n=3$, $p=0.1$: mean $np$, variance $npq$, which you meet in Module 2.)</p>`},
    {q: 'From your problem set (6.8.3). The pmf of X is zero except at x = 0, 1, 2, where p(0) = 3C³, p(1) = 4C − 10C², p(2) = 5C − 1, with C > 0. (i) Determine C. (ii) Find P(X < 2) and P(1 < X ≤ 2). (iii) Find the distribution function. (iv) Find the largest x with F(x) < 1/2 and the smallest x with F(x) ≥ 1/3.', m: 10, ans: String.raw`
<p><b>(i)</b> $3C^3+4C-10C^2+5C-1=1\Rightarrow3C^3-10C^2+9C-2=0$. $C=1$ is a root: $(C-1)(3C^2-7C+2)=(C-1)(3C-1)(C-2)=0$, so $C\in\{\frac13,1,2\}$. $C=1$ gives $p(0)=3\gt1$ and $C=2$ gives $p(0)=24$, impossible. So $C=\frac13$.</p>
<p>Then $p(0)=\frac{3}{27}=\frac19$, $p(1)=\frac43-\frac{10}{9}=\frac29$, $p(2)=\frac53-1=\frac23=\frac69$. Check: $\frac{1+2+6}{9}=1$.</p>
<p><b>(ii)</b> $P(X\lt2)=\frac19+\frac29=\frac13$; $P(1\lt X\le2)=P(X=2)=\frac23$.</p>
<p><b>(iii)</b> $F(x)=0$ ($x\lt0$), $\frac19$ ($0\le x\lt1$), $\frac13$ ($1\le x\lt2$), $1$ ($x\ge2$): a step function with jumps 1/9, 2/9, 6/9.</p>
<p><b>(iv)</b> Among the values of $X$: $F(0)=\frac19$, $F(1)=\frac13$ are below $\frac12$, $F(2)=1$ is not, so the largest is $x=1$. $F(0)\lt\frac13$ but $F(1)=\frac13\ge\frac13$, so the smallest is $x=1$.</p>
<p class="small">The problem-set text prints $p(0)=3C^2$; with $C^2$ the equation would not factor as shown, so read it as $3C^3$.</p>`},
    {q: 'Asked in CAT-1 F1 2026-27, Q2. X takes the values 1, 2, −3, 4.3, −5, π, 21/4 with probabilities m, 2m, 2m, 3m, m², 2m², 7m² + m, and P(X) = 0 elsewhere. (i) Find m. (ii) Find P(X ≤ 3.14). (iii) Find the cumulative distribution function of X. (iv) Find P(X is even).', m: 10, ans: String.raw`
<p><b>(i) 2 marks.</b> $9m+10m^2=1\Rightarrow10m^2+9m-1=0\Rightarrow(10m-1)(m+1)=0$, so $m=\frac1{10}$ (a probability cannot be negative).</p>
<p><b>(ii) 3 marks.</b> Values $\le3.14$: $-5,-3,1,2$ ($\pi\gt3.14$). $P=m^2+2m+m+2m=5m+m^2=0.5+0.01=0.51$.</p>
<p><b>(iii) 3 marks.</b> Sorted values and probabilities: $-5$ (0.01), $-3$ (0.2), $1$ (0.1), $2$ (0.2), $\pi$ (0.02), $4.3$ (0.3), $5.25$ (0.17).</p>
<p>$F(x)=0$ for $x\lt-5$; $0.01$ for $-5\le x\lt-3$; $0.21$ for $-3\le x\lt1$; $0.31$ for $1\le x\lt2$; $0.51$ for $2\le x\lt\pi$; $0.53$ for $\pi\le x\lt4.3$; $0.83$ for $4.3\le x\lt\frac{21}4$; $1$ for $x\ge\frac{21}4$.</p>
<p><b>(iv) 2 marks.</b> The only even value with positive probability is 2: $P=2m=0.2$.</p>`},
    {q: 'Asked in CAT-1 G1 2026-27, Q2. X takes the values 0, 1, ..., 8 with f(x) = a, 3a, 5a, 7a, 9a, 11a, 13a, 15a, 17a. (a) Find a. (b) Find P(0.5 < X < 5.75 | X > 2.5). (c) Find the cumulative distribution of X. (d) Find the least λ such that P(X ≤ λ) > 1/2. Also find E(X).', m: 10, ans: String.raw`
<p><b>(a)</b> $81a=1$, $a=\frac1{81}$.</p>
<p><b>(b)</b> $X\gt2.5$: $X\in\{3,\dots,8\}$, probability $\frac{72}{81}$. Intersection with $0.5\lt X\lt5.75$: $\{3,4,5\}$, probability $\frac{7+9+11}{81}=\frac{27}{81}$. Answer $\frac{27}{72}=\frac38$.</p>
<p><b>(c)</b> $F(x)=\frac{(\lfloor x\rfloor+1)^2}{81}$ for $0\le x\lt8$: $\frac1{81},\frac4{81},\frac9{81},\frac{16}{81},\frac{25}{81},\frac{36}{81},\frac{49}{81},\frac{64}{81}$ on $[0,1),[1,2),\dots,[7,8)$; $0$ for $x\lt0$; $1$ for $x\ge8$.</p>
<p><b>(d)</b> $F(5)=\frac{36}{81}\lt\frac12$, $F(6)=\frac{49}{81}\gt\frac12$: $\lambda=6$.</p>
<p><b>E(X)</b> $=\frac1{81}\sum_{x=0}^{8}x(2x+1)=\frac{444}{81}=\frac{148}{27}\approx5.4815$.</p>`},
    {q: 'Two fair dice are rolled and X denotes the larger of the two numbers shown. Find the probability distribution and the distribution function of X, and hence E(X) and Var(X).', m: 8, ans: String.raw`
<p>$F(k)=P(\text{both}\le k)=\frac{k^2}{36}$, $k=1,\dots,6$.</p>
<p>$P(X=k)=F(k)-F(k-1)=\frac{2k-1}{36}$: $\frac1{36},\frac3{36},\frac5{36},\frac7{36},\frac9{36},\frac{11}{36}$.</p>
<p>$E(X)=\frac{161}{36}\approx4.4722$; $E(X^2)=\frac{791}{36}\approx21.972$; $\operatorname{Var}(X)=\frac{2555}{1296}\approx1.9715$.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function num(t) { t = String(t).trim(); if (t.indexOf('/') > 0) { var a = t.split('/'); return parseFloat(a[0]) / parseFloat(a[1]); } return parseFloat(t); }
    function r4(v) { return (Math.round(v * 10000) / 10000).toString(); }
    function calc() {
      var out = q('pout');
      var xs = q('px').value.split(','), ps = q('pp').value.split(',');
      if (xs.length !== ps.length || xs.length < 1) { out.textContent = 'Give the same number of values and probabilities.'; return; }
      var d = [], s = 0, i;
      for (i = 0; i < xs.length; i++) {
        var x = num(xs[i]), p = num(ps[i]);
        if (!isFinite(x) || !isFinite(p) || p < 0) { out.textContent = 'Entry ' + (i + 1) + ' is not a valid value or probability.'; return; }
        d.push([x, p]); s += p;
      }
      if (Math.abs(s - 1) > 1e-6) { out.textContent = 'The probabilities add to ' + r4(s) + ', not 1. Solve for the constant first.'; return; }
      d.sort(function (a, b) { return a[0] - b[0]; });
      var m = 0, m2 = 0, F = 0, mx = 0;
      for (i = 0; i < d.length; i++) { m += d[i][0] * d[i][1]; m2 += d[i][0] * d[i][0] * d[i][1]; if (d[i][1] > mx) mx = d[i][1]; }
      var h = '<div class="tw"><table><tr><th>x</th><th>p(x)</th><th>x p(x)</th><th>x² p(x)</th><th>F(x)</th></tr>';
      for (i = 0; i < d.length; i++) { F += d[i][1]; h += '<tr><td>' + r4(d[i][0]) + '</td><td>' + r4(d[i][1]) + '</td><td>' + r4(d[i][0] * d[i][1]) + '</td><td>' + r4(d[i][0] * d[i][0] * d[i][1]) + '</td><td class="b">' + r4(F) + '</td></tr>'; }
      h += '<tr class="hl"><td>Total</td><td>1</td><td>' + r4(m) + '</td><td>' + r4(m2) + '</td><td></td></tr></table></div>';
      var v = m2 - m * m;
      h += '<p>E(X) = ' + r4(m) + ', E(X²) = ' + r4(m2) + ', Var(X) = ' + r4(m2) + ' − ' + r4(m) + '² = <b>' + r4(v) + '</b>, SD = ' + r4(Math.sqrt(Math.max(v, 0))) + '.</p>';
      var W = 460, H = 150, n = d.length, slot = (W - 40) / n, bw = Math.min(slot * 0.6, 50), svg = '<svg class="fig" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="pmf bar chart"><line x1="20" y1="120" x2="' + (W - 10) + '" y2="120" stroke="currentColor"/>';
      for (i = 0; i < n; i++) { var hh = mx > 0 ? 100 * d[i][1] / mx : 0, cx = 20 + slot * (i + 0.5); svg += '<rect x="' + (cx - bw / 2) + '" y="' + (120 - hh) + '" width="' + bw + '" height="' + hh + '" class="s-purple f-purple" stroke-width="1.5"/><text x="' + cx + '" y="136" font-size="11" text-anchor="middle" fill="currentColor">' + r4(d[i][0]) + '</text>'; }
      svg += '</svg>';
      out.innerHTML = h + svg;
    }
    q('pgo').addEventListener('click', calc);
    q('pe1').addEventListener('click', function () { q('px').value = '0,1,2,3,4,5,6,7,8'; q('pp').value = '1/81,3/81,5/81,7/81,9/81,11/81,13/81,15/81,17/81'; calc(); });
    q('pe2').addEventListener('click', function () { q('px').value = '1,2,-3,4.3,-5,3.14159265,5.25'; q('pp').value = '0.1,0.2,0.2,0.3,0.01,0.02,0.17'; calc(); });
    calc();
  }
});


COURSE.lessons.push({
  id: 'm1-5',
  mod: 1,
  title: 'Continuous random variables: pdf, CDF, mean, variance, median',
  min: 35,
  hy: true,
  html: String.raw`
<p class="lead">Response times, download durations and component lifetimes can take any value in an interval. For these continuous random variables probability is an area under a density curve, and sums become integrals.</p>

<h2>1. Probability density function (pdf)</h2>
<div class="box def"><p class="t">pdf conditions</p>
<p>$f(x)$ is a pdf of a continuous RV $X$ if</p>
<ol><li>$f(x)\ge0$ for all $x$, and</li><li>$\int_{-\infty}^{\infty}f(x)\,dx=1$.</li></ol>
<p>Then $P(a\le X\le b)=\int_a^b f(x)\,dx$, the area under the curve between $a$ and $b$.</p></div>
<p>Two key consequences:</p>
<ul><li>$P(X=a)=0$ for every single point $a$, so $P(a\lt X\lt b)=P(a\le X\le b)$: endpoints do not matter.</li>
<li>$f(x)$ is a <i>density</i>, not a probability. It can be larger than 1 (for example $f(x)=2$ on $(0,0.5)$).</li></ul>

<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="f(x) = x²/9 on (0, 3): P(1 &lt; X &lt; 2) is the shaded area 7/27"><line x1="44.0" y1="184.0" x2="444.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><path d="M177.3 184.0 L177.3 168.0 L178.4 167.8 L179.6 167.5 L180.7 167.2 L181.8 167.0 L182.9 166.7 L184.0 166.4 L185.1 166.1 L186.2 165.8 L187.3 165.6 L188.4 165.3 L189.6 165.0 L190.7 164.7 L191.8 164.4 L192.9 164.1 L194.0 163.8 L195.1 163.5 L196.2 163.2 L197.3 162.9 L198.4 162.6 L199.6 162.3 L200.7 162.0 L201.8 161.7 L202.9 161.3 L204.0 161.0 L205.1 160.7 L206.2 160.4 L207.3 160.1 L208.4 159.7 L209.6 159.4 L210.7 159.1 L211.8 158.7 L212.9 158.4 L214.0 158.1 L215.1 157.7 L216.2 157.4 L217.3 157.0 L218.4 156.7 L219.6 156.3 L220.7 156.0 L221.8 155.6 L222.9 155.3 L224.0 154.9 L225.1 154.6 L226.2 154.2 L227.3 153.8 L228.4 153.5 L229.6 153.1 L230.7 152.7 L231.8 152.3 L232.9 152.0 L234.0 151.6 L235.1 151.2 L236.2 150.8 L237.3 150.4 L238.4 150.1 L239.6 149.7 L240.7 149.3 L241.8 148.9 L242.9 148.5 L244.0 148.1 L245.1 147.7 L246.2 147.3 L247.3 146.9 L248.4 146.5 L249.6 146.1 L250.7 145.7 L251.8 145.2 L252.9 144.8 L254.0 144.4 L255.1 144.0 L256.2 143.6 L257.3 143.1 L258.4 142.7 L259.6 142.3 L260.7 141.9 L261.8 141.4 L262.9 141.0 L264.0 140.6 L265.1 140.1 L266.2 139.7 L267.3 139.2 L268.4 138.8 L269.6 138.3 L270.7 137.9 L271.8 137.4 L272.9 137.0 L274.0 136.5 L275.1 136.1 L276.2 135.6 L277.3 135.1 L278.4 134.7 L279.6 134.2 L280.7 133.7 L281.8 133.2 L282.9 132.8 L284.0 132.3 L285.1 131.8 L286.2 131.3 L287.3 130.8 L288.4 130.4 L289.6 129.9 L290.7 129.4 L291.8 128.9 L292.9 128.4 L294.0 127.9 L295.1 127.4 L296.2 126.9 L297.3 126.4 L298.4 125.9 L299.6 125.4 L300.7 124.9 L301.8 124.3 L302.9 123.8 L304.0 123.3 L305.1 122.8 L306.2 122.3 L307.3 121.7 L308.4 121.2 L309.6 120.7 L310.7 120.2 L310.7 184.0 Z" class="f-blue" stroke="none"/><path d="M44.0 184.0 L46.0 184.0 L48.0 184.0 L50.0 184.0 L52.0 183.9 L54.0 183.9 L56.0 183.9 L58.0 183.8 L60.0 183.8 L62.0 183.7 L64.0 183.6 L66.0 183.6 L68.0 183.5 L70.0 183.4 L72.0 183.3 L74.0 183.2 L76.0 183.1 L78.0 183.0 L80.0 182.8 L82.0 182.7 L84.0 182.6 L86.0 182.4 L88.0 182.3 L90.0 182.1 L92.0 181.9 L94.0 181.8 L96.0 181.6 L98.0 181.4 L100.0 181.2 L102.0 181.0 L104.0 180.8 L106.0 180.5 L108.0 180.3 L110.0 180.1 L112.0 179.8 L114.0 179.6 L116.0 179.3 L118.0 179.1 L120.0 178.8 L122.0 178.5 L124.0 178.3 L126.0 178.0 L128.0 177.7 L130.0 177.4 L132.0 177.0 L134.0 176.7 L136.0 176.4 L138.0 176.1 L140.0 175.7 L142.0 175.4 L144.0 175.0 L146.0 174.7 L148.0 174.3 L150.0 173.9 L152.0 173.5 L154.0 173.1 L156.0 172.7 L158.0 172.3 L160.0 171.9 L162.0 171.5 L164.0 171.1 L166.0 170.6 L168.0 170.2 L170.0 169.7 L172.0 169.3 L174.0 168.8 L176.0 168.4 L178.0 167.9 L180.0 167.4 L182.0 166.9 L184.0 166.4 L186.0 165.9 L188.0 165.4 L190.0 164.9 L192.0 164.3 L194.0 163.8 L196.0 163.3 L198.0 162.7 L200.0 162.2 L202.0 161.6 L204.0 161.0 L206.0 160.4 L208.0 159.9 L210.0 159.3 L212.0 158.7 L214.0 158.1 L216.0 157.4 L218.0 156.8 L220.0 156.2 L222.0 155.6 L224.0 154.9 L226.0 154.3 L228.0 153.6 L230.0 152.9 L232.0 152.3 L234.0 151.6 L236.0 150.9 L238.0 150.2 L240.0 149.5 L242.0 148.8 L244.0 148.1 L246.0 147.4 L248.0 146.6 L250.0 145.9 L252.0 145.2 L254.0 144.4 L256.0 143.7 L258.0 142.9 L260.0 142.1 L262.0 141.3 L264.0 140.6 L266.0 139.8 L268.0 139.0 L270.0 138.1 L272.0 137.3 L274.0 136.5 L276.0 135.7 L278.0 134.8 L280.0 134.0 L282.0 133.1 L284.0 132.3 L286.0 131.4 L288.0 130.6 L290.0 129.7 L292.0 128.8 L294.0 127.9 L296.0 127.0 L298.0 126.1 L300.0 125.2 L302.0 124.2 L304.0 123.3 L306.0 122.4 L308.0 121.4 L310.0 120.5 L312.0 119.5 L314.0 118.6 L316.0 117.6 L318.0 116.6 L320.0 115.6 L322.0 114.6 L324.0 113.6 L326.0 112.6 L328.0 111.6 L330.0 110.6 L332.0 109.5 L334.0 108.5 L336.0 107.5 L338.0 106.4 L340.0 105.3 L342.0 104.3 L344.0 103.2 L346.0 102.1 L348.0 101.0 L350.0 99.9 L352.0 98.8 L354.0 97.7 L356.0 96.6 L358.0 95.5 L360.0 94.4 L362.0 93.2 L364.0 92.1 L366.0 90.9 L368.0 89.8 L370.0 88.6 L372.0 87.4 L374.0 86.2 L376.0 85.0 L378.0 83.9 L380.0 82.7 L382.0 81.4 L384.0 80.2 L386.0 79.0 L388.0 77.8 L390.0 76.5 L392.0 75.3 L394.0 74.0 L396.0 72.8 L398.0 71.5 L400.0 70.2 L402.0 68.9 L404.0 67.7 L406.0 66.4 L408.0 65.1 L410.0 63.7 L412.0 62.4 L414.0 61.1 L416.0 59.8 L418.0 58.4 L420.0 57.1 L422.0 55.7 L424.0 54.4 L426.0 53.0 L428.0 51.6 L430.0 50.2 L432.0 48.9 L434.0 47.5 L436.0 46.1 L438.0 44.6 L440.0 43.2 L442.0 41.8 L444.0 40.4" class="s-blue" stroke-width="2.5" fill="none"/><line x1="44.0" y1="184.0" x2="44.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="44.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><line x1="177.3" y1="184.0" x2="177.3" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="177.3" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">1</text><line x1="310.7" y1="184.0" x2="310.7" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="310.7" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><line x1="444.0" y1="184.0" x2="444.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="444.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">3</text><line x1="40.0" y1="112.2" x2="44.0" y2="112.2" stroke="currentColor" stroke-width="1.5"/><text x="38.0" y="116.2" font-size="10" text-anchor="end" class="t-mute">0.5</text><line x1="40.0" y1="40.4" x2="44.0" y2="40.4" stroke="currentColor" stroke-width="1.5"/><text x="38.0" y="44.4" font-size="10" text-anchor="end" class="t-mute">1</text><text x="44.0" y="16.0" font-size="12" class="t-acc">f(x) = x²/9 on (0, 3): P(1 &lt; X &lt; 2) is the shaded area 7/27</text><text x="244.0" y="172.5" font-size="11" text-anchor="middle" class="t-blue" font-weight="600">7/27</text></svg>

<h2>2. CDF of a continuous RV</h2>
<div class="box formula"><p class="t">CDF and its link to the pdf</p>
$$F(x)=P(X\le x)=\int_{-\infty}^{x}f(t)\,dt,\qquad f(x)=\frac{dF(x)}{dx}$$
<p>$P(a\lt X\lt b)=F(b)-F(a)$. $F$ is continuous, non-decreasing, $F(-\infty)=0$, $F(\infty)=1$.</p></div>
<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="f(x) = (3/4)x(2 − x) and its CDF: area so far = height of F"><line x1="44.0" y1="184.0" x2="444.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><path d="M44.0 184.0 L44.0 184.0 L46.5 181.3 L49.0 178.7 L51.5 176.1 L54.0 173.5 L56.5 171.0 L59.0 168.4 L61.5 166.0 L64.0 163.5 L66.5 161.1 L69.0 158.8 L71.5 156.4 L74.0 154.1 L76.5 151.8 L79.0 149.6 L81.5 147.4 L84.0 145.2 L86.5 143.1 L89.0 141.0 L91.5 138.9 L94.0 136.9 L96.5 134.9 L99.0 132.9 L101.5 131.0 L104.0 129.1 L106.5 127.2 L109.0 125.4 L111.5 123.6 L114.0 121.8 L116.5 120.1 L119.0 118.4 L121.5 116.7 L124.0 115.1 L126.5 113.5 L129.0 111.9 L131.5 110.4 L134.0 108.9 L136.5 107.4 L139.0 106.0 L141.5 104.6 L144.0 103.2 L146.5 101.9 L149.0 100.6 L151.5 99.3 L154.0 98.1 L156.5 96.9 L159.0 95.7 L161.5 94.6 L164.0 93.5 L166.5 92.4 L169.0 91.4 L171.5 90.4 L174.0 89.5 L176.5 88.5 L179.0 87.7 L181.5 86.8 L184.0 86.0 L186.5 85.2 L189.0 84.4 L191.5 83.7 L194.0 83.0 L196.5 82.3 L199.0 81.7 L201.5 81.1 L204.0 80.6 L206.5 80.1 L209.0 79.6 L211.5 79.1 L214.0 78.7 L216.5 78.3 L219.0 78.0 L221.5 77.6 L224.0 77.3 L226.5 77.1 L229.0 76.9 L231.5 76.7 L234.0 76.5 L236.5 76.4 L239.0 76.3 L241.5 76.3 L244.0 76.3 L246.5 76.3 L249.0 76.3 L251.5 76.4 L254.0 76.5 L256.5 76.7 L259.0 76.9 L261.5 77.1 L264.0 77.4 L266.5 77.6 L269.0 78.0 L271.5 78.3 L274.0 78.7 L276.5 79.1 L279.0 79.6 L281.5 80.1 L284.0 80.6 L286.5 81.1 L289.0 81.7 L291.5 82.3 L294.0 83.0 L296.5 83.7 L299.0 84.4 L301.5 85.2 L304.0 86.0 L306.5 86.8 L309.0 87.7 L311.5 88.5 L314.0 89.5 L316.5 90.4 L319.0 91.4 L321.5 92.4 L324.0 93.5 L326.5 94.6 L329.0 95.7 L331.5 96.9 L334.0 98.1 L336.5 99.3 L339.0 100.6 L341.5 101.9 L344.0 103.2 L344.0 184.0 Z" class="f-blue" stroke="none"/><path d="M44.0 184.0 L46.0 181.9 L48.0 179.7 L50.0 177.6 L52.0 175.6 L54.0 173.5 L56.0 171.5 L58.0 169.4 L60.0 167.5 L62.0 165.5 L64.0 163.5 L66.0 161.6 L68.0 159.7 L70.0 157.8 L72.0 155.9 L74.0 154.1 L76.0 152.3 L78.0 150.5 L80.0 148.7 L82.0 147.0 L84.0 145.2 L86.0 143.5 L88.0 141.8 L90.0 140.1 L92.0 138.5 L94.0 136.9 L96.0 135.3 L98.0 133.7 L100.0 132.1 L102.0 130.6 L104.0 129.1 L106.0 127.6 L108.0 126.1 L110.0 124.6 L112.0 123.2 L114.0 121.8 L116.0 120.4 L118.0 119.0 L120.0 117.7 L122.0 116.4 L124.0 115.1 L126.0 113.8 L128.0 112.5 L130.0 111.3 L132.0 110.1 L134.0 108.9 L136.0 107.7 L138.0 106.5 L140.0 105.4 L142.0 104.3 L144.0 103.2 L146.0 102.1 L148.0 101.1 L150.0 100.1 L152.0 99.1 L154.0 98.1 L156.0 97.1 L158.0 96.2 L160.0 95.3 L162.0 94.4 L164.0 93.5 L166.0 92.7 L168.0 91.8 L170.0 91.0 L172.0 90.2 L174.0 89.5 L176.0 88.7 L178.0 88.0 L180.0 87.3 L182.0 86.6 L184.0 86.0 L186.0 85.3 L188.0 84.7 L190.0 84.1 L192.0 83.6 L194.0 83.0 L196.0 82.5 L198.0 82.0 L200.0 81.5 L202.0 81.0 L204.0 80.6 L206.0 80.2 L208.0 79.8 L210.0 79.4 L212.0 79.0 L214.0 78.7 L216.0 78.4 L218.0 78.1 L220.0 77.8 L222.0 77.6 L224.0 77.3 L226.0 77.1 L228.0 77.0 L230.0 76.8 L232.0 76.7 L234.0 76.5 L236.0 76.4 L238.0 76.4 L240.0 76.3 L242.0 76.3 L244.0 76.3 L246.0 76.3 L248.0 76.3 L250.0 76.4 L252.0 76.4 L254.0 76.5 L256.0 76.7 L258.0 76.8 L260.0 77.0 L262.0 77.1 L264.0 77.4 L266.0 77.6 L268.0 77.8 L270.0 78.1 L272.0 78.4 L274.0 78.7 L276.0 79.0 L278.0 79.4 L280.0 79.8 L282.0 80.2 L284.0 80.6 L286.0 81.0 L288.0 81.5 L290.0 82.0 L292.0 82.5 L294.0 83.0 L296.0 83.6 L298.0 84.1 L300.0 84.7 L302.0 85.3 L304.0 86.0 L306.0 86.6 L308.0 87.3 L310.0 88.0 L312.0 88.7 L314.0 89.5 L316.0 90.2 L318.0 91.0 L320.0 91.8 L322.0 92.7 L324.0 93.5 L326.0 94.4 L328.0 95.3 L330.0 96.2 L332.0 97.1 L334.0 98.1 L336.0 99.1 L338.0 100.1 L340.0 101.1 L342.0 102.1 L344.0 103.2 L346.0 104.3 L348.0 105.4 L350.0 106.5 L352.0 107.7 L354.0 108.9 L356.0 110.1 L358.0 111.3 L360.0 112.5 L362.0 113.8 L364.0 115.1 L366.0 116.4 L368.0 117.7 L370.0 119.0 L372.0 120.4 L374.0 121.8 L376.0 123.2 L378.0 124.6 L380.0 126.1 L382.0 127.6 L384.0 129.1 L386.0 130.6 L388.0 132.1 L390.0 133.7 L392.0 135.3 L394.0 136.9 L396.0 138.5 L398.0 140.1 L400.0 141.8 L402.0 143.5 L404.0 145.2 L406.0 147.0 L408.0 148.7 L410.0 150.5 L412.0 152.3 L414.0 154.1 L416.0 155.9 L418.0 157.8 L420.0 159.7 L422.0 161.6 L424.0 163.5 L426.0 165.5 L428.0 167.5 L430.0 169.4 L432.0 171.5 L434.0 173.5 L436.0 175.6 L438.0 177.6 L440.0 179.7 L442.0 181.9 L444.0 184.0" class="s-blue" stroke-width="2.5" fill="none"/><line x1="44.0" y1="184.0" x2="44.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="44.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><line x1="144.0" y1="184.0" x2="144.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="144.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">0.5</text><line x1="244.0" y1="184.0" x2="244.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="244.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">1</text><line x1="344.0" y1="184.0" x2="344.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="344.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">1.5</text><line x1="444.0" y1="184.0" x2="444.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="444.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><line x1="40.0" y1="112.2" x2="44.0" y2="112.2" stroke="currentColor" stroke-width="1.5"/><text x="38.0" y="116.2" font-size="10" text-anchor="end" class="t-mute">0.5</text><line x1="40.0" y1="40.4" x2="44.0" y2="40.4" stroke="currentColor" stroke-width="1.5"/><text x="38.0" y="44.4" font-size="10" text-anchor="end" class="t-mute">1</text><text x="44.0" y="16.0" font-size="12" class="t-acc">f(x) = (3/4)x(2 − x) and its CDF: area so far = height of F</text><path d="M44.0 184.0 L46.7 184.0 L49.3 183.9 L52.0 183.8 L54.7 183.7 L57.3 183.5 L60.0 183.3 L62.7 183.1 L65.3 182.8 L68.0 182.5 L70.7 182.2 L73.3 181.8 L76.0 181.4 L78.7 181.0 L81.3 180.5 L84.0 180.0 L86.7 179.4 L89.3 178.9 L92.0 178.3 L94.7 177.7 L97.3 177.0 L100.0 176.3 L102.7 175.6 L105.3 174.9 L108.0 174.1 L110.7 173.4 L113.3 172.5 L116.0 171.7 L118.7 170.9 L121.3 170.0 L124.0 169.1 L126.7 168.1 L129.3 167.2 L132.0 166.2 L134.7 165.2 L137.3 164.2 L140.0 163.2 L142.7 162.1 L145.3 161.0 L148.0 159.9 L150.7 158.8 L153.3 157.7 L156.0 156.5 L158.7 155.4 L161.3 154.2 L164.0 153.0 L166.7 151.8 L169.3 150.5 L172.0 149.3 L174.7 148.0 L177.3 146.8 L180.0 145.5 L182.7 144.2 L185.3 142.9 L188.0 141.6 L190.7 140.2 L193.3 138.9 L196.0 137.5 L198.7 136.2 L201.3 134.8 L204.0 133.4 L206.7 132.1 L209.3 130.7 L212.0 129.3 L214.7 127.9 L217.3 126.5 L220.0 125.0 L222.7 123.6 L225.3 122.2 L228.0 120.8 L230.7 119.4 L233.3 117.9 L236.0 116.5 L238.7 115.1 L241.3 113.6 L244.0 112.2 L246.7 110.7 L249.3 109.3 L252.0 107.9 L254.7 106.4 L257.3 105.0 L260.0 103.6 L262.7 102.2 L265.3 100.7 L268.0 99.3 L270.7 97.9 L273.3 96.5 L276.0 95.1 L278.7 93.7 L281.3 92.3 L284.0 90.9 L286.7 89.5 L289.3 88.2 L292.0 86.8 L294.7 85.5 L297.3 84.1 L300.0 82.8 L302.7 81.5 L305.3 80.2 L308.0 78.9 L310.7 77.6 L313.3 76.3 L316.0 75.1 L318.7 73.8 L321.3 72.6 L324.0 71.4 L326.7 70.2 L329.3 69.0 L332.0 67.8 L334.7 66.7 L337.3 65.6 L340.0 64.4 L342.7 63.3 L345.3 62.3 L348.0 61.2 L350.7 60.2 L353.3 59.2 L356.0 58.2 L358.7 57.2 L361.3 56.2 L364.0 55.3 L366.7 54.4 L369.3 53.5 L372.0 52.6 L374.7 51.8 L377.3 51.0 L380.0 50.2 L382.7 49.5 L385.3 48.7 L388.0 48.0 L390.7 47.3 L393.3 46.7 L396.0 46.1 L398.7 45.5 L401.3 44.9 L404.0 44.4 L406.7 43.9 L409.3 43.4 L412.0 43.0 L414.7 42.6 L417.3 42.2 L420.0 41.9 L422.7 41.5 L425.3 41.3 L428.0 41.0 L430.7 40.8 L433.3 40.7 L436.0 40.5 L438.7 40.4 L441.3 40.4 L444.0 40.4" class="s-green" stroke-width="2.5" fill="none"/><line x1="344.0" y1="184.0" x2="344.0" y2="62.8" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><circle cx="344.0" cy="62.8" r="4" class="d-green"/><text x="352.0" y="66.8" font-size="11" class="t-green">F(1.5) = 0.84375</text><text x="244.0" y="140.9" font-size="10" text-anchor="middle" class="t-blue">shaded area</text><text x="244.0" y="152.9" font-size="10" text-anchor="middle" class="t-blue">= 0.84375</text><text x="434.0" y="34.4" font-size="12" text-anchor="end" class="t-green" font-weight="600">F(x)</text><text x="244.0" y="70.3" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">f(x)</text></svg>
<div class="tw"><table><tr><th class="l">Idea</th><th>Discrete X</th><th>Continuous X</th></tr>
<tr><td class="l">Describes the distribution</td><td class="b">pmf $p(x)=P(X=x)$</td><td class="p">pdf $f(x)$ (a density, not a probability)</td></tr>
<tr><td class="l">Total</td><td class="b">$\sum p(x)=1$</td><td class="p">$\int f(x)\,dx=1$</td></tr>
<tr><td class="l">$P(X=a)$</td><td class="b">can be positive</td><td class="p">always 0</td></tr>
<tr><td class="l">CDF shape</td><td class="b">staircase with jumps</td><td class="p">continuous curve</td></tr>
<tr><td class="l">Back from CDF</td><td class="b">jump $F(x_i)-F(x_{i-1})$</td><td class="p">derivative $F'(x)$</td></tr>
<tr><td class="l">Mean</td><td class="b">$\sum x\,p(x)$</td><td class="p">$\int x\,f(x)\,dx$</td></tr>
<tr><td class="l">$\lt$ versus $\le$</td><td class="r">matters</td><td class="g">does not matter</td></tr></table></div>

<h2>3. Mean, variance, median, mode</h2>
<div class="box formula"><p class="t">Formulas</p>
$$E(X)=\int_{-\infty}^{\infty}x\,f(x)\,dx,\qquad E(X^2)=\int_{-\infty}^{\infty}x^2 f(x)\,dx,\qquad \operatorname{Var}(X)=E(X^2)-[E(X)]^2$$
<p><b>Median</b> $m$: $F(m)=\tfrac12$, i.e. $\int_{-\infty}^{m}f(x)\,dx=\tfrac12$. <b>Mode</b>: the $x$ where $f(x)$ is largest.</p></div>

<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="Skewed density f(x) = x e^(−x): mode &lt; median &lt; mean"><line x1="44.0" y1="184.0" x2="444.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><path d="M44.0 184.0 L46.0 172.1 L48.0 161.1 L50.0 150.8 L52.0 141.3 L54.0 132.4 L56.0 124.2 L58.0 116.7 L60.0 109.7 L62.0 103.3 L64.0 97.4 L66.0 92.0 L68.0 87.1 L70.0 82.6 L72.0 78.6 L74.0 75.0 L76.0 71.7 L78.0 68.8 L80.0 66.2 L82.0 63.9 L84.0 62.0 L86.0 60.3 L88.0 58.8 L90.0 57.6 L92.0 56.7 L94.0 55.9 L96.0 55.4 L98.0 55.0 L100.0 54.9 L102.0 54.8 L104.0 55.0 L106.0 55.3 L108.0 55.7 L110.0 56.2 L112.0 56.9 L114.0 57.7 L116.0 58.5 L118.0 59.5 L120.0 60.5 L122.0 61.6 L124.0 62.8 L126.0 64.0 L128.0 65.3 L130.0 66.7 L132.0 68.1 L134.0 69.5 L136.0 71.0 L138.0 72.5 L140.0 74.1 L142.0 75.6 L144.0 77.2 L146.0 78.8 L148.0 80.5 L150.0 82.1 L152.0 83.7 L154.0 85.4 L156.0 87.1 L158.0 88.7 L160.0 90.4 L162.0 92.1 L164.0 93.7 L166.0 95.4 L168.0 97.0 L170.0 98.6 L172.0 100.3 L174.0 101.9 L176.0 103.5 L178.0 105.1 L180.0 106.7 L182.0 108.2 L184.0 109.8 L186.0 111.3 L188.0 112.8 L190.0 114.3 L192.0 115.8 L194.0 117.2 L196.0 118.7 L198.0 120.1 L200.0 121.5 L202.0 122.9 L204.0 124.2 L206.0 125.6 L208.0 126.9 L210.0 128.2 L212.0 129.4 L214.0 130.7 L216.0 131.9 L218.0 133.1 L220.0 134.3 L222.0 135.5 L224.0 136.6 L226.0 137.7 L228.0 138.8 L230.0 139.9 L232.0 141.0 L234.0 142.0 L236.0 143.0 L238.0 144.0 L240.0 145.0 L242.0 146.0 L244.0 146.9 L246.0 147.8 L248.0 148.7 L250.0 149.6 L252.0 150.4 L254.0 151.3 L256.0 152.1 L258.0 152.9 L260.0 153.7 L262.0 154.5 L264.0 155.2 L266.0 156.0 L268.0 156.7 L270.0 157.4 L272.0 158.1 L274.0 158.8 L276.0 159.4 L278.0 160.1 L280.0 160.7 L282.0 161.3 L284.0 161.9 L286.0 162.5 L288.0 163.0 L290.0 163.6 L292.0 164.1 L294.0 164.7 L296.0 165.2 L298.0 165.7 L300.0 166.2 L302.0 166.7 L304.0 167.1 L306.0 167.6 L308.0 168.0 L310.0 168.5 L312.0 168.9 L314.0 169.3 L316.0 169.7 L318.0 170.1 L320.0 170.5 L322.0 170.8 L324.0 171.2 L326.0 171.5 L328.0 171.9 L330.0 172.2 L332.0 172.5 L334.0 172.9 L336.0 173.2 L338.0 173.5 L340.0 173.8 L342.0 174.0 L344.0 174.3 L346.0 174.6 L348.0 174.9 L350.0 175.1 L352.0 175.4 L354.0 175.6 L356.0 175.8 L358.0 176.1 L360.0 176.3 L362.0 176.5 L364.0 176.7 L366.0 176.9 L368.0 177.1 L370.0 177.3 L372.0 177.5 L374.0 177.7 L376.0 177.9 L378.0 178.1 L380.0 178.2 L382.0 178.4 L384.0 178.6 L386.0 178.7 L388.0 178.9 L390.0 179.0 L392.0 179.2 L394.0 179.3 L396.0 179.4 L398.0 179.6 L400.0 179.7 L402.0 179.8 L404.0 179.9 L406.0 180.1 L408.0 180.2 L410.0 180.3 L412.0 180.4 L414.0 180.5 L416.0 180.6 L418.0 180.7 L420.0 180.8 L422.0 180.9 L424.0 181.0 L426.0 181.1 L428.0 181.2 L430.0 181.2 L432.0 181.3 L434.0 181.4 L436.0 181.5 L438.0 181.5 L440.0 181.6 L442.0 181.7 L444.0 181.8" class="s-teal" stroke-width="2.5" fill="none"/><line x1="44.0" y1="184.0" x2="44.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="44.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><line x1="101.1" y1="184.0" x2="101.1" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="101.1" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">1</text><line x1="158.3" y1="184.0" x2="158.3" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="158.3" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><line x1="215.4" y1="184.0" x2="215.4" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="215.4" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">3</text><line x1="272.6" y1="184.0" x2="272.6" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="272.6" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">4</text><line x1="329.7" y1="184.0" x2="329.7" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="329.7" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">5</text><line x1="386.9" y1="184.0" x2="386.9" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="386.9" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">6</text><line x1="444.0" y1="184.0" x2="444.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="444.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">7</text><line x1="101.1" y1="26.0" x2="101.1" y2="184.0" class="s-amber" stroke-width="1.2" stroke-dasharray="4 3"/><text x="105.1" y="38.0" font-size="11" class="t-amber">mode 1</text><line x1="139.9" y1="26.0" x2="139.9" y2="184.0" class="s-purple" stroke-width="1.2" stroke-dasharray="4 3"/><text x="143.9" y="53.0" font-size="11" class="t-purple">median 1.678</text><line x1="158.3" y1="26.0" x2="158.3" y2="184.0" class="s-red" stroke-width="1.2" stroke-dasharray="4 3"/><text x="162.3" y="68.0" font-size="11" class="t-red">mean 2</text><text x="44.0" y="16.0" font-size="12" class="t-acc">Skewed density f(x) = x e^(−x): mode &lt; median &lt; mean</text><text x="44.0" y="216.0" font-size="11" class="t-mute">A long right tail pulls the mean furthest to the right.</text></svg>

<h2>4. Worked examples</h2>
<div class="reveal"><button type="button" class="btn">Try it first: the five things a "continuous RV" question asks</button><div hidden><ol><li>$k$: set the total area to 1.</li><li>A probability: integrate $f$ over the interval (or use $F(b)-F(a)$).</li><li>The CDF: integrate from the left end to $x$, piece by piece, and state it for all $x$.</li><li>Mean and variance: $\int xf$, $\int x^2f$, then $E(X^2)-\mu^2$.</li><li>Median: solve $F(m)=\frac12$; mode: maximise $f$.</li></ol></div></div>
<div class="wex"><p class="lab">Worked example 1 (find k, then everything)</p>
<p class="q">The response time $X$ (seconds) of a server has pdf $f(x)=kx^2$ for $0\lt x\lt3$ and 0 otherwise. Find $k$, $P(1\lt X\lt2)$, the mean, the variance and the median.</p>
<p class="sol">Solution</p>
<ol><li>$\int_0^3 kx^2\,dx=k\cdot\frac{27}{3}=9k=1\Rightarrow k=\frac19$.</li>
<li>$P(1\lt X\lt2)=\frac19\cdot\frac{x^3}{3}\Big|_1^2=\frac{8-1}{27}=\frac{7}{27}\approx0.2593$.</li>
<li>$E(X)=\int_0^3\frac{x^3}{9}dx=\frac{81}{36}=2.25$.</li>
<li>$E(X^2)=\int_0^3\frac{x^4}{9}dx=\frac{243}{45}=5.4$; $\operatorname{Var}(X)=5.4-2.25^2=0.3375$.</li>
<li>Median: $F(m)=\frac{m^3}{27}=\frac12\Rightarrow m=\frac{3}{\sqrt[3]{2}}\approx2.3811$.</li></ol>
<p class="ans">Answer: $k=1/9$; 0.2593; mean 2.25 s; variance 0.3375; median 2.3811 s.</p></div>
<p>The same example as a click-through, the way you would lay it out in a CAT answer:</p>
<div class="steps">
<div class="st"><b>Find k.</b> $\int_0^3kx^2dx=9k=1$, so $k=\frac19$. (Integrate only over $(0,3)$: $f=0$ outside.)</div>
<div class="st"><b>Probability.</b> $P(1\lt X\lt2)=\frac1{27}(2^3-1^3)=\frac{7}{27}$.</div>
<div class="st"><b>CDF.</b> $F(x)=0$ for $x\lt0$; $\frac{x^3}{27}$ for $0\le x\lt3$; $1$ for $x\ge3$.</div>
<div class="st"><b>Mean.</b> $\frac19\int_0^3x^3dx=\frac{81}{36}=2.25$.</div>
<div class="st"><b>Variance.</b> $E(X^2)=\frac19\cdot\frac{243}{5}=5.4$; $5.4-5.0625=0.3375$.</div>
<div class="st"><b>Median and mode.</b> $\frac{m^3}{27}=\frac12\Rightarrow m\approx2.3811$. $f$ increases on $(0,3)$, so the mode is at the right end, $x=3$.</div>
</div>

<div class="wex"><p class="lab">Worked example 2 (from your class slides: symmetric density)</p>
<p class="q">$f(x)=kx(2-x)$ for $0\lt x\lt2$. Find $k$, the CDF, $P(X\gt1.5)$, the mean and the variance.</p>
<p class="sol">Solution</p>
<ol><li>$\int_0^2 (2x-x^2)dx=4-\frac83=\frac43$, so $k=\frac34$.</li>
<li>$F(x)=\frac34\left(x^2-\frac{x^3}{3}\right)$ for $0\le x\le2$ (0 below, 1 above).</li>
<li>$P(X\gt1.5)=1-F(1.5)=1-\frac34(2.25-1.125)=1-0.84375=0.15625$.</li>
<li>The density is symmetric about $x=1$, so $E(X)=1$ (also the median and mode).</li>
<li>$E(X^2)=\frac34\int_0^2(2x^3-x^4)dx=\frac34\left(8-\frac{32}{5}\right)=1.2$; $\operatorname{Var}(X)=1.2-1=0.2$.</li></ol>
<p class="ans">Answer: $k=3/4$; $P(X\gt1.5)=0.15625$; mean 1; variance 0.2. The slide also asks for the $r$-th moment: $E(X^r)=\frac34\int_0^2(2x^{r+1}-x^{r+2})dx=\frac34\left(\frac{2^{r+3}}{r+2}-\frac{2^{r+3}}{r+3}\right)=\dfrac{6\cdot2^r}{(r+2)(r+3)}$ (check: $r=1$ gives 1, $r=2$ gives 1.2).</p></div>

<div class="wex"><p class="lab">Worked example 3 (from CDF to pdf)</p>
<p class="q">A download time has CDF $F(x)=1-(1+x)e^{-x}$ for $x\ge0$ (0 for $x\lt0$). Find the pdf, $P(X\le2)$ and $P(1\lt X\lt2)$.</p>
<p class="sol">Solution</p>
<ol><li>$f(x)=F'(x)=-\frac{d}{dx}\big[(1+x)e^{-x}\big]=-\big[e^{-x}-(1+x)e^{-x}\big]=xe^{-x}$ for $x\ge0$.</li>
<li>$P(X\le2)=F(2)=1-3e^{-2}\approx0.5940$.</li>
<li>$P(1\lt X\lt2)=F(2)-F(1)=2e^{-1}-3e^{-2}\approx0.3298$.</li></ol>
<p class="ans">Answer: $f(x)=xe^{-x}$; 0.5940; 0.3298.</p></div>

<div class="wex"><p class="lab">Worked example 4 (from your class slides: the density $K/(1+x^2)$)</p>
<p class="q">$f(x)=\dfrac{K}{1+x^2}$, $-\infty\lt x\lt\infty$. Find (i) $K$, (ii) the CDF, (iii) $P(X\gt0)$, (iv) the mean.</p>
<p class="sol">Solution</p>
<ol><li>(i) $K\int_{-\infty}^{\infty}\frac{dx}{1+x^2}=K\left[\tan^{-1}x\right]_{-\infty}^{\infty}=K\left(\frac\pi2+\frac\pi2\right)=K\pi=1\Rightarrow K=\frac1\pi$.</li>
<li>(ii) $F(x)=\frac1\pi\left[\tan^{-1}t\right]_{-\infty}^{x}=\frac1\pi\left(\tan^{-1}x+\frac\pi2\right)$.</li>
<li>(iii) $P(X\gt0)=1-F(0)=1-\frac12=\frac12$ (the density is symmetric about 0).</li>
<li>(iv) $E(X)=\frac1\pi\int_{-\infty}^{\infty}\frac{x}{1+x^2}dx$. Each half diverges: $\int_0^{R}\frac{x}{1+x^2}dx=\frac12\ln(1+R^2)\to\infty$. An expectation exists only if $\int|x|f(x)dx$ is finite, so <b>this distribution (the Cauchy distribution) has no mean</b>.</li></ol>
<p class="ans">Answer: $K=1/\pi$; $F(x)=\frac1\pi(\tan^{-1}x+\frac\pi2)$; $P(X\gt0)=1/2$; the mean does not exist.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>Your slide writes $E(X)=0$ "because $\frac{x}{1+x^2}$ is an odd function". The odd-function shortcut works only when the integral converges. Here $\int_0^\infty\frac{x}{1+x^2}dx=\infty$, so $E(X)$ is undefined, not 0. The median and mode are 0, but not the mean.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides and problem set 6.9.2: a piecewise density)</p>
<p class="q">$f(x)=x$ for $0\lt x\lt1$, $f(x)=2-x$ for $1\le x\lt2$, and 0 otherwise. Find the CDF and $P(0.8\lt X\lt1.2)$.</p>
<p class="sol">Solution</p>
<ol><li>For $0\le x\lt1$: $F(x)=\int_0^x t\,dt=\frac{x^2}{2}$.</li>
<li>For $1\le x\lt2$: $F(x)=\int_0^1t\,dt+\int_1^x(2-t)dt=\frac12+\left[2t-\frac{t^2}2\right]_1^x=\frac12+2x-\frac{x^2}2-\frac32=2x-\frac{x^2}{2}-1$.</li>
<li>$F(x)=0$ for $x\lt0$ and $F(x)=1$ for $x\ge2$ (check: $F(2)=4-2-1=1$).</li>
<li>$P(0.8\lt X\lt1.2)=F(1.2)-F(0.8)=(2.4-0.72-1)-\frac{0.64}{2}=0.68-0.32=0.36$.</li></ol>
<p class="ans">Answer: $F(x)=\frac{x^2}{2}$ on $[0,1)$, $2x-\frac{x^2}{2}-1$ on $[1,2)$; probability 0.36.</p></div>
<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="Triangular density (6.9.2): P(0.8 &lt; X &lt; 1.2) = 0.36"><line x1="44.0" y1="184.0" x2="444.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><path d="M204.0 184.0 L204.0 78.7 L204.7 78.2 L205.3 77.8 L206.0 77.3 L206.7 76.9 L207.3 76.5 L208.0 76.0 L208.7 75.6 L209.3 75.2 L210.0 74.7 L210.7 74.3 L211.3 73.8 L212.0 73.4 L212.7 73.0 L213.3 72.5 L214.0 72.1 L214.7 71.6 L215.3 71.2 L216.0 70.8 L216.7 70.3 L217.3 69.9 L218.0 69.4 L218.7 69.0 L219.3 68.6 L220.0 68.1 L220.7 67.7 L221.3 67.3 L222.0 66.8 L222.7 66.4 L223.3 65.9 L224.0 65.5 L224.7 65.1 L225.3 64.6 L226.0 64.2 L226.7 63.7 L227.3 63.3 L228.0 62.9 L228.7 62.4 L229.3 62.0 L230.0 61.5 L230.7 61.1 L231.3 60.7 L232.0 60.2 L232.7 59.8 L233.3 59.4 L234.0 58.9 L234.7 58.5 L235.3 58.0 L236.0 57.6 L236.7 57.2 L237.3 56.7 L238.0 56.3 L238.7 55.8 L239.3 55.4 L240.0 55.0 L240.7 54.5 L241.3 54.1 L242.0 53.7 L242.7 53.2 L243.3 52.8 L244.0 52.3 L244.7 52.8 L245.3 53.2 L246.0 53.7 L246.7 54.1 L247.3 54.5 L248.0 55.0 L248.7 55.4 L249.3 55.8 L250.0 56.3 L250.7 56.7 L251.3 57.2 L252.0 57.6 L252.7 58.0 L253.3 58.5 L254.0 58.9 L254.7 59.4 L255.3 59.8 L256.0 60.2 L256.7 60.7 L257.3 61.1 L258.0 61.5 L258.7 62.0 L259.3 62.4 L260.0 62.9 L260.7 63.3 L261.3 63.7 L262.0 64.2 L262.7 64.6 L263.3 65.1 L264.0 65.5 L264.7 65.9 L265.3 66.4 L266.0 66.8 L266.7 67.3 L267.3 67.7 L268.0 68.1 L268.7 68.6 L269.3 69.0 L270.0 69.4 L270.7 69.9 L271.3 70.3 L272.0 70.8 L272.7 71.2 L273.3 71.6 L274.0 72.1 L274.7 72.5 L275.3 73.0 L276.0 73.4 L276.7 73.8 L277.3 74.3 L278.0 74.7 L278.7 75.2 L279.3 75.6 L280.0 76.0 L280.7 76.5 L281.3 76.9 L282.0 77.3 L282.7 77.8 L283.3 78.2 L284.0 78.7 L284.0 184.0 Z" class="f-purple" stroke="none"/><path d="M44.0 184.0 L46.0 182.7 L48.0 181.4 L50.0 180.1 L52.0 178.7 L54.0 177.4 L56.0 176.1 L58.0 174.8 L60.0 173.5 L62.0 172.2 L64.0 170.8 L66.0 169.5 L68.0 168.2 L70.0 166.9 L72.0 165.6 L74.0 164.2 L76.0 162.9 L78.0 161.6 L80.0 160.3 L82.0 159.0 L84.0 157.7 L86.0 156.3 L88.0 155.0 L90.0 153.7 L92.0 152.4 L94.0 151.1 L96.0 149.8 L98.0 148.4 L100.0 147.1 L102.0 145.8 L104.0 144.5 L106.0 143.2 L108.0 141.9 L110.0 140.6 L112.0 139.2 L114.0 137.9 L116.0 136.6 L118.0 135.3 L120.0 134.0 L122.0 132.6 L124.0 131.3 L126.0 130.0 L128.0 128.7 L130.0 127.4 L132.0 126.1 L134.0 124.8 L136.0 123.4 L138.0 122.1 L140.0 120.8 L142.0 119.5 L144.0 118.2 L146.0 116.8 L148.0 115.5 L150.0 114.2 L152.0 112.9 L154.0 111.6 L156.0 110.3 L158.0 109.0 L160.0 107.6 L162.0 106.3 L164.0 105.0 L166.0 103.7 L168.0 102.4 L170.0 101.0 L172.0 99.7 L174.0 98.4 L176.0 97.1 L178.0 95.8 L180.0 94.5 L182.0 93.2 L184.0 91.8 L186.0 90.5 L188.0 89.2 L190.0 87.9 L192.0 86.6 L194.0 85.2 L196.0 83.9 L198.0 82.6 L200.0 81.3 L202.0 80.0 L204.0 78.7 L206.0 77.3 L208.0 76.0 L210.0 74.7 L212.0 73.4 L214.0 72.1 L216.0 70.8 L218.0 69.4 L220.0 68.1 L222.0 66.8 L224.0 65.5 L226.0 64.2 L228.0 62.9 L230.0 61.5 L232.0 60.2 L234.0 58.9 L236.0 57.6 L238.0 56.3 L240.0 55.0 L242.0 53.7 L244.0 52.3 L246.0 53.7 L248.0 55.0 L250.0 56.3 L252.0 57.6 L254.0 58.9 L256.0 60.2 L258.0 61.5 L260.0 62.9 L262.0 64.2 L264.0 65.5 L266.0 66.8 L268.0 68.1 L270.0 69.4 L272.0 70.8 L274.0 72.1 L276.0 73.4 L278.0 74.7 L280.0 76.0 L282.0 77.3 L284.0 78.7 L286.0 80.0 L288.0 81.3 L290.0 82.6 L292.0 83.9 L294.0 85.2 L296.0 86.6 L298.0 87.9 L300.0 89.2 L302.0 90.5 L304.0 91.8 L306.0 93.2 L308.0 94.5 L310.0 95.8 L312.0 97.1 L314.0 98.4 L316.0 99.7 L318.0 101.1 L320.0 102.4 L322.0 103.7 L324.0 105.0 L326.0 106.3 L328.0 107.6 L330.0 108.9 L332.0 110.3 L334.0 111.6 L336.0 112.9 L338.0 114.2 L340.0 115.5 L342.0 116.8 L344.0 118.2 L346.0 119.5 L348.0 120.8 L350.0 122.1 L352.0 123.4 L354.0 124.8 L356.0 126.1 L358.0 127.4 L360.0 128.7 L362.0 130.0 L364.0 131.3 L366.0 132.7 L368.0 134.0 L370.0 135.3 L372.0 136.6 L374.0 137.9 L376.0 139.2 L378.0 140.5 L380.0 141.9 L382.0 143.2 L384.0 144.5 L386.0 145.8 L388.0 147.1 L390.0 148.4 L392.0 149.8 L394.0 151.1 L396.0 152.4 L398.0 153.7 L400.0 155.0 L402.0 156.3 L404.0 157.7 L406.0 159.0 L408.0 160.3 L410.0 161.6 L412.0 162.9 L414.0 164.2 L416.0 165.6 L418.0 166.9 L420.0 168.2 L422.0 169.5 L424.0 170.8 L426.0 172.1 L428.0 173.5 L430.0 174.8 L432.0 176.1 L434.0 177.4 L436.0 178.7 L438.0 180.0 L440.0 181.4 L442.0 182.7 L444.0 184.0" class="s-purple" stroke-width="2.5" fill="none"/><line x1="44.0" y1="184.0" x2="44.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="44.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><line x1="204.0" y1="184.0" x2="204.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="204.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">0.8</text><line x1="244.0" y1="184.0" x2="244.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="244.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">1</text><line x1="284.0" y1="184.0" x2="284.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="284.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">1.2</text><line x1="444.0" y1="184.0" x2="444.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="444.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><line x1="40.0" y1="52.3" x2="44.0" y2="52.3" stroke="currentColor" stroke-width="1.5"/><text x="38.0" y="56.3" font-size="10" text-anchor="end" class="t-mute">1</text><text x="44.0" y="16.0" font-size="12" class="t-acc">Triangular density (6.9.2): P(0.8 &lt; X &lt; 1.2) = 0.36</text><text x="124.0" y="91.8" font-size="11" text-anchor="middle" class="t-purple">f = x</text><text x="368.0" y="91.8" font-size="11" text-anchor="middle" class="t-purple">f = 2 − x</text></svg>

<div class="wex"><p class="lab">Worked example 6 (from your class slides: given the CDF, find the pdf)</p>
<p class="q">$F(x)=0$ for $x\lt0$; $F(x)=x^2$ for $0\le x\lt\frac12$; $F(x)=1-\frac{3}{25}(3-x)^2$ for $\frac12\le x\lt3$; $F(x)=1$ for $x\ge3$. Find the pdf and $P(|X|\le1)$ using both the pdf and the CDF.</p>
<p class="sol">Solution</p>
<ol><li>Differentiate each piece: $f(x)=2x$ on $[0,\frac12)$, $f(x)=\frac{6}{25}(3-x)$ on $[\frac12,3)$, 0 elsewhere.</li>
<li>Using the CDF: $P(-1\le X\le1)=F(1)-F(-1)=\left[1-\frac{3}{25}(2)^2\right]-0=1-\frac{12}{25}=\frac{13}{25}$.</li>
<li>Using the pdf: $\int_0^{1/2}2x\,dx+\int_{1/2}^{1}\frac{6}{25}(3-x)dx=\frac14+\frac{6}{25}\left[3x-\frac{x^2}{2}\right]_{1/2}^{1}=\frac14+\frac{6}{25}\left(\frac52-\frac{11}{8}\right)=\frac14+\frac{6}{25}\cdot\frac98=\frac14+\frac{27}{100}=\frac{52}{100}$.</li></ol>
<p class="ans">Answer: $P(|X|\le1)=13/25=0.52$ both ways.</p></div>

<div class="wex"><p class="lab">Worked example 7 (from your problem set, 6.6.4: shelf life)</p>
<p class="q">The shelf life $X$ (hours) of a packaged food has pdf $f(x)=\dfrac{20000}{(x+100)^3}$ for $x\gt0$. Find the probability that a package lasts (a) at least 200 hours, (b) at most 100 hours, (c) between 80 and 120 hours.</p>
<p class="sol">Solution</p>
<ol><li>Antiderivative: $\int\frac{20000}{(x+100)^3}dx=-\frac{10000}{(x+100)^2}$. So $P(a\lt X\lt b)=10000\left[\frac1{(a+100)^2}-\frac1{(b+100)^2}\right]$.</li>
<li>(a) $P(X\ge200)=\frac{10000}{300^2}=\frac19\approx0.1111$.</li>
<li>(b) $P(X\le100)=10000\left(\frac1{100^2}-\frac1{200^2}\right)=1-\frac14=\frac34$.</li>
<li>(c) $P(80\lt X\lt120)=10000\left(\frac1{180^2}-\frac1{220^2}\right)=10000\left(\frac1{32400}-\frac1{48400}\right)=0.30864-0.20661=0.1020$.</li></ol>
<p class="ans">Answer: 1/9, 3/4, 0.1020.</p></div>
<div class="box danger"><p class="t">Problem-set check</p><p>The problem set gets 0.1049 for part (c) because it uses $180^2=32100$. The correct square is 32400, giving 0.1020.</p></div>

<div class="wex"><p class="lab">Worked example 8 (from your class slides: quick probability calculations)</p>
<p class="q">(a) $f(x)=k(1+x)$ for $2\lt x\lt5$: find $k$, $P(X\gt4)$ and $P(3\lt X\lt4)$. (b) $f(x)=\frac14$ for $|x|\lt2$: find $P(X\lt1)$, $P(|X|\gt1)$, $P(2X+3\gt5)$. (c) $f(x)=4x^3$ on $(0,1]$: find $P(X\le\frac23\mid X\gt\frac13)$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $k\left[x+\frac{x^2}{2}\right]_2^5=k(17.5-4)=\frac{27k}{2}=1\Rightarrow k=\frac2{27}$. $P(X\gt4)=\frac2{27}(17.5-12)=\frac{11}{27}$; $P(3\lt X\lt4)=\frac2{27}(12-7.5)=\frac{9}{27}=\frac13$.</li>
<li>(b) $P(X\lt1)=\frac{1-(-2)}{4}=\frac34$; $P(|X|\gt1)=1-\frac{2}{4}=\frac12$; $2X+3\gt5\iff X\gt1$, so $\frac{2-1}{4}=\frac14$.</li>
<li>(c) $F(x)=x^4$. $\dfrac{P(\frac13\lt X\le\frac23)}{P(X\gt\frac13)}=\dfrac{\frac{16}{81}-\frac1{81}}{1-\frac1{81}}=\dfrac{15}{80}=\dfrac3{16}$.</li></ol>
<p class="ans">Answer: (a) 2/27, 11/27, 1/3; (b) 3/4, 1/2, 1/4; (c) 3/16.</p></div>

<h2>5. More examples from your problem set and slides</h2>
<div class="wex"><p class="lab">Worked example 9 (from your problem set, 6.6.2 and 6.6.5)</p>
<p class="q">(a) $f(x)=ae^{-3x}$ for $x\gt0$: find $a$ and $P(2\lt X\lt3)$. (b) $f(x)=\frac16$ for $-3\lt x\lt3$: find $P(|X|\gt1)$ and $P(3X+2\gt5)$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $\int_0^\infty ae^{-3x}dx=\frac a3=1\Rightarrow a=3$.</li>
<li>$P(2\lt X\lt3)=\left[-e^{-3x}\right]_2^3=e^{-6}-e^{-9}\approx0.002355$.</li>
<li>(b) $P(|X|\le1)=\frac{1-(-1)}{6}=\frac13$, so $P(|X|\gt1)=\frac23$.</li>
<li>$3X+2\gt5\iff X\gt1$: $P=\frac{3-1}{6}=\frac13$.</li></ol>
<p class="ans">Answer: $a=3$, $e^{-6}-e^{-9}\approx0.00236$; $\frac23$, $\frac13$.</p></div>

<div class="wex"><p class="lab">Worked example 10 (from your problem set, 6.9.3: starting from the CDF)</p>
<p class="q">$F(x)=1-\dfrac{9}{x^2}$ for $x\ge3$ and $0$ otherwise. Find $P(X\le5)$, $P(X\gt8)$, the pdf, the median and the mean. Does the variance exist?</p>
<p class="sol">Solution</p>
<ol><li>$P(X\le5)=F(5)=1-\frac9{25}=\frac{16}{25}$; $P(X\gt8)=1-F(8)=\frac9{64}$.</li>
<li>$f(x)=F'(x)=\frac{18}{x^3}$ for $x\ge3$.</li>
<li>Median: $1-\frac{9}{m^2}=\frac12\Rightarrow m^2=18$, $m=3\sqrt2\approx4.2426$.</li>
<li>Mean: $\int_3^\infty x\cdot\frac{18}{x^3}dx=18\left[-\frac1x\right]_3^\infty=6$.</li>
<li>$E(X^2)=\int_3^\infty\frac{18}{x}dx=\infty$, so the variance does not exist (heavy right tail).</li></ol>
<p class="ans">Answer: $16/25$, $9/64$, $f=18/x^3$, median $\approx4.24$, mean 6, no finite variance.</p></div>

<div class="wex"><p class="lab">Worked example 11 (from your class slides: mean and variance of $(x+1)/2$)</p>
<p class="q">$f(x)=\dfrac{x+1}{2}$ for $-1\lt x\lt1$. Find the mean and variance.</p>
<p class="sol">Solution</p>
<ol><li>$E(X)=\frac12\int_{-1}^{1}(x^2+x)dx=\frac12\left(\frac23+0\right)=\frac13$.</li>
<li>$E(X^2)=\frac12\int_{-1}^{1}(x^3+x^2)dx=\frac12\left(0+\frac23\right)=\frac13$.</li>
<li>$\operatorname{Var}(X)=\frac13-\frac19=\frac29$.</li></ol>
<p class="ans">Answer: mean $1/3$, variance $2/9$ (matches your slide).</p></div>

<div class="box tip"><p class="t">Exam tip</p><p>Odd and even functions save time on symmetric intervals: $\int_{-a}^{a}(\text{odd})\,dx=0$ and $\int_{-a}^{a}(\text{even})\,dx=2\int_0^a$. Use it only when the integral converges (the Cauchy trap above).</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Integrating over the wrong range. Outside the given interval $f(x)=0$; split piecewise densities at every break point.</li>
<li>Thinking $f(a)$ is $P(X=a)$. For continuous variables $P(X=a)=0$.</li>
<li>Rejecting a pdf because $f(x)\gt1$ somewhere. Only the total area must be 1.</li>
<li>Forgetting that the CDF must be stated for all $x$: write the "0 for $x\lt a$" and "1 for $x\gt b$" pieces too.</li>
<li>For a piecewise density, starting the second piece of the CDF at 0. It must start from the area already collected (e.g. $\frac12$ at $x=1$ for the triangle).</li>
<li>Reporting $E(X)$ for a heavy-tailed density without checking convergence.</li>
</ul></div>
<details class="ans"><summary>Try yourself: f(x) = 3x² on (0, 1). Find P(X &gt; 1/2) and the mean.</summary>
<p>$F(x)=x^3$, so $P(X\gt\frac12)=1-\frac18=\frac78$. $E(X)=\int_0^13x^3dx=\frac34$.</p></details>
<details class="ans"><summary>Try yourself: is f(x) = 6x(1 − x) on (0, 1) a pdf? Find its mode.</summary>
<p>$\int_0^16x(1-x)dx=6\left(\frac12-\frac13\right)=1$ and $f\ge0$: yes. $f'(x)=6-12x=0$ at $x=\frac12$, the mode (also mean and median by symmetry).</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">pdf conditions</div><div class="bk">$f(x)\ge0$ and $\int_{-\infty}^{\infty}f(x)\,dx=1$</div></div>
<div class="flip"><div class="fr">$P(a\lt X\lt b)$</div><div class="bk">$\int_a^bf(x)\,dx=F(b)-F(a)$</div></div>
<div class="flip"><div class="fr">pdf from CDF</div><div class="bk">$f(x)=F'(x)$</div></div>
<div class="flip"><div class="fr">$P(X=a)$ for continuous X</div><div class="bk">0, so endpoints do not matter</div></div>
<div class="flip"><div class="fr">Median</div><div class="bk">Solve $F(m)=\frac12$</div></div>
<div class="flip"><div class="fr">Mode</div><div class="bk">Value where $f(x)$ is largest</div></div>
<div class="flip"><div class="fr">Can $f(x)\gt1$?</div><div class="bk">Yes. Only the total area must be 1.</div></div>
<div class="flip"><div class="fr">Mean exists only if</div><div class="bk">$\int|x|f(x)\,dx\lt\infty$ (Cauchy fails)</div></div>
</div>
`,
  quiz: [
    {q: String.raw`$f(x)=kx$ on $0\lt x\lt2$ is a pdf when $k$ is`, o: ['1/2', '1/4', '2', '1'], a: 0, w: String.raw`$\int_0^2 kx\,dx=2k=1$, so $k=\frac12$. $\frac14$ would come from integrating $kx^2$ or forgetting the 1/2 in $x^2/2$.`},
    {q: 'For a continuous random variable, P(X = 3) is', o: ['f(3)', 'F(3)', '0', '1 − F(3)'], a: 2, w: 'A single point has zero area under the density. f(3) is a density height, F(3) = P(X ≤ 3) and 1 − F(3) = P(X > 3).'},
    {q: String.raw`If $F(x)=x^2$ on $[0,1]$, the pdf is`, o: ['x³/3', '2x', 'x²', '2'], a: 1, w: 'f = F′ = 2x. x³/3 integrates instead of differentiating.'},
    {q: String.raw`For $f(x)=2x$ on $(0,1)$, $E(X)$ is`, o: ['1/2', '2/3', '1/3', '1'], a: 1, w: String.raw`$\int_0^1 x\cdot2x\,dx=2/3$. 1/2 is the midpoint of the range, which is the mean only for a symmetric density.`},
    {q: String.raw`For $f(x)=2x$ on $(0,1)$, the median $m$ satisfies`, o: ['m = 1/2', 'm² = 1/2', 'm = 2/3', '2m = 1/2'], a: 1, w: String.raw`$F(m)=m^2=\tfrac12$, so $m=1/\sqrt2\approx0.7071$. 2/3 is the mean; 2m = 1/2 sets the density, not the area, to 1/2.`},
    {q: 'A function with f(x) = 3 on (0, 1/3) and 0 elsewhere is', o: ['not a pdf because f > 1', 'a valid pdf', 'a pmf', 'a CDF'], a: 1, w: 'It is non-negative and the area is 3 × 1/3 = 1. A density may exceed 1; only probabilities (areas) cannot.'},
    {q: String.raw`$f(x)=ae^{-3x}$ for $x\gt0$ (problem set 6.6.2). Then $a$ is`, o: ['1/3', '3', '1', 'e³'], a: 1, w: String.raw`$\int_0^\infty ae^{-3x}dx=a/3=1$, so $a=3$.`},
    {q: String.raw`For a continuous X, $P(2\le X\le5)$ and $P(2\lt X\lt5)$ are`, o: ['equal', 'different by f(2) + f(5)', 'different by F(5) − F(2)', 'equal only for symmetric densities'], a: 0, w: 'Endpoints have probability 0 for a continuous variable, so ≤ and < give the same answer. This is not true for discrete variables.'},
    {q: String.raw`$f(x)=\frac16$ on $(-3,3)$. $P(|X|\gt1)$ is`, o: ['1/3', '2/3', '1/6', '5/6'], a: 1, w: String.raw`$P(|X|\le1)=\frac{2}{6}=\frac13$, so $P(|X|\gt1)=\frac23$.`},
    {q: String.raw`$F(x)=1-\frac{9}{x^2}$ for $x\ge3$. $P(X\gt8)$ is`, o: ['9/64', '55/64', '1/8', '9/8'], a: 0, w: String.raw`$1-F(8)=\frac9{64}$. 55/64 is $F(8)=P(X\le8)$.`},
    {q: 'For the density x e^(−x), x > 0, which ordering is correct?', o: ['mean < median < mode', 'mode < median < mean', 'mode = median = mean', 'median < mode < mean'], a: 1, w: 'Right-skewed: mode 1, median ≈ 1.678, mean 2. The long right tail pulls the mean furthest right.'},
    {q: String.raw`The Cauchy density $\frac{1}{\pi(1+x^2)}$ has`, o: ['mean 0', 'mean 1', 'no mean', 'variance 1'], a: 2, w: String.raw`$\int|x|f(x)\,dx$ diverges, so E(X) does not exist (the slide's "0 by oddness" is wrong). Its median and mode are 0.`},
    {q: String.raw`If $f(x)=\frac{x+1}{2}$ on $(-1,1)$, then $E(X)$ is`, o: ['0', '1/3', '1/2', '2/9'], a: 1, w: String.raw`$\frac12\int_{-1}^1(x^2+x)dx=\frac12\cdot\frac23=\frac13$. 2/9 is the variance.`},
    {q: 'To find the mode of a continuous random variable you', o: ['solve F(m) = 1/2', 'maximise f(x)', 'compute ∫ x f(x) dx', 'find where F(x) = 1'], a: 1, w: 'The mode is where the density peaks (f′ = 0, f″ < 0, or at an endpoint). F(m) = 1/2 gives the median; the integral gives the mean.'}
  ],
  exam: [
    {q: 'The pdf of X is f(x) = k(1 − x²) for 0 < x < 1 and 0 otherwise. Find k, the CDF, P(X < 1/2), the mean and the variance.', m: 10, ans: String.raw`
<p>$\int_0^1 k(1-x^2)dx=k\left(1-\tfrac13\right)=\tfrac{2k}{3}=1\Rightarrow k=\tfrac32$.</p>
<p>CDF: $F(x)=0$ for $x\lt0$; $F(x)=\tfrac32\left(x-\tfrac{x^3}{3}\right)$ for $0\le x\le1$; $F(x)=1$ for $x\gt1$.</p>
<p>$P(X\lt\tfrac12)=\tfrac32\left(\tfrac12-\tfrac1{24}\right)=\tfrac32\cdot\tfrac{11}{24}=\tfrac{11}{16}=0.6875$.</p>
<p>$E(X)=\tfrac32\int_0^1(x-x^3)dx=\tfrac32\left(\tfrac12-\tfrac14\right)=\tfrac38=0.375$.</p>
<p>$E(X^2)=\tfrac32\int_0^1(x^2-x^4)dx=\tfrac32\cdot\tfrac{2}{15}=\tfrac15$.</p>
<p>$\operatorname{Var}(X)=\tfrac15-\tfrac{9}{64}=\tfrac{19}{320}\approx0.0594$.</p>`},
    {q: 'A continuous random variable has pdf f(x) = kx for 0 ≤ x < 1, f(x) = k for 1 ≤ x < 2, f(x) = k(3 − x) for 2 ≤ x ≤ 3, and 0 elsewhere. Find k, the CDF, the mean and the variance.', m: 10, ans: String.raw`
<p><b>k:</b> areas $\tfrac k2+k+\tfrac k2=2k=1\Rightarrow k=\tfrac12$.</p>
<p><b>CDF:</b></p>
<ul><li>$x\lt0$: $F=0$.</li>
<li>$0\le x\lt1$: $F=\tfrac{x^2}{4}$.</li>
<li>$1\le x\lt2$: $F=\tfrac14+\tfrac{x-1}{2}=\tfrac x2-\tfrac14$.</li>
<li>$2\le x\le3$: $F=\tfrac34+\int_2^x\tfrac{3-t}{2}dt=-\tfrac{x^2}{4}+\tfrac{3x}{2}-\tfrac54$.</li>
<li>$x\gt3$: $F=1$. (Check $F(3)=-\tfrac94+\tfrac92-\tfrac54=1$.)</li></ul>
<p><b>Mean:</b> the density is symmetric about $x=1.5$, so $E(X)=1.5$.</p>
<p><b>Variance:</b> $E(X^2)=\int_0^1\tfrac{x^3}{2}dx+\int_1^2\tfrac{x^2}{2}dx+\int_2^3\tfrac{x^2(3-x)}{2}dx=\tfrac18+\tfrac76+\tfrac{11}{8}=\tfrac83$.</p>
<p>$\operatorname{Var}(X)=\tfrac83-\tfrac94=\tfrac{5}{12}\approx0.4167$.</p>`},
    {q: 'The time X (in seconds) for a request to be served has pdf $f(x)=2xe^{-x^2}$, $x>0$. Show that f is a pdf, find the CDF, P(X > 1), the median, the mean and the variance.', m: 10, ans: String.raw`
<p><b>pdf:</b> $f\ge0$ and with $u=x^2$, $\int_0^\infty 2xe^{-x^2}dx=\int_0^\infty e^{-u}du=1$.</p>
<p><b>CDF:</b> $F(x)=\int_0^x 2te^{-t^2}dt=1-e^{-x^2}$ for $x\ge0$, 0 otherwise.</p>
<p>$P(X\gt1)=e^{-1}\approx0.3679$.</p>
<p><b>Median:</b> $1-e^{-m^2}=\tfrac12\Rightarrow m=\sqrt{\ln2}\approx0.8326$ s.</p>
<p><b>Mean:</b> $E(X)=\int_0^\infty 2x^2e^{-x^2}dx=2\cdot\tfrac{\sqrt\pi}{4}=\tfrac{\sqrt\pi}{2}\approx0.8862$ s (using $\int_0^\infty x^2e^{-x^2}dx=\tfrac{\sqrt\pi}{4}$).</p>
<p><b>Variance:</b> $E(X^2)=\int_0^\infty 2x^3e^{-x^2}dx=\int_0^\infty ue^{-u}du=1$, so $\operatorname{Var}(X)=1-\tfrac{\pi}{4}\approx0.2146$.</p>`},
    {q: 'From your problem set (6.9.1 and 6.6.6). (a) The pdf of X is f(x) = K/√x for 0 < x < 4 and 0 elsewhere. Find K, the CDF F(x), P(X < 1/2) and P(X > 1) using F(x). (b) X has pdf f(x) = 3x² on (0, 1). Find a and b such that P(X ≤ a) = P(X > a) and P(X > b) = 0.05.', m: 10, ans: String.raw`
<p><b>(a)</b> $\int_0^4Kx^{-1/2}dx=K\left[2\sqrt x\right]_0^4=4K=1\Rightarrow K=\frac14$.</p>
<p>$F(x)=0$ for $x\lt0$; $F(x)=\int_0^x\frac{1}{4\sqrt t}dt=\frac{\sqrt x}{2}$ for $0\le x\lt4$; $F(x)=1$ for $x\ge4$.</p>
<p>$P(X\lt\frac12)=F(\frac12)=\frac{1}{2\sqrt2}\approx0.3536$ (a single point has probability 0, so $\lt$ and $\le$ agree). $P(X\gt1)=1-F(1)=1-\frac12=\frac12$.</p>
<p><b>(b)</b> $F(x)=x^3$ on $[0,1]$. $P(X\le a)=P(X\gt a)$ means $F(a)=\frac12$: $a^3=\frac12$, $a=\left(\frac12\right)^{1/3}\approx0.7937$ (the median).</p>
<p>$P(X\gt b)=1-b^3=0.05\Rightarrow b^3=0.95$, $b=0.95^{1/3}\approx0.9830$.</p>`},
    {q: 'From your problem set (6.9.3). The distribution function of X is F(x) = 1 − 9/x² for x ≥ 3 and 0 otherwise. Find P(X ≤ 5), P(X > 8), the pdf, the median and E(X). Show that Var(X) is not finite.', m: 10, ans: String.raw`
<p>$P(X\le5)=1-\frac9{25}=\frac{16}{25}=0.64$; $P(X\gt8)=\frac9{64}\approx0.1406$.</p>
<p>pdf: $f(x)=\frac{d}{dx}\left(1-9x^{-2}\right)=18x^{-3}$ for $x\ge3$, 0 otherwise. (Check: $\int_3^\infty18x^{-3}dx=9\cdot\frac19=1$.)</p>
<p>Median: $1-\frac9{m^2}=\frac12\Rightarrow m=\sqrt{18}=3\sqrt2\approx4.2426$.</p>
<p>$E(X)=\int_3^\infty18x^{-2}dx=\frac{18}{3}=6$.</p>
<p>$E(X^2)=\int_3^\infty\frac{18}{x}dx=18\left[\ln x\right]_3^\infty=\infty$, so the variance is infinite.</p>`},
    {q: 'The pdf of the lifetime X (in hundreds of hours) of a component is f(x) = x e^{−x} for x > 0. Find the CDF, the mode, the mean and the variance, and show that the median lies between 1.6 and 1.7.', m: 8, ans: String.raw`
<p>CDF: $F(x)=\int_0^xte^{-t}dt=1-(1+x)e^{-x}$ for $x\ge0$ (integration by parts).</p>
<p>Mode: $f'(x)=e^{-x}(1-x)=0\Rightarrow x=1$, a maximum.</p>
<p>Mean: $\int_0^\infty x^2e^{-x}dx=2!=2$. $E(X^2)=\int_0^\infty x^3e^{-x}dx=3!=6$; $\operatorname{Var}(X)=6-4=2$.</p>
<p>Median: $F(1.6)=1-2.6e^{-1.6}\approx0.4751\lt0.5$ and $F(1.7)=1-2.7e^{-1.7}\approx0.5068\gt0.5$, so $1.6\lt m\lt1.7$ (more precisely $m\approx1.678$).</p>`},
    {q: 'From your class slides. A continuous random variable X has pdf f(x) = k(1 + x) for 2 < x < 5 and 0 otherwise. Find k, P(X < 4), P(3 < X < 4), the mean and the median.', m: 8, ans: String.raw`
<p>$k\left[x+\frac{x^2}{2}\right]_2^5=k(17.5-4)=13.5k=1\Rightarrow k=\frac2{27}$.</p>
<p>$F(x)=\frac2{27}\left(x+\frac{x^2}{2}-4\right)=\frac{x^2+2x-8}{27}$ on $[2,5]$.</p>
<p>$P(X\lt4)=F(4)=\frac{16}{27}$; $P(3\lt X\lt4)=\frac{16-7}{27}=\frac13$.</p>
<p>Mean: $\frac2{27}\int_2^5(x+x^2)dx=\frac2{27}\left(\frac{21}{2}+39\right)=\frac2{27}\cdot\frac{99}{2}=\frac{11}{3}\approx3.6667$.</p>
<p>Median: $m^2+2m-8=13.5\Rightarrow m^2+2m-21.5=0\Rightarrow m=-1+\sqrt{22.5}\approx3.7434$.</p>`}
  ]
});


COURSE.lessons.push({
  id: 'm1-6',
  mod: 1,
  title: 'Expectation, variance and moments (with the MGF)',
  min: 35,
  html: String.raw`
<p class="lead">Expectation is a linear operator, and that one fact gives quick answers for shifted and scaled variables such as delays converted to other units. Moments describe a distribution's centre, spread and shape; the moment generating function produces them all.</p>

<h2>1. Expectation of a function</h2>
<div class="box def"><p class="t">Expectation of g(X)</p>
$$E[g(X)]=\sum_x g(x)\,p(x)\ \ \text{(discrete)},\qquad E[g(X)]=\int_{-\infty}^{\infty}g(x)\,f(x)\,dx\ \ \text{(continuous)}$$</div>

<h2>2. Properties</h2>
<div class="box formula"><p class="t">Rules for E and Var</p>
<ul>
<li>$E(c)=c$, $E(aX+b)=aE(X)+b$.</li>
<li>$E(X+Y)=E(X)+E(Y)$ always (independence not needed).</li>
<li>$E(XY)=E(X)E(Y)$ if $X,Y$ are independent.</li>
<li>$\operatorname{Var}(c)=0$, $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$ (adding a constant does not change spread).</li>
<li>$\operatorname{Var}(X\pm Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$ if $X,Y$ are independent (note: plus in both cases).</li>
<li>Standardised variable $Z=\dfrac{X-\mu}{\sigma}$ has $E(Z)=0$, $\operatorname{Var}(Z)=1$.</li>
</ul></div>
<svg class="fig" viewBox="0 0 470 212" role="img" aria-label="Bar charts of X and of T = 20 + 5X with mean and one SD marked"><text x="10.0" y="16.0" font-size="12" class="t-acc">T = 20 + 5X: +20 moves the mean, ×5 stretches the spread</text><line x1="15.0" y1="140.0" x2="215.0" y2="140.0" stroke="currentColor" stroke-width="1.5"/><rect x="13.0" y="52.5" width="24.0" height="87.5" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="25.0" y="48.5" font-size="10" text-anchor="middle" class="t-mute">0.7</text><rect x="103.0" y="115.0" width="24.0" height="25.0" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="115.0" y="111.0" font-size="10" text-anchor="middle" class="t-mute">0.2</text><rect x="193.0" y="127.5" width="24.0" height="12.5" rx="0" class="s-blue f-blue" stroke-width="1.5"/><text x="205.0" y="123.5" font-size="10" text-anchor="middle" class="t-mute">0.1</text><text x="25.0" y="154.0" font-size="10" text-anchor="middle" fill="currentColor">0</text><text x="115.0" y="154.0" font-size="10" text-anchor="middle" fill="currentColor">1</text><text x="205.0" y="154.0" font-size="10" text-anchor="middle" fill="currentColor">2</text><circle cx="61.0" cy="164" r="4" class="d-red"/><line x1="1.3" y1="164.0" x2="120.7" y2="164.0" class="s-red" stroke-width="2"/><text x="115.0" y="184.0" font-size="11" text-anchor="middle" class="t-blue" font-weight="600">X = retransmissions</text><text x="115.0" y="198.0" font-size="10" text-anchor="middle" class="t-red">mean 0.4, SD 0.663 </text><line x1="255.0" y1="140.0" x2="455.0" y2="140.0" stroke="currentColor" stroke-width="1.5"/><rect x="253.0" y="52.5" width="24.0" height="87.5" rx="0" class="s-purple f-purple" stroke-width="1.5"/><text x="265.0" y="48.5" font-size="10" text-anchor="middle" class="t-mute">0.7</text><rect x="343.0" y="115.0" width="24.0" height="25.0" rx="0" class="s-purple f-purple" stroke-width="1.5"/><text x="355.0" y="111.0" font-size="10" text-anchor="middle" class="t-mute">0.2</text><rect x="433.0" y="127.5" width="24.0" height="12.5" rx="0" class="s-purple f-purple" stroke-width="1.5"/><text x="445.0" y="123.5" font-size="10" text-anchor="middle" class="t-mute">0.1</text><text x="265.0" y="154.0" font-size="10" text-anchor="middle" fill="currentColor">20</text><text x="355.0" y="154.0" font-size="10" text-anchor="middle" fill="currentColor">25</text><text x="445.0" y="154.0" font-size="10" text-anchor="middle" fill="currentColor">30</text><circle cx="301.0" cy="164" r="4" class="d-red"/><line x1="241.3" y1="164.0" x2="360.7" y2="164.0" class="s-red" stroke-width="2"/><text x="355.0" y="184.0" font-size="11" text-anchor="middle" class="t-purple" font-weight="600">T = 20 + 5X (ms)</text><text x="355.0" y="198.0" font-size="10" text-anchor="middle" class="t-red">mean 22, SD 3.32 ms</text><text x="228.0" y="95.0" font-size="12" text-anchor="middle" class="t-acc" font-weight="600">×5, +20</text><line x1="218.0" y1="104.0" x2="240.0" y2="104.0" class="s-acc" stroke-width="2"/><path d="M240 99 L248 104 L240 109 Z" class="d-acc"/></svg>
<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="Same mean 5, different variance: variance measures spread"><line x1="44.0" y1="184.0" x2="444.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><path d="M44.0 184.0 L46.0 184.0 L48.0 184.0 L50.0 184.0 L52.0 184.0 L54.0 184.0 L56.0 184.0 L58.0 184.0 L60.0 184.0 L62.0 184.0 L64.0 184.0 L66.0 184.0 L68.0 184.0 L70.0 184.0 L72.0 184.0 L74.0 184.0 L76.0 184.0 L78.0 184.0 L80.0 184.0 L82.0 184.0 L84.0 184.0 L86.0 183.9 L88.0 183.9 L90.0 183.9 L92.0 183.9 L94.0 183.9 L96.0 183.9 L98.0 183.8 L100.0 183.8 L102.0 183.7 L104.0 183.7 L106.0 183.6 L108.0 183.6 L110.0 183.5 L112.0 183.4 L114.0 183.3 L116.0 183.2 L118.0 183.0 L120.0 182.9 L122.0 182.7 L124.0 182.5 L126.0 182.2 L128.0 182.0 L130.0 181.6 L132.0 181.3 L134.0 180.9 L136.0 180.4 L138.0 179.9 L140.0 179.3 L142.0 178.7 L144.0 178.0 L146.0 177.2 L148.0 176.3 L150.0 175.3 L152.0 174.3 L154.0 173.1 L156.0 171.8 L158.0 170.4 L160.0 168.9 L162.0 167.2 L164.0 165.5 L166.0 163.5 L168.0 161.5 L170.0 159.2 L172.0 156.9 L174.0 154.4 L176.0 151.7 L178.0 148.9 L180.0 145.9 L182.0 142.8 L184.0 139.5 L186.0 136.1 L188.0 132.6 L190.0 128.9 L192.0 125.1 L194.0 121.3 L196.0 117.3 L198.0 113.3 L200.0 109.2 L202.0 105.0 L204.0 100.9 L206.0 96.7 L208.0 92.6 L210.0 88.5 L212.0 84.5 L214.0 80.6 L216.0 76.7 L218.0 73.1 L220.0 69.5 L222.0 66.2 L224.0 63.1 L226.0 60.2 L228.0 57.5 L230.0 55.1 L232.0 53.0 L234.0 51.2 L236.0 49.7 L238.0 48.5 L240.0 47.7 L242.0 47.1 L244.0 47.0 L246.0 47.1 L248.0 47.7 L250.0 48.5 L252.0 49.7 L254.0 51.2 L256.0 53.0 L258.0 55.1 L260.0 57.5 L262.0 60.2 L264.0 63.1 L266.0 66.2 L268.0 69.5 L270.0 73.1 L272.0 76.7 L274.0 80.6 L276.0 84.5 L278.0 88.5 L280.0 92.6 L282.0 96.7 L284.0 100.9 L286.0 105.0 L288.0 109.2 L290.0 113.3 L292.0 117.3 L294.0 121.3 L296.0 125.1 L298.0 128.9 L300.0 132.6 L302.0 136.1 L304.0 139.5 L306.0 142.8 L308.0 145.9 L310.0 148.9 L312.0 151.7 L314.0 154.4 L316.0 156.9 L318.0 159.2 L320.0 161.5 L322.0 163.5 L324.0 165.5 L326.0 167.2 L328.0 168.9 L330.0 170.4 L332.0 171.8 L334.0 173.1 L336.0 174.3 L338.0 175.3 L340.0 176.3 L342.0 177.2 L344.0 178.0 L346.0 178.7 L348.0 179.3 L350.0 179.9 L352.0 180.4 L354.0 180.9 L356.0 181.3 L358.0 181.6 L360.0 182.0 L362.0 182.2 L364.0 182.5 L366.0 182.7 L368.0 182.9 L370.0 183.0 L372.0 183.2 L374.0 183.3 L376.0 183.4 L378.0 183.5 L380.0 183.6 L382.0 183.6 L384.0 183.7 L386.0 183.7 L388.0 183.8 L390.0 183.8 L392.0 183.9 L394.0 183.9 L396.0 183.9 L398.0 183.9 L400.0 183.9 L402.0 183.9 L404.0 184.0 L406.0 184.0 L408.0 184.0 L410.0 184.0 L412.0 184.0 L414.0 184.0 L416.0 184.0 L418.0 184.0 L420.0 184.0 L422.0 184.0 L424.0 184.0 L426.0 184.0 L428.0 184.0 L430.0 184.0 L432.0 184.0 L434.0 184.0 L436.0 184.0 L438.0 184.0 L440.0 184.0 L442.0 184.0 L444.0 184.0" class="s-blue" stroke-width="2.5" fill="none"/><line x1="44.0" y1="184.0" x2="44.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="44.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><line x1="124.0" y1="184.0" x2="124.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="124.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><line x1="204.0" y1="184.0" x2="204.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="204.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">4</text><line x1="244.0" y1="184.0" x2="244.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="244.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">5</text><line x1="284.0" y1="184.0" x2="284.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="284.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">6</text><line x1="364.0" y1="184.0" x2="364.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="364.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">8</text><line x1="444.0" y1="184.0" x2="444.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="444.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">10</text><line x1="244.0" y1="26.0" x2="244.0" y2="184.0" class="s-gray" stroke-width="1.2" stroke-dasharray="4 3"/><text x="248.0" y="38.0" font-size="11" class="t-gray">mean 5</text><text x="44.0" y="16.0" font-size="12" class="t-acc">Same mean 5, different variance: variance measures spread</text><path d="M44.0 181.0 L46.0 180.8 L48.0 180.6 L50.0 180.4 L52.0 180.2 L54.0 179.9 L56.0 179.7 L58.0 179.4 L60.0 179.1 L62.0 178.8 L64.0 178.5 L66.0 178.2 L68.0 177.9 L70.0 177.6 L72.0 177.2 L74.0 176.8 L76.0 176.4 L78.0 176.0 L80.0 175.6 L82.0 175.2 L84.0 174.7 L86.0 174.3 L88.0 173.8 L90.0 173.3 L92.0 172.7 L94.0 172.2 L96.0 171.6 L98.0 171.0 L100.0 170.4 L102.0 169.8 L104.0 169.2 L106.0 168.5 L108.0 167.8 L110.0 167.2 L112.0 166.4 L114.0 165.7 L116.0 165.0 L118.0 164.2 L120.0 163.4 L122.0 162.6 L124.0 161.8 L126.0 160.9 L128.0 160.1 L130.0 159.2 L132.0 158.3 L134.0 157.4 L136.0 156.5 L138.0 155.5 L140.0 154.6 L142.0 153.6 L144.0 152.6 L146.0 151.6 L148.0 150.7 L150.0 149.6 L152.0 148.6 L154.0 147.6 L156.0 146.6 L158.0 145.6 L160.0 144.5 L162.0 143.5 L164.0 142.4 L166.0 141.4 L168.0 140.4 L170.0 139.3 L172.0 138.3 L174.0 137.3 L176.0 136.3 L178.0 135.2 L180.0 134.2 L182.0 133.3 L184.0 132.3 L186.0 131.3 L188.0 130.4 L190.0 129.4 L192.0 128.5 L194.0 127.6 L196.0 126.8 L198.0 125.9 L200.0 125.1 L202.0 124.3 L204.0 123.5 L206.0 122.8 L208.0 122.1 L210.0 121.4 L212.0 120.8 L214.0 120.1 L216.0 119.6 L218.0 119.0 L220.0 118.5 L222.0 118.0 L224.0 117.6 L226.0 117.2 L228.0 116.8 L230.0 116.5 L232.0 116.3 L234.0 116.0 L236.0 115.8 L238.0 115.7 L240.0 115.6 L242.0 115.5 L244.0 115.5 L246.0 115.5 L248.0 115.6 L250.0 115.7 L252.0 115.8 L254.0 116.0 L256.0 116.3 L258.0 116.5 L260.0 116.8 L262.0 117.2 L264.0 117.6 L266.0 118.0 L268.0 118.5 L270.0 119.0 L272.0 119.6 L274.0 120.1 L276.0 120.8 L278.0 121.4 L280.0 122.1 L282.0 122.8 L284.0 123.5 L286.0 124.3 L288.0 125.1 L290.0 125.9 L292.0 126.8 L294.0 127.6 L296.0 128.5 L298.0 129.4 L300.0 130.4 L302.0 131.3 L304.0 132.3 L306.0 133.3 L308.0 134.2 L310.0 135.2 L312.0 136.3 L314.0 137.3 L316.0 138.3 L318.0 139.3 L320.0 140.4 L322.0 141.4 L324.0 142.4 L326.0 143.5 L328.0 144.5 L330.0 145.6 L332.0 146.6 L334.0 147.6 L336.0 148.6 L338.0 149.6 L340.0 150.7 L342.0 151.6 L344.0 152.6 L346.0 153.6 L348.0 154.6 L350.0 155.5 L352.0 156.5 L354.0 157.4 L356.0 158.3 L358.0 159.2 L360.0 160.1 L362.0 160.9 L364.0 161.8 L366.0 162.6 L368.0 163.4 L370.0 164.2 L372.0 165.0 L374.0 165.7 L376.0 166.4 L378.0 167.2 L380.0 167.8 L382.0 168.5 L384.0 169.2 L386.0 169.8 L388.0 170.4 L390.0 171.0 L392.0 171.6 L394.0 172.2 L396.0 172.7 L398.0 173.3 L400.0 173.8 L402.0 174.3 L404.0 174.7 L406.0 175.2 L408.0 175.6 L410.0 176.0 L412.0 176.4 L414.0 176.8 L416.0 177.2 L418.0 177.6 L420.0 177.9 L422.0 178.2 L424.0 178.5 L426.0 178.8 L428.0 179.1 L430.0 179.4 L432.0 179.7 L434.0 179.9 L436.0 180.2 L438.0 180.4 L440.0 180.6 L442.0 180.8 L444.0 181.0" class="s-amber" stroke-width="2.5" fill="none"/><text x="274.0" y="55.0" font-size="11" class="t-blue">σ = 1 (Var 1)</text><text x="376.0" y="158.4" font-size="11" class="t-amber">σ = 2 (Var 4)</text></svg>
<p><b>Why</b> $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$ (tap through):</p>
<div class="steps">
<div class="st">Let $Y=aX+b$. By linearity $E(Y)=a\mu+b$.</div>
<div class="st">Deviation from the mean: $Y-E(Y)=aX+b-a\mu-b=a(X-\mu)$. The $b$ cancels: shifting does not change distances from the mean.</div>
<div class="st">Square and take expectations: $\operatorname{Var}(Y)=E[a^2(X-\mu)^2]=a^2E[(X-\mu)^2]$.</div>
<div class="st">So $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$ and $\sigma_Y=|a|\,\sigma_X$.</div>
</div>

<h2>3. Moments</h2>
<div class="box formula"><p class="t">Raw and central moments</p>
<p>Moments about the origin (raw): $\mu_r'=E(X^r)$. Moments about a point $A$: $\mu_r'(A)=E[(X-A)^r]$. Central moments (about the mean): $\mu_r=E[(X-\mu)^r]$.</p>
<p>Always $\mu_0=1$, $\mu_1=0$, $\mu_2=\sigma^2$. If $\mu_r'$ are moments about any point $A$, then $\text{mean}=A+\mu_1'$ and</p>
$$\mu_2=\mu_2'-\mu_1'^2$$
$$\mu_3=\mu_3'-3\mu_2'\mu_1'+2\mu_1'^3$$
$$\mu_4=\mu_4'-4\mu_3'\mu_1'+6\mu_2'\mu_1'^2-3\mu_1'^4$$
<p>Shape: coefficient of skewness $\beta_1=\dfrac{\mu_3^2}{\mu_2^3}$ (sign from $\gamma_1=\mu_3/\sigma^3$); kurtosis $\beta_2=\dfrac{\mu_4}{\mu_2^2}$ ($\beta_2=3$ for the normal curve).</p></div>

<svg class="fig" viewBox="0 0 470 194" role="img" aria-label="Three densities: left-skewed, symmetric, right-skewed"><text x="10.0" y="16.0" font-size="12" class="t-acc">Sign of μ₃ (skewness) from the shape of the density</text><path d="M14.0 150.0 L14.0 150.0 L15.7 150.0 L17.4 150.0 L19.1 150.0 L20.8 150.0 L22.5 150.0 L24.2 150.0 L25.9 149.9 L27.6 149.9 L29.3 149.8 L31.0 149.7 L32.7 149.6 L34.4 149.5 L36.1 149.3 L37.8 149.1 L39.5 148.8 L41.2 148.4 L42.9 148.0 L44.6 147.6 L46.3 147.0 L48.0 146.4 L49.7 145.7 L51.4 144.9 L53.1 144.1 L54.8 143.1 L56.5 142.0 L58.2 140.8 L59.9 139.5 L61.6 138.1 L63.3 136.6 L65.0 134.9 L66.7 133.1 L68.4 131.2 L70.1 129.2 L71.8 127.1 L73.5 124.8 L75.2 122.5 L76.9 120.0 L78.6 117.4 L80.3 114.7 L82.0 111.9 L83.7 108.9 L85.4 106.0 L87.1 102.9 L88.8 99.7 L90.5 96.5 L92.2 93.3 L93.9 90.0 L95.6 86.7 L97.3 83.4 L99.0 80.2 L100.7 76.9 L102.4 73.7 L104.1 70.6 L105.8 67.6 L107.5 64.8 L109.2 62.1 L110.9 59.6 L112.6 57.3 L114.3 55.2 L116.0 53.4 L117.7 52.0 L119.4 50.9 L121.1 50.2 L122.8 50.0 L124.5 50.3 L126.2 51.0 L127.9 52.4 L129.6 54.4 L131.3 57.1 L133.0 60.6 L134.7 64.8 L136.4 69.9 L138.1 75.9 L139.8 83.0 L141.5 91.1 L143.2 100.3 L144.9 110.7 L146.6 122.4 L148.3 135.5 L150.0 150.0 Z" class="s-red f-red" stroke-width="2"/><line x1="14.0" y1="150.0" x2="150.0" y2="150.0" stroke="currentColor" stroke-width="1.5"/><line x1="111.1" y1="46.0" x2="111.1" y2="150.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="82.0" y="166.0" font-size="11" text-anchor="middle" class="t-red" font-weight="600">left-skewed: μ₃ &lt; 0</text><path d="M166.0 150.0 L166.0 150.0 L167.7 149.8 L169.4 149.0 L171.1 147.9 L172.8 146.4 L174.5 144.5 L176.2 142.3 L177.9 139.8 L179.6 137.0 L181.3 134.0 L183.0 130.9 L184.7 127.5 L186.4 124.0 L188.1 120.4 L189.8 116.6 L191.5 112.9 L193.2 109.0 L194.9 105.2 L196.6 101.3 L198.3 97.5 L200.0 93.8 L201.7 90.0 L203.4 86.4 L205.1 82.9 L206.8 79.4 L208.5 76.1 L210.2 73.0 L211.9 70.0 L213.6 67.2 L215.3 64.6 L217.0 62.1 L218.7 59.9 L220.4 57.8 L222.1 56.0 L223.8 54.4 L225.5 53.1 L227.2 52.0 L228.9 51.1 L230.6 50.5 L232.3 50.1 L234.0 50.0 L235.7 50.1 L237.4 50.5 L239.1 51.1 L240.8 52.0 L242.5 53.1 L244.2 54.4 L245.9 56.0 L247.6 57.8 L249.3 59.9 L251.0 62.1 L252.7 64.6 L254.4 67.2 L256.1 70.0 L257.8 73.0 L259.5 76.1 L261.2 79.4 L262.9 82.9 L264.6 86.4 L266.3 90.0 L268.0 93.8 L269.7 97.5 L271.4 101.3 L273.1 105.2 L274.8 109.0 L276.5 112.9 L278.2 116.6 L279.9 120.4 L281.6 124.0 L283.3 127.5 L285.0 130.9 L286.7 134.0 L288.4 137.0 L290.1 139.8 L291.8 142.3 L293.5 144.5 L295.2 146.4 L296.9 147.9 L298.6 149.0 L300.3 149.8 L302.0 150.0 Z" class="s-green f-green" stroke-width="2"/><line x1="166.0" y1="150.0" x2="302.0" y2="150.0" stroke="currentColor" stroke-width="1.5"/><line x1="234.0" y1="46.0" x2="234.0" y2="150.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="234.0" y="166.0" font-size="11" text-anchor="middle" class="t-green" font-weight="600">symmetric: μ₃ = 0</text><path d="M318.0 150.0 L318.0 150.0 L319.7 135.5 L321.4 122.4 L323.1 110.7 L324.8 100.3 L326.5 91.1 L328.2 83.0 L329.9 75.9 L331.6 69.9 L333.3 64.8 L335.0 60.6 L336.7 57.1 L338.4 54.4 L340.1 52.4 L341.8 51.0 L343.5 50.3 L345.2 50.0 L346.9 50.2 L348.6 50.9 L350.3 52.0 L352.0 53.4 L353.7 55.2 L355.4 57.3 L357.1 59.6 L358.8 62.1 L360.5 64.8 L362.2 67.6 L363.9 70.6 L365.6 73.7 L367.3 76.9 L369.0 80.2 L370.7 83.4 L372.4 86.7 L374.1 90.0 L375.8 93.3 L377.5 96.5 L379.2 99.7 L380.9 102.9 L382.6 106.0 L384.3 108.9 L386.0 111.9 L387.7 114.7 L389.4 117.4 L391.1 120.0 L392.8 122.5 L394.5 124.8 L396.2 127.1 L397.9 129.2 L399.6 131.2 L401.3 133.1 L403.0 134.9 L404.7 136.6 L406.4 138.1 L408.1 139.5 L409.8 140.8 L411.5 142.0 L413.2 143.1 L414.9 144.1 L416.6 144.9 L418.3 145.7 L420.0 146.4 L421.7 147.0 L423.4 147.6 L425.1 148.0 L426.8 148.4 L428.5 148.8 L430.2 149.1 L431.9 149.3 L433.6 149.5 L435.3 149.6 L437.0 149.7 L438.7 149.8 L440.4 149.9 L442.1 149.9 L443.8 150.0 L445.5 150.0 L447.2 150.0 L448.9 150.0 L450.6 150.0 L452.3 150.0 L454.0 150.0 Z" class="s-blue f-blue" stroke-width="2"/><line x1="318.0" y1="150.0" x2="454.0" y2="150.0" stroke="currentColor" stroke-width="1.5"/><line x1="356.9" y1="46.0" x2="356.9" y2="150.0" class="s-gray" stroke-width="1" stroke-dasharray="3 3"/><text x="386.0" y="166.0" font-size="11" text-anchor="middle" class="t-blue" font-weight="600">right-skewed: μ₃ &gt; 0</text><text x="14.0" y="186.0" font-size="11" class="t-mute">The tail points the way: long right tail, γ₁ &gt; 0. Dashed = mean.</text></svg>
<div class="tw"><table><tr><th class="l">Measure</th><th>Value</th><th>Meaning</th></tr>
<tr><td class="l" rowspan="1">$\gamma_1=\mu_3/\sigma^3$</td><td class="r">$\lt0$</td><td>skewed left (long left tail)</td></tr>
<tr><td class="l">$\gamma_1$</td><td class="g">$=0$</td><td>symmetric</td></tr>
<tr><td class="l">$\gamma_1$</td><td class="b">$\gt0$</td><td>skewed right (long right tail)</td></tr>
<tr><td class="l">$\beta_2=\mu_4/\mu_2^2$</td><td class="y">$\lt3$</td><td>platykurtic (flatter than normal), e.g. uniform 1.8</td></tr>
<tr><td class="l">$\beta_2$</td><td class="g">$=3$</td><td>mesokurtic (normal)</td></tr>
<tr><td class="l">$\beta_2$</td><td class="p">$\gt3$</td><td>leptokurtic (sharper peak, heavier tails)</td></tr></table></div>

<h2>4. Moment generating function (MGF)</h2>
<div class="box formula"><p class="t">MGF</p>
$$M_X(t)=E(e^{tX})=\sum_x e^{tx}p(x)\ \text{ or }\ \int e^{tx}f(x)\,dx$$
<p>$\mu_r'=E(X^r)=\left.\dfrac{d^r M_X(t)}{dt^r}\right|_{t=0}$, the coefficient of $\dfrac{t^r}{r!}$ in the expansion of $M_X(t)$.</p>
<p>$M_{aX+b}(t)=e^{bt}M_X(at)$; for independent $X,Y$, $M_{X+Y}(t)=M_X(t)M_Y(t)$. The MGF (when it exists) determines the distribution uniquely.</p></div>
<svg class="fig" viewBox="0 0 480 130" role="img" aria-label="Flow: MGF, derivatives, evaluate at zero"><text x="10.0" y="16.0" font-size="12" class="t-acc">Using an MGF: differentiate, then put t = 0</text><rect x="10.0" y="30.0" width="140.0" height="52.0" rx="8" class="s-blue f-blue" stroke-width="2"/><text x="80.0" y="52.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">M(t) = E(e^{tX})</text><text x="80.0" y="70.0" font-size="11" text-anchor="middle" fill="currentColor">sum or integral</text><rect x="170.0" y="30.0" width="140.0" height="52.0" rx="8" class="s-purple f-purple" stroke-width="2"/><text x="240.0" y="52.0" font-size="12" text-anchor="middle" class="t-purple" font-weight="600">M'(t), M''(t)</text><text x="240.0" y="70.0" font-size="11" text-anchor="middle" fill="currentColor">differentiate</text><rect x="330.0" y="30.0" width="140.0" height="52.0" rx="8" class="s-green f-green" stroke-width="2"/><text x="400.0" y="52.0" font-size="12" text-anchor="middle" class="t-green" font-weight="600">set t = 0</text><text x="400.0" y="70.0" font-size="11" text-anchor="middle" fill="currentColor">E(X), E(X²)</text><line x1="150.0" y1="56.0" x2="166.0" y2="56.0" class="s-gray" stroke-width="2"/><path d="M164 51 L170 56 L164 61 Z" class="d-gray"/><line x1="310.0" y1="56.0" x2="326.0" y2="56.0" class="s-gray" stroke-width="2"/><path d="M324 51 L330 56 L324 61 Z" class="d-gray"/><text x="10.0" y="104.0" font-size="11" class="t-mute">Example: M(t) = 2/(2 − t): M'(0) = 1/2, M''(0) = 1/2, Var = 1/4</text><text x="10.0" y="122.0" font-size="11" class="t-mute">Or expand: the coefficient of tʳ/r! in M(t) is E(Xʳ).</text></svg>
<div class="box note"><p class="t">Characteristic function (from your class slides)</p>
<p>When the MGF does not exist (the integral diverges), use $\phi_X(t)=E(e^{itX})=\int e^{itx}f(x)dx$ or $\sum e^{itx}p(x)$, with $i=\sqrt{-1}$. It always exists because $|e^{itx}|=1$. Properties: $\phi_X(0)=1$; $|\phi_X(t)|\le1$; $\phi_X(-t)=\overline{\phi_X(t)}$ (complex conjugate).</p></div>

<h2>5. Worked examples</h2>
<div class="reveal"><button type="button" class="btn">Try it first: which tool for which question?</button><div hidden><ul><li>Given $E(X)$, $\operatorname{Var}(X)$ and asked about $aX+b$: linear rules, no integrals.</li><li>Given moments about a point $A$: conversion formulas, mean $=A+\mu_1'$.</li><li>Asked for "the MGF and hence the mean": find $M(t)$, then $M'(0)$, $M''(0)$.</li><li>Asked for the expected number of something: write it as a sum of indicators.</li></ul></div></div>
<div class="wex"><p class="lab">Worked example 1 (linear rules)</p>
<p class="q">$E(X)=3$ and $\operatorname{Var}(X)=4$. Find $E(2X-5)$, $\operatorname{Var}(2X-5)$ and $E[(X+1)^2]$.</p>
<p class="sol">Solution</p>
<ol><li>$E(2X-5)=2(3)-5=1$.</li>
<li>$\operatorname{Var}(2X-5)=2^2(4)=16$.</li>
<li>$E(X^2)=\operatorname{Var}(X)+[E(X)]^2=4+9=13$, so $E[(X+1)^2]=E(X^2)+2E(X)+1=13+6+1=20$.</li></ol>
<p class="ans">Answer: 1, 16, 20.</p></div>

<div class="wex"><p class="lab">Worked example 2 (moments about a point, CAT classic)</p>
<p class="q">The first four moments of a distribution about $x=4$ are $-1.5$, $17$, $-30$ and $108$. Find the mean and the first four central moments.</p>
<p class="sol">Solution</p>
<ol><li>Mean $=A+\mu_1'=4-1.5=2.5$.</li>
<li>$\mu_2=17-(-1.5)^2=17-2.25=14.75$.</li>
<li>$\mu_3=-30-3(17)(-1.5)+2(-1.5)^3=-30+76.5-6.75=39.75$.</li>
<li>$\mu_4=108-4(-30)(-1.5)+6(17)(2.25)-3(5.0625)=108-180+229.5-15.1875=142.3125$.</li></ol>
<p class="ans">Answer: mean 2.5; $\mu_1=0$, $\mu_2=14.75$, $\mu_3=39.75$, $\mu_4=142.3125$. Shape: $\beta_1=\mu_3^2/\mu_2^3\approx0.4924$ (positive $\mu_3$, so right-skewed) and $\beta_2=\mu_4/\mu_2^2\approx0.6541$.</p></div>
<div class="tool"><p class="tt">Moments about a point to central moments <span>type A and the first four moments about A</span></p>
<div class="row"><label>A <input data-x="ma" value="4" size="5"></label><label>&mu;1&prime; <input data-x="m1" value="-1.5" size="6"></label><label>&mu;2&prime; <input data-x="m2" value="17" size="6"></label><label>&mu;3&prime; <input data-x="m3" value="-30" size="6"></label><label>&mu;4&prime; <input data-x="m4" value="108" size="6"></label></div>
<div class="row"><button type="button" class="btn p" data-x="mgo">Convert</button><button type="button" class="btn" data-x="mex">Load: about 2 (1, 16, &minus;40, 0)</button></div>
<div class="out" data-x="mout">Press Convert.</div>
</div>

<div class="wex"><p class="lab">Worked example 3 (MGF of a continuous variable)</p>
<p class="q">The time between packet arrivals has pdf $f(x)=2e^{-2x}$, $x\gt0$. Find the MGF and use it to get the mean and variance.</p>
<p class="sol">Solution</p>
<ol><li>$M(t)=\int_0^\infty e^{tx}2e^{-2x}dx=2\int_0^\infty e^{-(2-t)x}dx=\dfrac{2}{2-t}$ for $t\lt2$.</li>
<li>$M'(t)=\dfrac{2}{(2-t)^2}$, so $E(X)=M'(0)=\tfrac12$.</li>
<li>$M''(t)=\dfrac{4}{(2-t)^3}$, so $E(X^2)=M''(0)=\tfrac48=\tfrac12$.</li>
<li>$\operatorname{Var}(X)=\tfrac12-\tfrac14=\tfrac14$.</li></ol>
<p class="ans">Answer: $M(t)=2/(2-t)$, mean 0.5, variance 0.25.</p></div>

<div class="wex"><p class="lab">Worked example 4 (network delay)</p>
<p class="q">The number of retransmissions $X$ of a packet has $P(X=0)=0.7$, $P(X=1)=0.2$, $P(X=2)=0.1$. The delivery time is $T=20+5X$ ms. Find $E(T)$ and the standard deviation of $T$.</p>
<p class="sol">Solution</p>
<ol><li>$E(X)=0.2+0.2=0.4$; $E(X^2)=0.2+0.4=0.6$; $\operatorname{Var}(X)=0.6-0.16=0.44$.</li>
<li>$E(T)=20+5(0.4)=22$ ms.</li>
<li>$\operatorname{Var}(T)=25(0.44)=11$, so $\sigma_T=\sqrt{11}\approx3.3166$ ms.</li></ol>
<p class="ans">Answer: 22 ms and 3.3166 ms.</p></div>

<div class="wex"><p class="lab">Worked example 5 (from your class slides: the rules in action)</p>
<p class="q">(a) $\operatorname{Var}(X)=4$; find $\operatorname{Var}(4X+5)$. (b) $X$ = number on a fair die; find the mean and variance. (c) A fair coin is tossed three times and $X$ = number of tails; find the distribution and $E(X)$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)=16\times4=64$. The $+5$ shifts but does not spread.</li>
<li>(b) $E(X)=\frac{21}{6}=3.5$; $E(X^2)=\frac{91}{6}\approx15.1667$; $\operatorname{Var}(X)=\frac{91}{6}-\frac{49}{4}=\frac{35}{12}\approx2.9167$.</li>
<li>(c) $P(X=0,1,2,3)=\frac18,\frac38,\frac38,\frac18$; $E(X)=\frac{0+3+6+3}{8}=\frac{12}{8}=1.5$.</li></ol>
<p class="ans">Answer: 64; mean 3.5, variance 35/12; $E(X)=1.5$.</p></div>
<div class="box danger"><p class="t">Slide check</p><p>The slide writes $E(X^2)=15.16$ and $\operatorname{Var}(X)=2.91$. Exactly, $91/6=15.1667$ and $35/12=2.9167$; round at the end, not in the middle.</p></div>

<div class="wex"><p class="lab">Worked example 6 (from your class slides: variance of a function)</p>
<p class="q">$X$ has pdf $f(x)=x^2\left(2x+\frac32\right)$ for $0\lt x\le1$. If $Y=\frac2X+3$, find $\operatorname{Var}(Y)$.</p>
<p class="sol">Solution</p>
<ol><li>$\operatorname{Var}(Y)=\operatorname{Var}\!\left(\frac2X+3\right)=4\operatorname{Var}\!\left(\frac1X\right)$.</li>
<li>$E\!\left(\frac1X\right)=\int_0^1\frac1x\,x^2\left(2x+\frac32\right)dx=\int_0^1\left(2x^2+\frac32x\right)dx=\frac23+\frac34=\frac{17}{12}$.</li>
<li>$E\!\left(\frac1{X^2}\right)=\int_0^1\left(2x+\frac32\right)dx=1+\frac32=\frac52$.</li>
<li>$\operatorname{Var}\!\left(\frac1X\right)=\frac52-\frac{289}{144}=\frac{360-289}{144}=\frac{71}{144}$, so $\operatorname{Var}(Y)=\frac{4\cdot71}{144}=\frac{71}{36}$.</li></ol>
<p class="ans">Answer: $71/36\approx1.9722$.</p></div>

<div class="wex"><p class="lab">Worked example 7 (from your class slides: MGF of $q^{x-1}p$)</p>
<p class="q">Find the MGF of $X$ with $P(X=x)=q^{x-1}p$, $x=1,2,3,\dots$ ($p+q=1$). Hence find the mean and variance.</p>
<p class="sol">Solution</p>
<ol><li>$M_X(t)=\sum_{x\ge1}e^{tx}q^{x-1}p=pe^t\sum_{x\ge1}(qe^t)^{x-1}=pe^t(1-qe^t)^{-1}=\dfrac{pe^t}{1-qe^t}$, for $qe^t\lt1$.</li>
<li>$M'(t)=\dfrac{pe^t(1-qe^t)+pe^t\,qe^t}{(1-qe^t)^2}=\dfrac{pe^t}{(1-qe^t)^2}$, so $E(X)=M'(0)=\dfrac{p}{p^2}=\dfrac1p$.</li>
<li>$M''(t)=\dfrac{pe^t(1+qe^t)}{(1-qe^t)^3}$, so $E(X^2)=\dfrac{p(1+q)}{p^3}=\dfrac{1+q}{p^2}$.</li>
<li>$\operatorname{Var}(X)=\dfrac{1+q}{p^2}-\dfrac1{p^2}=\dfrac{q}{p^2}$.</li></ol>
<p class="ans">Answer: $M_X(t)=\dfrac{pe^t}{1-qe^t}$; mean $1/p$; variance $q/p^2$ (this is the geometric distribution of Module 2).</p></div>

<div class="wex"><p class="lab">Worked example 8 (from your class slides: MGF from moments, and moments from an MGF)</p>
<p class="q">(a) Find the MGF of $X$ whose moments are $\mu_r'=(r+1)!\,2^r$. (b) A fair 4-sided die shows $X\in\{1,2,3,4\}$; find $M_X(t)$, $E(X)$, $E(X^2)$. (c) $f(x)=e^{-2x}+\frac12e^{-x}$, $x\gt0$: find $M_X(t)$, $E(X)$ and $E(X^2)$.</p>
<p class="sol">Solution</p>
<ol><li>(a) $M_X(t)=\sum_r\frac{t^r}{r!}\mu_r'=\sum_r(r+1)(2t)^r=1+2(2t)+3(2t)^2+\dots=(1-2t)^{-2}$, for $|t|\lt\frac12$. (Then $E(X)=4$, $E(X^2)=24$, $\operatorname{Var}=8$.)</li>
<li>(b) $M_X(t)=\frac14(e^t+e^{2t}+e^{3t}+e^{4t})$. $M'(0)=\frac14(1+2+3+4)=\frac52$; $M''(0)=\frac14(1+4+9+16)=\frac{15}{2}$; so $\operatorname{Var}(X)=\frac{15}{2}-\frac{25}{4}=\frac54$.</li>
<li>(c) For $t\lt1$: $M_X(t)=\int_0^\infty e^{tx}\left(e^{-2x}+\tfrac12e^{-x}\right)dx=\dfrac{1}{2-t}+\dfrac{1}{2(1-t)}$.</li>
<li>$M'(t)=\frac{1}{(2-t)^2}+\frac{1}{2(1-t)^2}$, so $E(X)=\frac14+\frac12=\frac34$. $M''(t)=\frac{2}{(2-t)^3}+\frac{1}{(1-t)^3}$, so $E(X^2)=\frac14+1=\frac54$.</li></ol>
<p class="ans">Answer: (a) $(1-2t)^{-2}$; (b) 5/2 and 15/2; (c) 3/4 and 5/4.</p></div>

<div class="wex"><p class="lab">Worked example 9 (from your class slides: linearity of expectation)</p>
<p class="q">(a) A firm bids for 3 jobs with profits 10, 20, 40 (thousand) and winning probabilities 0.2, 0.8, 0.3. Find the expected total profit. (b) $N$ letters are put at random into $N$ addressed envelopes. Find the expected number of letters in the correct envelope. (c) Each coupon is equally likely to be any of 20 types. Find the expected number of different types among 10 coupons.</p>
<p class="sol">Solution</p>
<ol><li>(a) $E(X_1+X_2+X_3)=10(0.2)+20(0.8)+40(0.3)=2+16+12=30$ thousand.</li>
<li>(b) Let $X_i=1$ if letter $i$ is correct (an indicator), so $E(X_i)=P(X_i=1)=\frac1N$. $E(X)=\sum E(X_i)=N\cdot\frac1N=1$, for every $N$.</li>
<li>(c) $X_i=1$ if type $i$ appears at least once: $E(X_i)=1-\left(\frac{19}{20}\right)^{10}$. $E(X)=20\left[1-\left(\frac{19}{20}\right)^{10}\right]=20(1-0.5987)=8.025$.</li></ol>
<p class="ans">Answer: 30 thousand; 1; 8.025. Linearity needs no independence.</p></div>

<h2>6. More worked examples</h2>
<div class="wex"><p class="lab">Worked example 10 (all four central moments of a small distribution)</p>
<p class="q">$X$ = number of tails in three tosses: $P(X=0,1,2,3)=\frac18,\frac38,\frac38,\frac18$. Find $\mu_2,\mu_3,\mu_4$, $\beta_1$ and $\beta_2$.</p>
<p class="sol">Solution</p>
<ol><li>Mean $1.5$. Deviations $x-1.5$: $-1.5,-0.5,0.5,1.5$.</li>
<li>$\mu_2=\frac18(2.25)+\frac38(0.25)+\frac38(0.25)+\frac18(2.25)=\frac{6}{8}=0.75$.</li>
<li>$\mu_3=0$ by symmetry (the cubes cancel in pairs), so $\beta_1=0$.</li>
<li>$\mu_4=\frac18(5.0625)\cdot2+\frac38(0.0625)\cdot2=1.265625+0.046875=1.3125=\frac{21}{16}$.</li>
<li>$\beta_2=\frac{21/16}{(3/4)^2}=\frac{21}{16}\cdot\frac{16}{9}=\frac73\approx2.333$.</li></ol>
<p class="ans">Answer: $\mu_2=0.75$, $\mu_3=0$, $\mu_4=1.3125$; symmetric ($\beta_1=0$), platykurtic ($\beta_2=2.333\lt3$).</p></div>

<div class="wex"><p class="lab">Worked example 11 (uniform on (0, 1): kurtosis)</p>
<p class="q">$X$ has pdf $f(x)=1$ on $(0,1)$. Find the central moments $\mu_2$ and $\mu_4$ and the kurtosis $\beta_2$.</p>
<p class="sol">Solution</p>
<ol><li>Mean $\frac12$. $\mu_2=\int_0^1(x-\frac12)^2dx=\left[\frac{(x-\frac12)^3}{3}\right]_0^1=\frac{1}{12}$.</li>
<li>$\mu_4=\int_0^1(x-\frac12)^4dx=\left[\frac{(x-\frac12)^5}{5}\right]_0^1=\frac{2}{5\cdot32}=\frac1{80}$.</li>
<li>$\beta_2=\frac{1/80}{1/144}=\frac{144}{80}=1.8$.</li></ol>
<p class="ans">Answer: $\mu_2=1/12$, $\mu_4=1/80$, $\beta_2=1.8$: flatter than the normal curve.</p></div>

<div class="wex"><p class="lab">Worked example 12 (MGF of a linear function)</p>
<p class="q">$X$ has MGF $M_X(t)=\dfrac{2}{2-t}$. Find the MGF of $Y=3X+2$ and use it to find $E(Y)$.</p>
<p class="sol">Solution</p>
<ol><li>$M_Y(t)=E(e^{t(3X+2)})=e^{2t}E(e^{3tX})=e^{2t}M_X(3t)=\dfrac{2e^{2t}}{2-3t}$ for $t\lt\frac23$.</li>
<li>$M_Y'(t)=\dfrac{4e^{2t}(2-3t)+6e^{2t}}{(2-3t)^2}$, so $M_Y'(0)=\dfrac{8+6}{4}=3.5$.</li>
<li>Check with linearity: $E(Y)=3E(X)+2=3(0.5)+2=3.5$.</li></ol>
<p class="ans">Answer: $M_Y(t)=2e^{2t}/(2-3t)$, $E(Y)=3.5$.</p></div>

<div class="box tip"><p class="t">Exam tip</p><p>When a question says "find the MGF and hence the mean and variance", the marks for "hence" are only given if you differentiate the MGF. Afterwards you may check with a direct formula in one line.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>$\operatorname{Var}(aX+b)=a\operatorname{Var}(X)+b$. Wrong: the constant disappears and $a$ is squared.</li>
<li>$\operatorname{Var}(X-Y)=\operatorname{Var}(X)-\operatorname{Var}(Y)$. Wrong: for independent variables variances add.</li>
<li>Using the moment conversion formulas but forgetting that "mean $=A+\mu_1'$". The central moments do not depend on $A$, the mean does.</li>
<li>Sign slips in $\mu_3$ and $\mu_4$ when $\mu_1'$ is negative. Write each term with brackets.</li>
<li>Writing $M_{aX+b}(t)=aM_X(t)+b$. The correct rule is $e^{bt}M_X(at)$.</li>
<li>Forgetting the range of $t$ for which an MGF exists (for example $t\lt2$ for $2/(2-t)$).</li>
</ul></div>
<details class="ans"><summary>Try yourself: E(X) = 4, Var(X) = 9. Find E(X²) and the mean and SD of Y = (X − 4)/3.</summary>
<p>$E(X^2)=9+16=25$. $Y$ is the standardised variable: mean 0, SD 1.</p></details>
<details class="ans"><summary>Try yourself: M(t) = (1 − 2t)^(−2). Find E(X) and Var(X).</summary>
<p>$M'(t)=4(1-2t)^{-3}$, $E(X)=4$; $M''(t)=24(1-2t)^{-4}$, $E(X^2)=24$; $\operatorname{Var}(X)=24-16=8$.</p></details>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">$E(aX+b)$ and $\operatorname{Var}(aX+b)$</div><div class="bk">$aE(X)+b$ and $a^2\operatorname{Var}(X)$</div></div>
<div class="flip"><div class="fr">$\operatorname{Var}(X\pm Y)$, independent</div><div class="bk">$\operatorname{Var}(X)+\operatorname{Var}(Y)$ (plus in both cases)</div></div>
<div class="flip"><div class="fr">Mean from moments about A</div><div class="bk">$A+\mu_1'$</div></div>
<div class="flip"><div class="fr">$\mu_3$ from moments about A</div><div class="bk">$\mu_3'-3\mu_2'\mu_1'+2\mu_1'^3$</div></div>
<div class="flip"><div class="fr">$\mu_4$ from moments about A</div><div class="bk">$\mu_4'-4\mu_3'\mu_1'+6\mu_2'\mu_1'^2-3\mu_1'^4$</div></div>
<div class="flip"><div class="fr">MGF and moments</div><div class="bk">$E(X^r)=M^{(r)}(0)$ = coefficient of $t^r/r!$</div></div>
<div class="flip"><div class="fr">$M_{aX+b}(t)$</div><div class="bk">$e^{bt}M_X(at)$</div></div>
<div class="flip"><div class="fr">$\beta_2$ of the normal curve</div><div class="bk">3 (uniform: 1.8)</div></div>
</div>
`,
  quiz: [
    {q: 'Var(3X + 7) equals', o: ['3 Var(X) + 7', '9 Var(X)', '9 Var(X) + 7', '3 Var(X)'], a: 1, w: 'Var(aX + b) = a² Var(X): the factor is squared and the shift 7 does not change spread.'},
    {q: 'X, Y independent with Var(X) = 4, Var(Y) = 9. Var(X − Y) is', o: ['−5', '5', '13', '36'], a: 2, w: 'Var(X − Y) = Var(X) + (−1)² Var(Y) = 13. A variance can never be negative, so −5 is impossible.'},
    {q: String.raw`If moments about $A=10$ are $\mu_1'=2$, $\mu_2'=20$, then the mean and variance are`, o: ['2 and 20', '12 and 16', '12 and 20', '10 and 16'], a: 1, w: 'Mean = A + μ₁′ = 12; variance = μ₂′ − μ₁′² = 16. Moments about A are not central moments, so 20 is not the variance.'},
    {q: String.raw`$E(X)$ from an MGF $M(t)$ is`, o: ['M(0)', "M'(0)", "M''(0)", 'M(1)'], a: 1, w: "The first derivative at t = 0 gives the first raw moment. M(0) = 1 always; M''(0) = E(X²)."},
    {q: 'For a symmetric distribution, the third central moment μ₃ is', o: ['1', '0', '3', 'equal to the variance'], a: 1, w: 'Positive and negative deviations cancel when cubed. 3 is the kurtosis β₂ of a normal curve.'},
    {q: 'If E(X) = 2 and E(X²) = 7, Var(X) is', o: ['5', '3', '9', '11'], a: 1, w: 'E(X²) − [E(X)]² = 7 − 4 = 3. 5 subtracts E(X) instead of its square.'},
    {q: 'For any MGF, M(0) equals', o: ['0', '1', 'E(X)', 'undefined'], a: 1, w: 'M(0) = E(e⁰) = E(1) = 1. A quick check on any MGF you derive.'},
    {q: String.raw`If $M_X(t)=\frac{2}{2-t}$, then $M_{3X+2}(t)$ is`, o: [String.raw`$\frac{2e^{2t}}{2-3t}$`, String.raw`$\frac{2e^{3t}}{2-2t}$`, String.raw`$\frac{6}{2-t}+2$`, String.raw`$\frac{2}{2-3t}$`], a: 0, w: String.raw`$M_{aX+b}(t)=e^{bt}M_X(at)$ with $a=3$, $b=2$. The constant becomes a factor $e^{2t}$, not an added term.`},
    {q: 'The kurtosis β₂ = μ₄/μ₂² of the uniform distribution on (0, 1) is', o: ['3', '1.8', '0', '1/12'], a: 1, w: 'μ₂ = 1/12, μ₄ = 1/80, so β₂ = (1/80)/(1/144) = 1.8 < 3: flatter than the normal (platykurtic). 1/12 is the variance.'},
    {q: 'A distribution has a long tail to the right. Its third central moment is', o: ['negative', 'zero', 'positive', 'always 1'], a: 2, w: 'Large positive deviations dominate when cubed, so μ₃ > 0 (right or positively skewed).'},
    {q: 'E(X + Y) = E(X) + E(Y) holds', o: ['only for independent X, Y', 'always', 'only for discrete variables', 'only if Var(X) = Var(Y)'], a: 1, w: 'Linearity of expectation needs no independence (the matching-letters example uses dependent indicators). E(XY) = E(X)E(Y) is the rule that needs independence.'},
    {q: 'N letters go at random into N envelopes. The expected number in the right envelope is', o: ['N/2', '1', '1/N', 'depends on N'], a: 1, w: 'Sum of N indicators each with mean 1/N: N × (1/N) = 1 for every N.'},
    {q: String.raw`Moments about 4 are $\mu_1'=-1.5$, $\mu_2'=17$. The variance is`, o: ['17', '14.75', '19.25', '15.5'], a: 1, w: '17 − (−1.5)² = 17 − 2.25 = 14.75. 19.25 adds the square instead of subtracting it.'},
    {q: 'The characteristic function is used instead of the MGF because it', o: ['is easier to differentiate', 'always exists', 'is always real', 'gives the median'], a: 1, w: '|e^{itx}| = 1, so E(e^{itX}) always converges; the MGF can diverge (for example for the Cauchy distribution).'}
  ],
  exam: [
    {q: 'The first three moments of a distribution about the value 2 are 1, 16 and −40. Find the mean, the variance, the third central moment and the coefficient of skewness γ₁ = μ₃ / σ³. Comment on the shape.', m: 8, ans: String.raw`
<p>Mean $=2+\mu_1'=2+1=3$.</p>
<p>$\mu_2=\mu_2'-\mu_1'^2=16-1=15$ (variance).</p>
<p>$\mu_3=\mu_3'-3\mu_2'\mu_1'+2\mu_1'^3=-40-48+2=-86$.</p>
<p>$\gamma_1=\dfrac{-86}{15^{3/2}}=\dfrac{-86}{58.095}\approx-1.4803$; equivalently $\beta_1=\mu_3^2/\mu_2^3=7396/3375\approx2.1914$.</p>
<p>The negative sign shows the distribution is skewed to the left (long left tail).</p>`},
    {q: 'Find the moment generating function of the random variable X with P(X = x) = 1/2^x, x = 1, 2, 3, .... Hence find its mean and variance.', m: 8, ans: String.raw`
<p>$M(t)=\sum_{x=1}^\infty e^{tx}\left(\tfrac12\right)^x=\sum_{x=1}^\infty\left(\tfrac{e^t}{2}\right)^x=\dfrac{e^t/2}{1-e^t/2}=\dfrac{e^t}{2-e^t}$, valid for $e^t\lt2$, i.e. $t\lt\ln2$.</p>
<p>$M'(t)=\dfrac{e^t(2-e^t)+e^{2t}}{(2-e^t)^2}=\dfrac{2e^t}{(2-e^t)^2}$, so $E(X)=M'(0)=2$.</p>
<p>$M''(t)=\dfrac{2e^t}{(2-e^t)^2}+\dfrac{4e^{2t}}{(2-e^t)^3}$, so $E(X^2)=M''(0)=2+4=6$.</p>
<p>$\operatorname{Var}(X)=6-4=2$. (This is the geometric distribution with $p=\tfrac12$: mean $1/p=2$, variance $q/p^2=2$.)</p>`},
    {q: 'X has mean 5 and variance 4. Find E(3X − 2), Var(3X − 2), E(X²) and E[(X − 1)(X + 2)]. Also show that Z = (X − 5)/2 has mean 0 and variance 1.', m: 6, ans: String.raw`
<p>$E(3X-2)=15-2=13$; $\operatorname{Var}(3X-2)=9(4)=36$.</p>
<p>$E(X^2)=4+25=29$.</p>
<p>$E[(X-1)(X+2)]=E(X^2)+E(X)-2=29+5-2=32$.</p>
<p>$E(Z)=\tfrac{E(X)-5}{2}=0$; $\operatorname{Var}(Z)=\tfrac14\operatorname{Var}(X)=1$.</p>`},
    {q: 'From your class slides. X and Y are independent with MGFs M_X(t) = 1/(1 − 5t) and M_Y(t) = 1/(1 − 5t)², t < 1/5. Find E[(X + Y)²]. Also state two properties of the characteristic function.', m: 6, ans: String.raw`
<p>Let $W=X+Y$. Independence gives $M_W(t)=M_X(t)M_Y(t)=(1-5t)^{-3}$.</p>
<p>$M_W'(t)=15(1-5t)^{-4}$, $M_W''(t)=300(1-5t)^{-5}$.</p>
<p>$E(W^2)=M_W''(0)=300$. (Also $E(W)=15$, so $\operatorname{Var}(W)=300-225=75$.)</p>
<p>Characteristic function $\phi(t)=E(e^{itX})$: $\phi(0)=1$, $|\phi(t)|\le1$, $\phi(-t)=\overline{\phi(t)}$; it exists for every distribution.</p>`},
    {q: 'The first four moments of a distribution about x = 4 are −1.5, 17, −30 and 108. Find the mean, the first four central moments, β₁ and β₂, and comment on the skewness and kurtosis.', m: 10, ans: String.raw`
<p><b>Mean (1 mark):</b> $4+(-1.5)=2.5$.</p>
<p><b>Central moments (5 marks):</b> $\mu_1=0$; $\mu_2=17-2.25=14.75$; $\mu_3=-30-3(17)(-1.5)+2(-1.5)^3=-30+76.5-6.75=39.75$; $\mu_4=108-4(-30)(-1.5)+6(17)(2.25)-3(-1.5)^4=108-180+229.5-15.1875=142.3125$.</p>
<p><b>Shape (4 marks):</b> $\beta_1=\dfrac{39.75^2}{14.75^3}=\dfrac{1580.06}{3209.05}\approx0.4924$; $\mu_3\gt0$ so the distribution is positively skewed. $\beta_2=\dfrac{142.3125}{14.75^2}=\dfrac{142.3125}{217.5625}\approx0.6541\lt3$: platykurtic.</p>`},
    {q: 'X has pdf f(x) = 1 on (0, 1). (a) Find the MGF of X. (b) Find the central moments μ₂, μ₃, μ₄ and the kurtosis β₂. (c) Find E(Y) and Var(Y) for Y = 6X − 3.', m: 8, ans: String.raw`
<p><b>(a)</b> $M(t)=\int_0^1e^{tx}dx=\dfrac{e^t-1}{t}$ for $t\ne0$, $M(0)=1$. Expanding, $M(t)=1+\frac{t}{2}+\frac{t^2}{6}+\dots$, so $E(X)=\frac12$, $E(X^2)=\frac13$.</p>
<p><b>(b)</b> $\mu_2=\int_0^1(x-\frac12)^2dx=\frac1{12}$; $\mu_3=0$ (symmetric about $\frac12$); $\mu_4=\int_0^1(x-\frac12)^4dx=\frac1{80}$; $\beta_2=\frac{1/80}{1/144}=1.8$.</p>
<p><b>(c)</b> $E(Y)=6\cdot\frac12-3=0$; $\operatorname{Var}(Y)=36\cdot\frac1{12}=3$.</p>`},
    {q: 'A firm bids on three contracts with profits 10, 20 and 40 (thousand rupees) and probabilities of winning 0.2, 0.8 and 0.3, independently. Find the mean and the variance of the total profit. Which property of expectation do you use for the mean, and which extra assumption for the variance?', m: 6, ans: String.raw`
<p>Write the profit as $P=10I_1+20I_2+40I_3$ with indicators $I_k$ (1 if contract $k$ is won).</p>
<p><b>Mean</b> (linearity, no independence needed): $E(P)=10(0.2)+20(0.8)+40(0.3)=30$ thousand.</p>
<p><b>Variance</b> (needs independence): $\operatorname{Var}(I_k)=p_k(1-p_k)$: $0.16,\ 0.16,\ 0.21$.</p>
<p>$\operatorname{Var}(P)=100(0.16)+400(0.16)+1600(0.21)=16+64+336=416$, so $\sigma_P=\sqrt{416}\approx20.40$ thousand.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function r(v) { return (Math.round(v * 10000) / 10000).toString(); }
    function go() {
      var A = parseFloat(q('ma').value), a = parseFloat(q('m1').value), b = parseFloat(q('m2').value), c = parseFloat(q('m3').value), d = parseFloat(q('m4').value);
      var out = q('mout');
      if (![A, a, b, c, d].every(isFinite)) { out.textContent = 'Enter five numbers.'; return; }
      var m2 = b - a * a, m3 = c - 3 * b * a + 2 * a * a * a, m4 = d - 4 * c * a + 6 * b * a * a - 3 * a * a * a * a;
      if (m2 <= 0) { out.textContent = 'These moments give a variance of ' + r(m2) + ', which is not positive: check the numbers.'; return; }
      var g1 = m3 / Math.pow(m2, 1.5);
      var h = '<div class="tw"><table><tr><th>Quantity</th><th>Formula</th><th>Value</th></tr>';
      h += '<tr><td>Mean</td><td>A + μ1′</td><td class="b">' + r(A + a) + '</td></tr>';
      h += '<tr><td>μ2 (variance)</td><td>μ2′ − μ1′²</td><td class="b">' + r(m2) + '</td></tr>';
      h += '<tr><td>μ3</td><td>μ3′ − 3μ2′μ1′ + 2μ1′³</td><td class="b">' + r(m3) + '</td></tr>';
      h += '<tr><td>μ4</td><td>μ4′ − 4μ3′μ1′ + 6μ2′μ1′² − 3μ1′⁴</td><td class="b">' + r(m4) + '</td></tr>';
      h += '<tr><td>β1 = μ3²/μ2³</td><td></td><td>' + r(m3 * m3 / (m2 * m2 * m2)) + '</td></tr>';
      h += '<tr><td>γ1 = μ3/σ³</td><td></td><td class="' + (g1 > 0 ? 'b' : (g1 < 0 ? 'r' : 'g')) + '">' + r(g1) + '</td></tr>';
      h += '<tr><td>β2 = μ4/μ2²</td><td></td><td>' + r(m4 / (m2 * m2)) + '</td></tr></table></div>';
      h += '<p>' + (g1 > 1e-9 ? 'Positively skewed (right tail).' : (g1 < -1e-9 ? 'Negatively skewed (left tail).' : 'Symmetric.')) + ' ' + (m4 / (m2 * m2) < 3 ? 'Platykurtic (β2 < 3).' : (m4 / (m2 * m2) > 3 ? 'Leptokurtic (β2 > 3).' : 'Mesokurtic.')) + '</p>';
      out.innerHTML = h;
    }
    q('mgo').addEventListener('click', go);
    q('mex').addEventListener('click', function () { q('ma').value = '2'; q('m1').value = '1'; q('m2').value = '16'; q('m3').value = '-40'; q('m4').value = '0'; go(); });
    go();
  }
});


COURSE.lessons.push({
  id: 'm1-7',
  mod: 1,
  title: 'Joint distributions: the essentials (joint, marginal, conditional, covariance)',
  min: 45,
  hy: true,
  html: String.raw`
<p class="lead">Two random variables observed together, such as the delay at two routers or the number of errors of two types, have a joint distribution. From it you read off each variable alone (marginals), one given the other (conditionals), and how they move together (covariance and correlation). Joint tables are a near-certain 10-mark question.</p>

<h2>1. Discrete case: joint pmf</h2>
<div class="box def"><p class="t">Joint, marginal and conditional pmf</p>
<p>Joint pmf $p(x_i,y_j)=P(X=x_i,\,Y=y_j)$ with $p\ge0$ and $\sum_i\sum_j p(x_i,y_j)=1$.</p>
<p>Marginals (row and column totals):</p>
$$p_X(x_i)=\sum_j p(x_i,y_j),\qquad p_Y(y_j)=\sum_i p(x_i,y_j)$$
<p>Conditional: $P(Y=y_j\mid X=x_i)=\dfrac{p(x_i,y_j)}{p_X(x_i)}$, $P(X=x_i\mid Y=y_j)=\dfrac{p(x_i,y_j)}{p_Y(y_j)}$.</p>
<p>Independence: $X,Y$ independent iff $p(x_i,y_j)=p_X(x_i)\,p_Y(y_j)$ for <b>every</b> cell.</p></div>

<h2>2. Continuous case: joint pdf</h2>
<div class="box def"><p class="t">Joint, marginal and conditional pdf</p>
<p>$f(x,y)\ge0$, $\displaystyle\iint f(x,y)\,dx\,dy=1$, and $P\big((X,Y)\in R\big)=\iint_R f(x,y)\,dx\,dy$.</p>
$$f_X(x)=\int_{-\infty}^{\infty}f(x,y)\,dy,\qquad f_Y(y)=\int_{-\infty}^{\infty}f(x,y)\,dx$$
<p>Conditional: $f(y\mid x)=\dfrac{f(x,y)}{f_X(x)}$. Independent iff $f(x,y)=f_X(x)f_Y(y)$ for all $x,y$.</p></div>
<svg class="fig" viewBox="0 0 480 244" role="img" aria-label="Two regions of integration: below x+y=1, and above the diagonal y=x"><text x="10.0" y="16.0" font-size="12" class="t-acc">Sketch the region first: it sets the limits</text><rect x="40.0" y="50.0" width="150.0" height="150.0" rx="0" class="s-gray f-bg" stroke-width="1"/><path d="M40.0 200.0 L190.0 200.0 L40.0 50.0 Z" class="s-blue f-blue" stroke-width="1.5"/><line x1="85.0" y1="200.0" x2="85.0" y2="95.0" class="s-purple" stroke-width="4"/><text x="94.0" y="125.0" font-size="11" class="t-purple" font-weight="600">y: 0 to 1 − x</text><text x="36.0" y="214.0" font-size="10" text-anchor="end" class="t-mute">0</text><text x="190.0" y="214.0" font-size="10" text-anchor="middle" class="t-mute">1</text><text x="34.0" y="54.0" font-size="10" text-anchor="end" class="t-mute">1</text><text x="115.0" y="216.0" font-size="11" text-anchor="middle" class="t-mute">x</text><text x="26.0" y="125.0" font-size="11" text-anchor="middle" class="t-mute">y</text><text x="115.0" y="42.0" font-size="12" text-anchor="middle" fill="currentColor" font-weight="600">x + y &lt; 1</text><text x="115.0" y="232.0" font-size="11" text-anchor="middle" class="t-mute">inner limit depends on x</text><rect x="290.0" y="50.0" width="150.0" height="150.0" rx="0" class="s-gray f-bg" stroke-width="1"/><path d="M290.0 200.0 L440.0 50.0 L290.0 50.0 Z" class="s-green f-green" stroke-width="1.5"/><line x1="342.5" y1="147.5" x2="342.5" y2="50.0" class="s-purple" stroke-width="4"/><text x="350.0" y="116.0" font-size="11" class="t-purple" font-weight="600">y: x to 1</text><line x1="290.0" y1="72.5" x2="417.5" y2="72.5" class="s-amber" stroke-width="4"/><text x="294.5" y="65.0" font-size="11" class="t-amber" font-weight="600">x: 0 to y</text><text x="286.0" y="214.0" font-size="10" text-anchor="end" class="t-mute">0</text><text x="440.0" y="214.0" font-size="10" text-anchor="middle" class="t-mute">1</text><text x="284.0" y="54.0" font-size="10" text-anchor="end" class="t-mute">1</text><text x="365.0" y="216.0" font-size="11" text-anchor="middle" class="t-mute">x</text><text x="276.0" y="125.0" font-size="11" text-anchor="middle" class="t-mute">y</text><text x="365.0" y="42.0" font-size="12" text-anchor="middle" fill="currentColor" font-weight="600">0 &lt; x &lt; y &lt; 1</text><text x="365.0" y="232.0" font-size="11" text-anchor="middle" class="t-mute">never 0 to 1 for both</text></svg>
<p><b>Marginals on a triangle</b> (problem set 6.20.10, $f(x,y)=8xy$ on $0\lt x\lt y\lt1$). Tap through:</p>
<div class="steps">
<div class="st">Sketch the support: the triangle above the diagonal $y=x$ (right panel). Every limit comes from this picture.</div>
<div class="st">$f_X$: fix $x$, then $y$ runs from $x$ up to 1. $f_X(x)=\int_x^1 8xy\,dy=4x(1-x^2)$, $0\lt x\lt1$. Check: $\int_0^1 4x(1-x^2)dx=2-1=1$.</div>
<div class="st">$f_Y$: fix $y$, then $x$ runs from 0 to $y$. $f_Y(y)=\int_0^y 8xy\,dx=4y^3$, $0\lt y\lt1$.</div>
<div class="st">Independence? $f_Xf_Y=16xy^3(1-x^2)\ne8xy$. Dependent, even though $8xy$ looks like "a function of $x$ times a function of $y$".</div>
<div class="st">Conditionals: $f(x\mid y)=\dfrac{8xy}{4y^3}=\dfrac{2x}{y^2}$ on $0\lt x\lt y$; $f(y\mid x)=\dfrac{8xy}{4x(1-x^2)}=\dfrac{2y}{1-x^2}$ on $x\lt y\lt1$.</div>
</div>
<div class="box tip"><p class="t">Rectangle test for independence</p><p>$X,Y$ are independent exactly when $f(x,y)=g(x)h(y)$ <b>and</b> the support is a rectangle (a product of intervals, possibly infinite). If the support is a triangle or any region where the allowed $y$ depends on $x$, they are dependent at once. Example: $25e^{-5(x+y)}=5e^{-5x}\cdot5e^{-5y}$ on $x,y\ge0$ passes both tests.</p></div>

<h2>3. Covariance and correlation</h2>
<div class="box formula"><p class="t">Formulas</p>
$$\operatorname{Cov}(X,Y)=E[(X-\mu_X)(Y-\mu_Y)]=E(XY)-E(X)E(Y)$$
$$E(XY)=\sum_i\sum_j x_iy_j\,p(x_i,y_j)\quad\text{or}\quad\iint xy\,f(x,y)\,dx\,dy$$
$$\rho_{XY}=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y},\qquad -1\le\rho\le1$$
$$\operatorname{Var}(aX+bY)=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)+2ab\operatorname{Cov}(X,Y)$$
<p>Independent $\Rightarrow$ $\operatorname{Cov}=0$. The converse is false: zero covariance only means no <i>linear</i> relation.</p></div>
<svg class="fig" viewBox="0 0 480 214" role="img" aria-label="Three scatter plots: positive correlation, zero correlation with a curve, negative correlation"><text x="10.0" y="16.0" font-size="12" class="t-acc">Correlation measures straight-line pattern only</text><rect x="15.0" y="40.0" width="130.0" height="130.0" rx="0" class="s-gray f-bg" stroke-width="1"/><circle cx="17.5" cy="151.8" r="3" class="d-blue"/><circle cx="22.5" cy="157.5" r="3" class="d-blue"/><circle cx="27.5" cy="152.5" r="3" class="d-blue"/><circle cx="32.5" cy="136.8" r="3" class="d-blue"/><circle cx="37.5" cy="123.0" r="3" class="d-blue"/><circle cx="42.5" cy="147.9" r="3" class="d-blue"/><circle cx="47.5" cy="115.5" r="3" class="d-blue"/><circle cx="52.5" cy="111.7" r="3" class="d-blue"/><circle cx="57.5" cy="131.3" r="3" class="d-blue"/><circle cx="62.5" cy="124.4" r="3" class="d-blue"/><circle cx="67.5" cy="120.1" r="3" class="d-blue"/><circle cx="72.5" cy="102.1" r="3" class="d-blue"/><circle cx="77.5" cy="93.9" r="3" class="d-blue"/><circle cx="82.5" cy="93.6" r="3" class="d-blue"/><circle cx="87.5" cy="114.5" r="3" class="d-blue"/><circle cx="92.5" cy="110.9" r="3" class="d-blue"/><circle cx="97.5" cy="93.2" r="3" class="d-blue"/><circle cx="102.5" cy="79.8" r="3" class="d-blue"/><circle cx="107.5" cy="80.3" r="3" class="d-blue"/><circle cx="112.5" cy="87.9" r="3" class="d-blue"/><circle cx="117.5" cy="91.0" r="3" class="d-blue"/><circle cx="122.5" cy="68.9" r="3" class="d-blue"/><circle cx="127.5" cy="78.2" r="3" class="d-blue"/><circle cx="132.5" cy="49.8" r="3" class="d-blue"/><circle cx="137.5" cy="57.3" r="3" class="d-blue"/><circle cx="142.5" cy="56.7" r="3" class="d-blue"/><text x="80.0" y="188.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">ρ near +1</text><text x="80.0" y="204.0" font-size="10" text-anchor="middle" class="t-mute">rises together</text><rect x="175.0" y="40.0" width="130.0" height="130.0" rx="0" class="s-gray f-bg" stroke-width="1"/><circle cx="177.5" cy="140.5" r="3" class="d-amber"/><circle cx="182.5" cy="139.0" r="3" class="d-amber"/><circle cx="187.5" cy="117.3" r="3" class="d-amber"/><circle cx="192.5" cy="116.3" r="3" class="d-amber"/><circle cx="197.5" cy="106.4" r="3" class="d-amber"/><circle cx="202.5" cy="97.6" r="3" class="d-amber"/><circle cx="207.5" cy="75.2" r="3" class="d-amber"/><circle cx="212.5" cy="89.9" r="3" class="d-amber"/><circle cx="217.5" cy="61.1" r="3" class="d-amber"/><circle cx="222.5" cy="59.4" r="3" class="d-amber"/><circle cx="227.5" cy="59.0" r="3" class="d-amber"/><circle cx="232.5" cy="73.7" r="3" class="d-amber"/><circle cx="237.5" cy="66.0" r="3" class="d-amber"/><circle cx="242.5" cy="46.2" r="3" class="d-amber"/><circle cx="247.5" cy="57.2" r="3" class="d-amber"/><circle cx="252.5" cy="66.1" r="3" class="d-amber"/><circle cx="257.5" cy="82.5" r="3" class="d-amber"/><circle cx="262.5" cy="59.7" r="3" class="d-amber"/><circle cx="267.5" cy="89.6" r="3" class="d-amber"/><circle cx="272.5" cy="86.2" r="3" class="d-amber"/><circle cx="277.5" cy="97.1" r="3" class="d-amber"/><circle cx="282.5" cy="113.2" r="3" class="d-amber"/><circle cx="287.5" cy="125.9" r="3" class="d-amber"/><circle cx="292.5" cy="140.2" r="3" class="d-amber"/><circle cx="297.5" cy="148.2" r="3" class="d-amber"/><circle cx="302.5" cy="145.4" r="3" class="d-amber"/><text x="240.0" y="188.0" font-size="12" text-anchor="middle" class="t-amber" font-weight="600">ρ ≈ 0</text><text x="240.0" y="204.0" font-size="10" text-anchor="middle" class="t-mute">curved, still dependent</text><rect x="335.0" y="40.0" width="130.0" height="130.0" rx="0" class="s-gray f-bg" stroke-width="1"/><circle cx="337.5" cy="63.5" r="3" class="d-red"/><circle cx="342.5" cy="56.1" r="3" class="d-red"/><circle cx="347.5" cy="59.6" r="3" class="d-red"/><circle cx="352.5" cy="54.8" r="3" class="d-red"/><circle cx="357.5" cy="66.2" r="3" class="d-red"/><circle cx="362.5" cy="80.5" r="3" class="d-red"/><circle cx="367.5" cy="94.8" r="3" class="d-red"/><circle cx="372.5" cy="82.5" r="3" class="d-red"/><circle cx="377.5" cy="94.4" r="3" class="d-red"/><circle cx="382.5" cy="75.7" r="3" class="d-red"/><circle cx="387.5" cy="95.3" r="3" class="d-red"/><circle cx="392.5" cy="94.1" r="3" class="d-red"/><circle cx="397.5" cy="99.8" r="3" class="d-red"/><circle cx="402.5" cy="108.0" r="3" class="d-red"/><circle cx="407.5" cy="109.8" r="3" class="d-red"/><circle cx="412.5" cy="118.3" r="3" class="d-red"/><circle cx="417.5" cy="111.2" r="3" class="d-red"/><circle cx="422.5" cy="135.3" r="3" class="d-red"/><circle cx="427.5" cy="134.8" r="3" class="d-red"/><circle cx="432.5" cy="123.6" r="3" class="d-red"/><circle cx="437.5" cy="126.2" r="3" class="d-red"/><circle cx="442.5" cy="155.2" r="3" class="d-red"/><circle cx="447.5" cy="141.4" r="3" class="d-red"/><circle cx="452.5" cy="146.4" r="3" class="d-red"/><circle cx="457.5" cy="158.7" r="3" class="d-red"/><circle cx="462.5" cy="146.9" r="3" class="d-red"/><text x="400.0" y="188.0" font-size="12" text-anchor="middle" class="t-red" font-weight="600">ρ near −1</text><text x="400.0" y="204.0" font-size="10" text-anchor="middle" class="t-mute">one up, other down</text></svg>
<div class="tw"><table><tr><th class="l">Property</th><th>Independent</th><th>Uncorrelated (Cov = 0)</th></tr>
<tr><td class="l">Definition</td><td class="g">$p(x,y)=p_X(x)p_Y(y)$ for every cell</td><td class="y">$E(XY)=E(X)E(Y)$ only</td></tr>
<tr><td class="l">Implies the other?</td><td class="g">yes, independent $\Rightarrow$ uncorrelated</td><td class="r">no (e.g. $Y=X^2$, $X$ symmetric)</td></tr>
<tr><td class="l">$\operatorname{Var}(X+Y)$</td><td class="g">$\operatorname{Var}X+\operatorname{Var}Y$</td><td class="g">$\operatorname{Var}X+\operatorname{Var}Y$ as well</td></tr>
<tr><td class="l">$E(X\mid Y=y)$</td><td class="g">$=E(X)$ for every $y$</td><td class="r">can change with $y$</td></tr>
<tr><td class="l">How to prove</td><td class="b">all cells, or factorise on a rectangle</td><td class="b">compute one number</td></tr></table></div>
<div class="box formula"><p class="t">Covariance rules</p>
<p>$\operatorname{Cov}(aX+b,\,cY+d)=ac\operatorname{Cov}(X,Y)$; $\operatorname{Cov}(X,X)=\operatorname{Var}(X)$; $\operatorname{Var}(X-Y)=\operatorname{Var}X+\operatorname{Var}Y-2\operatorname{Cov}(X,Y)$. Correlation is unchanged by $aX+b$ with $a\gt0$ (it has no units).</p></div>

<h2>4. Worked examples</h2>
<div class="reveal"><button type="button" class="btn">Try it first: what does each exam phrase ask for?</button><div hidden><ul><li>"Find the marginal of $X$": sum (or integrate) out $y$.</li><li>"Conditional distribution of $Y$ given $X=2$": the $X=2$ slice divided by $P(X=2)$; it must add to 1.</li><li>"Are $X$ and $Y$ independent?": compare $f$ with $f_Xf_Y$ everywhere; one failing cell proves dependence.</li><li>"Find $E[(X-\bar X)(Y-\bar Y)]$": that is just $\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.</li></ul></div></div>
<div class="wex"><p class="lab">Worked example 1 (joint table)</p>
<p class="q">$X$ = number of failed logins (0, 1, 2) and $Y$ = security level of the account (1, 2, 3) have the joint pmf below. Find the marginals, $E(X)$, $E(Y)$, $\operatorname{Cov}(X,Y)$, $P(Y=y\mid X=1)$ and decide whether $X$ and $Y$ are independent.</p>
<div class="tw"><table><tr><th>X \ Y</th><th>1</th><th>2</th><th>3</th><th>p_X</th></tr>
<tr><th>0</th><td>0.10</td><td>0.20</td><td>0.10</td><td>0.40</td></tr>
<tr><th>1</th><td>0.05</td><td>0.10</td><td>0.15</td><td>0.30</td></tr>
<tr><th>2</th><td>0.10</td><td>0.10</td><td>0.10</td><td>0.30</td></tr>
<tr><th>p_Y</th><td>0.25</td><td>0.40</td><td>0.35</td><td>1</td></tr></table></div>
<p class="sol">Solution</p>
<ol><li>Row sums give $p_X$: 0.4, 0.3, 0.3. Column sums give $p_Y$: 0.25, 0.4, 0.35.</li>
<li>$E(X)=0.3+0.6=0.9$; $E(Y)=0.25+0.8+1.05=2.1$.</li>
<li>$E(XY)=1(1\cdot0.05+2\cdot0.1+3\cdot0.15)+2(1\cdot0.1+2\cdot0.1+3\cdot0.1)=0.7+1.2=1.9$.</li>
<li>$\operatorname{Cov}=1.9-0.9(2.1)=1.9-1.89=0.01$.</li>
<li>$P(Y=y\mid X=1)=0.05/0.3,\ 0.1/0.3,\ 0.15/0.3=\tfrac16,\tfrac13,\tfrac12$.</li>
<li>Independence: $p(0,2)=0.2$ but $p_X(0)p_Y(2)=0.4(0.4)=0.16$. Not equal, so not independent.</li></ol>
<p class="ans">Answer: Cov = 0.01; conditional pmf 1/6, 1/3, 1/2; X and Y are dependent. (The correlation is $\rho=0.01/\sqrt{0.69\times0.59}\approx0.0157$.)</p></div>

<div class="wex"><p class="lab">Worked example 2 (continuous, find k)</p>
<p class="q">$f(x,y)=k(x+y)$ for $0\lt x\lt1$, $0\lt y\lt1$. Find $k$, the marginal of $X$, $P(X+Y\lt1)$ and $\operatorname{Cov}(X,Y)$.</p>
<p class="sol">Solution</p>
<ol><li>$\int_0^1\int_0^1(x+y)\,dy\,dx=\int_0^1\left(x+\tfrac12\right)dx=1$, so $k=1$.</li>
<li>$f_X(x)=\int_0^1(x+y)dy=x+\tfrac12$, $0\lt x\lt1$. By symmetry $f_Y(y)=y+\tfrac12$.</li>
<li>$P(X+Y\lt1)=\int_0^1\int_0^{1-x}(x+y)\,dy\,dx=\int_0^1\left[x(1-x)+\tfrac{(1-x)^2}{2}\right]dx=\tfrac16+\tfrac16=\tfrac13$.</li>
<li>$E(X)=\int_0^1x\left(x+\tfrac12\right)dx=\tfrac13+\tfrac14=\tfrac7{12}=E(Y)$.</li>
<li>$E(XY)=\int_0^1\int_0^1xy(x+y)\,dy\,dx=\int_0^1\left(\tfrac{x^2}{2}+\tfrac{x}{3}\right)dx=\tfrac16+\tfrac16=\tfrac13$.</li>
<li>$\operatorname{Cov}=\tfrac13-\tfrac{49}{144}=-\tfrac{1}{144}$.</li></ol>
<p class="ans">Answer: $k=1$; $f_X=x+\tfrac12$; $P(X+Y\lt1)=\tfrac13$; Cov $=-\tfrac1{144}\approx-0.0069$. Since $f(x,y)\ne f_X f_Y$, they are dependent.</p></div>

<div class="wex"><p class="lab">Worked example 3 (independent router delays)</p>
<p class="q">Delays (ms) at two routers have joint pdf $f(x,y)=ke^{-(2x+3y)}$, $x,y\gt0$. Find $k$, show that $X$ and $Y$ are independent, and find $P(X\lt1,\,Y\lt1)$.</p>
<p class="sol">Solution</p>
<ol><li>$\int_0^\infty\int_0^\infty e^{-2x}e^{-3y}dy\,dx=\tfrac12\cdot\tfrac13=\tfrac16$, so $k=6$.</li>
<li>$f_X(x)=\int_0^\infty6e^{-2x-3y}dy=2e^{-2x}$ and $f_Y(y)=3e^{-3y}$. Their product is $6e^{-(2x+3y)}=f(x,y)$, so independent.</li>
<li>$P(X\lt1,Y\lt1)=(1-e^{-2})(1-e^{-3})\approx0.8647\times0.9502\approx0.8216$.</li></ol>
<p class="ans">Answer: $k=6$; independent; 0.8216.</p></div>

<div class="box exam"><p class="t">Asked in FAT F1 Nov 2026, Q2</p><p>A bivariate table with $X=0,1,2$ and $Y=1,\dots,6$: find $P(X\le1)$, $P(Y\le3)$, $P(X\le1,Y\le3)$, $P(X\le1\mid Y\le3)$ and $P(Y\le3\mid X\le1)$. Worked example 4 below is that question.</p></div>
<div class="wex"><p class="lab">Worked example 4 (asked in FAT F1 Nov 2026, Q2)</p>
<p class="q">The joint pmf of $(X,Y)$ is given in the grid. Find $P(X\le1)$, $P(Y\le3)$, $P(X\le1,Y\le3)$, $P(X\le1\mid Y\le3)$ and $P(Y\le3\mid X\le1)$.</p>
<svg class="fig" viewBox="0 0 510 196" role="img" aria-label="FAT F1 Q2: joint pmf, darker = more likely"><text x="10.0" y="16.0" font-size="12" class="t-acc">FAT F1 Q2: joint pmf, darker = more likely</text><text x="48.0" y="36.0" font-size="10" text-anchor="end" class="t-mute">X ↓  Y →</text><text x="87.0" y="38.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">1</text><text x="149.0" y="38.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">2</text><text x="211.0" y="38.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">3</text><text x="273.0" y="38.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">4</text><text x="335.0" y="38.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">5</text><text x="397.0" y="38.0" font-size="12" text-anchor="middle" class="t-blue" font-weight="600">6</text><text x="459.0" y="38.0" font-size="11" text-anchor="middle" class="t-green" font-weight="600">p(x)</text><text x="46.0" y="65.0" font-size="12" text-anchor="end" class="t-blue" font-weight="600">0</text><rect x="56.0" y="46.0" width="62.0" height="30.0" rx="0" class="s-amber f-amber" stroke-width="1"/><text x="87.0" y="65.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><rect x="118.0" y="46.0" width="62.0" height="30.0" rx="0" class="s-amber f-amber" stroke-width="1"/><text x="149.0" y="65.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><rect x="180.0" y="46.0" width="62.0" height="30.0" rx="0" class="s-amber f-amber" stroke-width="1"/><text x="211.0" y="65.0" font-size="11" text-anchor="middle" fill="currentColor">1/32</text><rect x="242.0" y="46.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><rect x="243.0" y="47.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><text x="273.0" y="65.0" font-size="11" text-anchor="middle" fill="currentColor">2/32</text><rect x="304.0" y="46.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><rect x="305.0" y="47.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><text x="335.0" y="65.0" font-size="11" text-anchor="middle" fill="currentColor">2/32</text><rect x="366.0" y="46.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><rect x="367.0" y="47.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><rect x="367.0" y="47.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><text x="397.0" y="65.0" font-size="11" text-anchor="middle" fill="currentColor">3/32</text><rect x="428.0" y="46.0" width="62.0" height="30.0" rx="0" class="s-green f-green" stroke-width="1"/><text x="459.0" y="65.0" font-size="11" text-anchor="middle" class="t-green" font-weight="600">1/4</text><text x="46.0" y="95.0" font-size="12" text-anchor="end" class="t-blue" font-weight="600">1</text><rect x="56.0" y="76.0" width="62.0" height="30.0" rx="0" class="s-amber f-amber" stroke-width="1"/><text x="87.0" y="95.0" font-size="11" text-anchor="middle" fill="currentColor">1/16</text><rect x="118.0" y="76.0" width="62.0" height="30.0" rx="0" class="s-amber f-amber" stroke-width="1"/><text x="149.0" y="95.0" font-size="11" text-anchor="middle" fill="currentColor">1/16</text><rect x="180.0" y="76.0" width="62.0" height="30.0" rx="0" class="s-amber f-amber" stroke-width="1"/><text x="211.0" y="95.0" font-size="11" text-anchor="middle" fill="currentColor">1/8</text><rect x="242.0" y="76.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><rect x="243.0" y="77.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><rect x="243.0" y="77.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><text x="273.0" y="95.0" font-size="11" text-anchor="middle" fill="currentColor">1/8</text><rect x="304.0" y="76.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><rect x="305.0" y="77.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><rect x="305.0" y="77.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><text x="335.0" y="95.0" font-size="11" text-anchor="middle" fill="currentColor">1/8</text><rect x="366.0" y="76.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><rect x="367.0" y="77.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><rect x="367.0" y="77.0" width="60.0" height="28.0" rx="0" class="f-blue" stroke-width="0"/><text x="397.0" y="95.0" font-size="11" text-anchor="middle" fill="currentColor">1/8</text><rect x="428.0" y="76.0" width="62.0" height="30.0" rx="0" class="s-green f-green" stroke-width="1"/><text x="459.0" y="95.0" font-size="11" text-anchor="middle" class="t-green" font-weight="600">5/8</text><text x="46.0" y="125.0" font-size="12" text-anchor="end" class="t-blue" font-weight="600">2</text><rect x="56.0" y="106.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><text x="87.0" y="125.0" font-size="11" text-anchor="middle" fill="currentColor">1/32</text><rect x="118.0" y="106.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><text x="149.0" y="125.0" font-size="11" text-anchor="middle" fill="currentColor">1/32</text><rect x="180.0" y="106.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><text x="211.0" y="125.0" font-size="11" text-anchor="middle" fill="currentColor">1/64</text><rect x="242.0" y="106.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><text x="273.0" y="125.0" font-size="11" text-anchor="middle" fill="currentColor">1/64</text><rect x="304.0" y="106.0" width="62.0" height="30.0" rx="0" class="s-gray f-bg" stroke-width="1"/><text x="335.0" y="125.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><rect x="366.0" y="106.0" width="62.0" height="30.0" rx="0" class="s-blue f-blue" stroke-width="1"/><text x="397.0" y="125.0" font-size="11" text-anchor="middle" fill="currentColor">2/64</text><rect x="428.0" y="106.0" width="62.0" height="30.0" rx="0" class="s-green f-green" stroke-width="1"/><text x="459.0" y="125.0" font-size="11" text-anchor="middle" class="t-green" font-weight="600">1/8</text><text x="46.0" y="155.0" font-size="11" text-anchor="end" class="t-purple" font-weight="600">p(y)</text><rect x="56.0" y="136.0" width="62.0" height="30.0" rx="0" class="s-purple f-purple" stroke-width="1"/><text x="87.0" y="155.0" font-size="11" text-anchor="middle" class="t-purple" font-weight="600">3/32</text><rect x="118.0" y="136.0" width="62.0" height="30.0" rx="0" class="s-purple f-purple" stroke-width="1"/><text x="149.0" y="155.0" font-size="11" text-anchor="middle" class="t-purple" font-weight="600">3/32</text><rect x="180.0" y="136.0" width="62.0" height="30.0" rx="0" class="s-purple f-purple" stroke-width="1"/><text x="211.0" y="155.0" font-size="11" text-anchor="middle" class="t-purple" font-weight="600">11/64</text><rect x="242.0" y="136.0" width="62.0" height="30.0" rx="0" class="s-purple f-purple" stroke-width="1"/><text x="273.0" y="155.0" font-size="11" text-anchor="middle" class="t-purple" font-weight="600">13/64</text><rect x="304.0" y="136.0" width="62.0" height="30.0" rx="0" class="s-purple f-purple" stroke-width="1"/><text x="335.0" y="155.0" font-size="11" text-anchor="middle" class="t-purple" font-weight="600">3/16</text><rect x="366.0" y="136.0" width="62.0" height="30.0" rx="0" class="s-purple f-purple" stroke-width="1"/><text x="397.0" y="155.0" font-size="11" text-anchor="middle" class="t-purple" font-weight="600">1/4</text><rect x="428.0" y="136.0" width="62.0" height="30.0" rx="0" class="s-acc f-acc" stroke-width="1"/><text x="459.0" y="155.0" font-size="11" text-anchor="middle" class="t-acc" font-weight="600">1</text><text x="10.0" y="188.0" font-size="11" class="t-mute">Amber block: X ≤ 1 and Y ≤ 3, total 9/32. Green: row sums; purple: column sums.</text></svg>
<p class="sol">Solution</p>
<ol><li>Check the table: row sums $\tfrac14+\tfrac58+\tfrac18=1$. Good.</li>
<li>$P(X\le1)=P(X=0)+P(X=1)=\tfrac14+\tfrac58=\tfrac78$.</li>
<li>$P(Y\le3)=\tfrac3{32}+\tfrac3{32}+\tfrac{11}{64}=\tfrac{23}{64}$ (first three column sums).</li>
<li>$P(X\le1,Y\le3)$ = the amber block $=\left(0+0+\tfrac1{32}\right)+\left(\tfrac1{16}+\tfrac1{16}+\tfrac18\right)=\tfrac1{32}+\tfrac14=\tfrac9{32}$.</li>
<li>$P(X\le1\mid Y\le3)=\dfrac{9/32}{23/64}=\tfrac{18}{23}\approx0.7826$.</li>
<li>$P(Y\le3\mid X\le1)=\dfrac{9/32}{7/8}=\tfrac9{28}\approx0.3214$.</li></ol>
<p class="ans">Answer: $\tfrac78$, $\tfrac{23}{64}$, $\tfrac9{32}$, $\tfrac{18}{23}$, $\tfrac9{28}$. Extra: $p(0,1)=0$ but $p_X(0)p_Y(1)=\tfrac14\cdot\tfrac3{32}=\tfrac3{128}$, so $X,Y$ are dependent; $E(X)=\tfrac78$, $E(Y)=\tfrac{259}{64}$, $E(XY)=\tfrac{103}{32}$, $\operatorname{Cov}=-\tfrac{165}{512}\approx-0.3223$.</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 F1 2026-27, Q3 (10 marks)</p><p>$f(x,y)=25e^{-5(x+y)}$, $x,y\ge0$: (a) are $X,Y$ independent? (b) is $E(X\mid Y=5)=E(X)$? (c) find $E[(X-\bar X)(Y-\bar Y)]$. The answer key gives (a) independent, (b) yes, both $\tfrac15$, (c) 0.</p></div>
<div class="wex"><p class="lab">Worked example 5 (asked in CAT-1 F1 2026-27, Q3)</p>
<p class="q">$f(x,y)=25e^{-5(x+y)}$ for $x,y\ge0$. Answer (a), (b), (c) above.</p>
<p class="sol">Solution</p>
<ol><li>(a) $f_X(x)=\int_0^\infty25e^{-5x}e^{-5y}dy=25e^{-5x}\cdot\tfrac15=5e^{-5x}$; likewise $f_Y(y)=5e^{-5y}$. Then $f_Xf_Y=25e^{-5(x+y)}=f$ everywhere, so independent.</li>
<li>(b) $f(x\mid y)=f/f_Y=5e^{-5x}$, the same for every $y$. So $E(X\mid Y=5)=\int_0^\infty5xe^{-5x}dx=\tfrac15=E(X)$. Yes.</li>
<li>(c) $E[(X-\bar X)(Y-\bar Y)]=\operatorname{Cov}(X,Y)$. Check directly: $E(XY)=E(X)E(Y)=\tfrac1{25}$, so $\operatorname{Cov}=\tfrac1{25}-\tfrac15\cdot\tfrac15=0$.</li></ol>
<p class="ans">Answer: (a) independent; (b) yes, $E(X\mid Y=5)=E(X)=\tfrac15$; (c) 0.</p></div>

<div class="box exam"><p class="t">Asked in CAT-1 G1 2026-27, Q3</p><p>$f(x,y)=\tfrac23(x+2y)$ on $0\le x\le1$, $0\le y\le1$: find the marginal distributions of $X$ and $Y$ and the covariance. Worked example 6.</p></div>
<div class="wex"><p class="lab">Worked example 6 (asked in CAT-1 G1 2026-27, Q3)</p>
<p class="q">$f(x,y)=\tfrac23(x+2y)$ on the unit square. Find $f_X$, $f_Y$ and $\operatorname{Cov}(X,Y)$.</p>
<p class="sol">Solution</p>
<ol><li>$f_X(x)=\tfrac23\int_0^1(x+2y)dy=\tfrac23(x+1)$, $0\le x\le1$. Check: $\tfrac23\left(\tfrac12+1\right)=1$.</li>
<li>$f_Y(y)=\tfrac23\int_0^1(x+2y)dx=\tfrac23\left(\tfrac12+2y\right)=\tfrac13(1+4y)$, $0\le y\le1$. Check: $\tfrac13(1+2)=1$.</li>
<li>$E(X)=\tfrac23\int_0^1x(x+1)dx=\tfrac23\left(\tfrac13+\tfrac12\right)=\tfrac59$. $E(Y)=\tfrac13\int_0^1y(1+4y)dy=\tfrac13\left(\tfrac12+\tfrac43\right)=\tfrac{11}{18}$.</li>
<li>$E(XY)=\tfrac23\int_0^1\int_0^1(x^2y+2xy^2)\,dx\,dy=\tfrac23\left(\tfrac16+\tfrac13\right)=\tfrac13$.</li>
<li>$\operatorname{Cov}=\tfrac13-\tfrac59\cdot\tfrac{11}{18}=\tfrac{54-55}{162}=-\tfrac1{162}\approx-0.00617$.</li></ol>
<p class="ans">Answer: $f_X=\tfrac23(x+1)$, $f_Y=\tfrac13(1+4y)$, $\operatorname{Cov}=-\tfrac1{162}$. With $\operatorname{Var}X=\tfrac{13}{162}$, $\operatorname{Var}Y=\tfrac{23}{324}$ the correlation is $\approx-0.0818$: almost no linear link, but $f\ne f_Xf_Y$, so dependent.</p></div>

<div class="wex"><p class="lab">Worked example 7 (problem set 6.20.2: read the table the right way round)</p>
<p class="q">Columns are $X=1,2,3$ and rows are $Y=1,2,3$:</p>
<div class="tw"><table><tr><th>Y \ X</th><th>1</th><th>2</th><th>3</th></tr>
<tr><th>1</th><td>1/12</td><td class="b">1/6</td><td>0</td></tr>
<tr><th>2</th><td>0</td><td class="b">1/9</td><td>1/5</td></tr>
<tr><th>3</th><td>1/18</td><td class="b">1/4</td><td>2/15</td></tr></table></div>
<p class="q">Find the conditional distribution of $Y$ given $X=2$.</p>
<p class="sol">Solution</p>
<ol><li>$X=2$ is the shaded <b>column</b>: $P(X=2)=\tfrac16+\tfrac19+\tfrac14=\tfrac{19}{36}$.</li>
<li>$P(Y=1\mid X=2)=\tfrac{1/6}{19/36}=\tfrac6{19}$, $P(Y=2\mid X=2)=\tfrac{1/9}{19/36}=\tfrac4{19}$, $P(Y=3\mid X=2)=\tfrac{1/4}{19/36}=\tfrac9{19}$.</li>
<li>Check: $6+4+9=19$, so they add to 1. (The whole table adds to 1 too.)</li></ol>
<p class="ans">Answer: $Y\mid X=2$ takes 1, 2, 3 with probabilities $\tfrac6{19},\tfrac4{19},\tfrac9{19}$.</p></div>
<div class="box danger"><p class="t">Problem set check (6.20.2)</p><p>The printed solution writes $P[X=2]=P[X=2,Y=1]+P[X=2,Y=2]+P[X=3,Y=2]$; the last term should be $P[X=2,Y=3]=\tfrac14$ (the numbers used, $\tfrac16+\tfrac19+\tfrac14$, are the right ones). Its closing line says "given X=3"; it is the distribution given $X=2$. Problem 6.20.10 also names the joint <i>density</i> $F(x,y)$; capital $F$ normally means the CDF, so write $f$.</p></div>

<div class="wex"><p class="lab">Worked example 8 (from the class slides: $f=xy/96$)</p>
<p class="q">$f(x,y)=\dfrac{xy}{96}$ for $0\lt x\lt4$, $1\lt y\lt5$. Find $E(X)$, $E(Y)$, $E(XY)$, $E(2X+3Y)$, $\operatorname{Var}(X)$, $\operatorname{Cov}(X,Y)$ and $P(X+Y\lt3)$.</p>
<p class="sol">Solution</p>
<ol><li>Marginals: $f_X=\int_1^5\tfrac{xy}{96}dy=\tfrac{12x}{96}=\tfrac x8$ on $(0,4)$; $f_Y=\int_0^4\tfrac{xy}{96}dx=\tfrac{8y}{96}=\tfrac y{12}$ on $(1,5)$. The product is $f$ on a rectangle: independent.</li>
<li>$E(X)=\int_0^4\tfrac{x^2}8dx=\tfrac83$; $E(Y)=\int_1^5\tfrac{y^2}{12}dy=\tfrac{124}{36}=\tfrac{31}9$.</li>
<li>$E(XY)=E(X)E(Y)=\tfrac{248}{27}$, so $\operatorname{Cov}=0$. $E(2X+3Y)=\tfrac{16}3+\tfrac{31}3=\tfrac{47}3$.</li>
<li>$E(X^2)=\int_0^4\tfrac{x^3}8dx=8$, so $\operatorname{Var}X=8-\tfrac{64}9=\tfrac89$.</li>
<li>$X+Y\lt3$ inside the support: $1\lt y\lt3-x$, $0\lt x\lt2$. $P=\int_0^2\tfrac x{96}\cdot\tfrac{(3-x)^2-1}{2}dx=\tfrac1{192}\int_0^2(x^3-6x^2+8x)dx=\tfrac{4}{192}=\tfrac1{48}$.</li></ol>
<p class="ans">Answer: $\tfrac83$, $\tfrac{31}9$, $\tfrac{248}{27}$, $\tfrac{47}3$, $\tfrac89$, 0, $\tfrac1{48}\approx0.0208$.</p></div>

<div class="wex"><p class="lab">Worked example 9 (problem set 6.20.14: from a joint CDF)</p>
<p class="q">$F(x,y)=1-e^{-x}-e^{-y}+e^{-x-y}$ for $x,y\gt0$. Find $P(X+Y\gt3)$.</p>
<p class="sol">Solution</p>
<ol><li>Differentiate twice: $f=\dfrac{\partial^2F}{\partial x\,\partial y}=e^{-x-y}$, $x,y\gt0$. (Also $F=(1-e^{-x})(1-e^{-y})$: two independent Exp(1).)</li>
<li>$P(X+Y\le3)=\int_0^3e^{-x}\left(1-e^{-(3-x)}\right)dx=(1-e^{-3})-3e^{-3}$.</li>
<li>$P(X+Y\gt3)=1-(1-4e^{-3})=4e^{-3}$. The problem set gets the same with the substitution $v=x+y$, whose density is $ve^{-v}$.</li></ol>
<p class="ans">Answer: $4e^{-3}\approx0.1991$.</p></div>

<div class="wex"><p class="lab">Worked example 10 (problem set 6.20.12)</p>
<p class="q">$f(x,y)=6(1-x-y)$ for $x,y\gt0$, $x+y\lt1$. Are $X,Y$ independent? Find $\operatorname{Cov}(X,Y)$.</p>
<p class="sol">Solution</p>
<ol><li>Support is the triangle $x+y\lt1$ (left panel of the region figure): $f_X(x)=\int_0^{1-x}6(1-x-y)dy=3(1-x)^2$, and by symmetry $f_Y(y)=3(1-y)^2$.</li>
<li>$f_Xf_Y=9(1-x)^2(1-y)^2\ne6(1-x-y)$: dependent (the rectangle test already says so).</li>
<li>$E(X)=\int_0^1 3x(1-x)^2dx=\tfrac14=E(Y)$; $E(XY)=\int_0^1\int_0^{1-x}6xy(1-x-y)\,dy\,dx=\tfrac1{20}$.</li>
<li>$\operatorname{Cov}=\tfrac1{20}-\tfrac1{16}=-\tfrac1{80}$: negative, since a large $X$ leaves less room for $Y$.</li></ol>
<p class="ans">Answer: dependent; $\operatorname{Cov}=-\tfrac1{80}=-0.0125$.</p></div>

<div class="tool"><p class="tt">Joint pmf table tool <span>marginals, E[X], E[Y], Cov, correlation, independence</span></p>
<div class="row"><label>X values <input data-x="jx" value="0,1,2" size="12"></label><label>Y values <input data-x="jy" value="1,2,3" size="12"></label></div>
<p>Probabilities: one row per X value, one entry per Y value. Decimals or fractions (like 3/42) allowed.</p>
<div class="row"><textarea data-x="jp" rows="4" cols="34">0.10 0.20 0.10
0.05 0.10 0.15
0.10 0.10 0.10</textarea></div>
<div class="row"><button class="btn" data-x="jgo">Compute</button><button class="btn" data-x="jx1">Load: (2x+y)/42</button><button class="btn" data-x="jx2">Load: an independent table</button></div>
<div class="out" data-x="jout">Press Compute.</div>
</div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Checking independence in only one cell. Every cell must satisfy $p(x,y)=p_X(x)p_Y(y)$; one failure is enough to prove dependence.</li>
<li>Concluding "independent" from $\operatorname{Cov}=0$.</li>
<li>Wrong limits for regions like $X+Y\lt1$: sketch the region and let the inner limit depend on the outer variable.</li>
<li>Dividing by the wrong marginal for a conditional: given $X=x$, divide by $p_X(x)$ (the row total).</li>
<li>Reading a table the wrong way round. In problem set 6.20.2 the columns are $X$; "given $X=2$" is a column there.</li>
<li>Calling $8xy$ on $0\lt x\lt y\lt1$ independent because the formula factorises. The support must be a rectangle too.</li>
<li>Writing $f_X(x)$ with $y$ still in it, or forgetting to state the range of $x$.</li>
</ul></div>
<div class="box note"><p class="t">Edge cases</p><ul>
<li>A zero cell, such as $p(0,1)=0$ in the FAT table, settles dependence at once whenever both marginals are positive there.</li>
<li>$E(X\mid Y=y)$ is a function of $y$; it is a constant only when it does not depend on $y$ (always so under independence).</li>
<li>$\rho$ is undefined when a variance is 0 (a constant variable).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">Marginal from a joint table</div><div class="bk">Row total gives $p_X(x)$; column total gives $p_Y(y)$</div></div>
<div class="flip"><div class="fr">Conditional $P(Y=y\mid X=x)$</div><div class="bk">$p(x,y)/p_X(x)$; adds to 1 over $y$</div></div>
<div class="flip"><div class="fr">Independence test</div><div class="bk">$f=f_Xf_Y$ everywhere; for a pdf: factorises and support is a rectangle</div></div>
<div class="flip"><div class="fr">$\operatorname{Cov}(X,Y)$</div><div class="bk">$E(XY)-E(X)E(Y)$, which is $E[(X-\bar X)(Y-\bar Y)]$</div></div>
<div class="flip"><div class="fr">Cov = 0 means</div><div class="bk">No linear relation only; independence does not follow ($Y=X^2$)</div></div>
<div class="flip"><div class="fr">$\operatorname{Var}(aX+bY)$</div><div class="bk">$a^2\operatorname{Var}X+b^2\operatorname{Var}Y+2ab\operatorname{Cov}(X,Y)$</div></div>
<div class="flip"><div class="fr">Joint CDF to pdf</div><div class="bk">$f=\partial^2F/\partial x\,\partial y$</div></div>
</div>
`,
  quiz: [
    {q: 'The marginal pmf of X is obtained from a joint table by', o: ['multiplying across a row', 'summing across each row (over y)', 'summing the diagonal', 'dividing by the column total'], a: 1, w: 'p_X(x) = Σ_y p(x, y): add along the row of that x. Multiplying marginals is the independence test, the diagonal means nothing special, and dividing by a total gives a conditional.'},
    {q: 'E(X) = 2, E(Y) = 3, E(XY) = 7. Cov(X, Y) is', o: ['1', '−1', '13', '6'], a: 0, w: 'Cov = E(XY) − E(X)E(Y) = 7 − 6 = 1. −1 subtracts the wrong way round, 13 adds instead of subtracting, and 6 is only E(X)E(Y).'},
    {q: 'If X and Y are independent, then', o: ['Cov(X, Y) = 1', 'Cov(X, Y) = 0', 'ρ = 1', 'E(XY) = E(X) + E(Y)'], a: 1, w: 'Independence gives E(XY) = E(X)E(Y), so Cov = 0. ρ = 1 is perfect linear dependence, the opposite case; E(XY) = E(X) + E(Y) is not a rule at all.'},
    {q: 'Cov(X, Y) = 0 implies', o: ['X and Y are independent', 'no linear relationship; they may still be dependent', 'X = Y', 'Var(X) = Var(Y)'], a: 1, w: 'Zero covariance rules out only a straight-line trend. X uniform on {−1, 0, 1} with Y = X² has Cov = 0, yet Y is completely fixed by X. Covariance says nothing about the variances.'},
    {q: 'Var(X) = 4, Var(Y) = 9, Cov(X, Y) = 3. Var(X + Y) is', o: ['13', '16', '19', '10'], a: 2, w: '4 + 9 + 2(3) = 19. 13 forgets the covariance, 16 adds it only once, 10 subtracts it.'},
    {q: String.raw`$f(x,y)=k$ on the square $0\lt x\lt2$, $0\lt y\lt2$. Then $k$ is`, o: ['1/2', '1/4', '2', '4'], a: 1, w: 'k × area = 1 and the area is 4, so k = 1/4. 1/2 uses the side instead of the area; 2 and 4 are the side and area themselves.'},
    {q: 'ρ(X, Y) = −1 means', o: ['no relation', 'a perfect decreasing linear relation', 'independence', 'X and Y have equal variances'], a: 1, w: 'All points lie on one straight line with negative slope. No relation or independence would give ρ = 0; equal variances say nothing about ρ.'},
    {q: 'FAT table: P(X ≤ 1, Y ≤ 3) = 9/32 and P(Y ≤ 3) = 23/64. P(X ≤ 1 | Y ≤ 3) is', o: ['18/23', '9/28', '9/32', '23/64'], a: 0, w: '(9/32) ÷ (23/64) = 18/23. 9/28 divides by P(X ≤ 1) = 7/8, which gives P(Y ≤ 3 | X ≤ 1) instead; 9/32 is the joint probability, not conditioned; 23/64 is the condition itself.'},
    {q: String.raw`$f(x,y)=8xy$ on $0\lt x\lt y\lt1$. Are $X$ and $Y$ independent?`, o: ['Yes, because 8xy = (ax)(by) factorises', 'No, because the support is a triangle, not a rectangle', 'Yes, because Cov = 0', 'Cannot be decided'], a: 1, w: 'The formula factorises but the region does not: knowing Y = 0.2 forces X < 0.2. The marginals 4x(1 − x²) and 4y³ multiply to something other than 8xy, and Cov is 4/225, not 0.'},
    {q: String.raw`For $f(x,y)=8xy$ on $0\lt x\lt y\lt1$, the marginal $f_X(x)$ is`, o: ['4x', '4x(1 − x²)', '4x³', '8x'], a: 1, w: 'For fixed x, y runs from x to 1: ∫ 8xy dy = 4x(1 − x²). 4x integrates y over 0 to 1 and ignores the triangle; 4x³ uses y from 0 to x, the region below the diagonal.'},
    {q: String.raw`$f(x,y)=25e^{-5(x+y)}$, $x,y\ge0$. $E(X\mid Y=5)$ is`, o: ['1/5', '5', '1', '1/25'], a: 0, w: 'f factorises into 5e^{−5x} × 5e^{−5y} on a rectangle, so X and Y are independent and E(X | Y = 5) = E(X) = 1/5. 5 is the rate, not the mean; 1/25 is E(XY).'},
    {q: 'Var(X) = 4, Var(Y) = 9, Cov(X, Y) = 3. Var(X − Y) is', o: ['7', '19', '13', '−5'], a: 0, w: 'Var(X − Y) = 4 + 9 − 2(3) = 7. 19 uses +2 Cov, 13 drops the covariance, and a variance is never negative.'},
    {q: 'Cov(X, Y) = 0.5. Cov(2X + 1, 3Y − 4) is', o: ['3', '6', '0.5', '1.5'], a: 0, w: 'Added constants drop out and multipliers come out: 2 × 3 × 0.5 = 3. 6 forgets the 0.5, 0.5 ignores the scaling, 1.5 uses only one of the factors.'},
    {q: 'For a fixed x, the sum over y of P(Y = y | X = x) equals', o: ['p_X(x)', '1', 'a number that depends on x', '0'], a: 1, w: 'A conditional pmf is a full distribution: Σ p(x, y) / p_X(x) = p_X(x) / p_X(x) = 1. p_X(x) is the row total before dividing.'}
  ],
  exam: [
    {q: 'The joint probability mass function of (X, Y) is p(x, y) = k(2x + y), x = 0, 1, 2; y = 0, 1, 2, 3. Find (i) k, (ii) the marginal distributions of X and Y, (iii) P(X ≤ 1, Y ≤ 2), (iv) the conditional distribution of Y given X = 2, (v) Cov(X, Y), and (vi) whether X and Y are independent.', m: 10, ans: String.raw`
<p><b>(i)</b> Table of $2x+y$:</p>
<div class="tw"><table><tr><th>X \ Y</th><th>0</th><th>1</th><th>2</th><th>3</th><th>row sum</th></tr>
<tr><th>0</th><td>0</td><td>1</td><td>2</td><td>3</td><td>6</td></tr>
<tr><th>1</th><td>2</td><td>3</td><td>4</td><td>5</td><td>14</td></tr>
<tr><th>2</th><td>4</td><td>5</td><td>6</td><td>7</td><td>22</td></tr>
<tr><th>col sum</th><td>6</td><td>9</td><td>12</td><td>15</td><td>42</td></tr></table></div>
<p>$42k=1\Rightarrow k=\tfrac1{42}$.</p>
<p><b>(ii)</b> $P(X=0,1,2)=\tfrac6{42},\tfrac{14}{42},\tfrac{22}{42}$ i.e. $\tfrac17,\tfrac13,\tfrac{11}{21}$. $P(Y=0,1,2,3)=\tfrac6{42},\tfrac9{42},\tfrac{12}{42},\tfrac{15}{42}$.</p>
<p><b>(iii)</b> $P(X\le1,Y\le2)=\tfrac{0+1+2+2+3+4}{42}=\tfrac{12}{42}=\tfrac27$.</p>
<p><b>(iv)</b> $P(Y=y\mid X=2)=\tfrac{p(2,y)}{22/42}=\tfrac{4}{22},\tfrac5{22},\tfrac6{22},\tfrac7{22}$ for $y=0,1,2,3$.</p>
<p><b>(v)</b> $E(X)=\tfrac{14+44}{42}=\tfrac{29}{21}$; $E(Y)=\tfrac{9+24+45}{42}=\tfrac{13}{7}$.</p>
<p>$E(XY)=\tfrac1{42}\big[1(0\cdot2+1\cdot3+2\cdot4+3\cdot5)+2(0\cdot4+1\cdot5+2\cdot6+3\cdot7)\big]=\tfrac{26+76}{42}=\tfrac{102}{42}=\tfrac{17}{7}$.</p>
<p>$\operatorname{Cov}=\tfrac{17}{7}-\tfrac{29}{21}\cdot\tfrac{13}{7}=\tfrac{357-377}{147}=-\tfrac{20}{147}\approx-0.1361$.</p>
<p><b>(vi)</b> $p(0,0)=0$ but $p_X(0)p_Y(0)=\tfrac17\cdot\tfrac17\ne0$. Not independent (also Cov $\ne0$).</p>`},
    {q: 'The joint pdf of (X, Y) is f(x, y) = k(6 − x − y) for 0 < x < 2, 2 < y < 4, and 0 elsewhere. Find (i) k, (ii) the marginal densities, (iii) P(X < 1, Y < 3), (iv) P(X + Y < 3), (v) P(X < 1 | Y < 3).', m: 10, ans: String.raw`
<p><b>(i)</b> $\int_0^2\int_2^4(6-x-y)\,dy\,dx=\int_0^2(6-2x)\,dx=12-4=8$, so $k=\tfrac18$.</p>
<p><b>(ii)</b> $f_X(x)=\tfrac18\int_2^4(6-x-y)dy=\tfrac{6-2x}{8}=\tfrac{3-x}{4}$, $0\lt x\lt2$. $f_Y(y)=\tfrac18\int_0^2(6-x-y)dx=\tfrac{10-2y}{8}=\tfrac{5-y}{4}$, $2\lt y\lt4$.</p>
<p><b>(iii)</b> $\tfrac18\int_0^1\int_2^3(6-x-y)\,dy\,dx=\tfrac18\int_0^1\left(\tfrac72-x\right)dx=\tfrac18\cdot3=\tfrac38$.</p>
<p><b>(iv)</b> Region: $0\lt x\lt1$, $2\lt y\lt3-x$. $\tfrac18\int_0^1\int_2^{3-x}(6-x-y)\,dy\,dx=\tfrac18\int_0^1\left[(6-x)(1-x)-\tfrac{(3-x)^2-4}{2}\right]dx=\tfrac18\cdot\tfrac53=\tfrac5{24}$.</p>
<p><b>(v)</b> $P(Y\lt3)=\int_2^3\tfrac{5-y}{4}dy=\tfrac58$, so $P(X\lt1\mid Y\lt3)=\tfrac{3/8}{5/8}=\tfrac35$.</p>`},
    {q: 'X takes the values −1, 0, 1 with probability 1/3 each, and Y = X². Show that Cov(X, Y) = 0 but X and Y are not independent.', m: 5, ans: String.raw`
<p>$E(X)=0$; $E(XY)=E(X^3)=\tfrac13(-1+0+1)=0$. So $\operatorname{Cov}=0-0\cdot E(Y)=0$.</p>
<p>But $P(X=0,Y=1)=0$ (if $X=0$ then $Y=0$), while $P(X=0)P(Y=1)=\tfrac13\cdot\tfrac23=\tfrac29\ne0$. Hence dependent.</p>
<p>Conclusion: zero covariance means no linear relationship, not independence. Here $Y$ is completely determined by $X$.</p>`},
    {q: 'For f(x, y) = x + y on 0 < x < 1, 0 < y < 1, find Var(X), Var(Y), Cov(X, Y), the correlation coefficient and Var(X + Y).', m: 8, ans: String.raw`
<p>From the lesson: $f_X(x)=x+\tfrac12$, $E(X)=E(Y)=\tfrac7{12}$, $E(XY)=\tfrac13$, $\operatorname{Cov}=-\tfrac1{144}$.</p>
<p>$E(X^2)=\int_0^1x^2\left(x+\tfrac12\right)dx=\tfrac14+\tfrac16=\tfrac5{12}$, so $\operatorname{Var}(X)=\tfrac5{12}-\tfrac{49}{144}=\tfrac{11}{144}=\operatorname{Var}(Y)$.</p>
<p>$\rho=\dfrac{-1/144}{11/144}=-\tfrac1{11}\approx-0.0909$.</p>
<p>$\operatorname{Var}(X+Y)=\tfrac{11}{144}+\tfrac{11}{144}-\tfrac{2}{144}=\tfrac{20}{144}=\tfrac5{36}\approx0.1389$.</p>`},
    {q: 'FAT F1 Nov 2026, Q2. X takes 0, 1, 2 and Y takes 1 to 6 with joint pmf: X = 0 row: 0, 0, 1/32, 2/32, 2/32, 3/32; X = 1 row: 1/16, 1/16, 1/8, 1/8, 1/8, 1/8; X = 2 row: 1/32, 1/32, 1/64, 1/64, 0, 2/64. Find P(X ≤ 1), P(Y ≤ 3), P(X ≤ 1, Y ≤ 3), P(X ≤ 1 | Y ≤ 3) and P(Y ≤ 3 | X ≤ 1).', m: 10, ans: String.raw`
<p>Row sums: $p_X(0)=\tfrac8{32}=\tfrac14$, $p_X(1)=\tfrac18+\tfrac12=\tfrac58$, $p_X(2)=\tfrac8{64}=\tfrac18$; total 1.</p>
<p>Column sums for $Y=1,2,3$: $\tfrac3{32},\tfrac3{32},\tfrac{11}{64}$.</p>
<p>(i) $P(X\le1)=\tfrac14+\tfrac58=\tfrac78$.</p>
<p>(ii) $P(Y\le3)=\tfrac6{64}+\tfrac6{64}+\tfrac{11}{64}=\tfrac{23}{64}$.</p>
<p>(iii) $P(X\le1,Y\le3)=\tfrac1{32}+\tfrac1{16}+\tfrac1{16}+\tfrac18=\tfrac9{32}$.</p>
<p>(iv) $P(X\le1\mid Y\le3)=\dfrac{9/32}{23/64}=\tfrac{18}{23}\approx0.7826$.</p>
<p>(v) $P(Y\le3\mid X\le1)=\dfrac{9/32}{7/8}=\tfrac9{28}\approx0.3214$.</p>`},
    {q: 'CAT-1 F1 2026-27, Q3. The joint pdf of (X, Y) is f(x, y) = 25e^(−5(x+y)) for x, y ≥ 0 and 0 otherwise. (a) Are X and Y independent? (b) Is E(X | Y = 5) = E(X)? Justify. (c) Find E[(X − X̄)(Y − Ȳ)].', m: 10, ans: String.raw`
<p><b>(a)</b> $f_X(x)=\int_0^\infty25e^{-5(x+y)}dy=5e^{-5x}$, $x\ge0$; $f_Y(y)=5e^{-5y}$, $y\ge0$. $f_X(x)f_Y(y)=25e^{-5(x+y)}=f(x,y)$ for all $x,y$: independent.</p>
<p><b>(b)</b> $f(x\mid y)=\dfrac{f(x,y)}{f_Y(y)}=5e^{-5x}$, free of $y$. $E(X\mid Y=5)=\int_0^\infty5xe^{-5x}dx=\tfrac15$ and $E(X)=\int_0^\infty5xe^{-5x}dx=\tfrac15$. Yes, equal, as independence guarantees.</p>
<p><b>(c)</b> $E[(X-\bar X)(Y-\bar Y)]=\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)=\tfrac1{25}-\tfrac1{25}=0$.</p>`},
    {q: 'CAT-1 G1 2026-27, Q3. The joint pdf is f(x, y) = (2/3)(x + 2y) for 0 ≤ x ≤ 1, 0 ≤ y ≤ 1. Find the marginal distributions of X and Y and Cov(X, Y). Are X and Y independent?', m: 10, ans: String.raw`
<p>$f_X(x)=\tfrac23\int_0^1(x+2y)dy=\tfrac23(x+1)$, $0\le x\le1$.</p>
<p>$f_Y(y)=\tfrac23\int_0^1(x+2y)dx=\tfrac13(1+4y)$, $0\le y\le1$.</p>
<p>$E(X)=\tfrac23\int_0^1(x^2+x)dx=\tfrac59$; $E(Y)=\tfrac13\int_0^1(y+4y^2)dy=\tfrac{11}{18}$.</p>
<p>$E(XY)=\tfrac23\int_0^1\int_0^1(x^2y+2xy^2)dx\,dy=\tfrac23\left(\tfrac16+\tfrac13\right)=\tfrac13$.</p>
<p>$\operatorname{Cov}(X,Y)=\tfrac13-\tfrac{55}{162}=-\tfrac1{162}\approx-0.0062$.</p>
<p>$f_X(x)f_Y(y)=\tfrac29(x+1)(1+4y)\ne\tfrac23(x+2y)$ (at $(0,0)$: $\tfrac29$ against 0), so not independent.</p>`},
    {q: 'Problem set 6.20.10. f(x, y) = 8xy for 0 < x < y < 1. Find (a) P(X < 1/2, Y < 1/4), (b) the marginal densities, (c) the conditional densities, (d) E(Y | X = x).', m: 10, ans: String.raw`
<p><b>(a)</b> If $Y\lt\tfrac14$ then $X\lt Y\lt\tfrac12$ automatically. $P=\int_0^{1/4}\int_0^y8xy\,dx\,dy=\int_0^{1/4}4y^3dy=\left(\tfrac14\right)^4=\tfrac1{256}$.</p>
<p><b>(b)</b> $f_X(x)=\int_x^18xy\,dy=4x(1-x^2)$, $0\lt x\lt1$; $f_Y(y)=\int_0^y8xy\,dx=4y^3$, $0\lt y\lt1$.</p>
<p><b>(c)</b> $f(x\mid y)=\dfrac{2x}{y^2}$, $0\lt x\lt y$; $f(y\mid x)=\dfrac{2y}{1-x^2}$, $x\lt y\lt1$.</p>
<p><b>(d)</b> $E(Y\mid X=x)=\int_x^1\dfrac{2y^2}{1-x^2}dy=\dfrac{2(1-x^3)}{3(1-x^2)}=\dfrac{2(1+x+x^2)}{3(1+x)}$. Check $x=0$: $\tfrac23=\int_0^12y^2dy$.</p>`}
  ],
  init: function (root) {
    var q = function (k) { return root.querySelector('[data-x="' + k + '"]'); };
    function f4(v) { return (Math.round(v * 10000) / 10000).toFixed(4); }
    function num(s) {
      s = String(s).replace(/^\s+|\s+$/g, '');
      if (!s) return NaN;
      var parts = s.split('/');
      if (parts.length === 2) { var a = Number(parts[0]), b = Number(parts[1]); return b ? a / b : NaN; }
      if (parts.length > 2) return NaN;
      return Number(s);
    }
    function list(s) {
      var out = [], bits = String(s).split(/[\s,]+/);
      for (var i = 0; i < bits.length; i++) if (bits[i] !== '') out.push(num(bits[i]));
      return out;
    }
    function calc() {
      var out = q('jout');
      var xs = list(q('jx').value), ys = list(q('jy').value), i, j;
      var lines = String(q('jp').value).split(/\n|;/), P = [];
      for (i = 0; i < lines.length; i++) { var r = list(lines[i]); if (r.length) P.push(r); }
      for (i = 0; i < xs.length; i++) if (isNaN(xs[i])) { out.innerHTML = 'X values must be numbers.'; return; }
      for (j = 0; j < ys.length; j++) if (isNaN(ys[j])) { out.innerHTML = 'Y values must be numbers.'; return; }
      if (!xs.length || !ys.length) { out.innerHTML = 'Enter the X and Y values.'; return; }
      if (P.length !== xs.length) { out.innerHTML = 'You gave ' + xs.length + ' X values but ' + P.length + ' rows of probabilities.'; return; }
      var tot = 0;
      for (i = 0; i < P.length; i++) {
        if (P[i].length !== ys.length) { out.innerHTML = 'Row ' + (i + 1) + ' has ' + P[i].length + ' entries; it needs ' + ys.length + ' (one per Y value).'; return; }
        for (j = 0; j < ys.length; j++) { if (isNaN(P[i][j]) || P[i][j] < 0) { out.innerHTML = 'Entry in row ' + (i + 1) + ', column ' + (j + 1) + ' is not a valid probability.'; return; } tot += P[i][j]; }
      }
      if (Math.abs(tot - 1) > 1e-6) { out.innerHTML = 'The probabilities add up to ' + f4(tot) + '. A joint pmf must add up to 1.'; return; }
      var px = [], py = [];
      for (i = 0; i < xs.length; i++) { px[i] = 0; for (j = 0; j < ys.length; j++) px[i] += P[i][j]; }
      for (j = 0; j < ys.length; j++) { py[j] = 0; for (i = 0; i < xs.length; i++) py[j] += P[i][j]; }
      var EX = 0, EY = 0, EX2 = 0, EY2 = 0, EXY = 0;
      for (i = 0; i < xs.length; i++) { EX += xs[i] * px[i]; EX2 += xs[i] * xs[i] * px[i]; }
      for (j = 0; j < ys.length; j++) { EY += ys[j] * py[j]; EY2 += ys[j] * ys[j] * py[j]; }
      for (i = 0; i < xs.length; i++) for (j = 0; j < ys.length; j++) EXY += xs[i] * ys[j] * P[i][j];
      var VX = EX2 - EX * EX, VY = EY2 - EY * EY, C = EXY - EX * EY;
      var indep = true, bad = '';
      for (i = 0; i < xs.length && indep; i++) for (j = 0; j < ys.length; j++) {
        if (Math.abs(P[i][j] - px[i] * py[j]) > 1e-9) { indep = false; bad = 'p(' + xs[i] + ', ' + ys[j] + ') = ' + f4(P[i][j]) + ' but p_X(' + xs[i] + ') p_Y(' + ys[j] + ') = ' + f4(px[i] * py[j]); break; }
      }
      var h = '<div class="tw"><table><tr><th>X \\ Y</th>';
      for (j = 0; j < ys.length; j++) h += '<th>' + ys[j] + '</th>';
      h += '<th>p_X</th></tr>';
      for (i = 0; i < xs.length; i++) {
        h += '<tr><th>' + xs[i] + '</th>';
        for (j = 0; j < ys.length; j++) h += '<td>' + f4(P[i][j]) + '</td>';
        h += '<td><b>' + f4(px[i]) + '</b></td></tr>';
      }
      h += '<tr><th>p_Y</th>';
      for (j = 0; j < ys.length; j++) h += '<td><b>' + f4(py[j]) + '</b></td>';
      h += '<td>' + f4(tot) + '</td></tr></table></div>';
      var rho = (VX > 0 && VY > 0) ? f4(C / Math.sqrt(VX * VY)) : 'undefined (a variance is 0)';
      h += '<div class="tw"><table>' +
        '<tr><td class="l">E[X]</td><td>' + f4(EX) + '</td><td class="l">E[Y]</td><td>' + f4(EY) + '</td></tr>' +
        '<tr><td class="l">E[X²]</td><td>' + f4(EX2) + '</td><td class="l">E[Y²]</td><td>' + f4(EY2) + '</td></tr>' +
        '<tr><td class="l">Var(X)</td><td>' + f4(VX) + '</td><td class="l">Var(Y)</td><td>' + f4(VY) + '</td></tr>' +
        '<tr><td class="l">E[XY]</td><td>' + f4(EXY) + '</td><td class="l">Cov(X,Y)</td><td><b>' + f4(C) + '</b></td></tr>' +
        '<tr><td class="l">Correlation ρ</td><td colspan="3">' + rho + '</td></tr></table></div>';
      h += '<p>' + (indep ? '<b>Independent</b>: every cell equals p_X × p_Y.' : '<b>Not independent</b>: ' + bad + '.') + '</p>';
      out.innerHTML = h;
    }
    q('jgo').addEventListener('click', calc);
    q('jx1').addEventListener('click', function () {
      q('jx').value = '0,1,2'; q('jy').value = '0,1,2,3';
      q('jp').value = '0/42 1/42 2/42 3/42\n2/42 3/42 4/42 5/42\n4/42 5/42 6/42 7/42';
      calc();
    });
    q('jx2').addEventListener('click', function () {
      q('jx').value = '0,1'; q('jy').value = '0,1,2';
      q('jp').value = '0.08 0.20 0.12\n0.12 0.30 0.18';
      calc();
    });
    calc();
  }
});


COURSE.lessons.push({
  id: 'm1-10',
  mod: 1,
  title: 'Functions of a one-dimensional random variable',
  min: 30,
  html: String.raw`
<p class="lead">If $X$ is random, so is $Y=g(X)$: power from a noisy voltage, time converted to cost, or a simulated response time built from a uniform random number. This lesson finds the distribution of $Y$ from that of $X$.</p>

<h2>1. Discrete X</h2>
<div class="box def"><p class="t">pmf of Y = g(X)</p>
$$P(Y=y)=\sum_{x:\ g(x)=y}P(X=x)$$
<p>List each $x$, compute $g(x)$, then add the probabilities of all $x$ that give the same $y$.</p></div>
<svg class="fig" viewBox="0 0 470 222" role="img" aria-label="Mapping diagram from X values to Y = X squared"><text x="10.0" y="16.0" font-size="12" class="t-acc">Y = X²: list each x, then add probabilities that land on the same y</text><rect x="30.0" y="36.0" width="110.0" height="28.0" rx="6" class="s-gray f-bg" stroke-width="1.2"/><text x="85.0" y="54.0" font-size="12" text-anchor="middle" fill="currentColor">x = -1   (0.2)</text><line x1="140.0" y1="50.0" x2="262.0" y2="120.0" class="s-purple" stroke-width="2"/><circle cx="262" cy="120" r="3.5" class="d-purple"/><rect x="30.0" y="76.0" width="110.0" height="28.0" rx="6" class="s-gray f-bg" stroke-width="1.2"/><text x="85.0" y="94.0" font-size="12" text-anchor="middle" fill="currentColor">x = 0   (0.3)</text><line x1="140.0" y1="90.0" x2="262.0" y2="70.0" class="s-blue" stroke-width="2"/><circle cx="262" cy="70" r="3.5" class="d-blue"/><rect x="30.0" y="116.0" width="110.0" height="28.0" rx="6" class="s-gray f-bg" stroke-width="1.2"/><text x="85.0" y="134.0" font-size="12" text-anchor="middle" fill="currentColor">x = 1   (0.4)</text><line x1="140.0" y1="130.0" x2="262.0" y2="120.0" class="s-purple" stroke-width="2"/><circle cx="262" cy="120" r="3.5" class="d-purple"/><rect x="30.0" y="156.0" width="110.0" height="28.0" rx="6" class="s-gray f-bg" stroke-width="1.2"/><text x="85.0" y="174.0" font-size="12" text-anchor="middle" fill="currentColor">x = 2   (0.1)</text><line x1="140.0" y1="170.0" x2="262.0" y2="170.0" class="s-green" stroke-width="2"/><circle cx="262" cy="170" r="3.5" class="d-green"/><rect x="266.0" y="55.0" width="190.0" height="30.0" rx="6" class="s-blue f-blue" stroke-width="1.5"/><text x="276.0" y="74.0" font-size="12" text-anchor="None" class="t-blue" font-weight="600">y = 0:  0.3</text><rect x="266.0" y="105.0" width="190.0" height="30.0" rx="6" class="s-purple f-purple" stroke-width="1.5"/><text x="276.0" y="124.0" font-size="12" text-anchor="None" class="t-purple" font-weight="600">y = 1:  0.2 + 0.4 = 0.6</text><rect x="266.0" y="155.0" width="190.0" height="30.0" rx="6" class="s-green f-green" stroke-width="1.5"/><text x="276.0" y="174.0" font-size="12" text-anchor="None" class="t-green" font-weight="600">y = 4:  0.1</text><text x="10.0" y="212.0" font-size="11" class="t-mute">Two x values (−1 and 1) share y = 1, so their probabilities add.</text></svg>

<h2>2. Continuous X: the CDF method</h2>
<p>Always works. Write $F_Y(y)=P(Y\le y)=P(g(X)\le y)$, turn the inequality into one about $X$, use $F_X$, then differentiate: $f_Y(y)=F_Y'(y)$.</p>
<svg class="fig" viewBox="0 0 460 230" role="img" aria-label="Parabola y equals x squared with the x interval that keeps Y below y"><text x="10.0" y="16.0" font-size="12" class="t-acc">CDF method for Y = X², X uniform on (−1, 1)</text><line x1="44.0" y1="194.0" x2="310.0" y2="194.0" stroke="currentColor" stroke-width="1.5"/><line x1="177.0" y1="26.0" x2="177.0" y2="194.0" class="s-gray" stroke-width="1"/><rect x="99.4" y="188.0" width="155.2" height="6.0" rx="0" class="s-amber f-amber" stroke-width="1"/><path d="M66.2 54.0 L68.4 59.5 L70.6 65.0 L72.8 70.3 L75.0 75.5 L77.2 80.6 L79.5 85.6 L81.7 90.5 L83.9 95.2 L86.1 99.9 L88.3 104.4 L90.5 108.8 L92.8 113.1 L95.0 117.3 L97.2 121.4 L99.4 125.4 L101.6 129.3 L103.9 133.0 L106.1 136.7 L108.3 140.2 L110.5 143.6 L112.7 146.9 L114.9 150.1 L117.1 153.2 L119.4 156.1 L121.6 159.0 L123.8 161.7 L126.0 164.4 L128.2 166.9 L130.4 169.3 L132.7 171.6 L134.9 173.8 L137.1 175.9 L139.3 177.8 L141.5 179.7 L143.8 181.4 L146.0 183.0 L148.2 184.5 L150.4 185.9 L152.6 187.2 L154.8 188.4 L157.1 189.5 L159.3 190.4 L161.5 191.3 L163.7 192.0 L165.9 192.6 L168.1 193.1 L170.3 193.5 L172.6 193.8 L174.8 193.9 L177.0 194.0 L179.2 193.9 L181.4 193.8 L183.7 193.5 L185.9 193.1 L188.1 192.6 L190.3 192.0 L192.5 191.3 L194.7 190.4 L196.9 189.5 L199.2 188.4 L201.4 187.2 L203.6 185.9 L205.8 184.5 L208.0 183.0 L210.2 181.4 L212.5 179.7 L214.7 177.8 L216.9 175.9 L219.1 173.8 L221.3 171.6 L223.5 169.3 L225.8 166.9 L228.0 164.4 L230.2 161.7 L232.4 159.0 L234.6 156.1 L236.8 153.2 L239.1 150.1 L241.3 146.9 L243.5 143.6 L245.7 140.2 L247.9 136.7 L250.2 133.0 L252.4 129.3 L254.6 125.4 L256.8 121.4 L259.0 117.3 L261.2 113.1 L263.4 108.8 L265.7 104.4 L267.9 99.9 L270.1 95.2 L272.3 90.5 L274.5 85.6 L276.8 80.6 L279.0 75.5 L281.2 70.3 L283.4 65.0 L285.6 59.5 L287.8 54.0" class="s-blue" stroke-width="2.5" fill="none"/><line x1="55.1" y1="125.4" x2="298.9" y2="125.4" class="s-purple" stroke-width="1.5" stroke-dasharray="5 3"/><line x1="99.4" y1="125.4" x2="99.4" y2="194.0" class="s-amber" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="254.6" y1="125.4" x2="254.6" y2="194.0" class="s-amber" stroke-width="1.5" stroke-dasharray="3 3"/><text x="302.9" y="129.4" font-size="12" text-anchor="None" class="t-purple" font-weight="600">y</text><text x="99.4" y="209.0" font-size="11" text-anchor="middle" class="t-amber">−√y</text><text x="254.6" y="209.0" font-size="11" text-anchor="middle" class="t-amber">√y</text><text x="66.2" y="209.0" font-size="10" text-anchor="middle" class="t-mute">−1</text><text x="287.8" y="209.0" font-size="10" text-anchor="middle" class="t-mute">1</text><text x="238.0" y="47.0" font-size="11" class="t-blue">y = x²</text><text x="322.0" y="50.0" font-size="12" text-anchor="None" class="t-acc" font-weight="600">Y ≤ y happens</text><text x="322.0" y="70.0" font-size="12" text-anchor="None" class="t-acc" font-weight="600">exactly when</text><text x="322.0" y="90.0" font-size="12" text-anchor="None" class="t-amber" font-weight="600">−√y ≤ X ≤ √y</text><text x="322.0" y="130.0" font-size="12" text-anchor="None" class="t-purple" font-weight="600">F_Y(y) = 2√y / 2</text><text x="322.0" y="150.0" font-size="12" text-anchor="None" class="t-purple" font-weight="600">       = √y</text><text x="322.0" y="170.0" font-size="12" text-anchor="None" class="t-green" font-weight="600">f_Y(y) = 1/(2√y)</text></svg>
<p><b>CDF method, step by step</b> (Walpole exercise 7.8: $f_X(x)=2(1-x)$ on $(0,1)$, $Y=X^2$ is a dealer's profit in units of 5000 dollars). Tap through:</p>
<div class="steps">
<div class="st">Range: $x\in(0,1)$ gives $y\in(0,1)$.</div>
<div class="st">Rewrite the event: $X\ge0$ here, so $Y\le y\iff X\le\sqrt y$. Hence $F_Y(y)=\int_0^{\sqrt y}2(1-x)\,dx=2\sqrt y-y$.</div>
<div class="st">Differentiate: $f_Y(y)=\dfrac{1}{\sqrt y}-1$, $0\lt y\lt1$.</div>
<div class="st">Check: $F_Y(1)=2-1=1$, so the area is 1.</div>
<div class="st">Profit below 500 dollars means $Y\lt0.1$: $P=2\sqrt{0.1}-0.1\approx0.5325$.</div>
</div>

<h2>3. Continuous X: the transformation formula</h2>
<div class="box formula"><p class="t">Change of variable</p>
<p>If $y=g(x)$ is strictly monotonic (always increasing or always decreasing) on the range of $X$, with inverse $x=g^{-1}(y)$, then</p>
$$f_Y(y)=f_X(x)\left|\frac{dx}{dy}\right|\ \text{ evaluated at } x=g^{-1}(y)$$
<p>Linear case $Y=aX+b$: $f_Y(y)=\dfrac{1}{|a|}f_X\!\left(\dfrac{y-b}{a}\right)$.</p>
<p>Non-monotonic $g$ (for example $Y=X^2$ with $X$ taking both signs): add the formula over every root, $f_Y(y)=\sum_k f_X(x_k)\left|\dfrac{dx_k}{dy}\right|$. For $Y=X^2$: $f_Y(y)=\dfrac{1}{2\sqrt y}\big[f_X(\sqrt y)+f_X(-\sqrt y)\big]$, $y\gt0$.</p>
<p>Always state the new range of $Y$.</p></div>
<div class="tw"><table><tr><th class="l">Situation</th><th>Best method</th><th>Watch out for</th></tr>
<tr><td class="l">$X$ discrete</td><td class="g">list $x\to g(x)$, add equal $y$</td><td class="y">several $x$ with the same $y$</td></tr>
<tr><td class="l">$g$ increasing or decreasing</td><td class="g">formula $f_X(x)\lvert dx/dy\rvert$</td><td class="y">the absolute value, the new range</td></tr>
<tr><td class="l">$g$ not monotonic ($X^2$, $\lvert X\rvert$)</td><td class="b">CDF method, or sum over roots</td><td class="r">roots outside the range of $X$</td></tr>
<tr><td class="l">Only $E(g(X))$ wanted</td><td class="p">$\int g(x)f(x)\,dx$ directly</td><td class="r">$E(g(X))\ne g(E(X))$ in general</td></tr></table></div>
<div class="box exam"><p class="t">Setting out a transformation answer</p><p>Marks usually go to: (1) the inverse $x=g^{-1}(y)$, (2) $\lvert dx/dy\rvert$, (3) $f_Y$ written out, (4) the range of $Y$, (5) a check that the area is 1. Missing the range is the most common lost mark.</p></div>
<p><b>Application: simulation.</b> Computers produce uniform random numbers $U$ on $(0,1)$. The transformation $Y=-\tfrac{1}{\lambda}\ln U$ turns them into exponential response times with mean $1/\lambda$. This "inverse transform" is how network simulators generate traffic.</p>

<h2>4. Worked examples</h2>
<div class="reveal"><button type="button" class="btn">Try it first: $f_X(x)=2x$ on $(0,1)$. What is $f_Y$ for $Y=X^2$?</button><div hidden><p>$x=\sqrt y$, $dx/dy=\tfrac1{2\sqrt y}$, so $f_Y=2\sqrt y\cdot\tfrac1{2\sqrt y}=1$ on $(0,1)$: $Y$ is uniform. Squaring undoes the tilt of $2x$. (Exam question 1 (ii) below.)</p></div></div>
<div class="wex"><p class="lab">Worked example 1 (discrete)</p>
<p class="q">$X$ takes $-1,0,1,2$ with probabilities $0.2,0.3,0.4,0.1$. Find the pmf of $Y=X^2$ and $E(Y)$.</p>
<p class="sol">Solution</p>
<ol><li>$x=-1\to y=1$; $x=0\to y=0$; $x=1\to y=1$; $x=2\to y=4$.</li>
<li>$P(Y=0)=0.3$; $P(Y=1)=0.2+0.4=0.6$; $P(Y=4)=0.1$.</li>
<li>$E(Y)=0(0.3)+1(0.6)+4(0.1)=1.0$.</li></ol>
<p class="ans">Answer: Y takes 0, 1, 4 with probabilities 0.3, 0.6, 0.1; $E(Y)=1$.</p></div>

<div class="wex"><p class="lab">Worked example 2 (linear transformation)</p>
<p class="q">$f_X(x)=2x$, $0\lt x\lt1$. Find the pdf of $Y=3X+1$.</p>
<p class="sol">Solution</p>
<ol><li>$y=3x+1$ is increasing; $x=\dfrac{y-1}{3}$, $\dfrac{dx}{dy}=\dfrac13$.</li>
<li>Range: $x\in(0,1)\Rightarrow y\in(1,4)$.</li>
<li>$f_Y(y)=2\cdot\dfrac{y-1}{3}\cdot\dfrac13=\dfrac{2(y-1)}{9}$, $1\lt y\lt4$.</li>
<li>Check: $\int_1^4\frac{2(y-1)}{9}dy=\frac29\cdot\frac92=1$.</li></ol>
<p class="ans">Answer: $f_Y(y)=\frac{2(y-1)}{9}$ for $1\lt y\lt4$, 0 otherwise.</p></div>
<svg class="fig" viewBox="0 0 460 220" role="img" aria-label="Y = 3X + 1 stretches the pdf; |dx/dy| = 1/3 rescales it"><line x1="44.0" y1="184.0" x2="444.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><line x1="44.0" y1="26.0" x2="44.0" y2="184.0" stroke="currentColor" stroke-width="1.5"/><path d="M44.0 184.0 L44.0 184.0 L44.8 182.8 L45.5 181.6 L46.3 180.4 L47.0 179.2 L47.8 178.0 L48.5 176.8 L49.3 175.6 L50.1 174.4 L50.8 173.2 L51.6 172.0 L52.3 170.8 L53.1 169.6 L53.8 168.4 L54.6 167.2 L55.4 166.0 L56.1 164.8 L56.9 163.7 L57.6 162.5 L58.4 161.3 L59.2 160.1 L59.9 158.9 L60.7 157.7 L61.4 156.5 L62.2 155.3 L62.9 154.1 L63.7 152.9 L64.5 151.7 L65.2 150.5 L66.0 149.3 L66.7 148.1 L67.5 146.9 L68.2 145.7 L69.0 144.5 L69.8 143.3 L70.5 142.1 L71.3 140.9 L72.0 139.7 L72.8 138.5 L73.5 137.3 L74.3 136.1 L75.1 134.9 L75.8 133.7 L76.6 132.5 L77.3 131.3 L78.1 130.1 L78.8 128.9 L79.6 127.7 L80.4 126.5 L81.1 125.3 L81.9 124.2 L82.6 123.0 L83.4 121.8 L84.2 120.6 L84.9 119.4 L85.7 118.2 L86.4 117.0 L87.2 115.8 L87.9 114.6 L88.7 113.4 L89.5 112.2 L90.2 111.0 L91.0 109.8 L91.7 108.6 L92.5 107.4 L93.2 106.2 L94.0 105.0 L94.8 103.8 L95.5 102.6 L96.3 101.4 L97.0 100.2 L97.8 99.0 L98.5 97.8 L99.3 96.6 L100.1 95.4 L100.8 94.2 L101.6 93.0 L102.3 91.8 L103.1 90.6 L103.8 89.4 L104.6 88.2 L105.4 87.0 L106.1 85.8 L106.9 84.7 L107.6 83.5 L108.4 82.3 L109.2 81.1 L109.9 79.9 L110.7 78.7 L111.4 77.5 L112.2 76.3 L112.9 75.1 L113.7 73.9 L114.5 72.7 L115.2 71.5 L116.0 70.3 L116.7 69.1 L117.5 67.9 L118.2 66.7 L119.0 65.5 L119.8 64.3 L120.5 63.1 L121.3 61.9 L122.0 60.7 L122.8 59.5 L123.5 58.3 L124.3 57.1 L125.1 55.9 L125.8 54.7 L126.6 53.5 L127.3 52.3 L128.1 51.1 L128.8 49.9 L129.6 48.7 L130.4 47.5 L131.1 46.3 L131.9 45.2 L132.6 44.0 L133.4 42.8 L134.2 41.6 L134.9 40.4 L134.9 184.0 Z" class="f-blue" stroke="none"/><path d="M44.0 184.0 L44.5 183.3 L44.9 182.6 L45.4 181.8 L45.8 181.1 L46.3 180.4 L46.7 179.7 L47.2 179.0 L47.6 178.3 L48.1 177.5 L48.5 176.8 L49.0 176.1 L49.5 175.4 L49.9 174.7 L50.4 173.9 L50.8 173.2 L51.3 172.5 L51.7 171.8 L52.2 171.1 L52.6 170.4 L53.1 169.6 L53.5 168.9 L54.0 168.2 L54.5 167.5 L54.9 166.8 L55.4 166.0 L55.8 165.3 L56.3 164.6 L56.7 163.9 L57.2 163.2 L57.6 162.5 L58.1 161.7 L58.5 161.0 L59.0 160.3 L59.5 159.6 L59.9 158.9 L60.4 158.1 L60.8 157.4 L61.3 156.7 L61.7 156.0 L62.2 155.3 L62.6 154.6 L63.1 153.8 L63.5 153.1 L64.0 152.4 L64.5 151.7 L64.9 151.0 L65.4 150.2 L65.8 149.5 L66.3 148.8 L66.7 148.1 L67.2 147.4 L67.6 146.7 L68.1 145.9 L68.5 145.2 L69.0 144.5 L69.5 143.8 L69.9 143.1 L70.4 142.3 L70.8 141.6 L71.3 140.9 L71.7 140.2 L72.2 139.5 L72.6 138.8 L73.1 138.0 L73.5 137.3 L74.0 136.6 L74.5 135.9 L74.9 135.2 L75.4 134.4 L75.8 133.7 L76.3 133.0 L76.7 132.3 L77.2 131.6 L77.6 130.9 L78.1 130.1 L78.5 129.4 L79.0 128.7 L79.5 128.0 L79.9 127.3 L80.4 126.5 L80.8 125.8 L81.3 125.1 L81.7 124.4 L82.2 123.7 L82.6 123.0 L83.1 122.2 L83.5 121.5 L84.0 120.8 L84.5 120.1 L84.9 119.4 L85.4 118.6 L85.8 117.9 L86.3 117.2 L86.7 116.5 L87.2 115.8 L87.6 115.1 L88.1 114.3 L88.5 113.6 L89.0 112.9 L89.5 112.2 L89.9 111.5 L90.4 110.7 L90.8 110.0 L91.3 109.3 L91.7 108.6 L92.2 107.9 L92.6 107.2 L93.1 106.4 L93.5 105.7 L94.0 105.0 L94.5 104.3 L94.9 103.6 L95.4 102.8 L95.8 102.1 L96.3 101.4 L96.7 100.7 L97.2 100.0 L97.6 99.3 L98.1 98.5 L98.5 97.8 L99.0 97.1 L99.5 96.4 L99.9 95.7 L100.4 94.9 L100.8 94.2 L101.3 93.5 L101.7 92.8 L102.2 92.1 L102.6 91.4 L103.1 90.6 L103.5 89.9 L104.0 89.2 L104.5 88.5 L104.9 87.8 L105.4 87.0 L105.8 86.3 L106.3 85.6 L106.7 84.9 L107.2 84.2 L107.6 83.5 L108.1 82.7 L108.5 82.0 L109.0 81.3 L109.5 80.6 L109.9 79.9 L110.4 79.1 L110.8 78.4 L111.3 77.7 L111.7 77.0 L112.2 76.3 L112.6 75.6 L113.1 74.8 L113.5 74.1 L114.0 73.4 L114.5 72.7 L114.9 72.0 L115.4 71.2 L115.8 70.5 L116.3 69.8 L116.7 69.1 L117.2 68.4 L117.6 67.7 L118.1 66.9 L118.5 66.2 L119.0 65.5 L119.5 64.8 L119.9 64.1 L120.4 63.3 L120.8 62.6 L121.3 61.9 L121.7 61.2 L122.2 60.5 L122.6 59.8 L123.1 59.0 L123.5 58.3 L124.0 57.6 L124.5 56.9 L124.9 56.2 L125.4 55.4 L125.8 54.7 L126.3 54.0 L126.7 53.3 L127.2 52.6 L127.6 51.9 L128.1 51.1 L128.5 50.4 L129.0 49.7 L129.5 49.0 L129.9 48.3 L130.4 47.5 L130.8 46.8 L131.3 46.1 L131.7 45.4 L132.2 44.7 L132.6 44.0 L133.1 43.2 L133.5 42.5 L134.0 41.8 L134.5 41.1 L134.9 40.4" class="s-blue" stroke-width="2.5" fill="none"/><line x1="44.0" y1="184.0" x2="44.0" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="44.0" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">0</text><line x1="134.9" y1="184.0" x2="134.9" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="134.9" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">1</text><line x1="225.8" y1="184.0" x2="225.8" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="225.8" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">2</text><line x1="316.7" y1="184.0" x2="316.7" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="316.7" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">3</text><line x1="407.6" y1="184.0" x2="407.6" y2="188.0" stroke="currentColor" stroke-width="1.5"/><text x="407.6" y="199.0" font-size="11" text-anchor="middle" fill="currentColor">4</text><line x1="40.0" y1="112.2" x2="44.0" y2="112.2" stroke="currentColor" stroke-width="1.5"/><text x="38.0" y="116.2" font-size="10" text-anchor="end" class="t-mute">1</text><line x1="40.0" y1="40.4" x2="44.0" y2="40.4" stroke="currentColor" stroke-width="1.5"/><text x="38.0" y="44.4" font-size="10" text-anchor="end" class="t-mute">2</text><text x="44.0" y="16.0" font-size="12" class="t-acc">Y = 3X + 1 stretches the pdf; |dx/dy| = 1/3 rescales it</text><path d="M134.9 184.0 L139.5 183.2 L144.0 182.4 L148.5 181.6 L153.1 180.8 L157.6 180.0 L162.2 179.2 L166.7 178.4 L171.3 177.6 L175.8 176.8 L180.4 176.0 L184.9 175.2 L189.5 174.4 L194.0 173.6 L198.5 172.8 L203.1 172.0 L207.6 171.2 L212.2 170.4 L216.7 169.6 L221.3 168.8 L225.8 168.0 L230.4 167.2 L234.9 166.4 L239.5 165.6 L244.0 164.8 L248.5 164.1 L253.1 163.3 L257.6 162.5 L262.2 161.7 L266.7 160.9 L271.3 160.1 L275.8 159.3 L280.4 158.5 L284.9 157.7 L289.5 156.9 L294.0 156.1 L298.5 155.3 L303.1 154.5 L307.6 153.7 L312.2 152.9 L316.7 152.1 L321.3 151.3 L325.8 150.5 L330.4 149.7 L334.9 148.9 L339.5 148.1 L344.0 147.3 L348.5 146.5 L353.1 145.7 L357.6 144.9 L362.2 144.1 L366.7 143.3 L371.3 142.5 L375.8 141.7 L380.4 140.9 L384.9 140.1 L389.5 139.3 L394.0 138.5 L398.5 137.7 L403.1 136.9 L407.6 136.1" class="s-purple" stroke-width="2.5" fill="none"/><path d="M134.9 184.0 L407.6 136.1 L407.6 184.0 Z" class="f-purple" stroke="none"/><text x="89.5" y="90.6" font-size="11" text-anchor="middle" class="t-blue" font-weight="600">f_X = 2x</text><text x="316.7" y="130.1" font-size="11" text-anchor="middle" class="t-purple" font-weight="600">f_Y = 2(y − 1)/9</text><text x="280.4" y="51.1" font-size="11" text-anchor="middle" class="t-mute">3× wider, 1/3 as tall: area stays 1</text></svg>

<div class="wex"><p class="lab">Worked example 3 (non-monotonic: noise power)</p>
<p class="q">A noise voltage $X$ is uniform on $(-1,1)$. Find the pdf of the power $Y=X^2$ (unit resistance).</p>
<p class="sol">Solution</p>
<ol><li>$f_X(x)=\tfrac12$ on $(-1,1)$. Range of $Y$: $(0,1)$.</li>
<li>CDF method: $F_Y(y)=P(-\sqrt y\le X\le\sqrt y)=\dfrac{2\sqrt y}{2}=\sqrt y$, $0\lt y\lt1$.</li>
<li>$f_Y(y)=\dfrac{1}{2\sqrt y}$, $0\lt y\lt1$. (Same result from the two-root formula: $\tfrac{1}{2\sqrt y}(\tfrac12+\tfrac12)$.)</li></ol>
<p class="ans">Answer: $f_Y(y)=\dfrac{1}{2\sqrt y}$, $0\lt y\lt1$.</p></div>

<div class="wex"><p class="lab">Worked example 4 (simulating response times)</p>
<p class="q">$U$ is uniform on $(0,1)$. Find the distribution of $Y=-2\ln U$.</p>
<p class="sol">Solution</p>
<ol><li>$Y\gt0$. $F_Y(y)=P(-2\ln U\le y)=P(\ln U\ge -y/2)=P(U\ge e^{-y/2})=1-e^{-y/2}$.</li>
<li>$f_Y(y)=\tfrac12e^{-y/2}$, $y\gt0$.</li></ol>
<p class="ans">Answer: $Y$ is exponential with $\lambda=\tfrac12$ (mean 2). A simulator draws $U$ and returns $-2\ln U$ as a response time.</p></div>

<div class="wex"><p class="lab">Worked example 5 (problem set 6.5.3)</p>
<p class="q">$X$ takes 0, 1, 2, 3 with probabilities 0.1, 0.3, 0.5, 0.1. Find the distribution of $Y=X^2+2X$, $P(0\le Y\le5)$ and $E(Y)$.</p>
<p class="sol">Solution</p>
<ol><li>$g(0)=0$, $g(1)=3$, $g(2)=8$, $g(3)=9+6=15$. All different, so no probabilities merge.</li>
<li>$Y$ takes 0, 3, 8, 15 with probabilities 0.1, 0.3, 0.5, 0.1.</li>
<li>$P(0\le Y\le5)=P(Y=0)+P(Y=3)=0.1+0.3=0.4$.</li>
<li>$E(Y)=0(0.1)+3(0.3)+8(0.5)+15(0.1)=6.4$. Check: $E(X)=1.6$, $E(X^2)=3.2$, $E(X^2)+2E(X)=6.4$.</li></ol>
<p class="ans">Answer: $Y\in\{0,3,8,15\}$ with $0.1,0.3,0.5,0.1$; $P(0\le Y\le5)=0.4$; $E(Y)=6.4$ (and $\operatorname{Var}Y=57.2-40.96=16.24$).</p></div>
<div class="box danger"><p class="t">Problem set check (6.5.3)</p><p>The printed table gives $Y=5$ for $X=3$; it should be $3^2+2(3)=15$. The final answer 0.4 is still right, because neither 5 nor 15 was counted, but with the printed 5 the value $Y=5$ would belong in $0\le Y\le5$ and the answer would become 0.5.</p></div>

<div class="wex"><p class="lab">Worked example 6 (Walpole exercise 7.6)</p>
<p class="q">$f_X(x)=2x$, $0\lt x\lt1$. Find the distribution of $Y=8X^3$ and $P(Y\lt1)$.</p>
<p class="sol">Solution</p>
<ol><li>Increasing; $x=\tfrac{y^{1/3}}{2}$, $\dfrac{dx}{dy}=\tfrac16y^{-2/3}$; range $0\lt y\lt8$.</li>
<li>$f_Y(y)=2\cdot\tfrac{y^{1/3}}{2}\cdot\tfrac16y^{-2/3}=\tfrac16y^{-1/3}$, $0\lt y\lt8$.</li>
<li>Check: $\int_0^8\tfrac16y^{-1/3}dy=\tfrac16\cdot\tfrac32\cdot8^{2/3}=1$.</li>
<li>$P(Y\lt1)=\tfrac14\cdot1^{2/3}=\tfrac14$; the same as $P(X\lt\tfrac12)=\tfrac14$, as it must be.</li></ol>
<p class="ans">Answer: $f_Y(y)=\tfrac16y^{-1/3}$ on $(0,8)$; $P(Y\lt1)=\tfrac14$.</p></div>

<div class="wex"><p class="lab">Worked example 7 (Walpole exercise 7.9: a shift)</p>
<p class="q">$f_X(x)=\dfrac{32}{(x+4)^3}$, $x\gt0$, and the hospital stay is $Y=X+4$ days. Find $f_Y$ and $P(Y\gt8)$.</p>
<p class="sol">Solution</p>
<ol><li>$x=y-4$, $\lvert dx/dy\rvert=1$, range $y\gt4$.</li>
<li>$f_Y(y)=\dfrac{32}{y^3}$, $y\gt4$. Check: $\int_4^\infty32y^{-3}dy=\tfrac{16}{16}=1$.</li>
<li>$P(Y\gt8)=\int_8^\infty32y^{-3}dy=\tfrac{16}{64}=\tfrac14$.</li></ol>
<p class="ans">Answer: $f_Y=32/y^3$ for $y\gt4$; $P(Y\gt8)=0.25$.</p></div>

<div class="wex"><p class="lab">Worked example 8 (edge case: a finite mean can become infinite)</p>
<p class="q">$X$ is exponential with pdf $e^{-x}$, $x\gt0$. Find the pdf of $Y=e^X$ and $E(Y)$.</p>
<p class="sol">Solution</p>
<ol><li>Increasing; $x=\ln y$, $dx/dy=1/y$; $x\gt0$ gives $y\gt1$.</li>
<li>$f_Y(y)=e^{-\ln y}\cdot\tfrac1y=\tfrac1{y^2}$, $y\gt1$. Area $\int_1^\infty y^{-2}dy=1$.</li>
<li>$E(Y)=\int_1^\infty y\cdot\tfrac1{y^2}dy=\int_1^\infty\tfrac{dy}{y}=\infty$. Directly: $E(e^X)=\int_0^\infty e^xe^{-x}dx=\infty$ too.</li></ol>
<p class="ans">Answer: $f_Y=1/y^2$ on $y\gt1$; $E(Y)$ does not exist (infinite), although $E(X)=1$.</p></div>

<div class="box warn"><p class="t">Common mistakes</p>
<ul>
<li>Forgetting the factor $|dx/dy|$; then $f_Y$ does not integrate to 1. Always check the total area.</li>
<li>Applying the monotonic formula to $Y=X^2$ when $X$ takes both signs; you miss the second root.</li>
<li>Not stating the new range of $Y$.</li>
<li>Reversing the inequality incorrectly when $g$ is decreasing (as with $-\ln U$).</li>
<li>Writing $f_X(y)$ instead of $f_X(g^{-1}(y))$: substitute the inverse, not $y$ itself.</li>
<li>Assuming $E(g(X))=g(E(X))$. For $Y=X^2+2X$ above it happens to fail: $g(1.6)=5.76\ne6.4$.</li>
</ul></div>
<div class="box note"><p class="t">Edge cases</p><ul>
<li>A root may fall outside the range of $X$ (exam question 2: for $y\gt1$ only $+\sqrt y$ counts), giving a piecewise $f_Y$.</li>
<li>$f_Y$ can be unbounded near a point ($1/(2\sqrt y)$ near 0) and still have area 1.</li>
<li>A transformation of a variable with a finite mean can have an infinite mean (worked example 8).</li>
</ul></div>

<h2>Quick revision</h2>
<div class="flips">
<div class="flip"><div class="fr">pmf of $Y=g(X)$, discrete</div><div class="bk">$P(Y=y)=\sum_{g(x)=y}P(X=x)$</div></div>
<div class="flip"><div class="fr">Monotonic $g$</div><div class="bk">$f_Y(y)=f_X(g^{-1}(y))\,\lvert dx/dy\rvert$, plus the new range</div></div>
<div class="flip"><div class="fr">$Y=aX+b$</div><div class="bk">$f_Y(y)=\tfrac1{\lvert a\rvert}f_X\left(\tfrac{y-b}{a}\right)$</div></div>
<div class="flip"><div class="fr">$Y=X^2$</div><div class="bk">$\tfrac1{2\sqrt y}[f_X(\sqrt y)+f_X(-\sqrt y)]$, roots inside the range only</div></div>
<div class="flip"><div class="fr">$U$ uniform, $Y=-\tfrac1\lambda\ln U$</div><div class="bk">Exponential with rate $\lambda$ (inverse transform)</div></div>
<div class="flip"><div class="fr">CDF method</div><div class="bk">$F_Y(y)=P(g(X)\le y)$ as an event about $X$, then differentiate</div></div>
</div>
`,
  quiz: [
    {q: 'X takes 1, 2, 3 with probabilities 0.2, 0.5, 0.3. P(Y = 4) for Y = 2X is', o: ['0.2', '0.5', '0.3', '0'], a: 1, w: 'Y = 4 exactly when X = 2, so the probability is P(X = 2) = 0.5. 0.2 and 0.3 belong to X = 1 and X = 3 (Y = 2 and Y = 6); 4 is a possible value, so 0 is wrong.'},
    {q: String.raw`For $Y=aX+b$ with $a\ne0$, $f_Y(y)$ equals`, o: ['a f_X((y−b)/a)', 'f_X((y−b)/a) / |a|', 'f_X(ay + b)', 'f_X(y) − b'], a: 1, w: 'x = (y − b)/a and |dx/dy| = 1/|a|. Multiplying by a gives area |a| instead of 1; f_X(ay + b) inverts the wrong way; subtracting b from a density is meaningless.'},
    {q: 'If X is uniform on (0, 1), then Y = −ln X has', o: ['a uniform distribution', 'an exponential distribution with mean 1', 'a normal distribution', 'a Poisson distribution'], a: 1, w: 'F_Y(y) = P(X ≥ e^(−y)) = 1 − e^(−y) for y > 0: exponential with mean 1. Small Y values are more likely, so not uniform; Y is continuous, so not Poisson.'},
    {q: 'X uniform on (0, 2). The range of Y = X² is', o: ['(0, 2)', '(0, 4)', '(−4, 4)', '(0, √2)'], a: 1, w: 'x from 0 to 2 gives y = x² from 0 to 4. (0, 2) keeps the old range, squares are never negative, and √2 takes a root instead of squaring.'},
    {q: 'X uniform on (0, 2). The pdf of Y = X² on its range is', o: ['1/(4√y)', '1/(2√y)', '1/4', '√y/2'], a: 0, w: 'f_X = 1/2, x = √y, dx/dy = 1/(2√y): product 1/(4√y), whose area over (0, 4) is 1. 1/(2√y) has area 2; 1/4 forgets the |dx/dy| factor.'},
    {q: 'Problem set 6.5.3: X = 0, 1, 2, 3 with probabilities 0.1, 0.3, 0.5, 0.1 and Y = X² + 2X. P(Y = 15) is', o: ['0.1', '0.5', '0', '0.3'], a: 0, w: 'Y = 15 only when X = 3 (9 + 6). The printed solution lists 5 instead of 15 by mistake, which can trick you into answering 0. 0.5 is P(Y = 8).'},
    {q: 'Same X, Y = X² + 2X. E(Y) is', o: ['6.4', '3.2', '4.8', '5.4'], a: 0, w: 'E(X²) + 2E(X) = 3.2 + 2(1.6) = 6.4. 3.2 is E(X²) alone, 4.8 forgets the factor 2, and 5.4 uses the misprinted value 5 for X = 3.'},
    {q: 'f_X(x) = 2x on (0, 1). The range of Y = 8X³ is', o: ['(0, 1)', '(0, 8)', '(0, 2)', '(1, 8)'], a: 1, w: 'x = 0 gives 0 and x = 1 gives 8. (0, 1) keeps the old range; (0, 2) takes the cube root of 8 instead.'},
    {q: 'f_X(x) = 32/(x + 4)³ for x > 0 and Y = X + 4. Then f_Y(y) is', o: ['32/y³ for y > 4', '32/(y + 4)³ for y > 0', '32/(y − 4)³ for y > 4', '32/y³ for y > 0'], a: 0, w: 'x = y − 4 and |dx/dy| = 1, so f_Y(y) = 32/y³; x > 0 becomes y > 4. 32/(y + 4)³ substitutes the wrong way, and the range must shift too (32/y³ on y > 0 has infinite area).'},
    {q: 'In f_Y(y) = f_X(x)|dx/dy|, the absolute value is there because', o: ['for decreasing g, dx/dy is negative and a pdf cannot be', 'it makes the area 2', 'it is needed only for discrete X', 'g must be linear'], a: 0, w: 'Without it a decreasing g (like −ln U) would give a negative density. The area must stay 1, and the formula is for continuous X with any monotonic g.'},
    {q: String.raw`$X$ has pdf $e^{-x}$, $x\gt0$. The pdf of $Y=e^X$ is`, o: ['1/y² for y > 1', 'e^(−y) for y > 0', '1/y for y > 1', 'y e^(−y) for y > 0'], a: 0, w: 'x = ln y, dx/dy = 1/y: e^(−ln y) × 1/y = 1/y², and x > 0 means y > 1. 1/y has infinite area; e^(−y) skips the transformation altogether.'},
    {q: 'The first step of the CDF method for Y = g(X) is', o: ['Write F_Y(y) = P(g(X) ≤ y) and turn it into an event about X', 'Differentiate g', 'Replace x by y in f_X', 'Find E(Y)'], a: 0, w: 'Everything follows from P(g(X) ≤ y) rewritten in terms of X. Replacing x by y ignores both the inverse and the Jacobian; E(Y) is not the distribution.'},
    {q: 'To find E(g(X)) you', o: ['must first find the pdf of Y = g(X)', 'can use Σ g(x)p(x) or ∫ g(x)f(x)dx directly', 'compute g(E(X))', 'need g to be monotonic'], a: 1, w: 'E[g(X)] = ∫ g(x)f(x)dx needs no pdf of Y and no monotonicity. g(E(X)) differs in general, e.g. E(X²) ≠ [E(X)]².'},
    {q: 'X uniform on (−1, 2), Y = X². For 1 < y < 4, f_Y(y) is', o: ['1/(6√y)', '1/(3√y)', '1/(2√y)', '1/3'], a: 0, w: 'Once y > 1 the root −√y is below −1, so only +√y counts: (1/3) × 1/(2√y). 1/(3√y) uses both roots, valid only for 0 < y < 1.'}
  ],
  exam: [
    {q: 'X has pdf f(x) = 2x, 0 < x < 1. Find the pdf of (i) Y = 3X + 1, (ii) Y = X², (iii) Y = −ln X. Verify each is a valid pdf.', m: 10, ans: String.raw`
<p><b>(i)</b> $f_Y(y)=\tfrac{2(y-1)}{9}$, $1\lt y\lt4$ (worked example 2). Area $=1$.</p>
<p><b>(ii)</b> $y=x^2$ is increasing on $(0,1)$; $x=\sqrt y$, $\tfrac{dx}{dy}=\tfrac{1}{2\sqrt y}$. $f_Y(y)=2\sqrt y\cdot\tfrac{1}{2\sqrt y}=1$, $0\lt y\lt1$. So $Y$ is uniform on $(0,1)$; area 1.</p>
<p><b>(iii)</b> $y=-\ln x$ is decreasing; $x=e^{-y}$, $\left|\tfrac{dx}{dy}\right|=e^{-y}$; range $y\gt0$. $f_Y(y)=2e^{-y}\cdot e^{-y}=2e^{-2y}$, $y\gt0$: exponential with $\lambda=2$. Area $\int_0^\infty2e^{-2y}dy=1$.</p>`},
    {q: 'X is uniformly distributed on (−1, 2). Find the probability density function of Y = X².', m: 8, ans: String.raw`
<p>$f_X(x)=\tfrac13$ on $(-1,2)$. Range of $Y$: $(0,4)$.</p>
<p><b>Case $0\lt y\lt1$:</b> both roots $\pm\sqrt y$ lie in $(-1,2)$. $f_Y(y)=\tfrac{1}{2\sqrt y}\left[\tfrac13+\tfrac13\right]=\tfrac{1}{3\sqrt y}$.</p>
<p><b>Case $1\lt y\lt4$:</b> only $+\sqrt y$ lies in the range ($-\sqrt y\lt-1$). $f_Y(y)=\tfrac{1}{2\sqrt y}\cdot\tfrac13=\tfrac{1}{6\sqrt y}$.</p>
<p>Check: $\int_0^1\tfrac{dy}{3\sqrt y}=\tfrac23$ and $\int_1^4\tfrac{dy}{6\sqrt y}=\tfrac13(2-1)=\tfrac13$; total 1.</p>`},
    {q: 'The service time X of a job is exponential with pdf $e^{-x}$, $x>0$. Find the pdf of Y = √X, and find E(Y) both from the pdf of Y and directly as E(√X).', m: 8, ans: String.raw`
<p>$y=\sqrt x$ increasing; $x=y^2$, $\tfrac{dx}{dy}=2y$; range $y\gt0$.</p>
<p>$f_Y(y)=e^{-y^2}\cdot2y=2ye^{-y^2}$, $y\gt0$.</p>
<p>From $f_Y$: $E(Y)=\int_0^\infty2y^2e^{-y^2}dy=\tfrac{\sqrt\pi}{2}\approx0.8862$.</p>
<p>Directly: $E(\sqrt X)=\int_0^\infty x^{1/2}e^{-x}dx=\Gamma\left(\tfrac32\right)=\tfrac{\sqrt\pi}{2}$. Both agree.</p>`},
    {q: 'Problem set 6.5.3. X takes 0, 1, 2, 3 with probabilities 0.1, 0.3, 0.5, 0.1. If Y = X² + 2X, find the probability distribution of Y, P(0 ≤ Y ≤ 5) and E(Y).', m: 5, ans: String.raw`
<p>$Y$: $0\to0$, $1\to3$, $2\to8$, $3\to15$.</p>
<div class="tw"><table><tr><th>y</th><td>0</td><td>3</td><td>8</td><td>15</td></tr><tr><th>P(Y = y)</th><td>0.1</td><td>0.3</td><td>0.5</td><td>0.1</td></tr></table></div>
<p>$P(0\le Y\le5)=0.1+0.3=0.4$.</p>
<p>$E(Y)=0.9+4+1.5=6.4$ (equivalently $E(X^2)+2E(X)=3.2+3.2$).</p>`},
    {q: 'A dealer’s profit, in units of 5000 dollars, is Y = X², where X has pdf f(x) = 2(1 − x) for 0 < x < 1 (Walpole 7.8). (a) Find the pdf of Y. (b) Find the probability that the profit is less than 500 dollars.', m: 6, ans: String.raw`
<p><b>(a)</b> $X\gt0$, so $Y\le y\iff X\le\sqrt y$. $F_Y(y)=\int_0^{\sqrt y}2(1-x)dx=2\sqrt y-y$, $0\lt y\lt1$. Differentiating: $f_Y(y)=\dfrac1{\sqrt y}-1$, $0\lt y\lt1$ (0 elsewhere). Area: $F_Y(1)=1$.</p>
<p><b>(b)</b> 500 dollars is 0.1 units: $P(Y\lt0.1)=2\sqrt{0.1}-0.1\approx0.6325-0.1=0.5325$.</p>`},
    {q: 'X has pdf f(x) = 2x, 0 < x < 1 (Walpole 7.6). Find the pdf of Y = 8X³, verify it, and find E(Y) in two ways.', m: 6, ans: String.raw`
<p>$x=\tfrac12y^{1/3}$, $\tfrac{dx}{dy}=\tfrac16y^{-2/3}$, $0\lt y\lt8$. $f_Y(y)=2\cdot\tfrac12y^{1/3}\cdot\tfrac16y^{-2/3}=\tfrac16y^{-1/3}$.</p>
<p>Area: $\tfrac16\cdot\tfrac32\cdot8^{2/3}=\tfrac14\cdot4=1$.</p>
<p>From $f_Y$: $E(Y)=\int_0^8\tfrac16y^{2/3}dy=\tfrac16\cdot\tfrac35\cdot8^{5/3}=\tfrac1{10}\cdot32=3.2$.</p>
<p>Directly: $E(8X^3)=8\int_0^12x^4dx=8\cdot\tfrac25=\tfrac{16}5=3.2$. They agree.</p>`},
    {q: 'X is uniform on (0, 1). Show that Y = −2 ln X has the exponential distribution with mean 2 (the chi-squared distribution with 2 degrees of freedom, Walpole 7.5), and find the median of Y. Explain how this is used in simulation.', m: 6, ans: String.raw`
<p>$Y\gt0$. $F_Y(y)=P(-2\ln X\le y)=P(\ln X\ge-\tfrac y2)=P(X\ge e^{-y/2})=1-e^{-y/2}$.</p>
<p>$f_Y(y)=\tfrac12e^{-y/2}$, $y\gt0$: exponential with $\lambda=\tfrac12$, mean 2. This is also the chi-squared pdf with 2 degrees of freedom.</p>
<p>Median: $1-e^{-m/2}=\tfrac12\Rightarrow m=2\ln2\approx1.3863$.</p>
<p>Simulation: a computer's uniform random number $U$ is turned into an exponential time by $-2\ln U$ (in general $-\tfrac1\lambda\ln U$), the inverse transform method.</p>`}
  ]
});

