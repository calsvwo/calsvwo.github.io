// Chapter 3, section 3.2 Gebroken functies (rational functions) – textbook pages 106–109
var GROUP = "Chapter 3 – Functions and graphs";

window.PAGES.push({
  id: "p106", order: 106, book: 106, group: GROUP,
  title: "3.2 Rational functions: intro, exercises 10–11, asymptotes",
  img: "images/p106.jpg",
  html: `
<h2>3.2 Rational functions <span class="nl">gebroken functies</span></h2>

<div class="learn"><div class="box-title">You will learn</div>
<ul>
<li>what a rational function is</li>
<li>how to find the equations of the asymptotes of a graph</li>
</ul>
<p><b>Learning routes</b> <span class="nl">leerroutes</span></p>
<table><tr><th>Route</th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>10–11–12–O13–13–14–O15–16–L3–L4</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>10–11–12–13–14–15–16–17–L3–L4</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>10–12–13–14–15–17–U3–U4–L3–L4</td></tr></table></div>

<div class="text-box"><div class="box-title">Explore</div>
<p>In the coordinate system, rectangles with area 12 have been drawn. Each rectangle has one side on the x-axis and one side on the y-axis.<br>
The corner points marked with a dot lie on the graph of a function.</p>
<ul><li>Which formula could this function have?</li></ul>
<p class="fig">Figure: axes with x from 0 to 7 and y from 0 to 8. Several coloured rectangles, all starting at the origin, e.g. 1.5 wide and 8 high, 2 by 6, 3 by 4, 4 by 3, 6 by 2. Their top-right corners (dots) lie on a curve that gets lower as x gets bigger.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Width times height = 12, so x · y = 12, which means:</p>
<span class="calc">y = 12/x   (f(x) = 12/x)</span>
<p>Check: (2, 6), (3, 4), (4, 3), (6, 2) all give 12.</p></div></details></div>

<div class="exercise"><div class="qhead">10</div>
<p>The function is k(x) = <span class="frac"><span>6</span><span>x − 3</span></span> + 2.</p>
<p><b>a</b> Fill in the table and draw the graph.</p>
<table><tr><th>x</th><td>−5</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>2.9</td><td>3</td><td>3.1</td><td>10</td><td>100</td></tr>
<tr><th>k(x)</th><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td></tr></table>
<p><b>b</b> Why is there no function value at x = 3?<br>
<b>c</b> Explain what happens to the function value when you choose a value for x close to 3.<br>
<b>d</b> Calculate the function value at x = −10 and at x = −100.<br>
<b>e</b> What happens to the function values if you choose a value for x that is far from 0?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p>
<table><tr><th>x</th><td>−5</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>2.9</td><td>3</td><td>3.1</td><td>10</td><td>100</td></tr>
<tr><th>k(x)</th><td>1.25</td><td>0.5</td><td>0</td><td>−1</td><td>−4</td><td>−58</td><td>none</td><td>62</td><td>≈ 2.86</td><td>≈ 2.06</td></tr></table>
<span class="calc">e.g. k(2.9) = 6/(−0.1) + 2 = −60 + 2 = −58
     k(3.1) = 6/0.1 + 2 = 60 + 2 = 62</span>
<p>The graph has two separate branches: one bottom-left of x = 3 and one top-right of it, both getting close to the line y = 2.</p>
<p><b>b</b> At x = 3 the denominator is 3 − 3 = 0, and you can't divide by 0.</p>
<p><b>c</b> The denominator gets very close to 0, so 6/(x − 3) gets very large: just left of 3 very large negative, just right of 3 very large positive. The graph shoots down/up along the line x = 3.</p>
<p><b>d</b></p>
<span class="calc">k(−10) = 6/(−13) + 2 ≈ 1.54
k(−100) = 6/(−103) + 2 ≈ 1.94</span>
<p><b>e</b> The fraction 6/(x − 3) gets close to 0, so k(x) gets close to 2 (from above for large positive x, from below for large negative x).</p>
</div></details></div>

<div class="exercise"><div class="qhead">11</div>
<p><b>a</b> Plot and sketch the graph of the function f(x) = <span class="frac"><span>15</span><span>x<sup>2</sup> − 4</span></span>.<br>
<b>b</b> Which values can't you substitute for x?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> On the GR (graphing calculator): Y1 = 15/(X^2−4), window e.g. x from −6 to 6, y from −10 to 10. You see three pieces: a left and a right branch above the x-axis (going up steeply near x = −2 and x = 2, and flattening towards the x-axis further out), and a middle piece below the x-axis, shaped like an upside-down "U" with its top at (0, −3.75).</p>
<span class="calc">f(0) = 15/(0 − 4) = −3.75</span>
<p><b>b</b> The denominator may not be 0:</p>
<span class="calc">x² − 4 = 0  ⇒  x² = 4  ⇒  x = 2 or x = −2</span>
<p>So x = 2 and x = −2 are not allowed.</p>
</div></details></div>

<div class="summary"><div class="box-title">Theory</div>
<p>In <b class="term">rational functions</b> <span class="nl">gebroken functies</span> the variable appears in the denominator <span class="nl">noemer</span>.<br>
The graphs of rational functions often have lines that the graph gets closer and closer to, as close as you like. Such lines are called <b class="term">asymptotes</b> <span class="nl">asymptoten</span>.<br>
Graphs of other kinds of functions can also have asymptotes.</p>
<p class="fig">Figure: graph of f with a dashed vertical line at x = 3 labelled "vertical asymptote" <span class="nl">verticale asymptoot</span> and a dashed horizontal line at y = 4 labelled "horizontal asymptote" <span class="nl">horizontale asymptoot</span>. One branch lies top-right of the crossing of the two lines, the other bottom-left.</p></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The right edge of this photo shows the start of page 107 (exercise 12, the theory box and Voorbeeld 1). That is translated on the next page.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p>A "gebroken functie" is simply a function with x in the bottom of a fraction. Because you can't divide by 0, some x-values are missing, and near those values the graph shoots up or down: that's a <b>vertical asymptote</b>. Far out to the left and right the graph often flattens towards a level: a <b>horizontal asymptote</b>.</p>
</div>
`
});

