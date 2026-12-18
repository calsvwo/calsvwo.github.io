// Chapter 2, section 2.4 Solving equations (Vergelijkingen oplossen) – textbook pages 66–69
var GROUP = "Chapter 2 – Power functions";

window.PAGES.push({
  id: "p066", order: 66, book: 66, group: GROUP,
  title: "2.4 Solving equations, exercises 29–31",
  img: "images/p066.jpg",
  html: `
<h2>2.4 Solving equations <span class="nl">vergelijkingen oplossen</span></h2>

<div class="learn"><div class="box-title">You will learn</div>
<ul><li>how to solve an equation with powers <span class="nl">machten</span></li></ul>
<p><b>Learning routes</b> <span class="nl">leerroutes</span>:</p>
<table><tr><th>Route</th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>29–30–31–O32–33–34–35–36–37–O38–38–L6</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>29–30–31–32–33–34–35–36–37–38–39–L6</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>29–31–32–33–34–35–36–37–39–U7–U8–L6</td></tr></table></div>

<div class="text-box"><div class="box-title">Starter</div>
<p>A teacher writes a number of equations with power functions on the board.</p>
<ul><li>Investigate whether x = 0, x = 4, x = 1, x = √5, x = ∛5, x = −√5 and x = 8 are solutions of one or more of the equations.</li></ul>
<p class="fig">Blackboard: x<sup>2</sup> = 5 &nbsp; x<sup>3</sup> = 84 &nbsp; x<sup>4</sup> = 4x &nbsp; x<sup>1/2</sup> = 2 &nbsp; x<sup>−3</sup> = 1 &nbsp; x<sup>2/3</sup> = 4</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">x = 0   : x⁴ = 4x  (0 = 0)
x = 4   : x^(1/2) = 2  (√4 = 2)
x = 1   : x⁻³ = 1  (1/1³ = 1)
x = √5  : x² = 5
x = −√5 : x² = 5  ((−√5)² = 5)
x = 8   : x^(2/3) = 4  ((∛8)² = 2² = 4)
x = ∛5  : none of them (x³ = 5, not 84; and x⁴ = 4x would need x³ = 4)</span>
</div></details></div>

<div class="exercise"><div class="qhead">29</div>
<p><b>a</b> Sketch the graph of f(x) = x<sup>4</sup>.<br>
<b>b</b> How many solutions does the equation x<sup>4</sup> = 16 have?<br>
<b>c</b> Check that x = 2 and x = −2 are solutions of x<sup>4</sup> = 16.<br>
<b>d</b> Check that x = −2 is the only solution of x<sup>5</sup> = −32.<br>
<b>e</b> The equation x<sup>3</sup> = −1000 has as its only solution x = ∛(−1000). Check that ∛(−1000) = −∛1000.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> A U-shaped (bowl) graph through (0, 0), (1, 1) and (−1, 1), symmetric about the y-axis, flatter than a parabola near 0 and steeper outside [−1, 1]. Lowest point (0, 0).</p>
<p><b>b</b> Two: the horizontal line y = 16 cuts the bowl twice.</p>
<p><b>c</b> <span class="calc">2⁴ = 2·2·2·2 = 16
(−2)⁴ = (−2)(−2)(−2)(−2) = 16</span></p>
<p><b>d</b> <span class="calc">(−2)⁵ = −32</span> The graph of x<sup>5</sup> keeps rising (it is increasing everywhere), so the line y = −32 cuts it only once: x = −2 is the only solution.</p>
<p><b>e</b> <span class="calc">(−10)³ = −1000, so ∛(−1000) = −10
10³ = 1000, so −∛1000 = −10   ⇒ equal</span></p>
</div></details></div>

<p class="margin-note"><span class="nl">video icon</span> (play button next to the theory box: there is an explanation clip)</p>
<div class="summary"><div class="box-title">Theory</div>
<p>The solution of the equation x<sup>n</sup> = c, with n a positive whole number, is:</p>
<ul>
<li>x = <sup>n</sup>√c if n is odd <span class="nl">oneven</span>;</li>
<li>x = <sup>n</sup>√c or x = −<sup>n</sup>√c if n is even <span class="nl">even</span> and c ≥ 0;</li>
<li>no solution if n is even and c &lt; 0.</li>
</ul></div>

<div class="example"><div class="box-title">Example</div>
<p><b>1.</b> Solve 2x<sup>3</sup> = 54.</p>
<p><b>Solution</b><span class="calc">2x³ = 54
x³ = 27
n is odd, so one solution.
x = ∛27  so  x = 3</span></p>
<p><b>2.</b> Solve p<sup>6</sup> + 5 = 12.</p>
<p><b>Solution</b><span class="calc">p⁶ + 5 = 12
p⁶ = 7
n is even, so two solutions (7 &gt; 0).
p = ⁶√7  or  p = −⁶√7</span></p>
<div class="note"><div class="box-title">Translator's note</div><p>The second example is cut off at the right edge of this photo; the missing part is visible at the left edge of the photo of page 67 and has been filled in from there.</p></div>
</div>

<div class="exercise"><div class="qhead">30 <span class="nl">H icon</span></div>
<p>Solve <span class="nl">los op</span>.</p>
<p><b>a</b> x<sup>5</sup> = 32 &nbsp; <b>b</b> p<sup>4</sup> = 20 &nbsp; <b>c</b> y<sup>3</sup> = −12 &nbsp; <b>d</b> q<sup>4</sup> − 47 = 34 &nbsp; <b>e</b> 7 + 2k<sup>8</sup> = 4 &nbsp; <b>f</b> 0,2x<sup>3</sup> = −12</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  x⁵ = 32, odd ⇒ x = ⁵√32 = 2
b  p⁴ = 20, even, 20 &gt; 0 ⇒ p = ⁴√20 or p = −⁴√20   (≈ ±2,11)
c  y³ = −12, odd ⇒ y = ∛(−12) = −∛12   (≈ −2,29)
d  q⁴ = 81 ⇒ q = ⁴√81 = 3 or q = −3
e  2k⁸ = −3 ⇒ k⁸ = −1,5; even power and negative ⇒ no solution
f  x³ = −12 / 0,2 = −60 ⇒ x = ∛(−60) = −∛60   (≈ −3,91)</span>
</div></details></div>

<div class="exercise"><div class="qhead">31</div>
<p>On the sheet a start has been made on solving the equation x<sup>−5</sup> = 3.</p>
<p class="fig">Notepad sheet: step 1: x<sup>−5</sup> = 3 gives <span class="frac"><span>1</span><span>x<sup>5</sup></span></span> = 3 &nbsp; step 2: so 3x<sup>5</sup> = 1</p>
<p><b>a</b> Explain what happens in steps 1 and 2.<br>
<b>b</b> Finish solving the equation.<br>
<b>c</b> Show that you can also solve the equation by multiplying the left and right sides by x<sup>5</sup>.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Step 1: x<sup>−5</sup> is rewritten without a negative exponent: x<sup>−5</sup> = 1/x<sup>5</sup>. Step 2: both sides are multiplied by x<sup>5</sup> ("cross-multiplying"): 1 = 3x<sup>5</sup>.</p>
<p><b>b</b> <span class="calc">3x⁵ = 1
x⁵ = 1/3
x = ⁵√(1/3)   (≈ 0,80)</span></p>
<p><b>c</b> <span class="calc">x⁻⁵ · x⁵ = 3 · x⁵
x⁰ = 3x⁵
1 = 3x⁵  ⇒ same as step 2, so x = ⁵√(1/3)</span></p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> to solve x<sup>n</sup> = c, first get the power on its own, then "undo" it with the n-th root. Odd power: always exactly one answer (also for negative c). Even power: two answers (plus and minus) if c is positive, none if c is negative.</p>
<p><b>Ask her:</b> "How many solutions has x<sup>6</sup> = −2?" (None: an even power is never negative.)</p></div>
`
});

