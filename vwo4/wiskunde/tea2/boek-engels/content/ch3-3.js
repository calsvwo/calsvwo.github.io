// Chapter 3, section 3.3 Soorten functies (Types of functions) – textbook pages 110–113
var GROUP = "Chapter 3 – Functions and graphs";

window.PAGES.push({
  id: "p110", order: 110, book: 110, group: GROUP,
  title: "3.3 Types of functions – overview, exercise 18",
  img: "images/p110.jpg",
  html: `
<h2>3.3 Types of functions <span class="nl">Soorten functies</span></h2>

<div class="learn"><div class="box-title">You will learn</div>
<ul>
<li>the names of a number of types of functions</li>
<li>what polynomial functions <span class="nl">veeltermfuncties</span> are and what the degree <span class="nl">graad</span> of a polynomial function is</li>
</ul>
<p><b>Learning routes</b> <span class="nl">Leerroutes</span></p>
<table><tr><th>Route</th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>18 – 19 – O20 – 20 – 21 – 22 – L5 – L6</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>18 – 19 – 20 – 21 – 22 – 23 – L5 – L6</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>18 – 20 – 21 – 23 – U5 – U6 – L5 – L6</td></tr></table>
</div>

<div class="text-box"><div class="box-title">Opening question</div>
<p>Which types of functions do you recognise from their graphs?</p>
<p class="fig">Figure: a grid with x from −9 to 3 and y from −3 to 6, showing six graphs: <b>k</b> (black) – a mountain-shaped parabola, crossing the x-axis at about x = −8 and x = −4, top at about (−6, 4); <b>n</b> (orange) – a horizontal line at about y = 5; <b>h</b> (blue) – a curve that starts at about (−4, 2) and rises more and more slowly to about 4; <b>g</b> (red) – a curve that rises slowly from the left and gets steeper, passing through about (0, 2); <b>f</b> (green) – a steep, U-shaped curve with a flat bottom at the origin; <b>m</b> (grey) – a straight rising line through about (0, −1).</p>
<details class="answer"><summary>Show answer</summary><div>
<p>(Read from the figure – the photo is slightly curved, so the shapes are what counts.)</p>
<ul>
<li>k: parabola ⇒ quadratic function</li>
<li>n: horizontal line ⇒ constant function</li>
<li>h: starts at a point and then rises ever more slowly ⇒ root function</li>
<li>g: always rising, faster and faster, never touches the x-axis ⇒ exponential function</li>
<li>f: very steep U-shape with a flat bottom ⇒ power function (such as x<sup>4</sup>)</li>
<li>m: straight line ⇒ linear function</li>
</ul></div></details>
</div>

<div class="exercise"><div class="qhead">18</div>
<p>The following functions are given.</p>
<table>
<tr><td>f(x) = 3 − x + 2x<sup>2</sup></td><td>g(x) = 4 − √(12 − x)</td></tr>
<tr><td>h(x) = x<sup>4</sup></td><td>k(x) = 13 − 1½x</td></tr>
<tr><td>m(x) = 12 + 3√(3x − 4)</td><td>n(x) = x<sup>3</sup> − 7x + 2</td></tr>
<tr><td>p(x) = −0,2x + 5,5</td><td>q(x) = 12</td></tr>
<tr><td>r(x) = 150 · 0,8<sup>x</sup></td><td>s(x) = x(x − 2)</td></tr>
</table>
<p><b>a</b> Which of these functions are linear functions?</p>
<p><b>b</b> Which other types of functions appear in this exercise?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Linear (form ax + b with a ≠ 0): <b>k</b> (k(x) = −1½x + 13) and <b>p</b> (p(x) = −0,2x + 5,5).<br>
q(x) = 12 is <em>not</em> linear in the book's sense: there a = 0, so it is a constant function.</p>
<p><b>b</b></p>
<ul>
<li>quadratic functions: f (f(x) = 2x<sup>2</sup> − x + 3) and s (s(x) = x<sup>2</sup> − 2x after removing the brackets)</li>
<li>root functions: g and m (the variable is under the square-root sign)</li>
<li>power function: h (h(x) = x<sup>4</sup>)</li>
<li>third-degree function (a polynomial): n</li>
<li>constant function: q</li>
<li>exponential function: r (starting amount 150, growth factor 0,8)</li>
</ul></div></details>
</div>

<div class="summary"><div class="box-title">Theory</div>
<p>So far you have met the following types of functions.</p>
<ul>
<li><b class="term">constant functions</b> <span class="nl">constante functies</span>: f(x) = a. The graph is a horizontal line.</li>
<li><b class="term">linear functions</b> <span class="nl">lineaire functies</span>: f(x) = ax + b (a ≠ 0). Here a is the slope <span class="nl">hellingsgetal</span> or gradient <span class="nl">richtingscoëfficiënt</span> and b is the starting value <span class="nl">startgetal</span>. The graph is a straight line.</li>
<li><b class="term">quadratic functions</b> <span class="nl">kwadratische functies</span>: f(x) = ax<sup>2</sup> + bx + c (a ≠ 0). The graph is a parabola <span class="nl">parabool</span>.</li>
<li><b class="term">power functions</b> <span class="nl">machtsfuncties</span>: f(x) = x<sup>m</sup>.</li>
<li><b class="term">exponential functions</b> <span class="nl">exponentiële functies</span>: f(x) = b · g<sup>x</sup>, where b is the starting amount <span class="nl">beginhoeveelheid</span> and g is the growth factor <span class="nl">groeifactor</span>.</li>
<li><b class="term">root functions</b> <span class="nl">wortelfuncties</span>: the variable appears under the square-root sign, for example f(x) = a + √(bx + c).</li>
<li><b class="term">rational functions</b> <span class="nl">gebroken functies</span> (literally "fraction functions"): the variable appears in the denominator, for example f(x) = <span class="frac"><span>a</span><span>bx + c</span></span>. The graph is a hyperbola <span class="nl">hyperbool</span>.</li>
</ul></div>

<div class="parent"><div class="box-title">For the parent</div>
<p>This page is mostly a "zoo" of function types she has already met. The trick is to recognise the type from the <em>formula</em>: where is the x? In a power (x<sup>2</sup>, x<sup>4</sup>) → quadratic/power/polynomial; in the exponent (0,8<sup>x</sup>) → exponential; under a √ → root function; in the bottom of a fraction → rational (gebroken) function.</p>
</div>
`
});