window.PAGES.push({
  id: "p107", order: 107, book: 107, group: GROUP,
  title: "3.2 Exercise 12, domain and asymptotes, examples, exercise 13",
  img: "images/p107.jpg",
  html: `
<div class="exercise"><div class="qhead">12</div>
<p>The function is g(x) = 1 + <span class="frac"><span>1</span><span>7 − 2x</span></span>.</p>
<p><b>a</b> Make a table for the function. Use the x-values −2, −1, 0, 1, 2, 3, 4 and 5.<br>
<b>b</b> Give the domain <span class="nl">domein</span> of g.<br>
<b>c</b> Draw the graph of g. Draw the asymptotes as dashed lines.<br>
<b>d</b> Give an equation for each asymptote.<br>
<b>e</b> Give the range <span class="nl">bereik</span> of g.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p>
<table><tr><th>x</th><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><th>g(x)</th><td>≈ 1.09</td><td>≈ 1.11</td><td>≈ 1.14</td><td>1.2</td><td>≈ 1.33</td><td>2</td><td>0</td><td>≈ 0.67</td></tr></table>
<span class="calc">g(3) = 1 + 1/(7 − 6) = 2
g(4) = 1 + 1/(7 − 8) = 1 − 1 = 0</span>
<p><b>b</b> Denominator not 0:</p>
<span class="calc">7 − 2x = 0  ⇒  x = 3.5
D_g = ⟨←, 3½⟩ ∪ ⟨3½, →⟩</span>
<p><b>c</b> Left of x = 3.5 the graph rises slowly from just above 1 and then shoots up near x = 3.5; right of x = 3.5 it comes up from very far down and climbs back towards 1 (staying below 1).</p>
<p><b>d</b> Vertical asymptote: x = 3.5. Horizontal asymptote: y = 1 (for x far from 0, 1/(7 − 2x) gets close to 0).</p>
<p><b>e</b> The fraction can be any number except 0, so g(x) can be anything except 1:</p>
<span class="calc">B_g = ⟨←, 1⟩ ∪ ⟨1, →⟩</span>
</div></details></div>

<div class="summary"><div class="box-title">Theory</div>
<ul>
<li>To determine the domain of a rational function, you use the fact that the denominator must not be equal to zero. If the domain consists of more than one interval, the symbol ∪ (union) <span class="nl">vereniging</span> is used.</li>
<li>To find a vertical asymptote of the graph of a rational function, you look at where the denominator of the fraction is equal to zero.</li>
<li>By substituting values of x that are far from 0, you can investigate whether there is a horizontal asymptote.</li>
</ul></div>

<div class="example"><div class="box-title">Example 1</div>
<p>Give the domain of f(x) = 3 − <span class="frac"><span>1</span><span>8 + 4x</span></span>.</p>
<p><b>Solution</b> <span class="nl">oplossing</span></p>
<p>f(x) = 3 − <span class="frac"><span>1</span><span>8 + 4x</span></span> has outcomes if 8 + 4x ≠ 0, so if x ≠ −2.<br>
The domain is ⟨←, −2⟩ ∪ ⟨−2, →⟩.</p></div>

<div class="example"><div class="box-title">Example 2</div>
<p>Determine equations of the asymptotes of the graph of f(x) = 1 + <span class="frac"><span>8</span><span>x + 2</span></span>.</p>
<p><b>Solution</b></p>
<p>x + 2 = 0 if x = −2, so the vertical asymptote is x = −2.<br>
If you substitute values of x that are far from 0, the value of <span class="frac"><span>8</span><span>x + 2</span></span> becomes very small, so f(x) gets close to 1. The horizontal asymptote is y = 1.</p></div>

<p class="margin-note">Supportive route → do exercise O13</p>

<div class="exercise"><div class="qhead">13 <span class="nl">H icon</span></div>
<p>Give the domain and the range of each function. Make a plot if necessary.</p>
<p><b>a</b> f(x) = 2 + <span class="frac"><span>5</span><span>x − 9</span></span><br>
<b>b</b> g(x) = <span class="frac"><span>10</span><span>x<sup>2</sup> − 16</span></span><br>
<b>c</b> h(x) = 18 − <span class="frac"><span>15</span><span>x<sup>2</sup> + 3</span></span><br>
<b>d</b> k(x) = 3 + <span class="frac"><span>21</span><span>√(x − 4)</span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> x − 9 ≠ 0, so x ≠ 9. The fraction can be anything except 0, so f(x) ≠ 2.</p>
<span class="calc">D_f = ⟨←, 9⟩ ∪ ⟨9, →⟩
B_f = ⟨←, 2⟩ ∪ ⟨2, →⟩</span>
<p><b>b</b> x² − 16 ≠ 0, so x ≠ 4 and x ≠ −4. Plot: two outer branches above the x-axis (values from just above 0 to very large), and a middle piece between −4 and 4 below the x-axis with its top at x = 0:</p>
<span class="calc">g(0) = 10/(−16) = −0.625
D_g = ⟨←, −4⟩ ∪ ⟨−4, 4⟩ ∪ ⟨4, →⟩
B_g = ⟨←, −0.625] ∪ ⟨0, →⟩</span>
<p><b>c</b> x² + 3 is always at least 3, never 0, so every x is allowed. The fraction is largest when x = 0: 15/3 = 5, and it gets close to 0 far out.</p>
<span class="calc">h(0) = 18 − 5 = 13   (lowest point)
far out: h(x) → 18 (never reached)
D_h = ℝ
B_h = [13, 18⟩</span>
<p><b>d</b> Under the root x − 4 ≥ 0, and the root is in the denominator so it may not be 0: x − 4 &gt; 0, so x &gt; 4. The fraction is always positive and can be any positive number (very large near x = 4, close to 0 for large x).</p>
<span class="calc">D_k = ⟨4, →⟩
B_k = ⟨3, →⟩</span>
</div></details></div>
`
});

