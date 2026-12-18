// Chapter 3, section 3.3 Resolving forces (Krachten ontbinden) – textbook pages 139–148
window.PAGES.push({
  id: "p139", order: 139, book: 139, group: "3.3 Resolving forces",
  title: "3.3 Resolving forces – components of a force",
  img: "images/p139.jpg",
  html: `
<h2>3.3 Resolving forces <span class="nl">krachten ontbinden</span></h2>
<div class="text-box"><div class="box-title">Opening question</div>
<p>The skier moves down the slope because of gravity. The steeper the slope, the faster he goes down. Why is the effect of gravity bigger when the slope is steeper?</p></div>
<p class="fig">Photo – A speed skier in a red suit, crouched low, racing down a steep snowy slope (the snow is blurred by the speed).</p>

<div class="learn"><div class="box-title">Learning goals</div>
<ul>
<li>I can determine the components of a force in two given directions.</li>
<li>I can determine the components of a force in the (possible) direction of motion and in the direction perpendicular to it.</li>
<li>I can calculate the components of a force in two mutually perpendicular directions.</li>
</ul></div>

<h2>Components of a force <span class="nl">componenten van een kracht</span></h2>
<p>When you walk two dogs, each dog pulls on its lead. The direction of a lead gives the direction of a tension force. Each lead has its own tension force. Together, the two tension forces produce the resultant pulling force on your hand. The position of your hand shows in which direction the resultant force acts.</p>
<p>If you know the resultant force on your hand and the directions in which the dogs pull, you construct the tension forces in the leads with the <b class="term">reverse parallelogram method</b> <span class="nl">omgekeerde parallellogrammethode</span>. The pulling force F<sub>trek</sub> is the resultant of the two tension forces. You call the two tension forces the <b class="term">components</b> <span class="nl">componenten</span> of the pulling force in the directions in which the dogs pull. Replacing one force by two forces that together have the same effect is called <b class="term">resolving a force</b> <span class="nl">ontbinden van een kracht</span>.</p>
<div class="note"><div class="box-title">Translator's note</div>
<p>Symbols: F<sub>trek</sub> = pulling force (<i>trek</i> = pull), F<sub>span</sub> = tension force (<i>spankracht</i>), F<sub>z</sub> = gravity (<i>zwaartekracht</i>). The book keeps these Dutch subscripts, so they are kept here too. "hor" = horizontal, "vert" = vertical.</p></div>
`
});

window.PAGES.push({
  id: "p140", order: 140, book: 140, group: "3.3 Resolving forces",
  title: "3.3 Reverse parallelogram method; two perpendicular components",
  img: "images/p140.jpg",
  html: `
<h2>Resolving with the reverse parallelogram method <span class="nl">ontbinden met de omgekeerde parallellogrammethode</span></h2>
<p>If the size and direction of the resultant force are given, and the directions of the two tension forces, you find the size of the two tension forces as follows:</p>
<ul>
<li>Draw the resultant force F<sub>trek</sub> and the lines of action <span class="nl">werklijnen</span> of the tension forces. See figure 32a. When drawing F<sub>trek</sub> you choose the force scale yourself.</li>
<li>From the arrowhead of F<sub>trek</sub>, draw two dashed lines parallel to the lines of action of the two tension forces. See figure 32b.</li>
<li>From the point of application, draw two arrows along the lines of action up to the points where they cross the dashed lines, as in figure 32c.</li>
<li>These two arrows are then the components of F<sub>trek</sub>. Using the force scale, you determine the size of these components.</li>
</ul>
<p>Because you start with the diagonal of the parallelogram, this way of constructing is called the reverse parallelogram method. So F<sub>trek</sub> is the diagonal of the parallelogram, of which the tension forces are two sides. The components of F<sub>trek</sub> therefore form two sides of the parallelogram.</p>
<p class="fig">Figure 32 – Three steps. (a) A vertical arrow F<sub>trek</sub> pointing up, with two dashed lines of action going up-left and up-right from its starting point (a V shape). (b) Two extra dashed lines drawn from the tip of F<sub>trek</sub>, parallel to the first two, so a dashed parallelogram (diamond) appears. (c) Two red arrows along the lines of action from the starting point to the corners of the parallelogram: F<sub>span,links</sub> (tension force, left) and F<sub>span,rechts</sub> (tension force, right).</p>

<h2>Resolving into two perpendicular components <span class="nl">ontbinden in twee loodrechte componenten</span></h2>
<p>In figure 33 a man pulls a lorry along with a rope. The rope makes an angle with the direction in which the man moves. The man's pulling force has an effect in the direction of motion of the lorry. How big that effect is depends on the component of the pulling force in the direction of motion. So you resolve the pulling force into a horizontal component F<sub>trek,hor</sub> in the direction of motion, and a vertical component F<sub>trek,vert</sub> perpendicular to the direction of motion. See figure 34. The vertical component has no effect on the motion of the lorry.</p>
<p class="fig">Figure 33 – Photo of a strongman event: a man leans forward and pulls a big white lorry (truck) with a rope, while a crowd watches.</p>
<p>The angle between the two components of the pulling force is 90°. So the parallelogram is a rectangle. If the size and direction of the pulling force are given, you can calculate the size of the components using trigonometric ratios <span class="nl">goniometrische verhoudingen</span> (sin, cos, tan).</p>
<div class="note"><div class="box-title">Translator's note</div>
<p>On the right edge of this photo you can see the start of page 141 (Example 7). That is translated on the next page.</p></div>
`
});

