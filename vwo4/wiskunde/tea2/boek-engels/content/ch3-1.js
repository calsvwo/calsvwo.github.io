// Chapter 3, section 3.1 Domain and range (Domein en bereik) – textbook pages 102–105
var GROUP = "Chapter 3 – Functions and graphs";

window.PAGES.push({
  id: "p102", order: 102, book: 102, group: GROUP,
  title: "3.1 Domain and range – intro, exercises 1–2",
  img: "images/p102.jpg",
  html: `
<h2>3.1 Domain and range <span class="nl">domein en bereik</span></h2>

<div class="learn"><div class="box-title">You will learn</div>
<ul>
<li>what is meant by the domain and range of a function</li>
<li>how to determine the domain and range of a function</li>
</ul>
<p><b>Learning routes</b> <span class="nl">leerroutes</span> (which exercises to do):</p>
<table><tr><th>Route</th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>1 – O2 – 3 – 4 – 5 – O6 – 6 – 7 – 8 – L1 – L2</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>1 – 2 – 3 – 4 – 5 – 6 – 7 – 8 – 9 – L1 – L2</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>1 – 2 – 3 – 5 – 6 – 8 – 9 – U1 – U2 – L1 – L2</td></tr></table></div>

<div class="text-box"><div class="box-title">Warm-up</div>
<p>The graph belongs to a function with the formula <span class="nl">functievoorschrift</span> f(x) = … + √(x − …).</p>
<ul><li>Which numbers must go on the dots?</li></ul>
<p class="fig">Graph: a red curve that starts at the point (3, 1) and rises more and more slowly to the right, reaching about y = 3 at x = 7. The x-axis runs from 0 to 8, the y-axis from 0 to 4.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>The curve starts at x = 3, so the part under the root is x − 3 (it becomes 0 at x = 3). At that starting point y = 1, so the number in front is 1.</p>
<span class="calc">f(x) = 1 + √(x − 3)
check: f(4) = 1 + √1 = 2,  f(7) = 1 + √4 = 3</span>
<p>(Read from the photo, which is taken at an angle; the check points fit the graph.)</p>
</div></details></div>

<div class="exercise"><div class="qhead">1</div>
<p>You are given a sketch of the graph of the function f(x) = 2 + √(x − 4).</p>
<p>a Explain why f(1) does not exist.<br>
b For which values of x does a function value exist?<br>
c Which function values are possible for this function?<br>
d What are the coordinates of the end point?</p>
<p class="fig">Sketch: a blue curve starting at a point on the left (labelled <b class="term">end point</b> <span class="nl">randpunt</span> with an arrow) and rising slowly to the right.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">f(1) = 2 + √(1 − 4) = 2 + √(−3)</span> You can't take the square root of a negative number, so f(1) does not exist.</p>
<p>b The part under the root may not be negative: <span class="calc">x − 4 ≥ 0  ⇒  x ≥ 4</span></p>
<p>c √(x − 4) is never negative (smallest value 0), so <span class="calc">f(x) ≥ 2</span></p>
<p>d At x = 4: f(4) = 2 + 0 = 2, so the end point is <b>(4, 2)</b>.</p>
</div></details></div>

<p class="margin-note">Supportive route → do exercise O2</p>

<div class="exercise"><div class="qhead">2</div>
<p>You are given the function g(x) = 5 + <span class="frac"><span>4</span><span>x</span></span>.</p>
<p>a Plot and sketch the graph of g.<br>
b Which value can you not substitute for x?<br>
c Explain why the function value g(x) = 5 does not occur for any value of x.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a On the GR (graphing calculator): Y= → Y1 = 5 + 4/X, window e.g. x from −10 to 10, y from −5 to 15, GRAPH. The graph is a hyperbola with two separate branches: for x &gt; 0 it lies above the line y = 5, for x &lt; 0 below it. The branches come closer and closer to the y-axis (x = 0) and to the line y = 5 but never touch them. Some points: (1, 9), (2, 7), (4, 6), (−1, 1), (−2, 3), (−4, 4).</p>
<p>b x = 0, because you can't divide by 0.</p>
<p>c <span class="calc">5 + 4/x = 5  ⇒  4/x = 0</span> A fraction with 4 on top can never be 0 (whatever x is, 4 divided by it is never 0). So g(x) = 5 never occurs.</p>
</div></details></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The chapter opener (pages 100–101) was not photographed. On the right edge of this photo you can see the start of page 103 (exercise 3, the Theory box, Example 1, exercises 4 and 5). That is translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p103", order: 103, book: 103, group: GROUP,
  title: "3.1 Theory: domain and range, exercises 3–5",
  img: "images/p103.jpg",
  html: `
<div class="exercise"><div class="qhead">3</div>
<p>You are given the graph of the function h(x) = 3 − √(2x + 3).</p>
<p>a What are the coordinates of the end point?<br>
b The blue arrow on the x-axis shows the values of x for which a function value h(x) exists. Give these values in <b class="term">interval notation</b> <span class="nl">intervalnotatie</span>.<br>
c All function values of h are shown by the red arrow on the y-axis. Which values can h(x) take?</p>
<p class="fig">Graph: a falling curve that starts at about (−1½, 3) and slowly goes down to the right, crossing the x-axis between 3 and 4. A blue arrow along the x-axis starts at −1½ and points right; a red arrow along the y-axis starts at 3 and points down. x from −3 to 7, y from −2 to 4.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a The root starts where 2x + 3 = 0: <span class="calc">2x + 3 = 0 ⇒ x = −1½
h(−1½) = 3 − √0 = 3</span> End point: <b>(−1½, 3)</b>.</p>
<p>b <span class="calc">2x + 3 ≥ 0 ⇒ x ≥ −1½   so  [−1½, →⟩</span></p>
<p>c √(2x + 3) ≥ 0, so 3 − √(2x + 3) ≤ 3: <span class="calc">h(x) ≤ 3   so  ⟨←, 3]</span></p>
</div></details></div>

<div class="summary"><div class="box-title">Theory</div>
<p>All values of x for which a function value f(x) exists together form the <b class="term">domain</b> <span class="nl">domein</span> of f. All function values that can occur form the <b class="term">range</b> <span class="nl">bereik</span> of the function.</p>
<p>Sometimes there are no restrictions for the domain or range: every number can be substituted, or every number is possible as an outcome. You then write the domain or range as ℝ, the symbol for the <b class="term">real numbers</b> <span class="nl">reële getallen</span>. ℝ contains all numbers on the number line.</p></div>

<div class="example"><div class="box-title">Example 1</div>
<p>Give the domain and range of the function f(x) = 2 + √(3 − x).</p>
<p><b>Solution</b><br>
For the domain, it must be true that 3 − x ≥ 0, so x ≤ 3. The domain is ⟨←, 3].<br>
√(3 − x) can't have a negative outcome, so f(x) ≥ 2. The range is [2, →⟩.</p></div>

<div class="example"><div class="box-title">Example 2</div>
<p>Give the domain and range of the function f(x) = −0.4x² + 4x − 1.</p>
<p><b>Solution</b><br>
You can substitute any number for x, so the domain is ℝ. The graph is a <b class="term">downward-opening parabola</b> <span class="nl">bergparabool</span>. With the calculator you find the vertex (5, 9). The range is ⟨←, 9].</p></div>

