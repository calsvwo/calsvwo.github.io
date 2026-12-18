// Chapter 2 Power functions – Extra practice (Extra oefening) E12–E16 and Test yourself (Test jezelf) T1–T9 – textbook pages 82–85
var GROUP = "Chapter 2 – Power functions";

window.PAGES.push({
  id: "p082", order: 82, book: 82, group: GROUP,
  title: "Extra practice E12–E14",
  img: "images/p082.jpg",
  html: `
<p class="margin-note">Header: (Check) learning goals | Extra practice <span class="nl">Extra oefening</span></p>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 12</div>
<p>You are given the graphs of f(x) = 2x<sup>½</sup> and g(x) = 18x<sup>−2</sup>.</p>
<p>a. Calculate the coordinates of the point of intersection of the line y = 4 with the graph of f.<br>
b. Calculate the coordinates of the points of intersection of the line y = 2 with the graph of g.<br>
c. Calculate the coordinates of the point of intersection of the graphs of f and g. Round to two decimals if necessary.</p>
<p class="fig">Figure: coordinate system with x from −6 to 5 and y from −1 to 6. The red graph f starts at the origin and rises slowly to the right. The blue graph g has two branches, one on each side of the y-axis, both high near the y-axis and falling towards the x-axis further out (symmetric about the y-axis). f and g cross at about x = 2.4.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a. <span class="calc">2x^(1/2) = 4
x^(1/2) = 2   (that is √x = 2)
x = 2² = 4</span> Point of intersection: (4, 4).</p>
<p>b. <span class="calc">18x^(−2) = 2
x^(−2) = 1/9, so x² = 9
x = 3 or x = −3</span> Points of intersection: (−3, 2) and (3, 2).</p>
<p>c. <span class="calc">2x^(1/2) = 18x^(−2)      (multiply both sides by x²)
2x^(2½) = 18
x^(2½) = 9
x = 9^(1/2.5) = 9^0.4 ≈ 2.408...
y = 2·√2.408... ≈ 3.10</span> Point of intersection ≈ (2.41, 3.10).</p>
</div></details></div>

<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You can simplify the formula <span class="nl">functievoorschrift</span> of a power function.</b><br>
Use the rules of arithmetic for powers <span class="nl">rekenregels</span> to simplify the formula.</p></div>

<div class="example"><div class="box-title">Example <span class="nl">Voorbeeld</span></div>
<p>For x &gt; 0, rewrite f(x) = <span class="frac"><span>(2x<sup>3</sup>)<sup>4</sup> · √x</span><span>32x<sup>4</sup> · <sup>4</sup>√x</span></span> into the form f(x) = b · x<sup>a</sup>.</p>
<p><b>Solution</b> <span class="nl">Oplossing</span></p>
<p>f(x) = <span class="frac"><span>(2x<sup>3</sup>)<sup>4</sup> · √x</span><span>32x<sup>4</sup> · <sup>4</sup>√x</span></span> gives f(x) = <span class="frac"><span>16x<sup>12</sup> · x<sup>½</sup></span><span>32x<sup>4</sup> · x<sup>¼</sup></span></span></p>
<p>and so f(x) = <span class="frac"><span>16x<sup>12½</sup></span><span>32x<sup>4¼</sup></span></span>, in other words f(x) = ½ · x<sup>8¼</sup>.</p></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 13</div>
<p>Write the power function from the example without a fractional exponent <span class="nl">gebroken exponent</span>.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">f(x) = ½ · x^(8¼) = ½ · x^8 · x^(¼)
f(x) = ½x^8 · ⁴√x</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 14</div>
<p>For x &gt; 0, rewrite the formulas into the form f(x) = b · x<sup>a</sup>.</p>
<p>a. f(x) = <span class="frac"><span>15x<sup>8</sup> · <sup>4</sup>√x</span><span>7x<sup>2</sup></span></span> &nbsp;&nbsp;
b. f(x) = x<sup>−3</sup> · (3x<sup>5</sup>)<sup>2</sup> &nbsp;&nbsp;
c. f(x) = <span class="frac"><span>√x · x<sup>−2</sup></span><span>2x<sup>−⅔</sup></span></span> &nbsp;&nbsp;
d. f(x) = x<sup>4</sup> · x · <sup>3</sup>√(x<sup>2</sup>)</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a. <span class="calc">f(x) = 15x^8 · x^(¼) / (7x²) = (15/7) · x^(8 + ¼ − 2)
f(x) = 15/7 · x^(6¼)</span></p>
<p>b. <span class="calc">f(x) = x^(−3) · 9x^10 = 9x^7</span></p>
<p>c. <span class="calc">f(x) = x^(½) · x^(−2) / (2x^(−⅔)) = ½ · x^(½ − 2 + ⅔)
½ − 2 + ⅔ = 3/6 − 12/6 + 4/6 = −5/6
f(x) = ½ · x^(−5/6)</span></p>
<p>d. <span class="calc">f(x) = x^4 · x^1 · x^(⅔) = x^(5⅔)   (so b = 1)</span></p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> every root can be written as a power with a fraction: √x = x<sup>½</sup>, <sup>4</sup>√x = x<sup>¼</sup>, <sup>3</sup>√(x<sup>2</sup>) = x<sup>⅔</sup>. Once everything is a power of x, she just adds exponents when multiplying and subtracts when dividing.</p>
<p><b>Watch out for:</b> forgetting to raise the number too: (2x<sup>3</sup>)<sup>4</sup> = 16x<sup>12</sup>, not 2x<sup>12</sup>. In E12b, forgetting the negative solution x = −3.</p>
<p><b>Ask her:</b></p>
<ul><li>"What is x<sup>3</sup> · x<sup>½</sup>?" (x<sup>3½</sup>)</li>
<li>"How do you write <sup>5</sup>√(x<sup>2</sup>) as a power?" (x<sup>2/5</sup>)</li>
<li>"Why does 18x<sup>−2</sup> = 2 have two answers but 2√x = 4 only one?" (x<sup>2</sup> = 9 gives ±3; √x only exists for x ≥ 0.)</li></ul></div>
`
});

