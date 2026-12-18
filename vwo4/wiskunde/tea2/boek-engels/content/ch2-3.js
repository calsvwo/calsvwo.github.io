// Chapter 2, section 2.3 Power functions (Machtsfuncties) – textbook pages 62–65
var GROUP = "Chapter 2 – Power functions";

window.PAGES.push({
  id: "p062", order: 62, book: 62, group: GROUP,
  title: "2.3 Power functions – exercises 21–22",
  img: "images/p062.jpg",
  html: `
<h2>2.3 Power functions <span class="nl">machtsfuncties</span></h2>
<div class="learn"><div class="box-title">You will learn</div>
<ul><li>what a power function is and what the graph of a power function looks like</li></ul>
<p><b>Learning routes</b> <span class="nl">leerroutes</span></p>
<table><tr><th>Route</th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>21–22–23–24–25–O26–27–28–L5</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>21–22–23–24–25–26–27–28–L5</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>22–24–25–26–27–28–U5–U6–L5</td></tr></table></div>

<div class="text-box"><div class="box-title">Introduction (warm-up)</div>
<p>You are given the graphs of the functions f(x) = x<sup>−1</sup> and g(x) = x<sup>½</sup>.</p>
<ul><li>Investigate which graph belongs to which function.</li></ul>
<p class="fig">Figure: two graphs for x from 0 to about 14. Graph A rises slowly (to about 3.6 at x = 13); graph B starts high near the y-axis, drops steeply and then stays just above the x-axis.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>g(x) = x<sup>½</sup> = √x grows slowly: g(4) = 2, g(9) = 3. That is graph <b>A</b>.</p>
<p>f(x) = x<sup>−1</sup> = <span class="frac"><span>1</span><span>x</span></span>: f(1) = 1, f(0.5) = 2, f(10) = 0.1, so it falls towards the x-axis. That is graph <b>B</b>.</p>
</div></details></div>

<div class="exercise"><div class="qhead">21</div>
<p>You are given the graphs of f(x) = 2x<sup>3</sup>, g(x) = 0.1x<sup>4</sup>, h(x) = −x<sup>5</sup> and i(x) = x<sup>6</sup>.</p>
<p class="fig">Four graphs: ① a wide U-shape, very flat around O; ② a curve falling from top-left to bottom-right through O; ③ a curve rising from bottom-left to top-right through O; ④ a narrow U-shape, flat at the bottom around O.</p>
<p>a Give the correct formula <span class="nl">functievoorschrift</span> for each graph.<br>
b Which of the graphs are line-symmetric <span class="nl">lijnsymmetrisch</span>?<br>
c Which of the graphs are point-symmetric <span class="nl">puntsymmetrisch</span>?</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Even exponents (4 and 6) give U-shapes; odd exponents (3 and 5) give S-shapes. A minus sign flips the graph.</p>
<span class="calc">① g(x) = 0.1x⁴   (wide U: g(2) = 1.6 is still small)
② h(x) = −x⁵    (odd, falling)
③ f(x) = 2x³    (odd, rising)
④ i(x) = x⁶     (narrow U: i(2) = 64 shoots up)</span>
<p>b Graphs ① and ④ (g and i): symmetric in the y-axis.</p>
<p>c Graphs ② and ③ (h and f): symmetric in the origin O.</p>
</div></details></div>

<div class="exercise"><div class="qhead">22</div>
<p>You are given the functions f(x) = x<sup>−1</sup> and g(x) = x<sup>−2</sup>.</p>
<p>a Write the formulas of f and g without a negative exponent.<br>
b Which graph belongs to f? And which to g? Why?<br>
c Both graphs have both a vertical and a horizontal asymptote <span class="nl">asymptoot</span>. Give an equation for each of the two asymptotes.<br>
d Of which function is the graph line-symmetric?<br>
e Of which function is the graph point-symmetric?</p>
<p class="fig">Figure: graph A (blue) lies above the x-axis on both sides of the y-axis; graph B (red) lies above the x-axis for x &gt; 0 and below it for x &lt; 0.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  f(x) = 1/x      g(x) = 1/x²</span>
<p>b <b>B</b> belongs to f: for negative x, 1/x is negative, so part of the graph is below the x-axis. <b>A</b> belongs to g: x² is always positive, so 1/x² is always positive.</p>
<p>c Vertical asymptote: x = 0 (the y-axis). Horizontal asymptote: y = 0 (the x-axis). The same for both.</p>
<p>d g (graph A), symmetric in the y-axis.</p>
<p>e f (graph B), symmetric in the origin.</p>
</div></details></div>
`
});

