// Chapter 2, section 2.5 Herleiden (Rewriting formulas) – textbook pages 70–73
var GROUP = "Chapter 2 – Power functions";

window.PAGES.push({
  id: "p070", order: 70, book: 70, group: GROUP,
  title: "2.5 Rewriting formulas - exercise 40",
  img: "images/p070.jpg",
  html: `
<h2>2.5 Rewriting formulas <span class="nl">herleiden</span></h2>

<div class="learn"><div class="box-title">You will learn</div>
<ul>
<li>how to simplify the formula (function rule) <span class="nl">functievoorschrift</span> of a power function</li>
<li>how to rewrite a power formula so that one variable is expressed in terms of the other</li>
</ul>
<table><tr><th>Learning route <span class="nl">leerroute</span></th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>40 – O41 – 41 – 42 – O43 – 45 – L7 – L8</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>40 – 41 – 42 – 43 – 44 – 45 – L7 – L8</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>40 – 41 – 43 – 45 – U9 – U10 – L7 – L8</td></tr></table></div>

<div class="text-box"><div class="box-title">Introduction</div>
<p>A person's skin surface area depends, among other things, on their weight and height. A formula for the relationship between the skin surface area <i>H</i> in m<sup>2</sup> and the height <i>L</i> in cm, for a man of 80 kg, is <i>H</i> = 0.0463 · <i>L</i><sup>0.725</sup>.<br>
The formula is also sometimes written as <i>L</i> = 69.3636 · <i>H</i><sup>1.379</sup>.</p>
<ul><li>Check whether both formulas give the same skin surface area for a man of 1.90 m.</li></ul>
<p class="fig">Photo: two sumo wrestlers in a ring, with spectators behind them.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Use <i>L</i> = 190 (cm, not 1.90!).</p>
<span class="calc">Formula 1: H = 0.0463 · 190^0.725 ≈ 2.078 m²
Formula 2: 190 = 69.3636 · H^1.379  ⇒  H^1.379 = 190 / 69.3636
           H = (190 / 69.3636)^(1/1.379) ≈ 2.077 m²
(Or the other way round: put H = 2.078 into formula 2 ⇒ L ≈ 190.2 cm)</span>
<p>Both give about <b>2.08 m²</b>, so yes, they are (approximately) the same formula, just rewritten. The tiny difference comes from the rounded numbers in the formulas. This is what the section is about: formula 2 is formula 1 "solved for <i>L</i>".</p>
</div></details>
</div>

<div class="exercise"><div class="qhead">40</div>
<p><b>a</b> The function <i>f</i>(<i>x</i>) = <i>x</i> · √<i>x</i> · ∛<i>x</i> is given.<br>Show that the formula of <i>f</i> can be rewritten as <i>f</i>(<i>x</i>) = <i>x</i><sup>1⅚</sup>.</p>
<p><b>b</b> The function <i>g</i>(<i>x</i>) = <span class="frac"><span>3</span><span><i>x</i>√<i>x</i></span></span> · (<i>x</i><sup>2</sup>)<sup>4</sup> · 5<i>x</i><sup>−3</sup> is given.<br>Show that for <i>x</i> &gt; 0 the formula of <i>g</i> can be rewritten as <i>g</i>(<i>x</i>) = 15<i>x</i><sup>3½</sup>.</p>
<p><b>c</b> Why does this rewriting of function <i>g</i> not hold for <i>x</i> = 0?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p>
<span class="calc">f(x) = x¹ · x^(1/2) · x^(1/3) = x^(1 + 1/2 + 1/3)
1 + 3/6 + 2/6 = 1 5/6
f(x) = x^(1 5/6)</span>
<p><b>b</b></p>
<span class="calc">x√x = x^1 · x^(1/2) = x^(1½), so 3/(x√x) = 3x^(−1½)
(x²)⁴ = x⁸
g(x) = 3x^(−1½) · x⁸ · 5x^(−3) = 15 · x^(−1½ + 8 − 3) = 15x^(3½)</span>
<p><b>c</b> In the original formula <i>x</i>√<i>x</i> is in the denominator. For <i>x</i> = 0 the denominator is 0 and you can't divide by 0, so <i>g</i>(0) does not exist. The rewritten form 15<i>x</i><sup>3½</sup> would give 0, so the two formulas are only the same for <i>x</i> &gt; 0.</p>
</div></details></div>

<div class="summary"><div class="box-title">Theory <span class="nl">theorie</span></div>
<p>Formulas in which powers of the variable appear can be rewritten into simpler forms using the <b class="term">rules for powers</b> <span class="nl">rekenregels voor machten</span>.</p></div>

<div class="example"><div class="box-title">Example <span class="nl">voorbeeld</span></div>
<p>For <i>x</i> &gt; 0, rewrite <i>f</i>(<i>x</i>) = <span class="frac"><span>(4<i>x</i><sup>2</sup>)<sup>3</sup> · <sup>9</sup>√(<i>x</i><sup>6</sup>)</span><span>8<i>x</i><sup>3</sup> · √<i>x</i></span></span> in the form <i>f</i>(<i>x</i>) = <i>b</i> · <i>x</i><sup><i>a</i></sup>.</p>
<p><b>Solution</b> <span class="nl">oplossing</span></p>
<span class="calc">f(x) = (4x²)³ · ⁹√(x⁶) / (8x³ · √x)   gives   f(x) = 64x⁶ · x^(6/9) / (8x³ · x^(1/2))
and so  f(x) = 64x^(6⅔) / (8x^(3½))   so   f(x) = 8x^(3⅙)</span>
</div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The section number "2.5" is hidden under the page curl in this photo; it is visible on page 72. On the right edge of the photo you can see the start of page 71, which is translated on the next page.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> "herleiden" means rewriting a formula into a neater but equal form. The trick is always the same: turn every root into a power (√<i>x</i> = <i>x</i><sup>½</sup>, ∛<i>x</i> = <i>x</i><sup>⅓</sup>, <sup>n</sup>√(<i>x</i><sup>m</sup>) = <i>x</i><sup>m/n</sup>), then use the power rules: multiply ⇒ add exponents, divide ⇒ subtract exponents, power of a power ⇒ multiply exponents.</p>
<p><b>Ask her:</b> "What is √<i>x</i> as a power?" (<i>x</i><sup>½</sup>) — "What is <i>x</i><sup>5</sup> divided by <i>x</i><sup>2</sup>?" (<i>x</i><sup>3</sup>)</p></div>
`
});

