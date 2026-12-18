// Chapter 3, section 3.5 Solving equations (Vergelijkingen oplossen) – textbook pages 118–121
var GROUP = "Chapter 3 – Functions and graphs";

window.PAGES.push({
  id: "p118", order: 118, book: 118, group: GROUP,
  title: "3.5 Solving equations – intro, exercise 33, theory, examples",
  img: "images/p118.jpg",
  html: `
<h2>3.5 Solving equations <span class="nl">vergelijkingen oplossen</span></h2>

<div class="learn"><div class="box-title">You will learn</div>
<ul><li>how to tell from the wording of the question whether you are allowed to solve an equation with your calculator</li></ul>
<p><b>Learning routes</b> <span class="nl">leerroutes</span></p>
<table><tr><th>Route</th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>33 – O34 – 34 – 35 – 37 – O38 – 39 – 40 – 41 – L8</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>33 – 34 – 35 – 36 – 37 – 38 – 39 – 40 – 41 – L8</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>33 – 34 – 36 – 37 – 38 – 40 – 41 – U9 – U10 – L8</td></tr></table></div>

<div class="text-box"><div class="box-title">Opening puzzle</div>
<p>Grandpa Joost has three grandchildren: Eric, Bo and Kevin.<br>
Eric is 4 years older than Bo, and Bo is four years older than Kevin. Grandpa Joost's age is the square of Kevin's age.<br>
Grandpa Joost, Eric, Bo and Kevin are exactly 100 years old together.</p>
<ul><li>How old are Grandpa Joost, Eric, Bo and Kevin?</li></ul>
<p class="fig">Photo: a grandfather lying on the grass between two smiling boys (a third child is partly visible on the right).</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Let Kevin be k years old. Then Bo = k + 4, Eric = k + 8, Grandpa = k<sup>2</sup>.</p>
<span class="calc">k² + k + (k + 4) + (k + 8) = 100
k² + 3k + 12 = 100
k² + 3k − 88 = 0
(k + 11)(k − 8) = 0
k = −11 (impossible, an age) or k = 8</span>
<p>Kevin is 8, Bo is 12, Eric is 16 and Grandpa Joost is 64. (Check: 8 + 12 + 16 + 64 = 100.)</p>
</div></details></div>

<div class="exercise"><div class="qhead">33</div>
<p>Annet and Yvonne solve the equation 18x<sup>2</sup> − 17x = 15.<br>
Annet uses the abc formula <span class="nl">abc-formule</span> and finds x = −<span class="frac"><span>5</span><span>9</span></span> and x = 1½.<br>
Yvonne uses her calculator. She finds x = −0.56 and x = 1.5.</p>
<p>Which solutions are correct? Or are all the solutions correct?</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">18x² − 17x − 15 = 0
D = (−17)² − 4 · 18 · −15 = 289 + 1080 = 1369 = 37²
x = (17 + 37)/36 = 54/36 = 1½   or   x = (17 − 37)/36 = −20/36 = −5/9</span>
<p>Both are right, in a way. Annet's answers are the <b>exact</b> solutions. Yvonne's x = 1.5 is also exact, but −0.56 is only an <b>approximation</b> (rounded) of −5/9 = −0.5555… So if the question asks for an exact answer, only Annet's answers count.</p>
</div></details></div>

<div class="summary"><div class="box-title">Theory</div>
<p>You can solve equations with your calculator. Sometimes that gives you exact answers, but in most cases you get approximations.</p>
<p>If the question says: <b class="term">Calculate</b> <span class="nl">Bereken</span> …… or: <b class="term">Solve</b> <span class="nl">Los op</span> ……, then you can choose between solving algebraically and solving with your calculator.</p>
<p>If it says: <b class="term">Calculate exactly</b> <span class="nl">Bereken exact</span> …… or: <b class="term">Solve algebraically</b> <span class="nl">Los algebraïsch op</span> ……, then you must solve the problem with algebra. With "calculate exactly" you must also give an exact answer.</p></div>

<div class="example"><div class="box-title">Example 1</div>
<p>Solve algebraically and round your answer to one decimal: x<sup>4</sup> − 10x<sup>2</sup> = 11.</p>
<p><b>Solution</b></p>
<span class="calc">Put x² = a; then the equation becomes
a² − 10a − 11 = 0
(a + 1)(a − 11) = 0
a = −1 or a = 11
x² = −1 or x² = 11
Only x² = 11 has solutions:
x = −√11 ≈ −3.3 or x = √11 ≈ 3.3</span></div>

<div class="example"><div class="box-title">Example 2</div>
<p>Solve exactly: 2x − 1 = √(x + 2½).</p>
<p><b>Solution</b></p>
<span class="calc">(2x − 1)² = x + 2½   (squared)
4x² − 4x + 1 = x + 2½
4x² − 5x − 1½ = 0
Discriminant D = 25 − 4 · 4 · −1½ = 49
x = (5 + 7)/8 = 1½ or x = (5 − 7)/8 = −¼
Only the first solution is valid.</span>
<p>(Why: for x = −¼ the left side is 2 · −¼ − 1 = −1½, but a square root is never negative. Squaring can create a false solution, so always check.)</p></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The last line of Example 2 is partly covered by a finger in the photo ("Alleen de eerste oplossing …"). It almost certainly reads "Only the first solution is valid" (<span class="nl">voldoet</span>), which matches the maths. The right edge of the photo shows the start of page 119, translated on the next page.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> the wording of the question tells her which tools she may use. "Bereken" / "Los op" = calculator allowed. "Bereken exact" / "Los algebraïsch op" = she must show algebra steps; with "exact" the answer must contain fractions or roots like √11, not 3.3166.</p>
<p><b>Two tricks in the examples:</b> substitution (put x<sup>2</sup> = a to turn a 4th-power equation into a quadratic) and squaring both sides to get rid of a square root — after which she must <em>check</em> the answers in the original equation.</p>
</div>
`
});