window.PAGES.push({
  id: "p108", order: 108, book: 108, group: GROUP,
  title: "3.2 Exercises 14–17",
  img: "images/p108.jpg",
  html: `
<div class="exercise"><div class="qhead">14</div>
<p>The function is p(x) = −1 + 4 · (½)<sup>x</sup>.</p>
<p><b>a</b> Fill in the table.</p>
<table><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>10</td><td>100</td></tr>
<tr><th>p(x)</th><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td><td>…</td></tr></table>
<p><b>b</b> Explain that the line y = −1 is a horizontal asymptote of the graph of p.<br>
<b>c</b> Does the graph have a vertical asymptote?<br>
<b>d</b> Give the domain and the range of p.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p>
<table><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>10</td><td>100</td></tr>
<tr><th>p(x)</th><td>3</td><td>1</td><td>0</td><td>−0.5</td><td>−0.75</td><td>≈ −0.996</td><td>≈ −1.000</td></tr></table>
<span class="calc">p(10) = −1 + 4/1024 ≈ −0.996
p(100) = −1 + (a tiny positive number) ≈ −1</span>
<p><b>b</b> As x gets larger, (½)<sup>x</sup> gets closer and closer to 0 (but stays positive), so 4 · (½)<sup>x</sup> → 0 and p(x) gets closer and closer to −1 without reaching it. So y = −1 is a horizontal asymptote.</p>
<p><b>c</b> No. You can substitute every x (there is no denominator that can become 0), and the graph never shoots up or down at a particular x-value.</p>
<p><b>d</b> (½)<sup>x</sup> can be any positive number, so 4 · (½)<sup>x</sup> &gt; 0 and p(x) &gt; −1.</p>
<span class="calc">D_p = ℝ
B_p = ⟨−1, →⟩</span>
</div></details></div>

<p class="margin-note">Supportive route → do exercise O15</p>

<div class="exercise"><div class="qhead">15 <span class="nl">H icon</span></div>
<p>The graphs of the functions have one or more asymptotes.<br>
Give an equation for each asymptote.</p>
<p><b>a</b> f(x) = 4 + <span class="frac"><span>5</span><span>x − 2</span></span><br>
<b>b</b> g(x) = 18 − <span class="frac"><span>6</span><span>7x + 14</span></span><br>
<b>c</b> h(x) = <span class="frac"><span>12</span><span>x<sup>2</sup> + 9</span></span><br>
<b>d</b> k(x) = 200 − 8 · 0.7<sup>x</sup></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> x − 2 = 0 ⇒ x = 2. Far from 0 the fraction → 0.</p>
<span class="calc">vertical asymptote x = 2, horizontal asymptote y = 4</span>
<p><b>b</b> 7x + 14 = 0 ⇒ x = −2.</p>
<span class="calc">vertical asymptote x = −2, horizontal asymptote y = 18</span>
<p><b>c</b> x² + 9 is never 0, so no vertical asymptote. Far from 0 the fraction → 0.</p>
<span class="calc">horizontal asymptote y = 0 (the x-axis)</span>
<p><b>d</b> No denominator, so no vertical asymptote. For large x, 0.7<sup>x</sup> → 0, so k(x) → 200. (For very negative x, 0.7<sup>x</sup> becomes huge, so there is no asymptote on the left.)</p>
<span class="calc">horizontal asymptote y = 200</span>
</div></details></div>

<div class="exercise"><div class="qhead">16 <span class="nl">video icon</span></div>
<p>The functions are f(x) = <span class="frac"><span>10</span><span>x<sup>2</sup> + 4</span></span> and g(x) = <span class="frac"><span>10</span><span>x<sup>2</sup> − 4</span></span>.</p>
<p><b>a</b> Explain why the graph of function f has no vertical asymptote and the graph of function g does.<br>
<b>b</b> Investigate whether these graphs have horizontal asymptotes.</p>
<p class="fig">Figure: on a grid with x from −5 to 5 and y from −5 to 5: graph f (a blue "bell" shape, top at about (0, 2.5), flattening towards the x-axis on both sides) and graph g (red: two outer branches above the x-axis that shoot up along dashed vertical lines at x = −2 and x = 2, and a middle piece below the x-axis with its top at about (0, −2.5)).</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> x² ≥ 0, so x² + 4 ≥ 4: the denominator of f is never 0, so f has no vertical asymptote. The denominator of g is 0 when x² = 4, so at x = 2 and x = −2: g has vertical asymptotes x = −2 and x = 2.</p>
<p><b>b</b> For x far from 0, x² + 4 and x² − 4 both become very large, so both fractions get close to 0:</p>
<span class="calc">e.g. f(100) = 10/10004 ≈ 0.001,  g(100) = 10/9996 ≈ 0.001</span>
<p>Both graphs have the horizontal asymptote y = 0 (the x-axis).</p>
</div></details></div>

<div class="exercise"><div class="qhead">17 <span class="nl">video icon</span></div>
<p>The function is f(x) = <span class="frac"><span>10</span><span>5 + 2<sup>x</sup></span></span>.</p>
<p><b>a</b> Explain why the graph of this function has no vertical asymptote.<br>
<b>b</b> The graph of this function has different horizontal asymptotes on the left and on the right.<br>
Give an equation for each asymptote.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> 2<sup>x</sup> is always positive, so 5 + 2<sup>x</sup> &gt; 5. The denominator is never 0, so there is no vertical asymptote.</p>
<p><b>b</b></p>
<span class="calc">left  (x very negative): 2^x → 0, so f(x) → 10/5 = 2   ⇒  y = 2
right (x very large):    2^x → very large, so f(x) → 0   ⇒  y = 0</span>
</div></details></div>

<p class="margin-note">Challenging route → do exercises U3 and U4</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>The right edge of this photo shows the start of page 109 (exercises O13, O15, U3, U4). That is translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p109", order: 109, book: 109, group: GROUP,
  title: "3.2 Supportive exercises O13, O15 and challenging U3, U4",
  img: "images/p109.jpg",
  html: `
<h2>Supportive exercises <span class="nl">ondersteunende opdrachten</span></h2>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 13</div>
<p>The function is g(x) = 4 + <span class="frac"><span>18</span><span>x<sup>2</sup> − 9</span></span>.</p>
<p><b>a</b> Why does x = 3 not belong to the domain of g?<br>
<b>b</b> Which value of x also does not belong to the domain of g?<br>
<b>c</b> Fill in: the domain of g is ⟨←, …⟩ ∪ ⟨…, …⟩ ∪ ⟨…, →⟩.<br>
<b>d</b> Calculate g(10), g(100), g(1000), g(−10), g(−100) and g(−1000).<br>
<b>e</b> Which value does g(x) approach if you substitute values of x that are further and further from 0?<br>
<b>f</b> In the plot you can see that the graph has a top at x = 0. Calculate the y-coordinate of the top.<br>
<b>g</b> Fill in: the range of g is ⟨←, …] ∪ ⟨…, →⟩.</p>
<p class="fig">Figure: GR screen showing the graph of g: two outer branches at the top left and top right, and in the middle an upside-down "U" below the x-axis between two dotted vertical lines.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> At x = 3 the denominator is 3² − 9 = 0, and you can't divide by 0.</p>
<p><b>b</b> x = −3, because (−3)² − 9 = 0 too.</p>
<p><b>c</b></p>
<span class="calc">D_g = ⟨←, −3⟩ ∪ ⟨−3, 3⟩ ∪ ⟨3, →⟩</span>
<p><b>d</b> (Because x is squared, g(−a) = g(a).)</p>
<span class="calc">g(10)   = 4 + 18/91      ≈ 4.198   = g(−10)
g(100)  = 4 + 18/9991    ≈ 4.0018  = g(−100)
g(1000) = 4 + 18/999991  ≈ 4.000018 = g(−1000)</span>
<p><b>e</b> To 4 (so y = 4 is the horizontal asymptote).</p>
<p><b>f</b></p>
<span class="calc">g(0) = 4 + 18/(0 − 9) = 4 − 2 = 2   ⇒  top (0, 2)</span>
<p><b>g</b> The middle part goes from the top at 2 down without end; the outer parts lie above 4.</p>
<span class="calc">B_g = ⟨←, 2] ∪ ⟨4, →⟩</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 15</div>
<p>The function is f(x) = 5 + <span class="frac"><span>24</span><span>x<sup>2</sup> − 1</span></span>.</p>
<p><b>a</b> For which values of x is the denominator equal to 0?<br>
<b>b</b> Which vertical asymptotes does the graph of f have?<br>
<b>c</b> Calculate f(−1000), f(−100), f(100) and f(1000).<br>
<b>d</b> Which line is the horizontal asymptote of the graph?</p>
<p>The graphs of the functions have one or more asymptotes. Give an equation for each asymptote.</p>
<p><b>e</b> g(x) = <span class="frac"><span>1 − x</span><span>2x − 7</span></span> &nbsp;&nbsp; <b>g</b> k(x) = <span class="frac"><span>40</span><span>5 + x<sup>2</sup></span></span><br>
<b>f</b> h(x) = 14 − 12 · 0.83<sup>x</sup> &nbsp;&nbsp; <b>h</b> l(x) = <span class="frac"><span>30</span><span>x<sup>2</sup> − 2x − 15</span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> x² − 1 = 0 ⇒ x² = 1 ⇒ x = 1 or x = −1.</p>
<p><b>b</b> x = −1 and x = 1.</p>
<p><b>c</b></p>
<span class="calc">f(−1000) = f(1000) = 5 + 24/999999 ≈ 5.000024
f(−100)  = f(100)  = 5 + 24/9999   ≈ 5.0024</span>
<p><b>d</b> y = 5.</p>
<p><b>e</b> 2x − 7 = 0 ⇒ x = 3.5. For x far from 0 the "−7" and the "1" hardly matter, so g(x) ≈ −x/(2x) = −½.</p>
<span class="calc">check: g(1000) = −999/1993 ≈ −0.501
vertical asymptote x = 3.5, horizontal asymptote y = −0.5</span>
<p><b>f</b> For large x, 0.83<sup>x</sup> → 0, so h(x) → 14. No vertical asymptote.</p>
<span class="calc">horizontal asymptote y = 14</span>
<p><b>g</b> 5 + x² is never 0, so no vertical asymptote; far out the fraction → 0.</p>
<span class="calc">horizontal asymptote y = 0</span>
<p><b>h</b> Factorise the denominator:</p>
<span class="calc">x² − 2x − 15 = (x − 5)(x + 3) = 0  ⇒  x = 5 or x = −3
vertical asymptotes x = −3 and x = 5, horizontal asymptote y = 0</span>
</div></details></div>

