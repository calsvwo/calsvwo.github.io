// Chapter 2 Power functions – 2.6 Mixed exercises (46–50), Research exercises (51–52), Learning goals achieved? (L1–L8) – textbook pages 74–77
var GROUP = "Chapter 2 – Power functions";

window.PAGES.push({
  id: "p074", order: 74, book: 74, group: GROUP,
  title: "Mixed exercises 46–50",
  img: "images/p074.jpg",
  html: `
<h2>Mixed exercises <span class="nl">Gemengde opdrachten</span></h2>
<p>These exercises mix everything from chapter 2: rules for powers, negative and fractional exponents, roots, solving power equations and rearranging power formulas.</p>

<div class="exercise"><div class="qhead">46</div>
<p>Write as simply as possible, without negative or fractional exponents <span class="nl">zonder negatieve en gebroken exponent</span>, with p &gt; 0.</p>
<p>a &nbsp;<span class="frac"><span>(2p)<sup>5</sup></span><span>3p<sup>3</sup> · p<sup>4</sup></span></span>
&nbsp;&nbsp; b &nbsp;<span class="frac"><span>8p<sup>−4</sup></span><span>(4p)<sup>2</sup></span></span>
&nbsp;&nbsp; c &nbsp;<span class="frac"><span>p<sup>−5</sup> · p<sup>0</sup></span><span>p<sup>0,25</sup></span></span>
&nbsp;&nbsp; d &nbsp;<span class="frac"><span>p<sup>4/9</sup></span><span>p<sup>1 1/6</sup></span></span></p>
<div class="note"><div class="box-title">Translator's note</div><p>In 46d the small exponent on top is hard to read in the photo; it looks like <sup>4</sup>⁄<sub>9</sub>. The answer below uses 4/9. If the book says 4/5, the method is the same: 4/5 − 7/6 = −11/30, so the answer would be 1/<sup>30</sup>√(p<sup>11</sup>).</p></div>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">(2p)^5 = 32p^5   and   3p^3 · p^4 = 3p^7
32p^5 / (3p^7) = 32 / (3p^2)</span></p>
<p>b <span class="calc">(4p)^2 = 16p^2
8p^-4 / (16p^2) = 0,5 · p^-6 = 1 / (2p^6)</span></p>
<p>c <span class="calc">p^0 = 1, so  p^-5 / p^0,25 = p^(-5 - 0,25) = p^-5,25
p^-5,25 = 1 / p^5,25 = 1 / (p^5 · p^0,25) = 1 / (p^5 · ⁴√p)</span></p>
<p>d <span class="calc">1 1/6 = 7/6
p^(4/9 - 7/6) = p^(8/18 - 21/18) = p^(-13/18)
= 1 / p^(13/18) = 1 / ¹⁸√(p^13)</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">47</div>
<p>Write without a root and as one power <span class="nl">als één macht</span>.</p>
<p>a &nbsp;3∛3 &nbsp;&nbsp; b &nbsp;<span class="frac"><span>7</span><span><sup>9</sup>√(7<sup>5</sup>)</span></span> &nbsp;&nbsp; c &nbsp;<sup>5</sup>√(a<sup>2</sup>) · a∛(a<sup>7</sup>) &nbsp;&nbsp; d &nbsp;<span class="frac"><span>p√p</span><span><sup>6</sup>√(p<sup>5</sup>)</span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">3 · 3^(1/3) = 3^(1 + 1/3) = 3^(4/3)</span></p>
<p>b <span class="calc">7 / 7^(5/9) = 7^(1 - 5/9) = 7^(4/9)</span></p>
<p>c <span class="calc">a^(2/5) · a^1 · a^(7/3) = a^(6/15 + 15/15 + 35/15) = a^(56/15)</span></p>
<p>d <span class="calc">p · p^(1/2) = p^(3/2)
p^(3/2) / p^(5/6) = p^(9/6 - 5/6) = p^(4/6) = p^(2/3)</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">48</div>
<p>Solve the equations. Give exact answers <span class="nl">exacte antwoorden</span>.</p>
<p>a &nbsp;2x<sup>13</sup> = 5 &nbsp;&nbsp; b &nbsp;4p<sup>2/7</sup> = 5 &nbsp;&nbsp; c &nbsp;x<sup>6</sup> − 5x<sup>−3</sup> = 0 &nbsp;&nbsp; d &nbsp;100 − 5k<sup>4</sup> = 60 &nbsp;&nbsp; e &nbsp;y∛y = 12 &nbsp;&nbsp; f &nbsp;x<sup>5</sup> = 5x<sup>2</sup>√x</p>
<div class="note"><div class="box-title">Translator's note</div><p>In 48b the exponent is small in the photo; it reads as <sup>2</sup>⁄<sub>7</sub>. If it turns out to be 2/3, the answer is p = (5/4)<sup>3/2</sup> = 5√5/8.</p></div>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">x^13 = 5/2
odd exponent, so one solution:  x = (5/2)^(1/13) = ¹³√(5/2)   (≈ 1,073)</span></p>
<p>b <span class="calc">p^(2/7) = 5/4
fractional exponent, so p ≥ 0; raise both sides to the power 7/2:
p = (5/4)^(7/2) = 5^3·√5 / (4^3·2) = 125√5 / 128   (≈ 2,18)</span></p>
<p>c <span class="calc">x^6 = 5x^-3        (x ≠ 0)
multiply both sides by x^3:  x^9 = 5
x = ⁹√5 = 5^(1/9)</span></p>
<p>d <span class="calc">-5k^4 = -40
k^4 = 8
even exponent, two solutions:  k = ⁴√8  ∨  k = -⁴√8</span></p>
<p>e <span class="calc">y · y^(1/3) = y^(4/3) = 12
y = 12^(3/4) = ⁴√(12^3) = ⁴√1728   (≈ 6,45)</span>
Note: strictly speaking y = −12<sup>3/4</sup> also works (a negative number times its negative cube root is positive). The book usually writes y∛y as the power y<sup>4/3</sup>, which it only uses for y ≥ 0, so its answer key probably gives only y = 12<sup>3/4</sup>. Check the answer book.</p>
<p>f <span class="calc">√x needs x ≥ 0.   x^2·√x = x^2,5
x^5 = 5x^2,5
x^5 - 5x^2,5 = 0
x^2,5 (x^2,5 - 5) = 0
x = 0  ∨  x^2,5 = 5  ⇒  x = 5^(2/5) = ⁵√25   (≈ 1,90)</span></p>
</div></details></div>

<div class="exercise"><div class="qhead">49</div>
<p>The function f(x) = 4x<sup>−3</sup> − ax<sup>−5</sup> is given.</p>
<p>a &nbsp;Show that you can also write the formula <span class="nl">functievoorschrift</span> as f(x) = <span class="frac"><span>4x<sup>2</sup> − a</span><span>x<sup>5</sup></span></span>.</p>
<p>b &nbsp;Calculate for which values of a the graph of f has no points of intersection with the x-axis <span class="nl">geen snijpunten met de x-as</span>.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">f(x) = 4/x^3 - a/x^5
     = 4x^2/x^5 - a/x^5        (top and bottom of 4/x^3 times x^2)
     = (4x^2 - a) / x^5</span></p>
<p>b <span class="calc">f(x) = 0  ⇒  4x^2 - a = 0  with x ≠ 0
x^2 = a/4
a &gt; 0: x = ±√(a/4), two intersection points
a = 0: x = 0, but x = 0 is not allowed (division by 0), so no point
a &lt; 0: x^2 negative, no solution</span>
So no intersection points with the x-axis for <b>a ≤ 0</b>.</p>
</div></details></div>

<div class="exercise"><div class="qhead">50</div>
<p>The table shows, for some planets in our solar system, the average distance R to the sun and the orbital period <span class="nl">omlooptijd</span> T. R is in millions of kilometres and T is in days.<br>
The relationship between the distance to the sun R and the orbital period T is given by the formula T = c · R<sup>1,5</sup>.</p>
<table><tr><th>planet <span class="nl">planeet</span></th><th>R</th><th>T</th></tr>
<tr><td>Jupiter</td><td>778</td><td>4329</td></tr>
<tr><td>Saturn (Saturnus)</td><td>1427</td><td>10753</td></tr>
<tr><td>Uranus</td><td>2870</td><td>30660</td></tr>
<tr><td>Neptune (Neptunus)</td><td>4497</td><td>60150</td></tr></table>
<p class="fig">Photo: planet Earth seen from space. (The T column is read from the edge of page 75, where it is fully visible.)</p>
<p>a &nbsp;Show with a calculation that you can derive c ≈ 0,2 from the data for Jupiter in the table.</p>
<p>b &nbsp;With a calculation you can check that the data for the other planets also give c ≈ 0,2.<br>The orbital period of Mercury is 88 days. Calculate how far Mercury is from the sun.</p>
<p>c &nbsp;Calculate the distance from the earth to the sun.</p>
<p>d &nbsp;Rewrite the given formula in the form R = p · T<sup>q</sup>. Give the values of p and q in two decimals.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">4329 = c · 778^1,5
c = 4329 / 778^1,5 = 4329 / 21700,6... ≈ 0,1995 ≈ 0,2</span>
(Check: Saturn 10753/1427<sup>1,5</sup> ≈ 0,1995, Uranus ≈ 0,1994, Neptune ≈ 0,1995, all ≈ 0,2.)</p>
<p>b <span class="calc">88 = 0,2 · R^1,5
R^1,5 = 440
R = 440^(1/1,5) = 440^(2/3) ≈ 57,8</span>
Mercury is about 57,8 million km (≈ 58 million km) from the sun.</p>
<p>c Earth takes one year, about 365 days, to go round the sun.
<span class="calc">365 = 0,2 · R^1,5
R^1,5 = 1825
R = 1825^(2/3) ≈ 149,3</span>
About 149 million km (≈ 150 million km). (With 365,25 days you also get ≈ 149,4.)</p>
<p>d <span class="calc">T = 0,2 · R^1,5
R^1,5 = T / 0,2 = 5T
R = (5T)^(1/1,5) = 5^(2/3) · T^(2/3)
5^(2/3) ≈ 2,92   and   2/3 ≈ 0,67
R = 2,92 · T^0,67</span>
So p ≈ 2,92 and q ≈ 0,67.</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> these mixed exercises are a rehearsal for the test. Almost everything comes down to two skills: (1) turning roots and fractions into powers (∛x = x<sup>1/3</sup>, 1/x<sup>3</sup> = x<sup>−3</sup>) and then adding or subtracting exponents, and (2) solving x<sup>n</sup> = number by "undoing" the exponent.</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Forgetting the ± with an even exponent (48d: k<sup>4</sup> = 8 has two solutions), or wrongly adding ± with an odd exponent (48a: only one).</li>
<li>Dividing by x in 48f and losing the solution x = 0. Factor out instead.</li>
<li>In 46a writing (2p)<sup>5</sup> = 2p<sup>5</sup>: the 2 also gets the power, so 32p<sup>5</sup>.</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"How do you write ⁵√(a<sup>2</sup>) as a power?" (a<sup>2/5</sup>.)</li>
<li>"How many solutions does x<sup>4</sup> = 8 have, and x<sup>3</sup> = 8?" (Two: ±⁴√8. One: x = 2.)</li>
<li>"How do you get R on its own in 5T = R<sup>1,5</sup>?" (Raise both sides to the power 1/1,5 = 2/3.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p075", order: 75, book: 75, group: GROUP,
  title: "Research exercises 51–52",
  img: "images/p075.jpg",
  html: `
<h2>Research exercises <span class="nl">Onderzoeksopdrachten</span></h2>
<p class="margin-note"><span class="nl">hint icon</span> On page 302 there are hints for the research exercise(s). Only use a hint if you don't know how to start an exercise.</p>

<div class="exercise"><div class="qhead">51</div>
<p>Mussels consist partly of shell and partly of meat <span class="nl">vlees</span>. Every year research is done into the relationship between the shell length L in mm and the weight of the meat W in grams. The table shows the results for the year 2006.</p>
<table><tr><th>L in mm</th><td>30</td><td>40</td><td>50</td><td>60</td><td>70</td></tr>
<tr><th>W in grams</th><td>0,12</td><td>0,28</td><td>0,55</td><td>0,95</td><td>1,51</td></tr></table>
<p class="fig">Photo: an open mussel shell with the orange mussel meat inside.</p>
<p>For the relationship between L and W there is a formula of the form W = a · L<sup>b</sup>.<br>
Find out how large the values of a and b are.<br>
<i>(Taken from the pilot exam havo wiskunde B 2011, 2nd period <span class="nl">pilotexamen havo, 2e tijdvak</span>)</i></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>Method 1: use two points from the table.</b> Divide two rows so that a drops out, e.g. L = 70 and L = 30:</p>
<p><span class="calc">1,51 = a · 70^b   and   0,12 = a · 30^b
1,51 / 0,12 = (70/30)^b
12,583... = 2,333...^b
b = log(12,583) / log(2,333) ≈ 2,99  ≈ 3
then a = 0,12 / 30^3 = 0,12 / 27000 ≈ 0,0000044</span></p>
<p>Without logarithms (which come later in the year) she can find b by trying values in the GR (graphing calculator): Y1 = (70/30)^X and Y2 = 1,51/0,12, then intersect gives X ≈ 2,99. So b ≈ 3.</p>
<p><b>Method 2: GR power regression.</b> STAT → EDIT, put L in L1 and W in L2, then STAT → CALC → PwrReg: a ≈ 4,54 · 10<sup>−6</sup>, b ≈ 2,99.</p>
<p><b>Conclusion:</b> b ≈ 3 and a ≈ 0,0000045 (about 4,5 · 10<sup>−6</sup>), so W ≈ 0,0000045 · L<sup>3</sup>.
<span class="calc">check: L = 50:  0,0000045 · 125000 ≈ 0,56   (table: 0,55)  ✓</span>
That b ≈ 3 makes sense: weight grows with volume, and volume grows with length to the power 3.</p>
</div></details></div>

<div class="exercise"><div class="qhead">52</div>
<p>The graphs of the functions f(x) = 4x − 5 and g(x) = <span class="frac"><span>2</span><span>x</span></span> are given.</p>
<p class="fig">Figure: a grid from −5 to 5 on both axes. The straight line f rises steeply through (0, −5) and (1¼, 0). The graph g is a hyperbola in two parts: one part in the first quadrant (top right) and one in the third quadrant (bottom left), getting close to both axes.</p>
<p>a &nbsp;Reason that the function P(x) = f(x) · g(x) for x &gt; 0 can only take values that are smaller than 8.</p>
<p>b &nbsp;If you leave out the condition x &gt; 0 in part a, is the statement still true? Explain your answer.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">P(x) = (4x - 5) · 2/x = (8x - 10)/x = 8 - 10/x</span>
For x &gt; 0, 10/x is always positive, so you always subtract something positive from 8. So P(x) &lt; 8 for every x &gt; 0. (P(x) gets close to 8 for large x, but never reaches it: y = 8 is a horizontal asymptote.)</p>
<p>b No. For x &lt; 0, 10/x is negative, so P(x) = 8 − 10/x = 8 + (something positive) &gt; 8.
<span class="calc">example: x = -1:  P(-1) = f(-1)·g(-1) = (-9)·(-2) = 18 &gt; 8</span>
So without the condition x &gt; 0 the statement is not true.</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> research exercises have no step-by-step sub-questions; she has to choose her own approach. In 51 the trick is dividing two equations so that a disappears; in 52 the trick is to multiply out and write P(x) = 8 − 10/x.</p>
<p><b>Common mistakes:</b> in 51, using just one point (you need two equations for two unknowns). In 52, only reasoning from the picture instead of with the formula.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Why does a disappear when you divide 1,51 = a·70<sup>b</sup> by 0,12 = a·30<sup>b</sup>?" (a/a = 1.)</li>
<li>"What is P(x) written as simply as possible?" (8 − 10/x.)</li>
<li>"Is P(x) bigger or smaller than 8 when x = −2?" (Bigger: 8 + 5 = 13.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p076", order: 76, book: 76, group: GROUP,
  title: "Learning goals achieved? L1–L4",
  img: "images/p076.jpg",
  html: `
<h2>Learning goals achieved? <span class="nl">Leerdoelen bereikt?</span></h2>
<p>This is the book's self-check for the whole chapter. Each learning goal <span class="nl">leerdoel</span> has a short exercise. If she can't do it, the arrow tells her which extra exercises <span class="nl">Extra oefening</span> E to practise.</p>

<h3>2.1 You know what a power with a negative exponent means.</h3>
<div class="exercise"><div class="qhead"><span class="lvl B">L</span> L1</div>
<p>a &nbsp;Write 5<sup>−2</sup> and 7x<sup>−3</sup> without a negative exponent.</p>
<p>b &nbsp;Write <span class="frac"><span>6</span><span>x<sup>4</sup></span></span> and <span class="frac"><span>1</span><span>4p<sup>5</sup></span></span> without a variable in the denominator <span class="nl">noemer</span>.</p>
<p class="margin-note">→ exercise E1, E2, E3</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">5^-2 = 1/5^2 = 1/25
7x^-3 = 7/x^3      (only x gets the -3, not the 7)</span></p>
<p>b <span class="calc">6/x^4 = 6x^-4
1/(4p^5) = (1/4) · p^-5 = 0,25p^-5</span></p>
</div></details></div>

<h3>2.1 You can calculate with powers with a negative exponent.</h3>
<div class="exercise"><div class="qhead"><span class="lvl B">L</span> L2</div>
<p>Rewrite in the form a · x<sup>b</sup> <span class="nl">Herleid tot de vorm</span>.</p>
<p>a &nbsp;<span class="frac"><span>18</span><span>9x<sup>5</sup></span></span> &nbsp;&nbsp; b &nbsp;<span class="frac"><span>6</span><span>(x<sup>4</sup>)<sup>2</sup></span></span> &nbsp;&nbsp; c &nbsp;<span class="frac"><span>24x<sup>3</sup></span><span>9x · 4x<sup>6</sup></span></span> &nbsp;&nbsp; d &nbsp;<span class="frac"><span>13</span><span>x<sup>−9</sup></span></span></p>
<p>Simplify and write without a negative exponent.</p>
<p>e &nbsp;4x<sup>6</sup> · 5x<sup>−4</sup> &nbsp;&nbsp; f &nbsp;7x<sup>−8</sup> · x<sup>2</sup> &nbsp;&nbsp; g &nbsp;2x<sup>−6</sup> · <span class="frac"><span>1</span><span>3</span></span>x<sup>−2</sup> &nbsp;&nbsp; h &nbsp;x<sup>6</sup> · x<sup>−4</sup> · x<sup>−5</sup></p>
<p class="margin-note">→ exercise E4</p>
<details class="answer"><summary>Show answer</summary><div>
<p><span class="calc">a  18/(9x^5) = 2x^-5
b  (x^4)^2 = x^8, so 6/x^8 = 6x^-8
c  9x · 4x^6 = 36x^7;  24x^3/(36x^7) = (2/3)x^-4
d  13/x^-9 = 13x^9
e  20x^(6-4) = 20x^2
f  7x^(-8+2) = 7x^-6 = 7/x^6
g  (2/3)x^(-6-2) = (2/3)x^-8 = 2/(3x^8)
h  x^(6-4-5) = x^-3 = 1/x^3</span></p>
</div></details></div>

<h3>2.2 You know what a power with a fractional exponent means.</h3>
<div class="exercise"><div class="qhead"><span class="lvl B">L</span> L3</div>
<p>a &nbsp;Write x<sup>4/5</sup> and 4a<sup>−2/3</sup> without negative and fractional exponents.</p>
<p>b &nbsp;Write 5∛x and <span class="frac"><span>1</span><span>⁴√(x<sup>3</sup>)</span></span> in the form a · x<sup>b</sup>.</p>
<p class="margin-note">→ exercise E5, E6</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">x^(4/5) = ⁵√(x^4)
4a^(-2/3) = 4 / a^(2/3) = 4 / ∛(a^2)</span></p>
<p>b <span class="calc">5∛x = 5x^(1/3)
1/⁴√(x^3) = 1/x^(3/4) = x^(-3/4)   (so a = 1, b = -3/4)</span></p>
</div></details></div>

<h3>2.2 You can calculate with powers with a fractional exponent.</h3>
<div class="exercise"><div class="qhead"><span class="lvl B">L</span> L4</div>
<p>Write as simply as possible and without negative and fractional exponents (a &gt; 0).</p>
<p>a &nbsp;5 · a<sup>2/5</sup> · a &nbsp;&nbsp; b &nbsp;<span class="frac"><span>a · ∛a</span><span>√a</span></span> &nbsp;&nbsp; c &nbsp;(√a)<sup>3</sup> · 6∛(a<sup>2</sup>) &nbsp;&nbsp; d &nbsp;<span class="frac"><span>15 · <sup>6</sup>√(a<sup>5</sup>) · ∛a</span><span>3√(a<sup>3</sup>)</span></span></p>
<p class="margin-note">→ exercise E7</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">5a^(2/5 + 1) = 5a^(7/5) = 5 · a · a^(2/5) = 5a · ⁵√(a^2)</span></p>
<p>b <span class="calc">a^(1 + 1/3 - 1/2) = a^(6/6 + 2/6 - 3/6) = a^(5/6) = ⁶√(a^5)</span></p>
<p>c <span class="calc">a^(3/2) · 6a^(2/3) = 6a^(9/6 + 4/6) = 6a^(13/6) = 6a^2 · ⁶√a</span></p>
<p>d <span class="calc">15/3 = 5
a^(5/6 + 1/3 - 3/2) = a^(5/6 + 2/6 - 9/6) = a^(-2/6) = a^(-1/3)
5a^(-1/3) = 5/∛a</span></p>
</div></details></div>
<p class="fig">On the right edge of the photo you can see the start of page 77; it is translated on the next page.</p>
`
});

window.PAGES.push({
  id: "p077", order: 77, book: 77, group: GROUP,
  title: "Learning goals achieved? L5–L8",
  img: "images/p077.jpg",
  html: `
<h3>2.3 You know what a power function is and what the graph of a power function looks like.</h3>
<div class="exercise"><div class="qhead"><span class="lvl B">L</span> L5</div>
<p>The functions f(x) = 2x<sup>3</sup>, g(x) = 4x<sup>1/3</sup> and h(x) = 5x<sup>−2</sup> are given.</p>
<p>a &nbsp;Which of the three functions only exists for x ≥ 0?</p>
<p>b &nbsp;Write the formulas g(x) and h(x) without negative and fractional exponents.</p>
<p>c &nbsp;The graph of h has two asymptotes <span class="nl">asymptoten</span>. Write down an equation for each asymptote.</p>
<p class="margin-note">→ exercise E8, E9</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a g. A power with a fractional exponent, like x<sup>1/3</sup>, is only defined for x ≥ 0 (that is the book's agreement). f and h have whole-number exponents.</p>
<p>b <span class="calc">g(x) = 4∛x
h(x) = 5/x^2</span></p>
<p>c <span class="calc">vertical asymptote:    x = 0   (you can't divide by 0)
horizontal asymptote:  y = 0   (5/x^2 gets close to 0 for large x)</span></p>
</div></details></div>

<h3>2.4 You can solve an equation with powers.</h3>
<div class="exercise"><div class="qhead"><span class="lvl B">L</span> L6</div>
<p>Solve. Round to two decimals where needed.</p>
<p>a &nbsp;3x<sup>4</sup> + 1 = 19 &nbsp;&nbsp; b &nbsp;2x<sup>−3</sup> = <span class="frac"><span>1</span><span>32</span></span> &nbsp;&nbsp; c &nbsp;x<sup>2/5</sup> = 3 &nbsp;&nbsp; d &nbsp;18 + 5x<sup>1,37</sup> = 63 &nbsp;&nbsp; e &nbsp;8x<sup>2</sup> − x<sup>4</sup> = 0 &nbsp;&nbsp; f &nbsp;9x√x = 3x<sup>2</sup></p>
<p class="margin-note">→ exercise E10, E11, E12</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">3x^4 = 18,  x^4 = 6
x = ⁴√6 ∨ x = -⁴√6,   x ≈ 1,57 ∨ x ≈ -1,57</span></p>
<p>b <span class="calc">x^-3 = 1/64,  so  1/x^3 = 1/64,  x^3 = 64
x = 4</span></p>
<p>c <span class="calc">x = 3^(5/2) = 9√3 ≈ 15,59</span></p>
<p>d <span class="calc">5x^1,37 = 45,  x^1,37 = 9
x = 9^(1/1,37) ≈ 4,97</span></p>
<p>e <span class="calc">x^2(8 - x^2) = 0
x = 0 ∨ x^2 = 8
x = 0 ∨ x = 2√2 ∨ x = -2√2   (≈ ±2,83)</span></p>
<p>f <span class="calc">x ≥ 0 because of √x;   x√x = x^1,5
9x^1,5 = 3x^2
3x^2 - 9x^1,5 = 0
3x^1,5 (x^0,5 - 3) = 0
x = 0 ∨ √x = 3
x = 0 ∨ x = 9</span></p>
</div></details></div>

<h3>2.5 You can simplify the formula of a power function.</h3>
<div class="exercise"><div class="qhead"><span class="lvl B">L</span> L7</div>
<p>For x &gt; 0, rewrite in the form f(x) = b · x<sup>a</sup>.</p>
<p>a &nbsp;f(x) = 10x<sup>2</sup> · √x · ⁵√(x<sup>2</sup>) &nbsp;&nbsp; b &nbsp;f(x) = 4x<sup>−3</sup> · √(9x) &nbsp;&nbsp; c &nbsp;f(x) = <span class="frac"><span>64x<sup>2</sup> · ∛(x<sup>2</sup>)</span><span>(2x<sup>3</sup>)<sup>4</sup> · ∛x</span></span></p>
<p class="margin-note">→ exercise E13, E14</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">10x^(2 + 1/2 + 2/5) = 10x^(20/10 + 5/10 + 4/10) = 10x^2,9</span></p>
<p>b <span class="calc">√(9x) = √9 · √x = 3x^0,5
4x^-3 · 3x^0,5 = 12x^-2,5</span></p>
<p>c <span class="calc">numerator:   64x^(2 + 2/3) = 64x^(8/3)
denominator: (2x^3)^4 = 16x^12, times x^(1/3) gives 16x^(37/3)
f(x) = 4x^(8/3 - 37/3) = 4x^(-29/3)    (-29/3 ≈ -9,67)</span></p>
</div></details></div>

<h3>2.5 You can rewrite a power formula, expressing one variable in terms of the other.</h3>
<div class="exercise"><div class="qhead"><span class="lvl B">L</span> L8</div>
<p>Rewrite in the form r = a · s<sup>b</sup>. Round the values of a and b to two decimals where needed.</p>
<p>a &nbsp;s = 0,1 · r<sup>0,125</sup> &nbsp;&nbsp; b &nbsp;s = 400 · r<sup>−1 1/2</sup></p>
<p class="margin-note">→ exercise E15, E16</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">r^0,125 = s / 0,1 = 10s
r = (10s)^(1/0,125) = (10s)^8 = 10^8 · s^8
r = 100000000 · s^8</span></p>
<p>b <span class="calc">r^-1,5 = s / 400
r = (s/400)^(1/-1,5) = (s/400)^(-2/3) = 400^(2/3) · s^(-2/3)
400^(2/3) ≈ 54,29
r ≈ 54,29 · s^-0,67</span></p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> L1–L8 is a one-page summary of the whole chapter. If she can do all eight without looking anything up, she is ready for the test. For every item she gets wrong, the arrow points to the matching extra exercises (E1–E16) on the next pages.</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>7x<sup>−3</sup> is not 1/(7x<sup>3</sup>): the minus only belongs to the x.</li>
<li>Dividing by x and losing x = 0 (L6e and L6f).</li>
<li>In L8b, using 1/1,5 instead of 1/(−1,5): the minus sign must stay.</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"Which of the eight learning goals feels least sure?" (Then do the matching E-exercises together.)</li>
<li>"What are the asymptotes of h(x) = 5/x<sup>2</sup>?" (x = 0 and y = 0.)</li>
<li>"How do you solve x<sup>2/5</sup> = 3?" (Raise both sides to the power 5/2: x = 3<sup>5/2</sup> ≈ 15,59.)</li>
</ul></div>
`
});