window.PAGES.push({
  id: "p063", order: 63, book: 63, group: GROUP,
  title: "2.3 Theory: power functions and root functions – exercises 23–24",
  img: "images/p063.jpg",
  html: `
<div class="summary"><div class="box-title">Theory</div>
<p>Functions of the form f(x) = x<sup>a</sup> are called <b class="term">power functions</b> <span class="nl">machtsfuncties</span>.</p>
<p>Power functions of the form f(x) = x<sup>−n</sup>, with n a positive whole number, can be written as f(x) = <span class="frac"><span>1</span><span>x<sup>n</sup></span></span>.</p>
<p>These power functions are examples of <b class="term">rational functions</b> <span class="nl">gebroken functies</span> (functions with a fraction).</p>
<p>The graph of the function f(x) = x<sup>−n</sup> has the x-axis as horizontal asymptote and the y-axis as vertical asymptote.</p></div>

<div class="example"><div class="box-title">Example</div>
<p>f(x) = x<sup>−3</sup> can be written as f(x) = <span class="frac"><span>1</span><span>x<sup>3</sup></span></span></p>
<p>g(x) = x<sup>−4</sup> can be written as g(x) = <span class="frac"><span>1</span><span>x<sup>4</sup></span></span></p></div>

<div class="exercise"><div class="qhead">23</div>
<p>You are given the graphs of f(x) = x<sup>−3</sup> and g(x) = x<sup>−4</sup>.</p>
<p class="fig">Graph A: two branches, both above the x-axis, shooting up next to the y-axis. Graph B: one branch above the x-axis for x &gt; 0 and one below it for x &lt; 0.</p>
<p>a Investigate which graph belongs to which function.<br>
b Of which function is the graph line-symmetric?<br>
c Of which function is the graph point-symmetric?<br>
d You are also given the function h(x) = x<sup>−12</sup>.<br>
Is the graph of this function line-symmetric or point-symmetric? Explain your answer.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">f(−1) = 1/(−1)³ = −1   (negative)
g(−1) = 1/(−1)⁴ = 1    (positive)</span>
<p>a A belongs to g (always positive); B belongs to f.</p>
<p>b g (graph A), symmetric in the y-axis.</p>
<p>c f (graph B), symmetric in the origin.</p>
<p>d h(x) = 1/x<sup>12</sup>. The exponent 12 is even, so x<sup>12</sup> &gt; 0 and h(−x) = h(x). The graph looks like graph A: <b>line-symmetric</b> (in the y-axis).</p>
</div></details></div>

<div class="exercise"><div class="qhead">24</div>
<p>You are given the functions f(x) = x<sup>½</sup> and g(x) = x<sup>⅓</sup>.</p>
<p>a Write the formulas of f and g without a fractional exponent <span class="nl">gebroken exponent</span>.<br>
b Which graph belongs to f? And which to g? Explain your answer.</p>
<p class="fig">Figure: graphs A (blue) and B (red) for x from 0 to 5. They cross at (1, 1); to the right of that, B lies above A.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  f(x) = √x      g(x) = ∛x
b  f(4) = √4 = 2      g(4) = ∛4 ≈ 1.59</span>
<p>For x &gt; 1, √x is bigger than ∛x, so the higher graph <b>B</b> belongs to f and <b>A</b> belongs to g. (Between 0 and 1 it is the other way round.)</p>
</div></details></div>

<div class="summary"><div class="box-title">Theory</div>
<p>Power functions of the form f(x) = x<sup><span class="frac"><span>1</span><span>n</span></span></sup> (x ≥ 0), with n a positive whole number, can be written as f(x) = <sup>n</sup>√x and are therefore also called <b class="term">root functions</b> <span class="nl">wortelfuncties</span>.</p></div>

<div class="example"><div class="box-title">Example</div>
<p>For x ≥ 0 you can write</p>
<p>f(x) = x<sup>¼</sup> as f(x) = <sup>4</sup>√x and<br>
g(x) = x<sup>⅔</sup> as g(x) = <sup>3</sup>√(x<sup>2</sup>).</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> a negative exponent means "1 over": x<sup>−3</sup> = 1/x³. A fraction exponent means a root: x<sup>1/n</sup> = n-th root of x, and x<sup>m/n</sup> = n-th root of x<sup>m</sup>. Even exponents give graphs symmetric in the y-axis; odd ones give graphs symmetric in the origin.</p>
<p><b>Ask her:</b> "What is x<sup>−2</sup> without a minus?" (1/x²). "What is x<sup>⅔</sup> as a root?" (∛(x²)). "Where are the asymptotes of 1/x?" (x = 0 and y = 0).</p></div>
`
});