window.PAGES.push({
  id: "p119", order: 119, book: 119, group: GROUP,
  title: "3.5 Exercises 34–37",
  img: "images/p119.jpg",
  html: `
<p class="margin-note">Supportive route → do exercise O34</p>

<div class="exercise"><div class="qhead">34 <span class="nl">H icon</span></div>
<p>Solve exactly <span class="nl">los exact op</span>.</p>
<p>a &nbsp;−<span class="frac"><span>3</span><span>x</span></span> + 4 = x &nbsp;&nbsp;&nbsp; b &nbsp;2x(x<sup>2</sup> − 3x) = 2x<sup>3</sup> − 4x &nbsp;&nbsp;&nbsp; c &nbsp;x − 1 = √(x − 1) &nbsp;&nbsp;&nbsp; d &nbsp;<span class="frac"><span>2</span><span>x²</span></span> − 1 = x<sup>2</sup></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p><span class="calc">Multiply both sides by x (x ≠ 0):
−3 + 4x = x²
x² − 4x + 3 = 0
(x − 1)(x − 3) = 0
x = 1 or x = 3</span>
<p><b>b</b></p><span class="calc">2x³ − 6x² = 2x³ − 4x
−6x² = −4x
6x² − 4x = 0
2x(3x − 2) = 0
x = 0 or x = 2/3</span>
<p><b>c</b></p><span class="calc">Square: (x − 1)² = x − 1
(x − 1)² − (x − 1) = 0
(x − 1)(x − 1 − 1) = 0
x = 1 or x = 2
Check: x = 1: 0 = √0 ✓   x = 2: 1 = √1 ✓</span>
<p><b>d</b></p><span class="calc">Multiply by x² (x ≠ 0):
2 − x² = x⁴
x⁴ + x² − 2 = 0      (put x² = a: a² + a − 2 = 0)
(x² + 2)(x² − 1) = 0
x² = −2 (no solution) or x² = 1
x = −1 or x = 1</span>
</div></details></div>

<div class="exercise"><div class="qhead">35</div>
<p>Calculate the zeros <span class="nl">nulpunten</span> exactly.</p>
<p>a &nbsp;f(x) = 3 − √(5 + 2x<sup>2</sup>) &nbsp;&nbsp;&nbsp; b &nbsp;g(x) = √(x<sup>2</sup> + x − 1) &nbsp;&nbsp;&nbsp; c &nbsp;h(x) = 1 − <span class="frac"><span>4</span><span>2x² + x + 3</span></span> &nbsp;&nbsp;&nbsp; d &nbsp;k(x) = x<sup>4</sup> − 7x<sup>2</sup> + 12</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p><span class="calc">3 − √(5 + 2x²) = 0
√(5 + 2x²) = 3
5 + 2x² = 9
x² = 2
x = −√2 or x = √2</span>
<p><b>b</b></p><span class="calc">√(x² + x − 1) = 0
x² + x − 1 = 0
D = 1 + 4 = 5
x = (−1 − √5)/2 or x = (−1 + √5)/2</span>
<p><b>c</b></p><span class="calc">1 − 4/(2x² + x + 3) = 0
4/(2x² + x + 3) = 1
2x² + x + 3 = 4
2x² + x − 1 = 0
(2x − 1)(x + 1) = 0
x = ½ or x = −1</span>
<p>(The denominator is never 0, so both are fine.)</p>
<p><b>d</b></p><span class="calc">x⁴ − 7x² + 12 = 0
(x² − 3)(x² − 4) = 0
x² = 3 or x² = 4
x = −√3, x = √3, x = −2 or x = 2</span>
</div></details></div>

<div class="exercise"><div class="qhead">36</div>
<p>a &nbsp;Calculate exactly the circumference <span class="nl">omtrek</span> and the area <span class="nl">oppervlakte</span> of a circle with radius <span class="nl">straal</span> 1½.<br>
b &nbsp;The diameter of the Earth is about 12 732 km. Calculate the length of the equator <span class="nl">evenaar</span> in whole kilometres.<br>
c &nbsp;Why does it not make sense to ask for the exact circumference of the Earth?</p>
<p class="margin-note">The circumference of a circle with radius r is 2πr.<br>The area of a circle with radius r is πr<sup>2</sup>.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p><span class="calc">circumference = 2π · 1½ = 3π
area = π · (1½)² = 2¼π  (= 9/4 π)</span>
<p><b>b</b></p><span class="calc">equator = π · d = π · 12 732 ≈ 39 998.76 ≈ 39 999 km</span>
<p><b>c</b> The diameter 12 732 km is itself only approximate ("about"), and the Earth isn't a perfect sphere, so an "exact" answer like 12 732π would suggest a precision that isn't there.</p>
</div></details></div>

<div class="exercise"><div class="qhead">37</div>
<p>Solve the equation x<sup>3</sup> + 6x<sup>2</sup> = 4(x + 6) in two ways.</p>
<p>a &nbsp;With the calculator, by plotting the graphs of f(x) = x<sup>3</sup> + 6x<sup>2</sup> and g(x) = 4(x + 6) and finding the intersection points <span class="nl">snijpunten</span>.<br>
b &nbsp;Exactly, by writing the equation in the form A · B = A · C.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> On the GR (graphing calculator): Y1 = X^3 + 6X^2, Y2 = 4(X + 6). Window e.g. Xmin = −8, Xmax = 4, Ymin = −20, Ymax = 40. Use 2nd TRACE (CALC) → 5: intersect, three times (move the cursor near each crossing).</p>
<span class="calc">x = −6, x = −2, x = 2</span>
<p><b>b</b></p><span class="calc">x²(x + 6) = 4(x + 6)      (form A · B = A · C with A = x + 6)
x + 6 = 0 or x² = 4
x = −6, x = −2 or x = 2</span>
</div></details></div>

<div class="summary"><div class="box-title">Theory</div>
<p>When solving equations you can sometimes choose between solving with algebra and solving with your calculator. Sometimes solving with algebra is much faster than solving with your calculator. It can help to rewrite <span class="nl">herleiden</span> or simplify <span class="nl">vereenvoudigen</span> the equation first.</p>
<p>Many equations can only be solved with your calculator.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>A · B = A · C</b> means: either A = 0, or B = C. A classic mistake is to "divide both sides by A" — that loses the solution A = 0 (in 37b she would lose x = −6). Ask her: "In 34b, what solution do you lose if you divide by x?" (x = 0.)</p>
</div>
`
});