<h2>Challenging exercises <span class="nl">uitdagende opdrachten</span></h2>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 3</div>
<p>Point A lies on the line y = x + 2. Point B lies on the x-axis and ∠OBA = 90°. The slope <span class="nl">richtingscoëfficiënt</span> of line OA can be written as a function r(x).</p>
<p><b>a</b> Give a formula for r.<br>
<b>b</b> Which value does r(x) approach as x gets larger and larger?<br>
<b>c</b> Which size does ∠AOB approach then?</p>
<p class="fig">Figure: the line y = x + 2 through (−2, 0) and (0, 2); point A(x, y) on this line at about x = 3.5; point B(x, 0) directly below it on the x-axis, with a red vertical segment AB; a second line from the origin O through A.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> A = (x, x + 2) and O = (0, 0), so</p>
<span class="calc">r(x) = (x + 2 − 0)/(x − 0) = (x + 2)/x = 1 + 2/x</span>
<p><b>b</b> 2/x → 0, so r(x) → 1.</p>
<p><b>c</b> In triangle AOB, tan ∠AOB = AB/OB = (x + 2)/x = r(x) → 1, and tan 45° = 1, so ∠AOB → 45°. (Makes sense: OA becomes almost parallel to the line y = x + 2, which makes 45° with the x-axis.)</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 4</div>
<p>The family of functions <span class="nl">familie van functies</span> h(x) = <span class="frac"><span>2</span><span>x<sup>2</sup> + c</span></span> is given.</p>
<p><b>a</b> Investigate for which values of c the graph of h has two vertical asymptotes.<br>
<b>b</b> Investigate for which value of c the range of h is equal to ⟨0, 4].</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Vertical asymptotes where x² + c = 0, i.e. x² = −c. This has two solutions only if −c &gt; 0.</p>
<span class="calc">c &lt; 0   (then x = √(−c) and x = −√(−c))
c = 0: h = 2/x², only one vertical asymptote (x = 0)
c &gt; 0: none</span>
<p><b>b</b> The range must be ⟨0, 4]: only positive values, with a maximum of 4. For c &lt; 0 the graph also has negative values, and for c = 0 there is no maximum. So c &gt; 0; then the denominator x² + c is smallest at x = 0, which gives the maximum:</p>
<span class="calc">h(0) = 2/c = 4  ⇒  c = ½
(far out h(x) → 0 but never reaches 0, so B_h = ⟨0, 4])</span>
<p>Answer: c = ½.</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea of 3.2:</b> a rational function (gebroken functie) has x in the denominator. Three standard steps:</p>
<ol>
<li><b>Domain:</b> set the denominator = 0; those x-values are left out (written with ∪, e.g. ⟨←, 2⟩ ∪ ⟨2, →⟩).</li>
<li><b>Vertical asymptote:</b> exactly at those same x-values (x = …).</li>
<li><b>Horizontal asymptote:</b> fill in a very big x like 1000 or −1000 and see which number f(x) approaches (y = …).</li>
</ol>
<p><b>Common mistakes:</b></p>
<ul>
<li>Forgetting the negative solution: x² = 9 gives x = 3 <em>and</em> x = −3.</li>
<li>Thinking x² + 9 = 0 has a solution. A square plus a positive number is never 0, so no vertical asymptote.</li>
<li>Writing the asymptote as a number ("4") instead of an equation ("y = 4" or "x = 2").</li>
<li>For the range: forgetting the "top" or "bottom" of a middle piece (like g(0) = 2 in O13), and using a square bracket ] at an asymptote value, which is never reached, so it should be ⟩.</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"What are the asymptotes of f(x) = 3 + 5/(x − 1)?" (Vertical x = 1, horizontal y = 3.)</li>
<li>"What is the domain of 10/(x² − 25)?" (⟨←, −5⟩ ∪ ⟨−5, 5⟩ ∪ ⟨5, →⟩.)</li>
<li>"Does 6/(x² + 1) have a vertical asymptote? Why not?" (No, x² + 1 is always at least 1, never 0. Horizontal asymptote y = 0.)</li>
<li>"How do you check a horizontal asymptote on the GR?" (Fill in x = 1000 and x = −1000 in the table, or look at the graph far out; the values approach the asymptote.)</li>
</ul></div>
`
});
