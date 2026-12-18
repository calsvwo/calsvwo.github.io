// Chapter 3, section 3.6 Mixed exercises, Research exercises, Learning goals achieved? – textbook pages 122–125
var GROUP = "Chapter 3 – Functions and graphs";

window.PAGES.push({
  id: "p122", order: 122, book: 122, group: GROUP,
  title: "3.6 Mixed exercises 42–45",
  img: "images/p122.jpg",
  html: `
<h2>3.6 Mixed exercises <span class="nl">Gemengde opdrachten</span></h2>

<div class="exercise"><div class="qhead">42</div>
<p>The function f(x) = <span class="frac"><span>8 − 2<sup>x</sup></span><span>1 + 2<sup>x</sup></span></span> is given.</p>
<p>a. Why does the graph of this function have no vertical asymptote <span class="nl">verticale asymptoot</span>?<br>
b. Plot and sketch the graph of f.<br>
c. Which horizontal asymptotes <span class="nl">horizontale asymptoten</span> does the graph of f have?<br>
d. Give the range <span class="nl">bereik</span> of this function.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a.</b> A vertical asymptote happens where the denominator becomes 0. But 2<sup>x</sup> &gt; 0 for every x, so 1 + 2<sup>x</sup> &gt; 1 and is never 0. So there is no vertical asymptote.</p>
<p><b>b.</b> On the GR (graphing calculator): Y1 = (8 − 2^X)/(1 + 2^X), window for example x from −10 to 10, y from −3 to 10. The graph falls from just under 8 on the left to just above −1 on the right. Some points: f(0) = 7/2 = 3.5, f(3) = 0/9 = 0 (zero at x = 3), f(1) = 6/3 = 2.</p>
<p><b>c.</b> <span class="calc">x → −∞: 2^x → 0, so f(x) → 8/1 = 8
x → ∞:  divide top and bottom by 2^x:
        f(x) = (8/2^x − 1)/(1/2^x + 1) → (0 − 1)/(0 + 1) = −1</span>
Horizontal asymptotes: <b>y = 8</b> (on the left) and <b>y = −1</b> (on the right).</p>
<p><b>d.</b> The graph is decreasing and stays strictly between the two asymptotes (you can also write f(x) = −1 + 9/(1 + 2<sup>x</sup>)). So <b>B<sub>f</sub> = ⟨−1, 8⟩</b>.</p>
</div></details></div>

<div class="exercise"><div class="qhead">43</div>
<p>The function f(x) = 2 − <span class="frac"><span>3</span><span>x + 1</span></span> is given.</p>
<p>a. Plot and sketch the graph of f.<br>
b. Give the domain <span class="nl">domein</span> and the range of f.<br>
c. Calculate exactly the coordinates of the intersection points <span class="nl">snijpunten</span> of the graph of f with the line y = −3x − 1.<br>
d. Calculate the coordinates of the intersection points of the graph of f and the parabola y = x² + x − 12.<br>
e. The graph of f is multiplied by −3 with respect to the x-axis <span class="nl">ten opzichte van de x-as vermenigvuldigd</span> and then shifted 12 down. Give the formula <span class="nl">functievoorschrift</span> g(x) of the image graph <span class="nl">beeldgrafiek</span>.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a.</b> GR: Y1 = 2 − 3/(X + 1). It is a hyperbola with vertical asymptote x = −1 and horizontal asymptote y = 2. Points: f(0) = −1, f(2) = 1, f(−2) = 5, f(−4) = 3. Right branch lies below y = 2, left branch above y = 2.</p>
<p><b>b.</b> D<sub>f</sub> = ℝ \ {−1} &nbsp; and &nbsp; B<sub>f</sub> = ℝ \ {2}.</p>
<p><b>c.</b> <span class="calc">2 − 3/(x+1) = −3x − 1        multiply by (x + 1)
2(x+1) − 3 = (−3x − 1)(x + 1)
2x − 1 = −3x² − 4x − 1
3x² + 6x = 0
3x(x + 2) = 0
x = 0  ∨  x = −2
x = 0:  y = −3·0 − 1 = −1
x = −2: y = −3·−2 − 1 = 5</span>
Intersection points: <b>(0, −1)</b> and <b>(−2, 5)</b>.</p>
<p><b>d.</b> Not "exact", so use the GR: Y1 = 2 − 3/(X+1), Y2 = X² + X − 12, then <i>calc → intersect</i> three times.
<span class="calc">x ≈ −4.39  y ≈ 2.88
x ≈ −0.79  y ≈ −12.17
x ≈ 3.18   y ≈ 1.28</span>
Intersection points ≈ (−4.39; 2.88), (−0.79; −12.17) and (3.18; 1.28).</p>
<p><b>e.</b> <span class="calc">×(−3) w.r.t. x-axis: y = −3(2 − 3/(x+1)) = −6 + 9/(x+1)
12 down:              g(x) = −6 + 9/(x+1) − 12
                      g(x) = −18 + 9/(x+1)</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">44</div>
<p>The coordinate system shows the graphs of the functions<br>
f(x) = −x³ + 2x − 1<br>
g(x) = <span class="frac"><span>5x − 14</span><span>2x − 8</span></span><br>
h(x) = √(10 − 2x)<br>
m(x) = 1.5 · 1.3<sup>x</sup></p>
<p class="fig">Figure: four graphs labelled A, B, C, D, x from −3 to 7, y from −3 to 6. A (blue) rises slowly from the left and then faster, through (0, 1.5). B (green) comes down steeply on the left, has a low point at about (−0.8, −2), a high point on the x-axis at about (0.8, 0) and then goes steeply down. C (red) has a dashed vertical asymptote at x = 4: the left part goes through (0, 1.75) and falls steeply near x = 4; a second red branch appears top right of x = 4. D (black) falls from the left through (0, about 3.2) and ends on the x-axis at (5, 0).</p>
<p>a. Which graph belongs to which function?<br>
b. Give the domain and the range of each of the functions.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a.</b> <span class="calc">A = m: exponential, always increasing, m(0) = 1.5
B = f: third-degree, f(0) = −1, f(1) = 0 (top touches x-axis)
C = g: vertical asymptote where 2x − 8 = 0, so x = 4; g(0) = −14/−8 = 1.75
D = h: square-root graph, ends where 10 − 2x = 0, so at (5, 0); h(0) = √10 ≈ 3.16</span></p>
<p><b>b.</b> <span class="calc">f: D_f = ℝ           B_f = ℝ
g: D_g = ℝ \ {4}     B_g = ℝ \ {2.5}   (horizontal asymptote y = 5/2)
h: D_h = ⟨←, 5]      B_h = [0, →⟩
m: D_m = ℝ           B_m = ⟨0, →⟩</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">45</div>
<p>Solve exactly <span class="nl">Los exact op</span>.</p>
<p>a. <span class="frac"><span>9</span><span>−x + 4</span></span> = 6 + x &nbsp;&nbsp;
b. x<sup>6</sup> = 3x³ + 4 &nbsp;&nbsp;
c. √(3x + 16) = 2x − 1 &nbsp;&nbsp;
d. x² − <span class="frac"><span>6</span><span>x²</span></span> = 5</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a.</b> <span class="calc">9 = (6 + x)(−x + 4)
9 = −x² − 2x + 24
x² + 2x − 15 = 0
(x + 5)(x − 3) = 0
x = −5  ∨  x = 3      (both ≠ 4, so both OK)</span></p>
<p><b>b.</b> <span class="calc">put p = x³:  p² = 3p + 4
p² − 3p − 4 = 0
(p − 4)(p + 1) = 0
x³ = 4  ∨  x³ = −1
x = ∛4  ∨  x = −1</span></p>
<p><b>c.</b> <span class="calc">square both sides: 3x + 16 = (2x − 1)² = 4x² − 4x + 1
4x² − 7x − 15 = 0
D = 49 + 240 = 289, √D = 17
x = (7 + 17)/8 = 3  ∨  x = (7 − 17)/8 = −5/4
check x = 3:    √25 = 5 and 2·3 − 1 = 5     OK
check x = −5/4: right side = −3.5 &lt; 0       not OK</span>
So <b>x = 3</b>. (Always check after squaring!)</p>
<p><b>d.</b> <span class="calc">multiply by x²: x⁴ − 6 = 5x²
x⁴ − 5x² − 6 = 0          put p = x²
(p − 6)(p + 1) = 0
x² = 6  ∨  x² = −1 (no solution)
x = √6  ∨  x = −√6</span></p>
</div></details></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>On the right edge of this photo you can see the start of page 123 (Research exercises 46 and 47). That part is translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p123", order: 123, book: 123, group: GROUP,
  title: "3.6 Research exercises 46–47",
  img: "images/p123.jpg",
  html: `
<h2>Research exercises <span class="nl">Onderzoeksopdrachten</span></h2>
<p class="margin-note"><span class="nl">hint icon</span> On page 302 there are hints for the research exercise(s). Only use a hint if you don't know how to start an exercise.</p>

<div class="exercise"><div class="qhead">46</div>
<p>In a square of 10 by 10 cm, a coloured cross is drawn. Each arm of this cross is x cm long.<br>
The total area of the red parts depends on the value of x. The same is true for the total area of the yellow parts.<br>
Investigate algebraically whether there is a value of x for which the total area of the red parts is equal to the total area of the yellow parts.</p>
<p class="fig">Figure: a yellow square of 10 cm by 10 cm with a red cross. The four red arms run from the edges of the square to a small yellow square in the middle; each arm has length x. The four yellow corner squares are x by x.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>The width of each arm equals the side of the middle square: 10 − 2x (because x + middle + x = 10). So 0 &lt; x &lt; 5.</p>
<span class="calc">red area   = 4 · x · (10 − 2x) = 40x − 8x²
yellow     = 100 − red = 100 − 40x + 8x²
red = yellow:  40x − 8x² = 50     (half of 100)
8x² − 40x + 50 = 0
4x² − 20x + 25 = 0
(2x − 5)² = 0
x = 2.5</span>
<p>Yes: exactly one value, <b>x = 2.5</b>. Check: red = 4 · 2.5 · 5 = 50 cm², yellow = 4 · 2.5² + 5² = 25 + 25 = 50 cm². (Bonus insight: 40x − 8x² has its maximum 50 at x = 2.5, so the red part can never be larger than the yellow part.)</p>
</div></details></div>

<div class="exercise"><div class="qhead">47</div>
<p>This exercise is about third-degree functions <span class="nl">derdegraadsfuncties</span> of the form f(x) = x³ + ax + b.</p>
<p>a. What do you know about the values of a and b if it is given that the graph of f goes through the origin <span class="nl">oorsprong</span>?<br>
b. What do you know about the values of a and b if it is given that the graph of f goes both through the origin and through the point (1, 3)?<br>
c. What do you know about the values of a and b if it is given that the graph of f goes through the origin and has two tops <span class="nl">toppen</span>, like graph B?</p>
<p class="fig">Figure: two graphs through the origin, x from −2 to 3, y from −3 to 4. A (red) is always increasing and steep, through (0, 0) and (1, 3). B (blue) has a high point at about (−1, 2) and a low point at about (1, −2).</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a.</b> f(0) = 0 + 0 + b = b, so <b>b = 0</b>; a can be any number.</p>
<p><b>b.</b> <span class="calc">b = 0 (origin)
f(1) = 1 + a = 3  ⇒  a = 2</span> So f(x) = x³ + 2x (this is graph A).</p>
<p><b>c.</b> b = 0, so f(x) = x³ + ax = x(x² + a). If a ≥ 0, then x² + a = 0 has no other solutions (or only x = 0) and the graph just keeps rising, like A: no tops. If a &lt; 0, the graph crosses the x-axis three times, at x = 0 and x = ±√(−a), so it must go up and down: two tops. So <b>b = 0 and a &lt; 0</b>. (Graph B looks like a = −3: f(x) = x³ − 3x, with tops at (−1, 2) and (1, −2). You can check this on the GR.)</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> these mixed and research exercises combine the whole chapter: asymptotes and range of fractional and exponential functions, solving equations exactly (substitution p = x³ or p = x², squaring a root), and transforming graphs.</p>
<p><b>Common mistakes:</b> forgetting to check solutions after squaring (45c has a false solution); forgetting that 2<sup>x</sup> is never 0 or negative; doing the transformations in 43e in the wrong order (first multiply, then shift).</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Why do you have to check your answers in 45c?" (Squaring can create extra solutions; x = −5/4 makes the right side negative, but a square root is never negative.)</li>
<li>"What does b do in x³ + ax + b?" (It is f(0), where the graph cuts the y-axis.)</li>
<li>"How do you find the horizontal asymptote of (8 − 2<sup>x</sup>)/(1 + 2<sup>x</sup>)?" (Look at very negative x: 2<sup>x</sup> → 0, giving 8; and very large x: the 2<sup>x</sup> terms dominate, giving −1.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p124", order: 124, book: 124, group: GROUP,
  title: "Learning goals achieved? L1–L4",
  img: "images/p124.jpg",
  html: `
<h2>Learning goals achieved? <span class="nl">Leerdoelen bereikt?</span></h2>
<p>This is the book's self-check: each learning goal (with its section number) has one L-exercise. If she can't do it, the arrow points to the extra-practice E-exercises <span class="nl">Extra oefening</span> at the back of the book.</p>

<div class="exercise"><div class="qhead">3.1 &nbsp;<span class="lvl B">L</span> 1</div>
<p><b>You know what is meant by domain and range of a function.</b></p>
<p>The graphs of the functions f and g are given.<br>
a. Read off the domain and the range of f.<br>
b. Read off the domain and the range of g.</p>
<p class="fig">Figure: x from −2 to 8, y from −3 to 4. f (red) starts at the closed endpoint (−1, −2), goes up through the origin and keeps rising slowly (about 3.7 at x = 8). g (blue) is a parabola opening downwards, crossing the x-axis at about 1.5 and 6.5, with its top at about (4, 3.3).</p>
<p class="margin-note">→ exercise E1, E2</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a.</b> D<sub>f</sub> = [−1, →⟩ &nbsp; and &nbsp; B<sub>f</sub> = [−2, →⟩.</p>
<p><b>b.</b> D<sub>g</sub> = ℝ &nbsp; and &nbsp; B<sub>g</sub> = ⟨←, 3.3] (the top reads as about y = 3.3 in the photo; use the top value she reads off the graph in the book).</p>
</div></details></div>

<div class="exercise"><div class="qhead">3.1 &nbsp;<span class="lvl B">L</span> 2</div>
<p><b>You can determine the domain and range of a function.</b></p>
<p>Give the domain and the range of f.<br>
a. f(x) = 10 + 2√(x + 5) &nbsp;&nbsp; b. f(x) = 5 − 2x² &nbsp;&nbsp; c. f(x) = x³ + 2 &nbsp;&nbsp; d. f(x) = <span class="frac"><span>24</span><span>x² + 6</span></span></p>
<p class="margin-note">→ exercise E3, E4</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a.</b> <span class="calc">x + 5 ≥ 0 ⇒ x ≥ −5; the root is ≥ 0, so f(x) ≥ 10
D_f = [−5, →⟩    B_f = [10, →⟩</span></p>
<p><b>b.</b> <span class="calc">mountain parabola with top (0, 5)
D_f = ℝ          B_f = ⟨←, 5]</span></p>
<p><b>c.</b> <span class="calc">D_f = ℝ          B_f = ℝ</span></p>
<p><b>d.</b> <span class="calc">x² + 6 ≥ 6, so 0 &lt; f(x) ≤ 24/6 = 4 (maximum at x = 0)
x → ±∞: f(x) → 0 (never reached)
D_f = ℝ          B_f = ⟨0, 4]</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">3.2 &nbsp;<span class="lvl B">L</span> 3</div>
<p><b>You know what a rational function <span class="nl">gebroken functie</span> is.</b></p>
<p>Which of these functions are rational functions?<br>
f(x) = <span class="frac"><span>x</span><span>2</span></span> + 1 &nbsp;&nbsp;
h(x) = <span class="frac"><span>2</span><span>x² − 9</span></span> &nbsp;&nbsp;
g(x) = <span class="frac"><span>12</span><span>3x + 5</span></span> &nbsp;&nbsp;
k(x) = <span class="frac"><span>4</span><span>x</span></span> − <span class="frac"><span>x</span><span>4</span></span></p>
<p class="margin-note">→ exercise E5</p>
<details class="answer"><summary>Show answer</summary><div>
<p>A rational function has x in the denominator. So <b>g, h and k</b> are rational functions. f is not: x/2 + 1 = ½x + 1 is just a linear function (only the number 2 is in the denominator).</p>
</div></details></div>

<div class="exercise"><div class="qhead">3.2 &nbsp;<span class="lvl B">L</span> 4</div>
<p><b>You can find equations of the asymptotes of a graph.</b></p>
<p>Give an equation of each asymptote of the graph of f.<br>
a. f(x) = 10 − <span class="frac"><span>20</span><span>x + 8</span></span> &nbsp;&nbsp;
b. f(x) = <span class="frac"><span>24</span><span>2x² − 32</span></span> &nbsp;&nbsp;
c. f(x) = 7 − <span class="frac"><span>3</span><span>x − 5</span></span> &nbsp;&nbsp;
d. f(x) = 7 + 3 · 0.6<sup>x</sup></p>
<p class="margin-note">→ exercise E6</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a.</b> vertical: x = −8; horizontal: y = 10.</p>
<p><b>b.</b> <span class="calc">2x² − 32 = 0 ⇒ x² = 16 ⇒ x = 4 ∨ x = −4
x → ±∞: f(x) → 0</span> vertical: x = 4 and x = −4; horizontal: y = 0.</p>
<p><b>c.</b> vertical: x = 5; horizontal: y = 7.</p>
<p><b>d.</b> For large x, 0.6<sup>x</sup> → 0, so horizontal asymptote y = 7. No vertical asymptote.</p>
</div></details></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>A hand covers part of the next page (125) in this photo; nothing on page 124 itself is hidden. Page 125 is translated from its own photo.</p></div>
`
});

window.PAGES.push({
  id: "p125", order: 125, book: 125, group: GROUP,
  title: "Learning goals achieved? L5–L8",
  img: "images/p125.jpg",
  html: `
<div class="exercise"><div class="qhead">3.3 &nbsp;<span class="lvl B">L</span> 5</div>
<p><b>You know the names of a number of types of functions.</b></p>
<p>Write down for each function what type of function it is.<br>
a. f(x) = 2x² − 5x + 7 &nbsp;&nbsp; b. g(x) = <span class="frac"><span>45</span><span>1 − 5x</span></span> &nbsp;&nbsp; c. h(x) = 13 &nbsp;&nbsp; d. k(x) = 3 · 0.7<sup>x</sup></p>
<p class="margin-note">→ exercise E7, E8</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a. quadratic function <span class="nl">kwadratische functie</span> (a polynomial function of degree 2)<br>
b. rational function <span class="nl">gebroken functie</span><br>
c. constant function <span class="nl">constante functie</span><br>
d. exponential function <span class="nl">exponentiële functie</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">3.3 &nbsp;<span class="lvl B">L</span> 6</div>
<p><b>You know what polynomial functions <span class="nl">veeltermfuncties</span> are and what the degree <span class="nl">graad</span> of a polynomial function is.</b></p>
<p>For each function, state whether it is a polynomial function and, if so, give the degree of that polynomial function.<br>
f(x) = (2x − 3)(3x − 2) &nbsp;&nbsp; h(x) = 2x²(√x − 1)<br>
g(x) = −7x³ + 2x<sup>5</sup> &nbsp;&nbsp; k(x) = (1 − 2x²)(1 + 3x²)</p>
<p class="margin-note">→ exercise E9, E10</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">f(x) = 6x² − 4x − 9x + 6 = 6x² − 13x + 6     polynomial, degree 2
g(x) = 2x⁵ − 7x³                              polynomial, degree 5
h(x) = 2x²√x − 2x²                            NOT a polynomial (contains √x)
k(x) = 1 + 3x² − 2x² − 6x⁴ = −6x⁴ + x² + 1    polynomial, degree 4</span>
</div></details></div>

<div class="exercise"><div class="qhead">3.4 &nbsp;<span class="lvl B">L</span> 7</div>
<p><b>You can set up the formula when you shift the graph or multiply it with respect to the x-axis.</b></p>
<p>The functions f(x) = 1 + √x and g(x) = 2 · 1.5<sup>x</sup> are given. Give the formula of the image graphs of f and g in the following cases.<br>
a. The graph is shifted 3 to the left and then multiplied by −2 with respect to the x-axis.<br>
b. The graph is multiplied by −2 with respect to the x-axis and then shifted 3 up.<br>
c. The graph is shifted 3 up and then multiplied by −2 with respect to the x-axis.</p>
<p class="margin-note">→ exercise E11, E12</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Rules: 3 to the left: replace x by (x + 3). Multiply w.r.t. x-axis by −2: multiply the whole formula by −2. 3 up: add 3.</p>
<p><b>a.</b> <span class="calc">f: 1 + √(x+3)  →  y = −2 − 2√(x + 3)
g: 2·1.5^(x+3) →  y = −4 · 1.5^(x + 3)</span></p>
<p><b>b.</b> <span class="calc">f: −2 − 2√x    →  y = 1 − 2√x
g: −4·1.5^x    →  y = −4 · 1.5^x + 3</span></p>
<p><b>c.</b> <span class="calc">f: 4 + √x      →  y = −8 − 2√x
g: 2·1.5^x + 3 →  y = −4 · 1.5^x − 6</span></p>
<p>Compare b and c: the same two steps in a different order give a different answer.</p>
</div></details></div>

<div class="exercise"><div class="qhead">3.5 &nbsp;<span class="lvl B">L</span> 8</div>
<p><b>You can tell from the wording of the question whether you may solve an equation with your calculator.</b></p>
<p>a. Solve exactly <span class="frac"><span>2x − 5</span><span>x + 3</span></span> = x − 7.<br>
b. Solve <span class="frac"><span>2x − 5</span><span>x + 3</span></span> = x² − 4.<br>
c. Solve algebraically <span class="nl">algebraïsch</span> <span class="frac"><span>2x − 5</span><span>x + 3</span></span> = 6 − x and give an approximation in two decimals.</p>
<p class="margin-note">→ exercise E13, E14, E15, E16</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a.</b> "Exactly": no GR. <span class="calc">2x − 5 = (x − 7)(x + 3) = x² − 4x − 21
x² − 6x − 16 = 0
(x − 8)(x + 2) = 0
x = 8  ∨  x = −2     (both ≠ −3)</span></p>
<p><b>b.</b> Just "solve": the GR is allowed. Y1 = (2X − 5)/(X + 3), Y2 = X² − 4, <i>calc → intersect</i> (three intersection points, use a wide window, e.g. x from −6 to 4, y from −10 to 20):
<span class="calc">x ≈ −4.05  ∨  x ≈ −0.89  ∨  x ≈ 1.94</span></p>
<p><b>c.</b> "Algebraically": work it out by hand, only use the calculator at the end for the decimals.
<span class="calc">2x − 5 = (6 − x)(x + 3) = −x² + 3x + 18
x² − x − 23 = 0
D = 1 + 92 = 93
x = (1 + √93)/2 ≈ 5.32  ∨  x = (1 − √93)/2 ≈ −4.32</span></p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> the "Leerdoelen bereikt?" pages are a checklist for the test. Each L-exercise covers one learning goal of Chapter 3. If she gets one wrong, she should do the E-exercises the arrow points to.</p>
<p><b>Common mistakes:</b> calling x/2 + 1 a rational function; thinking h(x) = 2x²(√x − 1) is a polynomial; swapping the order of transformations in L7; using the GR when the question says "exact" or "algebraically" (L8).</p>
<p><b>Ask her:</b></p>
<ul>
<li>"What do 'los exact op', 'los algebraïsch op' and just 'los op' each mean for using your calculator?" (Exact: no GR, exact answer. Algebraically: work by hand, calculator only for rounding at the end. Just "los op": the GR may be used.)</li>
<li>"What is the range of 24/(x² + 6)?" (⟨0, 4]: the largest value 4 at x = 0, and it gets close to 0 but never reaches it.)</li>
<li>"What is the degree of (1 − 2x²)(1 + 3x²)?" (4, because −2x² · 3x² = −6x⁴.)</li>
</ul></div>
`
});
