// Chapter 3, section 3.5 Newton's second law (second part) – textbook pages 173–179
window.PAGES.push({
  id: "p173", order: 173, book: 173, group: "3.5 Newton's second law",
  title: "3.5 Example 14 (worked solution)",
  img: "images/p173.jpg",
  html: `
<p class="margin-note">This page continues Example 14 "Forces in an accelerated motion on a horizontal road" from page 172. (Recap of the question: Julia drives off from standstill; after 140 s the car reaches a constant speed; car + Julia = 890 kg; frontal area 1.9 m²; motor force 1000 N; rolling resistance 110 N. a: average resultant force until top speed; b: sketch the arrow for F<sub>w</sub> in figure 79; c: determine the drag coefficient C<sub>w</sub>.)</p>

<div class="example"><div class="box-title">Example 14 – worked solution <span class="nl">Uitwerking</span></div>
<p><b>a</b> You calculate the average resultant force in the horizontal direction, F<sub>res,hor,gem</sub> ("gem" = gemiddeld = average), with Newton's second law.</p>
<p class="calc">F<sub>res,hor,gem</sub> = m · a<sub>gem</sub><br>m = 890 kg</p>
<p>You calculate the acceleration a<sub>gem</sub> with the formula for average acceleration:</p>
<p class="calc">a<sub>gem</sub> = <span class="frac"><span>Δv</span><span>Δt</span></span> = <span class="frac"><span>v<sub>eind</sub> − v<sub>begin</sub></span><span>t<sub>eind</sub> − t<sub>begin</sub></span></span><br>
Δt = t<sub>eind</sub> − t<sub>begin</sub> = 140 s<br>
v<sub>begin</sub> = 0 m s<sup>−1</sup><br>
v<sub>eind</sub> = 37 m s<sup>−1</sup> (read from figure 78b)<br>
Filling in gives: a<sub>gem</sub> = <span class="frac"><span>37 − 0</span><span>140</span></span> = 0.264 m s<sup>−2</sup></p>
<p>Filling m and a<sub>gem</sub> into the formula F<sub>res,hor,gem</sub> = m · a<sub>gem</sub>:</p>
<p class="calc">F<sub>res,hor,gem</sub> = 890 × 0.264 = 234.96 N<br>Rounded: F<sub>res,hor,gem</sub> = 2.3·10<sup>2</sup> N.</p>
<p>("eind" = end, "begin" = start.)</p>

<p><b>b</b> See figure 80.</p>
<p class="fig">Figure 80 – The three moments again, now with the answer drawn in. Each time the black arrow F<sub>motor</sub> points to the left and a red arrow F<sub>w</sub> points to the right from the same point. (a) t = 0 s: the red arrow is very short (just over 0.2 cm). (b) t = 40 s: the red arrow is fairly long (about 1.4 cm), shorter than the motor arrow. (c) t = 140 s: the red arrow is just as long as the motor arrow (2.0 cm).</p>
<p><i>Explanation</i> <span class="nl">Toelichting</span>: You find the total resistance force with figure 77.<br>
F<sub>motor</sub> = 1000 N and corresponds to 2.0 cm in figure 79.<br>
At t = 0 s the speed is 0 m s<sup>−1</sup>, so the air resistance is 0 N. Then only F<sub>w,rol</sub> of 110 N acts. The arrow is just over 0.2 cm.<br>
At t = 40 s you read from figure 77 that the air resistance is 575 N. So the total resistance force is then 685 N. The arrow for F<sub>w</sub> is about 1.4 cm.<br>
At t = 140 s the speed is constant: F<sub>w</sub> equals the motor force, so the arrows are the same length.</p>

<p><b>c</b> You calculate the drag coefficient C<sub>w</sub> with the formula for air resistance:</p>
<p class="calc">F<sub>w,l</sub> = ½ ρ · C<sub>w</sub> · A · v<sup>2</sup><br>
ρ = 1.293 kg m<sup>−3</sup> (see Binas table 12)<br>
A = 1.9 m<sup>2</sup><br>
v = 37 m s<sup>−1</sup> (read from figure 78b)</p>
<p>You calculate the air resistance F<sub>w,l</sub> from the total friction force and the rolling resistance. From t = 140 s the speed is constant and the total resistance force equals the motor force.</p>
<p class="calc">F<sub>motor</sub> = F<sub>w</sub> = F<sub>w,rol</sub> + F<sub>w,l</sub><br>F<sub>motor</sub> = 1000 N<br>F<sub>w,rol</sub> = 110 N</p>
<p>(The solution continues on the next page.)</p></div>
`
});