window.PAGES.push({
  id: "p083", order: 83, book: 83, group: GROUP,
  title: "Extra practice E15–E16",
  img: "images/p083.jpg",
  html: `
<div class="summary"><div class="box-title">Learning goal <span class="nl">Leerdoel</span></div>
<p><b>You can rewrite a power formula so that you express one variable in terms of the other.</b><br>
Use the rule:</p>
<p>x<sup>a</sup> = c gives (x<sup>a</sup>)<sup>1/a</sup> = c<sup>1/a</sup> and from this it follows that x = c<sup>1/a</sup>.</p></div>

<div class="example"><div class="box-title">Example <span class="nl">Voorbeeld</span></div>
<p>Rewrite s = 1,25 · r<sup>0,25</sup> into the form r = a · s<sup>b</sup>. Round the values of a and b to two decimals if necessary.</p>
<p><b>Solution</b> <span class="nl">Oplossing</span></p>
<p>1,25 · r<sup>0,25</sup> = s gives r<sup>0,25</sup> = <span class="frac"><span>1</span><span>1,25</span></span>s<br>
r = (<span class="frac"><span>1</span><span>1,25</span></span>s)<sup>1/0,25</sup> in other words r = (<span class="frac"><span>1</span><span>1,25</span></span>s)<sup>4</sup><br>
r = (<span class="frac"><span>1</span><span>1,25</span></span>)<sup>4</sup> · s<sup>4</sup> and so r ≈ 0,41 · s<sup>4</sup>.</p></div>
<p class="note">The Dutch book uses a decimal comma: 1,25 means 1.25.</p>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 15</div>
<p>Rewrite into the form K = a · N<sup>b</sup>. Round the values of a and b to two decimals if necessary.</p>
<p>a. N = 0,25 · K<sup>5</sup> &nbsp; b. N = ½ · K<sup>⅓</sup> &nbsp; c. N = 8 · K<sup>2,5</sup> &nbsp; d. N = 1,2 · K<sup>−0,3</sup> &nbsp; e. N = 2,8 · K<sup>1,67</sup> &nbsp; f. N = 0,01 · K<sup>−1½</sup></p>
<details class="answer"><summary>Show answer</summary><div>
<p>Method each time: divide by the number, then raise both sides to the power 1/(exponent).</p>
<p>a. <span class="calc">K^5 = N/0.25 = 4N
K = (4N)^(1/5) = 4^0.2 · N^0.2
K ≈ 1.32 · N^0.2</span></p>
<p>b. <span class="calc">K^(1/3) = 2N
K = (2N)^3 = 8N^3</span></p>
<p>c. <span class="calc">K^2.5 = N/8
K = (N/8)^(1/2.5) = (1/8)^0.4 · N^0.4
K ≈ 0.44 · N^0.4</span></p>
<p>d. <span class="calc">K^(−0.3) = N/1.2
K = (N/1.2)^(1/−0.3) = (1/1.2)^(−3.333...) · N^(−3.333...)
K ≈ 1.84 · N^(−3.33)</span></p>
<p>e. <span class="calc">K^1.67 = N/2.8
K = (1/2.8)^(1/1.67) · N^(1/1.67)
K ≈ 0.54 · N^0.60</span></p>
<p>f. <span class="calc">K^(−1.5) = N/0.01 = 100N
K = (100N)^(1/−1.5) = 100^(−⅔) · N^(−⅔)
K ≈ 0.05 · N^(−0.67)</span></p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">E</span> 16</div>
<p>The material that swimwear is made of affects the resistance against the water. For swimsuits <span class="nl">zwempakken</span> A and B the formulas I<sub>A</sub> = 23,47 · v<sup>2,28</sup> and I<sub>B</sub> = 21,83 · v<sup>2,21</sup> apply. Here I is the effort <span class="nl">inspanning</span> in newtons and v the speed in metres per second.</p>
<p>a. Pieter reaches a speed of 1,65 m/s in swimsuit A. Calculate what speed he can reach with the same effort if he wears swimsuit B.<br>
b. The ratio K = <span class="frac"><span>I<sub>B</sub></span><span>I<sub>A</sub></span></span> shows how many times as large the required effort is when you swim in swimsuit B compared with swimsuit A. This formula can be rewritten into the form K = p · v<sup>q</sup>. Give this rewriting and calculate p and q to two decimals.</p>
<p class="fig">Photo: swimmers diving off the starting blocks into a pool.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a. <span class="calc">I_A = 23.47 · 1.65^2.28 ≈ 73.52 N
Same effort in B: 21.83 · v^2.21 = 73.52
v^2.21 = 73.52 / 21.83 ≈ 3.368
v = 3.368^(1/2.21) ≈ 1.73</span> He can reach about 1,73 m/s. (Check on the GR: Y1 = 21.83X^2.21, Y2 = 73.52, intersect gives x ≈ 1.73.)</p>
<p>b. <span class="calc">K = I_B / I_A = (21.83 · v^2.21) / (23.47 · v^2.28)
K = (21.83/23.47) · v^(2.21 − 2.28)
K ≈ 0.93 · v^(−0.07)</span> So p ≈ 0,93 and q = −0,07.</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> to "turn a formula around", first get the power on its own, then undo the exponent a by raising both sides to the power 1/a. The number in front also gets raised to 1/a.</p>
<p><b>Watch out for:</b> forgetting to apply the 1/a power to the number as well (in E15a, K = 4<sup>0,2</sup>·N<sup>0,2</sup>, not 4·N<sup>0,2</sup>), and rounding too early. She should keep the unrounded value in the GR.</p>
<p><b>Ask her:</b></p>
<ul><li>"If K<sup>4</sup> = N, what is K?" (K = N<sup>¼</sup>)</li>
<li>"If K<sup>−0,5</sup> = N, what is K?" (K = N<sup>−2</sup>, because 1/−0,5 = −2)</li>
<li>"In E16b, why do you subtract the exponents?" (You divide two powers of v.)</li></ul></div>
`
});

