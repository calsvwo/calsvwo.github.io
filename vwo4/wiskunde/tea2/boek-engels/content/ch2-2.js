// Chapter 2, section 2.2 Fractional exponents (Gebroken exponenten) – textbook pages 58–61
var GROUP = "Chapter 2 – Power functions";

window.PAGES.push({
  id: "p058", order: 58, book: 58, group: GROUP,
  title: "2.2 Fractional exponents, exercises 10–12",
  img: "images/p058.jpg",
  html: `
<h2>2.2 Fractional exponents <span class="nl">gebroken exponenten</span></h2>

<div class="learn"><div class="box-title">You will learn</div>
<ul>
<li>what a power with a fractional exponent means</li>
<li>how to calculate with powers that have a fractional exponent</li>
</ul>
<p><b>Learning routes</b> <span class="nl">leerroutes</span></p>
<table><tr><th>Route</th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>10–11–12–13–14–O15–16–17–18–O19–19–L3–L4</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>10–11–12–13–14–15–16–17–18–19–20–L3–L4</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>10–11–13–14–15–17–18–19–20–U3–U4–L3–L4</td></tr></table></div>

<div class="text-box"><div class="box-title">Opening</div>
<p>A mould is being studied in a petri dish. At first, the area covered by the mould grows exponentially. At 12:00 that area was 100 mm<sup>2</sup> and an hour later it was 600 mm<sup>2</sup>. The area was also measured at 12:30.</p>
<ul><li>Using the growth factor of the area per half hour, can you say something about the value of 6<sup>½</sup>?</li></ul>
<p class="fig">Photo: a petri dish with mould colonies growing on an orange culture medium.</p></div>

<div class="parent"><div class="box-title">For the parent (opening question)</div>
<p>Growth factor per hour = 600 : 100 = 6. If the growth factor per half hour is <i>g</i>, then two half hours give <i>g</i> · <i>g</i> = <i>g</i><sup>2</sup> = 6, so <i>g</i> = √6. But in "exponent language" half an hour is 6<sup>½</sup> (half of the hourly exponent). So 6<sup>½</sup> must equal √6 ≈ 2.45. That is the whole idea of this section.</p></div>

<div class="exercise"><div class="qhead">10</div>
<p>The graph belongs to the formula <i>y</i> = 3<sup><i>x</i></sup>.</p>
<p class="fig">Graph: the curve <i>y</i> = 3<sup><i>x</i></sup> for <i>x</i> from 0 to 1 (gridlines every 0.1 on the <i>x</i>-axis and every 0.5 on the <i>y</i>-axis), rising from 1 to 3.</p>
<ol type="a">
<li>Read off from the graph an approximation of 3<sup>½</sup>.</li>
<li>Use the rule (<i>g</i><sup><i>a</i></sup>)<sup><i>b</i></sup> = <i>g</i><sup><i>a</i>·<i>b</i></sup> to explain that (3<sup>½</sup>)<sup>2</sup> = 3.</li>
<li>Why does it follow from this that 3<sup>½</sup> = √3?</li>
<li>In the same way as in parts b and c, explain that 4<sup>⅓</sup> = ∛4.</li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> At <i>x</i> = 0.5 the graph is at about <i>y</i> ≈ 1.7.</p>
<p><b>b</b> <span class="calc">(3^½)² = 3^(½ · 2) = 3^1 = 3</span></p>
<p><b>c</b> 3<sup>½</sup> is a positive number whose square is 3. The positive number whose square is 3 is exactly √3. So 3<sup>½</sup> = √3 (≈ 1.73, which matches part a).</p>
<p><b>d</b> <span class="calc">(4^⅓)³ = 4^(⅓ · 3) = 4^1 = 4</span> So 4<sup>⅓</sup> is the number whose cube is 4, and that is ∛4. So 4<sup>⅓</sup> = ∛4.</p>
</div></details></div>

<div class="summary"><div class="box-title">Theory <span class="nl">Theorie</span></div>
<p>The rule is <i>g</i><sup>1/<i>n</i></sup> = <sup><i>n</i></sup>√<i>g</i>, where <i>n</i> is a positive whole number.</p>
<p>To rewrite 5√5 and <i>p</i><sup>2</sup>·∛<i>p</i>:</p>
<ul>
<li>first write the root as a power,</li>
<li>then apply the rule for multiplying powers (add the exponents).</li>
</ul>
<p>The other way round, you can write an expression such as <i>x</i><sup>1¼</sup> as <i>x</i><sup>1</sup> · <i>x</i><sup>¼</sup> = <i>x</i>·<sup>4</sup>√<i>x</i>.</p></div>

<div class="example"><div class="box-title">Worked example <span class="nl">Voorbeeld</span></div>
<span class="calc">11^(1/5) = ⁵√11

5√5 = 5¹ · 5^½ = 5^(1½)

a⁵ · ⁴√a = a⁵ · a^¼ = a^(5¼)

x^(2⅓) = x² · x^⅓ = x² · ∛x</span></div>

<div class="exercise"><div class="qhead">11</div>
<p>Write as a single power.</p>
<ol type="a">
<li><sup>5</sup>√6</li><li><sup>10</sup>√11</li><li><sup>7</sup>√<i>a</i></li>
<li>√<i>k</i></li><li><i>k</i>√<i>k</i></li><li><i>p</i><sup>3</sup>·<sup>4</sup>√<i>p</i></li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  ⁵√6 = 6^(1/5)
b  ¹⁰√11 = 11^(1/10)
c  ⁷√a = a^(1/7)
d  √k = k^½
e  k√k = k¹ · k^½ = k^(1½)
f  p³ · ⁴√p = p³ · p^¼ = p^(3¼)</span>
</div></details></div>

<div class="exercise"><div class="qhead">12 <span class="nl">H icon</span></div>
<p>Rewrite in a form without a fractional exponent.</p>
<ol type="a">
<li>4<sup>1/6</sup></li><li>7<sup>1⅕</sup></li><li><i>a</i><sup>2 1/7</sup></li>
<li>(6<sup>2</sup>)<sup>1/8</sup></li><li>3<sup>1/8</sup> · 3</li><li>5 · (5<sup>⅓</sup>)<sup>½</sup></li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  4^(1/6) = ⁶√4        (you may simplify further: ⁶√4 = ∛2)
b  7^(1⅕) = 7¹ · 7^(1/5) = 7 · ⁵√7
c  a^(2 1/7) = a² · a^(1/7) = a² · ⁷√a
d  (6²)^(1/8) = 6^(2/8) = 6^(1/4) = ⁴√6     (or ⁸√36, which is the same)
e  3^(1/8) · 3 = 3 · ⁸√3
f  5 · (5^⅓)^½ = 5 · 5^(1/6) = 5 · ⁶√5</span>
</div></details></div>
`
});