window.PAGES.push({
  id: "p141", order: 141, book: 141, group: "3.3 Resolving forces",
  title: "3.3 Example 7; resolving gravity on a slope",
  img: "images/p141.jpg",
  html: `
<div class="example"><div class="box-title">Example 7 – Calculating perpendicular components of a force</div>
<p>The man in figure 33 exerts a pulling force F<sub>trek</sub> = 1.3·10<sup>3</sup> N on the rope. The angle the rope makes with the horizontal is 20°. In figure 34 the pulling force has been resolved into a component in the direction of motion and a component perpendicular to it.</p>
<p>a Calculate the component of the pulling force in the direction of motion, F<sub>trek,hor</sub>.<br>
b Calculate the component of the pulling force perpendicular to the direction of motion, F<sub>trek,vert</sub>.</p>
<p class="fig">Figure 34 – A rectangle: the arrow F<sub>trek</sub> = 1.3·10<sup>3</sup> N runs diagonally from the bottom-right corner to the top-left corner, at α = 20° with the horizontal. Red arrows: F<sub>trek,hor</sub> along the bottom side (pointing left) and F<sub>trek,vert</sub> along the right side (pointing up). Dashed lines complete the rectangle.</p>
<p><b>Worked solution</b> <span class="nl">uitwerking</span></p>
<p>a You calculate the size of F<sub>trek,hor</sub> with a trigonometric ratio.<br>
<span class="calc">cos(20°) = <span class="frac"><span>F<sub>trek,hor</sub></span><span>F<sub>trek</sub></span></span> = <span class="frac"><span>F<sub>trek,hor</sub></span><span>1.3·10<sup>3</sup></span></span> (see figure 34)</span><br>
<span class="calc">F<sub>trek,hor</sub> = 1.3·10<sup>3</sup> · cos(20°)</span><br>
<span class="calc">F<sub>trek,hor</sub> = 1.222·10<sup>3</sup> N</span><br>
Rounded: F<sub>trek,hor</sub> = 1.2·10<sup>3</sup> N.</p>
<p>b You calculate the size of F<sub>trek,vert</sub> with a trigonometric ratio.<br>
<span class="calc">sin(20°) = <span class="frac"><span>F<sub>trek,vert</sub></span><span>F<sub>trek</sub></span></span> = <span class="frac"><span>F<sub>trek,vert</sub></span><span>1.3·10<sup>3</sup></span></span> (see figure 34)</span><br>
<span class="calc">F<sub>trek,vert</sub> = 1.3·10<sup>3</sup> · sin(20°)</span><br>
<span class="calc">F<sub>trek,vert</sub> = 4.446·10<sup>2</sup> N</span><br>
Rounded: F<sub>trek,vert</sub> = 4.4·10<sup>2</sup> N.</p></div>

<h2>Resolving gravity on a slope <span class="nl">ontbinden van de zwaartekracht op een helling</span></h2>
<p>A skier moves down, parallel to a slope <span class="nl">helling</span>. The gravity on the skier acts in a different direction, namely towards the centre of the Earth. Gravity has two effects:</p>
<ol>
<li>an effect in the direction perpendicular to the slope. Because of this, the normal force <span class="nl">normaalkracht</span> on the skier arises.</li>
<li>an effect parallel to the slope, in the skier's direction of motion. Because of this, the skier goes down the slope.</li>
</ol>
<p>So you can replace the gravity on the skier by two components, one of which has an effect parallel to the slope and the other an effect perpendicular to the slope.</p>
<p>The skier is on the slope. See figure 35. This figure is to scale. Point Z is the centre of gravity <span class="nl">zwaartepunt</span>. In figure 35a an arrow has been drawn for gravity. You may choose the length of the arrow for gravity yourself.</p>
<p><i>(Continues on the next page.)</i></p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> section 3.2 was "two forces → one resultant". This section is the reverse: "one force → two components" that together do the same job. You start with the force as the <em>diagonal</em> of a parallelogram and find the two <em>sides</em>. When the two directions are at 90°, the parallelogram is a rectangle and she can use SOH-CAH-TOA instead of drawing.</p>
<p><b>Watch out for:</b> using sin where cos is needed. The component <em>next to</em> the angle (adjacent side) uses cos; the component <em>opposite</em> the angle uses sin. And the components are always smaller than the force itself when they are perpendicular.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Why does only the horizontal part of the man's pull help to move the lorry?" (The lorry can only move horizontally; the vertical part just lifts the rope/front a little and has no effect on the motion.)</li>
<li>"In example 7, why cos for the horizontal part?" (The horizontal side is adjacent to the 20° angle: cos = adjacent ÷ hypotenuse.)</li>
<li>"If the rope were horizontal (0°), how big would F<sub>trek,hor</sub> be?" (The full 1.3·10<sup>3</sup> N, because cos 0° = 1.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p142", order: 142, book: 142, group: "3.3 Resolving forces",
  title: "3.3 Constructing the components of gravity; Example 8",
  img: "images/p142.jpg",
  html: `
<p><i>(Continued from the previous page.)</i></p>
<p>Gravity is the resultant force of the two components, whose directions are known. You use the reverse parallelogram method to resolve gravity into two components. Gravity is the diagonal of the parallelogram (here a rectangle) and the components form two of its sides. The first component F<sub>z,//</sub> is parallel to the slope and the second component F<sub>z,⊥</sub> is perpendicular to it. You construct the components as follows:</p>
<ul>
<li>From Z, draw the lines of action of the two components: one parallel to the slope and one perpendicular to the slope. See figure 35a.</li>
<li>From the arrowhead of F<sub>z</sub>, draw dashed lines parallel to each line of action. See figure 35b.</li>
<li>Then, from the point of application Z, draw arrows along the lines of action up to the points where they cross the dashed lines, as in figure 35c.</li>
</ul>
<p class="fig">Figure 35 – Three drawings of a crouching skier on a slope (a wedge rising to the right). (a) From the centre of gravity Z a long arrow F<sub>z</sub> points straight down; two dashed lines go through Z: one parallel to the slope and one perpendicular to it. (b) Dashed lines from the tip of F<sub>z</sub> parallel to both lines of action, making a rectangle. (c) Red arrows: F<sub>z,//</sub> from Z up-left along the slope (short) and F<sub>z,⊥</sub> from Z down-right, perpendicular to the slope (long).</p>
<p>Figure 35 is a scale drawing, but the force scale is not given. In this situation you determine the force scale from the length of the arrow for gravity and the size of gravity. You calculate gravity from the mass of the object. You determine the size of a component from the length of its arrow and the force scale.</p>

<div class="example"><div class="box-title">Example 8 – Determining a component of gravity on a slope</div>
<p>The mass of the skier in figure 35 is 79.5 kg.<br>Determine the component of gravity parallel to the slope, F<sub>z,//</sub>, in two significant figures.</p>
<p><b>Worked solution</b></p>
<p>You determine F<sub>z,//</sub> from the length of the arrow for F<sub>z,//</sub> and the force scale.<br>
In figure 35 you measure that the length of the arrow of F<sub>z,//</sub> is 1.6 cm.<br>
You determine the force scale from the length of the arrow for gravity and the size of gravity.<br>
<span class="calc">F<sub>z</sub> = m · g = 79.5 × 9.81 = 779.9 N</span><br>
In figure 35 you measure that the length of the arrow of F<sub>z</sub> is 3.9 cm.<br>
<span class="calc">3.9 cm ≙ 779.9 N</span><br>
<span class="calc">1.6 cm ≙ F<sub>z,//</sub></span><br>
<span class="calc">F<sub>z,//</sub> = <span class="frac"><span>1.6 × 779.9</span><span>3.9</span></span> = 320.0 N</span><br>
Rounded: F<sub>z,//</sub> = 3.2·10<sup>2</sup> N.</p>
<p>(≙ means "corresponds to": 3.9 cm on paper stands for 779.9 N.)</p></div>
`
});

window.PAGES.push({
  id: "p143", order: 143, book: 143, group: "3.3 Resolving forces",
  title: "3.3 Calculating the components of gravity on a slope; Example 9",
  img: "images/p143.jpg",
  html: `
<h2>Calculating the components of gravity on a slope <span class="nl">berekenen van de componenten van de zwaartekracht op een helling</span></h2>
<p>On a slope, the angle between the two components of gravity is 90°. If you know the angle of the slope <span class="nl">hellingshoek</span> and the mass of the object, you can also calculate the components of gravity on a slope. This is possible because in the parallelogram (rectangle) you can point out two angles that are equal to the angle of the slope. See angle α in figure 36a.</p>
<p>You can prove this in four steps. See figure 36b.</p>
<ol>
<li>The blue triangle is right-angled because F<sub>z</sub> is perpendicular to the horizontal. So α + β = 90°.</li>
<li>F<sub>z,//</sub> and the slope form F-angles with F<sub>z</sub>. These angles are equal to each other and are marked β.</li>
<li>F<sub>z,//</sub> and F<sub>z,⊥</sub> are perpendicular to each other. So the two angles at point Z together are 90°. If the angle between F<sub>z</sub> and F<sub>z,//</sub> equals β, then the angle between F<sub>z</sub> and F<sub>z,⊥</sub> equals α.</li>
<li>The angle between F<sub>z</sub> and the dashed line on the left is also equal to α, because this angle forms Z-angles with the angle between F<sub>z</sub> and F<sub>z,⊥</sub>.</li>
</ol>
<p class="fig">Figure 36 – (a) The skier on a slope with slope angle α at the bottom left. F<sub>z</sub> points down from Z; F<sub>z,//</sub> (red) points up-left along the slope; F<sub>z,⊥</sub> (red) points down-right, perpendicular to the slope. Angle α is marked at Z between F<sub>z</sub> and F<sub>z,⊥</sub>, and again at the bottom, at the tip of F<sub>z</sub>. (b) The same drawing with a blue right-angled triangle formed by the slope, the horizontal ground and the line of F<sub>z</sub>; angle α at the bottom left, angle β where F<sub>z</sub> meets the slope, and β and α at point Z.</p>

<div class="example"><div class="box-title">Example 9 – Calculating the components of gravity on a slope</div>
<p>The mass of the skier in figure 36b is 79.5 kg. The slope angle is 25°.</p>
<p>a Calculate the component of gravity perpendicular to the slope, F<sub>z,⊥</sub>. Give your answer in two significant figures.</p>
<p>You can also calculate the size of the component of gravity parallel to the slope, F<sub>z,//</sub>, with a formula for a trigonometric ratio.</p>
<p>b Which formula is that?</p>
<p><i>(The worked solution is on the next page.)</i></p></div>
<div class="note"><div class="box-title">Translator's note</div>
<p>"F-angles" (<i>F-hoeken</i>) and "Z-angles" (<i>Z-hoeken</i>) are the Dutch school names for <b>corresponding angles</b> and <b>alternate angles</b> with parallel lines (the lines form an F or a Z shape).</p></div>
`
});

window.PAGES.push({
  id: "p144", order: 144, book: 144, group: "3.3 Resolving forces",
  title: "3.3 Example 9 (solution); 'determine' vs 'calculate'; Exercise 17",
  img: "images/p144.jpg",
  html: `
<div class="example"><div class="box-title">Example 9 – worked solution</div>
<p>a You calculate the size of F<sub>z,⊥</sub> with a trigonometric ratio.<br>
<span class="calc">cos(25°) = <span class="frac"><span>F<sub>z,⊥</sub></span><span>F<sub>z</sub></span></span></span><br>
<span class="calc">F<sub>z</sub> = m · g = 79.5 × 9.81 = 779.9 N</span><br>
Filling in gives: <span class="calc">cos(25°) = <span class="frac"><span>F<sub>z,⊥</sub></span><span>779.9</span></span></span><br>
<span class="calc">F<sub>z,⊥</sub> = 779.9 · cos(25°)</span><br>
<span class="calc">F<sub>z,⊥</sub> = 706.8 N</span><br>
Rounded: F<sub>z,⊥</sub> = 7.1·10<sup>2</sup> N.</p>
<p>b You can calculate the size of F<sub>z,//</sub> with:<br>
<span class="calc">sin(α) = <span class="frac"><span>F<sub>z,//</sub></span><span>F<sub>z</sub></span></span> or tan(α) = <span class="frac"><span>F<sub>z,//</sub></span><span>F<sub>z,⊥</sub></span></span></span></p></div>

<p>In exercises it sometimes says "determine" <span class="nl">bepaal</span> and sometimes "calculate" <span class="nl">bereken</span>. These words point you towards the method of solution. See also the exam verbs in the chapter Basic skills.</p>
<ul>
<li>If the exercise says "determine", you make a scale drawing as in figure 35. You can then determine the size of the components if you know the mass and the force scale.</li>
<li>If it says "calculate", you don't need to draw the forces to scale. A sketch is enough. To calculate the forces, you then need to know the slope angle as well as the mass. Then you can calculate the components using trigonometric ratios.</li>
</ul>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> on a slope, gravity (straight down) is split into a part <em>along</em> the slope (F<sub>z,//</sub>, pulls her down the hill) and a part <em>into</em> the slope (F<sub>z,⊥</sub>, pressed into the snow, balanced by the normal force). The angle between F<sub>z</sub> and F<sub>z,⊥</sub> equals the slope angle α. So: F<sub>z,//</sub> = F<sub>z</sub>·sin α and F<sub>z,⊥</sub> = F<sub>z</sub>·cos α. That answers the opening question: steeper slope → bigger α → bigger sin α → bigger part of gravity along the slope.</p>
<p><b>Watch out for:</b> swapping sin and cos here (very common). Check: on a flat floor (α = 0) the part along the slope must be 0, and sin 0° = 0. And "bepaal" (determine) means measure in a scale drawing; "bereken" (calculate) means use trigonometry.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Where is the slope angle α found again in the force rectangle?" (Between F<sub>z</sub> and F<sub>z,⊥</sub>.)</li>
<li>"What happens to F<sub>z,⊥</sub> on a steeper slope?" (It gets smaller, because cos α decreases.)</li>
<li>"In example 8, how do you find the force scale if none is given?" (Calculate F<sub>z</sub> = m·g and measure the length of the F<sub>z</sub> arrow: 3.9 cm ≙ 779.9 N.)</li>
</ul></div>

<h2>Exercises <span class="nl">opgaven</span></h2>
<div class="exercise"><div class="qhead">17</div>
<p>The forces F<sub>duw</sub> (push) and F<sub>trek</sub> (pull) in figure 37 are resultant forces. The dashed lines 1 and 2 are the lines of action of the components. Figure 37 is to scale. Both F<sub>duw</sub> and F<sub>trek</sub> are equal to 1.0·10<sup>3</sup> N.</p>
<p class="fig">Figure 37 – (a) A horizontal arrow F<sub>duw</sub> pointing right. From its starting point, dashed line 1 goes up-right (about 20° above the arrow) and dashed line 2 goes down-right (about 22° below it). (b) An arrow F<sub>trek</sub> pointing right (almost horizontal). Dashed line 1 goes up-right (about 20° above the arrow); dashed line 2 goes <em>backwards</em>, down-left from the starting point (about 120° from the arrow).</p>
<p>Determine, for both figures, the component along dashed line 1. Give your answer in two significant figures.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>Method (both figures):</b> reverse parallelogram method. From the tip of the force arrow, draw a line parallel to line 2 until it crosses line 1. The arrow from the starting point to that crossing point is the component along line 1. Measure the length of the force arrow (≙ 1.0·10<sup>3</sup> N) and the length of the component, then:<br>
<span class="calc">component = <span class="frac"><span>length of component</span><span>length of force arrow</span></span> × 1.0·10<sup>3</sup> N</span></p>
<p><b>a</b> The component along line 1 is a little more than half of F<sub>duw</sub>. Checked by calculation with the angles measured from the photo (≈ 21° and ≈ 22°): F<sub>1</sub> = 1.0·10<sup>3</sup> × sin 22° ÷ sin 43° ≈ <b>5.5·10<sup>2</sup> N</b>. (Her measured answer may be between about 5.3 and 5.6·10<sup>2</sup> N.)</p>
<p><b>b</b> Because line 2 points backwards, the parallelogram is long and thin, and the component along line 1 is <em>bigger</em> than F<sub>trek</sub> itself. With the measured angles (≈ 21° between F<sub>trek</sub> and line 1, ≈ 119° between F<sub>trek</sub> and line 2): F<sub>1</sub> = 1.0·10<sup>3</sup> × sin 119° ÷ sin 140° ≈ <b>1.3·10<sup>3</sup> N</b> (1.4·10<sup>3</sup> N is also fine, depending on her measurement).</p>
<p>The angles here were measured on the photo, so the exact answers in her book may differ slightly.</p></div></details></div>
`
});

window.PAGES.push({
  id: "p145", order: 145, book: 145, group: "3.3 Resolving forces",
  title: "3.3 Exercises 18–19",
  img: "images/p145.jpg",
  html: `
<div class="exercise"><div class="qhead">18</div>
<p>Jonas pulls with a force of 125 N on a sledge with his little sister on it. Figure 38 shows a scale drawing. You can resolve Jonas's pulling force into a horizontal component (F<sub>trek,hor</sub>) and a vertical component (F<sub>trek,vert</sub>).</p>
<p class="fig">Figure 38 – A girl in a winter coat and hat sits on a wooden sledge. A rope runs from the front of the sledge diagonally up to the right; along it is the arrow F<sub>trek</sub> = 125 N. A horizontal dashed line starts at the front of the sledge.</p>
<p>a Which forces have an effect in the vertical direction?<br>
b Indicate what the effect of F<sub>trek,hor</sub> can be.</p>
<p>You can measure the angle between F<sub>trek</sub> and F<sub>trek,hor</sub> in figure 38. You can also calculate that angle with a trigonometric ratio.</p>
<p>c Carry out the following tasks:<br>
– Construct the components of F<sub>trek</sub>.<br>
– Calculate the angle between F<sub>trek</sub> and F<sub>trek,hor</sub>.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Gravity on the sledge + sister (down), the normal force from the snow (up), and the vertical component of Jonas's pull, F<sub>trek,vert</sub> (up).</p>
<p><b>b</b> F<sub>trek,hor</sub> makes the sledge move forward (horizontally): it can make the sledge start moving or speed up, or keep it moving against the friction of the snow.</p>
<p><b>c</b> Construction: draw a horizontal line of action (the dashed line) and a vertical line of action through the point where the rope is attached. From the tip of F<sub>trek</sub>, draw a vertical dashed line down to the horizontal line and a horizontal dashed line to the vertical line. The arrows from the point of application to these crossing points are F<sub>trek,hor</sub> (along the dashed line) and F<sub>trek,vert</sub> (straight up). It is a rectangle.</p>
<p>Calculation: measure the lengths of F<sub>trek</sub> and F<sub>trek,hor</sub> in her drawing, then<br>
<span class="calc">cos(α) = <span class="frac"><span>F<sub>trek,hor</sub></span><span>F<sub>trek</sub></span></span> = <span class="frac"><span>length F<sub>trek,hor</sub></span><span>length F<sub>trek</sub></span></span></span><br>
In the figure the rope makes about 37° with the horizontal, so she should find F<sub>trek,hor</sub> ≈ 125 × cos 37° ≈ 1.0·10<sup>2</sup> N, F<sub>trek,vert</sub> ≈ 125 × sin 37° ≈ 75 N, and <b>α ≈ 37°</b> (e.g. cos α = 100/125 = 0.80 → α = 37°). Her measured lengths may differ a little.</p></div></details></div>

<div class="exercise"><div class="qhead">19</div>
<p>Karel walks two dogs, Balto and Togo. The dogs exert a resultant force of 120 N on Karel. See figure 39. Balto's lead makes an angle of 25° with the resultant force. Togo's lead makes an angle of 40° with the resultant force.</p>
<p class="fig">Figure 39 – Only a horizontal arrow F<sub>res</sub> pointing to the right (with space around it to draw in).</p>
<p>a Construct the tension forces in figure 39.<br>
b Determine the size of the tension force in Balto's lead.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> With a protractor, draw from the starting point of F<sub>res</sub> one line of action at 25° above the arrow (Balto) and one at 40° below it (Togo) (or the other way round, the book doesn't say which side). From the tip of F<sub>res</sub>, draw a line parallel to each line of action. Where these cross the lines of action, the tension arrows end: F<sub>span,Balto</sub> and F<sub>span,Togo</sub>.</p>
<p><b>b</b> Force scale: the length of the F<sub>res</sub> arrow ≙ 120 N. Measure the Balto arrow and convert: <span class="calc">F<sub>Balto</sub> = <span class="frac"><span>length Balto arrow</span><span>length F<sub>res</sub> arrow</span></span> × 120 N</span></p>
<p>She should get about <b>85 N</b>. (Check with the sine rule: F<sub>Balto</sub> = 120 × sin 40° ÷ sin 65° = 85 N; Togo: 120 × sin 25° ÷ sin 65° = 56 N.) Balto, who pulls closer to the direction of F<sub>res</sub>, pulls hardest.</p></div></details></div>
`
});

window.PAGES.push({
  id: "p146", order: 146, book: 146, group: "3.3 Resolving forces",
  title: "3.3 Exercises 20–22",
  img: "images/p146.jpg",
  html: `
<div class="exercise"><div class="qhead">20</div>
<p>Figure 40 shows three sketches of situations. The size of the drawn force F is 40 N and its direction is vertical. This force is resolved into two forces whose lines of action are drawn. In each figure an angle of 90° can be pointed out.</p>
<p class="fig">Figure 40 – (a) A plank leaning against the floor at 30°; from a point on the plank the force F points straight down. One dashed line runs along the plank; dashed line 1 goes from the same point down-right, perpendicular to the plank. (b) A horizontal purple bar; two dashed lines go down from the bar and meet in a V at a point below it. The left line makes 37° with the bar; the right line is labelled 1. From the bottom point, F points straight up. (c) A vertical blue wall; a dashed line goes from the wall down-right at 63° with the wall to a point; from that point F points straight up, and horizontal dashed line 1 goes to the right.</p>
<p>a Sketch in figure 40 the components of the given force in the direction of the lines of action.</p>
<p>In figures 40a and b the lines of action are perpendicular to each other. In figure 40c the force is perpendicular to line of action 1.</p>
<p>b Calculate for each figure the size of the component along line of action 1. Give your answer in two significant figures.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> In each figure: draw lines from the tip of F parallel to the two lines of action; the arrows from the point of application to the crossing points are the components. In a and b this gives a rectangle. In c it is a parallelogram: the component along the slanted line points up-left towards the wall, the component along line 1 points to the right (away from the wall).</p>
<p><b>b</b></p>
<p>Figure a: the plank is at 30° to the horizontal, so line 1 (perpendicular to the plank) is at 30° to the vertical.<br>
<span class="calc">F<sub>1</sub> = F · cos(30°) = 40 × cos(30°) = 34.6 N</span> → <b>35 N</b> (the component along the plank is 40 × sin 30° = 20 N).</p>
<p>Figure b: the left line is at 37° to the horizontal bar; line 1 is perpendicular to it, so line 1 makes 90° − 37° = 53° with the horizontal, which is 37° with the vertical F.<br>
<span class="calc">F<sub>1</sub> = F · cos(37°) = 40 × cos(37°) = 31.9 N</span> → <b>32 N</b> (the other component is 40 × sin 37° = 24 N).</p>
<p>Figure c: the slanted line makes 63° with the (vertical) wall, so 63° with F. F is perpendicular to line 1, so F is the side of a right-angled triangle, not the hypotenuse:<br>
<span class="calc">tan(63°) = <span class="frac"><span>F<sub>1</sub></span><span>F</span></span> → F<sub>1</sub> = 40 × tan(63°) = 78.5 N</span> → <b>79 N</b>. (The component along the slanted line is 40 ÷ cos 63° = 88 N, bigger than F itself.)</p></div></details></div>

<div class="exercise"><div class="qhead">21</div>
<p>In figure 41 an object on a slope is shown with a thick dot. The lines of action for the components of gravity are also drawn. In figure 41a gravity has been drawn.</p>
<p class="fig">Figure 41 – Two slopes rising to the right with a dot on each. Through each dot there is a dashed line parallel to the slope and a dashed line perpendicular to the slope. (a) A long arrow F<sub>z</sub> points straight down from the dot. (b) Only a red arrow F<sub>z,//</sub> from the dot down-left along the slope.</p>
<p>a Construct the components of gravity in figure 41a: F<sub>z,//</sub> and F<sub>z,⊥</sub>.</p>
<p>In figure 41b the component of gravity parallel to the slope has been drawn.</p>
<p>b Construct in figure 41b gravity F<sub>z</sub> and the component of gravity perpendicular to the slope. To do this, first draw the line of action for gravity.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> From the tip of F<sub>z</sub>, draw a line parallel to the slope (it meets the perpendicular line of action) and a line perpendicular to the slope (it meets the line along the slope). Arrows from the dot to these points: F<sub>z,//</sub> points down the slope (down-left), F<sub>z,⊥</sub> points into the slope (down-right). Together they form a rectangle with F<sub>z</sub> as its diagonal.</p>
<p><b>b</b> Now work backwards. Draw a vertical line through the dot (line of action of F<sub>z</sub>). From the tip of F<sub>z,//</sub>, draw a line parallel to the perpendicular line of action, until it meets the vertical line below the dot. That crossing point is the tip of F<sub>z</sub>: draw the arrow from the dot to there. Then from the tip of F<sub>z</sub> draw a line parallel to the slope until it meets the perpendicular line of action; the arrow from the dot to that point is F<sub>z,⊥</sub>. Check: F<sub>z</sub> must be the diagonal of a rectangle, and the longest arrow.</p></div></details></div>

<div class="exercise"><div class="qhead">22</div>
<p>Baldwin Street in Dunedin, New Zealand, is the steepest street in the world. On the steepest part, the street rises 1.00 m for every 2.86 m of horizontal displacement.</p>
<p>a Show that the slope angle is 19.3°.</p>
<p>A runner runs up the slope. He then experiences a large opposing force from the component of gravity parallel to the slope. See figure 42. This component of gravity is 2.6·10<sup>2</sup> N.</p>
<p><i>(Part b is on the next page.)</i></p></div>
`
});

window.PAGES.push({
  id: "p147", order: 147, book: 147, group: "3.3 Resolving forces",
  title: "3.3 Exercises 22 (cont.)–24",
  img: "images/p147.jpg",
  html: `
<div class="exercise"><div class="qhead">22 (continued)</div>
<p class="fig">Figure 42 – A slope going down to the right with a dot (the runner) and a red arrow F<sub>z,//</sub> pointing down along the slope.</p>
<p>b Calculate the mass of the runner. First sketch the size of F<sub>z</sub> in figure 42.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Vertical rise 1.00 m, horizontal 2.86 m. These are the opposite and adjacent sides of the slope angle:<br>
<span class="calc">tan(α) = <span class="frac"><span>1.00</span><span>2.86</span></span> = 0.3497</span><br>
<span class="calc">α = tan<sup>−1</sup>(0.3497) = 19.27° ≈ 19.3°</span> ✔</p>
<p><b>b</b> Sketch: from the dot draw F<sub>z</sub> straight down, and the rectangle with F<sub>z,//</sub> along the slope and F<sub>z,⊥</sub> perpendicular to it. F<sub>z</sub> is the diagonal (the longest arrow). F<sub>z,//</sub> is opposite angle α (between F<sub>z</sub> and F<sub>z,⊥</sub>), so:<br>
<span class="calc">sin(α) = <span class="frac"><span>F<sub>z,//</sub></span><span>F<sub>z</sub></span></span> → F<sub>z</sub> = <span class="frac"><span>F<sub>z,//</sub></span><span>sin(19.3°)</span></span> = <span class="frac"><span>2.6·10<sup>2</sup></span><span>0.3305</span></span> = 786.7 N</span><br>
<span class="calc">F<sub>z</sub> = m · g → m = <span class="frac"><span>786.7</span><span>9.81</span></span> = 80.2 kg</span><br>
Rounded (2 significant figures, like 2.6·10<sup>2</sup> N): <b>m = 80 kg</b> (8.0·10<sup>1</sup> kg).</p></div></details></div>

<div class="exercise"><div class="qhead">23</div>
<p>A sailing boat is towed by a motorboat. The towrope is attached to the motorboat at two points, as you can see in figure 43.</p>
<p class="fig">Figure 43 – Top view: a small orange sailing boat on the left, a bigger red motorboat on the right. From the bow of the sailing boat, two rope parts run to two points at the back corners of the motorboat (a narrow V).</p>
<p>In figure 44a this situation is drawn to scale. The arrow represents the towing force on the sailing boat. The dashed lines are the lines of action of the tension forces in the towrope.</p>
<p class="fig">Figure 44 – Three identical horizontal arrows pointing right, each with two dashed lines from its starting point, one above and one below the arrow: (a) a very small angle (about 7° on each side), (b) a bigger angle (about 20° on each side), (c) the biggest angle (about 33° on each side).</p>
<p>a Construct in figure 44a the tension forces in the towrope.</p>
<p>By making the towrope longer or shorter, the angle between the lines of action of the tension forces changes. If the pulling force stays the same, the tension forces in the towrope change.</p>
<p>b Construct in figures 44b and 44c the tension forces in the towrope.<br>
c Describe the relationship between the size of the tension forces and the angle between the tension forces.<br>
d Is the towrope in figure 44c longer or shorter than in figure 44a? Explain your answer.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> and <b>b</b> From the tip of the arrow, draw a line parallel to each dashed line. The parallelogram is a diamond (rhombus) because the lines are symmetric. The two tension arrows run from the starting point to where these lines cross the dashed lines. Both tension forces are equal in size. Compared with the towing force F (same arrow length in all three), she should find roughly: a each ≈ 0.50 × F (just over half the arrow length), b each ≈ 0.53 × F, c each ≈ 0.60 × F. (Calculated with F<sub>span</sub> = F ÷ (2 cos(half-angle)) and the angles measured from the photo.)</p>
<p><b>c</b> The bigger the angle between the tension forces, the bigger the tension forces (for the same resultant pulling force).</p>
<p><b>d</b> <b>Shorter.</b> The two attachment points on the motorboat stay the same distance apart. With a shorter rope, the sailing boat is closer to those points, so the two rope parts spread out more: the angle between them is bigger, as in figure 44c.</p></div></details></div>

<div class="exercise"><div class="qhead">24</div>
<p>A car that is stuck in the mud can be pulled free with another car. If there is a tree nearby, you can use it to pull the car free more easily. You see this situation in figure 45. As long as car B has not yet started to move, the tension forces in each of the two parts of the rope are equal to the pulling force F<sub>B</sub> on car B. The resultant force is equal to the pulling force F<sub>A</sub> that car A exerts.</p>
<p><i>(Figure 45 and the questions are on the next page.)</i></p></div>
`
});

window.PAGES.push({
  id: "p148", order: 148, book: 148, group: "3.3 Resolving forces",
  title: "3.3 Exercise 24 (cont.); Checklist concepts and learning goals",
  img: "images/p148.jpg",
  html: `
<div class="exercise"><div class="qhead">24 (continued)</div>
<p class="fig">Figure 45 – Top view: car B (red) stuck in a patch of mud on the left, a tree ("boom") on the right. One rope runs from car B to the tree. Car A (white) is below, in the middle, and pulls on the middle of the rope towards itself (downwards). A vertical dashed line runs through the middle point; each rope part makes 70° with this dashed line.</p>
<p>a Show with figure 45 that: <span class="calc"><span class="frac"><span>½F<sub>A</sub></span><span>F<sub>B</sub></span></span> = cos(70°)</span>. First make a sketch of the situation.</p>
<p>When car B has been pulled a little way to the right, but is still stuck in the mud, this method no longer works as well as at the start.</p>
<p>b Use the formula to explain why the method then works less well.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Sketch: at the middle point of the rope, F<sub>A</sub> pulls down along the dashed line. The two rope parts each pull with F<sub>B</sub>, at 70° to the dashed line (one towards car B, one towards the tree). Resolve each F<sub>B</sub> into a component along the dashed line and one perpendicular to it. The perpendicular components cancel (equal and opposite). The components along the dashed line add up to F<sub>A</sub>:<br>
<span class="calc">F<sub>B</sub> · cos(70°) + F<sub>B</sub> · cos(70°) = F<sub>A</sub></span><br>
<span class="calc">2 F<sub>B</sub> · cos(70°) = F<sub>A</sub> → ½F<sub>A</sub> = F<sub>B</sub> · cos(70°) → <span class="frac"><span>½F<sub>A</sub></span><span>F<sub>B</sub></span></span> = cos(70°)</span> ✔</p>
<p>(So F<sub>B</sub> = F<sub>A</sub> ÷ (2 × 0.342) ≈ 1.5 × F<sub>A</sub>: car B is pulled harder than car A pulls.)</p>
<p><b>b</b> When car B moves to the right, the rope parts are pulled less wide apart: the angle between each rope part and the dashed line becomes smaller than 70°. Then cos(angle) becomes bigger, and because F<sub>B</sub> = ½F<sub>A</sub> ÷ cos(angle), F<sub>B</sub> becomes smaller for the same pulling force F<sub>A</sub>. The "force magnifying" effect gets smaller, so the method works less well.</p></div></details></div>

<h2>Checklist concepts and learning goals <span class="nl">checklist begrippen en leerdoelen</span></h2>
<p>Check whether you can explain the concepts and learning goals and whether you can answer questions about them at the three different levels. Not yet mastered a learning goal? Then study the exercises linked to it once more.</p>
<table><tr><th>Concepts <span class="nl">begrippen</span></th></tr>
<tr><td>reverse parallelogram method <span class="nl">omgekeerde parallellogrammethode</span></td></tr>
<tr><td>components <span class="nl">componenten</span></td></tr>
<tr><td>resolving a force <span class="nl">ontbinden van een kracht</span></td></tr></table>
<table><tr><th>Learning goals</th><th>Knowing <span class="nl">weten</span></th><th>Applying <span class="nl">toepassen</span></th><th>Reasoning <span class="nl">redeneren</span></th></tr>
<tr><td>I can determine the components of a force in two given directions.</td><td>20a, 23ab</td><td>17, 19ab</td><td>23cd</td></tr>
<tr><td>I can determine the components of a force in the (possible) direction of motion and in the direction perpendicular to it.</td><td>21a</td><td>18c</td><td>18ab, 21b</td></tr>
<tr><td>I can calculate the components of a force in two mutually perpendicular directions.</td><td></td><td>18c, 20b, 22b, 24a</td><td>24b</td></tr></table>
<p class="margin-note">Further work 1 <span class="nl">verder werken</span>: You can do even more exercises online for sections 1, 2 and 3. You can choose between Practice <span class="nl">Oefenen</span> and Challenge <span class="nl">Uitdaging</span>.</p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea of the exercises:</b> every exercise is the same trick: the given force is the diagonal; draw lines parallel to the two directions from its tip; the sides are the components. With a 90° angle she can calculate (sin/cos/tan); otherwise she measures in a scale drawing.</p>
<p><b>Surprising result to discuss:</b> components can be <em>bigger</em> than the force itself when the two directions are far apart (exercises 17b, 20c, 23, 24). That's why a rope pulled sideways in the middle (exercise 24) can pull a car out of the mud.</p>
<p><b>Common mistakes:</b> drawing the parallel lines from the starting point instead of from the tip; using sin instead of cos; rounding to the wrong number of significant figures.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"In exercise 23, why does a wider angle make the rope tension bigger?" (More of each tension force is "wasted" sideways, cancelling the other; only the forward parts add up to the towing force.)</li>
<li>"What's the difference between 'bepaal' and 'bereken'?" (Bepaal: measure in a scale drawing. Bereken: calculate, usually with trigonometry; a sketch is enough.)</li>
<li>"On the steepest street (exercise 22), what fraction of his weight does the runner have to fight?" (sin 19.3° ≈ 0.33, about one third.)</li>
</ul></div>
`
});
