// Chapter 3, section 3.4 Shifting and multiplying graphs – textbook pages 114–117
var GROUP = "Chapter 3 – Functions and graphs";

window.PAGES.push({
  id: "p114", order: 114, book: 114, group: GROUP,
  title: "3.4 Shifting and multiplying graphs",
  img: "images/p114.jpg",
  html: `
<h2>3.4 Shifting and multiplying graphs <span class="nl">grafieken verschuiven en vermenigvuldigen</span></h2>

<div class="learn"><div class="box-title">You will learn</div>
<ul><li>how to write down the formula of a function when you shift the graph, or multiply it with respect to the x-axis</li></ul>
<p><b>Learning routes</b> <span class="nl">leerroutes</span></p>
<table><tr><th>Route</th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>24–25–26–27–O28–29–30–O31–31–L7</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>24–25–26–27–28–29–30–31–32–L7</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>24–25–26–28–30–31–32–U7–U8–L7</td></tr></table></div>

<div class="text-box"><div class="box-title">Introduction</div>
<p>The graph shows the average salary <i>s</i> in euros per month after <i>t</i> years for the employees of a company.</p>
<p>The employees want a pay rise and are discussing two options:<br>
A: everyone gets €50 more per month.<br>
B: everyone gets a pay rise of 2%.</p>
<ul><li>How does the graph change with proposal A?</li>
<li>How does the graph change with proposal B?</li></ul>
<p class="fig">Graph: horizontal axis <i>t</i> from 0 to 5, vertical axis <i>s</i> with 2000 and 2500 marked. Two almost horizontal, slightly curved lines: a red one starting near 2000 and a dark one starting near 2500, both rising very slightly.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>A: every value of <i>s</i> becomes 50 bigger, so the whole graph is <b>shifted 50 up</b>.</p>
<p>B: every value of <i>s</i> is multiplied by 1.02, so the graph is <b>multiplied by 1.02 with respect to the t-axis</b>: high points rise a bit more than low points (at 2000 the rise is €40, at 2500 it is €50).</p>
</div></details></div>

<div class="exercise"><div class="qhead">24</div>
<p>The functions <i>f</i>(<i>x</i>) = √<i>x</i>, <i>g</i>(<i>x</i>) = √(<i>x</i> + 5) and <i>h</i>(<i>x</i>) = 3 + √<i>x</i> are given.</p>
<p><b>a</b> Give the coordinates of the endpoint <span class="nl">randpunt</span> of each of the graphs of these functions.<br>
<b>b</b> How is the graph of <i>g</i> obtained from that of <i>f</i>?<br>
<b>c</b> How is the graph of <i>h</i> obtained from that of <i>f</i>?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> The endpoint is where the expression under the root is 0.</p>
<span class="calc">f: x = 0      → endpoint (0, 0)
g: x + 5 = 0 → x = −5 → endpoint (−5, 0)
h: x = 0      → h(0) = 3 + 0 = 3 → endpoint (0, 3)</span>
<p><b>b</b> Shift the graph of <i>f</i> <b>5 to the left</b>.<br>
<b>c</b> Shift the graph of <i>f</i> <b>3 up</b>.</p>
</div></details></div>

<div class="exercise"><div class="qhead">25</div>
<p>The functions <i>f</i>(<i>x</i>) = <span class="frac"><span>1</span><span>x</span></span> and <i>g</i>(<i>x</i>) = <span class="frac"><span>1</span><span>x + 5</span></span> are given.</p>
<p><b>a</b> Plot and sketch the graphs of <i>f</i> and <i>g</i>.<br>
<b>b</b> How is the graph of <i>g</i> obtained from that of <i>f</i>?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> On the GR (graphing calculator): Y1 = 1/X, Y2 = 1/(X+5), window e.g. x from −10 to 5, y from −5 to 5.</p>
<span class="calc">f: vertical asymptote x = 0,  horizontal asymptote y = 0
   points (1, 1), (−1, −1), (½, 2)
g: vertical asymptote x = −5, horizontal asymptote y = 0
   points (−4, 1), (−6, −1), (−4½, 2)</span>
<p>Both are hyperbolas with two branches; the graph of <i>g</i> looks exactly like that of <i>f</i>, but 5 further to the left.</p>
<p><b>b</b> Shift the graph of <i>f</i> <b>5 to the left</b>.</p>
</div></details></div>

<div class="summary"><div class="box-title">Theory</div>
<p>If the graph of a function <i>f</i> is shifted a distance <i>d</i> up, all function values become <i>d</i> bigger.<br>
The formula of the <b class="term">image graph</b> <span class="nl">beeldgrafiek</span> is <i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i>) + <i>d</i>.<br>
If the graph of a function <i>f</i> is shifted a distance <i>c</i> to the right, then <i>g</i>(<i>x</i>) = <i>f</i>(<i>x</i> − <i>c</i>) is the formula of the image graph.<br>
A shift is also called a <b class="term">translation</b> <span class="nl">translatie</span>.</p></div>

<div class="example"><div class="box-title">Example</div>
<p>The graph of <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> is shifted 4 units down.<br>
The formula of the image graph is <i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup> − 4.</p>
<p>The graph of <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> is shifted 4 units to the left.<br>
The formula of the image graph is <i>h</i>(<i>x</i>) = (<i>x</i> + 4)<sup>2</sup>.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p>The tricky part is the left/right shift: "4 to the <b>left</b>" means replacing <i>x</i> by (<i>x</i> <b>+</b> 4), not (<i>x</i> − 4). The sign feels the wrong way round. A check: the new graph must reach the old value at a point 4 further left, e.g. (<i>x</i> + 4)<sup>2</sup> is 0 at <i>x</i> = −4.</p></div>

<div class="exercise"><div class="qhead">26 <span class="nl">H icon</span></div>
<p>The functions <i>f</i>(<i>x</i>) = 3<i>x</i><sup>2</sup> − 2<i>x</i> and <i>g</i>(<i>x</i>) = −2<i>x</i> + √(<i>x</i> + 1) are given.<br>
Write down the formulas of the image graphs for both functions after</p>
<p><b>a</b> shifting a distance 1 to the left.<br>
<b>b</b> shifting a distance 6 down.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Replace <i>x</i> by (<i>x</i> + 1):</p>
<span class="calc">f: y = 3(x + 1)² − 2(x + 1)
     = 3x² + 6x + 3 − 2x − 2 = 3x² + 4x + 1
g: y = −2(x + 1) + √(x + 1 + 1) = −2x − 2 + √(x + 2)</span>
<p><b>b</b> Subtract 6:</p>
<span class="calc">f: y = 3x² − 2x − 6
g: y = −2x + √(x + 1) − 6</span>
</div></details></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>On the right edge of this photo you can see the start of page 115 (exercise 27 and the next theory box). That is translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p115", order: 115, book: 115, group: GROUP,
  title: "3.4 Multiplying with respect to the x-axis, ex 27–29",
  img: "images/p115.jpg",
  html: `
<div class="exercise"><div class="qhead">27</div>
<p>The functions <i>f</i>(<i>x</i>) = ⅓<i>x</i><sup>2</sup> and <i>g</i>(<i>x</i>) = 2√<i>x</i> are given.</p>
<p><b>a</b> How is the graph of <i>f</i> obtained from the graph of <i>h</i>(<i>x</i>) = <i>x</i><sup>2</sup>?<br>
<b>b</b> How is the graph of <i>g</i> obtained from the graph of <i>k</i>(<i>x</i>) = √<i>x</i>?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Every function value of <i>h</i> is multiplied by ⅓: multiply the graph of <i>h</i> by ⅓ with respect to the x-axis (it becomes flatter).<br>
<b>b</b> Every function value of <i>k</i> is multiplied by 2: multiply the graph of <i>k</i> by 2 with respect to the x-axis (it becomes twice as tall).</p>
</div></details></div>

<div class="summary"><div class="box-title">Theory</div>
<p>In a <b class="term">multiplication</b> <span class="nl">vermenigvuldiging</span> of the graph of a function <i>f</i> <b class="term">with respect to the x-axis</b> <span class="nl">ten opzichte van de x-as</span> by the factor <i>a</i>, all function values are multiplied by the factor <i>a</i>.<br>
The formula of the image graph is <i>g</i>(<i>x</i>) = <i>a</i> · <i>f</i>(<i>x</i>).<br>
Shifts and multiplications are examples of <b class="term">transformations</b> <span class="nl">transformaties</span>.</p></div>

<div class="example"><div class="box-title">Example</div>
<p>The graph of <i>g</i> is obtained by multiplying the graph of <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> − 3<i>x</i> by 1½ with respect to the x-axis.<br>
The formula of the image graph is <i>g</i>(<i>x</i>) = 1½(<i>x</i><sup>2</sup> − 3<i>x</i>) or <i>g</i>(<i>x</i>) = 1½<i>x</i><sup>2</sup> − 4½<i>x</i>.</p></div>

<p class="margin-note">Supportive route → do exercise O28</p>

<div class="exercise"><div class="qhead">28 <span class="nl">H icon</span></div>
<p>The functions <i>f</i>(<i>x</i>) = 2<i>x</i><sup>2</sup> − 5<i>x</i> + 1 and <i>g</i>(<i>x</i>) = 3<i>x</i> + √(½<i>x</i> + 5) are given.<br>
Give the formula of the image graphs of <i>f</i> and of <i>g</i> in the following cases:</p>
<p><b>a</b> The graph is multiplied by 3 with respect to the x-axis and then shifted 4 down.<br>
<b>b</b> The graph is shifted 5 up and then multiplied by −2 with respect to the x-axis.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> First ×3, then −4:</p>
<span class="calc">f: y = 3(2x² − 5x + 1) − 4 = 6x² − 15x + 3 − 4 = 6x² − 15x − 1
g: y = 3(3x + √(½x + 5)) − 4 = 9x + 3√(½x + 5) − 4</span>
<p><b>b</b> First +5, then ×−2 (the whole thing, including the 5):</p>
<span class="calc">f: y = −2(2x² − 5x + 1 + 5) = −2(2x² − 5x + 6) = −4x² + 10x − 12
g: y = −2(3x + √(½x + 5) + 5) = −6x − 2√(½x + 5) − 10</span>
</div></details></div>

<div class="exercise"><div class="qhead">29</div>
<p>The functions <i>f</i>(<i>x</i>) = 2<sup><i>x</i></sup> and <i>g</i>(<i>x</i>) = 1 − 3 · 2<sup><i>x</i></sup> are given.</p>
<p><b>a</b> Janet says that you get the graph of <i>g</i> from that of <i>f</i> by first applying a shift of 1 up and then a multiplication with respect to the x-axis by −3.<br>
Draw the graph of <i>f</i> and carry out Janet's transformations on the graph of <i>f</i> in that order.<br>
<b>b</b> Explain that Janet is not doing it right and give the formula of her image graph.<br>
<b>c</b> State how the graph of <i>g</i> is obtained from that of <i>f</i>.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Follow some points and the asymptote:</p>
<span class="calc">f = 2^x:            (0, 1)  (1, 2)  (2, 4)    asymptote y = 0
after 1 up:         (0, 2)  (1, 3)  (2, 5)    asymptote y = 1
then ×(−3):         (0, −6) (1, −9) (2, −15)  asymptote y = −3</span>
<p>The result is a decreasing curve below the asymptote y = −3 (mirrored in the x-axis and stretched).</p>
<p><b>b</b> Janet's image graph:</p>
<span class="calc">y = −3(2^x + 1) = −3 · 2^x − 3</span>
<p>That is not <i>g</i>: <i>g</i> has asymptote y = 1 and <i>g</i>(0) = 1 − 3 = −2, but Janet's graph has asymptote y = −3 and passes through (0, −6). Because she multiplied after shifting, the "+1" was also multiplied by −3.</p>
<p><b>c</b> First multiply the graph of <i>f</i> by −3 with respect to the x-axis (gives −3 · 2<sup><i>x</i></sup>), then shift it 1 up (gives 1 − 3 · 2<sup><i>x</i></sup>).</p>
</div></details></div>
`
});

window.PAGES.push({
  id: "p116", order: 116, book: 116, group: GROUP,
  title: "3.4 Order of transformations, ex 30–32",
  img: "images/p116.jpg",
  html: `
<div class="summary"><div class="box-title">Theory</div>
<p>With transformations, the <b class="term">order of the transformations</b> <span class="nl">volgorde van transformaties</span> matters. If you change the order, you often get a different result.<br>
Endpoints <span class="nl">randpunten</span>, vertices <span class="nl">toppen</span> and asymptotes <span class="nl">asymptoten</span> are suitable points to pay attention to when investigating transformations.<br>
Points on the x-axis stay where they are when you multiply with respect to the x-axis.</p></div>

<div class="example"><div class="box-title">Example</div>
<p>The graph of <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup> − 4<i>x</i> is first multiplied by −½ with respect to the x-axis.<br>
The result is the green graph.<br>
This graph is then shifted 2 up.<br>
The formula of the image graph is<br>
<i>g</i>(<i>x</i>) = −½(<i>x</i><sup>2</sup> − 4<i>x</i>) + 2 or <i>g</i>(<i>x</i>) = −½<i>x</i><sup>2</sup> + 2<i>x</i> + 2.</p>
<p class="fig">Figure: grid with x from about −1 to 4 and y from −5 to 5. Blue parabola <i>f</i> through (0, 0) and (4, 0) with lowest point (2, −4). Green parabola labelled "first times −½" <span class="nl">eerst keer −½</span>, also through (0, 0) and (4, 0), with top (2, 2). Red parabola <i>g</i> labelled "then 2 up" <span class="nl">dan 2 omhoog</span>, with top (2, 4).</p></div>

<div class="exercise"><div class="qhead">30</div>
<p>Take the function <i>f</i> from the example.<br>
Give the formula <i>h</i>(<i>x</i>) of the image graph if the transformations are applied in the reverse order.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>First 2 up, then ×(−½):</p>
<span class="calc">h(x) = −½(x² − 4x + 2) = −½x² + 2x − 1</span>
<p>Compare with <i>g</i>(<i>x</i>) = −½<i>x</i><sup>2</sup> + 2<i>x</i> + 2: a different result, so the order matters.</p>
</div></details></div>

<p class="margin-note">Supportive route → do exercise O31</p>

<div class="exercise"><div class="qhead">31 <span class="nl">H icon</span></div>
<p>The function <i>f</i>(<i>x</i>) = 2<i>x</i> − 1 is given.</p>
<p><b>a</b> Give transformations you can apply to the graph of <i>f</i> to get the graph of <i>h</i>(<i>x</i>) = 4<i>x</i> − 6.<br>
State the order you used.<br>
<b>b</b> Give a different combination that gives the same result.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> First multiply by 2 with respect to the x-axis, then shift 4 down:</p>
<span class="calc">2(2x − 1) = 4x − 2
4x − 2 − 4 = 4x − 6 ✓</span>
<p><b>b</b> First shift 2 down, then multiply by 2 with respect to the x-axis:</p>
<span class="calc">2x − 1 − 2 = 2x − 3
2(2x − 3) = 4x − 6 ✓</span>
</div></details></div>

<div class="exercise"><div class="qhead">32 <span class="nl">video icon</span></div>
<p>The function <i>f</i>(<i>x</i>) = 2<i>x</i><sup>2</sup> − 16<i>x</i> + 23 is given.</p>
<p><b>a</b> Show that the formula of <i>f</i> can be written as <i>f</i>(<i>x</i>) = 2(<i>x</i> − 4)<sup>2</sup> − 9.<br>
<b>b</b> By which transformations, and in which order, can the graph of <i>f</i> be obtained from the graph of <i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup>?<br>
<b>c</b> By which transformations, and in which order, can the graph of <i>h</i>(<i>x</i>) = ½ + √(¼<i>x</i>) be obtained from that of <i>k</i>(<i>x</i>) = √<i>x</i>?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Work out the brackets:</p>
<span class="calc">2(x − 4)² − 9 = 2(x² − 8x + 16) − 9 = 2x² − 16x + 32 − 9 = 2x² − 16x + 23 ✓</span>
<p><b>b</b> Shift 4 to the right (gives (<i>x</i> − 4)<sup>2</sup>), then multiply by 2 with respect to the x-axis (gives 2(<i>x</i> − 4)<sup>2</sup>), then shift 9 down. (The ×2 may also come first, but it must come before the shift of 9 down.)</p>
<p><b>c</b> First rewrite <i>h</i>:</p>
<span class="calc">√(¼x) = √¼ · √x = ½√x
so h(x) = ½ + ½√x</span>
<p>So: multiply the graph of <i>k</i> by ½ with respect to the x-axis, then shift ½ up.</p>
</div></details></div>

<p class="margin-note">Challenging route → do exercises U7 and U8</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>On the right edge of this photo you can see the start of page 117 (exercises O28, O31, U7, U8). Those are translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p117", order: 117, book: 117, group: GROUP,
  title: "3.4 Supportive O28, O31 and challenging U7, U8",
  img: "images/p117.jpg",
  html: `
<h3>Supportive exercises <span class="nl">ondersteunende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span>28</div>
<p>The function <i>f</i>(<i>x</i>) = ⅓<i>x</i> − 7 is given.</p>
<p><b>a</b> The graph of <i>f</i> is multiplied by 6 with respect to the x-axis. On the notepad you can see what then happens to the formula of <i>f</i>.<br>
Give the formula <i>g</i>(<i>x</i>) of the image graph.</p>
<p class="fig">Notepad: <i>f</i>(<i>x</i>) = ⅓<i>x</i> − 7 / <i>g</i>(<i>x</i>) = 6 · <i>f</i>(<i>x</i>) so / <i>g</i>(<i>x</i>) = 6 · (⅓<i>x</i> − 7) / <i>g</i>(<i>x</i>) = …</p>
<p><b>b</b> The graph of the function <i>g</i> that came out of part a is shifted 10 up.<br>
Give the formula <i>h</i>(<i>x</i>) of the image graph.<br>
<b>c</b> The graph of <i>k</i>(<i>x</i>) = 1 − √(2<i>x</i> − 5) is shifted 3 up and then multiplied by −3 with respect to the x-axis.<br>
Give the formula of the image graph.<br>
<b>d</b> The graph of <i>m</i>(<i>x</i>) = 8 − 6<i>x</i><sup>2</sup> is multiplied by 5 with respect to the x-axis and then shifted 8 down.<br>
Give the formula of the image graph.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  g(x) = 6 · (⅓x − 7) = 2x − 42
b  h(x) = 2x − 42 + 10 = 2x − 32
c  3 up:   1 − √(2x − 5) + 3 = 4 − √(2x − 5)
   ×(−3):  y = −3(4 − √(2x − 5)) = −12 + 3√(2x − 5)
d  ×5:     5(8 − 6x²) = 40 − 30x²
   8 down: y = 40 − 30x² − 8 = 32 − 30x²</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span>31</div>
<p>The functions <i>f</i>(<i>x</i>) = ½<i>x</i> + 3, <i>g</i>(<i>x</i>) = 2<i>x</i> + 1 and <i>h</i>(<i>x</i>) = −<i>x</i> − 9 are given.</p>
<p><b>a</b> Multiply the graph of <i>f</i> by 4 with respect to the x-axis.<br>
Which formula belongs to the image graph?<br>
<b>b</b> Which shift do you have to apply to the result of part a to get the graph of <i>g</i>?<br>
<b>c</b> The graph of <i>h</i> is obtained from that of <i>f</i> by a multiplication with respect to the x-axis, followed by a translation. You can see from the number in front of <i>x</i> by which factor it is multiplied.<br>
Which factor is that?<br>
<b>d</b> Which translation is meant in part c?</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  y = 4(½x + 3) = 2x + 12
b  2x + 12 → 2x + 1: shift 11 down
c  ½ · factor = −1  ⇒  factor = −2
d  −2(½x + 3) = −x − 6
   −x − 6 → −x − 9: shift 3 down</span>
</div></details></div>

<h3>Challenging exercises <span class="nl">uitdagende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span>7</div>
<p>The functions <i>f</i>(<i>x</i>) = <i>x</i><sup>2</sup>, <i>g</i>(<i>x</i>) = ½<i>x</i><sup>2</sup> − 2 and <i>h</i>(<i>x</i>) = −<i>x</i><sup>2</sup> + 8<i>x</i> + 2 are given.</p>
<p><b>a</b> The graph of <i>f</i> can be obtained from the graph of <i>g</i> by applying a multiplication and a shift.<br>
Show in which two ways this is possible.<br>
<b>b</b> Give two ways in which the graph of <i>h</i> can be obtained from that of <i>g</i>.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b></p>
<span class="calc">Way 1: 2 up:    ½x² − 2 + 2 = ½x²
       then ×2: 2 · ½x² = x² ✓
Way 2: ×2:      2(½x² − 2) = x² − 4
       then 4 up: x² − 4 + 4 = x² ✓</span>
<p><b>b</b> First write <i>h</i> in vertex form:</p>
<span class="calc">h(x) = −(x² − 8x) + 2 = −((x − 4)² − 16) + 2 = −(x − 4)² + 18</span>
<span class="calc">Way 1: 2 up → ½x²;  ×(−2) → −x²;  4 right → −(x − 4)²;  18 up → −(x − 4)² + 18
Way 2: ×(−2) → −x² + 4;  4 right → −(x − 4)² + 4;  14 up → −(x − 4)² + 18</span>
<p>Check: −(<i>x</i> − 4)<sup>2</sup> + 18 = −<i>x</i><sup>2</sup> + 8<i>x</i> − 16 + 18 = −<i>x</i><sup>2</sup> + 8<i>x</i> + 2 ✓ (The shift 4 to the right can be done at any moment.)</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span>8</div>
<p>The graph of <i>g</i>(<i>x</i>) = <span class="frac"><span>30</span><span>2x<sup>2</sup> + 8x + 20</span></span> was obtained by a shift from the graph of <i>k</i>(<i>x</i>) = <span class="frac"><span>a</span><span>x<sup>2</sup> + b</span></span>.<br>
Calculate <i>a</i> and <i>b</i> and state which shift must be applied.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Divide numerator and denominator by 2, then complete the square:</p>
<span class="calc">g(x) = 15 / (x² + 4x + 10)
x² + 4x + 10 = (x + 2)² − 4 + 10 = (x + 2)² + 6
g(x) = 15 / ((x + 2)² + 6)</span>
<p>So <i>g</i>(<i>x</i>) = <i>k</i>(<i>x</i> + 2) with <b><i>a</i> = 15</b> and <b><i>b</i> = 6</b>: the graph of <i>k</i>(<i>x</i>) = <span class="frac"><span>15</span><span>x<sup>2</sup> + 6</span></span> must be shifted <b>2 to the left</b>.</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent – section 3.4</div>
<p><b>Key idea:</b> four moves on a graph and what they do to the formula:</p>
<table><tr><th>Move</th><th>Formula</th></tr>
<tr><td><i>d</i> up</td><td><i>f</i>(<i>x</i>) + <i>d</i></td></tr>
<tr><td><i>c</i> to the right</td><td><i>f</i>(<i>x</i> − <i>c</i>) (so to the left: <i>f</i>(<i>x</i> + <i>c</i>))</td></tr>
<tr><td>multiply by <i>a</i> with respect to the x-axis</td><td><i>a</i> · <i>f</i>(<i>x</i>)</td></tr></table>
<p>The order matters: "shift, then multiply" puts brackets around everything, so the shift gets multiplied too. "Multiply, then shift" does not.</p>
<p><b>Common mistakes:</b> getting the sign wrong in a left/right shift; forgetting the brackets when multiplying after a shift (e.g. writing −2 · <i>f</i>(<i>x</i>) + 5 instead of −2(<i>f</i>(<i>x</i>) + 5)); multiplying only the first term instead of the whole formula.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Shift <i>y</i> = <i>x</i><sup>2</sup> 3 to the left. What's the formula?" (<i>y</i> = (<i>x</i> + 3)<sup>2</sup>.)</li>
<li>"Take <i>y</i> = <i>x</i> + 1. First 2 up, then times 3. And the other way round?" (3(<i>x</i> + 3) = 3<i>x</i> + 9; and 3(<i>x</i> + 1) + 2 = 3<i>x</i> + 5. Different!)</li>
<li>"Which points don't move when you multiply with respect to the x-axis?" (The points on the x-axis, the zeros.)</li>
<li>"Why look at the vertex or asymptote?" (They are easy to follow: they show you quickly where the graph went.)</li>
</ul></div>
`
});