window.PAGES.push({
  id: "p059", order: 59, book: 59, group: GROUP,
  title: "2.2 Powers with a fractional exponent, exercises 13–16",
  img: "images/p059.jpg",
  html: `
<div class="exercise"><div class="qhead">13</div>
<ol type="a">
<li>We know that 5<sup>⅓</sup> = ∛5.<br>Fill in: 5<sup>⅔</sup> = (5<sup>2</sup>)<sup>…</sup>.</li>
<li>Explain that it follows from the above that 5<sup>⅔</sup> = ∛(5<sup>2</sup>).</li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> <span class="calc">5^⅔ = 5^(2 · ⅓) = (5²)^⅓</span></p>
<p><b>b</b> Something to the power ⅓ is the cube root of it. So (5<sup>2</sup>)<sup>⅓</sup> = ∛(5<sup>2</sup>), and therefore 5<sup>⅔</sup> = ∛(5<sup>2</sup>) = ∛25.</p>
</div></details></div>

<div class="exercise"><div class="qhead">14</div>
<p>If the base of a power is negative and the exponent is a fraction, a contradiction can arise.</p>
<p>The note sheet shows two calculations of the power (−8)<sup>⅓</sup>.</p>
<p class="fig">Note sheet (handwritten-style, printed in the book):<br>
(−8)<sup>⅓</sup> = ∛(−8) = −2<br>
(−8)<sup>⅓</sup> = (−8)<sup>2/6</sup> = <sup>6</sup>√((−8)<sup>2</sup>) = <sup>6</sup>√64 = 2</p>
<ol type="a">
<li>Check that both calculations seem to be correct.</li>
<li>Explain that, based on these calculations, you cannot give (−8)<sup>⅓</sup> a value.</li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> First calculation: (−2)<sup>3</sup> = −8, so ∛(−8) = −2. Correct.<br>
Second calculation: ⅓ = 2/6, so (−8)<sup>⅓</sup> = (−8)<sup>2/6</sup>; (−8)<sup>2</sup> = 64 and 2<sup>6</sup> = 64, so <sup>6</sup>√64 = 2. Every step looks correct as well.</p>
<p><b>b</b> The same power (−8)<sup>⅓</sup> would then be both −2 and 2. A number can't have two different values, so the rules break down for a negative base with a fractional exponent. That's why (−8)<sup>⅓</sup> is simply not defined (see the theory below: the base must be ≥ 0).</p>
</div></details></div>

<div class="summary"><div class="box-title">Theory <span class="nl">Theorie</span></div>
<p>Powers whose exponent is not a whole number only exist if the base is not negative.</p>
<p>For a <b class="term">power with a fractional exponent</b> <span class="nl">macht met een gebroken exponent</span> this rule holds:</p>
<p style="text-align:center"><i>g</i><sup><i>m</i>/<i>n</i></sup> = <sup><i>n</i></sup>√(<i>g</i><sup><i>m</i></sup>), with <i>g</i> ≥ 0 and <i>n</i> and <i>m</i> positive whole numbers.</p>
<p>All the rules for calculating with powers also apply to powers whose exponent is not a whole number.</p></div>

<div class="example"><div class="box-title">Worked example <span class="nl">Voorbeeld</span></div>
<span class="calc">3^(4/7) = ⁷√(3⁴)

7^¼ · 7^⅓ = 7^(¼ + ⅓) = 7^(7/12) = ¹²√(7⁷)

5^(3 1/6) = 5³ · 5^(1/6) = 125 · ⁶√5

a^(−3/4) = 1 / a^(3/4) = 1 / ⁴√(a³)

p^(−1½) = 1 / p^(1½) = 1 / (p¹ · p^½) = 1 / (p√p)</span></div>

<p class="margin-note">Supportive route → do exercise O15</p>

<div class="exercise"><div class="qhead">15</div>
<p>Rewrite in a form without a negative or fractional exponent (<i>a</i> &gt; 0).</p>
<ol type="a">
<li>7<sup>2/5</sup></li><li>5<sup>5/6</sup></li><li>8<sup>2 3/7</sup></li><li>(<i>a</i><sup>2</sup>)<sup>3/8</sup></li>
<li>6<sup>1⅔</sup> · 6<sup>1/6</sup></li><li>3<sup>½</sup> · 3<sup>2</sup></li><li>4<sup>−½</sup></li><li><i>a</i><sup>−2/7</sup></li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  7^(2/5) = ⁵√(7²) = ⁵√49
b  5^(5/6) = ⁶√(5⁵) = ⁶√3125
c  8^(2 3/7) = 8² · 8^(3/7) = 64 · ⁷√(8³) = 64 · ⁷√512
d  (a²)^(3/8) = a^(6/8) = a^(3/4) = ⁴√(a³)
e  6^(1⅔) · 6^(1/6) = 6^(1⅔ + ⅙) = 6^(1 5/6) = 6 · ⁶√(6⁵) = 6 · ⁶√7776
f  3^½ · 3² = 3² · 3^½ = 9√3
g  4^(−½) = 1 / 4^½ = 1/√4 = ½
h  a^(−2/7) = 1 / a^(2/7) = 1 / ⁷√(a²)</span>
</div></details></div>

<div class="exercise"><div class="qhead">16 <span class="nl">H icon</span></div>
<p>Write as a power with a negative or fractional exponent (<i>a</i> &gt; 0).</p>
<ol type="a">
<li><sup>5</sup>√3</li><li><sup>4</sup>√(7<sup>3</sup>)</li><li><span class="frac"><span>1</span><span><sup>5</sup>√6</span></span></li>
<li><sup>8</sup>√(<i>a</i><sup>3</sup>)</li><li><sup>10</sup>√(<i>a</i><sup>6</sup>)</li><li><span class="frac"><span>1</span><span><sup>5</sup>√(<i>a</i><sup>3</sup>)</span></span></li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  ⁵√3 = 3^(1/5)
b  ⁴√(7³) = 7^(3/4)
c  1/⁵√6 = 1/6^(1/5) = 6^(−1/5)
d  ⁸√(a³) = a^(3/8)
e  ¹⁰√(a⁶) = a^(6/10) = a^(3/5)
f  1/⁵√(a³) = 1/a^(3/5) = a^(−3/5)</span>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> the bottom of the fraction in the exponent is the root, the top is the ordinary power: <i>g</i><sup><i>m</i>/<i>n</i></sup> = <sup><i>n</i></sup>√(<i>g</i><sup><i>m</i></sup>). A negative exponent means "1 divided by". A mixed exponent like 5<sup>3⅙</sup> splits into a whole part and a fractional part: 5<sup>3</sup> · 5<sup>⅙</sup>.</p>
<p><b>Watch out for:</b> putting the numbers the wrong way round (writing <sup>2</sup>√(7<sup>5</sup>) for 7<sup>2/5</sup>), and thinking a negative exponent makes the answer negative (4<sup>−½</sup> = ½, not −2).</p>
</div>
`
});