window.PAGES.push({
  id: "p071", order: 71, book: 71, group: GROUP,
  title: "2.5 Exercises 41-42, expressing one variable in the other",
  img: "images/p071.jpg",
  html: `
<p class="margin-note">Supportive route → do exercise O41</p>

<div class="exercise"><div class="qhead">41 <span class="nl">H icon</span></div>
<p>For <i>x</i> &gt; 0, rewrite the formulas in the form <i>f</i>(<i>x</i>) = <i>b</i> · <i>x</i><sup><i>a</i></sup>.</p>
<p><b>a</b> <i>f</i>(<i>x</i>) = 2<i>x</i><sup>3</sup> · √<i>x</i> &nbsp;&nbsp;&nbsp;
<b>b</b> <i>f</i>(<i>x</i>) = <span class="frac"><span>(2<i>x</i>)<sup>3</sup></span><span>16<i>x</i><sup>−½</sup></span></span> &nbsp;&nbsp;&nbsp;
<b>c</b> <i>f</i>(<i>x</i>) = <i>x</i><sup>−2</sup> · √(4<i>x</i>) &nbsp;&nbsp;&nbsp;
<b>d</b> <i>f</i>(<i>x</i>) = <span class="frac"><span>8<i>x</i><sup>2</sup> · <sup>7</sup>√(<i>x</i><sup>3</sup>)</span><span><i>x</i><sup>3</sup> · √<i>x</i></span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  f(x) = 2x³ · x^(1/2) = 2x^(3½)

b  (2x)³ = 8x³
   f(x) = 8x³ / (16x^(−1/2)) = (8/16) · x^(3 − (−1/2)) = ½x^(3½)

c  √(4x) = √4 · √x = 2x^(1/2)
   f(x) = x^(−2) · 2x^(1/2) = 2x^(−1½)

d  ⁷√(x³) = x^(3/7)
   numerator:   8x^(2 + 3/7) = 8x^(2 3/7)
   denominator: x^(3 + 1/2) = x^(3½)
   f(x) = 8x^(2 3/7 − 3½) = 8x^(34/14 − 49/14) = 8x^(−15/14) = 8x^(−1 1/14)</span>
</div></details></div>

<div class="exercise"><div class="qhead">42</div>
<p>In the formula <i>p</i> = 10 · <i>q</i><sup>1.25</sup> the variable <i>p</i> is expressed in terms of the variable <i>q</i>. In this exercise you will rewrite the formula into a form in which <i>q</i> is expressed in terms of <i>p</i>.</p>
<p class="fig">Handwritten sheet (on lined paper with numbered steps):<br>
p = 10 · q<sup>1.25</sup><br>
step 1: 10 · q<sup>1.25</sup> = p<br>
step 2: q<sup>1.25</sup> = <span class="frac"><span>1</span><span>10</span></span>p<br>
step 3: q = (<span class="frac"><span>1</span><span>10</span></span>p)<sup>1/1.25</sup><br>
step 4: q = (<span class="frac"><span>1</span><span>10</span></span>)<sup>1/1.25</sup> · p<sup>1/1.25</sup><br>
step 5: q ≈ … · p<sup>…</sup></p>
<p><b>a</b> You can see on the sheet that in step 1 the left-hand side and the right-hand side have been swapped. Explain what happened in step 2.</p>
<p><b>b</b> In step 3 this rule was applied: from <i>x</i><sup><i>a</i></sup> = <i>c</i> it follows that <i>x</i> = <i>c</i><sup>1/<i>a</i></sup>.<br>Which rule for powers was applied in step 4?</p>
<p><b>c</b> Finish the rewriting. Round to two decimals where needed.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Both sides were divided by 10 (which is the same as multiplying by <span class="frac"><span>1</span><span>10</span></span>).</p>
<p><b>b</b> The rule (<i>a</i> · <i>b</i>)<sup><i>n</i></sup> = <i>a</i><sup><i>n</i></sup> · <i>b</i><sup><i>n</i></sup> (a power of a product).</p>
<p><b>c</b></p>
<span class="calc">1/1.25 = 0.8
(1/10)^0.8 = 0.1^0.8 ≈ 0.158… ≈ 0.16
q ≈ 0.16 · p^0.8</span>
</div></details></div>

<div class="summary"><div class="box-title">Theory <span class="nl">theorie</span></div>
<p>When rewriting power formulas where you want to express one variable in terms of the other, you use the same rule as when solving equations:</p>
<p><i>x</i><sup><i>a</i></sup> = <i>c</i> gives (<i>x</i><sup><i>a</i></sup>)<sup>1/<i>a</i></sup> = <i>c</i><sup>1/<i>a</i></sup> and from this it follows that <i>x</i> = <i>c</i><sup>1/<i>a</i></sup>.</p></div>

<div class="example"><div class="box-title">Example <span class="nl">voorbeeld</span></div>
<p>Rewrite <i>P</i> = 0.7 · <i>Q</i><sup>2.5</sup> in the form <i>Q</i> = <i>a</i> · <i>P</i><sup><i>b</i></sup>. Round the values of <i>a</i> and <i>b</i> to two decimals where needed.</p>
<p><b>Solution</b></p>
<span class="calc">0.7Q^2.5 = P   gives   Q^2.5 = (1/0.7)P   (or Q^2.5 = 1.428…P)
Q = ((1/0.7)P)^(1/2.5)   or   Q = ((1/0.7)P)^0.4
Q = (1/0.7)^0.4 · P^0.4   and so   Q ≈ 1.15 · P^0.4</span>
</div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> to "turn a formula around" (get <i>q</i> on its own): first divide by the number in front, then raise both sides to the power 1/exponent, then split the bracket with (<i>a</i>·<i>b</i>)<sup><i>n</i></sup> = <i>a</i><sup><i>n</i></sup>·<i>b</i><sup><i>n</i></sup> and work out the number on the calculator.</p>
<p><b>Common mistake:</b> raising only <i>P</i> to the power and forgetting the number: (<span class="frac"><span>1</span><span>0.7</span></span><i>P</i>)<sup>0.4</sup> is <b>not</b> <span class="frac"><span>1</span><span>0.7</span></span><i>P</i><sup>0.4</sup>.</p></div>
`
});

