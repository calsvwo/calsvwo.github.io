// Chapter 2, section 2.1 Negative exponents – textbook pages 54–57
var GROUP = "Chapter 2 – Power functions";

window.PAGES.push({
  id: "p054", order: 54, book: 54, group: GROUP,
  title: "2.1 Negative exponents – introduction, exercises 1–2",
  img: "images/p054.jpg",
  html: `
<h2>2.1 Negative exponents <span class="nl">negatieve exponenten</span></h2>

<div class="learn"><div class="box-title">You will learn</div>
<ul>
<li>what a power with a negative exponent <span class="nl">macht met een negatieve exponent</span> means</li>
<li>how to calculate with powers that have a negative exponent</li>
</ul>
<p><b>Learning routes</b> <span class="nl">leerroutes</span></p>
<table><tr><th>Route</th><th>Exercises</th></tr>
<tr><td>supportive <span class="nl">ondersteunend</span></td><td>1–2–O3–3–4–O5–6–7–8–L1–L2</td></tr>
<tr><td>continuous <span class="nl">doorlopend</span></td><td>1–2–3–4–5–6–7–8–9–L1–L2</td></tr>
<tr><td>challenging <span class="nl">uitdagend</span></td><td>1–2–4–5–7–8–9–U1–U2–L1–L2</td></tr></table></div>

<div class="text-box"><div class="box-title">Introduction</div>
<p>An island is struggling with a rabbit plague. In 2012, 300 rabbits were counted on the island. Since then the number of rabbits has doubled every year. Assume that in the years before 2012 the number of rabbits also doubled every year. The number of rabbits fits the formula <i>A</i> = 300 · 2<sup><i>t</i></sup> with <i>t</i> = 0 in 2012.</p>
<ul><li>How many rabbits were there in 2010? Does that agree with the formula?</li></ul>
<p class="fig">Photo of three rabbits in the grass, with a table: <i>t</i> = −2, −1, 0, 1, 2, 3, 4 and <i>A</i> = …, …, 300, 600, 1200, 2400, 4800.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Going back in time you halve each year: 2011 → 300 : 2 = 150, 2010 → 150 : 2 = 75 rabbits.</p>
<span class="calc">2010 means t = −2
A = 300 · 2^(−2) = 300 · 1/4 = 75</span>
<p>Yes, it agrees, provided 2<sup>−2</sup> means <span class="frac"><span>1</span><span>4</span></span>. That is exactly what this section explains.</p>
</div></details>
</div>

<div class="exercise"><div class="qhead">1</div>
<p><b>a</b> Fill in the table next to this text (the rabbit table).</p>
<p><b>b</b> Use the pattern shown by the arrows under the table to extend the table. Fill in fractions where necessary.</p>
<p class="fig">Table: 3<sup>5</sup>, 3<sup>4</sup>, 3<sup>3</sup>, 3<sup>2</sup>, 3<sup>1</sup>, 3<sup>0</sup>, 3<sup>−1</sup>, 3<sup>−2</sup> with "…" underneath each, and an arrow ": 3" (divide by 3) from each box to the next.</p>
<p><b>c</b> Write 3<sup>−3</sup> and 3<sup>−4</sup> as fractions.</p>
<p><b>d</b> The row of powers of <i>a</i> also has a pattern. Based on that pattern, give the value of <i>a</i><sup>0</sup> and write <i>a</i><sup>−1</sup> and <i>a</i><sup>−2</sup> as fractions.</p>
<p class="fig">Row: <i>a</i><sup>3</sup>, <i>a</i><sup>2</sup>, <i>a</i><sup>1</sup>, <i>a</i><sup>0</sup>, <i>a</i><sup>−1</sup>, <i>a</i><sup>−2</sup>, with ": <i>a</i>" (divide by <i>a</i>) between each step.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Halve going to the left: <i>t</i> = −1 gives <i>A</i> = 150, <i>t</i> = −2 gives <i>A</i> = 75.</p>
<p><b>b</b></p>
<span class="calc">3^5 = 243,  3^4 = 81,  3^3 = 27,  3^2 = 9,  3^1 = 3,
3^0 = 1,  3^(−1) = 1/3,  3^(−2) = 1/9</span>
<p><b>c</b> Keep dividing by 3: 3<sup>−3</sup> = <span class="frac"><span>1</span><span>27</span></span>, 3<sup>−4</sup> = <span class="frac"><span>1</span><span>81</span></span>.</p>
<p><b>d</b> <i>a</i><sup>1</sup> : <i>a</i> = 1, so <i>a</i><sup>0</sup> = 1; <i>a</i><sup>−1</sup> = <span class="frac"><span>1</span><span><i>a</i></span></span>; <i>a</i><sup>−2</sup> = <span class="frac"><span>1</span><span><i>a</i><sup>2</sup></span></span>.</p>
</div></details></div>

<div class="exercise"><div class="qhead">2</div>
<p><b>a</b> Write down the results of 5<sup>0</sup>, 4<sup>0</sup>, 3<sup>0</sup>, 2<sup>0</sup> and 1<sup>0</sup>. According to this row, what could the result of 0<sup>0</sup> be?</p>
<p><b>b</b> Write down the results of 0<sup>5</sup>, 0<sup>4</sup>, 0<sup>3</sup>, 0<sup>2</sup> and 0<sup>1</sup>. According to this row, what could the result of 0<sup>0</sup> be?</p>
<p><b>c</b> Use your answers to parts a and b to explain that <i>k</i><sup>0</sup> does not exist in the case <i>k</i> = 0.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> All equal 1, so this row suggests 0<sup>0</sup> = 1.</p>
<p><b>b</b> All equal 0, so this row suggests 0<sup>0</sup> = 0.</p>
<p><b>c</b> The two patterns give different answers (1 and 0) for the same thing, so you can't give 0<sup>0</sup> one sensible value. That's why <i>k</i><sup>0</sup> = 1 is only defined for <i>k</i> ≠ 0. (Another way to see it: <i>k</i><sup>0</sup> = <i>k</i><sup>1</sup> : <i>k</i>, and you can't divide by 0.)</p>
</div></details></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The right edge of the photo shows the start of page 55 (theory box and exercises 3–5). That is translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p055", order: 55, book: 55, group: GROUP,
  title: "2.1 Theory negative exponents, exercises 3–5",
  img: "images/p055.jpg",
  html: `
<div class="summary"><div class="box-title">Theory <span class="nl">theorie</span></div>
<p>For a <b class="term">power with a negative exponent</b> <span class="nl">macht met een negatieve exponent</span>: <i>g</i><sup>−<i>n</i></sup> = <span class="frac"><span>1</span><span><i>g</i><sup><i>n</i></sup></span></span>.</p>
<p>Also, <i>g</i><sup>0</sup> = 1 for every number <i>g</i> ≠ 0.</p>
<p>All the rules for calculating with powers <span class="nl">rekenregels voor machten</span> also hold for powers with a negative exponent.</p></div>

<div class="example"><div class="box-title">Example <span class="nl">voorbeeld</span></div>
<span class="calc">7^0 = 1                     a^0 = 1   (for a ≠ 0)
3^(−2) = 1/3^2  (= 1/9)     a^(−4) = 1/a^4</span></div>

<p class="margin-note">Supportive route → do exercise O3 <span class="nl">ondersteunende route → maak opdracht O3</span></p>

<div class="exercise"><div class="qhead">3 <span class="nl">H icon</span></div>
<p>Simplify <span class="nl">vereenvoudig</span> and write without a negative exponent and without exponent zero.</p>
<p><b>a</b> <i>t</i><sup>−3</sup> &nbsp; <b>b</b> <i>a</i><sup>2</sup> · <i>a</i><sup>−6</sup> &nbsp; <b>c</b> <span class="frac"><span>5<i>p</i> · <i>p</i><sup>0</sup></span><span>(<i>p</i><sup>2</sup>)<sup>3</sup></span></span> &nbsp; <b>d</b> 2<i>a</i><sup>−8</sup> &nbsp; <b>e</b> 7<i>a</i><sup>4</sup> · 3<i>a</i><sup>2</sup> · <i>a</i><sup>−8</sup> &nbsp; <b>f</b> <span class="frac"><span>8<i>x</i><sup>4</sup></span><span>2<i>x</i> · <i>x</i><sup>3</sup></span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  t^(−3) = 1/t^3
b  a^2 · a^(−6) = a^(2−6) = a^(−4) = 1/a^4
c  5p · 1 / p^6 = 5p/p^6 = 5/p^5
d  2a^(−8) = 2/a^8        (only a has the exponent, not the 2)
e  7·3 · a^(4+2−8) = 21a^(−2) = 21/a^2
f  8x^4 / (2x^4) = 4</span>
</div></details></div>

<div class="exercise"><div class="qhead">4</div>
<p>The note sheet shows the start of rewriting <span class="frac"><span>5</span><span><i>a</i><sup>8</sup></span></span> and <span class="frac"><span>1</span><span>4<i>p</i><sup>2</sup></span></span> into a form without a variable in the denominator <span class="nl">noemer</span>.</p>
<p class="fig">Note sheet: 5/a<sup>8</sup> = 5 · 1/a<sup>8</sup> = 5 · a<sup>…</sup> = 5a<sup>…</sup> &nbsp;and&nbsp; 1/(4p<sup>2</sup>) = 1/4 · 1/p<sup>2</sup> = 1/4 · p<sup>…</sup> = 1/4 p<sup>…</sup></p>
<p><b>a</b> Finish the rewritings <span class="nl">herleidingen</span>.</p>
<p><b>b</b> Rewrite in the same way: &nbsp; A <span class="frac"><span>3</span><span><i>p</i><sup>3</sup></span></span> &nbsp; B <span class="frac"><span>2</span><span>9<i>a</i><sup>8</sup></span></span> &nbsp; C <span class="frac"><span>1</span><span>6<i>x</i><sup>4</sup></span></span> &nbsp; D <span class="frac"><span>1</span><span>2<i>u</i><sup>5</sup></span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  5/a^8 = 5 · 1/a^8 = 5 · a^(−8) = 5a^(−8)
   1/(4p^2) = 1/4 · 1/p^2 = 1/4 · p^(−2) = 1/4 p^(−2)
b  A  3p^(−3)     B  2/9 a^(−8)     C  1/6 x^(−4)     D  1/2 u^(−5)</span>
</div></details></div>

<p class="margin-note">Supportive route → do exercise O5</p>

<div class="exercise"><div class="qhead">5</div>
<p>Rewrite in the form <i>a</i> · <i>x</i><sup><i>b</i></sup>.</p>
<p><b>a</b> <span class="frac"><span>6<i>x</i><sup>2</sup></span><span>8<i>x</i><sup>9</sup></span></span> &nbsp; <b>b</b> <span class="frac"><span>1</span><span>(<i>x</i><sup>2</sup>)<sup>3</sup></span></span> &nbsp; <b>c</b> <span class="frac"><span><i>x</i><sup>0</sup></span><span><i>x</i><sup>7</sup></span></span> &nbsp; <b>d</b> <span class="frac"><span>18<i>x</i><sup>4</sup></span><span>3<i>x</i><sup>2</sup> · 2<i>x</i><sup>3</sup></span></span> &nbsp; <b>e</b> <span class="frac"><span>6<i>x</i></span><span>3<i>x</i><sup>9</sup></span></span> &nbsp; <b>f</b> <span class="frac"><span>6<i>x</i><sup>2</sup> · (<i>x</i><sup>3</sup>)<sup>2</sup></span><span>3<i>x</i></span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  6/8 · x^(2−9) = 3/4 x^(−7)
b  1/x^6 = x^(−6)          (so a = 1)
c  1/x^7 = x^(−7)
d  18x^4 / (6x^5) = 3x^(−1)
e  2x^(1−9) = 2x^(−8)
f  6x^2 · x^6 / (3x) = 6x^8 / (3x) = 2x^7</span>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> a minus sign in the exponent means "one over": 2<sup>−3</sup> = 1/2<sup>3</sup> = 1/8. It does <em>not</em> make the number negative. And anything (except 0) to the power 0 is 1.</p>
<p><b>Watch out for:</b> in 2<i>a</i><sup>−8</sup> only the <i>a</i> moves to the bottom: 2/<i>a</i><sup>8</sup>, not 1/(2<i>a</i><sup>8</sup>).</p>
<p><b>Ask her:</b> "What is 10<sup>−2</sup>?" (1/100 = 0.01). "What is 5<sup>0</sup>?" (1).</p></div>
`
});

window.PAGES.push({
  id: "p056", order: 56, book: 56, group: GROUP,
  title: "2.1 Exercises 6–9",
  img: "images/p056.jpg",
  html: `
<div class="exercise"><div class="qhead">6</div>
<p>The note sheet shows how Addy and Bert rewrite the fraction <span class="frac"><span>7</span><span><i>a</i><sup>−3</sup></span></span>.</p>
<p class="fig">Note sheet. Addy: 7/a<sup>−3</sup> = (7 · a<sup>0</sup>)/a<sup>−3</sup> = 7 · a<sup>0 − −3</sup> = 7a<sup>3</sup>. &nbsp; Bert: 7/a<sup>−3</sup> = (7 · a<sup>3</sup>)/(a<sup>−3</sup> · a<sup>3</sup>) = 7a<sup>3</sup>/a<sup>0</sup> = 7a<sup>3</sup>/1 = 7a<sup>3</sup>.</p>
<p><b>a</b> Explain why Addy may write the fraction <span class="frac"><span>7</span><span><i>a</i><sup>−3</sup></span></span> as <span class="frac"><span>7 · <i>a</i><sup>0</sup></span><span><i>a</i><sup>−3</sup></span></span>. Why is it handy to do that?</p>
<p><b>b</b> Explain how Bert gets his answer.</p>
<p><b>c</b> Which method do you prefer?</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> <i>a</i><sup>0</sup> = 1, and multiplying by 1 changes nothing. It's handy because now there is a power of <i>a</i> on top and on the bottom, so she can use the rule <i>g</i><sup><i>a</i></sup>/<i>g</i><sup><i>b</i></sup> = <i>g</i><sup><i>a</i>−<i>b</i></sup>: <i>a</i><sup>0−(−3)</sup> = <i>a</i><sup>3</sup>.</p>
<p><b>b</b> He multiplies top and bottom by <i>a</i><sup>3</sup> (which doesn't change the fraction). In the denominator <i>a</i><sup>−3</sup> · <i>a</i><sup>3</sup> = <i>a</i><sup>0</sup> = 1, so 7<i>a</i><sup>3</sup> is left.</p>
<p><b>c</b> Her own choice; both are correct. A useful shortcut from both: a power with a negative exponent in the denominator moves to the numerator with a positive exponent.</p>
</div></details></div>

<div class="exercise"><div class="qhead">7</div>
<p>Write without a negative exponent.</p>
<p><b>a</b> <span class="frac"><span>8</span><span><i>a</i><sup>−9</sup></span></span> &nbsp; <b>b</b> <span class="frac"><span>−12</span><span><i>d</i><sup>−7</sup></span></span> &nbsp; <b>c</b> <span class="frac"><span>4</span><span>2<i>x</i><sup>−3</sup></span></span> &nbsp; <b>d</b> <span class="frac"><span>5</span><span>7<i>x</i><sup>−2</sup></span></span> &nbsp; <b>e</b> <span class="frac"><span>−1</span><span>2<i>p</i><sup>−3</sup></span></span> &nbsp; <b>f</b> <span class="frac"><span>25</span><span>4<i>a</i><sup>−4</sup></span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  8a^9
b  −12d^7
c  4x^3/2 = 2x^3
d  5x^2/7   (= 5/7 x^2)
e  −p^3/2   (= −1/2 p^3)
f  25a^4/4  (= 25/4 a^4)</span>
</div></details></div>

<div class="exercise"><div class="qhead">8 <span class="nl">video icon</span></div>
<p>Simplify and write the answer without a negative exponent.</p>
<p><b>a</b> <span class="frac"><span><i>r</i><sup>4</sup> · <i>r</i><sup>6</sup></span><span>(<i>r</i><sup>3</sup>)<sup>3</sup></span></span> &nbsp; <b>b</b> <span class="frac"><span>(<i>b</i><sup>2</sup>)<sup>4</sup></span><span>(<i>b</i><sup>3</sup>)<sup>2</sup></span></span> &nbsp; <b>c</b> <span class="frac"><span>18<i>p</i><sup>3</sup></span><span>24<i>p</i><sup>−2</sup></span></span> &nbsp; <b>d</b> <span class="frac"><span><i>d</i><sup>7</sup> · <i>d</i><sup>−1</sup></span><span><i>d</i><sup>8</sup></span></span> &nbsp; <b>e</b> <span class="frac"><span>(<i>q</i><sup>5</sup>)<sup>−2</sup></span><span><i>q</i><sup>4</sup></span></span> &nbsp; <b>f</b> <span class="frac"><span>4<i>x</i><sup>5</sup> · <i>x</i><sup>−3</sup></span><span>10<i>x</i><sup>−7</sup></span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  r^10 / r^9 = r
b  b^8 / b^6 = b^2
c  18/24 · p^(3−(−2)) = 3/4 p^5
d  d^6 / d^8 = d^(−2) = 1/d^2
e  q^(−10) / q^4 = q^(−14) = 1/q^14
f  4x^2 / (10x^(−7)) = 2/5 x^(2+7) = 2/5 x^9</span>
</div></details></div>

<div class="exercise"><div class="qhead">9 <span class="nl">H icon</span> <span class="nl">video icon</span></div>
<p>Rewrite in the form <i>a</i> · <i>x</i><sup><i>b</i></sup>.</p>
<p><b>a</b> (3<i>x</i><sup>2</sup>)<sup>5</sup> &nbsp; <b>b</b> <i>x</i><sup>2</sup> · (½<i>x</i>)<sup>4</sup> &nbsp; <b>c</b> (<span class="frac"><span>5</span><span>2<sup>2</sup> · <i>x</i><sup>3</sup></span></span>)<sup>3</sup> &nbsp; <b>d</b> (−4<i>x</i>)<sup>6</sup> &nbsp; <b>e</b> 3<sup>5</sup> · (−⅔<i>x</i><sup>2</sup>)<sup>5</sup> &nbsp; <b>f</b> <span class="frac"><span>6<i>x</i><sup>2</sup> · (−2<i>x</i>)<sup>5</sup></span><span>−4(<i>x</i><sup>2</sup>)<sup>−3</sup></span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  3^5 · x^10 = 243x^10
b  x^2 · 1/16 x^4 = 1/16 x^6
c  (5/(4x^3))^3 = 125/(64x^9) = 125/64 x^(−9)
d  (−4)^6 · x^6 = 4096x^6
e  3^5 · (−2/3)^5 · x^10 = (−2)^5 · x^10 = −32x^10
f  6x^2 · (−32x^5) / (−4x^(−6)) = −192x^7 / (−4x^(−6)) = 48x^13</span>
<p>Remember: the bracket power applies to the number too, e.g. (3<i>x</i><sup>2</sup>)<sup>5</sup> = 3<sup>5</sup> · <i>x</i><sup>10</sup>. An even power of a negative number is positive, an odd power is negative.</p>
</div></details></div>

<p class="margin-note">Challenging route → do exercises U1 and U2 <span class="nl">uitdagende route</span></p>

<div class="note"><div class="box-title">Translator's note</div>
<p>The right side of the photo shows the start of page 57 (exercises O3, O5, U1, U2), translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p057", order: 57, book: 57, group: GROUP,
  title: "2.1 Supportive O3, O5 and challenging U1, U2",
  img: "images/p057.jpg",
  html: `
<h3>Supportive exercises <span class="nl">ondersteunende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 3</div>
<p>For each expression in the left row, say which expression in the right row belongs to it. Also say which rule(s) <span class="nl">rekenregel(s)</span> you use.</p>
<table><tr><th>Left</th><th>Right</th></tr>
<tr><td>A <i>a</i><sup>−4</sup></td><td>F <span class="frac"><span>1</span><span><i>a</i><sup>4</sup></span></span></td></tr>
<tr><td>B <i>a</i><sup>3</sup> · <i>a</i><sup>2</sup></td><td>G <i>a</i><sup>4</sup></td></tr>
<tr><td>C (<i>a</i><sup>2</sup>)<sup>3</sup></td><td>H 1</td></tr>
<tr><td>D <i>a</i><sup>0</sup></td><td>I <i>a</i><sup>6</sup></td></tr>
<tr><td>E <span class="frac"><span>(<i>a</i><sup>4</sup>)<sup>2</sup></span><span><i>a</i> · <i>a</i><sup>3</sup></span></span></td><td>J <i>a</i><sup>5</sup></td></tr></table>
<p class="fig">Box of rules: 1: <i>g</i><sup><i>a</i></sup> · <i>g</i><sup><i>b</i></sup> = <i>g</i><sup><i>a</i>+<i>b</i></sup> &nbsp; 2: <i>g</i><sup><i>a</i></sup>/<i>g</i><sup><i>b</i></sup> = <i>g</i><sup><i>a</i>−<i>b</i></sup> &nbsp; 3: (<i>g</i><sup><i>a</i></sup>)<sup><i>b</i></sup> = <i>g</i><sup><i>a</i>·<i>b</i></sup> &nbsp; 4: <i>g</i><sup>−<i>n</i></sup> = 1/<i>g</i><sup><i>n</i></sup> &nbsp; 5: <i>g</i><sup>0</sup> = 1</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">A → F   (rule 4)
B → J   a^(3+2) = a^5   (rule 1)
C → I   a^(2·3) = a^6   (rule 3)
D → H   (rule 5)
E → G   a^8 / a^4 = a^4   (rule 3 on top, rule 1 below, then rule 2)</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl A">O</span> 5</div>
<p>The note sheet shows how Ruby rewrote the fraction <span class="frac"><span>16<i>x</i><sup>2</sup> · <i>x</i><sup>3</sup></span><span>8 · (<i>x</i><sup>4</sup>)<sup>2</sup> · <i>x</i><sup>0</sup></span></span> into the form <i>a</i> · <i>x</i><sup><i>b</i></sup>.</p>
<p class="fig">Ruby's sheet: 16x<sup>2</sup>·x<sup>3</sup> / (8·(x<sup>4</sup>)<sup>2</sup>·x<sup>0</sup>) = 16x<sup>5</sup> / (8·(x<sup>4</sup>)<sup>2</sup>) [step 1] = 2x<sup>5</sup>/x<sup>8</sup> [step 2] = 2x<sup>−3</sup> [step 3]</p>
<p><b>a</b> Explain which rules she used in step 1.</p>
<p><b>b</b> Which rule does she use in step 2?</p>
<p><b>c</b> And which in step 3?</p>
<p>Rewrite in the form <i>a</i> · <i>x</i><sup><i>b</i></sup>. Use the rules.</p>
<p><b>d</b> <span class="frac"><span>24<i>x</i> · <i>x</i><sup>2</sup></span><span>6<i>x</i><sup>9</sup></span></span> &nbsp; <b>e</b> <span class="frac"><span>5<i>x</i><sup>6</sup></span><span>(<i>x</i><sup>3</sup>)<sup>3</sup></span></span> &nbsp; <b>f</b> <span class="frac"><span><i>x</i><sup>3</sup> · <i>x</i><sup>0</sup></span><span><i>x</i><sup>4</sup></span></span> &nbsp; <b>g</b> <span class="frac"><span>32(<i>x</i><sup>4</sup>)<sup>2</sup></span><span>8<i>x</i><sup>2</sup> · 2<i>x</i><sup>4</sup></span></span> &nbsp; <b>h</b> <span class="frac"><span>15<i>x</i><sup>5</sup></span><span>3<i>x</i><sup>2</sup></span></span> &nbsp; <b>i</b> <span class="frac"><span>45(<i>x</i><sup>2</sup>)<sup>3</sup> · (<i>x</i><sup>3</sup>)<sup>4</sup></span><span>9<i>x</i><sup>2</sup> · <i>x</i><sup>0</sup></span></span></p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Rule 1: <i>x</i><sup>2</sup> · <i>x</i><sup>3</sup> = <i>x</i><sup>5</sup>, and rule 5: <i>x</i><sup>0</sup> = 1 (so it disappears).</p>
<p><b>b</b> Rule 3: (<i>x</i><sup>4</sup>)<sup>2</sup> = <i>x</i><sup>8</sup> (and the numbers 16/8 = 2).</p>
<p><b>c</b> Rule 2: <i>x</i><sup>5</sup>/<i>x</i><sup>8</sup> = <i>x</i><sup>5−8</sup> = <i>x</i><sup>−3</sup>.</p>
<span class="calc">d  24x^3 / (6x^9) = 4x^(−6)
e  5x^6 / x^9 = 5x^(−3)
f  x^3 / x^4 = x^(−1)
g  32x^8 / (16x^6) = 2x^2
h  5x^3
i  45x^6 · x^12 / (9x^2) = 45x^18 / (9x^2) = 5x^16</span>
</div></details></div>

<h3>Challenging exercises <span class="nl">uitdagende opdrachten</span></h3>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 1</div>
<p>Given: <i>x</i><sup><i>a</i></sup> = <i>p</i> and <i>x</i><sup><i>b</i></sup> = <i>q</i>. Express in <i>p</i> and/or <i>q</i>.</p>
<p><b>a</b> <i>x</i><sup><i>a</i>+<i>b</i></sup> &nbsp; <b>b</b> <i>x</i><sup>3<i>b</i></sup> &nbsp; <b>c</b> (<i>x</i><sup>5</sup>)<sup><i>a</i></sup> &nbsp; <b>d</b> <i>x</i><sup><i>a</i>−<i>b</i></sup> &nbsp; <b>e</b> <i>x</i><sup>2<i>a</i>+<i>b</i></sup> &nbsp; <b>f</b> (<i>x</i><sup>3</sup>)<sup>−2<i>a</i>+5<i>b</i></sup></p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">a  x^a · x^b = pq
b  (x^b)^3 = q^3
c  x^(5a) = (x^a)^5 = p^5
d  x^a / x^b = p/q
e  (x^a)^2 · x^b = p^2 q
f  x^(−6a+15b) = (x^a)^(−6) · (x^b)^15 = q^15 / p^6</span>
</div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">U</span> 2</div>
<p>You can rewrite the expression <span class="frac"><span>(<i>x</i><sup><i>q</i></sup>)<sup>2</sup> · <i>px</i><sup>13</sup> · <i>x</i><sup>−2</sup></span><span>4 · (<i>x</i><sup>−3</sup>)<sup><i>q</i></sup> · <i>x</i> · 3<i>x</i><sup>2</sup></span></span> into the form <i>a</i> · <i>x</i><sup><i>b</i></sup>.</p>
<p>Calculate the values of <i>p</i> and <i>q</i> for which the fraction, after rewriting, is equal to 1 for every value of <i>x</i>.</p>
<details class="answer"><summary>Show answer</summary><div>
<span class="calc">numerator:   x^(2q) · p · x^13 · x^(−2) = p · x^(2q+11)
denominator: 4 · x^(−3q) · x · 3x^2 = 12 · x^(−3q+3)
fraction:    p/12 · x^(2q+11−(−3q+3)) = p/12 · x^(5q+8)

Equal to 1 for every x  ⇒  p/12 = 1 and 5q + 8 = 0
⇒  p = 12 and q = −8/5 = −1.6</span>
</div></details></div>

<div class="parent"><div class="box-title">For the parent – end of section 2.1</div>
<p><b>Key idea:</b> five rules do all the work: multiply ⇒ add exponents; divide ⇒ subtract exponents; power of a power ⇒ multiply exponents; <i>g</i><sup>−<i>n</i></sup> = 1/<i>g</i><sup><i>n</i></sup>; <i>g</i><sup>0</sup> = 1. The target form <i>a</i> · <i>x</i><sup><i>b</i></sup> means "one number times one power of <i>x</i>", and that form is used all through chapter 2.</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Thinking 3<sup>−2</sup> is negative (it is 1/9, positive).</li>
<li>Forgetting to raise the number in a bracket: (3<i>x</i><sup>2</sup>)<sup>5</sup> is 243<i>x</i><sup>10</sup>, not 3<i>x</i><sup>10</sup>.</li>
<li>Sign errors when subtracting a negative exponent: <i>p</i><sup>3</sup>/<i>p</i><sup>−2</sup> = <i>p</i><sup>3+2</sup> = <i>p</i><sup>5</sup>.</li>
<li>Moving the coefficient along: 2<i>a</i><sup>−8</sup> = 2/<i>a</i><sup>8</sup>, not 1/(2<i>a</i><sup>8</sup>).</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"Write 1/<i>x</i><sup>5</sup> with a negative exponent." (<i>x</i><sup>−5</sup>)</li>
<li>"Why is 0<sup>0</sup> not defined?" (The two patterns give 1 and 0; you'd be dividing by 0.)</li>
<li>"Simplify <i>x</i><sup>3</sup> · <i>x</i><sup>−7</sup>." (<i>x</i><sup>−4</sup> = 1/<i>x</i><sup>4</sup>)</li>
<li>"Write 6<i>x</i>/(2<i>x</i><sup>4</sup>) as <i>a</i> · <i>x</i><sup><i>b</i></sup>." (3<i>x</i><sup>−3</sup>)</li>
</ul></div>
`
});