window.PAGES.push({
  id: "p064", order: 64, book: 64, group: GROUP,
  title: "2.3 Exercises 25–28",
  img: "images/p064.jpg",
  html: `
<div class="exercise"><div class="qhead">25</div>
<p>You are given the graphs of the functions f(x) = x<sup>3/2</sup>, g(x) = x<sup>2/3</sup>, h(x) = x<sup>1/4</sup> and k(x) = x<sup>1/3</sup>.</p>
<p>a Calculate f(4), g(4), h(4) and k(4) to two decimal places.<br>
b Investigate which graph belongs to which function.<br>
c The four graphs have two points in common. Which two points are they?<br>
d You are also given the function l(x) = x<sup>3/4</sup>. Do the two points from part c also lie on the graph of l?</p>
<p class="fig">Figure: four curves A, B, C, D for x from 0 to 8, all through O and through one shared point near (1, 1). D rises steeply (reaches 5 near x = 3), C rises moderately, B and A stay low (below 2), with B just above A.</p>
<div class="note"><div class="box-title">Translator's note</div><p>The exponents of f and g are printed very small; they read as 3/2 for f and 2/3 for g. That fits the graph: D reaches 5 at about x = 3, and 3<sup>1.5</sup> ≈ 5.2.</p></div>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  f(4) = 4^(3/2) = 8.00
   g(4) = 4^(2/3) ≈ 2.52
   h(4) = 4^(1/4) ≈ 1.41
   k(4) = 4^(1/3) ≈ 1.59</span>
<p>b For x &gt; 1, a bigger exponent gives a higher graph: f highest, then g, then k, then h.</p>
<span class="calc">D = f,  C = g,  B = k,  A = h</span>
<p>c (0, 0) and (1, 1), because 0 to any positive power is 0 and 1 to any power is 1.</p>
<p>d Yes: l(0) = 0 and l(1) = 1<sup>3/4</sup> = 1, so both points are on the graph of l.</p>
</div></details></div>

<p class="margin-note">Supportive route → do exercise O26</p>

<div class="exercise"><div class="qhead">26 <span class="nl">H icon</span></div>
<p>The formula of the function f(x) = x<sup>1½</sup> can be written as f(x) = x√x. In this exercise x ≥ 0.</p>
<p>Write in the form g(x) = x<sup>a</sup> · <sup>n</sup>√(x<sup>m</sup>).</p>
<p>a g(x) = x<sup>2½</sup> &nbsp;&nbsp; b g(x) = x<sup>4⅓</sup> &nbsp;&nbsp; c g(x) = x<sup>3⅕</sup><br>
d g(x) = x<sup>3⅖</sup> &nbsp;&nbsp; e g(x) = x<sup>1⅔</sup> &nbsp;&nbsp; f g(x) = x<sup>2 4/7</sup></p>
<details class="answer"><summary>Show answer</summary><div>
<p>Split the exponent: x<sup>2½</sup> = x<sup>2</sup> · x<sup>½</sup> = x<sup>2</sup> · √x, and so on.</p>
<span class="calc">a  x^(2½)   = x² · √x
b  x^(4⅓)   = x⁴ · ∛x
c  x^(3⅕)   = x³ · ⁵√x
d  x^(3⅖)   = x³ · ⁵√(x²)
e  x^(1⅔)   = x · ∛(x²)
f  x^(2 4/7) = x² · ⁷√(x⁴)</span>
</div></details></div>

<div class="exercise"><div class="qhead">27 <span class="nl">video icon</span></div>
<p>The exponent of a power can also be a decimal number. For example, 3<sup>0.57</sup> = 3<sup>57/100</sup> = <sup>100</sup>√(3<sup>57</sup>).</p>
<p>You are given the graphs of f(x) = x<sup>0.57</sup> and g(x) = x<sup>1.68</sup>.</p>
<p>a Calculate f(3) and g(3) to two decimal places.<br>
b Investigate which graph belongs to which function.<br>
c For every value of x &gt; 1, the graph of the function h(x) = x<sup>a</sup> lies higher than graph A.<br>
Give a possible value of a.</p>
<p class="fig">Figure: graph A rises steeply (to about 6 at x ≈ 3); graph B rises slowly. They cross at (1, 1).</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  f(3) = 3^0.57 ≈ 1.87
   g(3) = 3^1.68 ≈ 6.33</span>
<p>b A belongs to g (g(3) ≈ 6.3 matches the steep graph), B belongs to f.</p>
<p>c For x &gt; 1 a bigger exponent gives a higher graph, so any a &gt; 1.68 works, e.g. a = 2.</p>
</div></details></div>

<div class="exercise"><div class="qhead">28 <span class="nl">video icon</span></div>
<p>There is a relationship between the diameter d of a tree trunk and the height h, both in metres. Approximately, the formula h = c · d<sup>0.65</sup> holds. The value of the constant c depends on the type of tree.</p>
<p>a For a Scots pine <span class="nl">grove den</span>, c = 44.<br>
Calculate the height of a Scots pine in metres if the diameter is 36 cm. Round to one decimal place.<br>
b For one type of tree, at a height of 18 metres the diameter is 20 cm.<br>
Calculate the value of c. Round your answer to a whole number.</p>
<p class="fig">Photo: a pine forest.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Careful: d must be in metres, so 36 cm = 0.36 m and 20 cm = 0.20 m.</p>
<span class="calc">a  h = 44 · 0.36^0.65 ≈ 22.6 m
b  18 = c · 0.20^0.65
   c = 18 / 0.20^0.65 ≈ 51</span>
</div></details></div>

<p class="margin-note">Challenging route → do exercises U5 and U6</p>
`
});

