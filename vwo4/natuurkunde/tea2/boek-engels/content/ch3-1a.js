// Chapter 3 opener and section 3.1 Forces (theory part 1) – textbook pages 115–122
window.PAGES.push({
  id: "p115", order: 115, book: 115, group: "Chapter 3 – Forces and motion",
  title: "Chapter 3 Forces and motion",
  img: "images/p115.jpg",
  html: `
<h2>3 Forces and motion <span class="nl">Kracht en beweging</span></h2>
<p class="fig">Photo – A young woman climbing a steep rock face. She hangs from a rope and harness and holds on with her fingertips; one foot rests on a tiny ledge.</p>
<p>This climber is conquering a rock. Sometimes her whole weight hangs from her fingertips. The large forces demand everything from the climber and her muscle strength.</p>
<p>In this chapter you read about forces and their effects. It also becomes clear what the result is of a combination of forces. You learn what it means for the forces when an object is at rest or is moving.</p>

<h3>Contents of the chapter</h3>
<table><tr><th>Section</th><th>Dutch title</th><th>English</th><th>Page</th></tr>
<tr><td>3.1</td><td>Krachten</td><td>Forces</td><td>116</td></tr>
<tr><td>3.2</td><td>Krachten samenstellen</td><td>Combining forces</td><td>130</td></tr>
<tr><td>3.3</td><td>Krachten ontbinden</td><td>Resolving forces (splitting a force into components)</td><td>139</td></tr>
<tr><td>3.4</td><td>De eerste wet van Newton</td><td>Newton's first law</td><td>149</td></tr>
<tr><td>3.5</td><td>De tweede wet van Newton</td><td>Newton's second law</td><td>165</td></tr>
<tr><td>3.6</td><td>De derde wet van Newton</td><td>Newton's third law</td><td>180</td></tr>
<tr><td>3.7</td><td>Afsluiting</td><td>Wrap-up (end of chapter)</td><td>190</td></tr></table>

<div class="text-box"><div class="box-title">Starter questions <span class="nl">Startvragen</span></div>
<p>What do you already know about force and motion? The starter questions introduce you to this topic and let you see what you already know.</p></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The starter questions themselves are not printed in the book. The icon means they are online (in the digital learning environment that goes with the book).</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>What this chapter is about:</b> forces (pushes and pulls, measured in newtons, N) and how they change motion. It builds up to Newton's three laws, which are the core of mechanics in VWO physics. Section 3.1 introduces the different kinds of force one by one: gravity, the normal force, tension, spring force, friction and air resistance.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Which forces act on the climber in the photo?" (Gravity pulling her down; the rope pulling up on her harness (tension); the rock pushing on her fingers and foot (normal force and friction).)</li>
<li>"What is the unit of force?" (The newton, N.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p116", order: 116, book: 116, group: "3.1 Forces",
  title: "3.1 Forces – effects of forces",
  img: "images/p116.jpg",
  html: `
<h2>3.1 Forces <span class="nl">Krachten</span></h2>
<div class="text-box"><div class="box-title">Opening question</div>
<p>The girl is standing on a plank above a ditch. Thanks to the plank, she doesn't fall in. Several forces act on the girl. Which forces are they?</p></div>
<p class="fig">Photo – A girl standing on a narrow white plank laid across a ditch with green, weedy water; grassy banks and a footbridge in the background.</p>

<div class="learn"><div class="box-title">Learning goals <span class="nl">Leerdoelen</span></div><ul>
<li>I can name a force and state the possible effects of the force.</li>
<li>I can state the direction, the point of application and the line of action of a force.</li>
<li>I can do calculations with the force scale.</li>
<li>I can do calculations and reason with the formulas for gravity (the force of gravity) and the spring force.</li>
<li>I can describe resistance forces, and do calculations and reason with the formulas for sliding friction and air resistance.</li>
</ul></div>

<h2>Effect of forces <span class="nl">Gevolg van krachten</span></h2>
<p>When the girl steps onto the plank, the plank bends. The plank is bent because the girl exerts a <b class="term">force</b> <span class="nl">kracht</span> on the plank. This happens because she is pulled downwards by the attraction (pull) of the Earth. Still, she doesn't fall into the water, because the plank also exerts a force on her.</p>
<p>You can't see forces. But the effect of a force is often visible, for example the bending of the plank.</p>
<p>An object on which one or more forces act can:</p>
<ul>
<li><b>stay where it is</b> <span class="nl">op zijn plaats blijven</span> – Two forces act on the girl: the pull of the Earth downwards and the force of the plank upwards. The effect is that the girl stays where she is.</li>
<li><b>change shape (deform)</b> <span class="nl">vervormen</span> – If you press on a soft, pumped-up bicycle tyre, the tyre changes shape.</li>
<li><b>move at a constant speed, or change speed</b> <span class="nl">met constante snelheid voortbewegen of van snelheid veranderen</span> – If you ride a bike, you provide a forward force. At the same time, resistance forces act on you and the bike. The effect is that the speed increases, decreases or stays the same.</li>
<li><b>change direction</b> <span class="nl">van richting veranderen</span> – If a sudden gust of wind comes, the direction in which you're cycling can change, while you keep cycling at the same speed.</li>
</ul>

<div class="note"><div class="box-title">Translator's note</div>
<p>A hand is holding the page open on the right, but it only covers the blank margin. All the text on this page is readable.</p></div>
`
});

window.PAGES.push({
  id: "p117", order: 117, book: 117, group: "3.1 Forces",
  title: "3.1 Size, direction, point of application and line of action",
  img: "images/p117.jpg",
  html: `
<h2>Size, direction, point of application and line of action <span class="nl">Grootte, richting, aangrijpingspunt en werklijn</span></h2>
<p>So two forces act on the girl on the plank:</p>
<ol>
<li>The attraction (pull) of the Earth pulls her down.</li>
<li>The force of the plank pushes her up.</li>
</ol>
<p>A force is exerted by one object on another object. For a force to act, the objects don't need to be touching. With the pull of the Earth, the objects are the Earth and the girl; there is no contact between them. With the force of the plank, the objects are the plank and the girl, and there <em>is</em> contact.</p>
<p>Force is a quantity <span class="nl">grootheid</span>. That means you can measure the size of a force. At school you often use a <b class="term">spring balance</b> <span class="nl">veerunster</span> for this: a force meter with a spring in it. See figure 1. The symbol for force is the letter <i>F</i>. The unit of force is the newton, with symbol N.</p>
<p class="fig">Figure 1 – A spring balance: a tube with a scale in newtons, a ring at the top end and a hook at the bottom end.</p>
<p>You draw a force as an arrow, like the force that the plank exerts on the girl in figure 2. You can see three features in that arrow: its length, its direction, and the place where the arrow starts.</p>
<p class="fig">Figure 2 – Close-up of the girl's legs on the plank. A red arrow labelled <i>F</i> starts with a thick dot on the plank under her feet and points straight up. A dashed vertical line runs through the arrow.</p>
<p>The length of the arrow shows the size of the force. The length is the distance from the middle of the thick dot to the very tip of the arrow. The longer the arrow, the bigger the force. When drawing, you use a <b class="term">force scale</b> <span class="nl">krachtenschaal</span> that gives the relation between the length of an arrow and the size of the force. Using that force scale and the length of the arrow, you work out the size of the force.</p>
<p>In some exercises the force scale is given, or you can work it out from the length of the arrow and the size of the force. In other exercises you may choose the force scale yourself. Choose a scale with easy numbers. Make sure that the drawn force is at least 3 cm long. The longer an arrow, the more accurate your drawing and measurements are. The effect of measurement uncertainty is smaller if you use a longer arrow.</p>

<div class="example"><div class="box-title">Example 1 – Calculating with the force scale</div>
<p>In figure 2 the force scale is 1.0 cm ≙ 1.5·10<sup>2</sup> N.<br>Determine the size of the force that the plank exerts on the girl.</p>
<p><b>Worked solution</b> <span class="nl">Uitwerking</span></p>
<p>You determine the size of the force <i>F</i> that the plank exerts on the girl from the length of the arrow and the force scale.<br>
In figure 2 you measure that the length of the arrow of <i>F</i> is 3.2 cm.<br>
1.0 cm ≙ 1.5·10<sup>2</sup> N<br>
So the force that the plank exerts on the girl is:<br>
<span class="calc"><i>F</i> = 3.2 × 1.5·10<sup>2</sup> = 480 N</span>
Rounded: <i>F</i> = 4.8·10<sup>2</sup> N.</p></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The symbol ≙ means "corresponds to". "1.0 cm ≙ 1.5·10<sup>2</sup> N" means: every centimetre of arrow stands for 150 N. The answer is rounded to 2 significant figures, because 3.2 cm and 1.5·10<sup>2</sup> N both have 2.</p></div>
`
});

window.PAGES.push({
  id: "p118", order: 118, book: 118, group: "3.1 Forces",
  title: "3.1 Vectors, line of action, muscle force, gravity",
  img: "images/p118.jpg",
  html: `
<p>The arrow in figure 2 also shows in which direction the force acts. Pushing against a door has a different effect from pulling on a door. So the direction of the force affects its effect. A quantity that has a direction as well as a size is called a <b class="term">vector</b> <span class="nl">vector</span>. You show that force is a vector with a little arrow above the letter <i>F</i>: <i>F</i>⃗. In practice the little arrow above the <i>F</i> is usually left out. If an exercise says you have to calculate a force, it means the size of the force. If you also have to say something about the direction, the question says so explicitly.</p>
<p>The place where the arrow starts is the <b class="term">point of application</b> <span class="nl">aangrijpingspunt</span>. This is the place where the force acts on the object.</p>
<p>In figure 2 a dashed line is drawn through the arrow. This is the <b class="term">line of action</b> <span class="nl">werklijn</span> of the force: the imaginary line along which a force acts.</p>
<p>To reason about the effect of a force, you may move the point of application of a force in a drawing to another point on the line of action. You must keep the length of the arrow and the direction of the force the same. So the effect of a force stays the same if you move the force along its line of action.</p>
<p>In figure 3 you exert a force on a block. Because of this, the block can slide or fall over. If in figure 3a the block slides across the floor because of force <i>F</i><sub>A</sub>, the same happens because of force <i>F</i><sub>B</sub> in figure 3b.</p>
<p>If you move a force <em>not</em> along its line of action, the effect can change. If you exert a force at the top of the block, the block may fall over instead of sliding. See figure 3c. In a drawing you may only move a force if the effect of that force stays the same.</p>
<p class="fig">Figure 3 – Three tall blocks standing on the floor, each with a red horizontal force arrow pointing to the left. (a) <i>F</i><sub>A</sub> starts at the left side of the block at the bottom and pulls to the left. (b) <i>F</i><sub>B</sub> starts at the right side of the block at the bottom and pushes to the left. In a and b the arrows lie on the same dashed horizontal line near the floor, labelled "line of action" <span class="nl">werklijn</span>. (c) <i>F</i><sub>C</sub> acts at the top of the block, well above that line.</p>

<h2>Muscle force <span class="nl">Spierkracht</span></h2>
<p>In figure 3 you can call force <i>F</i><sub>A</sub> a pulling force <span class="nl">trekkracht</span> and force <i>F</i><sub>B</sub> a pushing force <span class="nl">duwkracht</span>. You exert these forces with your muscles. A force that you exert with your muscles is called <b class="term">muscle force</b> <span class="nl">spierkracht</span>, <i>F</i><sub>spier</sub>. You use muscle force to set the block moving, but also when you move yourself.</p>

<h2>Gravity <span class="nl">Zwaartekracht</span></h2>
<p>The Earth exerts a force on every object that is on the Earth or near the Earth. This force is called the <b class="term">force of gravity</b> <span class="nl">zwaartekracht</span>. The force of gravity on an object is directly proportional to the mass of that object. The constant is the acceleration due to gravity <span class="nl">valversnelling</span>, also called the gravitational acceleration <span class="nl">gravitatieversnelling</span>, <i>g</i>. You calculate the size of the force of gravity with:</p>
<p class="calc"><i>F</i><sub>z</sub> = <i>m</i> · <i>g</i></p>
<table><tr><th>symbol</th><th>meaning</th><th>unit</th></tr>
<tr><td><i>F</i><sub>z</sub></td><td>force of gravity</td><td>N</td></tr>
<tr><td><i>m</i></td><td>mass of the object</td><td>kg</td></tr>
<tr><td><i>g</i></td><td>acceleration due to gravity</td><td>m s<sup>−2</sup> (= m/s²)</td></tr></table>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> a force is a <b>vector</b>: it has a size (in N) <em>and</em> a direction. On paper it is an arrow with three things that matter: the length (size, via the force scale), the direction, and the starting point (point of application). The line of action is the imaginary line the arrow lies on; you may slide an arrow along that line without changing its effect, but not sideways.</p>
<p><b>Common mistakes:</b> measuring the arrow from the wrong place (it's from the middle of the dot to the tip); drawing arrows shorter than 3 cm; forgetting to convert grams to kg in <i>F</i><sub>z</sub> = <i>m</i>·<i>g</i>.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"With scale 1.0 cm ≙ 200 N, how long is the arrow for 700 N?" (3.5 cm.)</li>
<li>"Why does pushing at the top of a block make it fall over, but pushing at the bottom makes it slide?" (The force is on a different line of action, so the effect is different.)</li>
<li>"What is the force of gravity on a 2.0 kg bag?" (2.0 × 9.81 = 19.6 N ≈ 20 N.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p119", order: 119, book: 119, group: "3.1 Forces",
  title: "3.1 Gravity (continued), centre of gravity, normal force",
  img: "images/p119.jpg",
  html: `
<p>In Binas table 35A3 the formula for the force of gravity is given as <i>F</i>⃗<sub>z</sub> = <i>m</i> · <i>g</i>⃗, in which <i>F</i>⃗<sub>z</sub> and <i>g</i>⃗ are vector quantities. For calculating the size of the force of gravity, the arrows above the vector quantities in the formula don't matter.</p>
<p>At the Earth's surface the acceleration due to gravity is about 9.8 m s<sup>−2</sup>. You can find a more precise value in Binas table 30B. In the Netherlands the average value is 9.81 m s<sup>−2</sup>, as you can also see in Binas table 7A. Far away from the Earth the formula <i>F</i><sub>z</sub> = <i>m</i> · <i>g</i> still applies, but the value of <i>g</i> is then smaller than 9.8 m s<sup>−2</sup>. The value of <i>g</i> depends on the distance between an object and the Earth.</p>
<p>If you have to calculate the force of gravity on an object and no extra data are given, use the average value in the Netherlands for the acceleration due to gravity. You can find the acceleration due to gravity (gravitational acceleration) on other celestial bodies in Binas table 31.</p>
<p>The force of gravity acts on every particle of an object. The force of gravity on the whole object is the sum of all those forces. The point of application of the force of gravity is the <b class="term">centre of gravity</b> <span class="nl">zwaartepunt</span> Z of the object. Where the centre of gravity is depends on how the mass is distributed in the object. The force of gravity is directed towards the centre of gravity of the Earth. That is the centre of the Earth.</p>
<p>In figure 4a a boy stands on a horizontal surface, and in figure 4b he lies on a hill. Point Z is his centre of gravity. The arrow shows the force of gravity acting on the boy. The arrows for the force of gravity in figures 4a and 4b are the same length, because the boy's mass is the same. The direction of the force of gravity does not depend on the position of the object and is always vertically downwards, towards the centre of the Earth.</p>
<p class="fig">Figure 4 – (a) A boy standing upright on flat ground. A dot Z at about hip height; a red arrow <i>F</i><sub>z</sub> starts at Z and points straight down, past his feet. (b) The same boy lying on his back on a grassy slope. From Z (at his middle) a red arrow <i>F</i><sub>z</sub> of the same length points straight down (vertically, not at right angles to the slope).</p>

<h2>Normal force <span class="nl">Normaalkracht</span></h2>
<p>If a girl stands on a plank, the plank supports the girl. The force that a supporting surface exerts on an object is called the <b class="term">normal force</b> <span class="nl">normaalkracht</span> <i>F</i><sub>n</sub>. In figure 5, the normal force on the boy is drawn as well as the force of gravity.</p>
<p>(Continues on the next page.)</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>"Z" comes from <i>zwaartepunt</i> (centre of gravity) and the subscript z in <i>F</i><sub>z</sub> from <i>zwaartekracht</i> (gravity). Dutch physics uses these letters, not the English "W" for weight. The bottom of the photo is a bit dark, but nothing is missing.</p></div>
`
});

window.PAGES.push({
  id: "p120", order: 120, book: 120, group: "3.1 Forces",
  title: "3.1 Normal force (continued), tension",
  img: "images/p120.jpg",
  html: `
<p class="fig">Figure 5 – The same two situations as figure 4, now with two forces. (a) Boy standing on flat ground: <i>F</i><sub>z</sub> points down from Z, and <i>F</i><sub>n</sub> points straight up, drawn just next to the gravity arrow (starting at his feet) so the arrows don't overlap. Both arrows are the same length. (b) Boy lying on the slope: <i>F</i><sub>z</sub> points vertically down; <i>F</i><sub>n</sub> starts where his body touches the slope and points away from the slope, at right angles to it (up and to the left). <i>F</i><sub>n</sub> is shorter than <i>F</i><sub>z</sub>.</p>
<p>The direction of the normal force is always perpendicular (at right angles) to the supporting surface. The point of application is the place where the supporting surface touches the object. If that place is not a point but a surface, you draw the point of application of the normal force in the middle of the contact area. If the arrows threaten to fall on top of each other, you draw them slightly next to each other, as in figure 5a. In doing so, you assume that the effect of the force stays the same.</p>
<p>The size of the normal force depends on the situation. If an object is on a horizontal surface, the normal force is equal to the force of gravity, as in figure 5a. In figure 5b the boy is lying on a slope. Because of this, the normal force in this situation is smaller than the force of gravity. The size of the normal force depends on the angle of the slope. The greater the angle, the smaller the normal force.</p>

<h2>Tension <span class="nl">Spankracht</span></h2>
<p>Ships are tied to the quay with thick ropes. See figure 6. The ropes keep the ship in place. But that only happens if the ropes are taut. A taut rope exerts a <b class="term">tension force</b> <span class="nl">spankracht</span> <i>F</i><sub>span</sub> on the object it is attached to.</p>
<p>The place where the rope is attached to the object is the point of application of the tension force. The direction of the rope gives the line of action of the tension force. In figure 7 two tension forces are drawn, because the rope exerts a force on the ship <em>and</em> on the quay. You can see that the tension force is directed from one point of application towards the other point of application.</p>
<p>The size of the tension force depends on how hard the rope is pulled. If you pull harder, the rope is stretched tighter and the tension in the rope is bigger. The length of the rope has no effect on the tension in the rope.</p>
<p class="fig">Figure 6 – Photo of the bow of a large ship moored at a quay; a thick mooring rope runs from the ship down to a yellow bollard on the quay.</p>
<p class="fig">Figure 7 – Drawing of the ship's bow and a bollard on the quay, joined by a straight rope. Two red arrows lie along the rope: one <i>F</i><sub>span</sub> starts at the ship's attachment point and points along the rope towards the bollard; the other <i>F</i><sub>span</sub> starts at the bollard and points along the rope towards the ship.</p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> three forces so far, each with its own drawing rule. <b>Gravity</b> <i>F</i><sub>z</sub>: starts at the centre of gravity Z, always straight down (even on a slope). <b>Normal force</b> <i>F</i><sub>n</sub>: starts at the contact surface, always at right angles to the surface; on flat ground it equals gravity, on a slope it is smaller. <b>Tension</b> <i>F</i><sub>span</sub>: starts where the rope is attached and points along the rope, towards the other end (a rope can only pull, never push).</p>
<p><b>Common mistakes:</b> drawing gravity at right angles to a slope (wrong: always vertical); drawing the normal force vertically on a slope (wrong: perpendicular to the slope); thinking a longer rope means more tension.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"A book lies on a table. Which two forces act on it, and how do they compare?" (Gravity down and normal force up, equal in size.)</li>
<li>"If the slope gets steeper, what happens to the normal force?" (It gets smaller.)</li>
<li>"Which value of <i>g</i> do you use if nothing is given?" (9.81 m/s², Binas table 7A.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p121", order: 121, book: 121, group: "3.1 Forces",
  title: "3.1 Spring force",
  img: "images/p121.jpg",
  html: `
<h2>Spring force <span class="nl">Veerkracht</span></h2>
<p>A ballpoint pen contains a spring that lets you move the refill in and out. With a compressed spring you can shoot the refill away. The further you compress the spring, the bigger the spring force becomes, so the further the refill shoots away.</p>
<p>A spring exerts a force when it is deformed. The <b class="term">spring force</b> <span class="nl">veerkracht</span> is directly proportional to the <b class="term">extension</b> <span class="nl">uitrekking</span>: the distance over which the spring is deformed. That applies both to compressing and to stretching a spring. The <b class="term">spring constant</b> <span class="nl">veerconstante</span> of the spring tells you how big the force is that is needed to deform the spring by one metre.</p>
<p>You calculate the size of the spring force with:</p>
<p class="calc"><i>F</i><sub>v</sub> = <i>C</i> · <i>u</i></p>
<table><tr><th>symbol</th><th>meaning</th><th>unit</th></tr>
<tr><td><i>F</i><sub>v</sub></td><td>spring force</td><td>N</td></tr>
<tr><td><i>C</i></td><td>spring constant</td><td>N m<sup>−1</sup> (= N/m)</td></tr>
<tr><td><i>u</i></td><td>extension (how far the spring is stretched or compressed)</td><td>m</td></tr></table>
<p>The spring constant depends on the type of spring. With a <b class="term">stiff spring</b> <span class="nl">stugge veer</span> you have to exert a large force to push the spring in or stretch it a little. Such a spring has a large spring constant. A <b class="term">weak (soft) spring</b> <span class="nl">slappe veer</span> has a small spring constant.</p>

<div class="example"><div class="box-title">Example 2 – Calculating and reasoning with spring force</div>
<p>Arjan hangs a small block with a mass of 194 grams from spring balance A. When the block hangs still, the spring is stretched by 6.5 cm. The size of the spring force is then equal to the size of the force of gravity.</p>
<p>a Carry out the following tasks:<br>
– Calculate the force of gravity on the block.<br>
– Calculate the spring constant of the spring.</p>
<p>Then Arjan hangs the block from spring balance B, which contains a weaker spring. The springs in the two spring balances are the same length.</p>
<p>b Reason whether the extension of the spring in spring balance B is bigger or smaller than that in spring balance A.</p>
<p><b>Worked solution</b> <span class="nl">Uitwerking</span></p>
<p>a You calculate the force of gravity <i>F</i><sub>z</sub> with the formula for gravity.<br>
<i>F</i><sub>z</sub> = <i>m</i> · <i>g</i><br>
<i>m</i> = 194 g = 0.194 kg<br>
<i>g</i> = 9.81 m s<sup>−2</sup> (see Binas table 7A)<br>
Filling in gives: <span class="calc"><i>F</i><sub>z</sub> = 0.194 × 9.81 = 1.903 N</span></p>
<p>You calculate the spring constant <i>C</i> with the formula for spring force.<br>
<i>F</i><sub>v</sub> = <i>C</i> · <i>u</i><br>
<i>F</i><sub>v</sub> = <i>F</i><sub>z</sub> = 1.903 N<br>
<i>u</i> = 6.5 cm = 0.065 m<br>
Filling in gives: 1.903 = <i>C</i> · 0.065<br>
<span class="calc"><i>C</i> = <span class="frac"><span>1.903</span><span>0.065</span></span> = 29.28 N m<sup>−1</sup></span>
Rounded: <i>C</i> = 29 N m<sup>−1</sup>.</p>
<p>(Part b of the worked solution continues on the next page.)</p></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The book keeps 1.903 N (an unrounded in-between value) and only rounds the final answer: 29 N m<sup>−1</sup>, 2 significant figures because 6.5 cm has 2. That is how her teacher wants it too: don't round in-between steps.</p></div>
`
});

window.PAGES.push({
  id: "p122", order: 122, book: 122, group: "3.1 Forces",
  title: "3.1 Spring force (continued), sliding friction",
  img: "images/p122.jpg",
  html: `
<div class="example"><div class="box-title">Example 2 (continued)</div>
<p>b You reason about the extension <i>u</i> with the formula for spring force.<br>
<i>F</i><sub>v</sub> = <i>C</i> · <i>u</i><br>
<i>F</i><sub>v</sub> stays the same.<br>
<i>C</i> gets smaller, because the spring is weaker.<br>
Filling in gives: (<i>F</i><sub>v</sub> stays the same) = (<i>C</i> gets smaller) · <i>u</i><br>
So the extension <i>u</i> is bigger.<br>
The extension of the spring in spring balance B is therefore bigger than that in spring balance A.</p></div>

<p>The direction of the spring force is opposite to the direction of the deformation. If you stretch a spring, a spring force acts on each end towards the middle of the spring. If the spring is compressed, the spring force points outwards. The point of application is the place where the spring and the object touch.</p>
<p>In figure 8a you see part of a pen with a spring and a refill in it. In figure 8b the spring is compressed. The spring now exerts two forces: an upward force on the refill and a downward force on the casing. The spring is compressed, so the spring forces point away from each other.</p>
<p class="fig">Figure 8 – Cut-away drawing of the tip of a ballpoint pen (blue casing) with a yellow spring around the refill. (a) Spring relaxed. (b) Spring compressed: one red arrow <i>F</i><sub>v</sub> points up (on the refill) and one red arrow <i>F</i><sub>v</sub> points down (on the casing), away from each other.</p>

<h2>Sliding friction <span class="nl">Schuifwrijvingskracht</span></h2>
<p>Objects that are moving, or that you exert a force on to set them moving, usually experience an opposing force. When objects move along each other with their contact surfaces, there is <b class="term">sliding friction</b> <span class="nl">schuifwrijvingskracht</span> <i>F</i><sub>w,s</sub>.</p>
<p>The direction of the sliding friction on an object is opposite to the possible direction of motion of the object. The point of application is the place where the two objects touch, or the middle of the contact area. See figure 9, with a man trying to slide a cupboard.</p>
<p class="fig">Figure 9 – Photo of a man leaning in and pushing a tall white cupboard to the left. Along the floor under the cupboard a black arrow <i>F</i><sub>w,s</sub> points to the right (towards the man). Below the photo an arrow pointing left is labelled "(possible) direction of motion" <span class="nl">(mogelijke) bewegingsrichting</span>.</p>
<p>In figure 9 the man's pushing force is not shown. If you want to slide a cupboard, you notice that you have to push with a certain force before the cupboard starts to move.</p>
<p>Figure 10 shows how the size of the sliding friction changes as the pushing force increases. With a small pushing force the cupboard doesn't move. The sliding friction is then exactly as big as the pushing force. Only from a certain value onwards is the pushing force bigger than the sliding friction, and the cupboard starts moving.</p>
<p>(Figure 10 and the rest of this topic are on the next page.)</p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea (spring force):</b> <i>F</i><sub>v</sub> = <i>C</i> · <i>u</i>. Twice the stretch gives twice the force. <i>C</i> says how stiff the spring is: big <i>C</i> = stiff, small <i>C</i> = weak. Example 2b shows a reasoning style teachers like: write the formula, say which quantity stays the same, which changes, and conclude.</p>
<p><b>Key idea (friction):</b> friction always works against the (possible) motion. While the cupboard stays put, friction exactly matches the push; only above a maximum value does the cupboard start to slide.</p>
<p><b>Common mistakes:</b> forgetting to convert cm to m (6.5 cm = 0.065 m) and g to kg; thinking friction is zero when nothing moves.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"A spring with <i>C</i> = 50 N/m is stretched 4.0 cm. What is the spring force?" (50 × 0.040 = 2.0 N.)</li>
<li>"You push a heavy box with 30 N and it doesn't move. How big is the friction?" (30 N, the same as the push, in the opposite direction.)</li>
<li>"Which way do the spring forces point when you squeeze a spring?" (Outwards, away from each other.)</li>
</ul></div>
`
});