window.PAGES.push({
  id: "p072", order: 72, book: 72, group: GROUP,
  title: "2.5 Exercises 43-45",
  img: "images/p072.jpg",
  html: `
<p class="margin-note">Supportive route → do exercise O43</p>

<div class="exercise"><div class="qhead">43 <span class="nl">H icon</span></div>
<p>Rewrite the formulas in the form <i>Q</i> = <i>a</i> · <i>P</i><sup><i>b</i></sup>. Round the values of <i>a</i> and <i>b</i> to two decimals where needed.</p>
<p><b>a</b> <i>P</i> = <i>Q</i><sup>¼</sup> &nbsp;&nbsp; <b>b</b> <i>P</i> = 25 · <i>Q</i><sup>3.5</sup> &nbsp;&nbsp; <b>c</b> <i>P</i> = 0.01 · <i>Q</i><sup>0.375</sup><br>
<b>d</b> <i>P</i> = 0.75 · <i>Q</i><sup>1⅔</sup> &nbsp;&nbsp; <b>e</b> <i>P</i> = 1.46 · <i>Q</i><sup>−0.76</sup> &nbsp;&nbsp; <b>f</b> <i>P</i> = 1000 · <i>Q</i><sup>−3</sup></p>
<div class="note"><div class="box-title">Translator's note</div><p>The exponent in d is very small in the photo; it looks like 1⅔. If the book says something else, use the same method.</p></div>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  Q = P^(1/(1/4)) = P⁴                        (a = 1, b = 4)

b  Q^3.5 = P/25 = (1/25)P
   Q = (1/25)^(1/3.5) · P^(1/3.5) ≈ 0.40 · P^0.29

c  Q^0.375 = P/0.01 = 100P
   Q = 100^(1/0.375) · P^(1/0.375) ≈ 215 443.47 · P^2.67

d  Q^(5/3) = P/0.75
   Q = (1/0.75)^0.6 · P^0.6 ≈ 1.19 · P^0.6        (1/(5/3) = 3/5 = 0.6)

e  Q^(−0.76) = P/1.46
   Q = (1/1.46)^(−1/0.76) · P^(−1/0.76) = 1.46^1.3157… · P^(−1.3157…)
   Q ≈ 1.65 · P^(−1.32)

f  Q^(−3) = P/1000
   Q = (1/1000)^(−1/3) · P^(−1/3) = 10 · P^(−1/3) ≈ 10 · P^(−0.33)</span>
<p>Tip: always use the unrounded exponent (e.g. 1/0.76) when calculating <i>a</i>; only round at the end.</p>
</div></details></div>

<div class="exercise"><div class="qhead">44 <span class="nl">video icon</span></div>
<p>In adult mammals there appears to be a relationship between the average body weight <i>L</i> of a mammal species and the average brain weight <i>H</i> of that species, both in kg. This relationship can be approximated by the formula <i>H</i> = 0.012 · <i>L</i><sup>0.67</sup>.</p>
<p class="fig">Photo: an adult giraffe and a young giraffe.</p>
<p><b>a</b> Giraffes have an average brain weight of 750 grams. Calculate the average body weight of a giraffe.</p>
<p><b>b</b> Reason what happens to <i>H</i> when the body weight doubles.</p>
<p><b>c</b> Rewrite the given formula in the form <i>L</i> = <i>p</i> · <i>H</i><sup><i>q</i></sup>. Round the values of <i>p</i> and <i>q</i> to two decimals.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> 750 grams = 0.75 kg (the formula works in kg!).</p>
<span class="calc">0.012 · L^0.67 = 0.75
L^0.67 = 0.75 / 0.012 = 62.5
L = 62.5^(1/0.67) ≈ 479 kg</span>
<p>(GR, graphing calculator: Y1 = 0.012X^0.67, Y2 = 0.75, window e.g. X 0 to 1000, Y 0 to 1, then calc → intersect gives X ≈ 479.)</p>
<p><b>b</b> If <i>L</i> becomes 2<i>L</i>: <i>H</i> = 0.012 · (2<i>L</i>)<sup>0.67</sup> = 2<sup>0.67</sup> · 0.012 · <i>L</i><sup>0.67</sup>. 2<sup>0.67</sup> ≈ 1.59, so <i>H</i> is multiplied by about 1.59 (it does <b>not</b> double).</p>
<p><b>c</b></p>
<span class="calc">L^0.67 = H / 0.012
L = (1/0.012)^(1/0.67) · H^(1/0.67)
1/0.67 = 1.4925…  and  (1/0.012)^1.4925… ≈ 736.03
L ≈ 736.03 · H^1.49</span>
</div></details></div>

<div class="exercise"><div class="qhead">45 <span class="nl">video icon</span></div>
<p>The <b class="term">carrying capacity</b> <span class="nl">draagvermogen</span> of an aircraft is the maximum weight of the aircraft, including people and cargo, with which it is allowed to fly. This carrying capacity depends, among other things, on the area of the wings.<br>
The formula is <i>Q</i> = 0.1 · <i>G</i><sup>0.67</sup>, where <i>Q</i> is the wing area in m<sup>2</sup> and <i>G</i> the carrying capacity in kg.</p>
<p><b>a</b> Calculate the wing area of a Boeing 747 whose carrying capacity is 360 000 kg.</p>
<p><b>b</b> The formula <i>Q</i> = 0.1 · <i>G</i><sup>0.67</sup> can also be written as <i>G</i> = <i>a</i> · <i>Q</i><sup><i>b</i></sup>. Calculate the values of <i>a</i> and <i>b</i> to two decimals.</p>
<p><b>c</b> An aircraft weighs 150 000 kg and has a wing area of 350 m<sup>2</sup>. Calculate how many kg of people and cargo this aircraft may carry at most.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p>
<span class="calc">Q = 0.1 · 360 000^0.67 ≈ 528 m²</span>
<p><b>b</b></p>
<span class="calc">G^0.67 = Q / 0.1 = 10Q
G = 10^(1/0.67) · Q^(1/0.67) ≈ 31.08 · Q^1.49</span>
<p><b>c</b></p>
<span class="calc">Carrying capacity: G = (350 / 0.1)^(1/0.67) = 3500^1.4925… ≈ 194 829 kg
People + cargo = 194 829 − 150 000 ≈ 44 829 kg  (about 44 800 kg)</span>
<p>Note: if she uses the rounded formula from b (31.08 · 350<sup>1.49</sup>) she gets about 191 800 kg and so about 41 800 kg. Because the exponent is rounded, that is less accurate; it's better to use the original formula.</p>
</div></details></div>

<p class="margin-note">Challenging route → do exercises U9 and U10</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>The right edge of the photo shows the start of page 73, which is translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p073", order: 73, book: 73, group: GROUP,
  title: "2.5 Supportive O41, O43 and challenging U9, U10",
  img: "images/p073.jpg",
  html: `
<h3>Supportive exercises <span class="nl">ondersteunende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 41</div>
<p>In this exercise you will rewrite the formula <i>f</i>(<i>x</i>) = <span class="frac"><span>8<i>x</i><sup>2</sup> · ∛<i>x</i></span><span>(2<i>x</i><sup>3</sup>)<sup>2</sup></span></span> into the form <i>f</i>(<i>x</i>) = <i>b</i> · <i>x</i><sup><i>a</i></sup>.</p>
<p><b>a</b> Write ∛<i>x</i> as a power of <i>x</i>.</p>
<p><b>b</b> In the numerator, combine the powers of <i>x</i> by adding the exponents.</p>
<p><b>c</b> Fill in: the denominator (2<i>x</i><sup>3</sup>)<sup>2</sup> equals 2<sup>2</sup> · (<i>x</i><sup>3</sup>)<sup>2</sup> and so equals …<i>x</i><sup>…</sup></p>
<p><b>d</b> Check that you have now written the formula as <i>f</i>(<i>x</i>) = <span class="frac"><span>8<i>x</i><sup>2⅓</sup></span><span>4<i>x</i><sup>6</sup></span></span> and use the rule <span class="frac"><span><i>g</i><sup><i>a</i></sup></span><span><i>g</i><sup><i>b</i></sup></span></span> = <i>g</i><sup><i>a</i>−<i>b</i></sup> to rewrite the formula of <i>f</i> into the form <i>f</i>(<i>x</i>) = <i>b</i> · <i>x</i><sup><i>a</i></sup>.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  ∛x = x^(1/3)
b  8x² · x^(1/3) = 8x^(2⅓)
c  2² · (x³)² = 4 · x⁶ = 4x⁶
d  f(x) = 8x^(2⅓) / (4x⁶) = (8/4) · x^(2⅓ − 6) = 2x^(−3⅔)</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 43</div>
<p>On the sheet a start has been made with rewriting the formula <i>P</i> = 0.5 · <i>Q</i><sup>0.4</sup> into the form <i>Q</i> = <i>a</i> · <i>P</i><sup><i>b</i></sup>.</p>
<p class="fig">Handwritten sheet with numbered steps:<br>
P = 0.5 · Q<sup>0.4</sup><br>
step 1: 0.5 · Q<sup>0.4</sup> = P<br>
step 2: Q<sup>0.4</sup> = 2 · P<br>
step 3: Q = (2 · P)<sup>…</sup><br>
step 4: Q = 2<sup>…</sup> · P<sup>…</sup><br>
step 5: Q ≈ … · P<sup>…</sup></p>
<p><b>a</b> In step 1 the left-hand side and the right-hand side have been swapped. Explain what happened in step 2.</p>
<p><b>b</b> In step 3, use the rule "from <i>x</i><sup><i>a</i></sup> = <i>c</i> it follows that <i>x</i> = <i>c</i><sup>1/<i>a</i></sup>" to fill in the right number on the dots.</p>
<p><b>c</b> In step 4 the rule (<i>p</i> · <i>q</i>)<sup><i>c</i></sup> = <i>p</i><sup><i>c</i></sup> · <i>q</i><sup><i>c</i></sup> is used. Finish the rewriting into the form <i>Q</i> = <i>a</i> · <i>P</i><sup><i>b</i></sup>. Give <i>a</i> to two decimals.</p>
<p>Rewrite the formulas in the form <i>Q</i> = <i>a</i> · <i>P</i><sup><i>b</i></sup>. Round the values of <i>a</i> and <i>b</i> to two decimals where needed.</p>
<p><b>d</b> <i>P</i> = <i>Q</i><sup>⅓</sup> &nbsp;&nbsp; <b>e</b> <i>P</i> = 10 · <i>Q</i><sup>2½</sup> &nbsp;&nbsp; <b>f</b> <i>P</i> = 0.25 · <i>Q</i><sup>0.125</sup><br>
<b>g</b> <i>P</i> = ⅔ · <i>Q</i><sup>1⅗</sup> &nbsp;&nbsp; <b>h</b> <i>P</i> = 0.72 · <i>Q</i><sup>−1.4</sup> &nbsp;&nbsp; <b>i</b> <i>P</i> = 100 · <i>Q</i><sup>−5</sup></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Both sides were divided by 0.5 (dividing by 0.5 is the same as multiplying by 2).</p>
<p><b>b</b> 1/0.4 = 2.5, so <i>Q</i> = (2 · <i>P</i>)<sup>2.5</sup>.</p>
<p><b>c</b></p>
<span class="calc">Q = 2^2.5 · P^2.5 ≈ 5.66 · P^2.5</span>
<span class="calc">d  Q = P³

e  Q^2.5 = P/10
   Q = (1/10)^0.4 · P^0.4 ≈ 0.40 · P^0.4

f  Q^0.125 = P/0.25 = 4P
   Q = (4P)^8 = 4⁸ · P⁸ = 65 536 · P⁸

g  Q^1.6 = P/(2/3) = 1.5P
   Q = 1.5^(1/1.6) · P^(1/1.6) = 1.5^0.625 · P^0.625 ≈ 1.29 · P^0.63

h  Q^(−1.4) = P/0.72
   Q = (1/0.72)^(−1/1.4) · P^(−1/1.4) = 0.72^0.714… · P^(−0.714…)
   Q ≈ 0.79 · P^(−0.71)

i  Q^(−5) = P/100
   Q = (1/100)^(−0.2) · P^(−0.2) = 100^0.2 · P^(−0.2) ≈ 2.51 · P^(−0.2)</span>
</div></details></div>

<h3>Challenging exercises <span class="nl">uitdagende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 9</div>
<p>Solve the <b class="term">systems of equations</b> <span class="nl">stelsels vergelijkingen</span>.</p>
<p><b>a</b> { <i>x</i><sup>1½</sup> + <i>y</i><sup>2</sup> = 12 and <i>x</i><sup>3</sup> = <i>y</i><sup>4</sup> } &nbsp;&nbsp;&nbsp;
<b>b</b> { 2<i>x</i><sup>4/7</sup> − <i>y</i><sup>¼</sup> = 0 and √<i>y</i> = <i>x</i><sup>1 3/7</sup> }</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> <i>x</i><sup>1½</sup> only exists for <i>x</i> ≥ 0.</p>
<span class="calc">x³ = y⁴  ⇒  √(x³) = √(y⁴)  ⇒  x^(1½) = y²   (both sides ≥ 0)
Substitute in the first equation: y² + y² = 12  ⇒  y² = 6  ⇒  y = √6 or y = −√6
x^(1½) = 6  ⇒  x = 6^(2/3) = ∛36  (≈ 3.30)
Check: x³ = 6² = 36 and y⁴ = 6² = 36 ✓</span>
<p>Solutions: <i>x</i> = ∛36, <i>y</i> = √6 &nbsp;or&nbsp; <i>x</i> = ∛36, <i>y</i> = −√6.</p>
<p><b>b</b> Here <i>x</i> ≥ 0 and <i>y</i> ≥ 0.</p>
<span class="calc">√y = x^(10/7)  ⇒  y = x^(20/7)  ⇒  y^(1/4) = x^(5/7)
First equation: 2x^(4/7) − x^(5/7) = 0
x^(4/7) · (2 − x^(1/7)) = 0
x^(4/7) = 0  ⇒  x = 0  ⇒  y = 0
x^(1/7) = 2  ⇒  x = 2⁷ = 128  ⇒  y = 128^(20/7) = 2^20 = 1 048 576
Check x = 128: 2 · 128^(4/7) = 2 · 2⁴ = 32 and y^(1/4) = 2^5 = 32 ✓;  √y = 2^10 = 128^(10/7) ✓</span>
<p>Solutions: (<i>x</i>, <i>y</i>) = (0, 0) and (128, 1 048 576).</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 10</div>
<p>The formula <i>P</i> = <i>m</i> · <i>Q</i><sup>1⅓</sup> can be rewritten into the form <i>Q</i> = <span class="frac"><span>1</span><span>8</span></span> · <i>P</i><sup><i>b</i></sup>. Calculate the value of <i>m</i> and of <i>b</i>.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">Q^(4/3) = P/m
Q = (1/m)^(3/4) · P^(3/4)    so b = 3/4
(1/m)^(3/4) = 1/8  ⇒  m^(3/4) = 8  ⇒  m = 8^(4/3) = (∛8)⁴ = 2⁴ = 16</span>
<p><i>m</i> = 16 and <i>b</i> = ¾.</p>
</div></details></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>On the left edge of the photo you can see the giraffe photo from page 72.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea of section 2.5:</b> two skills. (1) Simplifying: write every root as a power and use the power rules until you have one number times one power of <i>x</i>: <i>b</i> · <i>x</i><sup><i>a</i></sup>. (2) Turning a formula around: from <i>P</i> = <i>c</i> · <i>Q</i><sup><i>n</i></sup>, divide by <i>c</i>, raise both sides to the power 1/<i>n</i>, and split: <i>Q</i> = (1/<i>c</i>)<sup>1/<i>n</i></sup> · <i>P</i><sup>1/<i>n</i></sup>.</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Forgetting to raise the number to the power too: (2<i>x</i><sup>3</sup>)<sup>2</sup> = 4<i>x</i><sup>6</sup>, not 2<i>x</i><sup>6</sup>.</li>
<li>Using rounded exponents in the next step, which gives inaccurate answers (see 45c).</li>
<li>Units: 750 grams must become 0.75 kg (44a); 1.90 m must become 190 cm (introduction).</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"Write <i>x</i>√<i>x</i> as one power of <i>x</i>." (<i>x</i><sup>1½</sup>)</li>
<li>"If <i>Q</i><sup>0.5</sup> = 3, what is <i>Q</i>?" (<i>Q</i> = 3<sup>1/0.5</sup> = 3<sup>2</sup> = 9)</li>
<li>"Turn <i>P</i> = 4 · <i>Q</i><sup>2</sup> around into <i>Q</i> = …" (<i>Q</i><sup>2</sup> = <i>P</i>/4, so <i>Q</i> = (¼)<sup>½</sup> · <i>P</i><sup>½</sup> = 0.5 · <i>P</i><sup>0.5</sup>)</li>
<li>"In <i>H</i> = 0.012 · <i>L</i><sup>0.67</sup>, does the brain weight double if the body weight doubles?" (No, it is multiplied by 2<sup>0.67</sup> ≈ 1.59.)</li>
</ul></div>
`
});