window.PAGES.push({
  id: "p120", order: 120, book: 120, group: GROUP,
  title: "3.5 Exercises 38–41",
  img: "images/p120.jpg",
  html: `
<p class="margin-note">Supportive route → do exercise O38</p>

<div class="exercise"><div class="qhead">38</div>
<p>The following equations are given:</p>
<p>A &nbsp;x<sup>3</sup> + 2x<sup>2</sup> = 15<br>
B &nbsp;2x<sup>4</sup> − 5x<sup>3</sup> + 2x<sup>2</sup> = 0<br>
C &nbsp;50 · 0.8<sup>x</sup> = 17<br>
D &nbsp;2x + 1 = √(4x + 10)</p>
<p>a &nbsp;Which of these equations can be solved exactly? Solve these equations.<br>
b &nbsp;Solve the other equations.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> B and D can be solved exactly.</p>
<span class="calc">B: x²(2x² − 5x + 2) = 0
   x² = 0 or 2x² − 5x + 2 = 0
   (2x − 1)(x − 2) = 0
   x = 0, x = ½ or x = 2

D: square: (2x + 1)² = 4x + 10
   4x² + 4x + 1 = 4x + 10
   4x² = 9
   x = 1½ or x = −1½
   Check: x = 1½: 4 = √16 = 4 ✓
          x = −1½: −2 ≠ √4 = 2 ✗
   So x = 1½</span>
<p><b>b</b> A and C with the GR (graphing calculator), intersect:</p>
<span class="calc">A: Y1 = X^3 + 2X^2, Y2 = 15 → intersect: x ≈ 1.95
C: Y1 = 50*0.8^X, Y2 = 17 → intersect: x ≈ 4.83</span>
</div></details></div>

<div class="exercise"><div class="qhead">39 <span class="nl">video icon</span></div>
<p>The coordinate system shows the graphs of the functions f(x) = (x + 1)(x − 3)<sup>2</sup> and g(x) = 4(x + 1).</p>
<p>a &nbsp;Read off two solutions of the equation f(x) = g(x) and check the solutions by substituting <span class="nl">invullen</span>.<br>
b &nbsp;Investigate whether there is a third solution.</p>
<p class="fig">Figure: x-axis from −4 to 4, y-axis from −4 to 12. The red curve f rises from below through (−1, 0), reaches a top near x ≈ 0.3 (y ≈ 9.5) and comes down to touch the x-axis at x = 3. The green straight line g passes through (−1, 0) and (1, 8). The two graphs cross at (−1, 0) and (1, 8).</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> From the graph: x = −1 and x = 1.</p>
<span class="calc">x = −1: f(−1) = 0 · 16 = 0,  g(−1) = 4 · 0 = 0 ✓
x = 1:  f(1) = 2 · 4 = 8,    g(1) = 4 · 2 = 8 ✓</span>
<p><b>b</b></p><span class="calc">(x + 1)(x − 3)² = 4(x + 1)
x + 1 = 0 or (x − 3)² = 4
x = −1 or x − 3 = 2 or x − 3 = −2
x = −1, x = 5 or x = 1</span>
<p>Yes, there is a third solution: x = 5 (f(5) = 6 · 4 = 24 = g(5)). It lies outside the part of the graph that is shown.</p>
</div></details></div>

<div class="exercise"><div class="qhead">40 <span class="nl">H icon</span> <span class="nl">video icon</span></div>
<p>Solve exactly. First write the equations in the form A · B = A · C.</p>
<p>a &nbsp;(x − 2)<sup>2</sup>(2x + 1) = (x − 2)<sup>2</sup>(x + 2)<br>
b &nbsp;(x − 2)<sup>2</sup>(2x + 1) = (x − 2)<sup>3</sup><br>
c &nbsp;(x − 3) · 2<sup>x</sup> = 2x − 6<br>
d &nbsp;<span class="frac"><span>4x + 1</span><span>x²</span></span> = 16x + 4</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p><span class="calc">A = (x − 2)²: (x − 2)² = 0 or 2x + 1 = x + 2
x = 2 or x = 1</span>
<p><b>b</b></p><span class="calc">(x − 2)²(2x + 1) = (x − 2)²(x − 2)
(x − 2)² = 0 or 2x + 1 = x − 2
x = 2 or x = −3</span>
<p><b>c</b></p><span class="calc">(x − 3) · 2^x = 2(x − 3)
x − 3 = 0 or 2^x = 2
x = 3 or x = 1</span>
<p><b>d</b></p><span class="calc">(4x + 1) · 1/x² = (4x + 1) · 4
4x + 1 = 0 or 1/x² = 4
x = −¼ or x² = ¼
x = −¼, x = −½ or x = ½</span>
</div></details></div>

<div class="exercise"><div class="qhead">41 <span class="nl">video icon</span></div>
<p>Given are f(x) = √(−x<sup>2</sup> + 5x + 6) and g(x) = √(x + 2).</p>
<p>a &nbsp;Give the domain <span class="nl">domein</span> of f.<br>
b &nbsp;Solve exactly f(x) &lt; g(x).</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p><span class="calc">−x² + 5x + 6 ≥ 0
x² − 5x − 6 ≤ 0
(x − 6)(x + 1) ≤ 0  →  −1 ≤ x ≤ 6
D_f = [−1, 6]</span>
<p><b>b</b> First solve f(x) = g(x):</p>
<span class="calc">−x² + 5x + 6 = x + 2     (squared)
−x² + 4x + 4 = 0
x² − 4x − 4 = 0
D = 16 + 16 = 32,  √32 = 4√2
x = 2 − 2√2 (≈ −0.83) or x = 2 + 2√2 (≈ 4.83)</span>
<p>Both lie in the domain and both sides are square roots, so both are real solutions. Sketch or plot (GR): f is a "dome" between x = −1 and x = 6, g rises slowly. f lies below g at the ends of the domain (e.g. f(−1) = 0 &lt; g(−1) = 1 and f(6) = 0 &lt; √8), and above g in the middle (f(2) = √12 &gt; g(2) = 2).</p>
<span class="calc">f(x) < g(x)  ⇒  −1 ≤ x < 2 − 2√2  or  2 + 2√2 < x ≤ 6</span>
</div></details></div>

<p class="margin-note">Challenging route → do exercises U9 and U10</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>The right edge of the photo shows the start of page 121 (O34, O38, U9, U10), translated on the next page. A thumb covers part of the lower right margin but no text on this page.</p></div>
`
});

