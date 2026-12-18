// Chapter 3, section 3.2 Combining forces (Krachten samenstellen) – textbook pages 130–138
window.PAGES.push({
  id: "p130", order: 130, book: 130, group: "3.2 Combining forces",
  title: "3.2 Combining forces – resultant force",
  img: "images/p130.jpg",
  html: `
<h2>3.2 Combining forces <span class="nl">krachten samenstellen</span></h2>
<div class="text-box"><div class="box-title">Two dogs, one hand</div>
<p>Two dogs are being walked together, but they don't want to go in exactly the same direction. Each dog exerts a force on the girl's hand. How do you work out the force that the dogs exert together?</p></div>
<p class="fig">Photo – A girl in an autumn park holds two red leads in one hand. A white dog and a brown dog run ahead of her, pulling in slightly different directions.</p>

<div class="learn"><div class="box-title">Learning goals <span class="nl">leerdoelen</span></div>
<ul>
<li>I can determine the size and direction of the resultant force.</li>
<li>I can calculate the size and direction of the resultant force for two forces that are perpendicular to each other.</li>
</ul></div>

<h2>Resultant force <span class="nl">resulterende kracht</span></h2>
<p>In the figure at the start of this section, each dog exerts a force on the girl's hand. You may replace those two forces by one single force that has the same effect as the two original forces together. This force is called the <b class="term">resultant force</b> <span class="nl">resulterende kracht</span> <i>F</i>⃗<sub>res</sub>.</p>
<p>Force is a vector. When you work out the resultant force on an object, you take into account both the size <em>and</em> the direction of every force acting on the object. Mathematically you write this as:</p>
<p class="calc"><i>F</i>⃗<sub>res</sub> = Σ<i>F</i>⃗<sub>i</sub> = <i>F</i>⃗<sub>1</sub> + <i>F</i>⃗<sub>2</sub> + <i>F</i>⃗<sub>3</sub> + …</p>
<table><tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td><i>F</i>⃗<sub>res</sub></td><td>the resultant force on the object</td><td>N</td></tr>
<tr><td>Σ</td><td>the summation sign; it stands for "the sum of"</td><td>–</td></tr>
<tr><td><i>F</i>⃗<sub>i</sub></td><td>each force acting on the object. The letter i stands for index (1, 2, 3, …)</td><td>N</td></tr></table>
<p>Replacing forces by one resultant force is called <b class="term">combining forces</b> <span class="nl">samenstellen van krachten</span>. If you want to combine forces, you first look at whether the lines of action <span class="nl">werklijnen</span> of those forces coincide or make an angle with each other.</p>
`
});

window.PAGES.push({
  id: "p131", order: 131, book: 131, group: "3.2 Combining forces",
  title: "3.2 Combining forces on the same line of action",
  img: "images/p131.jpg",
  html: `
<h2>Combining when the lines of action coincide <span class="nl">samenstellen als de werklijnen samenvallen</span></h2>
<p>In figure 21 you see two tug-of-war players, Wesley and Max. Both exert a force on the rope. The forces don't have the same point of application <span class="nl">aangrijpingspunt</span>, but they do act along the same line of action. For the resultant force on the rope: <i>F</i>⃗<sub>res</sub> = Σ<i>F</i>⃗<sub>i</sub> = <i>F</i>⃗<sub>Wesley</sub> + <i>F</i>⃗<sub>Max</sub>.<br>
When you answer a question, you only write down <i>F</i>⃗<sub>res</sub> = <i>F</i>⃗<sub>Wesley</sub> + <i>F</i>⃗<sub>Max</sub>.</p>
<p class="fig">Figure 21 – Wesley (left) and Max (right) both pull a rope towards the left. A long red arrow <i>F</i><sub>Wesley</sub> starts at Wesley's hands and points left; a shorter blue arrow <i>F</i><sub>Max</sub> starts at Max's hands and also points left, along the same line (the rope).</p>
<p>If the lines of action coincide, you calculate the size of the resultant force like this:</p>
<ul>
<li>Forces in the <b>same</b> direction: you add them up.</li>
<li>Forces in <b>opposite</b> directions: you subtract them.</li>
</ul>
<p>You may choose yourself which direction you call positive. Usually this is the direction of the largest force. In general you can use the rules from maths for the sign of a force: the sign of a force is positive if the force points horizontally to the right or vertically upwards.</p>

<div class="example"><div class="box-title">Example 3 – Combining when the lines of action coincide</div>
<p>In figure 21 Wesley pulls with a force of 850 N and Max with a force of 640 N.</p>
<p><b>a</b> Calculate the resultant force.<br>
<b>b</b> Describe the direction of the resultant force.</p>
<p>In figure 22 Wesley and Max pull on the rope again with the same forces, but now in opposite directions.</p>
<p><b>c</b> Calculate the resultant force.<br>
<b>d</b> Describe the direction of the resultant force.</p>
<p><em>(The worked solution is on the next page.)</em></p></div>
`
});