<div class="exercise"><div class="qhead">4</div>
<p>You are given the functions f(x) = ½x + 3 and g(x) = x² − 2x − 8.</p>
<p>a Explain that for both functions: the domain is ℝ.<br>
b Calculate the coordinates of the intersection points of the graph of g with the x-axis.<br>
c Give the coordinates of the <b class="term">vertex</b> <span class="nl">top</span> of the graph of g.<br>
d Give the range of the function f.<br>
e Give the range of the function g.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a There is no square root (nothing that can become negative under a root) and no division by x (nothing that can become 0 in a denominator). So you can substitute every number: domain ℝ.</p>
<p>b <span class="calc">x² − 2x − 8 = 0
(x − 4)(x + 2) = 0
x = 4  or  x = −2</span> Intersection points: <b>(−2, 0)</b> and <b>(4, 0)</b>.</p>
<p>c The vertex lies halfway between the zeros: x = (−2 + 4)/2 = 1. <span class="calc">g(1) = 1 − 2 − 8 = −9</span> Vertex: <b>(1, −9)</b>.</p>
<p>d f is a straight line (slope ½, not horizontal), so it takes every value: B<sub>f</sub> = ℝ.</p>
<p>e g is an upward-opening parabola <span class="nl">dalparabool</span> with lowest point −9: B<sub>g</sub> = [−9, →⟩.</p>
</div></details></div>

<div class="exercise"><div class="qhead">5 <span class="nl">H icon</span></div>
<p>Give the domain and range of each of the functions.</p>
<p>a f(x) = −2 + √x<br>
b g(x) = 6 + √(x + 12)<br>
c h(x) = 10 − 3x⁴<br>
d i(x) = 2√(x − 7) + 10</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">x ≥ 0;  √x ≥ 0 ⇒ f(x) ≥ −2
D_f = [0, →⟩,  B_f = [−2, →⟩</span></p>
<p>b <span class="calc">x + 12 ≥ 0 ⇒ x ≥ −12;  g(x) ≥ 6
D_g = [−12, →⟩,  B_g = [6, →⟩</span></p>
<p>c <span class="calc">any x allowed;  3x⁴ ≥ 0 ⇒ h(x) ≤ 10
D_h = ℝ,  B_h = ⟨←, 10]</span></p>
<p>d <span class="calc">x − 7 ≥ 0 ⇒ x ≥ 7;  2√(x − 7) ≥ 0 ⇒ i(x) ≥ 10
D_i = [7, →⟩,  B_i = [10, →⟩</span></p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> the <b>domain</b> is "which x-values are allowed in", the <b>range</b> is "which y-values come out". Two things block x-values: a negative number under a square root, and dividing by 0. The book writes intervals with arrows: [2, →⟩ means "2 and everything bigger"; the square bracket means the end number is included, the angled bracket ⟨ ⟩ means not included (always used at an arrow).</p></div>
`
});

window.PAGES.push({
  id: "p104", order: 104, book: 104, group: GROUP,
  title: "3.1 Exercises 6–9",
  img: "images/p104.jpg",
  html: `
<p class="margin-note">Supportive route → do exercise O6</p>

<div class="exercise"><div class="qhead">6 <span class="nl">H icon</span></div>
<p>Give the domain and range of these functions in interval notation.</p>
<p>a f(x) = x² + 9<br>
b g(x) = <span class="frac"><span>1</span><span>x²</span></span><br>
c h(x) = 16 − √x<br>
d l(x) = 21 − √(6 − 2x)<br>
e m(x) = <span class="frac"><span>6</span><span>x² + 1</span></span><br>
f n(x) = x⁴ + 3</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">x² ≥ 0 ⇒ f(x) ≥ 9
D_f = ℝ,  B_f = [9, →⟩</span></p>
<p>b x = 0 is not allowed (dividing by 0). x² is always positive for x ≠ 0, so 1/x² is always positive, and it can be any positive number (very large near 0, close to 0 far away). <span class="calc">D_g = ℝ without 0  (= ⟨←, 0⟩ ∪ ⟨0, →⟩, also written ℝ\{0})
B_g = ⟨0, →⟩</span></p>
<p>c <span class="calc">x ≥ 0;  √x ≥ 0 ⇒ h(x) ≤ 16
D_h = [0, →⟩,  B_h = ⟨←, 16]</span></p>
<p>d <span class="calc">6 − 2x ≥ 0 ⇒ −2x ≥ −6 ⇒ x ≤ 3
√(6 − 2x) ≥ 0 ⇒ l(x) ≤ 21
D_l = ⟨←, 3],  B_l = ⟨←, 21]</span></p>
<p>e x² + 1 is never 0, so every x is allowed. x² + 1 is at least 1 (at x = 0), so the fraction is at most 6/1 = 6; for large x it comes close to 0 but stays positive. <span class="calc">D_m = ℝ,  B_m = ⟨0, 6]</span></p>
<p>f <span class="calc">x⁴ ≥ 0 ⇒ n(x) ≥ 3
D_n = ℝ,  B_n = [3, →⟩</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">7</div>
<p>You are given the function f(x) = 3 · 1.1<sup>x</sup>.</p>
<p>a Calculate f(−3) and f(3).<br>
b Give the domain of f.<br>
c What happens to the function values if you substitute negative values for x that lie further and further from 0?<br>
d Give the range of f.<br>
e Do the answers to b and d stay the same if you choose a different starting value <span class="nl">beginwaarde</span> or a different growth factor <span class="nl">groeifactor</span>? Explain your answer.</p>
<p class="fig">Graph: a red rising curve, crossing the y-axis at 3 and lying just above the x-axis on the left. x from −6 to 12, y from 0 to 12.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">f(−3) = 3 · 1.1⁻³ = 3 / 1.331 ≈ 2.25
f(3) = 3 · 1.1³ = 3 · 1.331 = 3.993</span></p>
<p>b Every number can be used as an exponent: D<sub>f</sub> = ℝ.</p>
<p>c They get closer and closer to 0 (e.g. f(−50) ≈ 0.026), but they never become 0 or negative. The graph approaches the x-axis.</p>
<p>d B<sub>f</sub> = ⟨0, →⟩.</p>
<p>e Yes, as long as the starting value is positive and the growth factor is positive (and not 1): the domain stays ℝ and the range stays ⟨0, →⟩, because a positive number times a power of a positive number is always positive, it can become as large as you like, and it comes as close to 0 as you like. (If you chose a negative starting value, the graph would be mirrored and the range would become ⟨←, 0⟩; a growth factor of 1 gives a constant function.)</p>
</div></details></div>

<div class="exercise"><div class="qhead">8 <span class="nl">video icon</span></div>
<p>You are given the functions f(x) = 7 − x⁴, g(x) = (x² − 4)(x² − 9) and h(x) = 2(x + 1)⁶ − 7.</p>
<p>a Plot and sketch the graphs of these three functions.<br>
b Give the domain of each function.<br>
c Give the range of each function.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a On the GR: Y1 = 7 − X^4, Y2 = (X²−4)(X²−9), Y3 = 2(X+1)^6 − 7. A useful window: x from −4 to 4, y from −10 to 40.<br>
f: an upside-down "U" shape with highest point (0, 7).<br>
g: a "W" shape, zeros at x = −3, −2, 2, 3, a local maximum (0, 36) and two lowest points at x ≈ ±2.55.<br>
h: a "U" shape (flat at the bottom) with lowest point (−1, −7).</p>
<p>b No roots or fractions anywhere: D<sub>f</sub> = D<sub>g</sub> = D<sub>h</sub> = ℝ.</p>
<p>c f: x⁴ ≥ 0, so f(x) ≤ 7 <span class="calc">B_f = ⟨←, 7]</span>
g: GR → CALC → minimum gives the lowest points (−2.55, −6.25) and (2.55, −6.25). (Exact: g = x⁴ − 13x² + 36, lowest at x² = 6.5, value −6.25.) <span class="calc">B_g = [−6.25, →⟩</span>
h: (x + 1)⁶ ≥ 0, so h(x) ≥ −7 <span class="calc">B_h = [−7, →⟩</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">9 <span class="nl">video icon</span></div>
<p>Give an example of a function where</p>
<p>a the domain is ℝ and the range is ℝ.<br>
b the domain is ℝ and the range is not ℝ.<br>
c the domain and the range are both not ℝ.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Many answers are correct. Examples:</p>
<p>a f(x) = 2x + 1 (any non-horizontal straight line; also x³).<br>
b f(x) = x² (range [0, →⟩).<br>
c f(x) = √x (domain [0, →⟩, range [0, →⟩), or f(x) = 1/x.</p>
</div></details></div>

<p class="margin-note">Challenging route → do exercises U1 and U2</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>On the right edge of this photo you can see the start of page 105 (exercises O2, O6, U1, U2). Those are translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p105", order: 105, book: 105, group: GROUP,
  title: "3.1 Supportive O2, O6 and challenging U1, U2",
  img: "images/p105.jpg",
  html: `
<h3>Supportive exercises <span class="nl">ondersteunende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 2</div>
<p>You are given the function g(x) = 3 + <span class="frac"><span>12</span><span>x</span></span>.</p>
<p>a Explain why you can't substitute the value 0 for x.<br>
b Calculate g(10), g(100), g(1000) and g(1 000 000).<br>
c The outcomes of part b come closer and closer to a certain value. Which value is that?<br>
d Show that the outcomes approach the same number if you substitute the values −10, −100 and −1000 for x.<br>
e Which number cannot occur as a function value of g?</p>
<p class="fig">Graph: the two branches of g (top right and bottom left) and a blue horizontal line at y = 3. x from −10 to 10, y from −2 to 8.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Then you would have to divide 12 by 0, and that is impossible.</p>
<p>b <span class="calc">g(10) = 3 + 1.2 = 4.2
g(100) = 3 + 0.12 = 3.12
g(1000) = 3 + 0.012 = 3.012
g(1 000 000) = 3 + 0.000012 = 3.000012</span></p>
<p>c 3</p>
<p>d <span class="calc">g(−10) = 3 − 1.2 = 1.8
g(−100) = 3 − 0.12 = 2.88
g(−1000) = 3 − 0.012 = 2.988</span> These also come closer and closer to 3.</p>
<p>e 3 (because 12/x is never 0). So B<sub>g</sub> = ℝ without 3.</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 6</div>
<p>You are given the functions f(x) = 2 − (3x − 1)² and g(x) = −6 + √(20 − 4x).</p>
<p>a Can you substitute any number for x in the function f? What is the domain?<br>
b To determine the range of f, first look at part of the formula. Which outcomes can the formula y = (3x − 1)² have? What follows from this for the range of f?<br>
c The function g only has outcomes if 20 − 4x is not negative. What follows from this for the domain of g?<br>
d Which outcomes can the formula y = √(20 − 4x) have?<br>
e Give the range of g.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Yes, no root and no fraction: D<sub>f</sub> = ℝ.</p>
<p>b A square is never negative: (3x − 1)² ≥ 0, so outcomes [0, →⟩. You subtract that from 2, so <span class="calc">f(x) ≤ 2   ⇒  B_f = ⟨←, 2]</span></p>
<p>c <span class="calc">20 − 4x ≥ 0 ⇒ −4x ≥ −20 ⇒ x ≤ 5   ⇒  D_g = ⟨←, 5]</span></p>
<p>d √(20 − 4x) ≥ 0: outcomes [0, →⟩.</p>
<p>e <span class="calc">g(x) ≥ −6   ⇒  B_g = [−6, →⟩</span></p>
</div></details></div>

<h3>Challenging exercises <span class="nl">uitdagende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 1</div>
<p>You are given the functions f(x) = √(16 − x²) and g(x) = √((2 − x)(x − 10)).</p>
<p>a Explain why [−4, 4] is the domain of f.<br>
b Give the range of f.<br>
c Give the domain and range of g.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">16 − x² ≥ 0 ⇒ x² ≤ 16 ⇒ −4 ≤ x ≤ 4</span> So D<sub>f</sub> = [−4, 4].</p>
<p>b 16 − x² is largest at x = 0 (value 16, so f(0) = 4) and 0 at x = ±4 (f = 0). <span class="calc">B_f = [0, 4]</span> (The graph is the top half of a circle with radius 4.)</p>
<p>c (2 − x)(x − 10) is a downward-opening parabola with zeros 2 and 10, so it is ≥ 0 between them: <span class="calc">D_g = [2, 10]</span> Its highest point is halfway, at x = 6: <span class="calc">(2 − 6)(6 − 10) = (−4)(−4) = 16,  g(6) = √16 = 4
B_g = [0, 4]</span></p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 2</div>
<p>You are given the <b class="term">family of functions</b> <span class="nl">familie van functies</span> f(x) = 2b − 3 + √(ax + 4).</p>
<p>a For which value of a is the domain of f equal to ⟨←, 12]?<br>
b For which value of b is the range of f equal to [−7, →⟩?</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a The domain is "x ≤ 12", so ax + 4 must be 0 at x = 12 and positive to the left, which means a is negative: <span class="calc">12a + 4 = 0 ⇒ a = −⅓
check: −⅓x + 4 ≥ 0 ⇒ x ≤ 12 ✓</span></p>
<p>b The root is ≥ 0, so the range is [2b − 3, →⟩: <span class="calc">2b − 3 = −7 ⇒ 2b = −4 ⇒ b = −2</span></p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea of 3.1:</b> for every function she must be able to say which x-values may go in (domain, D) and which y-values come out (range, B for <span class="nl">bereik</span>). The recipe: (1) look for a square root: the part under it must be ≥ 0; (2) look for a fraction: the bottom may not be 0; (3) for the range, find the lowest/highest point (a square, a root, x⁴ etc. are never negative), or use the GR (graphing calculator) to find a vertex with CALC → minimum/maximum.</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Flipping the inequality sign wrongly: 6 − 2x ≥ 0 gives x ≤ 3 (dividing by a negative number flips the sign).</li>
<li>Bracket mix-ups: [ ] means the end number is included, ⟨ ⟩ means not included. An arrow (→ or ←) always gets ⟨ or ⟩.</li>
<li>Forgetting that a minus sign in front of the root turns the range around: 16 − √x gives ⟨←, 16], not [16, →⟩.</li>
<li>Writing the range of 1/x² as [0, →⟩: 0 itself is never reached, so it is ⟨0, →⟩.</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"What is the domain of √(x − 5)?" (x − 5 ≥ 0, so [5, →⟩.)</li>
<li>"What is the range of 4 + √x?" ([4, →⟩, because √x is never negative.)</li>
<li>"Why can't 3 + 12/x ever equal 3?" (Then 12/x would have to be 0, which never happens.)</li>
<li>"What is the range of the parabola y = x² − 2x − 8?" (Vertex (1, −9), opens upward, so [−9, →⟩.)</li>
</ul></div>
`
});