window.PAGES.push({
  id: "p121", order: 121, book: 121, group: GROUP,
  title: "3.5 Supportive O34, O38 and challenging U9, U10",
  img: "images/p121.jpg",
  html: `
<h3>Supportive exercises <span class="nl">ondersteunende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 34</div>
<p>The card shows three equations.</p>
<p>A &nbsp;<span class="frac"><span>5</span><span>x</span></span> = 2x + 3 &nbsp;&nbsp;&nbsp; B &nbsp;x<sup>2</sup>(x − 1) = 2x &nbsp;&nbsp;&nbsp; C &nbsp;x = √(4x + 12)</p>
<p>a &nbsp;Multiply both sides of equation A by x and solve the equation you get exactly.<br>
b &nbsp;Write equation B without brackets and solve the equation exactly.<br>
c &nbsp;Square both sides of equation C and solve the equation exactly.<br>
d &nbsp;In part c you find two outcomes. Why does one of the outcomes not work as a solution?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p><span class="calc">5 = 2x² + 3x
2x² + 3x − 5 = 0
(2x + 5)(x − 1) = 0
x = −2½ or x = 1</span>
<p><b>b</b></p><span class="calc">x³ − x² = 2x
x³ − x² − 2x = 0
x(x² − x − 2) = 0
x(x − 2)(x + 1) = 0
x = 0, x = 2 or x = −1</span>
<p><b>c</b></p><span class="calc">x² = 4x + 12
x² − 4x − 12 = 0
(x − 6)(x + 2) = 0
x = 6 or x = −2</span>
<p><b>d</b> For x = −2 the left side is −2 but the right side is √(−8 + 12) = √4 = 2. A square root is never negative, so x = −2 does not work. Only x = 6 is a solution (6 = √36 ✓).</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 38</div>
<p>The card shows six equations.</p>
<p>A &nbsp;0.2x + 7 = 0.3x − 1<br>
B &nbsp;2x<sup>2</sup> − 5x = 7<br>
C &nbsp;x<sup>3</sup> + x<sup>2</sup> = 43<br>
D &nbsp;5 + 6 · 2<sup>x</sup> = 95<br>
E &nbsp;<span class="frac"><span>10</span><span>x² + 1</span></span> = x<sup>3</sup><br>
F &nbsp;(x − 1)(x − 2)(x − 3) = −6</p>
<p>a &nbsp;Why do you know for sure that you can solve equations A and B exactly?<br>
b &nbsp;Solve equations A and B exactly.<br>
c &nbsp;Solve the other four equations with your calculator.<br>
d &nbsp;If you multiply out the brackets in equation F, it turns out that you can also solve this equation exactly. Show that this is true and solve the equation exactly.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> A is a linear equation (first degree): you can always solve it with the balance method. B is a quadratic equation (second degree): you can always solve it with factorising or the abc formula.</p>
<p><b>b</b></p><span class="calc">A: 7 + 1 = 0.3x − 0.2x
   8 = 0.1x
   x = 80
B: 2x² − 5x − 7 = 0
   (2x − 7)(x + 1) = 0
   x = 3½ or x = −1</span>
<p><b>c</b> GR (graphing calculator): put the left side in Y1 and the right side in Y2, then 2nd TRACE → intersect.</p>
<span class="calc">C: x ≈ 3.20
D: x ≈ 3.91
E: x ≈ 1.47
F: x = 0</span>
<p><b>d</b></p><span class="calc">(x − 1)(x − 2)(x − 3) = (x² − 3x + 2)(x − 3) = x³ − 6x² + 11x − 6
x³ − 6x² + 11x − 6 = −6
x³ − 6x² + 11x = 0
x(x² − 6x + 11) = 0
x = 0 or x² − 6x + 11 = 0  (D = 36 − 44 = −8 < 0, no solutions)
So x = 0</span>
</div></details></div>

<h3>Challenging exercises <span class="nl">uitdagende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 9</div>
<p>The function f(x) = 3 + x + <span class="frac"><span>1</span><span>2<sup>x</sup></span></span> is given.</p>
<p>a &nbsp;Calculate the minimum of f and give the range <span class="nl">bereik</span> of f. Round to two decimals.<br>
b &nbsp;Solve exactly 3 + x + <span class="frac"><span>1</span><span>2<sup>x</sup></span></span> = x + 3¼.<br>
c &nbsp;Solve 3 + x + <span class="frac"><span>1</span><span>2<sup>x</sup></span></span> = 2x.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> GR: Y1 = 3 + X + 1/2^X, window e.g. x [−3, 3], y [0, 10]. 2nd TRACE → 3: minimum.</p>
<span class="calc">minimum at x ≈ −0.53: f ≈ 3.91
B_f = [3.91, →⟩</span>
<p><b>b</b></p><span class="calc">1/2^x = ¼   (x + 3 cancels on both sides)
2^x = 4
x = 2</span>
<p><b>c</b> (Calculator allowed: it just says "solve".)</p>
<span class="calc">Y1 = 3 + X + 1/2^X, Y2 = 2X → intersect: x ≈ 3.12</span>
<p>(There is only one solution: the equation is equivalent to 3 + 1/2<sup>x</sup> = x, with a decreasing left side and an increasing right side.)</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 10</div>
<p>Given are the function f(x) = x − 4√x and the family of functions <span class="nl">familie van functies</span> g<sub>p</sub>(x) = ½x + p.</p>
<p>a &nbsp;Calculate exactly the coordinates of the intersection points of the graphs of f and g<sub>−3½</sub>.<br>
b &nbsp;For which value of p does the equation f(x) = g<sub>p</sub>(x) have exactly one solution?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p><span class="calc">x − 4√x = ½x − 3½
½x − 4√x + 3½ = 0
x − 8√x + 7 = 0        (put √x = u: u² − 8u + 7 = 0)
(√x − 1)(√x − 7) = 0
√x = 1 or √x = 7
x = 1 or x = 49
f(1) = 1 − 4 = −3,  f(49) = 49 − 28 = 21
Intersection points: (1, −3) and (49, 21)</span>
<p><b>b</b></p><span class="calc">x − 4√x = ½x + p
½x − 4√x − p = 0
u² − 8u − 2p = 0   with u = √x ≥ 0
Each u ≥ 0 gives exactly one x = u².
D = 64 + 8p
D = 0 ⇒ p = −8: u = 4, x = 16 → exactly one solution</span>
<p>The graph of g<sub>−8</sub> is then tangent to the graph of f at (16, 0), so <b>p = −8</b> is the answer the question is aiming at.</p>
<p>Strictly speaking there are more values. The two roots u add up to 8 and multiply to −2p. If p &gt; 0, the product is negative, so one root is positive and one is negative. Only the positive one is allowed, so there is again exactly one solution. (For p = 0 you get u = 0 or u = 8, which is two solutions. For −8 &lt; p &lt; 0 you get two, and for p &lt; −8 none.) Full answer: p = −8 or p &gt; 0.</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent – section 3.5</div>
<p><b>Key idea:</b> read the instruction word first. "Bereken / Los op" means she may use the GR. "Bereken exact / Los algebraïsch op" means algebra only, with exact answers (fractions, roots). The algebra toolbox for this section:</p>
<ul><li>multiply away a fraction (multiply by x or x<sup>2</sup>, with x ≠ 0)</li>
<li>substitution: x<sup>2</sup> = a (or √x = u) to get a quadratic</li>
<li>A · B = A · C ⇒ A = 0 or B = C</li>
<li>square both sides to remove a root, then <b>check</b> every answer</li></ul>
<p><b>Common mistakes:</b> dividing by a factor (and losing the solution where it is 0); forgetting to check after squaring (O34d, 38D); giving a rounded decimal when "exact" was asked; with x<sup>2</sup> = 11 forgetting the negative solution −√11.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"The question says 'Los op x³ + x² = 43'. May you use the GR?" (Yes, it doesn't say exact or algebraic. Answer x ≈ 3.20.)</li>
<li>"Solve (x − 5)(x + 1) = (x − 5) · 3 without the calculator." (x − 5 = 0 or x + 1 = 3, so x = 5 or x = 2.)</li>
<li>"Why must you check your answers after squaring both sides?" (Squaring can create a false solution, because a square root is never negative.)</li>
<li>"Is √11 or 3.3 the exact answer?" (√11. 3.3 is rounded.)</li>
</ul></div>
`
});