window.PAGES.push({
  id: "p132", order: 132, book: 132, group: "3.2 Combining forces",
  title: "3.2 Example 3 solution; parallel lines of action",
  img: "images/p132.jpg",
  html: `
<p class="fig">Figure 22 – Now Wesley (left) pulls to the left (red arrow <i>F</i><sub>Wesley</sub>, pointing left) and Max (right) pulls to the right (blue arrow <i>F</i><sub>Max</sub>, pointing right). A red mark on the ground between them shows the middle line.</p>

<div class="example"><div class="box-title">Example 3 – Worked solution (Uitwerking)</div>
<p><b>a</b> You calculate the resultant force with the forces in the horizontal direction.<br>
<span class="calc"><i>F</i>⃗<sub>res,hor</sub> = <i>F</i>⃗<sub>Wesley</sub> + <i>F</i>⃗<sub>Max</sub></span><br>
The two forces on the rope in figure 21 have the same line of action and act in the same direction.<br>
<span class="calc"><i>F</i><sub>res,hor</sub> = <i>F</i><sub>Wesley</sub> + <i>F</i><sub>Max</sub></span><br>
<span class="calc"><i>F</i><sub>res,hor</sub> = 850 + 640</span><br>
<span class="calc"><i>F</i><sub>res,hor</sub> = 1490 N</span></p>
<p><b>b</b> Both forces point to the left. So the direction of the resultant force is to the left.</p>
<p><b>c</b> You calculate the resultant force with the forces in the horizontal direction.<br>
<span class="calc"><i>F</i>⃗<sub>res,hor</sub> = <i>F</i>⃗<sub>Wesley</sub> + <i>F</i>⃗<sub>Max</sub></span><br>
The two forces on the rope in figure 22 have the same line of action and their directions are opposite.<br>
<span class="calc"><i>F</i><sub>res,hor</sub> = <i>F</i><sub>Wesley</sub> − <i>F</i><sub>Max</sub></span><br>
<span class="calc"><i>F</i><sub>res,hor</sub> = 850 − 640</span><br>
<span class="calc"><i>F</i><sub>res,hor</sub> = 210 N</span></p>
<p><b>d</b> Wesley pulls harder than Max. So the direction of the resultant force is to the left.</p></div>

<h2>Combining when the lines of action are parallel <span class="nl">samenstellen als de werklijnen evenwijdig zijn</span></h2>
<p>For forces with parallel lines of action, you work out the resultant force on the object in the same way. You may move the points of application to the same point, as long as the length and direction of the arrows stay the same. That way the effect of the forces on the object stays the same for a straight-line motion.</p>
<p>In figure 23a you see two tugboats <span class="nl">sleepboten</span> towing the Svanen. The Svanen is one of the largest lifting vessels <span class="nl">hefschepen</span> in the world. Three forces act on the Svanen: two pulling forces from the tugboats and the friction force <i>F</i><sub>w</sub> from the water. At this low speed you may ignore air resistance.</p>
<p><em>(Continues on the next page.)</em></p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> the <b>resultant force</b> is the one force that would have the same effect as all the forces together. When the forces lie on one line it is just adding (same direction) or subtracting (opposite directions). Always say the direction too: "210 N to the left", not just "210 N".</p>
<p><b>Watch out for:</b> simply adding 850 + 640 when the two pull in opposite directions. Also note Dutch teachers like the step-by-step layout: formula, then numbers filled in, then answer with unit.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Two people push a car forward with 300 N and 200 N. What's the resultant?" (500 N forward.)</li>
<li>"And if one pushes from the front with 200 N?" (100 N, in the direction of the 300 N push.)</li>
<li>"What does 'resulterende kracht' mean?" (The single force that replaces all the forces and has the same effect.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p133", order: 133, book: 133, group: "3.2 Combining forces",
  title: "3.2 Example 4; lines of action at an angle (parallelogram method)",
  img: "images/p133.jpg",
  html: `
<p>In figure 23b you see a top view of the forces on the Svanen. The lines of action of the forces are parallel. To calculate the resultant force of the tugboats, you move the forces to the point X, which lies on the line of action of <i>F</i><sub>w</sub>.</p>
<p class="fig">Figure 23 – (a) Aerial photo: the Svanen, a huge vessel with a tall lifting frame, is towed across the sea by two small red tugboats. (b) Top view (diagram): the Svanen is a grey square. A red arrow <i>F</i><sub>w</sub> starts at the middle of the square and points to the left (dashed line continues further left). On the right side are points A and B; from each, a tugboat pulls to the right with forces <i>F</i><sub>1</sub> (top) and <i>F</i><sub>2</sub> (bottom). Point X lies halfway between A and B, on the dashed extension of the line of action of <i>F</i><sub>w</sub>.</p>

<div class="example"><div class="box-title">Example 4 – Combining when the lines of action are parallel</div>
<p>The two tugboats in figure 23 each pull on the Svanen with a force of 2.0 kN. The friction force of the water is 2.8 kN.<br>
Calculate the resultant force on the Svanen.</p>
<p><b>Worked solution (Uitwerking)</b><br>
You calculate the resultant force on the Svanen with the forces in the horizontal direction.<br>
<span class="calc"><i>F</i>⃗<sub>res,Svanen</sub> = <i>F</i>⃗<sub>1</sub> + <i>F</i>⃗<sub>2</sub> + <i>F</i>⃗<sub>w</sub></span><br>
Three forces act on the Svanen and they have parallel lines of action.<br>
The directions of the towing forces are the same.<br>
The direction of the friction force is opposite to that of the towing forces.<br>
<span class="calc"><i>F</i><sub>res,Svanen</sub> = <i>F</i><sub>1</sub> + <i>F</i><sub>2</sub> − <i>F</i><sub>w</sub></span><br>
<span class="calc"><i>F</i><sub>1</sub> = <i>F</i><sub>2</sub> = 2.0 kN</span><br>
<span class="calc"><i>F</i><sub>w</sub> = 2.8 kN</span><br>
Filling in gives: <span class="calc"><i>F</i><sub>res,Svanen</sub> = 2.0 + 2.0 − 2.8</span><br>
<span class="calc"><i>F</i><sub>res,Svanen</sub> = 1.2 kN</span></p></div>

<h2>Combining when the lines of action make an angle <span class="nl">samenstellen als de werklijnen een hoek maken</span></h2>
<p>In the figure at the start of this section the dogs don't pull in the same direction: the lines of action make an angle. Then you may <em>not</em> simply add the forces to calculate the resultant force.</p>
<p>If you know the sizes of the forces and the angle between the lines of action, you find the resultant force with the <b class="term">parallelogram method</b> <span class="nl">parallellogrammethode</span>. With this method you construct the resultant force as follows:</p>
<ul>
<li>Draw the forces to scale, with the correct size and direction. See figure 24a.</li>
<li>Through the arrowhead of <i>F</i><sub>B</sub>, draw a dashed line parallel to the line of action of <i>F</i><sub>A</sub>. See figure 24b.</li>
<li>Through the arrowhead of <i>F</i><sub>A</sub>, draw a dashed line parallel to the line of action of <i>F</i><sub>B</sub>.</li>
<li>Draw the arrow of the resultant force from the point of application to the point where the two dashed lines cross. See figure 24c.</li>
</ul>
`
});

window.PAGES.push({
  id: "p134", order: 134, book: 134, group: "3.2 Combining forces",
  title: "3.2 Example 5 – parallelogram method",
  img: "images/p134.jpg",
  html: `
<p class="fig">Figure 24 – Three stages of the parallelogram method. (a) Two arrows start from the same point in a V shape: <i>F</i><sub>A</sub> pointing up-left (shorter) and <i>F</i><sub>B</sub> pointing up-right (longer). (b) Dashed lines are added through each arrowhead, parallel to the other force, making a parallelogram. (c) A red arrow <i>F</i><sub>res</sub> runs from the starting point to the far corner where the dashed lines cross (the diagonal), pointing almost straight up.</p>
<p>The two arrows <i>F</i><sub>A</sub> and <i>F</i><sub>B</sub> together with the dashed lines form a parallelogram (see figure 24b). That's why this method is called the parallelogram method.</p>
<p>You apply the parallelogram method to forces that have the same point of application. If that is not the case, you first move one or both forces until the points of application coincide. So when combining forces whose lines of action make an angle, you don't just add the forces: you use the parallelogram method. You find the size and direction of the resultant force from the diagonal of the parallelogram, like the red arrow in figure 24c.</p>

<div class="example"><div class="box-title">Example 5 – Combining when the lines of action make an angle</div>
<p>Dog Asia pulls with force <i>F</i><sub>A</sub> of 38 N. Dog Bo pulls with force <i>F</i><sub>B</sub> of 51 N. These forces are drawn to scale in figure 24. In figure 24c the resultant force has been constructed.</p>
<p><b>a</b> Determine the size of the resultant force in two significant figures.<br>
<b>b</b> Determine the angle that <i>F</i><sub>res</sub> makes with <i>F</i><sub>A</sub> in two significant figures.</p>
<p><b>Worked solution (Uitwerking)</b></p>
<p><b>a</b> You find the size of the resultant force from the length of the resultant arrow and the force scale <span class="nl">krachtenschaal</span>.<br>
In figure 24c you measure that the arrow of <i>F</i><sub>res</sub> is 3.2 cm long.<br>
You find the force scale from the size of <i>F</i><sub>B</sub> and the length of its arrow.<br>
<span class="calc"><i>F</i><sub>B</sub> = 51 N</span><br>
In figure 24c you measure that the arrow of <i>F</i><sub>B</sub> is 2.3 cm long.<br>
<span class="calc">2.3 cm ≙ 51 N</span><br>
<span class="calc">3.2 cm ≙ <i>F</i><sub>res</sub></span><br>
<span class="calc"><i>F</i><sub>res</sub> = <span class="frac"><span>3.2 × 51</span><span>2.3</span></span> = 70.96 N</span><br>
Rounded: <span class="calc"><i>F</i><sub>res</sub> = 71 N</span></p>
<p><b>b</b> You measure the angle between <i>F</i><sub>res</sub> and <i>F</i><sub>A</sub> in figure 24c.<br>
The angle between <i>F</i><sub>res</sub> and <i>F</i><sub>A</sub> is 44°.</p></div>
<p>If three forces act on an object, you find the resultant force in steps. First you construct the resultant force of two forces, <i>F</i><sub>A</sub> and <i>F</i><sub>B</sub>. You call this resultant force <i>F</i><sub>res,AB</sub>. Then you construct the resultant force of <i>F</i><sub>res,AB</sub> and the third force.</p>
<div class="note"><div class="box-title">Translator's note</div>
<p>"≙" means "corresponds to". "2.3 cm ≙ 51 N" means: on this drawing, an arrow of 2.3 cm stands for a force of 51 N. It's the force scale, like the scale on a map.</p></div>
`
});

window.PAGES.push({
  id: "p135", order: 135, book: 135, group: "3.2 Combining forces",
  title: "3.2 Calculating with perpendicular forces (Example 6)",
  img: "images/p135.jpg",
  html: `
<h2>Calculating forces when the lines of action are perpendicular <span class="nl">krachten berekenen als de werklijnen loodrecht op elkaar staan</span></h2>
<p>In figure 25 two forces are perpendicular to each other. If you construct the resultant force, the parallelogram is a rectangle. In that case you can <em>calculate</em> the resultant force and the angle between the resultant force and one of the two forces. To do this you use Pythagoras' theorem <span class="nl">stelling van Pythagoras</span> and/or a trigonometric ratio <span class="nl">goniometrische verhouding</span>.</p>

<div class="example"><div class="box-title">Example 6 – Calculating the resultant force when the lines of action are perpendicular</div>
<p>In figure 25 the forces <i>F</i><sub>1</sub> and <i>F</i><sub>2</sub> are perpendicular to each other. The figure is not to scale. <i>F</i><sub>1</sub> = 39 N and <i>F</i><sub>2</sub> = 54 N. In figure 25 the resultant force has been constructed.</p>
<p><b>a</b> Calculate the size of the resultant force.<br>
<b>b</b> Calculate the direction of the resultant force relative to the horizontal.</p>
<p class="fig">Figure 25 – From one point, <i>F</i><sub>1</sub> points straight up and <i>F</i><sub>2</sub> points to the right. Dashed lines complete a rectangle. The red diagonal <i>F</i><sub>res</sub> goes from the corner to the opposite corner; the angle α is between <i>F</i><sub>res</sub> and the horizontal <i>F</i><sub>2</sub>.</p>
<p><b>Worked solution (Uitwerking)</b></p>
<p><b>a</b> You calculate the size of the resultant force with Pythagoras' theorem.<br>
<span class="calc"><i>F</i><sub>res</sub><sup>2</sup> = <i>F</i><sub>1</sub><sup>2</sup> + <i>F</i><sub>2</sub><sup>2</sup> = 39<sup>2</sup> + 54<sup>2</sup> = 4437</span><br>
<span class="calc"><i>F</i><sub>res</sub> = √4437 = 66.61 N</span><br>
Rounded: <span class="calc"><i>F</i><sub>res</sub> = 67 N</span></p>
<p><b>b</b> You calculate the angle between the resultant force and the force <i>F</i><sub>2</sub> with one of the trigonometric ratios: cosine, sine or tangent.<br>
In figure 25, for the tangent of angle α:<br>
<span class="calc">tan(α) = <span class="frac"><span><i>F</i><sub>1</sub></span><span><i>F</i><sub>2</sub></span></span> = <span class="frac"><span>39</span><span>54</span></span> = 0.722</span><br>
<span class="calc">α = 35.83°</span><br>
Rounded: <span class="calc">α = 36°</span></p></div>
<p>If two forces are perpendicular to each other, you don't need to make a scale drawing. You only make a sketch to get a good picture of the situation. Then you use Pythagoras' theorem and/or one of the trigonometric ratios for the calculations.</p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> forces at an angle are combined like arrows, not like plain numbers. Draw both arrows from one point, complete the parallelogram with dashed lines, and the diagonal is the resultant. Measure it and convert with the force scale. If the forces are at 90°, the parallelogram is a rectangle and she can <em>calculate</em>: Pythagoras for the size, tan/sin/cos for the angle.</p>
<p><b>Watch out for:</b> adding the sizes of forces that are at an angle (in Example 5, 38 + 51 = 89 N, but the real resultant is only 71 N); forgetting to state the angle as the direction; calculator in radians instead of degrees; and rounding to the right number of significant figures (two here).</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Forces of 3 N and 4 N at right angles: what's the resultant?" (5 N, by Pythagoras.)</li>
<li>"What's the biggest and smallest possible resultant of 3 N and 4 N?" (7 N when in the same direction, 1 N when opposite.)</li>
<li>"In tan(α) = F<sub>1</sub>/F<sub>2</sub>, which side is opposite α?" (The side of length F<sub>1</sub>, opposite the angle; F<sub>2</sub> is adjacent.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p136", order: 136, book: 136, group: "3.2 Combining forces",
  title: "3.2 Exercises 10–13",
  img: "images/p136.jpg",
  html: `
<h2>Exercises <span class="nl">opgaven</span></h2>

<div class="exercise"><div class="qhead">10</div>
<p>Donald is walking his dogs Pluto and Loebas. He holds the leads in one hand. Pluto exerts a force of 50 N, Loebas a force of 80 N.</p>
<p><b>a</b> Calculate the resultant force that the dogs exert on Donald if Pluto and Loebas want to go in the same direction.<br>
<b>b</b> Calculate the resultant force that the dogs exert on Donald if Pluto and Loebas want to go in opposite directions.<br>
<b>c</b> Calculate the resultant force that the dogs exert on Donald if the angle between the leads is 90°.</p>
<p>In the situation of part c you can calculate the direction of the resultant force with a trigonometric ratio.</p>
<p><b>d</b> Calculate the angle between the resultant force and the force in Loebas's lead.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Same direction, so add: <span class="calc"><i>F</i><sub>res</sub> = <i>F</i><sub>Pluto</sub> + <i>F</i><sub>Loebas</sub> = 50 + 80 = 130 N</span> (in the direction the dogs pull).</p>
<p><b>b</b> Opposite directions, so subtract: <span class="calc"><i>F</i><sub>res</sub> = <i>F</i><sub>Loebas</sub> − <i>F</i><sub>Pluto</sub> = 80 − 50 = 30 N</span>, in Loebas's direction (he pulls harder).</p>
<p><b>c</b> Perpendicular, so Pythagoras:<br>
<span class="calc"><i>F</i><sub>res</sub><sup>2</sup> = 50<sup>2</sup> + 80<sup>2</sup> = 2500 + 6400 = 8900</span><br>
<span class="calc"><i>F</i><sub>res</sub> = √8900 = 94.3 N</span><br>
Rounded: <span class="calc"><i>F</i><sub>res</sub> = 94 N</span></p>
<p><b>d</b> Sketch a rectangle with the 80 N (Loebas) side next to the angle α and the 50 N (Pluto) side opposite it:<br>
<span class="calc">tan(α) = <span class="frac"><span><i>F</i><sub>Pluto</sub></span><span><i>F</i><sub>Loebas</sub></span></span> = <span class="frac"><span>50</span><span>80</span></span> = 0.625</span><br>
<span class="calc">α = 32.0°</span>, so the angle is 32°.</p>
</div></details></div>

<div class="exercise"><div class="qhead">11</div>
<p>In figure 26 two forces are drawn to scale. <i>F</i><sub>1</sub> = 35 N.</p>
<p><b>a</b> Determine the size of the resultant force <i>F</i><sub>res</sub>.<br>
<b>b</b> Determine the angle between <i>F</i><sub>1</sub> and <i>F</i><sub>res</sub>.</p>
<p class="fig">Figure 26 – Two arrows from one point: <i>F</i><sub>1</sub>, a long arrow pointing to the left (almost horizontal), and <i>F</i><sub>2</sub>, a shorter arrow pointing down to the right. The angle between them is obtuse (about 120°).</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>Method:</b> measure the length of <i>F</i><sub>1</sub> with a ruler and work out the force scale (that length ≙ 35 N). Through the tip of <i>F</i><sub>2</sub> draw a dashed line parallel to <i>F</i><sub>1</sub>; through the tip of <i>F</i><sub>1</sub> draw a dashed line parallel to <i>F</i><sub>2</sub>. Draw <i>F</i><sub>res</sub> from the starting point to where the dashed lines cross. Measure its length and convert with the scale:<br>
<span class="calc"><i>F</i><sub>res</sub> = <span class="frac"><span>length of <i>F</i><sub>res</sub></span><span>length of <i>F</i><sub>1</sub></span></span> × 35 N</span></p>
<p><b>a</b> Measured on the photo of the page: <i>F</i><sub>2</sub> is about 0.6 times as long as <i>F</i><sub>1</sub> (≈ 21 N) and the arrows make about 120°. The resultant comes out at about <b>30 N</b> (pointing down-left). Her measured value may differ by a newton or so.</p>
<p><b>b</b> With a protractor (geodriehoek): the angle between <i>F</i><sub>1</sub> and <i>F</i><sub>res</sub> is about <b>37°</b> (roughly 35–39° depending on her drawing).</p>
<p><em>(These values were measured from the photo, so treat them as a check, not the exact book answer.)</em></p>
</div></details></div>

<div class="exercise"><div class="qhead">12</div>
<p>Mickey is walking Rakker and Lady. He holds the leads in one hand. Rakker pulls with a force of 44 N and Lady with a force of 66 N. The angle between the leads is 55°.</p>
<p><b>a</b> Do the following:</p>
<ul>
<li>Draw the force of Rakker with an arrow of 4.0 cm.</li>
<li>Then draw the force of Lady on the same scale.</li>
<li>Determine the size of the resultant force of the two dogs.</li>
</ul>
<p>The dogs then go off in a different direction. The angle between the leads becomes 125°. Rakker's force stays 44 N and Lady's force stays 66 N.</p>
<p><b>b</b> Explain whether the resultant force is now larger or smaller than in part a. Use a sketch.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>a</b> Force scale: 4.0 cm ≙ 44 N, so 1.0 cm ≙ 11 N.<br>
Lady: <span class="calc">66 / 11 = 6.0 cm</span>.<br>
Draw both arrows from one point with 55° between them (use the protractor), complete the parallelogram, draw the diagonal from the starting point. The diagonal should measure about 8.9 cm.<br>
<span class="calc"><i>F</i><sub>res</sub> = 8.9 × 11 = 98 N</span><br>
(Check by calculation with the cosine rule, which she hasn't learned here: √(44² + 66² + 2·44·66·cos 55°) = 98.1 N. So about <b>98 N</b>; 96–100 N from a careful drawing is fine.)</p>
<p><b>b</b> <b>Smaller.</b> Sketch the parallelogram with 125° between the arrows: it is a "flat" parallelogram and the diagonal from the starting point is much shorter. The larger the angle between the forces, the more they pull against each other (at 180° they would be opposite and you'd subtract). So the resultant is smaller than in part a. (It is about 54 N.)</p>
</div></details></div>

<div class="exercise"><div class="qhead">13</div>
<p>In this exercise you determine the resultant force of the three forces in figure 27. In figure 27, <i>F</i><sub>A</sub> = 280 N.</p>
<p><b>a</b> Determine the size of the resultant force <i>F</i><sub>res,ABC</sub>.<br>
<b>b</b> Determine the angle that the resultant force <i>F</i><sub>res,ABC</sub> makes with <i>F</i><sub>C</sub>.</p>
<p class="fig">Figure 27 – Three arrows start from point P: <i>F</i><sub>A</sub> points to the right and slightly up, <i>F</i><sub>B</sub> points down to the right, and <i>F</i><sub>C</sub> (the longest) points steeply down to the left.</p>
<details class="answer"><summary>Show answer</summary><div>
<p><b>Method (in steps, as on p. 134):</b></p>
<ol>
<li>Measure <i>F</i><sub>A</sub> and set the scale: that length ≙ 280 N.</li>
<li>Combine <i>F</i><sub>A</sub> and <i>F</i><sub>B</sub> with the parallelogram method; the diagonal is <i>F</i><sub>res,AB</sub> (pointing to the right, slightly down).</li>
<li>Combine <i>F</i><sub>res,AB</sub> with <i>F</i><sub>C</sub> with a second parallelogram; that diagonal is <i>F</i><sub>res,ABC</sub>.</li>
<li>Measure its length and convert with the scale; measure the angle with <i>F</i><sub>C</sub> with the protractor.</li>
</ol>
<p>Measured on the photo: <i>F</i><sub>B</sub> ≈ 305 N, <i>F</i><sub>C</sub> ≈ 350 N, <i>F</i><sub>res,AB</sub> ≈ 525 N.</p>
<p><b>a</b> <i>F</i><sub>res,ABC</sub> ≈ <b>5.5·10<sup>2</sup> N</b> (pointing down to the right).</p>
<p><b>b</b> The angle between <i>F</i><sub>res,ABC</sub> and <i>F</i><sub>C</sub> ≈ <b>67°</b>.</p>
<p><em>(The photo is taken at a slight angle, so her values from the real page may differ a little, e.g. 530–570 N and 63–71°.)</em></p>
</div></details></div>
`
});

window.PAGES.push({
  id: "p137", order: 137, book: 137, group: "3.2 Combining forces",
  title: "3.2 Exercises 14–16",
  img: "images/p137.jpg",
  html: `
<div class="exercise"><div class="qhead">14</div>
<p>A lamp hangs from a ceiling on two wires. See figure 28. The tension force <span class="nl">spankracht</span> in wire LB is 25 N. The tension force <i>F</i><sub>span,B</sub> has already been drawn. The figure is to scale. The resultant force of the tension forces in wire LA and wire LB lies on the line of action of the gravitational force on the lamp.</p>
<p class="fig">Figure 28 – A ceiling line runs from A (left) to B (right). Two wires go from the ceiling down to point L: a short, steep wire from A and a long, shallow wire from B. From L a vertical cord holds the lamp (a yellow half-sphere). The arrow <i>F</i><sub>span,B</sub> starts at L and points along wire LB towards B.</p>
<p>Determine the resultant force of the two tension forces.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Here she knows only one force and the <em>direction</em> of the resultant, so she works the parallelogram "backwards":</p>
<ol>
<li>Measure the arrow <i>F</i><sub>span,B</sub>: that length ≙ 25 N (the force scale).</li>
<li>The resultant lies on the line of action of gravity: draw a line straight up from L (the extension of the vertical lamp cord).</li>
<li>Through the tip of <i>F</i><sub>span,B</sub>, draw a dashed line parallel to wire LA, until it crosses the vertical line. That crossing point is the tip of <i>F</i><sub>res</sub>.</li>
<li>(Through that point a line parallel to LB, back to wire LA, gives the tip of <i>F</i><sub>span,A</sub>, which completes the parallelogram.)</li>
<li>Measure the length of <i>F</i><sub>res</sub> and convert with the scale.</li>
</ol>
<p>Result: <i>F</i><sub>res</sub> ≈ <b>30 N, vertically upwards</b> (measured from the photo; 28–32 N is fine). This is also the weight of the lamp, because the wires hold the lamp still.</p>
</div></details></div>

<div class="exercise"><div class="qhead">15</div>
<p>In figure 29 a sign hangs from two ropes. The tension force in each rope is 1.6 N.</p>
<p class="fig">Figure 29 – A green rectangular sign reading "Systematische Natuurkunde – Voor een beter begrip" (the name of the book series, "for a better understanding") hangs from two ropes, one at each top corner. The ropes go up and outwards, each at roughly 40° to the top edge of the sign.</p>
<p>Determine the resultant force of the two tension forces.</p>
<details class="answer"><summary>Show answer</summary><div>
<ol>
<li>Choose a force scale, e.g. 1.0 cm ≙ 0.40 N, so each tension force is a 4.0 cm arrow.</li>
<li>The two forces have different points of application (the two corners). Extend both ropes' lines of action upwards until they cross (above the middle of the sign). Move both forces along their lines of action to that crossing point.</li>
<li>Draw each force there as a 4.0 cm arrow along its rope, complete the parallelogram and draw the diagonal.</li>
<li>Measure the diagonal and convert with the scale.</li>
</ol>
<p>Result: the resultant points <b>vertically upwards</b> and is about <b>2.1 N</b> (each rope is about 40° from the horizontal: 2 × 1.6 × sin 40° ≈ 2.1 N; 2.0–2.1 N from her drawing is fine). The horizontal pulls of the two ropes cancel each other out. Note that 2.1 N is <em>less</em> than 1.6 + 1.6 = 3.2 N because the ropes are at an angle.</p>
</div></details></div>

<div class="exercise"><div class="qhead">16</div>
<p>In figure 30 you see two situations with the forces <i>F</i><sub>1</sub> = 30 N and <i>F</i><sub>2</sub> = 40 N. Figure 30 is not to scale. In figure 30a the angle between <i>F</i><sub>1</sub> and <i>F</i><sub>2</sub> is 90°.</p>
<p><b>a</b> Calculate the resultant force in the situation of figure 30a. First sketch the resultant force in figure 30a.</p>
<p>In figure 30b the angle between the resultant force and <i>F</i><sub>1</sub> is 90°.</p>
<p><b>b</b> Calculate the resultant force in the situation of figure 30b. First sketch the resultant force in figure 30b.</p>
<p><em>(Figure 30 and parts c and d are on the next page.)</em></p>
</div>

<div class="note"><div class="box-title">Translator's note</div>
<p>Faint mirrored text visible on this photo is the next page (the checklist) showing through the paper. It is translated on page 138.</p></div>
`
});

window.PAGES.push({
  id: "p138", order: 138, book: 138, group: "3.2 Combining forces",
  title: "3.2 Exercise 16 (continued); checklist",
  img: "images/p138.jpg",
  html: `
<p class="fig">Figure 30 – (a) <i>F</i><sub>2</sub> points straight up and <i>F</i><sub>1</sub> points to the right, from the same point (a right angle). (b) <i>F</i><sub>1</sub> points to the right and <i>F</i><sub>2</sub> points up to the left, at an obtuse angle with <i>F</i><sub>1</sub>.</p>
<p class="fig">Figure 31 – <i>F</i><sub>1</sub> points to the right, <i>F</i><sub>2</sub> points up to the right (steeply). A dashed vertical line joins the tips of <i>F</i><sub>1</sub> and <i>F</i><sub>2</sub>. Dashed lines complete the parallelogram, and the red arrow (the resultant) runs from the starting point to the far corner.</p>

<div class="exercise"><div class="qhead">16 (continued)</div>
<p>In figure 31 a third situation of the two forces <i>F</i><sub>1</sub> and <i>F</i><sub>2</sub> is drawn. With the parallelogram method the resultant force (red arrow) has been drawn. The line joining the arrowheads of <i>F</i><sub>1</sub> and <i>F</i><sub>2</sub> is also a diagonal of the parallelogram. This line makes an angle of 90° with the line of action of <i>F</i><sub>1</sub>.</p>
<p><b>c</b> Calculate the resultant force in the situation of figure 31. Hint: in a parallelogram the diagonals cut each other in half.</p>
<p>In the situation of figure 31 you can calculate the direction of the resultant force with a trigonometric ratio.</p>
<p><b>d</b> In the situation of figure 31, calculate the angle between the resultant force and <i>F</i><sub>1</sub>.</p>
<details class="answer"><summary>Show answer (parts a–d)</summary><div>
<p><b>a</b> Sketch: complete the rectangle; the diagonal is <i>F</i><sub>res</sub>. Pythagoras:<br>
<span class="calc"><i>F</i><sub>res</sub><sup>2</sup> = 30<sup>2</sup> + 40<sup>2</sup> = 900 + 1600 = 2500</span><br>
<span class="calc"><i>F</i><sub>res</sub> = √2500 = 50 N</span></p>
<p><b>b</b> Sketch: <i>F</i><sub>res</sub> points straight up from the starting point (90° to <i>F</i><sub>1</sub>). In the parallelogram, the triangle with sides <i>F</i><sub>1</sub>, <i>F</i><sub>res</sub> and (a copy of) <i>F</i><sub>2</sub> has its right angle between <i>F</i><sub>1</sub> and <i>F</i><sub>res</sub>, so <i>F</i><sub>2</sub> is now the hypotenuse (longest side):<br>
<span class="calc"><i>F</i><sub>2</sub><sup>2</sup> = <i>F</i><sub>1</sub><sup>2</sup> + <i>F</i><sub>res</sub><sup>2</sup></span><br>
<span class="calc"><i>F</i><sub>res</sub><sup>2</sup> = 40<sup>2</sup> − 30<sup>2</sup> = 1600 − 900 = 700</span><br>
<span class="calc"><i>F</i><sub>res</sub> = √700 = 26.5 N</span>, rounded <b>26 N</b>.</p>
<p><b>c</b> The dashed line between the tips is perpendicular to <i>F</i><sub>1</sub>. In the right-angled triangle (starting point, tip of <i>F</i><sub>1</sub>, tip of <i>F</i><sub>2</sub>), <i>F</i><sub>2</sub> is the hypotenuse, so the dashed line has length<br>
<span class="calc">√(40<sup>2</sup> − 30<sup>2</sup>) = √700 = 26.46 N</span> (in force units).<br>
The diagonals cut each other in half, so the middle of the dashed line (13.23 N above the tip of <i>F</i><sub>1</sub>) is also the middle of <i>F</i><sub>res</sub>. Half of <i>F</i><sub>res</sub> is the hypotenuse of a right-angled triangle with sides 30 N and 13.23 N:<br>
<span class="calc">(½<i>F</i><sub>res</sub>)<sup>2</sup> = 30<sup>2</sup> + 13.23<sup>2</sup> = 900 + 175 = 1075</span><br>
<span class="calc">½<i>F</i><sub>res</sub> = 32.8 N</span>, so <span class="calc"><i>F</i><sub>res</sub> = 65.6 N</span>, rounded <b>66 N</b>.</p>
<p><b>d</b> In that same triangle:<br>
<span class="calc">tan(α) = <span class="frac"><span>13.23</span><span>30</span></span> = 0.441</span><br>
<span class="calc">α = 23.8°</span>, rounded <b>24°</b>.</p>
</div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea of the exercises:</b> two toolkits. (1) <b>Construction</b> (11–15): scale drawing, parallelogram, measure with ruler and protractor ("bepaal" = determine, usually by measuring). (2) <b>Calculation</b> (10cd, 16): only when there is a right angle, using Pythagoras and tan/sin/cos ("bereken" = calculate).</p>
<p><b>Watch out for:</b> in 16b and 16c the right angle is not between the two forces, so the hypotenuse is <i>F</i><sub>2</sub>, not <i>F</i><sub>res</sub>. A sketch first prevents this. In 14 and 15 she must "move" forces along their lines of action, or reason backwards from the known direction of the resultant.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"What's the difference between 'bepaal' and 'bereken'?" ('Bepaal' allows measuring in a drawing; 'bereken' means a calculation.)</li>
<li>"Why is the resultant in exercise 15 less than 3.2 N?" (The ropes pull partly sideways; those sideways parts cancel.)</li>
<li>"When can you use Pythagoras for forces?" (Only when there is a right angle in the triangle of the parallelogram.)</li>
</ul></div>

<h2>Checklist: concepts and learning goals <span class="nl">checklist begrippen en leerdoelen</span></h2>
<p>Check whether you can explain the concepts and learning goals, and whether you can do questions about them at the three different levels. Haven't mastered a learning goal yet? Then study the exercises linked to it once more.</p>
<table><tr><th>Concepts <span class="nl">begrippen</span></th></tr>
<tr><td>○ resultant force <span class="nl">resulterende kracht</span></td></tr>
<tr><td>○ combining forces <span class="nl">samenstellen van krachten</span></td></tr>
<tr><td>○ parallelogram method <span class="nl">parallellogrammethode</span></td></tr></table>
<table><tr><th>Learning goals <span class="nl">leerdoelen</span></th><th>Knowing <span class="nl">weten</span></th><th>Applying <span class="nl">toepassen</span></th><th>Reasoning <span class="nl">redeneren</span></th></tr>
<tr><td>I can determine the size and direction of the resultant force.</td><td>10ab, 11b, 13b</td><td>11a, 12a, 13a, 15</td><td>12b, 14</td></tr>
<tr><td>I can calculate the size and direction of the resultant force for two forces that are perpendicular to each other.</td><td>–</td><td>10cd, 16ab</td><td>16cd</td></tr></table>
`
});