window.PAGES.push({
  id: "p111", order: 111, book: 111, group: GROUP,
  title: "3.3 Examples, exercise 19, polynomial functions and degree",
  img: "images/p111.jpg",
  html: `
<div class="example"><div class="box-title">Example 1</div>
<p class="fig">Figure: graphs of f, g and h on a grid (x from −2 to 8, y from −1 to 10). f is a falling straight line through (0, 1⅓) and (2, 0); g is a mountain parabola with its top at (3, 8,5), crossing the x-axis at about x = −1,1 and x = 7,1; h is a steep U-shaped curve with its bottom at the origin.</p>
<table>
<tr><td>f(x) = −<span class="frac"><span>2</span><span>3</span></span>x + 1<span class="frac"><span>1</span><span>3</span></span></td><td>linear function</td></tr>
<tr><td>g(x) = −0,5x<sup>2</sup> + 3x + 4</td><td>quadratic function</td></tr>
<tr><td>h(x) = x<sup>4</sup></td><td>power function</td></tr>
</table></div>

<div class="example"><div class="box-title">Example 2</div>
<p class="fig">Figure: graphs of k, m and n on a grid (x from −4 to 6, y from −3 to 8). k is a falling curve that flattens out (through (0, 5)); m starts at (−3, 4) and rises ever more slowly; n is a wavy curve going up, down and up again.</p>
<table>
<tr><td>k(x) = 5 · 0,8<sup>x</sup></td><td>exponential function</td></tr>
<tr><td>m(x) = 4 + √(2x + 6)</td><td>root function</td></tr>
<tr><td>n(x) = x<sup>3</sup> − 5x + 2</td><td>third-degree function <span class="nl">derdegraadsfunctie</span></td></tr>
</table></div>

<div class="exercise"><div class="qhead">19</div>
<p>The functions f(x) = (x − 3)(x + 5), g(x) = (x<sup>2</sup> − 2)(x<sup>2</sup> − 3) and h(x) = 2x<sup>2</sup>(3 − x) + 6(<span class="frac"><span>1</span><span>3</span></span>x<sup>3</sup> − x<sup>2</sup> + 1) are given.</p>
<p>Write the formulas <span class="nl">functievoorschriften</span> of f, g and h without brackets and as short as possible.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">f(x) = (x − 3)(x + 5) = x² + 5x − 3x − 15 = x² + 2x − 15

g(x) = (x² − 2)(x² − 3) = x⁴ − 3x² − 2x² + 6 = x⁴ − 5x² + 6

h(x) = 2x²(3 − x) + 6(⅓x³ − x² + 1)
     = 6x² − 2x³ + 2x³ − 6x² + 6
     = 6</span>
<p>Surprise: h is just the constant function h(x) = 6 (everything else cancels).</p>
</div></details>
</div>

<div class="summary"><div class="box-title">Theory</div>
<p>Linear functions f(x) = ax + b with a ≠ 0 are also called <b class="term">first-degree functions</b> <span class="nl">eerstegraadsfuncties</span>.</p>
<p>Another name for quadratic functions is <b class="term">second-degree functions</b> <span class="nl">tweedegraadsfuncties</span>.</p>
<p>If x<sup>3</sup> is the highest power in a function, you speak of a <b class="term">third-degree function</b> <span class="nl">derdegraadsfunctie</span>, and so on.</p>
<p><b class="term">Polynomial functions</b> <span class="nl">veeltermfuncties</span> are functions of the form<br>
f(x) = a<sub>0</sub> + a<sub>1</sub>x + a<sub>2</sub>x<sup>2</sup> + a<sub>3</sub>x<sup>3</sup> + … + a<sub>n</sub>x<sup>n</sup>. Here n and all the other exponents are positive whole numbers <span class="nl">positieve gehele getallen</span>.</p>
<p>The highest power in a polynomial function is the <b class="term">degree</b> <span class="nl">graad</span> of that function.</p>
<p>A <b class="term">constant function</b> <span class="nl">constante functie</span> f(x) = k has degree 0.</p>
</div>

<div class="example"><div class="box-title">Example</div>
<p>First-degree function: f(x) = 1½x − 12</p>
<p>Second-degree function: g(x) = 3x<sup>2</sup> − 5x + 8</p>
<p>Seventh-degree function: h(x) = −3x<sup>7</sup> + 2x<sup>3</sup> + 4x<sup>2</sup></p>
<p>Constant function: k(x) = 13</p>
</div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> a polynomial (<span class="nl">veelterm</span>, literally "many terms") is a sum of terms like 4x<sup>2</sup>, −3x<sup>7</sup>, 5 – only whole, non-negative powers of x, no x under a root, in an exponent or in a denominator. The <b>degree</b> is simply the highest power that is left <em>after</em> removing brackets and simplifying. Exercise 19 shows why that matters: h looks like a third-degree function but turns out to be degree 0.</p>
</div>
`
});