window.PAGES.push({
  id: "p174", order: 174, book: 174, group: "3.5 Newton's second law",
  title: "3.5 Example 14 (end); Newton's laws on a slope",
  img: "images/p174.jpg",
  html: `
<div class="example"><div class="box-title">Example 14 – worked solution (continued)</div>
<p class="calc">Filling in gives: 1000 = 110 − F<sub>w,l</sub><br>F<sub>w,l</sub> = 890 N</p>
<p>Filling F<sub>w,l</sub>, ρ, A and v into the formula F<sub>w,l</sub> = ½ ρ · C<sub>w</sub> · A · v<sup>2</sup>:</p>
<p class="calc">890 = ½ × 1.293 · C<sub>w</sub> · 1.9 × (37)<sup>2</sup><br>
C<sub>w</sub> = <span class="frac"><span>2 × 890</span><span>1.293 × 1.9 × (37)<sup>2</sup></span></span> = 0.5293<br>
Rounded: C<sub>w</sub> = 0.53.</p></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The book prints "1000 = 110 − F<sub>w,l</sub>". That is a misprint: it should be <b>1000 = 110 + F<sub>w,l</sub></b> (from F<sub>motor</sub> = F<sub>w,rol</sub> + F<sub>w,l</sub>). The result, 890 N, is correct.</p></div>

<h2>Newton's laws in an accelerated motion on a slope <span class="nl">wetten van Newton bij een versnelde beweging op een helling</span></h2>
<p>Figure 81 is a drawing of Jelte on the slide. The drawing is not to scale. Four forces act on Jelte:</p>
<ol>
<li>the force of gravity F<sub>z</sub> <span class="nl">zwaartekracht</span>, directed towards the centre of the Earth;</li>
<li>the normal force F<sub>n</sub> <span class="nl">normaalkracht</span>, directed upwards, perpendicular to the slide;</li>
<li>the sliding friction force F<sub>w,s</sub> <span class="nl">schuifwrijvingskracht</span> between Jelte and the slide;</li>
<li>the air resistance <span class="nl">luchtweerstandskracht</span>.</li>
</ol>
<p>Jelte slides down the slide. The direction of F<sub>w,s</sub> is then parallel to the slide, pointing up the slide. Because the speed is low, you may neglect the air resistance.</p>
<p class="fig">Figure 81 – A boy sliding down a slide. An arrow along the slide pointing down-left is labelled "direction of motion" <span class="nl">bewegingsrichting</span>. From Jelte: F<sub>n</sub> points up, perpendicular to the slide; F<sub>w,s</sub> points up along the slide; F<sub>z</sub> points straight down. With dashed lines, F<sub>z</sub> is split (in red) into F<sub>z,//</sub> (along the slide, downwards) and F<sub>z,⊥</sub> (perpendicular to the slide, into it).</p>
<p>In figure 81 an arrow for gravity has been drawn. Gravity has an effect in Jelte's direction of motion. That's why F<sub>z</sub> has been resolved into F<sub>z,//</sub> and F<sub>z,⊥</sub>. See the red lines in figure 81.</p>
<p>(// means "parallel to the slope", ⊥ means "perpendicular to the slope".)</p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea (Example 14):</b> when a car speeds up, the air resistance grows with speed until resistance = motor force. Then F<sub>res</sub> = 0, so a = 0: the car drives at its top speed. At that moment you can use "motor force = rolling resistance + air resistance" to find the air resistance, and then the drag coefficient C<sub>w</sub> from F<sub>w,l</sub> = ½ρC<sub>w</sub>Av².</p>
<p><b>Key idea (slope):</b> on a slope you split gravity into a part along the slope (F<sub>z,//</sub>, pulls her down the slope) and a part into the slope (F<sub>z,⊥</sub>, balanced by the normal force).</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Why does the car stop speeding up after 140 s, even though the engine still pushes?" (Air resistance has grown until all the resistance equals the motor force, so the resultant force is zero.)</li>
<li>"On a slide, which forces cancel out perpendicular to the slide?" (F<sub>n</sub> and F<sub>z,⊥</sub>.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p175", order: 175, book: 175, group: "3.5 Newton's second law",
  title: "3.5 Example 15 Forces in an accelerated motion on a slope",
  img: "images/p175.jpg",
  html: `
<p>Jelte's motion is caused by the resultant force parallel to the slide. So for the resultant force on Jelte in the direction of motion:</p>
<p class="calc"><i>F</i>⃗<sub>res//</sub> = <i>F</i>⃗<sub>z//</sub> + <i>F</i>⃗<sub>w,s</sub></p>
<p>The direction of motion is the positive direction. So for the size of F<sub>res//</sub>:</p>
<p class="calc">F<sub>res//</sub> = F<sub>z,//</sub> − F<sub>w,s</sub></p>
<p>If you know the mass and the acceleration, you can calculate the resultant force. If you also know the angle the slide makes with the horizontal, you can also calculate the sliding friction force and the coefficient of sliding friction between Jelte and the slide.</p>

<div class="example"><div class="box-title">Example 15 – Forces in an accelerated motion on a slope</div>
<p>Jelte has a mass of 37.0 kg. While he slides, his acceleration is 4.30 m s<sup>−2</sup>. During the slide the sliding friction force is constant. Figure 81 is not to scale. The angle of the slope is 42°.</p>
<p>a Show that the sliding friction force on Jelte is 84 N.<br>
b Calculate the coefficient of sliding friction between Jelte and the slide.</p>
<p><b>Worked solution</b> <span class="nl">Uitwerking</span></p>
<p><b>a</b> You calculate the sliding friction force on Jelte with Newton's second law and the forces in the direction of motion.</p>
<p class="calc">F<sub>res//</sub> = m · a and <i>F</i>⃗<sub>res//</sub> = <i>F</i>⃗<sub>z//</sub> + <i>F</i>⃗<sub>w,s</sub><br>m = 37 kg<br>a = 4.3 m s<sup>−2</sup></p>
<p>Jelte slides down the slide. This direction is positive. The direction of F<sub>w,s</sub> is parallel to the slide, upwards.</p>
<p class="calc">F<sub>z,//</sub> − F<sub>w,s</sub> = m · a</p>
<p>You calculate F<sub>z,//</sub> with a trigonometric ratio <span class="nl">goniometrische verhouding</span>:</p>
<p class="calc">sin(42°) = <span class="frac"><span>F<sub>z,//</sub></span><span>F<sub>z</sub></span></span><br>
F<sub>z</sub> = m · g = 37 × 9.81 = 363 N<br>
Filling in gives: sin(42°) = <span class="frac"><span>F<sub>z,//</sub></span><span>363</span></span><br>
F<sub>z,//</sub> = 363 × sin(42°) = 243 N</p>
<p>Filling F<sub>z,//</sub>, m and a into the formula F<sub>z,//</sub> − F<sub>w,s</sub> = m · a:</p>
<p class="calc">243 − F<sub>w,s</sub> = 37 × 4.3<br>F<sub>w,s</sub> = 83.90 N<br>Rounded: F<sub>w,s</sub> = 84 N.</p>
<p><b>b</b> You calculate the coefficient of sliding friction f between Jelte and the slide with the formula for the sliding friction force.</p>
<p class="calc">F<sub>w,s</sub> = f · F<sub>n</sub><br>F<sub>w,s</sub> = 84 N</p>
<p>You calculate the normal force F<sub>n</sub> with Newton's first law and the forces perpendicular to the slope.</p>
<p class="calc">F<sub>res,⊥</sub> = 0 N and <i>F</i>⃗<sub>res,⊥</sub> = <i>F</i>⃗<sub>z⊥</sub> + <i>F</i>⃗<sub>n</sub><br>F<sub>n</sub> = F<sub>z,⊥</sub></p>
<p>(The solution continues on the next page.)</p></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The question gives 37.0 kg and 4.30 m s<sup>−2</sup>, but the worked solution writes 37 kg and 4.3 m s<sup>−2</sup>. That's just how the book wrote it; the result is the same.</p></div>
`
});

window.PAGES.push({
  id: "p176", order: 176, book: 176, group: "3.5 Newton's second law",
  title: "3.5 Example 15 (end); Exercises 37–39",
  img: "images/p176.jpg",
  html: `
<div class="example"><div class="box-title">Example 15 – worked solution (continued)</div>
<p>You calculate F<sub>z,⊥</sub> with a trigonometric ratio:</p>
<p class="calc">cos(42°) = <span class="frac"><span>F<sub>z,⊥</sub></span><span>F<sub>z</sub></span></span> with F<sub>z</sub> = 363 N<br>
cos(42°) = <span class="frac"><span>F<sub>z,⊥</sub></span><span>363</span></span><br>
F<sub>z,⊥</sub> = F<sub>n</sub> = 270 N</p>
<p>Filling F<sub>w,s</sub> and F<sub>n</sub> into the formula F<sub>w,s</sub> = f · F<sub>n</sub>:</p>
<p class="calc">84 = f · 270<br>f = <span class="frac"><span>84</span><span>270</span></span> = 0.3111<br>Rounded: f = 0.31.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>The recipe for slopes (Example 15):</b> (1) F<sub>z</sub> = m·g; (2) along the slope F<sub>z,//</sub> = F<sub>z</sub>·sin α, into the slope F<sub>z,⊥</sub> = F<sub>z</sub>·cos α; (3) along the slope use the second law: F<sub>z,//</sub> − F<sub>w,s</sub> = m·a; (4) perpendicular there is no motion, so F<sub>n</sub> = F<sub>z,⊥</sub>; (5) f = F<sub>w,s</sub>/F<sub>n</sub>.</p>
<p><b>Common mistake:</b> mixing up sin and cos. Check: on a very steep slope (near 90°) almost all of gravity goes along the slope, and sin 90° = 1. So "along the slope" goes with sin.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"On a 30° slope, what fraction of gravity pulls you down the slope?" (sin 30° = 0.5, half.)</li>
<li>"Why is F<sub>n</sub> smaller than F<sub>z</sub> on a slope?" (The normal force only has to balance the part of gravity perpendicular to the slope, F<sub>z</sub>·cos α.)</li>
</ul></div>

<h2>Exercises <span class="nl">opgaven</span></h2>

<div class="exercise"><div class="qhead">37</div>
<p>A motorboat has a mass of 1031 kg. The boat's motor provides a forward force of 6.01 kN. The total resistance force on the boat is 658 N.</p>
<p>Calculate the acceleration of the boat.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Given: m = 1031 kg, F<sub>motor</sub> = 6.01 kN = 6010 N, F<sub>w</sub> = 658 N.</p>
<p><span class="calc">F<sub>res</sub> = F<sub>motor</sub> − F<sub>w</sub> = 6010 − 658 = 5352 N</span>
<span class="calc">F<sub>res</sub> = m · a → a = <span class="frac"><span>F<sub>res</sub></span><span>m</span></span> = <span class="frac"><span>5352</span><span>1031</span></span> = 5.191 m s<sup>−2</sup></span>
Rounded (3 significant figures): <b>a = 5.19 m s<sup>−2</sup></b>.</p></div></details></div>

<div class="exercise"><div class="qhead">38</div>
<p>By braking for 4.0 s, the speed of a car decreases evenly from 86 km h<sup>−1</sup> to 50 km h<sup>−1</sup>. The car drives on a horizontal surface. The total mass of the car with passengers and luggage is 1.2·10<sup>3</sup> kg.</p>
<p>Calculate the resultant force on the car during braking.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Convert to m/s (divide by 3.6): v<sub>begin</sub> = 86/3.6 = 23.9 m s<sup>−1</sup>; v<sub>eind</sub> = 50/3.6 = 13.9 m s<sup>−1</sup>.</p>
<p><span class="calc">a = <span class="frac"><span>Δv</span><span>Δt</span></span> = <span class="frac"><span>13.9 − 23.9</span><span>4.0</span></span> = −2.5 m s<sup>−2</sup></span>
<span class="calc">F<sub>res</sub> = m · a = 1.2·10<sup>3</sup> × −2.5 = −3.0·10<sup>3</sup> N</span>
So the resultant force is <b>3.0·10<sup>3</sup> N</b> (2 significant figures), directed backwards (against the direction of motion; that's what the minus sign means).</p></div></details></div>

<div class="exercise"><div class="qhead">39</div>
<p>Shaya and Michael go on a trip in a hot-air balloon. A hot-air balloon is a large balloon filled with air, with a basket underneath. Shaya and Michael stand in the basket. The volume of the balloon is 2700 m<sup>3</sup>. Just before take-off, Shaya heats the air in the balloon with a big gas burner. Because of this the air expands and some of it escapes from the balloon. For the upward force on the balloon:</p>
<p class="calc">F<sub>op</sub> = (ρ<sub>1</sub> − ρ<sub>2</sub>) · V<sub>ballon</sub> · g</p>
<ul>
<li>F<sub>op</sub> is the upward force in N.</li>
<li>ρ<sub>1</sub> is the density of the air outside the balloon in kg m<sup>−3</sup>.</li>
<li>ρ<sub>2</sub> is the density of the air inside the balloon in kg m<sup>−3</sup>.</li>
<li>V<sub>ballon</sub> is the volume of the balloon in m<sup>3</sup>.</li>
<li>g is the acceleration due to gravity in m s<sup>−2</sup>.</li>
</ul>
<p>a Explain that the upward force becomes larger when Shaya switches on the burner.</p>
<p>During the ascent, three forces act in the vertical direction: gravity, the upward force and air resistance. Assume that the density of the air outside the balloon doesn't change during the ascent.<br>
During the ascent F<sub>op</sub> and F<sub>z</sub> are constant and F<sub>op</sub> − F<sub>z</sub> = 350 N.<br>
After 25 m the air resistance is 350 N.</p>
<p>b Sketch how the air resistance changes as a function of height from 0 to 50 m. Explain your answer.<br>
c Explain whether the vertical speed after 30 m increases, decreases, stays the same, or is 0 m s<sup>−1</sup>.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Heating makes the air in the balloon expand and part of it escapes. The same volume now contains less air, so the density inside, ρ<sub>2</sub>, becomes smaller. Then (ρ<sub>1</sub> − ρ<sub>2</sub>) becomes larger, while V<sub>ballon</sub> and g stay the same. So F<sub>op</sub> becomes larger.</p>
<p>b At the start (height 0) the balloon is at rest, so the air resistance is 0 N. The net upward force F<sub>op</sub> − F<sub>z</sub> = 350 N makes the balloon speed up; as the speed increases, the air resistance increases, so the resultant force (350 − F<sub>w,l</sub>) gets smaller and the speed increases more and more slowly. At 25 m the air resistance has reached 350 N: the resultant force is then 0, the speed stays constant and so the air resistance stays 350 N.<br>
<b>Sketch:</b> horizontal axis height h (m) from 0 to 50, vertical axis F<sub>w,l</sub> (N). The graph starts at (0, 0), rises as a curve that gets flatter and flatter, reaches 350 N at h = 25 m, and from 25 m to 50 m is a horizontal line at 350 N.</p>
<p>c After 30 m the air resistance is 350 N, so F<sub>res</sub> = F<sub>op</sub> − F<sub>z</sub> − F<sub>w,l</sub> = 350 − 350 = 0 N. By Newton's first law the speed then <b>stays the same</b> (constant, and not 0, because the balloon is already moving upwards).</p></div></details></div>
`
});

window.PAGES.push({
  id: "p177", order: 177, book: 177, group: "3.5 Newton's second law",
  title: "3.5 Exercises 40–42",
  img: "images/p177.jpg",
  html: `
<div class="exercise"><div class="qhead">40</div>
<p>Margreet slides down a slope on her sledge. She has an acceleration of 3.0 m s<sup>−2</sup>. See figure 82. The mass of Margreet and her sledge together is 41 kg. The figure is to scale.</p>
<p class="fig">Figure 82 – A girl in a winter coat and hat on a wooden sledge, sliding down a straight slope drawn as a right-angled triangle (the slope goes down from top left to bottom right).</p>
<p>a Show with a construction in figure 82 that the component of gravity along the slope is 2.1·10<sup>2</sup> N.<br>
b Calculate the angle of the slope α.<br>
c Calculate the resistance force that Margreet and her sledge experience.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">F<sub>z</sub> = m · g = 41 × 9.81 = 402 N</span>
Construction: choose a force scale, e.g. 1.0 cm ≙ 100 N ("≙" = "corresponds to"). Draw F<sub>z</sub> from the centre of Margreet + sledge straight down, 4.0 cm long. Draw a dashed line through the starting point parallel to the slope and one perpendicular to the slope. From the tip of F<sub>z</sub> draw lines parallel to these two directions to complete a rectangle (parallelogram). The side along the slope is F<sub>z,//</sub>. Measure it: about 2.1 cm, so F<sub>z,//</sub> ≈ 2.1 cm × 100 N/cm = 2.1·10<sup>2</sup> N. (Her measured length may differ slightly.)</p>
<p>b <span class="calc">sin α = <span class="frac"><span>F<sub>z,//</sub></span><span>F<sub>z</sub></span></span> = <span class="frac"><span>2.1·10<sup>2</sup></span><span>402</span></span> = 0.522</span>
<span class="calc">α = sin<sup>−1</sup>(0.522) = 31°</span>
(Check: the slope in the figure measures roughly 31°.)</p>
<p>c Along the slope (down = positive): F<sub>res</sub> = F<sub>z,//</sub> − F<sub>w</sub>.
<span class="calc">F<sub>res</sub> = m · a = 41 × 3.0 = 123 N</span>
<span class="calc">F<sub>w</sub> = F<sub>z,//</sub> − F<sub>res</sub> = 210 − 123 = 87 N</span>
The resistance force is about <b>87 N</b> (≈ 0.9·10<sup>2</sup> N), directed up the slope.</p></div></details></div>

<div class="exercise"><div class="qhead">41</div>
<p>In figure 83 you see the same sledge three times with a pulling force. In all drawings the friction force, the pulling force and the direction of the rope are shown.</p>
<p class="fig">Figure 83 – Three identical sledges pulled to the right by a rope. (a) F<sub>trek</sub> = 127 N at 30° above the horizontal, friction F<sub>w</sub> = 85 N to the left. (b) F<sub>trek</sub> = 127 N at 30°, F<sub>w</sub> = 93 N. (c) F<sub>trek</sub> = 127 N at 23°, F<sub>w</sub> = 85 N. ("trek" = pull.)</p>
<p>Put the sledges in order of increasing acceleration. Explain your answer without calculating.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>The mass is the same each time, so a larger horizontal resultant force means a larger acceleration (F<sub>res</sub> = m·a). Only the horizontal component of the pulling force works in the direction of motion.</p>
<ul>
<li>a and b have the same pull at the same angle, so the same horizontal component; b has more friction (93 N &gt; 85 N), so b has the smaller resultant force: b &lt; a.</li>
<li>a and c have the same friction, but in c the rope is flatter (23° instead of 30°), so a larger part of the 127 N acts horizontally: c &gt; a.</li>
</ul>
<p>Order of increasing acceleration: <b>b, a, c</b>.</p>
<p>(To check, not required: horizontal components 127·cos 30° = 110 N and 127·cos 23° = 117 N; F<sub>res</sub>: b 17 N, a 25 N, c 32 N.)</p></div></details></div>

<div class="exercise"><div class="qhead">42</div>
<p>In figure 84 you see block M on an air track. This is a track with small holes through which air flows, so that the block can move over the track without resistance. Block M is accelerated by a block m with a mass of 10.0 g. Block M has a mass of 200 g.</p>
<p class="fig">Figure 84 – Block M on a horizontal air track. A string runs from M over a pulley at the right-hand end of the track and hangs down, with the small block m on the end.</p>
<p>(The questions for exercise 42 are on the next page.)</p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>What exercises 37–41 practise:</b> first find the resultant force (forward minus backward, or "along the slope" minus friction), then F<sub>res</sub> = m·a. Exercise 38 needs km/h → m/s (divide by 3.6). Exercise 40 is the slope recipe from Example 15 used "backwards".</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Why is the pull at 23° better than at 30° in exercise 41?" (More of the force points forwards, less upwards.)</li>
<li>"In 38, why is the force negative?" (The car slows down, so the force points backwards.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p178", order: 178, book: 178, group: "3.5 Newton's second law",
  title: "3.5 Exercises 42 (end), 43, 44 (start)",
  img: "images/p178.jpg",
  html: `
<div class="exercise"><div class="qhead">42 (continued)</div>
<p>a Show that the resultant force that accelerates the blocks is 9.81·10<sup>−2</sup> N.<br>
b Calculate the acceleration that block M gets.</p>
<p>The tension force in the string is the same before and after the pulley.</p>
<p>c Explain whether the tension force <span class="nl">spankracht</span> in the string during the acceleration is greater than, smaller than, or equal to 9.81·10<sup>−2</sup> N.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Take M and m together as one system. There is no friction (air track), the gravity on M is balanced by the track, and the tension force is an internal force. So the only force that accelerates the system is the gravity on block m:
<span class="calc">F<sub>res</sub> = F<sub>z,m</sub> = m · g = 0.0100 kg × 9.81 = 9.81·10<sup>−2</sup> N</span></p>
<p>b Both blocks move together, so the total mass is accelerated:
<span class="calc">m<sub>tot</sub> = 200 + 10.0 = 210 g = 0.210 kg</span>
<span class="calc">a = <span class="frac"><span>F<sub>res</sub></span><span>m<sub>tot</sub></span></span> = <span class="frac"><span>9.81·10<sup>−2</sup></span><span>0.210</span></span> = 0.467 m s<sup>−2</sup></span>
Block M gets an acceleration of <b>0.467 m s<sup>−2</sup></b>.</p>
<p>c <b>Smaller.</b> Block m accelerates downwards, so the resultant force on m points down: its gravity (9.81·10<sup>−2</sup> N) must be larger than the upward tension force in the string. (Check: the tension is what accelerates M alone: F<sub>span</sub> = 0.200 × 0.467 = 9.3·10<sup>−2</sup> N, which is less than 9.81·10<sup>−2</sup> N.)</p></div></details></div>

<div class="exercise"><div class="qhead">43</div>
<p>Figure 85 is a photo of a BASE jumper. A BASE jumper jumps from a high building with a parachute. Figure 86 shows the (v,t) diagram of his jump.</p>
<p class="fig">Figure 85 – A man in a blue jacket with a parachute pack on his back, jumping off the edge of a rooftop high above a city.</p>
<p class="fig">Figure 86 – (v,t) diagram: v (m s<sup>−1</sup>) from 0 to 25 on the vertical axis, t (s) from 0 to 5 on the horizontal axis. The graph is a straight line from (0, 0) up to a peak of about 24 m s<sup>−1</sup> at about 2.75 s (the moment the parachute opens). Then it drops very steeply to about 15 m s<sup>−1</sup>, curves and flattens out to about 10 m s<sup>−1</sup> from about 4 s, staying almost constant until 5 s.</p>
<p>Just before the moment the BASE jumper opens his parachute, the air resistance is smaller than gravity.</p>
<p>a Explain how this follows from the graph.<br>
b Show that the acceleration at t = 3.0 s is −6.1 m s<sup>−2</sup>.</p>
<p>The mass of the BASE jumper including his parachute is 82 kg.</p>
<p>c Calculate the air resistance at t = 3.0 s.</p>
<p>The parachute that the BASE jumper uses is rectangular and is 3.5 m long and 4.5 m wide.</p>
<p>d Calculate the drag coefficient when the BASE jumper moves at constant speed after opening the parachute.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Just before the parachute opens (just before about 2.75 s) the graph is still rising: the speed is still increasing, so the acceleration is positive (downwards). Then the resultant force points downwards, so F<sub>z</sub> &gt; F<sub>w,l</sub>. (The slope of the line, about 24/2.75 ≈ 8.7 m s<sup>−2</sup>, is a bit less than g = 9.81 m s<sup>−2</sup>, which shows there is some air resistance, but less than gravity.)</p>
<p>b Draw the tangent <span class="nl">raaklijn</span> to the graph at t = 3.0 s. Pick two points far apart on the tangent and read off their v and t values. Then
<span class="calc">a = <span class="frac"><span>Δv</span><span>Δt</span></span> (of the tangent) ≈ −6.1 m s<sup>−2</sup></span>
The minus sign is because the speed is decreasing (the tangent goes down). Her value may differ a little depending on how she draws the tangent.</p>
<p>c Downwards = positive. F<sub>res</sub> = F<sub>z</sub> − F<sub>w,l</sub> = m · a.
<span class="calc">F<sub>z</sub> = m · g = 82 × 9.81 = 804 N</span>
<span class="calc">F<sub>res</sub> = m · a = 82 × −6.1 = −500 N</span>
<span class="calc">F<sub>w,l</sub> = F<sub>z</sub> − F<sub>res</sub> = 804 − (−500) = 1304 N</span>
Rounded: <b>F<sub>w,l</sub> = 1.3·10<sup>3</sup> N</b> (upwards).</p>
<p>d At constant speed F<sub>res</sub> = 0, so F<sub>w,l</sub> = F<sub>z</sub> = 804 N. From the graph, the constant speed is v ≈ 10 m s<sup>−1</sup>.
<span class="calc">A = 3.5 × 4.5 = 15.75 m<sup>2</sup>; ρ = 1.293 kg m<sup>−3</sup> (Binas table 12)</span>
<span class="calc">F<sub>w,l</sub> = ½ ρ · C<sub>w</sub> · A · v<sup>2</sup> → 804 = ½ × 1.293 × C<sub>w</sub> × 15.75 × (10)<sup>2</sup></span>
<span class="calc">C<sub>w</sub> = <span class="frac"><span>2 × 804</span><span>1.293 × 15.75 × 10<sup>2</sup></span></span> = 0.79</span>
<b>C<sub>w</sub> ≈ 0.79</b>. (If she reads 9.8 m s<sup>−1</sup> from the graph she gets about 0.82; both are fine as long as the reading is reasonable.)</p></div></details></div>

<div class="exercise"><div class="qhead">44</div>
<p>Mike is pulled up a ski slope at constant speed by a tow cable (ski lift). See figure 87a. The slope makes an angle α = 25° with the horizontal. The tow cable makes an angle β = 40° with the slope. F<sub>kabel</sub> is 450 N. See the sketch in figure 87b. Figure 87b is not drawn to scale.</p>
<p>Mike's speed is low, so the air resistance is neglected. Mike and his skis together have a mass of 65 kg.</p>
<p class="fig">Figure 87 – (a) Photo of a skier in a red jacket being pulled up a snowy slope by a T-bar/button lift hanging from an overhead cable. (b) Sketch: a slope rising to the right at angle α with the horizontal; an arrow "direction of motion" <span class="nl">bewegingsrichting</span> points up the slope; from a point on the slope an arrow F<sub>kabel</sub> = 450 N points up and to the right, at angle β with the slope.</p>
<p>(The questions for exercise 44 are on the next page.)</p></div>
`
});

window.PAGES.push({
  id: "p179", order: 179, book: 179, group: "3.5 Newton's second law",
  title: "3.5 Exercise 44 (end) and Checklist",
  img: "images/p179.jpg",
  html: `
<div class="exercise"><div class="qhead">44 (continued)</div>
<p>a Show that the sliding friction force of the slope on Mike's skis is 75 N.<br>
b Calculate the coefficient of sliding friction between the skis and the slope.</p>
<p>When Mike slides down the same slope on his skis, his sliding friction force is 139 N.</p>
<p>c Calculate Mike's acceleration when he slides down.</p>
<p>The value of the sliding friction force when Mike slides down is larger than in question a.</p>
<p>d Give an explanation for this larger value.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Constant speed, so along the slope F<sub>res//</sub> = 0 N (Newton's first law). Up the slope: the cable component. Down the slope: F<sub>z,//</sub> and F<sub>w,s</sub>.
<span class="calc">F<sub>kabel//</sub> = 450 × cos(40°) = 344.7 N</span>
<span class="calc">F<sub>z</sub> = m · g = 65 × 9.81 = 637.7 N; F<sub>z,//</sub> = 637.7 × sin(25°) = 269.5 N</span>
<span class="calc">F<sub>kabel//</sub> = F<sub>z,//</sub> + F<sub>w,s</sub> → F<sub>w,s</sub> = 344.7 − 269.5 = 75.2 N ≈ 75 N</span></p>
<p>b Perpendicular to the slope F<sub>res⊥</sub> = 0. Into the slope: F<sub>z,⊥</sub>. Away from the slope: F<sub>n</sub> and the perpendicular part of the cable force.
<span class="calc">F<sub>z,⊥</sub> = 637.7 × cos(25°) = 577.9 N</span>
<span class="calc">F<sub>kabel⊥</sub> = 450 × sin(40°) = 289.3 N</span>
<span class="calc">F<sub>n</sub> = F<sub>z,⊥</sub> − F<sub>kabel⊥</sub> = 577.9 − 289.3 = 288.6 N</span>
<span class="calc">f = <span class="frac"><span>F<sub>w,s</sub></span><span>F<sub>n</sub></span></span> = <span class="frac"><span>75.2</span><span>288.6</span></span> = 0.26</span></p>
<p>c Downhill = positive, no cable now.
<span class="calc">F<sub>res</sub> = F<sub>z,//</sub> − F<sub>w,s</sub> = 269.5 − 139 = 130.5 N</span>
<span class="calc">a = <span class="frac"><span>F<sub>res</sub></span><span>m</span></span> = <span class="frac"><span>130.5</span><span>65</span></span> = 2.0 m s<sup>−2</sup></span></p>
<p>d Going up, the cable pulls Mike partly <em>away from</em> the slope (F<sub>kabel⊥</sub>), so the slope has to push less hard: the normal force is only about 289 N. Going down there is no cable, so the normal force equals all of F<sub>z,⊥</sub> ≈ 578 N, which is larger. Because F<sub>w,s</sub> = f · F<sub>n</sub>, a larger normal force gives a larger sliding friction force.</p>
<p>(Small note: with f = 0.26 you would expect about 0.26 × 578 ≈ 1.5·10<sup>2</sup> N; the book gives 139 N, so the numbers don't match exactly, but the explanation is what's asked.)</p></div></details></div>

<h2>Checklist of concepts and learning goals <span class="nl">checklist begrippen en leerdoelen</span></h2>
<p>Check whether you can explain the concepts and learning goals, and whether you can do questions about them at the three different levels. Haven't mastered a learning goal yet? Then study the linked exercises again.</p>
<table><tr><th>Concepts <span class="nl">begrippen</span></th></tr>
<tr><td>○ Newton's second law <span class="nl">tweede wet van Newton</span></td></tr></table>

<table><tr><th>Learning goals <span class="nl">leerdoelen</span></th><th>Knowing <span class="nl">weten</span></th><th>Applying <span class="nl">toepassen</span></th><th>Reasoning <span class="nl">redeneren</span></th></tr>
<tr><td>I can explain and apply Newton's second law for an object that accelerates or decelerates in the horizontal direction.</td><td>42a</td><td>37, 42b</td><td>38, 41</td></tr>
<tr><td>I can explain and apply Newton's second law for an object that accelerates or decelerates in the vertical direction.</td><td></td><td>39bc, 43c</td><td>42c, 43ad</td></tr>
<tr><td>I can explain and apply Newton's second law for an object that accelerates or decelerates on a slope.</td><td></td><td>40c</td><td>44acd</td></tr></table>

<div class="note"><div class="box-title">Translator's note</div>
<p>The table doesn't list every exercise part (for example 39a, 40a/b, 43b and 44b are not in it). That's how it is printed. No pen or pencil marks were found on pages 173–179.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea of 3.5:</b> F<sub>res</sub> = m · a. Always (1) list all forces, (2) choose a positive direction, (3) work out the resultant force in the direction of motion, (4) use F<sub>res</sub> = m·a. On a slope, first split gravity (and any slanted pulling force) into along-the-slope and perpendicular parts.</p>
<p><b>Common mistakes:</b> forgetting a force (e.g. the cable's perpendicular part in 44b), using the total mass wrong in 42 (it's M + m together), and sin/cos mix-ups.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"In 42, why is the tension less than the weight of the small block?" (The small block accelerates downwards, so the downward force must win.)</li>
<li>"A car of 1000 kg has a resultant force of 2000 N. What is its acceleration?" (2.0 m/s².)</li>
<li>"When is the resultant force zero even though the object is moving?" (At constant speed in a straight line, e.g. top speed or the parachutist after opening.)</li>
</ul></div>
`
});