window.PAGES.push({
  id: "p065", order: 65, book: 65, group: GROUP,
  title: "2.3 Supportive exercise O26, challenging U5 and U6",
  img: "images/p065.jpg",
  html: `
<h3>Supportive exercises <span class="nl">ondersteunende opdrachten</span></h3>
<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 26</div>
<p>On the first notepad sheet you can see how to write the function f(x) = x<sup>2</sup> · <sup>5</sup>√(x<sup>3</sup>) as a power function.</p>
<p class="fig">Sheet 1: f(x) = x<sup>2</sup> · <sup>5</sup>√(x<sup>3</sup>) → f(x) = x<sup>2</sup> · x<sup>3/5</sup> → f(x) = x<sup>2 3/5</sup>.<br>
Sheet 2: g(x) = x<sup>4⅔</sup> → (1) g(x) = x<sup>4 + 2/3</sup> → (2) g(x) = x<sup>4</sup> · x<sup>…</sup> → (3) g(x) = x<sup>…</sup> · <sup>…</sup>√(x<sup>…</sup>).</p>
<p>a Which rule for powers was used in the last step?<br>
b On the second sheet a start has been made on writing the formula g(x) = x<sup>4⅔</sup> in the form g(x) = x<sup>a</sup> · <sup>…</sup>√(x<sup>…</sup>).<br>
In step 2 you use the rule g<sup>a+b</sup> = g<sup>a</sup> · g<sup>b</sup>. Which number goes on the dots there?<br>
c Fill in step 3 as well.</p>
<p>For x ≥ 0, write in the form g(x) = x<sup>a</sup> · <sup>n</sup>√(x<sup>m</sup>).</p>
<p>d g(x) = x<sup>1⅕</sup> &nbsp;&nbsp; e g(x) = x<sup>2½</sup> &nbsp;&nbsp; f g(x) = x<sup>1⅔</sup><br>
g g(x) = x<sup>7 3/7</sup> &nbsp;&nbsp; h g(x) = x<sup>4 4/5</sup> &nbsp;&nbsp; i g(x) = x<sup>3 5/9</sup></p>
<details class="answer"><summary>Show answer</summary><div>
<p>a g<sup>a</sup> · g<sup>b</sup> = g<sup>a+b</sup> (multiply powers with the same base: add the exponents): x<sup>2</sup> · x<sup>3/5</sup> = x<sup>2 + 3/5</sup>.</p>
<span class="calc">b  g(x) = x⁴ · x^(2/3)      → the dots are 2/3
c  g(x) = x⁴ · ∛(x²)
d  x^(1⅕)    = x · ⁵√x
e  x^(2½)    = x² · √x
f  x^(1⅔)    = x · ∛(x²)
g  x^(7 3/7) = x⁷ · ⁷√(x³)
h  x^(4 4/5) = x⁴ · ⁵√(x⁴)
i  x^(3 5/9) = x³ · ⁹√(x⁵)</span>
</div></details></div>

<h3>Challenging exercises <span class="nl">uitdagende opdrachten</span></h3>
<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 5</div>
<p>You are given the function h(x) = c · x<sup>a</sup>. The graph of h passes through the points (1, 6) and (4, 48).</p>
<p>Calculate a and c.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">(1, 6):  c · 1^a = 6   ⇒  c = 6
(4, 48): 6 · 4^a = 48  ⇒  4^a = 8
         (2²)^a = 2³   ⇒  2a = 3  ⇒  a = 1.5</span>
<p>So h(x) = 6x<sup>1.5</sup>. Check: 6 · 4<sup>1.5</sup> = 6 · 8 = 48. ✓</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 6</div>
<p>The graphs belong to the functions f(x) = 0.5 · x<sup>a</sup> and g(x) = c · x<sup>b</sup>.</p>
<p>The graphs intersect to the right of the line x = 5.</p>
<p>Investigate whether the point of intersection lies to the left or to the right of the line x = 8.</p>
<p class="fig">Figure: x from 0 to 5, y from 0 to 40. Graph g rises steeply then levels off, with marked points at (1, 20) and (4, 40). Graph f starts flat and curves upward, with a marked point at (4, 16).</p>
<div class="note"><div class="box-title">Translator's note</div><p>The coordinates of the marked dots were read off the photo (the page is slightly tilted). They fit neat numbers, so they are very likely what the book intends.</p></div>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">f through (4, 16):  0.5 · 4^a = 16  ⇒  4^a = 32 ⇒ 2^(2a) = 2^5 ⇒ a = 2.5
g through (1, 20):  c · 1^b = 20   ⇒  c = 20
g through (4, 40):  20 · 4^b = 40  ⇒  4^b = 2 ⇒ b = 0.5

f(x) = g(x):  0.5x^2.5 = 20x^0.5
              x^2 = 40      (divide by 0.5x^0.5, x &gt; 0)
              x = √40 ≈ 6.32</span>
<p>The intersection is at x ≈ 6.32, which is to the right of x = 5 and to the <b>left</b> of the line x = 8.</p>
<p>(Quick check without solving: f(8) = 0.5 · 8<sup>2.5</sup> ≈ 91 and g(8) = 20√8 ≈ 57, so at x = 8 f is already above g; they must have crossed before x = 8.)</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent – end of section 2.3</div>
<p><b>Key idea:</b> a power function is y = x<sup>a</sup> (sometimes times a number c). The exponent can be a whole number, negative (1 over …), a fraction (a root) or a decimal. All graphs y = x<sup>a</sup> with a &gt; 0 pass through (0, 0) and (1, 1); for x &gt; 1 a bigger exponent gives a higher graph.</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Thinking x<sup>−2</sup> is negative. It is 1/x², which is positive.</li>
<li>Mixing up top and bottom in x<sup>m/n</sup>: the bottom number n is the root, the top number m is the power: x<sup>2/3</sup> = ∛(x²).</li>
<li>Forgetting to convert units, as in exercise 28 (cm → m).</li>
<li>With two points (U5): always use the point with x = 1 first, because it gives c straight away.</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"Write x<sup>3½</sup> with a root." (x³ · √x)</li>
<li>"Is the graph of y = x<sup>−4</sup> symmetric in the y-axis or in the origin?" (In the y-axis: the exponent is even.)</li>
<li>"Which two points lie on every graph y = x<sup>a</sup> with a &gt; 0?" ((0, 0) and (1, 1))</li>
<li>"y = c · x<sup>a</sup> goes through (1, 5). What is c?" (5)</li>
</ul></div>
`
});