window.PAGES.push({
  id: "p084", order: 84, book: 84, group: GROUP,
  title: "Test yourself T1–T5",
  img: "images/p084.jpg",
  html: `
<h2>Test yourself <span class="nl">Test jezelf</span></h2>
<p>This is the end-of-chapter self-test. She should try it without looking at the answers, like a real test.</p>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 1</div>
<p>Write without brackets and as short as possible.</p>
<p>a. <span class="frac"><span>(2x)<sup>3</sup></span><span>4x</span></span> &nbsp; b. (<span class="frac"><span>4x<sup>3</sup></span><span>x<sup>2</sup></span></span>)<sup>2</sup> &nbsp; c. <span class="frac"><span>6x<sup>7</sup></span><span>3x<sup>2</sup></span></span> &nbsp; d. <span class="frac"><span>18x<sup>2</sup> · x<sup>6</sup></span><span>(3x<sup>2</sup>)<sup>3</sup></span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a. 8x^3 / (4x) = 2x^2
b. (4x)^2 = 16x^2
c. 2x^5
d. 18x^8 / (27x^6) = ⅔x^2</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 2</div>
<p>Rewrite into the form B = p · A<sup>q</sup>.</p>
<p>a. A = B<sup>6</sup> &nbsp; b. A = 4 · B<sup>−3</sup> &nbsp; c. A = −7 · B<sup>3/5</sup> &nbsp; d. A = 5 · B<sup>0,81</sup> &nbsp; e. A = <sup>11</sup>√(B<sup>2</sup>) &nbsp; f. A = 8 · <sup>7</sup>√(B<sup>5</sup>)</p>
<details class="answer"><summary>Show answer</summary><div>
<p>The book gives no rounding instruction here; two decimals is sensible.</p>
<span class="calc">a. B = A^(1/6)
b. B^(−3) = A/4 ⇒ B = (A/4)^(−1/3) = 4^(1/3) · A^(−1/3) ≈ 1.59 · A^(−0.33)
c. B^(3/5) = −A/7 ⇒ B = (−A/7)^(5/3) = −(1/7)^(5/3) · A^(5/3) ≈ −0.04 · A^(1.67)
   (here A is negative, because B^(3/5) is positive)
d. B^0.81 = A/5 ⇒ B = (A/5)^(1/0.81) = 5^(−1.23...) · A^(1.23...) ≈ 0.14 · A^1.23
e. A = B^(2/11) ⇒ B = A^(11/2) = A^5.5
f. A = 8 · B^(5/7) ⇒ B = (A/8)^(7/5) = 8^(−1.4) · A^1.4 ≈ 0.05 · A^1.4</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 3</div>
<p>Solve <span class="nl">Los op</span>.</p>
<p>a. x<sup>5</sup> = −8 &nbsp; b. 3x<sup>2</sup> + 2x<sup>5</sup> = 0 &nbsp; c. p<sup>¼</sup> = 10 &nbsp; d. x<sup>−4</sup> = −3<br>
e. 3z<sup>⅔</sup> = 12 &nbsp; f. x<sup>3</sup> = 2x<sup>4</sup> &nbsp; g. 13 − 6 · p<sup>1,25</sup> = 1 &nbsp; h. x<sup>5</sup> = 2x<sup>2</sup>√x</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a. x = −⁵√8 ≈ −1.52    (odd power, so a negative answer is allowed)
b. x^2(3 + 2x^3) = 0 ⇒ x = 0 or x^3 = −1.5 ⇒ x = 0 or x = −∛1.5 ≈ −1.14
c. p = 10^4 = 10 000
d. x^(−4) = 1/x^4 is always positive ⇒ no solution
e. z^(2/3) = 4 ⇒ z = 4^(3/2) = 8
f. x^3 − 2x^4 = 0 ⇒ x^3(1 − 2x) = 0 ⇒ x = 0 or x = ½
g. 6p^1.25 = 12 ⇒ p^1.25 = 2 ⇒ p = 2^0.8 ≈ 1.74
h. x^5 = 2x^2.5 ⇒ x^2.5(x^2.5 − 2) = 0 ⇒ x = 0 or x = 2^0.4 ≈ 1.32</span>
<p>In e the book's convention for fractional exponents is z &gt; 0, so z = 8 only.</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 4</div>
<p>You are given the graphs of the functions f(x) = 3 · x<sup>1/5</sup> and g(x) = −2 · <sup>6</sup>√x.</p>
<p>a. Find out which graph belongs to f and which to g.<br>
b. How many points of intersection does the line y = x have with graph A? And how many with graph B?<br>
c. Calculate the coordinates of the points of intersection of graph A with the line y = x.<br>
d. You are given the function p(x) = f(x) · g(x). Rewrite the formula of p into p(x) = a · x<sup>b</sup>.<br>
e. You are also given the function h(x) = x<sup>2</sup> · <sup>8</sup>√(x<sup>7</sup>). Write the formula of q(x) = g(x) · h(x) in the form q(x) = a · x<sup>b</sup> · <sup>n</sup>√(x<sup>m</sup>).</p>
<p class="fig">Figure: grid with x from 0 to 9 and y from −5 to 5. Blue graph A starts at the origin, rises steeply and then flattens, reaching about 4.5 at x = 9. Red graph B starts at the origin, drops steeply and then flattens, reaching about −3 at x = 9.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a. f(1) = 3 and f is positive, so f is graph A. g(1) = −2 and g is negative, so g is graph B.</p>
<p>b. With A: 2 points of intersection (the origin and one more point, near x ≈ 4). With B: 1 point (only the origin; B lies below the x-axis while y = x is above it for x &gt; 0).</p>
<p>c. <span class="calc">3x^(1/5) = x
x = 0 or 3 = x^(4/5)   (divide by x^(1/5))
x = 3^(5/4) ≈ 3.95</span> Points: (0, 0) and (3<sup>5/4</sup>, 3<sup>5/4</sup>) ≈ (3,95; 3,95).</p>
<p>d. <span class="calc">p(x) = 3x^(1/5) · −2x^(1/6) = −6 · x^(1/5 + 1/6) = −6 · x^(11/30)</span></p>
<p>e. <span class="calc">h(x) = x^2 · x^(7/8) = x^(23/8)
q(x) = −2x^(1/6) · x^(23/8) = −2 · x^(4/24 + 69/24) = −2 · x^(73/24)
73/24 = 3 + 1/24
q(x) = −2 · x^3 · ²⁴√x</span> So a = −2, b = 3, n = 24, m = 1.</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 5</div>
<p>Simplify to a single power <span class="nl">één macht</span>.</p>
<p>a. <span class="frac"><span>c<sup>5</sup> · c<sup>2</sup></span><span>c<sup>4</sup></span></span> &nbsp; b. <span class="frac"><span>(d<sup>2</sup>)<sup>6</sup></span><span>d<sup>7</sup></span></span> &nbsp; c. <span class="frac"><span>4w<sup>5</sup></span><span>2w<sup>3</sup></span></span> &nbsp; d. <span class="frac"><span>2k · k<sup>11</sup></span><span>3k<sup>7</sup></span></span></p>
<div class="note"><div class="box-title">Translator's note</div><p>The exponent in the denominator of b is blurry in the photo; it looks like d<sup>7</sup>, and the answer below assumes that.</p></div>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a. c^7 / c^4 = c^3
b. d^12 / d^7 = d^5
c. 2w^2
d. 2k^12 / (3k^7) = ⅔k^5</span>
</div></details></div>

<div class="note"><div class="box-title">Translator's note</div><p>A shadow covers the lower half of this photo; the text was still readable in a full-size crop. On the right edge you can see the start of page 85 (T6–T9), translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p085", order: 85, book: 85, group: GROUP,
  title: "Test yourself T6–T9",
  img: "images/p085.jpg",
  html: `
<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 6</div>
<p>Simplify the expressions (with x &gt; 0) and write them without negative or fractional exponents.</p>
<p>a. 2x<sup>2½</sup> · 7x<sup>−4</sup> &nbsp; b. x<sup>1/5</sup> &nbsp; c. 3x<sup>¾</sup> &nbsp; d. <span class="frac"><span>3x<sup>−1</sup> · x<sup>½</sup></span><span><sup>3</sup>√x</span></span><br>
e. x<sup>−2½</sup> &nbsp; f. 2x<sup>2/5</sup> · x<sup>−1</sup> &nbsp; g. (3x<sup>⅓</sup>)<sup>2</sup> &nbsp; h. <span class="frac"><span>6x<sup>3</sup> · x<sup>−1½</sup></span><span>2√x</span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a. 14x^(−1½) = 14 / (x√x)
b. ⁵√x
c. 3 · ⁴√(x^3)
d. 3x^(−1 + ½ − ⅓) = 3x^(−5/6) = 3 / ⁶√(x^5)
e. 1 / x^(2½) = 1 / (x^2 √x)
f. 2x^(−3/5) = 2 / ⁵√(x^3)
g. 9x^(⅔) = 9 · ∛(x^2)
h. 3x^(3 − 1½ − ½) = 3x</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 7</div>
<p>You are given the functions f(x) = x<sup>2</sup> and g(x) = x<sup>3</sup>. Look at these functions on the interval [0, →⟩.</p>
<p>a. The line x = 1½ intersects the graph of f at point A and the graph of g at point B. Calculate AB.<br>
b. The line y = 10 intersects the graph of f at point D and the graph of g at point C. Calculate CD. Give your answer to two decimals.</p>
<p class="fig">Figure: graphs of f (red) and g (green) for x from 0 to 3, a vertical line at x = 1½ with B on g above A on f, and a horizontal line y = 10 with C on g (near x ≈ 2.2) and D on f (near x ≈ 3.2).</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a. <span class="calc">A = (1.5; 1.5^2) = (1.5; 2.25)
B = (1.5; 1.5^3) = (1.5; 3.375)
AB = 3.375 − 2.25 = 1.125 = 1⅛</span></p>
<p>b. <span class="calc">D: x^2 = 10 ⇒ x = √10 ≈ 3.162
C: x^3 = 10 ⇒ x = ∛10 ≈ 2.154
CD = √10 − ∛10 ≈ 1.01</span></p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 8</div>
<p>The amount of liquid that flows through a pipe per second depends on the radius <span class="nl">straal</span> of the pipe. But the pressure difference <span class="nl">drukverschil</span> and the thickness (viscosity) of the liquid <span class="nl">vloeistofdikte</span> also have an influence. For a fixed pressure difference the formula V = p · R<sup>4</sup> applies.</p>
<p>In this formula V is the amount of liquid in litres per second that flows through the pipe and R is the radius of the pipe in cm. In the formula p is a constant that depends on the pressure difference and the thickness of the liquid.</p>
<p>Calculate by what percentage the amount of liquid increases if the radius of the pipe is made 20% larger.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">New radius 1.2R
V_new = p · (1.2R)^4 = 1.2^4 · pR^4 = 2.0736 · V
Increase: 2.0736 − 1 = 1.0736</span>
<p>The amount of liquid increases by about 107,4%. (It more than doubles.)</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">T</span> 9</div>
<p>The walking speed of all sorts of animals turns out to satisfy, approximately, the formula v = 0,78 · s<sup>1,67</sup> · h<sup>−1,16</sup>. In this formula s is the step length <span class="nl">stapgrootte</span> in metres, h is the hip height <span class="nl">heuphoogte</span> in metres and v is the speed in m/s.</p>
<p>a. For humans the hip height is about 80 cm, and when walking calmly the step length is about 90 cm. Calculate the speed.<br>
b. A proud father goes for a walk with his daughter on a Sunday afternoon. The father's hip height is twice that of his daughter. The father takes steps of 85 cm. How long do the daughter's steps have to be to keep up with her father?</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a. Convert to metres first: s = 0,9 and h = 0,8.
<span class="calc">v = 0.78 · 0.9^1.67 · 0.8^(−1.16) ≈ 0.85</span> The speed is about 0,85 m/s.</p>
<p>b. Call the daughter's hip height h; the father's is 2h. Same speed:
<span class="calc">0.78 · s^1.67 · h^(−1.16) = 0.78 · 0.85^1.67 · (2h)^(−1.16)
s^1.67 · h^(−1.16) = 0.85^1.67 · 2^(−1.16) · h^(−1.16)
s^1.67 = 0.85^1.67 · 2^(−1.16)
s = 0.85 · 2^(−1.16/1.67) ≈ 0.525</span> Her steps must be about 53 cm (0,53 m).</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> this self-test covers the whole chapter: the rules for powers (T1, T5), roots as fractional exponents (T4, T6), turning a formula around (T2), solving power equations (T3) and using power formulas in context (T7–T9). If she can do these without help, she is ready for the chapter test.</p>
<p><b>Common mistakes:</b> forgetting x = 0 as a solution when you can factor out a power of x (T3b, f, h); thinking x<sup>−4</sup> can be negative (T3d); in T8 answering "20%" or "80%" instead of using 1,2<sup>4</sup>; forgetting to convert cm to m (T9a).</p>
<p><b>Ask her:</b></p>
<ul><li>"Why is there no solution to x<sup>−4</sup> = −3?" (x<sup>−4</sup> = 1/x<sup>4</sup> and x<sup>4</sup> is never negative.)</li>
<li>"If the radius goes up by 20%, why does R<sup>4</sup> go up by much more?" (Because 1,2 is multiplied by itself 4 times: 1,2<sup>4</sup> ≈ 2,07.)</li>
<li>"How do you write x<sup>−2½</sup> without a negative or fractional exponent?" (1/(x<sup>2</sup>√x))</li></ul></div>
`
});