window.PAGES.push({
  id: "p112", order: 112, book: 112, group: GROUP,
  title: "3.3 Exercises 20–23",
  img: "images/p112.jpg",
  html: `
<p class="margin-note">Supportive route → do exercise O20</p>

<div class="exercise"><div class="qhead">20 <span class="nl">H icon</span></div>
<p>The functions f(x) = x<sup>2</sup> + <span class="frac"><span>1</span><span>3</span></span>x<sup>3</sup> − 2x, g(x) = −x<sup>4</sup> + 3x<sup>2</sup> + 4, h(x) = x(x − 5)(2x + 3) and k(x) = (x<sup>2</sup> − 4)(x<sup>3</sup> − 1) are given.</p>
<p><b>a</b> Show that the functions h and k are polynomial functions.</p>
<p><b>b</b> Give the degree of the functions f, g, h and k.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Remove the brackets; you get a sum of terms with whole positive powers of x:</p>
<span class="calc">h(x) = x(x − 5)(2x + 3) = x(2x² + 3x − 10x − 15)
     = x(2x² − 7x − 15) = 2x³ − 7x² − 15x

k(x) = (x² − 4)(x³ − 1) = x⁵ − x² − 4x³ + 4
     = x⁵ − 4x³ − x² + 4</span>
<p>Both are of the form a<sub>0</sub> + a<sub>1</sub>x + … + a<sub>n</sub>x<sup>n</sup>, so they are polynomial functions.</p>
<p><b>b</b> f: degree 3 (highest power ⅓x<sup>3</sup>); g: degree 4; h: degree 3; k: degree 5.</p>
</div></details>
</div>

<div class="exercise"><div class="qhead">21</div>
<p>You can come across the formula of second-degree functions in different forms:</p>
<p>f(x) = ax<sup>2</sup> + bx + c<br>f(x) = a(x − m)(x − n)<br>f(x) = a(x − p)<sup>2</sup> + q</p>
<p><b>a</b> In which of these forms can you easily read off the vertex <span class="nl">top</span> of the graph?</p>
<p><b>b</b> With which form of the formula do you know for sure that the graph intersects the x-axis?</p>
<p><b>c</b> What do you know about the numbers a, p and q in the last formula if it is given that the graph does not intersect the x-axis?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> In f(x) = a(x − p)<sup>2</sup> + q (vertex form): the vertex is (p, q).</p>
<p><b>b</b> In f(x) = a(x − m)(x − n): f(m) = 0 and f(n) = 0, so the graph crosses (or touches, if m = n) the x-axis at x = m and x = n.</p>
<p><b>c</b> The vertex (p, q) must be above the x-axis with the parabola opening upwards, or below it with the parabola opening downwards:</p>
<ul><li>a &gt; 0 and q &gt; 0, or</li><li>a &lt; 0 and q &lt; 0.</li></ul>
<p>So a and q have the same sign (q ≠ 0). p can be any number – it only moves the graph left or right.</p>
</div></details>
</div>

<div class="exercise"><div class="qhead">22 <span class="nl">video icon</span></div>
<p>The functions f(x) = x<sup>3</sup> and g(x) = 3<sup>x</sup> are given.</p>
<p><b>a</b> What type are these functions?</p>
<p><b>b</b> Give the domain and range of both functions.</p>
<p><b>c</b> Plot and sketch the graphs of f and g in one figure.</p>
<p><b>d</b> Investigate how many times the graphs intersect each other and calculate the coordinates of the points of intersection.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> f(x) = x<sup>3</sup> is a power function (also a third-degree / polynomial function). g(x) = 3<sup>x</sup> is an exponential function (the x is in the exponent).</p>
<p><b>b</b> D<sub>f</sub> = ℝ, B<sub>f</sub> = ℝ.<br>D<sub>g</sub> = ℝ, B<sub>g</sub> = ⟨0, →⟩ (3<sup>x</sup> is always positive, but never 0).</p>
<p><b>c</b> On the GR (graphing calculator): Y1 = X^3, Y2 = 3^X. A window like Xmin = −3, Xmax = 4, Ymin = −10, Ymax = 40 shows both well. The cubic goes from bottom-left through (0, 0) to top-right; the exponential curve stays just above the x-axis on the left, passes through (0, 1) and shoots up on the right.</p>
<p><b>d</b> For x &lt; 0, x<sup>3</sup> is negative and 3<sup>x</sup> positive: no intersection there. Between 0 and 2, 3<sup>x</sup> is above x<sup>3</sup> (e.g. x = 2: 9 &gt; 8). At x = 2,5: 15,63 &gt; 15,59, so x<sup>3</sup> is just above – the graphs have crossed. At x = 3 both equal 27. After that 3<sup>x</sup> grows much faster. So there are <b>2</b> intersection points (zoom in – they lie close together).</p>
<span class="calc">GR: 2nd CALC → intersect (5:intersect), guess near 2,4 and near 3
x ≈ 2,478  →  y ≈ 15,217
x = 3      →  y = 27   (exact: 3³ = 27 = 3³)</span>
<p>Points of intersection: (2,48; 15,22) and (3, 27).</p>
</div></details>
</div>

<div class="exercise"><div class="qhead">23</div>
<p>In this section you have met a number of types of functions: linear functions, quadratic functions, polynomial functions, root functions, power functions and rational functions <span class="nl">gebroken functies</span>.</p>
<p>For which of these types of functions does the domain not have to be ℝ?<br>Explain your answer.</p>
<details class="answer"><summary>Show answer</summary><div>
<ul>
<li><b>Root functions</b>: what is under the √ may not be negative, e.g. f(x) = √(x − 2) has D<sub>f</sub> = [2, →⟩.</li>
<li><b>Rational (gebroken) functions</b>: you may not divide by 0, e.g. f(x) = <span class="frac"><span>1</span><span>x − 3</span></span> has x ≠ 3.</li>
<li><b>Power functions</b> with a negative or fractional exponent: e.g. x<sup>−2</sup> = <span class="frac"><span>1</span><span>x<sup>2</sup></span></span> (x ≠ 0) or x<sup>0,5</sup> = √x (x ≥ 0).</li>
</ul>
<p>Linear, quadratic and polynomial functions are always defined for every x, so their domain is always ℝ.</p>
</div></details>
</div>

<p class="margin-note">Challenging route → do exercises U5 and U6</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>Next to exercise 20 the book prints a small box with the letter "H", and next to exercise 22 a small "play" (video) symbol. These are the book's own icons (a play symbol usually means there is an explanation video in the online environment). Exercise 22c/d need the GR.</p></div>
`
});