window.PAGES.push({
  id: "p060", order: 60, book: 60, group: GROUP,
  title: "2.2 Exercises 17–20",
  img: "images/p060.jpg",
  html: `
<div class="exercise"><div class="qhead">17</div>
<p>On the note sheet, the expression <sup>6</sup>√2 · ∛2 · <sup>12</sup>√(2<sup>5</sup>) is being rewritten as a single power of 2.</p>
<p class="fig">Note sheet: <sup>6</sup>√2 · ∛2 · <sup>12</sup>√(2<sup>5</sup>) = 2<sup>1/6</sup> · 2<sup>1/3</sup> · 2<sup>…</sup> = 2<sup>1/6 + 1/3 + …</sup> = 2<sup>…</sup></p>
<ol type="a">
<li>Finish the rewriting.</li>
<li>In the same way, rewrite <span class="frac"><span>∛7 · <sup>5</sup>√(7<sup>3</sup>)</span><span><sup>10</sup>√(7<sup>5</sup>)</span></span> as a power of 7.</li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> <span class="calc">⁶√2 · ∛2 · ¹²√(2⁵) = 2^(1/6) · 2^(1/3) · 2^(5/12)
= 2^(2/12 + 4/12 + 5/12) = 2^(11/12)</span></p>
<p><b>b</b> <span class="calc">∛7 · ⁵√(7³) / ¹⁰√(7⁵) = 7^(1/3) · 7^(3/5) / 7^(5/10)
= 7^(1/3 + 3/5 − 1/2) = 7^(10/30 + 18/30 − 15/30) = 7^(13/30)</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">18 <span class="nl">video icon</span></div>
<p>Write the expressions without roots and as a single power (<i>p</i> &gt; 0).</p>
<ol type="a">
<li><sup>4</sup>√3 · √3</li>
<li><span class="frac"><span>1</span><span>6√6</span></span></li>
<li><span class="frac"><span>1</span><span><i>p</i>·<sup>5</sup>√(<i>p</i><sup>3</sup>)</span></span></li>
<li>∛(7<sup>2</sup>) · <sup>6</sup>√7</li>
<li><span class="frac"><span>√3</span><span>∛3</span></span></li>
<li><span class="frac"><span><sup>8</sup>√(<i>p</i><sup>5</sup>)</span><span><i>p</i>·<sup>4</sup>√<i>p</i></span></span></li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  ⁴√3 · √3 = 3^(1/4) · 3^(1/2) = 3^(3/4)
b  1/(6√6) = 1/(6¹ · 6^½) = 1/6^(1½) = 6^(−1½)
c  1/(p · ⁵√(p³)) = 1/(p¹ · p^(3/5)) = 1/p^(1 3/5) = p^(−1 3/5)
d  ∛(7²) · ⁶√7 = 7^(2/3) · 7^(1/6) = 7^(4/6 + 1/6) = 7^(5/6)
e  √3 / ∛3 = 3^(1/2) / 3^(1/3) = 3^(3/6 − 2/6) = 3^(1/6)
f  ⁸√(p⁵) / (p · ⁴√p) = p^(5/8) / p^(1¼) = p^(5/8 − 10/8) = p^(−5/8)</span>
</div></details></div>

<p class="margin-note">Supportive route → do exercise O19</p>

<div class="exercise"><div class="qhead">19 <span class="nl">H icon</span></div>
<p>Write as simply as possible and without a negative or fractional exponent (<i>a</i> &gt; 0).</p>
<ol type="a">
<li><i>a</i><sup>2</sup> · <i>a</i><sup>−½</sup> · ∛<i>a</i></li>
<li>(<i>a</i><sup>−⅓</sup>)<sup>5</sup> · <i>a</i></li>
<li><span class="frac"><span>(2<i>a</i>)<sup>2</sup></span><span>3√<i>a</i></span></span></li>
<li>(<i>a</i><sup>−3</sup>)<sup>1/5</sup> · <sup>5</sup>√(<i>a</i><sup>2</sup>)</li>
<li><i>a</i><sup>−2</sup> · (√<i>a</i>)<sup>3</sup> · <i>a</i><sup>2/5</sup></li>
<li><i>a</i>·<sup>5</sup>√(<i>a</i><sup>2</sup>) · <i>a</i><sup>3</sup> · <span class="frac"><span>1</span><span><i>a</i>√<i>a</i></span></span></li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  a² · a^(−1/2) · a^(1/3) = a^(12/6 − 3/6 + 2/6) = a^(11/6) = a^(1 5/6)
   = a · ⁶√(a⁵)
b  (a^(−1/3))⁵ · a = a^(−5/3) · a^1 = a^(−2/3) = 1/a^(2/3) = 1/∛(a²)
c  (2a)²/(3√a) = 4a² / (3a^½) = (4/3) · a^(1½) = (4/3) · a√a   (or 4a√a / 3)
d  (a^(−3))^(1/5) · a^(2/5) = a^(−3/5) · a^(2/5) = a^(−1/5) = 1/⁵√a
e  a^(−2) · (a^½)³ · a^(2/5) = a^(−2 + 3/2 + 2/5) = a^(−20/10 + 15/10 + 4/10)
   = a^(−1/10) = 1/¹⁰√a
f  a · a^(2/5) · a³ · 1/(a · a^½) = a^(1 + 2/5 + 3 − 1 − 1/2)
   = a^(10/10 + 4/10 + 30/10 − 10/10 − 5/10) = a^(29/10) = a^(2 9/10)
   = a² · ¹⁰√(a⁹)</span>
</div></details></div>

<div class="exercise"><div class="qhead">20 <span class="nl">video icon</span></div>
<p>For mammals, the relationship between skin area and body weight is approximately given by <b class="term">Meeh's formula</b> <span class="nl">formule van Meeh</span>: <i>H</i> = ∛(<i>c</i> · <i>G</i><sup>2</sup>).<br>
In this formula <i>H</i> is the skin area in dm<sup>2</sup>, <i>G</i> is the weight in kg and <i>c</i> is a constant that depends on the kind of animal. The table shows the value of <i>c</i> for some mammals.</p>
<table><tr><th>animal <span class="nl">dier</span></th><th><i>c</i></th></tr>
<tr><td>hedgehog <span class="nl">egel</span></td><td>421.9</td></tr>
<tr><td>mouse <span class="nl">muis</span></td><td>729.0</td></tr>
<tr><td>human <span class="nl">mens</span></td><td>1404.9</td></tr>
<tr><td>bat <span class="nl">vleermuis</span></td><td>190 109.4</td></tr></table>
<ol type="a">
<li>Calculate the skin area of a mouse weighing 40 grams. Round your answer to a whole number of cm<sup>2</sup>.</li>
<li>The formula for humans can be rewritten in the form <i>H</i> = <i>a</i> · <i>G</i><sup><i>b</i></sup>. Calculate the values of <i>a</i> and <i>b</i>. Round the value of <i>a</i> to one decimal place.</li>
<li>Do part b for the hedgehog's formula too.</li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> 40 grams = 0.040 kg (the formula needs kg!).</p>
<span class="calc">H = ∛(729.0 · 0.040²) = ∛(729 · 0.0016) = ∛1.1664 ≈ 1.0526 dm²
1 dm² = 100 cm²  ⇒  H ≈ 105.26 cm² ≈ 105 cm²</span>
<p><b>b</b> <span class="calc">H = ∛(1404.9 · G²) = (1404.9)^(1/3) · (G²)^(1/3) = 1404.9^(1/3) · G^(2/3)
1404.9^(1/3) ≈ 11.19992… ≈ 11.2
so  a ≈ 11.2  and  b = 2/3      (H ≈ 11.2 · G^(2/3))</span></p>
<p><b>c</b> <span class="calc">H = ∛(421.9 · G²) = 421.9^(1/3) · G^(2/3)
421.9^(1/3) ≈ 7.50001… ≈ 7.5
so  a ≈ 7.5  and  b = 2/3      (H ≈ 7.5 · G^(2/3))</span></p>
<p>On the GR (graphing calculator) type the cube root as 1404.9^(1/3) (with brackets around 1/3), or use MATH → ∛(.</p>
</div></details></div>

<p class="margin-note">Challenging route → do exercises U3 and U4</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>On the right of this photo you can see part of page 61 (the purple boxes with exercises O15, O19, U3 and U4). Those are translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p061", order: 61, book: 61, group: GROUP,
  title: "2.2 Supportive O15, O19 and challenging U3, U4",
  img: "images/p061.jpg",
  html: `
<h3>Supportive exercises <span class="nl">ondersteunende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 15</div>
<ol type="a">
<li>Fill in: 5<sup>3/8</sup> is equal to (5<sup>3</sup>)<sup>1/8</sup> and so equal to <sup>…</sup>√(5<sup>…</sup>).</li>
<li>Fill in: 7<sup>3⅖</sup> is equal to 7<sup>…</sup> · 7<sup>2/5</sup> and so equal to … · <sup>…</sup>√(7<sup>2</sup>).</li>
<li>Fill in: <i>a</i><sup>−⅓</sup> is equal to <span class="frac"><span>1</span><span><i>a</i><sup>…</sup></span></span> and so equal to <span class="frac"><span>1</span><span><sup>…</sup>√…</span></span>.</li>
</ol>
<p>Rewrite in a form without a negative or fractional exponent (<i>a</i> &gt; 0).</p>
<ol type="a" start="4">
<li>10<sup>3/7</sup></li><li>8<sup>3/4</sup></li><li>6<sup>2⅕</sup></li><li>(<i>a</i><sup>2/7</sup>)<sup>2</sup></li>
<li>5<sup>3/4</sup> · 5<sup>1/3</sup></li><li>4<sup>⅔</sup> · 4<sup>3</sup></li><li>9<sup>−½</sup></li><li><i>a</i><sup>−5/6</sup></li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  5^(3/8) = (5³)^(1/8) = ⁸√(5³)
b  7^(3⅖) = 7³ · 7^(2/5) = 343 · ⁵√(7²)     (= 343 · ⁵√49)
c  a^(−1/3) = 1/a^(1/3) = 1/∛a
d  10^(3/7) = ⁷√(10³) = ⁷√1000
e  8^(3/4) = ⁴√(8³) = ⁴√512                (simplified further: 4 · ⁴√2)
f  6^(2⅕) = 6² · 6^(1/5) = 36 · ⁵√6
g  (a^(2/7))² = a^(4/7) = ⁷√(a⁴)
h  5^(3/4) · 5^(1/3) = 5^(9/12 + 4/12) = 5^(13/12) = 5 · ¹²√5
i  4^(2/3) · 4³ = 4³ · ∛(4²) = 64 · ∛16       (simplified further: 128 · ∛2)
j  9^(−1/2) = 1/√9 = 1/3
k  a^(−5/6) = 1/⁶√(a⁵)</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 19</div>
<p>In this exercise you will simplify the expression <span class="frac"><span><i>x</i><sup>−⅓</sup> · <i>x</i></span><span><i>x</i><sup>2</sup> · <sup>4</sup>√<i>x</i></span></span>.</p>
<ol type="a">
<li>Write the numerator as <i>x</i><sup>−⅓</sup> · <i>x</i><sup>1</sup> and then as a single power of <i>x</i>, using the rule <i>g</i><sup><i>a</i></sup> · <i>g</i><sup><i>b</i></sup> = <i>g</i><sup><i>a</i>+<i>b</i></sup>.</li>
<li>Write the denominator as <i>x</i><sup>2</sup> · <i>x</i><sup>¼</sup> and then as a single power of <i>x</i>, using the rule <i>g</i><sup><i>a</i></sup> · <i>g</i><sup><i>b</i></sup> = <i>g</i><sup><i>a</i>+<i>b</i></sup>.</li>
<li>The fraction now has the form <span class="frac"><span><i>x</i><sup>…</sup></span><span><i>x</i><sup>…</sup></span></span>.<br>Show that the fraction can be written as <i>x</i><sup>−1 7/12</sup> by using the rule <span class="frac"><span><i>g</i><sup><i>a</i></sup></span><span><i>g</i><sup><i>b</i></sup></span></span> = <i>g</i><sup><i>a</i>−<i>b</i></sup>.</li>
<li>Fill in: <i>x</i><sup>−1 7/12</sup> = <span class="frac"><span>1</span><span><i>x</i><sup>1 7/12</sup></span></span> = <span class="frac"><span>1</span><span><i>x</i><sup>1</sup> · <i>x</i><sup>7/12</sup></span></span> = <span class="frac"><span>1</span><span><i>x</i> · <sup>…</sup>√(<i>x</i><sup>…</sup>)</span></span></li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  x^(−1/3) · x^1 = x^(−1/3 + 1) = x^(2/3)
b  x² · x^(1/4) = x^(2¼) = x^(9/4)
c  x^(2/3) / x^(9/4) = x^(8/12 − 27/12) = x^(−19/12) = x^(−1 7/12)
d  x^(−1 7/12) = 1/x^(1 7/12) = 1/(x¹ · x^(7/12)) = 1/(x · ¹²√(x⁷))</span>
</div></details></div>

<h3>Challenging exercises <span class="nl">uitdagende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 3</div>
<p>It is given that <i>x</i><sup><i>a</i></sup> = <i>p</i> and <i>x</i><sup><i>b</i></sup> = <i>q</i>.<br>Express in terms of <i>p</i> and/or <i>q</i>.</p>
<ol type="a">
<li><i>x</i><sup>½<i>a</i></sup></li><li><i>x</i><sup>⅔<i>b</i></sup></li><li>∛(<i>x</i><sup>2<i>a</i></sup>)</li>
<li><i>x</i><sup>⅓<i>a</i> + ¼<i>b</i></sup></li><li><i>x</i><sup>2<i>a</i> − ⅖<i>b</i></sup></li><li>(<sup>4</sup>√<i>x</i>)<sup><i>a</i>−2<i>b</i></sup></li>
</ol>
<details class="answer"><summary>Show answer</summary><div>
<p>Trick: rewrite each power so that <i>x</i><sup><i>a</i></sup> or <i>x</i><sup><i>b</i></sup> appears inside, using (<i>g</i><sup><i>a</i></sup>)<sup><i>b</i></sup> = <i>g</i><sup><i>ab</i></sup>.</p>
<span class="calc">a  x^(½a) = (x^a)^½ = p^½ = √p
b  x^(⅔b) = (x^b)^(2/3) = q^(2/3) = ∛(q²)
c  ∛(x^(2a)) = (x^a)^(2/3) = p^(2/3) = ∛(p²)
d  x^(⅓a + ¼b) = x^(⅓a) · x^(¼b) = p^(1/3) · q^(1/4) = ∛p · ⁴√q
e  x^(2a − ⅖b) = x^(2a) / x^(⅖b) = p² / q^(2/5) = p² / ⁵√(q²)
f  (⁴√x)^(a − 2b) = x^(¼a − ½b) = p^(1/4) / q^(1/2) = ⁴√p / √q</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 4</div>
<p>Give a formula for the relationship between <i>a</i> and <i>b</i> in the case <sup><i>b</i></sup>√(2<sup><i>a</i></sup>) = 2√2.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">left:  ᵇ√(2^a) = 2^(a/b)
right: 2√2 = 2¹ · 2^½ = 2^(3/2)
2^(a/b) = 2^(3/2)  ⇒  a/b = 3/2  ⇒  b = ⅔a   (equivalently a = 1½b)</span>
<p>(Here <i>b</i> must be a positive whole number, as it is the index of a root.)</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent – end of section 2.2</div>
<p><b>Key idea:</b> a fractional exponent is just a root in disguise: <i>g</i><sup><i>m</i>/<i>n</i></sup> = <sup><i>n</i></sup>√(<i>g</i><sup><i>m</i></sup>) (base ≥ 0). Once roots are written as powers, all the familiar rules work: multiply ⇒ add exponents, divide ⇒ subtract, power of a power ⇒ multiply. Almost every exercise is "roots → powers, combine exponents, (if asked) powers → roots again".</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Swapping root and power: 7<sup>2/5</sup> is the 5th root of 7<sup>2</sup>, not the square root of 7<sup>5</sup>.</li>
<li>Forgetting that √<i>a</i> = <i>a</i><sup>½</sup> and <i>a</i> = <i>a</i><sup>1</sup> when adding exponents.</li>
<li>Fraction arithmetic with exponents: use a common denominator (⅓ + ¼ = 7/12, not 2/7).</li>
<li>Thinking a negative exponent gives a negative number (9<sup>−½</sup> = ⅓).</li>
<li>Units in exercise 20: 40 g must be 0.040 kg, and dm<sup>2</sup> → cm<sup>2</sup> is × 100.</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"What is 8<sup>⅔</sup> without a calculator?" (∛8 = 2, then 2<sup>2</sup> = 4.)</li>
<li>"Write √<i>x</i> · ∛<i>x</i> as one power." (<i>x</i><sup>½+⅓</sup> = <i>x</i><sup>5/6</sup>.)</li>
<li>"Why can't you calculate (−8)<sup>⅓</sup> with these rules?" (Writing ⅓ as 2/6 gives 2 instead of −2, a contradiction, so fractional exponents only work with a base ≥ 0.)</li>
<li>"Write 1/(<i>a</i>√<i>a</i>) as a power." (<i>a</i><sup>−1½</sup>.)</li>
</ul></div>
`
});