window.PAGES.push({
  id: "p067", order: 67, book: 67, group: GROUP,
  title: "2.4 Exercises 32–36, fractional exponents",
  img: "images/p067.jpg",
  html: `
<p class="margin-note">Supportive route → do exercise O32 (page 69)</p>

<div class="exercise"><div class="qhead">32</div>
<p>Solve.</p>
<p><b>a</b> x<sup>−5</sup> = 8 &nbsp; <b>b</b> x<sup>−4</sup> = 3 &nbsp; <b>c</b> x<sup>−6</sup> = <span class="frac"><span>1</span><span>4</span></span> &nbsp; <b>d</b> 6x<sup>−3</sup> = 4 &nbsp; <b>e</b> 8x<sup>−1</sup> + 9 = 10 &nbsp; <b>f</b> 100 − 5x<sup>−2</sup> = 80</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Method: write x<sup>−n</sup> = 1/x<sup>n</sup>, multiply by x<sup>n</sup>, then take the root.</p>
<span class="calc">a  1/x⁵ = 8 ⇒ 8x⁵ = 1 ⇒ x⁵ = 1/8 ⇒ x = ⁵√(1/8)   (≈ 0,66)
b  1/x⁴ = 3 ⇒ x⁴ = 1/3 ⇒ x = ⁴√(1/3) or x = −⁴√(1/3)   (≈ ±0,76)
c  1/x⁶ = 1/4 ⇒ x⁶ = 4 ⇒ x = ⁶√4 or x = −⁶√4   (= ±∛2 ≈ ±1,26)
d  x⁻³ = 4/6 = 2/3 ⇒ x³ = 3/2 ⇒ x = ∛1,5   (≈ 1,14)
e  8x⁻¹ = 1 ⇒ x⁻¹ = 1/8 ⇒ x = 8
f  −5x⁻² = −20 ⇒ x⁻² = 4 ⇒ x² = 1/4 ⇒ x = 1/2 or x = −1/2</span>
</div></details></div>

<div class="exercise"><div class="qhead">33</div>
<p>On the sheet the equation x<sup>2/3</sup> = 5 has been solved.</p>
<p class="fig">Notepad sheet: x<sup>2/3</sup> = 5 &nbsp; step 1: (x<sup>2/3</sup>)<sup>3/2</sup> = 5<sup>3/2</sup> &nbsp; step 2: x<sup>1</sup> = 5<sup>3/2</sup> &nbsp; step 3: x = √(5<sup>3</sup>) = √125</p>
<p><b>a</b> In step 1 the left and right sides have been raised to the power <span class="frac"><span>3</span><span>2</span></span>. Why is it handy to raise x<sup>2/3</sup> to the power <span class="frac"><span>3</span><span>2</span></span>?<br>
<b>b</b> Which rule of arithmetic <span class="nl">rekenregel</span> shows that (x<sup>2/3</sup>)<sup>3/2</sup> is equal to x?<br>
<b>c</b> The solution √125 can be simplified further to p√5. Calculate p.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Because <sup>2</sup>/<sub>3</sub> · <sup>3</sup>/<sub>2</sub> = 1, so you are left with x<sup>1</sup> = x: x is on its own.</p>
<p><b>b</b> The power-of-a-power rule: (a<sup>p</sup>)<sup>q</sup> = a<sup>p·q</sup>. Here <span class="calc">(x^(2/3))^(3/2) = x^(2/3 · 3/2) = x¹ = x</span></p>
<p><b>c</b> <span class="calc">√125 = √(25 · 5) = √25 · √5 = 5√5  ⇒ p = 5</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">34 <span class="nl">H icon</span></div>
<p>Solve for x ≥ 0.</p>
<p><b>a</b> x<sup>3/7</sup> = 8 &nbsp; <b>b</b> x<sup>5/9</sup> = 6 &nbsp; <b>c</b> x<sup>1½</sup> = 4 &nbsp; <b>d</b> 5x<sup>4/5</sup> = 10 &nbsp; <b>e</b> 4x<sup>−3/4</sup> = 8 &nbsp; <b>f</b> 3x<sup>−2½</sup> + 8 = 14</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Method: get the power alone, then raise both sides to the reciprocal (flipped) exponent.</p>
<span class="calc">a  x = 8^(7/3) = (∛8)⁷ = 2⁷ = 128
b  x = 6^(9/5)   (≈ 25,16)
c  x^(3/2) = 4 ⇒ x = 4^(2/3) = ∛16 = 2∛2   (≈ 2,52)
d  x^(4/5) = 2 ⇒ x = 2^(5/4) = ⁴√32 = 2·⁴√2   (≈ 2,38)
e  x^(−3/4) = 2 ⇒ x = 2^(−4/3) = 1/∛16   (≈ 0,40)
f  3x^(−5/2) = 6 ⇒ x^(−5/2) = 2 ⇒ x = 2^(−2/5) = 1/⁵√4   (≈ 0,76)</span>
</div></details></div>

<div class="exercise"><div class="qhead">35</div>
<p>You can also solve a power equation with a decimal number as exponent in the way of exercise 33. On the sheet a start has been made on solving x<sup>1,35</sup> = 15.</p>
<p class="fig">Notepad sheet: x<sup>1,35</sup> = 15 &nbsp; (x<sup>1,35</sup>)<sup>1/1,35</sup> = 15<sup>1/1,35</sup> &nbsp; x = …</p>
<p><b>a</b> Why is it handy to raise the left and right sides to the power <span class="frac"><span>1</span><span>1,35</span></span>?<br>
<b>b</b> Give the solution of x<sup>1,35</sup> = 15 to two decimal places.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Because 1,35 · <sup>1</sup>/<sub>1,35</sub> = 1, so the left side becomes x<sup>1</sup> = x.</p>
<p><b>b</b> <span class="calc">x = 15^(1/1,35) ≈ 7,43
GR: 15^(1/1.35) — type the brackets around 1/1.35!</span></p>
</div></details></div>

<div class="summary"><div class="box-title">Theory</div>
<p>Equations of the form x<sup>a</sup> = c in which a is a fraction <span class="nl">gebroken getal</span> are solved with the rule:</p>
<p>From x<sup>a</sup> = c it follows that x = c<sup>1/a</sup>, with c &gt; 0.</p></div>

<div class="example"><div class="box-title">Example</div>
<p>Solve x<sup>1,7</sup> = 10. Round to two decimal places.</p>
<p><b>Solution</b><br>Raise the left and right sides to the power <span class="frac"><span>1</span><span>1,7</span></span>.<br>This gives x = 10<sup>1/1,7</sup> ≈ 3,87.</p>
<div class="note"><div class="box-title">Translator's note</div><p>The book prints "Lop op" here, a typo for "Los op" (Solve).</p></div></div>

<div class="exercise"><div class="qhead">36</div>
<p>Solve. Round to two decimal places.</p>
<p><b>a</b> x<sup>3,26</sup> = 42 &nbsp; <b>b</b> x<sup>1,987</sup> = 6,23 &nbsp; <b>c</b> x<sup>−0,35</sup> = 0,975 &nbsp; <b>d</b> 5x<sup>1,8</sup> = 100 &nbsp; <b>e</b> 6x<sup>−2,3</sup> + 7 = 25 &nbsp; <b>f</b> 45 − 8x<sup>0,3498</sup> = 0</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  x = 42^(1/3,26) ≈ 3,15
b  x = 6,23^(1/1,987) ≈ 2,51
c  x = 0,975^(1/−0,35) = 0,975^(−1/0,35) ≈ 1,08
d  x^1,8 = 20 ⇒ x = 20^(1/1,8) ≈ 5,28
e  6x^−2,3 = 18 ⇒ x^−2,3 = 3 ⇒ x = 3^(−1/2,3) ≈ 0,62
f  8x^0,3498 = 45 ⇒ x^0,3498 = 5,625 ⇒ x = 5,625^(1/0,3498) ≈ 139,45</span>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> with fraction or decimal exponents, "undo" the exponent by raising both sides to 1 divided by that exponent (e.g. power 2/3 → raise to 3/2). Only x ≥ 0 counts here, so there is just one answer.</p>
<p><b>Common mistake:</b> on the calculator typing 15^1/1.35 without brackets; that gives 15 ÷ 1,35. It must be 15^(1/1.35).</p>
<p><b>Ask her:</b> "To solve x<sup>0,5</sup> = 3, what power do you raise both sides to?" (1/0,5 = 2, so x = 9.)</p></div>
`
});

