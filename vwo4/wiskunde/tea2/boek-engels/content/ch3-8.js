// Chapter 3 – Summary of learning goals | Extra practice (E11–E16) and Test yourself (T1–T7) – textbook pages 130–133
var GROUP = "Chapter 3 – Functions and graphs";

window.PAGES.push({
  id: "p130", order: 130, book: 130, group: GROUP,
  title: "3 Extra practice: transformations E11–E12",
  img: "images/p130.jpg",
  html: `
<h2>Summary of learning goals | Extra practice <span class="nl">Samenvatting leerdoelen | Extra oefening</span></h2>

<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You can write down the formula of a function if you shift the graph or multiply it relative to the x-axis.</b></p>
<p>If a <b class="term">shift</b> <span class="nl">verschuiving</span> (<b class="term">translation</b> <span class="nl">translatie</span>) over a distance <i>d</i> upwards is applied to the graph of a function <i>f</i>, the formula of the <b class="term">image graph</b> <span class="nl">beeldgrafiek</span> is <i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i>) + <i>d</i>.</p>
<p>If a shift (translation) over a distance <i>c</i> to the right is applied to the graph of a function <i>f</i>, the formula of the image graph is <i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i> − <i>c</i>).</p>
<p>If the graph of a function <i>f</i> is <b class="term">multiplied relative to the x-axis</b> <span class="nl">vermenigvuldigd ten opzichte van de x-as</span> by a factor <i>a</i>, the formula of the image graph is <i>g</i>(<i>x</i>) = <i>a</i> · <i>f</i>(<i>x</i>).</p>
<p>With a combination of two transformations, pay close attention to the order in which the two transformations are applied.</p></div>

<div class="example"><div class="box-title">Example <span class="nl">Voorbeeld</span></div>
<p>The graph of the function <i>f</i>(<i>x</i>) = 2 + 3<i>x</i><sup>4</sup> is multiplied by 2 relative to the x-axis and then shifted 5 upwards.<br>Write down the formula of the image graph.</p>
<p><b>Solution</b> <span class="nl">Oplossing</span></p>
<p>The formula of the image graph after multiplying by 2 relative to the x-axis is<br><i>g</i>(<i>x</i>) = 2 · <i>f</i>(<i>x</i>) = 2(2 + 3<i>x</i><sup>4</sup>), so <i>g</i>(<i>x</i>) = 4 + 6<i>x</i><sup>4</sup>.<br>Shifting the graph of <i>g</i> over a distance 5 upwards gives the graph of<br><i>h</i>(<i>x</i>) = <i>g</i>(<i>x</i>) + 5 = 9 + 6<i>x</i><sup>4</sup>.</p></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 11</div>
<p>The same transformations as in the example are applied to the graph of the function <i>f</i>, but now in the reverse order.<br>Give the formula of the image graph.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Reverse order: first 5 up, then multiply by 2 relative to the x-axis.</p>
<span class="calc">5 up:        g(x) = f(x) + 5 = 2 + 3x⁴ + 5 = 7 + 3x⁴
multiply ×2: h(x) = 2 · g(x) = 2(7 + 3x⁴) = 14 + 6x⁴</span>
<p><b>h(x) = 14 + 6x<sup>4</sup></b> (compare: in the example it was 9 + 6x<sup>4</sup> — the order matters!)</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 12</div>
<p>Given is the function <i>f</i>(<i>x</i>) = 2<i>x</i> − 7√<i>x</i>.</p>
<p><b>a</b> The graph of <i>f</i> is shifted 5 to the left. Give the formula of the image graph.</p>
<p><b>b</b> The graph of <i>f</i> is multiplied by −2 relative to the x-axis and then shifted 6 downwards. Give the formula of the image graph.</p>
<p><b>c</b> The graph of <i>f</i> is shifted 7 to the right and then multiplied by 4 relative to the x-axis. Give the formula of the image graph.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> 5 to the left: replace x by (x + 5).</p>
<span class="calc">g(x) = f(x + 5) = 2(x + 5) − 7√(x + 5) = 2x + 10 − 7√(x + 5)</span>
<p><b>b</b></p>
<span class="calc">×(−2): g(x) = −2(2x − 7√x) = −4x + 14√x
6 down: h(x) = −4x + 14√x − 6</span>
<p><b>c</b></p>
<span class="calc">7 right: g(x) = f(x − 7) = 2(x − 7) − 7√(x − 7) = 2x − 14 − 7√(x − 7)
×4:      h(x) = 4(2x − 14 − 7√(x − 7)) = 8x − 56 − 28√(x − 7)</span>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> three rules. "+d" at the end moves the graph up; replacing x by (x − c) moves it to the right; multiplying the whole formula by a stretches it vertically. When two steps are combined, do them one at a time in the order given.</p>
<p><b>Watch out for:</b> sign errors with left/right (5 to the <em>left</em> means x + 5, not x − 5), and forgetting to multiply <em>every</em> term (including the constant) by a.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Which formula do you get if you shift y = x² 3 to the right?" (y = (x − 3)².)</li>
<li>"Is 'first ×2 then 5 up' the same as 'first 5 up then ×2'?" (No: 4 + 6x⁴ + 5 = 9 + 6x⁴ versus 14 + 6x⁴.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p131", order: 131, book: 131, group: GROUP,
  title: "3 Extra practice: equations E13–E16",
  img: "images/p131.jpg",
  html: `
<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You can tell from the way a question is worded whether you may solve an equation with the calculator.</b></p>
<p>If the question says: <b class="term">Calculate exactly</b> <span class="nl">Bereken exact</span> … or: <b class="term">Solve algebraically</b> <span class="nl">Los algebraïsch op</span> …, then you must solve the problem using algebra. With "calculate exactly" you must also give an <b class="term">exact answer</b> <span class="nl">exact antwoord</span>.</p>
<p>In all other cases you may choose to solve an equation with the calculator.</p></div>

<div class="example"><div class="box-title">Example 1 <span class="nl">Voorbeeld 1</span></div>
<p>Solve algebraically 2<i>x</i><sup>3</sup> + 9 = 20 and give an approximation in three decimals.</p>
<p><b>Solution</b></p>
<span class="calc">2x³ = 11
x³ = 5½
x = ∛(5½) ≈ 1,765</span></div>

<div class="example"><div class="box-title">Example 2 <span class="nl">Voorbeeld 2</span></div>
<p>Solve 3<i>x</i><sup>2</sup> = 2<sup><i>x</i></sup>.</p>
<p><b>Solution</b></p>
<p>Enter: y<sub>1</sub> = 3x<sup>2</sup> and y<sub>2</sub> = 2<sup>x</sup><br>Window: −10 ≤ x ≤ 10 and −10 ≤ y ≤ 10<br>The option intersect (<span class="nl">snijpunten</span>) gives x = −0,487… and x = 0,748…<br>The solutions are x ≈ −0,49 and x ≈ 0,75.</p></div>

<div class="example"><div class="box-title">Example 3 <span class="nl">Voorbeeld 3</span></div>
<p>Solve exactly <i>x</i> − 1 = √(2<i>x</i> + 1½).</p>
<p><b>Solution</b></p>
<span class="calc">(x − 1)² = 2x + 1½
x² − 2x + 1 = 2x + 1½
x² − 4x − ½ = 0
D = (−4)² − 4 · 1 · −½ = 18
x = (4 + √18)/2 = 2 + ½√18  or
x = (4 − √18)/2 = 2 − ½√18</span></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The photographed example stops here. After squaring you must always check the solutions in the original equation. x = 2 + ½√18 ≈ 4,12 works, but x = 2 − ½√18 ≈ −0,12 does <em>not</em> (the left side x − 1 would be negative, while a square root is never negative). So the only solution is x = 2 + ½√18. She should do this check in E15a and T3E.</p></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 13</div>
<p>Solve.</p>
<p><b>a</b> (2<i>x</i> − 3)<sup>4</sup> = √(<i>x</i> + 20) &nbsp;&nbsp;&nbsp; <b>b</b> 0,3<i>x</i><sup>3</sup> − 8<i>x</i><sup>2</sup> + <i>x</i> = 10</p>
<details class="answer"><summary>Show answer</summary><div>
<p>No "exact" or "algebraically", so use the GR (graphing calculator).</p>
<p><b>a</b></p>
<span class="calc">Y1 = (2X − 3)^4,  Y2 = √(X + 20)
Window e.g. −1 ≤ x ≤ 4, −5 ≤ y ≤ 20
2nd TRACE (CALC) → 5:intersect, twice:
x ≈ 0,769  and  x ≈ 2,237</span>
<p>x ≈ 0,77 ∨ x ≈ 2,24</p>
<p><b>b</b></p>
<span class="calc">Y1 = 0.3X^3 − 8X^2 + X,  Y2 = 10
The graph has one intersection with y = 10, far to the right.
Window e.g. −5 ≤ x ≤ 30, −1000 ≤ y ≤ 200
intersect: x ≈ 26,588</span>
<p>x ≈ 26,59 (only one solution; check with a wide window that there are no others).</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 14</div>
<p>Solve algebraically and give an approximation in two decimals.</p>
<p><b>a</b> <i>x</i><sup>4</sup> = 6<i>x</i><sup>2</sup> &nbsp;&nbsp;&nbsp; <b>b</b> <span class="frac"><span>x</span><span>x + 4</span></span> = <span class="frac"><span>7</span><span>x − 3</span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p>
<span class="calc">x⁴ − 6x² = 0
x²(x² − 6) = 0
x² = 0  ∨  x² = 6
x = 0  ∨  x = √6 ≈ 2,45  ∨  x = −√6 ≈ −2,45</span>
<p>(Don't divide both sides by x² — you would lose x = 0.)</p>
<p><b>b</b> Cross-multiply:</p>
<span class="calc">x(x − 3) = 7(x + 4)
x² − 3x = 7x + 28
x² − 10x − 28 = 0
D = (−10)² − 4 · 1 · −28 = 100 + 112 = 212
x = (10 ± √212)/2 = 5 ± √53
x ≈ 12,28  ∨  x ≈ −2,28</span>
<p>Neither makes a denominator 0 (x ≠ −4, x ≠ 3), so both count.</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 15</div>
<p>Solve exactly.</p>
<p><b>a</b> 5 − 3<i>x</i> = √(12<i>x</i> + 1) &nbsp;&nbsp;&nbsp; <b>d</b> (<i>x</i> + 1)(<i>x</i> − 5) = 2<i>x</i> − 14</p>
<p><b>b</b> −<span class="frac"><span>2</span><span>x</span></span> + <i>x</i> = 1 &nbsp;&nbsp;&nbsp; <b>e</b> 2<i>x</i><sup>3</sup> − 5<i>x</i><sup>2</sup> + 3<i>x</i> = 0</p>
<p><b>c</b> <span class="frac"><span>x + 4</span><span>x</span></span> = <span class="frac"><span>x − 3</span><span>5</span></span> &nbsp;&nbsp;&nbsp; <b>f</b> 4 + <span class="frac"><span>10</span><span>3x − 1</span></span> = −<i>x</i> + 9</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Square both sides, then check.</p>
<span class="calc">(5 − 3x)² = 12x + 1
25 − 30x + 9x² = 12x + 1
9x² − 42x + 24 = 0      (÷3)
3x² − 14x + 8 = 0
D = 196 − 96 = 100
x = (14 ± 10)/6  ⇒  x = 4  ∨  x = ⅔
Check x = 4:  5 − 12 = −7,  √49 = 7   ✗
Check x = ⅔:  5 − 2 = 3,   √9 = 3    ✓</span>
<p>x = ⅔</p>
<p><b>b</b> Multiply by x (x ≠ 0):</p>
<span class="calc">−2 + x² = x
x² − x − 2 = 0
(x − 2)(x + 1) = 0
x = 2  ∨  x = −1</span>
<p><b>c</b> Cross-multiply:</p>
<span class="calc">5(x + 4) = x(x − 3)
5x + 20 = x² − 3x
x² − 8x − 20 = 0
(x − 10)(x + 2) = 0
x = 10  ∨  x = −2</span>
<p><b>d</b></p>
<span class="calc">x² − 5x + x − 5 = 2x − 14
x² − 4x − 5 = 2x − 14
x² − 6x + 9 = 0
(x − 3)² = 0
x = 3</span>
<p><b>e</b></p>
<span class="calc">x(2x² − 5x + 3) = 0
x(2x − 3)(x − 1) = 0
x = 0  ∨  x = 1½  ∨  x = 1</span>
<p><b>f</b></p>
<span class="calc">10/(3x − 1) = 5 − x
10 = (5 − x)(3x − 1)
10 = 15x − 5 − 3x² + x
3x² − 16x + 15 = 0
D = 256 − 180 = 76
x = (16 ± √76)/6 = (16 ± 2√19)/6 = (8 ± √19)/3</span>
<p>x = <span class="frac"><span>8 + √19</span><span>3</span></span> ∨ x = <span class="frac"><span>8 − √19</span><span>3</span></span> (≈ 4,12 and ≈ 1,21; neither gives 3x − 1 = 0).</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 16</div>
<p>Calculate exactly the <b class="term">zeros</b> <span class="nl">nulpunten</span>.</p>
<p><b>a</b> <i>f</i>(<i>x</i>) = 2<i>x</i><sup>3</sup> − 12<i>x</i><sup>2</sup> − 14<i>x</i> &nbsp;&nbsp;&nbsp; <b>b</b> <i>g</i>(<i>x</i>) = 3 − √(<i>x</i><sup>2</sup> − 3<i>x</i> + 5)</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p>
<span class="calc">2x³ − 12x² − 14x = 0
2x(x² − 6x − 7) = 0
2x(x − 7)(x + 1) = 0
x = 0  ∨  x = 7  ∨  x = −1</span>
<p>Zeros: (−1, 0), (0, 0) and (7, 0).</p>
<p><b>b</b></p>
<span class="calc">3 − √(x² − 3x + 5) = 0
√(x² − 3x + 5) = 3
x² − 3x + 5 = 9
x² − 3x − 4 = 0
(x − 4)(x + 1) = 0
x = 4  ∨  x = −1
Check: both give √9 = 3 ✓</span>
<p>Zeros: (−1, 0) and (4, 0).</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> the wording tells her which method to use. "Exact" or "algebraically" ⇒ algebra (factorising, abc-formula, squaring); answers like √6 or (8 + √19)/3 stay as they are. Otherwise ⇒ the GR is allowed and an approximation is fine.</p>
<p><b>Watch out for:</b> after squaring an equation with a square root, she <em>must</em> check her answers (E15a: x = 4 is a fake solution). Also: never divide by x — factor it out instead (E14a, E15e).</p>
<p><b>Ask her:</b></p>
<ul>
<li>"May you use your GR in E13?" (Yes — the question just says "solve".)</li>
<li>"Why did x = 4 drop out in E15a?" (5 − 3·4 = −7 is negative, and a square root can't be negative.)</li>
<li>"How do you get rid of the fractions in E15c?" (Cross-multiply: 5(x + 4) = x(x − 3).)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p132", order: 132, book: 132, group: GROUP,
  title: "3 Test yourself T1–T5",
  img: "images/p132.jpg",
  html: `
<h2>Test yourself <span class="nl">Test jezelf</span></h2>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 1</div>
<p>Give the <b class="term">domain</b> <span class="nl">domein</span> and the <b class="term">range</b> <span class="nl">bereik</span>. Write your answer in <b class="term">interval notation</b> <span class="nl">intervalnotatie</span>.</p>
<p><b>a</b> <i>f</i>(<i>x</i>) = <span class="frac"><span>1</span><span>x − 4</span></span> &nbsp;&nbsp;&nbsp; <b>c</b> <i>h</i>(<i>x</i>) = <span class="frac"><span>35</span><span>2x − 8</span></span> − 19</p>
<p><b>b</b> <i>g</i>(<i>x</i>) = 2 + <span class="frac"><span>5</span><span>x</span></span> &nbsp;&nbsp;&nbsp; <b>d</b> <i>k</i>(<i>x</i>) = 2 + <span class="frac"><span>5</span><span>√(5x + 20)</span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Denominator ≠ 0 ⇒ x ≠ 4. The fraction 1/(x − 4) can be anything except 0.</p>
<span class="calc">D_f = ⟨←, 4⟩ ∪ ⟨4, →⟩
B_f = ⟨←, 0⟩ ∪ ⟨0, →⟩</span>
<p><b>b</b> Vertical asymptote x = 0, horizontal asymptote y = 2.</p>
<span class="calc">D_g = ⟨←, 0⟩ ∪ ⟨0, →⟩
B_g = ⟨←, 2⟩ ∪ ⟨2, →⟩</span>
<p><b>c</b> 2x − 8 ≠ 0 ⇒ x ≠ 4; the fraction is never 0, so h(x) ≠ −19.</p>
<span class="calc">D_h = ⟨←, 4⟩ ∪ ⟨4, →⟩
B_h = ⟨←, −19⟩ ∪ ⟨−19, →⟩</span>
<p><b>d</b> Under the root ≥ 0 and the denominator ≠ 0, so 5x + 20 &gt; 0 ⇒ x &gt; −4. The root is then positive and can be any positive number, so 5/√(5x + 20) takes every value &gt; 0.</p>
<span class="calc">D_k = ⟨−4, →⟩
B_k = ⟨2, →⟩</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 2</div>
<p>The graphs of the functions <i>g</i>(<i>x</i>) = −2 + <span class="frac"><span>5</span><span>6 − 2x</span></span> and <i>h</i>(<i>x</i>) = <span class="frac"><span>1</span><span>√(x² + 3)</span></span> have one or more <b class="term">asymptotes</b> <span class="nl">asymptoten</span>.<br>Give an equation of each asymptote.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">g: 6 − 2x = 0 ⇒ x = 3     vertical asymptote   x = 3
   for large x the fraction → 0  horizontal asymptote y = −2
h: x² + 3 is never 0 ⇒ no vertical asymptote
   for x → → or x → ← the fraction → 0  horizontal asymptote y = 0</span>
<p>g: x = 3 and y = −2; h: y = 0.</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 3</div>
<p><b>a</b> Which of the equations below can be solved exactly?<br><b>b</b> Solve these equations exactly.<br><b>c</b> Solve the other equations with your calculator.</p>
<table>
<tr><td>A &nbsp; 3√(4x − 1) = 5</td><td>D &nbsp; 16x² + 9 = 24x</td></tr>
<tr><td>B &nbsp; 8(x + 2)² = x³ + 1</td><td>E &nbsp; 8 + √(4 − x) = 10</td></tr>
<tr><td>C &nbsp; 6 · 0,8<sup>x</sup> − 3 = 0</td><td>F &nbsp; <span class="frac"><span>x − 4</span><span>x − 3</span></span> = x</td></tr>
</table>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> A, D, E and F. (B becomes a cubic equation x³ − 8x² − 32x − 31 = 0 that can't be factorised; C has the unknown in the exponent, which she can't yet solve exactly.)</p>
<p><b>b</b></p>
<span class="calc">A: √(4x − 1) = 5/3 ⇒ 4x − 1 = 25/9 ⇒ 4x = 34/9 ⇒ x = 17/18
   (check: 3 · 5/3 = 5 ✓)
D: 16x² − 24x + 9 = 0 ⇒ (4x − 3)² = 0 ⇒ x = ¾
E: √(4 − x) = 2 ⇒ 4 − x = 4 ⇒ x = 0   (check: 8 + 2 = 10 ✓)
F: x − 4 = x(x − 3) ⇒ x − 4 = x² − 3x ⇒ x² − 4x + 4 = 0
   ⇒ (x − 2)² = 0 ⇒ x = 2</span>
<p><b>c</b> GR (graphing calculator), option intersect:</p>
<span class="calc">B: Y1 = 8(X + 2)^2, Y2 = X^3 + 1
   window e.g. −5 ≤ x ≤ 15, −100 ≤ y ≤ 2000
   intersect: x ≈ 11,13 (the only solution)
C: Y1 = 6 · 0.8^X − 3, option zero (or Y2 = 0 and intersect)
   x ≈ 3,11</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 4</div>
<p>Given is the function <i>f</i>(<i>x</i>) = 2 − 4<i>x</i><sup>3</sup>.</p>
<p><b>a</b> Multiply the graph of <i>f</i> relative to the x-axis by ½ and shift the resulting graph 3 down. Give the formula that belongs to the image graph.</p>
<p><b>b</b> Which two transformations, and in which order, must you apply to the graph of <i>f</i> to get the graph of <i>h</i>(<i>x</i>) = 2<i>x</i><sup>3</sup>?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p>
<span class="calc">×½:    ½(2 − 4x³) = 1 − 2x³
3 down: g(x) = 1 − 2x³ − 3 = −2 − 2x³</span>
<p><b>b</b> For example: first shift 2 down (gives −4x³), then multiply by −½ relative to the x-axis (gives 2x³).</p>
<span class="calc">2 − 4x³ − 2 = −4x³
−½ · −4x³ = 2x³ ✓</span>
<p>Also correct: first multiply by −½ (gives −1 + 2x³), then shift 1 up.</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 5</div>
<p>Given is the function <i>f</i>(<i>x</i>) = ½<i>x</i><sup>2</sup> + <i>x</i> − 10.<br>Of a rectangle <i>ABCD</i> the vertices <i>A</i> and <i>B</i> lie on the x-axis, the vertices <i>C</i> and <i>D</i> lie on the graph of <i>f</i>.<br>Calculate the height of the rectangle in the case <i>AB</i> = 14.</p>
<p class="fig">Figure: a parabola opening upwards with its lowest point slightly left of the y-axis, below the x-axis. A rectangle ABCD has A and B on the x-axis and D (left) and C (right) on the parabola, above the x-axis.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>C and D lie at the same height, so they are symmetric about the axis of symmetry of the parabola.</p>
<span class="calc">axis of symmetry: x = −b/(2a) = −1/(2 · ½) = −1
AB = 14 ⇒ A and B each 7 from x = −1
x_A = −8, x_B = 6
height = f(6) = ½ · 36 + 6 − 10 = 18 + 6 − 10 = 14
(check f(−8) = 32 − 8 − 10 = 14 ✓)</span>
<p>The height is 14.</p>
</div></details></div>
`
});

window.PAGES.push({
  id: "p133", order: 133, book: 133, group: GROUP,
  title: "3 Test yourself T6–T7",
  img: "images/p133.jpg",
  html: `
<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 6</div>
<p>The graphs belong to the formulas:</p>
<p><i>f</i>(<i>x</i>) = 3 · 1,5<sup><i>x</i></sup> &nbsp;&nbsp;&nbsp; <i>g</i>(<i>x</i>) = √(9 − 2<i>x</i>)<br>
<i>h</i>(<i>x</i>) = −1 + <span class="frac"><span>1</span><span>x − 2</span></span> &nbsp;&nbsp;&nbsp; <i>k</i>(<i>x</i>) = 3 − ½<i>x</i></p>
<p class="fig">Four small graphs: (1) a falling straight line through point A on the y-axis and point B on the positive x-axis; (2) a rising curve that gets steeper, crossing the y-axis at C, staying above the x-axis; (3) a curve in two branches with a dashed vertical and dashed horizontal asymptote (the horizontal one just below the x-axis); (4) a falling curve that ends at point D on the positive x-axis.</p>
<p><b>a</b> Which graph belongs to which formula?</p>
<p><b>b</b> Calculate exactly the coordinates of the points marked with the letters <i>A</i>, <i>B</i>, <i>C</i> or <i>D</i>.</p>
<p><b>c</b> Two graphs have a horizontal asymptote. Give an equation of those asymptotes.</p>
<p><b>d</b> Give the domain and the range of each of the four functions.</p>
<p><b>e</b> Solve the <b class="term">inequality</b> <span class="nl">ongelijkheid</span> <i>f</i>(<i>x</i>) &lt; 10.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> 1 = k (straight line), 2 = f (exponential), 3 = h (hyperbola with asymptotes), 4 = g (root graph that stops).</p>
<p><b>b</b></p>
<span class="calc">A: k(0) = 3                   ⇒ A(0, 3)
B: 3 − ½x = 0 ⇒ x = 6         ⇒ B(6, 0)
C: f(0) = 3 · 1,5⁰ = 3        ⇒ C(0, 3)
D: √(9 − 2x) = 0 ⇒ 9 − 2x = 0 ⇒ x = 4½  ⇒ D(4½, 0)</span>
<p><b>c</b> f: y = 0; h: y = −1. (h also has the vertical asymptote x = 2.)</p>
<p><b>d</b></p>
<span class="calc">f: D_f = ℝ (⟨←, →⟩)          B_f = ⟨0, →⟩
g: 9 − 2x ≥ 0 ⇒ x ≤ 4½
   D_g = ⟨←, 4½]               B_g = [0, →⟩
h: D_h = ⟨←, 2⟩ ∪ ⟨2, →⟩     B_h = ⟨←, −1⟩ ∪ ⟨−1, →⟩
k: D_k = ℝ                     B_k = ℝ</span>
<p><b>e</b> First solve f(x) = 10 with the GR (graphing calculator):</p>
<span class="calc">Y1 = 3 · 1.5^X, Y2 = 10
window e.g. −2 ≤ x ≤ 5, −2 ≤ y ≤ 20
intersect: x ≈ 2,969</span>
<p>f is increasing, so f(x) &lt; 10 for <b>x &lt; 2,97</b> (read from the graph: f lies below the line y = 10 to the left of the intersection).</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 7</div>
<p>In the drawing, quadrilateral <i>ABCD</i> is a square with <i>AB</i> = 6 and <i>AP</i> = <i>BQ</i> = <i>CR</i> = <i>DS</i> = <i>a</i>.</p>
<p class="fig">Figure: square ABCD (A bottom left, B bottom right, C top right, D top left). P lies on AB, Q on BC, R on CD, S on DA, each at distance a from the previous corner (AP, BQ, CR, DS are marked a). PQRS is a tilted square inside ABCD.</p>
<p><b>a</b> Explain why <i>PQRS</i> is also a square.</p>
<p><b>b</b> Express <i>AS</i> and the area of △<i>APS</i> in <i>a</i>.</p>
<p><b>c</b> The area <i>O</i> of square <i>PQRS</i> is a function of <i>a</i>. The formula is <i>O</i>(<i>a</i>) = 2<i>a</i><sup>2</sup> − 12<i>a</i> + 36. Show that.</p>
<p><b>d</b> Calculate the minimum area of <i>PQRS</i> and the value of <i>a</i> for which this minimum is reached.</p>
<p><b>e</b> Give the domain and the range of <i>O</i>.</p>
<p><b>f</b> Calculate for which values of <i>a</i> the area of square <i>PQRS</i> is greater than 30.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> The four corner triangles APS, BQP, CRQ and DSR each have a right angle with legs a and 6 − a, so they are congruent. So SP = PQ = QR = RS (all four sides equal). Also, in triangle APS: ∠APS + ∠ASP = 90°, and ∠ASP = ∠BPQ (congruent triangles), so ∠APS + ∠BPQ = 90° and therefore ∠SPQ = 180° − 90° = 90°. The same holds at Q, R and S. Four equal sides and right angles ⇒ PQRS is a square.</p>
<p><b>b</b></p>
<span class="calc">AS = AD − DS = 6 − a
area △APS = ½ · AP · AS = ½ · a · (6 − a) = 3a − ½a²</span>
<p><b>c</b> Area PQRS = area ABCD minus the four (equal) corner triangles:</p>
<span class="calc">O = 36 − 4(3a − ½a²) = 36 − 12a + 2a²
O(a) = 2a² − 12a + 36 ✓</span>
<p><b>d</b> Parabola opening upwards, the minimum is at the vertex:</p>
<span class="calc">vertex: a = −(−12)/(2 · 2) = 3
O(3) = 2 · 9 − 36 + 36 = 18</span>
<p>Minimum area 18, reached at a = 3 (P, Q, R, S are then the midpoints of the sides).</p>
<p><b>e</b> a is a length on a side of 6, so 0 ≤ a ≤ 6. O(0) = O(6) = 36.</p>
<span class="calc">D_O = [0, 6]     B_O = [18, 36]</span>
<p>(If she excludes a = 0 and a = 6 because then PQRS coincides with ABCD, D_O = ⟨0, 6⟩ and B_O = [18, 36⟩ — also acceptable with a short explanation.)</p>
<p><b>f</b></p>
<span class="calc">2a² − 12a + 36 = 30
2a² − 12a + 6 = 0      (÷2)
a² − 6a + 3 = 0
D = 36 − 12 = 24
a = (6 ± √24)/2 = 3 ± √6
a ≈ 0,55  ∨  a ≈ 5,45</span>
<p>The parabola lies above O = 30 outside the two solutions, so: <b>0 ≤ a &lt; 3 − √6 ∨ 3 + √6 &lt; a ≤ 6</b> (about 0 ≤ a &lt; 0,55 or 5,45 &lt; a ≤ 6).</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> "Test yourself" is a mini-test of the whole of Chapter 3: domain and range in interval notation, asymptotes, choosing between exact (algebra) and GR, transformations, and a real-world-style function (T7). If she can do T1–T7 without looking at the answers, she is ready for the chapter test.</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Using [ ] where ⟨ ⟩ is needed: an asymptote value is never reached, so it gets an open bracket (B_f = ⟨0, →⟩).</li>
<li>With a root in the denominator (T1d), the inside must be &gt; 0, not ≥ 0.</li>
<li>Forgetting the check after squaring (T3A, T3E).</li>
<li>In an inequality (T6e, T7f), only giving the solutions of the equation instead of the interval.</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"What is the range of 2 + 5/x?" (Everything except 2: ⟨←, 2⟩ ∪ ⟨2, →⟩.)</li>
<li>"Why can't you solve T3B exactly?" (It becomes a cubic equation that doesn't factorise; use the GR.)</li>
<li>"In T7, for which a is the inner square smallest?" (a = 3, area 18.)</li>
</ul></div>
`
});
