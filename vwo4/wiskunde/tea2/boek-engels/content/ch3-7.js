// Chapter 3 – Summary of learning goals / Extra practice (Samenvatting leerdoelen | Extra oefening) – textbook pages 126–129
var GROUP = "Chapter 3 – Functions and graphs";

window.PAGES.push({
  id: "p126", order: 126, book: 126, group: GROUP,
  title: "Summary of learning goals: domain and range, E1–E2",
  img: "images/p126.jpg",
  html: `
<h2>Summary of learning goals | Extra practice <span class="nl">Samenvatting leerdoelen | Extra oefening</span></h2>

<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You know what is meant by the domain and range of a function.</b></p>
<p>All values of <i>x</i> for which the function value <i>f</i>(<i>x</i>) exists together form the <b class="term">domain</b> <span class="nl">domein</span> of that function. All the function values together form the <b class="term">range</b> <span class="nl">bereik</span>.</p>
<p>If there are no restrictions on the domain or the range, you write this as ℝ, the symbol for the <b class="term">real numbers</b> <span class="nl">reële getallen</span>. ℝ contains all the numbers on the number line.</p></div>

<div class="example"><div class="box-title">Example <span class="nl">Voorbeeld</span></div>
<p>Given is the graph of the function <i>f</i>(<i>x</i>) = 2 − √(5 − <i>x</i>).</p>
<p class="fig">Figure: a coordinate grid (x from −4 to 6, y from −3 to 3). The red graph of <i>f</i> comes in from the bottom left, rises slowly and ends at the point (5, 2). The x-axis part up to 5 is marked "domein" and the y-axis part up to 2 is marked "bereik".</p>
<p>The domain is ⟨←, 5].<br>The range is ⟨←, 2].</p></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E1</div>
<p>For which of these functions is the domain ℝ?</p>
<p><i>f</i>(<i>x</i>) = 15 · 0,9<sup><i>x</i></sup> &nbsp;&nbsp; <i>h</i>(<i>x</i>) = √(10 + <i>x</i><sup>2</sup>)<br>
<i>g</i>(<i>x</i>) = <i>x</i><sup>3</sup> + 7 &nbsp;&nbsp; <i>k</i>(<i>x</i>) = <span class="frac"><span>12</span><span>2<i>x</i> − 3</span></span> + 5</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">f: you can raise 0,9 to any power      ⇒ D = ℝ
g: you can cube any number               ⇒ D = ℝ
h: 10 + x² ≥ 10 > 0, never negative      ⇒ D = ℝ
k: denominator 2x − 3 = 0 when x = 1,5   ⇒ x = 1,5 is not allowed</span>
<p>The domain is ℝ for <b>f, g and h</b> (not for k: D<sub>k</sub> is all numbers except 1,5).</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E2</div>
<p>For which of the functions from exercise E1 is the range <em>not</em> equal to ℝ? Explain why.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">f: 0,9^x is always > 0, so 15 · 0,9^x > 0       ⇒ B_f = ⟨0, →⟩
g: x³ takes every value, so x³ + 7 does too     ⇒ B_g = ℝ
h: smallest value at x = 0: √10                 ⇒ B_h = [√10, →⟩
k: the fraction 12/(2x − 3) can never be 0,
   so k(x) can never be 5                       ⇒ B_k = all numbers except 5</span>
<p>The range is not ℝ for <b>f, h and k</b>. Only g has range ℝ.</p></div></details></div>

<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You can determine the domain and range of a function.</b></p>
<p>Look carefully at the characteristics of the different kinds of functions and, if necessary, make a plot or sketch of the graph.</p></div>

<div class="example"><div class="box-title">Example 1 <span class="nl">Voorbeeld 1</span></div>
<p>Give the domain and the range of the function <i>f</i>(<i>x</i>) = −4 + √(<i>x</i> + 2).</p>
<p><b>Solution</b> <span class="nl">Oplossing</span></p>
<p>It must hold that <i>x</i> + 2 ≥ 0, so <i>x</i> ≥ −2.<br>
The domain is [−2, →⟩.<br>
The smallest function value is <i>f</i>(−2) = −4 + √0 = −4.<br>
The range is [−4, →⟩.</p></div>

<div class="example"><div class="box-title">Example 2 <span class="nl">Voorbeeld 2</span></div>
<p>Give the domain and range of the function <i>g</i>(<i>x</i>) = 5 − ½<i>x</i><sup>2</sup>.</p>
<p><b>Solution</b> <span class="nl">Oplossing</span></p>
<p>You can fill in any value for <i>x</i>, so the domain is ℝ.<br>
½<i>x</i><sup>2</sup> is always greater than or equal to 0, so the range is ⟨←, 5].</p></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>On the right edge of the photo you can see the start of page 127 (E3, E4, E5). Those are translated on the next page.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> domain = which x-values you may put in; range = which y-values come out. ℝ means "all numbers". Three things restrict the domain: a square root (inside must be ≥ 0), a fraction (denominator not 0) — and nothing else at this level.</p>
<p><b>Watch out for:</b> forgetting that exponential functions like 15 · 0,9<sup>x</sup> never reach 0 (range ⟨0, →⟩, round bracket at 0), and mixing up square [ ] (end point included) and angle ⟨ ⟩ (not included) brackets.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"What is the domain of √(x − 3)?" ([3, →⟩)</li>
<li>"Can 1/x ever be 0?" (No, so the range of 1/x is all numbers except 0.)</li>
<li>"What is the range of 5 − x²?" (⟨←, 5], because x² ≥ 0.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p127", order: 127, book: 127, group: GROUP,
  title: "Summary: rational functions and asymptotes, E3–E5",
  img: "images/p127.jpg",
  html: `
<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E3</div>
<p>Given is the function <i>f</i>(<i>x</i>) = 200 − 50 · 0,8<sup><i>x</i></sup>.</p>
<p><b>a</b> Can you fill in any value for <i>x</i>? So what is the domain?</p>
<p><b>b</b> Explain why there can be no function values greater than or equal to 200, and give the range.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Yes, 0,8<sup>x</sup> exists for every x. D<sub>f</sub> = ℝ.</p>
<p><b>b</b></p>
<span class="calc">0,8^x > 0 for every x  ⇒  50 · 0,8^x > 0
⇒ 200 − (something positive) < 200
For large negative x, 0,8^x becomes huge, so f(x) goes to −∞.
For large positive x, 0,8^x → 0, so f(x) → 200 (never reached).</span>
<p>B<sub>f</sub> = ⟨←, 200⟩.</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E4</div>
<p>Give the domain and the range of <i>f</i>.</p>
<p><b>a</b> <i>f</i>(<i>x</i>) = −1 + 2√(<i>x</i> + 6) &nbsp;&nbsp; <b>c</b> <i>f</i>(<i>x</i>) = 3√(10 − 5<i>x</i>) + 7<br>
<b>b</b> <i>f</i>(<i>x</i>) = 5 − 10 · 1,3<sup><i>x</i></sup> &nbsp;&nbsp; <b>d</b> <i>f</i>(<i>x</i>) = 3 + 1½(<i>x</i> − 7)<sup>4</sup></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  x + 6 ≥ 0 ⇒ x ≥ −6;  f(−6) = −1 + 2·0 = −1
   D_f = [−6, →⟩   B_f = [−1, →⟩
b  1,3^x exists for all x and 10 · 1,3^x > 0, so f(x) < 5
   D_f = ℝ   B_f = ⟨←, 5⟩
c  10 − 5x ≥ 0 ⇒ 5x ≤ 10 ⇒ x ≤ 2;  f(2) = 3·0 + 7 = 7
   D_f = ⟨←, 2]   B_f = [7, →⟩
d  any x allowed; (x − 7)⁴ ≥ 0, smallest value f(7) = 3
   D_f = ℝ   B_f = [3, →⟩</span></div></details></div>

<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You know what a rational function is.</b></p>
<p>In <b class="term">rational functions</b> <span class="nl">gebroken functies</span> (literally "broken" functions, i.e. fractions) the variable appears in the <b class="term">denominator</b> <span class="nl">noemer</span>.</p></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E5</div>
<p>Which of the functions are rational functions?</p>
<p><i>f</i>(<i>x</i>) = <span class="frac"><span><i>x</i></span><span>7</span></span> + <i>x</i><sup>2</sup> &nbsp;&nbsp;
<i>g</i>(<i>x</i>) = <span class="frac"><span><i>x</i></span><span><i>x</i> + 5</span></span> &nbsp;&nbsp;
<i>h</i>(<i>x</i>) = <span class="frac"><span>2<i>x</i> + 5</span><span><i>x</i><sup>2</sup> + 9</span></span> &nbsp;&nbsp;
<i>k</i>(<i>x</i>) = <span class="frac"><span><i>x</i> + 1</span><span>1½</span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>g and h</b> are rational functions: x is in the denominator. In f and k the denominator is just a number (7 and 1½), so they are not rational functions (f is quadratic, k is linear).</p></div></details></div>

<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You can find equations of the asymptotes of a graph.</b></p>
<p>For rational functions the graph has a <b class="term">vertical asymptote</b> <span class="nl">verticale asymptoot</span> at the value of <i>x</i> for which the denominator equals 0.</p>
<p>The graph of a function has a <b class="term">horizontal asymptote</b> <span class="nl">horizontale asymptoot</span> if the function values, for values of <i>x</i> far away from 0, approach a certain value.</p></div>

<div class="example"><div class="box-title">Example 1 <span class="nl">Voorbeeld 1</span></div>
<p>Which asymptotes does the graph of the function <i>f</i>(<i>x</i>) = −7 + <span class="frac"><span>28</span><span>3<i>x</i> − 15</span></span> have?</p>
<p><b>Solution</b></p>
<p>The denominator of the fraction in <i>f</i>(<i>x</i>) equals 0 if 3<i>x</i> − 15 = 0, so if <i>x</i> = 5.<br>
The vertical asymptote is <i>x</i> = 5.<br>
For values of <i>x</i> far from 0, the function value gets closer and closer to −7.<br>
The horizontal asymptote is <i>y</i> = −7.</p></div>

<div class="example"><div class="box-title">Example 2 <span class="nl">Voorbeeld 2</span></div>
<p>Which asymptotes does the graph of the function <i>g</i>(<i>x</i>) = 40 − 15 · 0,8<sup><i>x</i></sup> have?</p>
<p><b>Solution</b></p>
<p>The domain is ℝ, so there is no vertical asymptote.<br>
For larger and larger positive values of <i>x</i>, the result of the second term approaches 0, so the function value gets closer and closer to 40.<br>
The horizontal asymptote is <i>y</i> = 40.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> an asymptote is a line the graph gets closer and closer to but never reaches. Vertical: where the denominator is 0. Horizontal: the number the function "settles down to" far to the left/right — usually the loose number in front (−7 in Example 1, 40 in Example 2), because the fraction or the exponential part shrinks to 0.</p>
<p><b>Watch out for:</b> calling a function "rational" just because there is a fraction sign: x/7 is not rational, because the denominator is a plain number.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Asymptotes of y = 3 + 2/(x − 4)?" (x = 4 and y = 3.)</li>
<li>"Why does 200 − 50 · 0,8<sup>x</sup> never reach 200?" (Because 50 · 0,8<sup>x</sup> is always a bit more than 0.)</li>
<li>"Is (x + 1)/2 a rational function?" (No, x is not in the denominator.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p128", order: 128, book: 128, group: GROUP,
  title: "Summary: kinds of functions, E6–E8",
  img: "images/p128.jpg",
  html: `
<h2>Summary of learning goals | Extra practice <span class="nl">Samenvatting leerdoelen | Extra oefening</span></h2>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E6</div>
<p>Give equations of the asymptotes of each function.</p>
<p><b>a</b> <i>f</i>(<i>x</i>) = 4 + <span class="frac"><span>5</span><span><i>x</i> − 2</span></span> &nbsp;&nbsp;
<b>c</b> <i>h</i>(<i>x</i>) = <span class="frac"><span>12</span><span><i>x</i><sup>2</sup> + 9</span></span><br>
<b>b</b> <i>g</i>(<i>x</i>) = 18 − <span class="frac"><span>6</span><span>7<i>x</i> + 14</span></span> &nbsp;&nbsp;
<b>d</b> <i>k</i>(<i>x</i>) = 200 − 8 · 0,7<sup><i>x</i></sup></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  x − 2 = 0 ⇒ x = 2;  fraction → 0 far from 0
   vertical asymptote x = 2, horizontal asymptote y = 4
b  7x + 14 = 0 ⇒ 7x = −14 ⇒ x = −2
   vertical asymptote x = −2, horizontal asymptote y = 18
c  x² + 9 ≥ 9, never 0 ⇒ no vertical asymptote
   for large x the fraction → 0 ⇒ horizontal asymptote y = 0
d  domain ℝ ⇒ no vertical asymptote
   for large positive x: 0,7^x → 0 ⇒ horizontal asymptote y = 200</span></div></details></div>

<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You know the names of a number of kinds of functions.</b></p>
<table>
<tr><th>Kind of function</th><th>Formula / description</th></tr>
<tr><td><b class="term">constant functions</b> <span class="nl">constante functies</span></td><td><i>f</i>(<i>x</i>) = <i>a</i>. The graph is a horizontal line.</td></tr>
<tr><td><b class="term">linear functions</b> <span class="nl">lineaire functies</span></td><td><i>f</i>(<i>x</i>) = <i>ax</i> + <i>b</i> (<i>a</i> ≠ 0). Here <i>a</i> is the slope <span class="nl">hellingsgetal</span> or gradient <span class="nl">richtingscoëfficiënt</span> and <i>b</i> is the starting value <span class="nl">startgetal</span>. The graph is a straight line.</td></tr>
<tr><td><b class="term">quadratic functions</b> <span class="nl">kwadratische functies</span></td><td><i>f</i>(<i>x</i>) = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> (<i>a</i> ≠ 0). The graph is a parabola <span class="nl">parabool</span>.</td></tr>
<tr><td><b class="term">power functions</b> <span class="nl">machtsfuncties</span></td><td><i>f</i>(<i>x</i>) = <i>x</i><sup><i>n</i></sup></td></tr>
<tr><td><b class="term">root functions</b> <span class="nl">wortelfuncties</span></td><td>the variable appears under the root sign <span class="nl">wortelteken</span>, for example <i>f</i>(<i>x</i>) = <i>a</i> + √(<i>bx</i> + <i>c</i>)</td></tr>
<tr><td><b class="term">rational functions</b> <span class="nl">gebroken functies</span></td><td>the variable appears in the denominator, for example <i>f</i>(<i>x</i>) = <span class="frac"><span><i>a</i></span><span><i>bx</i> + <i>c</i></span></span></td></tr>
<tr><td><b class="term">exponential functions</b> <span class="nl">exponentiële functies</span></td><td><i>f</i>(<i>x</i>) = <i>b</i> · <i>g</i><sup><i>x</i></sup></td></tr>
</table></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E7</div>
<p>Write down for each function what kind of function it is.</p>
<p><i>f</i>(<i>x</i>) = 4 + √(3<i>x</i> − 5) &nbsp;&nbsp; <i>k</i>(<i>x</i>) = 12<sup>2</sup><br>
<i>g</i>(<i>x</i>) = 7½<i>x</i> + 4 &nbsp;&nbsp; <i>m</i>(<i>x</i>) = 7 − 3<i>x</i> − 4<i>x</i><sup>2</sup><br>
<i>h</i>(<i>x</i>) = 18 − <span class="frac"><span>6</span><span>7<i>x</i> + 14</span></span> &nbsp;&nbsp; <i>n</i>(<i>x</i>) = 80 − 8 · 0,7<sup><i>x</i></sup></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">f: x under the root sign      ⇒ root function
g: of the form ax + b         ⇒ linear function
h: x in the denominator       ⇒ rational function
k: 12² = 144, no x at all     ⇒ constant function
m: highest power x²           ⇒ quadratic function
n: x in the exponent          ⇒ exponential function</span></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E8</div>
<p>For each graph, indicate which kind of function it belongs to.</p>
<p class="fig">Figure: one set of axes with several graphs, numbered: 1 (orange) a straight slanted line; 2 (blue) a curve that starts at a point on the x-axis and rises ever more slowly; 3 (dark green) a horizontal line; 4 (green) a U-shaped curve through the origin; 5 (red, two branches) one branch coming from the left that drops steeply down along a vertical line, and one branch at the top right that falls and flattens out — two halves of one curve with a vertical and a horizontal asymptote.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">1  straight slanted line              ⇒ linear function
2  starts at an end point, half curve ⇒ root function
3  horizontal line                    ⇒ constant function
4  parabola                           ⇒ quadratic function
5  two branches with asymptotes       ⇒ rational function</span></div></details></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>On the right edge of the photo you can see the start of page 129. It is translated on the next page.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> she should recognise a function type at a glance, both from the formula and from the graph. Where is the x? In the exponent = exponential; under a root = root function; in the denominator = rational; highest power x² = quadratic; just x = linear; no x = constant.</p>
<p><b>Watch out for:</b> k(x) = 12² looks quadratic but has no x, so it is constant. And 0,7<sup>x</sup> (x up top) is exponential, while x<sup>3</sup> (x down below) is a power function.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"What kind of function is 3 · 2<sup>x</sup>? And x<sup>2</sup>?" (Exponential; quadratic / power function.)</li>
<li>"How do you recognise a root function's graph?" (It starts at an end point and bends; it doesn't continue to the other side.)</li>
<li>"Vertical asymptote of 6/(7x + 14)?" (x = −2.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p129", order: 129, book: 129, group: GROUP,
  title: "Summary: polynomial functions and degree, E9–E10",
  img: "images/p129.jpg",
  html: `
<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You know what polynomial functions are and what the degree of a polynomial function is.</b></p>
<p>Linear functions are also called <b class="term">first-degree functions</b> <span class="nl">eerstegraadsfuncties</span>. Another name for quadratic functions is <b class="term">second-degree functions</b> <span class="nl">tweedegraadsfuncties</span>.</p>
<p>If <i>x</i><sup>3</sup> is the highest power in a function, you speak of a <b class="term">third-degree function</b> <span class="nl">derdegraadsfunctie</span>, and so on.</p>
<p><b class="term">Polynomial functions</b> <span class="nl">veeltermfuncties</span> are functions of the form <i>f</i>(<i>x</i>) = <i>a</i><sub>0</sub> + <i>a</i><sub>1</sub><i>x</i> + <i>a</i><sub>2</sub><i>x</i><sup>2</sup> + … + <i>a</i><sub><i>n</i></sub><i>x</i><sup><i>n</i></sup>. Here all exponents are positive whole numbers. The highest power in a polynomial function is the <b class="term">degree</b> <span class="nl">graad</span> of that function.</p></div>

<div class="example"><div class="box-title">Example 1 <span class="nl">Voorbeeld 1</span></div>
<p>Which functions are polynomial functions?<br>
<i>f</i>(<i>x</i>) = <i>x</i> + √<i>x</i>, <i>g</i>(<i>x</i>) = <i>x</i>(<i>x</i> − 3) and <i>h</i>(<i>x</i>) = 3(5 − <i>x</i>)</p>
<p><b>Solution</b></p>
<p><i>f</i>(<i>x</i>) = <i>x</i> + <i>x</i><sup>½</sup> is not a polynomial function.<br>
<i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup> − 3<i>x</i> is a polynomial function.<br>
<i>h</i>(<i>x</i>) = 15 − 3<i>x</i> is a polynomial function.</p></div>

<div class="example"><div class="box-title">Example 2 <span class="nl">Voorbeeld 2</span></div>
<p>Show that the function <i>h</i>(<i>x</i>) = <i>x</i><sup>2</sup>(2<i>x</i> − 1)(1 − <i>x</i>) is a polynomial function and give the degree of this function.</p>
<p><b>Solution</b></p>
<span class="calc">h(x) = x²(2x − 2x² − 1 + x)
h(x) = x²(−2x² + 3x − 1)
h(x) = −2x⁴ + 3x³ − x²</span>
<p>The degree is 4.</p></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E9</div>
<p>Are these functions polynomial functions? Explain your answer.</p>
<p><i>f</i>(<i>x</i>) = 1½<i>x</i> − <i>x</i><sup>2</sup><br><i>g</i>(<i>x</i>) = 3<i>x</i><sup>3</sup> − 2√<i>x</i></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>f</b> is a polynomial function: the exponents are 1 and 2, both positive whole numbers (1½ is only a coefficient, that's allowed). It is a second-degree function.</p>
<p><b>g</b> is not a polynomial function: √<i>x</i> = <i>x</i><sup>½</sup>, and ½ is not a whole number.</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> E10</div>
<p>Write each formula as a polynomial function and give the degree of <i>f</i>.</p>
<p><b>a</b> <i>f</i>(<i>x</i>) = <i>x</i>(<i>x</i> − 3)(<i>x</i> − 5)<br>
<b>b</b> <i>f</i>(<i>x</i>) = 12<br>
<b>c</b> <i>f</i>(<i>x</i>) = (5 − 2<i>x</i>)(3 − 4<i>x</i>)<br>
<b>d</b> <i>f</i>(<i>x</i>) = (2<i>x</i><sup>4</sup>)<sup>3</sup></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  (x − 3)(x − 5) = x² − 5x − 3x + 15 = x² − 8x + 15
   f(x) = x(x² − 8x + 15) = x³ − 8x² + 15x      degree 3
b  f(x) = 12  (= 12x⁰)                           degree 0
c  (5 − 2x)(3 − 4x) = 15 − 20x − 6x + 8x²
   f(x) = 8x² − 26x + 15                         degree 2
d  (2x⁴)³ = 2³ · x⁴·³ = 8x¹²                     degree 12</span></div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> a polynomial <span class="nl">veelterm</span> is a sum of terms "number × x to a whole power". To find the degree, first multiply out all brackets, then look for the highest power of x.</p>
<p><b>Watch out for:</b> roots (√x = x<sup>½</sup>) and x in a denominator make it NOT a polynomial. In E10d, (x<sup>4</sup>)<sup>3</sup> = x<sup>12</sup> (multiply the powers, don't add them) and don't forget 2<sup>3</sup> = 8. A constant like 12 has degree 0.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"What is the degree of (x² + 1)(x³ − 2)?" (5, because x² · x³ = x⁵.)</li>
<li>"Is 4x³ + 1/x a polynomial?" (No, 1/x = x<sup>−1</sup>, a negative power.)</li>
<li>"Another name for a quadratic function?" (Second-degree function, tweedegraadsfunctie.)</li>
</ul></div>
`
});