window.PAGES.push({
  id: "p068", order: 68, book: 68, group: GROUP,
  title: "2.4 Two power functions, exercises 37–39",
  img: "images/p068.jpg",
  html: `
<div class="exercise"><div class="qhead">37</div>
<p>Nelleke is going to solve the equation 8x<sup>5</sup> = x<sup>7</sup>. On the sheet you can see how she starts.</p>
<p class="fig">Notepad sheet (labelled "Nelleke"): 8x<sup>5</sup> = x<sup>7</sup> &nbsp; 8x<sup>5</sup> − x<sup>7</sup> = 0 &nbsp; x<sup>5</sup>(8 − …) = 0</p>
<p><b>a</b> Finish the calculation. Write down the exact solutions.<br>
<b>b</b> Linda solves the equation 8x<sup>5</sup> = x<sup>7</sup> by dividing the left and right sides by x<sup>5</sup>. Which equation is she then left with?<br>
<b>c</b> Linda is doing it wrong. Which solution does she miss?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> <span class="calc">x⁵(8 − x²) = 0
x⁵ = 0  or  8 − x² = 0
x = 0   or  x² = 8
x = 0  or  x = √8 = 2√2  or  x = −2√2</span></p>
<p><b>b</b> 8 = x<sup>2</sup>.</p>
<p><b>c</b> x = 0. Dividing by x<sup>5</sup> is not allowed when x = 0, so that solution gets lost.</p>
</div></details></div>

<p class="margin-note"><span class="nl">video icon</span> (play button next to the theory box)</p>
<div class="summary"><div class="box-title">Theory</div>
<p>You can solve an equation with two power functions by using:</p>
<ul>
<li>From A · B = 0 it follows that A = 0 or B = 0. To do this, you first rearrange the equation so one side is zero <span class="nl">herleiden op nul</span> and take the largest possible power of x outside the brackets <span class="nl">buiten haakjes halen</span>.</li>
<li>From A · B = A · C it follows that A = 0 or B = C.</li>
</ul></div>

<div class="example"><div class="box-title">Example 1</div>
<p>Solve x<sup>5</sup> = −4x<sup>2</sup>.</p>
<p><b>Solution</b><span class="calc">x⁵ + 4x² = 0
x²(x³ + 4) = 0
x² = 0  or  x³ + 4 = 0
x = 0   or  x³ = −4
x = 0   or  x = ∛(−4)  (= −∛4)</span></p></div>

<div class="example"><div class="box-title">Example 2</div>
<p>Solve x<sup>6</sup> = 2x<sup>2</sup>.</p>
<p><b>Solution</b><span class="calc">x⁴ · x² = 2 · x²
x² = 0  or  x⁴ = 2
x = 0  or  x = ⁴√2  or  x = −⁴√2</span></p></div>

<p class="margin-note">Supportive route → do exercise O38 (page 69)</p>

<div class="exercise"><div class="qhead">38 <span class="nl">H icon</span></div>
<p>Solve.</p>
<p><b>a</b> x<sup>6</sup> = 4x<sup>4</sup> &nbsp; <b>b</b> −3x<sup>13</sup> = 9x<sup>8</sup> &nbsp; <b>c</b> 5x<sup>3</sup> = 80x<sup>7</sup> &nbsp; <b>d</b> ½x<sup>9</sup> + 5x<sup>5</sup> = 0 &nbsp; <b>e</b> 3x<sup>2</sup> = 12x√x &nbsp; <b>f</b> x<sup>2</sup> = 2∛x</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  x⁴ · x² = 4 · x⁴ ⇒ x⁴ = 0 or x² = 4
   x = 0 or x = 2 or x = −2
b  −3x¹³ − 9x⁸ = 0 ⇒ −3x⁸(x⁵ + 3) = 0
   x = 0 or x⁵ = −3 ⇒ x = 0 or x = −⁵√3
c  5x³ − 80x⁷ = 0 ⇒ 5x³(1 − 16x⁴) = 0
   x = 0 or x⁴ = 1/16 ⇒ x = 0 or x = ½ or x = −½
d  ½x⁵(x⁴ + 10) = 0 ⇒ x = 0 or x⁴ = −10 (impossible)
   x = 0
e  (x ≥ 0)  3x² = 12x^1½ ⇒ 3x² − 12x^1½ = 0 ⇒ 3x^1½(x^½ − 4) = 0
   x = 0 or √x = 4 ⇒ x = 0 or x = 16
f  x² = 2x^(1/3) ⇒ x² − 2x^(1/3) = 0 ⇒ x^(1/3)(x^(5/3) − 2) = 0
   x = 0 or x^(5/3) = 2 ⇒ x = 2^(3/5) = ⁵√8
   x = 0 or x = ⁵√8   (≈ 1,52)</span>
<p>(In f, negative x cannot be a solution: x<sup>2</sup> would be positive but 2∛x negative.)</p>
</div></details></div>

<div class="exercise"><div class="qhead">39 <span class="nl">video icon</span></div>
<p>Solve. Give an exact answer if possible.</p>
<p><b>a</b> 5x<sup>−3</sup> = 80x<sup>7</sup> &nbsp; <b>b</b> 3x<sup>−2</sup> = 12 &nbsp; <b>c</b> 2x<sup>3,67</sup> − 5x<sup>2,44</sup> = 0 &nbsp; <b>d</b> 4x<sup>3¼</sup> = 5x<sup>3</sup> &nbsp; <b>e</b> 3x<sup>2,45</sup> + 5 = 80 &nbsp; <b>f</b> 3x<sup>2,45</sup> = x</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  x ≠ 0; multiply by x³: 5 = 80x¹⁰ ⇒ x¹⁰ = 1/16
   x = ¹⁰√(1/16) = ⁵√(1/4) or x = −⁵√(1/4)   (≈ ±0,76)
b  x⁻² = 4 ⇒ x² = 1/4 ⇒ x = ½ or x = −½
c  (x ≥ 0)  x^2,44(2x^1,23 − 5) = 0
   x = 0 or x^1,23 = 2,5 ⇒ x = 2,5^(1/1,23) ≈ 2,11
   (not nicer exactly: x = 0 or x ≈ 2,11)
d  (x ≥ 0)  4x^3¼ − 5x³ = 0 ⇒ x³(4x^¼ − 5) = 0
   x = 0 or x^¼ = 5/4 ⇒ x = (5/4)⁴ = 625/256
e  3x^2,45 = 75 ⇒ x^2,45 = 25 ⇒ x = 25^(1/2,45) ≈ 3,72
f  (x ≥ 0)  3x^2,45 − x = 0 ⇒ x(3x^1,45 − 1) = 0
   x = 0 or x^1,45 = 1/3 ⇒ x = (1/3)^(1/1,45) ≈ 0,47</span>
<p>With decimal exponents the book only allows x ≥ 0, so there are no negative solutions in c–f.</p>
</div></details></div>

<p class="margin-note">Challenging route → do exercises U7 and U8 (page 69)</p>
`
});