window.PAGES.push({
  id: "p113", order: 113, book: 113, group: GROUP,
  title: "3.3 Supportive O20, challenging U5–U6",
  img: "images/p113.jpg",
  html: `
<h3>Supportive exercises <span class="nl">Ondersteunende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 20</div>
<p>The functions f(x) = −x<sup>2</sup> + 3x<sup>3</sup> − 2x, g(x) = 1 − 2x − 3x<sup>2</sup>, h(x) = (x<sup>3</sup> − 1)(x<sup>3</sup> − 8) and k(x) = 3x(x − 2)(2x + 7) are given.</p>
<p><b>a</b> What degree do the functions f and g have?</p>
<p><b>b</b> Write the formula of h without brackets.</p>
<p><b>c</b> What degree does the function h have?</p>
<p><b>d</b> Show that the formula of k can be written as k(x) = 3x(2x<sup>2</sup> + 3x − 14).</p>
<p><b>e</b> Write the formula of k without brackets.</p>
<p><b>f</b> What degree does the function k have?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> f: degree 3 (highest power 3x<sup>3</sup>); g: degree 2 (highest power −3x<sup>2</sup>).</p>
<p><b>b</b></p>
<span class="calc">h(x) = (x³ − 1)(x³ − 8) = x⁶ − 8x³ − x³ + 8 = x⁶ − 9x³ + 8</span>
<p><b>c</b> Degree 6.</p>
<p><b>d</b></p>
<span class="calc">(x − 2)(2x + 7) = 2x² + 7x − 4x − 14 = 2x² + 3x − 14
so k(x) = 3x(2x² + 3x − 14)</span>
<p><b>e</b></p>
<span class="calc">k(x) = 3x · 2x² + 3x · 3x − 3x · 14 = 6x³ + 9x² − 42x</span>
<p><b>f</b> Degree 3.</p>
</div></details>
</div>

<h3>Challenging exercises <span class="nl">Uitdagende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 5</div>
<p>The graphs of the functions f(x) = x − 1, g(x) = (x − 1)(x − 2), h(x) = (x − 1)(x − 2)(x − 3) and k(x) = (x − 1)(x − 2)(x − 3)(x − 4) have been drawn.</p>
<p class="fig">Figure: the four graphs (no scale on the axes). f is a rising straight line; g a parabola; h a wavy curve going up–down–up; k a W-shaped curve. All four pass through one common point on the x-axis just right of the origin.</p>
<p><b>a</b> There is one point that lies on the graphs of all four functions. Explain this using the formulas.</p>
<p><b>b</b> There are two more points that lie on the graphs of two or three of these functions. Which points are they?</p>
<p><b>c</b> Give the degree of each function.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Every formula contains the factor (x − 1). For x = 1 that factor is 0, so the whole product is 0: f(1) = g(1) = h(1) = k(1) = 0. The common point is (1, 0).</p>
<p><b>b</b> In the same way:</p>
<ul><li>(2, 0) lies on g, h and k (they all contain the factor (x − 2));</li>
<li>(3, 0) lies on h and k (both contain the factor (x − 3)).</li></ul>
<p>(Strictly speaking the graphs also cross each other at points off the x-axis – for example f and g meet at (3, 2) – but the book means the points you can see straight from the factors.)</p>
<p><b>c</b> f: degree 1; g: degree 2; h: degree 3; k: degree 4 (multiply out the leading terms: x · x · x · x = x<sup>4</sup>).</p>
</div></details>
</div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 6</div>
<p>The graph of a third-degree function f passes through the points (0, 0), (1, 0) and (2, 0).</p>
<p>Set up a formula for f.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>The zeros are x = 0, x = 1 and x = 2, so use the factors x, (x − 1) and (x − 2) – the same idea as in U5:</p>
<span class="calc">f(x) = x(x − 1)(x − 2) = x³ − 3x² + 2x</span>
<p>Any multiple also works: f(x) = a · x(x − 1)(x − 2) with a ≠ 0 (e.g. f(x) = 2x(x − 1)(x − 2)). Because a third-degree function has at most three zeros, these are all the possible answers.</p>
</div></details>
</div>

<div class="parent"><div class="box-title">For the parent – end of section 3.3</div>
<p><b>Key idea:</b> recognise the type of function from the formula (constant, linear, quadratic, power, exponential, root, rational), and for polynomials find the <b>degree</b> = highest power of x after multiplying out. A product of factors like (x − 1)(x − 2)(x − 3) is zero exactly where one factor is zero – that is what U5 and U6 use.</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Reading the degree before removing brackets – e.g. thinking (x<sup>3</sup> − 1)(x<sup>3</sup> − 8) is degree 3 (it is 6: powers add when you multiply).</li>
<li>Forgetting terms cancel – exercise 19's h ends up as just 6 (degree 0).</li>
<li>Mixing up x<sup>3</sup> (power function, x in the base) and 3<sup>x</sup> (exponential, x in the exponent).</li>
<li>Calling f(x) = 12 "linear" – the book calls it a constant function.</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"What is the degree of (x<sup>2</sup> + 1)(x<sup>3</sup> − x)?" (5, because x<sup>2</sup> · x<sup>3</sup> = x<sup>5</sup>.)</li>
<li>"Is f(x) = 2<sup>x</sup> a polynomial?" (No – the x is in the exponent, so it is exponential.)</li>
<li>"From f(x) = 2(x − 3)<sup>2</sup> + 5, what is the vertex, and does the graph cut the x-axis?" (Vertex (3, 5); no, because it opens upwards (a = 2 &gt; 0) and the vertex is above the axis.)</li>
<li>"Which types of function can have a domain that is not all numbers?" (Root functions, rational/gebroken functions and some power functions like x<sup>−1</sup> or x<sup>0,5</sup>.)</li>
</ul></div>
`
});