window.PAGES.push({
  id: "p069", order: 69, book: 69, group: GROUP,
  title: "2.4 Supportive O32, O38 and challenging U7, U8",
  img: "images/p069.jpg",
  html: `
<h3>Supportive exercises <span class="nl">ondersteunende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 32</div>
<p>In this exercise you are going to solve the equation 2x<sup>−4</sup> − 7 = 5.</p>
<p><b>a</b> Show that the equation can be rearranged to x<sup>−4</sup> = 6.<br>
<b>b</b> Write x<sup>−4</sup> without a negative exponent.<br>
<b>c</b> Fill in: from x<sup>−4</sup> = 6 it follows that <span class="frac"><span>1</span><span>x<sup>4</sup></span></span> = 6 and so 6x<sup>4</sup> = …<br>
<b>d</b> Write the equation in the form x<sup>4</sup> = c. How many solutions does the equation have?<br>
<b>e</b> Fill in: the solution is x = <sup>4</sup>√… or x = −<sup>4</sup>√…</p>
<p>Solve.</p>
<p><b>f</b> x<sup>−3</sup> = 8 &nbsp; <b>g</b> x<sup>−5</sup> = 24 &nbsp; <b>h</b> x<sup>−2</sup> = <span class="frac"><span>1</span><span>4</span></span> &nbsp; <b>i</b> 8x<sup>−5</sup> = 1 &nbsp; <b>j</b> 3x<sup>−1</sup> − 2 = 7 &nbsp; <b>k</b> 79 − 4x<sup>−4</sup> = 15</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  2x⁻⁴ − 7 = 5 ⇒ 2x⁻⁴ = 12 ⇒ x⁻⁴ = 6
b  x⁻⁴ = 1/x⁴
c  6x⁴ = 1
d  x⁴ = 1/6; even power and 1/6 &gt; 0 ⇒ two solutions
e  x = ⁴√(1/6) or x = −⁴√(1/6)   (≈ ±0,64)
f  x³ = 1/8 ⇒ x = ∛(1/8) = ½
g  x⁵ = 1/24 ⇒ x = ⁵√(1/24)   (≈ 0,53)
h  x² = 4 ⇒ x = 2 or x = −2
i  x⁻⁵ = 1/8 ⇒ x⁵ = 8 ⇒ x = ⁵√8   (≈ 1,52)
j  3x⁻¹ = 9 ⇒ x⁻¹ = 3 ⇒ x = 1/3
k  −4x⁻⁴ = −64 ⇒ x⁻⁴ = 16 ⇒ x⁴ = 1/16 ⇒ x = ½ or x = −½</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 38</div>
<p>On the sheet a start has been made on solving the equation 12x<sup>3</sup> = 4x<sup>5½</sup>. In step 1 the equation has been rearranged to zero; in step 2 the two-term expression <span class="nl">tweeterm</span> has been factorised <span class="nl">ontbonden in factoren</span>.</p>
<p class="fig">Notepad sheet: 12x<sup>3</sup> = 4x<sup>5½</sup> &nbsp; step 1: 12x<sup>3</sup> − 4x<sup>5½</sup> = 0 &nbsp; step 2: 4x<sup>3</sup>(3 − x<sup>2½</sup>) = 0 &nbsp; step 3: 4x<sup>3</sup> = 0 or …</p>
<p><b>a</b> Because the equation has been rearranged to zero and factorised, you can apply the rule "From A · B = 0 it follows that A = 0 or B = 0". Fill in what should go on the dots.<br>
<b>b</b> The first equation 4x<sup>3</sup> = 0 has x = 0 as its solution. The second equation can be rearranged to x<sup>5/2</sup> = 3.<br>
Fill in: (x<sup>5/2</sup>)<sup>…</sup> = 3<sup>…</sup> so x<sup>1</sup> = 3<sup>…</sup>.<br>
<b>c</b> Fill in: the solution is x = 0 or x = √… (a root of some order).</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> 4x<sup>3</sup> = 0 or 3 − x<sup>2½</sup> = 0.</p>
<p><b>b</b> <span class="calc">(x^(5/2))^(2/5) = 3^(2/5)  so  x¹ = 3^(2/5)</span></p>
<p><b>c</b> <span class="calc">3^(2/5) = ⁵√(3²) = ⁵√9
x = 0 or x = ⁵√9   (≈ 1,55)</span></p>
<div class="note"><div class="box-title">Translator's note</div><p>In c the small index of the root sign is printed as dots; it is a fifth root.</p></div>
</div></details></div>

<h3>Challenging exercises <span class="nl">uitdagende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 7</div>
<p><b>a</b> Given are f(x) = 5x<sup>3</sup> and g(x) = x<sup>5</sup>. Apart from at (0, 0), the graphs of f and g intersect each other at the points A and B. Calculate the distance AB.<br>
<b>b</b> x = 1 and x = <sup>4</sup>√5 are solutions of the equation ax<sup>8</sup> − bx<sup>4</sup> = 10. Calculate the value of a and of b, and check whether the equation has any more solutions.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> <span class="calc">5x³ = x⁵ ⇒ x³(5 − x²) = 0 ⇒ x = 0 or x = √5 or x = −√5
g(√5) = (√5)⁵ = 25√5,  g(−√5) = −25√5
A(−√5, −25√5),  B(√5, 25√5)
AB = √((2√5)² + (50√5)²) = √(20 + 12500) = √12520 = 2√3130 ≈ 111,9</span></p>
<p><b>b</b> <span class="calc">x = 1:    a − b = 10
x = ⁴√5:  x⁴ = 5, x⁸ = 25 ⇒ 25a − 5b = 10 ⇒ 5a − b = 2
subtract: 4a = −8 ⇒ a = −2, b = −12
equation: −2x⁸ + 12x⁴ = 10 ⇒ x⁸ − 6x⁴ + 5 = 0
(x⁴ − 1)(x⁴ − 5) = 0 ⇒ x⁴ = 1 or x⁴ = 5
x = ±1 or x = ±⁴√5</span>
So yes: also x = −1 and x = −<sup>4</sup>√5 are solutions (four in total).</p>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 8</div>
<p>Solve the equations.</p>
<p><b>a</b> x<sup>3</sup> + 2x<sup>2</sup> + x = 0 &nbsp; <b>b</b> x<sup>3,45</sup> + 2x<sup>2,45</sup> + x<sup>1,45</sup> = 0 &nbsp; <b>c</b> x<sup>−3</sup> − 32x<sup>2</sup> = 0<br>
<b>d</b> (x<sup>7,1</sup> + 1)(x − 3) = (x<sup>4,7</sup> + 1)(x − 3) &nbsp; <b>e</b> (x<sup>5</sup> + 1)<sup>2</sup> = (2x<sup>5</sup> − 1)<sup>2</sup> &nbsp; <b>f</b> <span class="frac"><span>8x<sup>3</sup> + x<sup>2</sup></span><span>x − 1</span></span> = x + 1</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  x(x² + 2x + 1) = 0 ⇒ x(x + 1)² = 0 ⇒ x = 0 or x = −1
b  (x ≥ 0)  x^1,45(x² + 2x + 1) = 0 ⇒ x^1,45(x + 1)² = 0
   x = 0  (x = −1 is not allowed with a decimal exponent)
c  x⁻³ = 32x², x ≠ 0; multiply by x³: 1 = 32x⁵ ⇒ x⁵ = 1/32 ⇒ x = ½
d  (x ≥ 0)  form A·B = C·B ⇒ x − 3 = 0 or x^7,1 + 1 = x^4,7 + 1
   x^7,1 = x^4,7 ⇒ x^4,7(x^2,4 − 1) = 0 ⇒ x = 0 or x = 1
   x = 0 or x = 1 or x = 3
e  A² = B² ⇒ A = B or A = −B
   x⁵ + 1 = 2x⁵ − 1 ⇒ x⁵ = 2 ⇒ x = ⁵√2
   x⁵ + 1 = −2x⁵ + 1 ⇒ 3x⁵ = 0 ⇒ x = 0
   x = 0 or x = ⁵√2
f  x ≠ 1: 8x³ + x² = (x + 1)(x − 1) = x² − 1
   8x³ = −1 ⇒ x³ = −1/8 ⇒ x = −½</span>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea of section 2.4:</b> three types of power equations. (1) x<sup>n</sup> = c with a whole n: take the n-th root (two answers ± if n is even and c &gt; 0). (2) Negative or fraction/decimal exponents: rewrite or raise both sides to the power 1/exponent. (3) Two powers of x in one equation: bring everything to one side, take the biggest power of x outside the brackets, and use "A·B = 0 ⇒ A = 0 or B = 0".</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Dividing both sides by a power of x and so losing the solution x = 0 (exercise 37).</li>
<li>Forgetting the negative answer with an even power (x<sup>4</sup> = 16 gives x = 2 <em>and</em> x = −2).</li>
<li>Giving negative answers when the exponent is a decimal or fraction; then only x ≥ 0 counts.</li>
<li>On the GR typing 10^1/1.7 instead of 10^(1/1.7).</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"Solve x<sup>3</sup> = −8." (x = −2; odd power, one answer.)</li>
<li>"Solve x<sup>5</sup> = 9x<sup>3</sup>." (x<sup>3</sup>(x<sup>2</sup> − 9) = 0, so x = 0, 3 or −3.)</li>
<li>"Why may you not just divide by x<sup>3</sup> there?" (Because x could be 0; you'd lose that solution.)</li>
<li>"Solve x<sup>2/3</sup> = 9 for x ≥ 0." (x = 9<sup>3/2</sup> = 27.)</li>
</ul></div>
`
});
