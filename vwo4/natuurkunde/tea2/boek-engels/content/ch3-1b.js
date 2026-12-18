// Chapter 3, section 3.1 Forces (part 2) – textbook pages 123–129
window.PAGES.push({
  id: "p123", order: 123, book: 123, group: "3.1 Forces",
  title: "3.1 Maximum friction force and rolling resistance",
  img: "images/p123.jpg",
  html: `
<p>(Continued from the previous page.) Once the cupboard is moving, the sliding friction force is constant and at its maximum. Figure 10 shows that the cupboard starts to move when the pushing force is larger than 800 N.</p>
<p class="fig">Figure 10 – Graph of the friction force F<sub>w,s</sub> (N, vertical axis, 0 to 1000) against the pushing force F<sub>duw</sub> (N, horizontal axis, 0 to 1400). The red line rises in a straight line from (0, 0) to (800, 800): as long as the cupboard stays still, the friction force is exactly as big as the push. From 800 N onwards the line is flat at F<sub>w,s,max</sub> (dashed line, about 800 N): pushing harder doesn't make the friction any bigger.</p>
<p>The maximum value of the sliding friction force F<sub>w,s,max</sub> depends on the roughness of the contact surfaces and on the force with which the object is pressed against the surface. A cupboard slides more easily over a smooth floor than over carpet. You can move a light cupboard more easily than a heavy one.</p>
<p>For the size of the maximum sliding friction force:</p>
<p class="calc"><b>F<sub>w,s,max</sub> = f · F<sub>n</sub></b></p>
<table><tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>F<sub>w,s,max</sub></td><td>maximum sliding friction force</td><td>N</td></tr>
<tr><td>f</td><td>coefficient of sliding friction</td><td>no unit</td></tr>
<tr><td>F<sub>n</sub></td><td>normal force</td><td>N</td></tr></table>
<p>As you can see, the <b class="term">coefficient of sliding friction</b> <span class="nl">schuifwrijvingscoëfficiënt</span> has no unit. The reason is that in the formula for F<sub>w,s,max</sub> the same quantity (a force, in N) appears on both sides of the = sign.</p>
<p>The coefficient of sliding friction is a quantity that tells you how easily two surfaces slide along each other. The smaller the coefficient of sliding friction, the more easily the two surfaces slide along each other.</p>
<p>Dancers often wear shoes with a leather sole. The coefficient of sliding friction between leather and wood is 0.35. This means that a shoe with a leather contact surface slides over wood when the horizontal force on that shoe is larger than 35% of the normal force. If the dancer wears shoes with rubber soles, they slide less easily. The coefficient of sliding friction between a rubber sole and wood is much larger than 0.35.</p>

<h2>Rolling resistance force <span class="nl">rolweerstandskracht</span></h2>
<p>An opposing force also acts on rolling objects: the <b class="term">rolling resistance force</b> <span class="nl">rolweerstandskracht</span> F<sub>w,rol</sub>. Figure 11 shows the rolling resistance force on the front wheel of a moving bicycle. The size of the rolling resistance force depends on the force with which the rolling object is pressed against the ground. Cycling without someone on the back is easier than with someone. The deformability of the contact surfaces also matters. (Continues on the next page.)</p>
`
});

window.PAGES.push({
  id: "p124", order: 124, book: 124, group: "3.1 Forces",
  title: "3.1 Air resistance",
  img: "images/p124.jpg",
  html: `
<p>Cycling is easier with hard (well-pumped) tyres than with soft ones. And you cycle more easily over hard asphalt than through loose sand.</p>
<p class="fig">Figure 11 – The rear part of a yellow bicycle wheel on the ground. A red arrow F<sub>w,rol</sub> at the point where the tyre touches the ground points backwards (to the left); a black arrow underneath shows the "bewegingsrichting" (direction of motion) to the right.</p>
<p class="fig">Figure 12 – Silhouettes, seen from the front, of three cyclists: one sitting upright on an ordinary bike, one bent forward on a racing bike, and one on a recumbent bike (ligfiets). The frontal area gets smaller from left to right.</p>

<h2>Air resistance force <span class="nl">luchtweerstandskracht</span></h2>
<p>An object that moves through the air experiences an opposing force: the <b class="term">air resistance force</b> <span class="nl">luchtweerstandskracht</span> F<sub>w,l</sub>.</p>
<p>When you cycle fast, you feel more headwind than when you cycle slowly. So the air resistance force depends on your speed. By bending forward you get a better <b class="term">streamline</b> <span class="nl">stroomlijn</span> and a smaller <b class="term">frontal area</b> <span class="nl">frontaal oppervlak</span>. This means you are less bothered by the headwind.</p>
<p>The frontal area is equal to the area you see when you look at an object from the front. On a recumbent bike your frontal area is about half as big as on an ordinary bike. See figure 12.</p>
<p>The air resistance force depends on your speed, in other words on the amount of air that hits you per unit of time. That amount of air in turn depends on the density of the air. When cyclists try to break the world hour record, they do it on a cycling track at high altitude, for example the one in Mexico City. There the density of the air is lower than at sea level.</p>
<p>For the size of the air resistance force:</p>
<p class="calc"><b>F<sub>w,l</sub> = <span class="frac"><span>1</span><span>2</span></span> ρ · C<sub>w</sub> · A · v<sup>2</sup></b></p>
<table><tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>F<sub>w,l</sub></td><td>air resistance force</td><td>N</td></tr>
<tr><td>ρ</td><td>density of the air</td><td>kg m<sup>−3</sup></td></tr>
<tr><td>C<sub>w</sub></td><td>drag coefficient (air resistance coefficient)</td><td>no unit</td></tr>
<tr><td>A</td><td>frontal area</td><td>m<sup>2</sup></td></tr>
<tr><td>v</td><td>speed</td><td>m s<sup>−1</sup></td></tr></table>
<p>The <b class="term">drag coefficient</b> <span class="nl">luchtweerstandscoëfficiënt</span> is a quantity that tells you how good the streamline of an object is. The smaller the drag coefficient, the better the streamline. See Binas table 28A. The better the streamline, the more easily the air flows past an object.</p>
<p>Just like the rolling resistance coefficient, the drag coefficient has no unit.</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>The last sentence literally says "Just like the <i>rolweerstandscoëfficiënt</i> (rolling resistance coefficient)…", although the book never introduces that coefficient on these pages. It probably means the coefficient of sliding friction from page 123, which also has no unit. Either way, the point is the same: C<sub>w</sub> has no unit.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> there are three "resistance forces" (weerstandskrachten) that always work <em>against</em> motion: sliding friction (F<sub>w,s</sub>), rolling resistance (F<sub>w,rol</sub>) and air resistance (F<sub>w,l</sub>). Two formulas matter: F<sub>w,s,max</sub> = f · F<sub>n</sub> and F<sub>w,l</sub> = ½ ρ C<sub>w</sub> A v<sup>2</sup>.</p>
<p><b>Watch out for:</b> (1) friction is <em>not</em> always f · F<sub>n</sub>. While an object is standing still, friction is only as big as the push (graph in figure 10); f · F<sub>n</sub> is the <em>maximum</em>. (2) In the air resistance formula the speed is squared: twice as fast means four times as much air resistance. (3) Speeds must be in m/s, not km/h.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"The cupboard in figure 10 needs 800 N to start moving. You push with 300 N and it stays put. How big is the friction?" (300 N, equal to the push.)</li>
<li>"Why does f have no unit?" (Both sides of F = f · F<sub>n</sub> are forces in N, so the units cancel.)</li>
<li>"Name three things that make air resistance smaller." (Lower speed, smaller frontal area, better streamline / lower C<sub>w</sub>, or thinner air.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p125", order: 125, book: 125, group: "3.1 Forces",
  title: "3.1 Exercises 1–2",
  img: "images/p125.jpg",
  html: `
<h2>Exercises <span class="nl">opgaven</span></h2>

<div class="exercise"><div class="qhead">1</div>
<p>The car in figure 13 is driving to the left. Several forces act on the car.</p>
<p class="fig">Figure 13 – A side view of an SUV on a road, front facing left. Marked points: A at the very front of the car, Z (with a small dot) in the middle of the car body, B at the bottom of each of the two wheels (where the tyres touch the road), and T at the back (right-hand end) of the car.</p>
<p>a For each force, state which object exerts the force and what effect the force has on the car.</p>
<table><tr><th>Force</th><th>Exerted by</th><th>Effect on the car</th></tr>
<tr><td>Engine force (motorkracht)</td><td>engine</td><td>propulsion</td></tr>
<tr><td>Gravity (zwaartekracht)</td><td></td><td></td></tr>
<tr><td>Normal force (normaalkracht)</td><td></td><td></td></tr>
<tr><td>Air resistance force (luchtweerstandskracht)</td><td></td><td></td></tr>
<tr><td>Rolling resistance force (rolweerstandskracht)</td><td></td><td></td></tr></table>
<p>One of the forces from the table acts on the car at point Z. Only one force acts at point A as well.</p>
<p>b Draw at point A and point Z the arrow for the force acting on the car. Only pay attention to the direction. Put the symbol of the force next to each arrow.</p>
<p>At each point B, two forces from the table act on the car.</p>
<p>c Draw at each point B the arrows for these two forces. Only pay attention to the direction. Put the symbol of the force next to each arrow.</p>
<p>The car tows a broken-down car. The tow cable is horizontal and exerts a force of 1.2 kN on the broken-down car. The force scale is 1.0 cm ≙ 500 N (≙ means "corresponds to": every 1.0 cm of arrow stands for 500 N).</p>
<p>d Draw at point T in figure 13 the force that the tow cable exerts on the car.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a</p>
<table><tr><th>Force</th><th>Exerted by</th><th>Effect on the car</th></tr>
<tr><td>Engine force</td><td>engine</td><td>propulsion (makes it go / speed up)</td></tr>
<tr><td>Gravity</td><td>the Earth</td><td>pulls the car down onto the road</td></tr>
<tr><td>Normal force</td><td>the road</td><td>holds the car up / stops it sinking into the road</td></tr>
<tr><td>Air resistance force</td><td>the air</td><td>slows the car down (works against the motion)</td></tr>
<tr><td>Rolling resistance force</td><td>the road (ground)</td><td>slows the car down (works against the motion)</td></tr></table>
<p>b At Z (centre of gravity): gravity F<sub>z</sub>, arrow straight down. At A (front of the car): air resistance F<sub>w,l</sub>, arrow horizontal to the <b>right</b> (opposite to the direction of motion, which is to the left).</p>
<p>c At each B: the normal force F<sub>n</sub>, arrow straight <b>up</b> (perpendicular to the road), and the rolling resistance force F<sub>w,rol</sub>, arrow horizontal to the <b>right</b> (against the motion), along the road.</p>
<p>d The cable pulls the towing car backwards (the broken car pulls back on it with the same 1.2 kN). Length: <span class="calc">1.2 kN = 1200 N → 1200 / 500 × 1.0 cm = 2.4 cm</span> So draw a horizontal arrow of 2.4 cm starting at T and pointing to the <b>right</b> (backwards), labelled F<sub>span</sub> (tension force).</p></div></details></div>

<div class="exercise"><div class="qhead">2</div>
<p>Figure 14 is a photo of a tennis ball at the moment it is hit.</p>
<p class="fig">Figure 14 – Close-up of a tennis ball pressing into the strings of a racket; the strings are clearly bent backwards.</p>
<p>a How can you see that the racket exerts a force on the ball?</p>
<p>The mass of a tennis ball is 58 g.</p>
<p>b Calculate the gravitational force that the Earth exerts on the tennis ball.</p>
<p>Suppose you hit the tennis ball horizontally with the same speed on the Moon.</p>
<p>c Use data in Binas to show that the gravitational force on the ball on the Moon is about six times as small as on Earth.</p>
<p>d Give two reasons why the tennis ball will go further on the Moon than on Earth.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a The ball is deformed (it is flattened against the strings). A change of shape is an effect of a force. (The strings are also bent, which shows the ball pushes back on the racket.)</p>
<p>b <span class="calc">m = 58 g = 0.058 kg; g = 9.81 m/s<sup>2</sup></span><span class="calc">F<sub>z</sub> = m · g = 0.058 × 9.81 = 0.569 N ≈ 0.57 N</span></p>
<p>c Binas gives g on the Moon = 1.62 m/s<sup>2</sup>.<span class="calc">F<sub>z,maan</sub> = 0.058 × 1.62 = 0.094 N</span><span class="calc"><span class="frac"><span>F<sub>z,aarde</sub></span><span>F<sub>z,maan</sub></span></span> = <span class="frac"><span>9.81</span><span>1.62</span></span> = 6.06 ≈ 6</span> So gravity on the Moon is about six times as small.</p>
<p>d 1. Gravity is smaller, so the ball falls more slowly and stays in the air longer, so it travels further horizontally. 2. The Moon has no atmosphere, so there is no air resistance to slow the ball down.</p></div></details></div>
`
});

window.PAGES.push({
  id: "p126", order: 126, book: 126, group: "3.1 Forces",
  title: "3.1 Exercises 3–4",
  img: "images/p126.jpg",
  html: `
<div class="exercise"><div class="qhead">3</div>
<p>In figure 15a a block lies on a horizontal surface. The arrow for gravity is 2.5 cm long. The force scale is 1.0 cm ≙ 500 N.</p>
<p class="fig">Figure 15 – (a) A block on a horizontal surface with a long arrow pointing straight down from the middle of the block (gravity). (b) The same block lying on a slope (a grey wedge, high on the left, low on the right), with no arrows.</p>
<p>a Determine the mass of the block.</p>
<p>b Draw the normal force on the block in figure 15a. Remember the correct point of application. Put the symbol of the force next to the arrow.</p>
<p>In figure 15b the block lies on a slope.</p>
<p>c Draw in figure 15b the gravitational force and the normal force on the block. Show in the drawing whether each force is larger than, smaller than or equal to the one in figure 15a.</p>
<p>One more force acts on the block in figure 15b.</p>
<p>d Draw this force. Put the symbol of the force next to the arrow. You only need to pay attention to the point of application and the direction of this force.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a <span class="calc">F<sub>z</sub> = 2.5 cm × 500 N/cm = 1250 N</span><span class="calc">m = <span class="frac"><span>F<sub>z</sub></span><span>g</span></span> = <span class="frac"><span>1250</span><span>9.81</span></span> = 127 kg ≈ 1.3·10<sup>2</sup> kg</span>(2 significant figures, because 2.5 cm has 2.)</p>
<p>b The normal force is exerted by the surface, so its point of application is the <b>contact surface</b> (the middle of the underside of the block). Arrow straight up, also 2.5 cm (it balances gravity), labelled F<sub>n</sub>.</p>
<p>c Gravity: same arrow as in 15a, 2.5 cm straight down from the middle of the block (gravity doesn't change on a slope). Normal force: from the middle of the contact surface, <b>perpendicular to the slope</b> (tilted away from the vertical), and <b>shorter</b> than 2.5 cm, because on a slope the block presses less hard on the surface (F<sub>n</sub> = F<sub>z</sub> · cos of the slope angle).</p>
<p>d The friction force F<sub>w,s</sub> (it stops the block sliding down). Point of application: the contact surface. Direction: along the slope, pointing <b>up the slope</b> (to the upper left in the figure).</p></div></details></div>

<div class="exercise"><div class="qhead">4</div>
<p>A small block with a mass of 142 g hangs on a spring. See figure 16. The extension of the spring is 11.3 cm. Two forces act on the block: the spring force and gravity. These two forces are equal to each other.</p>
<p class="fig">Figure 16 – A spring hanging from a horizontal bar, with a small block at the bottom; the centre of gravity Z of the block is marked.</p>
<p>a Draw in figure 16 the forces acting on the block.</p>
<p>b Calculate the spring constant of the spring. Give your answer in N m<sup>−1</sup>.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Gravity F<sub>z</sub>: arrow from Z straight down. Spring force F<sub>veer</sub>: arrow straight up, starting where the spring is attached to the block (top of the block). Both arrows the same length, because the forces are equal.</p>
<p>b <span class="calc">m = 142 g = 0.142 kg; u = 11.3 cm = 0.113 m</span><span class="calc">F<sub>veer</sub> = F<sub>z</sub> = m · g = 0.142 × 9.81 = 1.393 N</span><span class="calc">C = <span class="frac"><span>F</span><span>u</span></span> = <span class="frac"><span>1.393</span><span>0.113</span></span> = 12.3 N m<sup>−1</sup></span></p></div></details></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>A hand rests on the right of the photo, but it only covers the next page (127), which has its own photo. All of page 126 can be read. No handwriting is visible on pages 123–129.</p></div>
`
});

window.PAGES.push({
  id: "p127", order: 127, book: 127, group: "3.1 Forces",
  title: "3.1 Exercises 5–6",
  img: "images/p127.jpg",
  html: `
<div class="exercise"><div class="qhead">5</div>
<p>Figure 17 shows three force meters (spring balances). They work by stretching a spring.</p>
<p class="fig">Figure 17 – Three spring balances with scales in N: (a) a short one with a scale from 0 to 0.3 N (marks 0.1, 0.2, 0.3); (b) a long one with a scale from 0 to 0.10 N over a long length (marks 0.01 to 0.10); (c) a short one with a scale from 0 to 0.10 N (marks 0.02, 0.04 … 0.10).</p>
<p>Put the force meters in order of increasing spring constant.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Spring constant C = F / u: the stiffer the spring, the more newtons per centimetre of stretch. Compare how many newtons fit on each centimetre of scale:</p>
<ul><li>b: only 0.10 N over a long scale (spring stretches a lot for a small force) → smallest C (slack spring).</li>
<li>c: 0.10 N over a scale about half as long as b's → C about twice as big as b.</li>
<li>a: 0.3 N over about the same length as c → about three times as stiff as c → largest C (stiff spring).</li></ul>
<p><b>Order: b, c, a.</b></p></div></details></div>

<div class="exercise"><div class="qhead">6</div>
<p>In figure 18a you see two springs hanging next to each other. The springs have different lengths. Spring B is 8.0 cm longer than spring A. An (F,u) diagram was made of this system. See figure 18b. The extension u is the extension of spring A. Assume you can ignore the pushing force of spring B on the plank.</p>
<p class="fig">Figure 18 – (a) Two springs between a top plank (with a hook) and a bottom plank: a straight blue spring A and a longer, bent (slack) red spring B. A force F pulls the bottom plank down. (b) Graph of F (N, 0 to 8) against u (cm, 0 to 16): a straight line from (0, 0) to about (8.0 cm, 3.0 N), then a steeper straight line up to about (16 cm, 7.8 N).</p>
<p>a Explain why the graph becomes steeper from u = 8.0 cm.</p>
<p>b Show that the spring constant of spring A is equal to 38 N m<sup>−1</sup>.</p>
<p>c Determine the spring constant of spring B.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Spring B is 8.0 cm longer, so it hangs slack until spring A has stretched 8.0 cm. Up to u = 8.0 cm only spring A pulls back. After that, spring B is also stretched, and both springs together pull back: the system is stiffer, so you need more extra force per cm, and the graph is steeper.</p>
<p>b Read from the graph: at u = 8.0 cm, F = 3.0 N (only spring A).<span class="calc">C<sub>A</sub> = <span class="frac"><span>F</span><span>u</span></span> = <span class="frac"><span>3.0</span><span>0.080</span></span> = 37.5 N m<sup>−1</sup> ≈ 38 N m<sup>−1</sup></span></p>
<p>c Above 8.0 cm both springs stretch by the same extra amount. Slope of the second part: from (8.0 cm, 3.0 N) to (16 cm, 7.8 N):<span class="calc">C<sub>A+B</sub> = <span class="frac"><span>7.8 − 3.0</span><span>0.160 − 0.080</span></span> = <span class="frac"><span>4.8</span><span>0.080</span></span> = 60 N m<sup>−1</sup></span><span class="calc">C<sub>B</sub> = 60 − 38 = 22 N m<sup>−1</sup></span>(Her graph reading may differ slightly; anything around 20–24 N m<sup>−1</sup> is fine.)</p></div></details></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea of exercises 1–6:</b> naming forces (who exerts it, what it does), drawing them with the right point of application and direction, using a force scale, and the formulas F<sub>z</sub> = m · g and F<sub>veer</sub> = C · u.</p>
<p><b>Common mistakes:</b> forgetting to convert grams to kg and cm to m; drawing the normal force from the centre of the block instead of from the contact surface; drawing the normal force on a slope straight up instead of perpendicular to the slope.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Where does the normal force start, and which way does it point?" (At the contact surface, perpendicular to the surface, away from it.)</li>
<li>"A 1.2 kN force at 1.0 cm ≙ 500 N: how long is the arrow?" (2.4 cm.)</li>
<li>"A spring stretches a lot for a small force. Is C big or small?" (Small: a slack spring, 'slappe veer'.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p128", order: 128, book: 128, group: "3.1 Forces",
  title: "3.1 Exercises 7–9",
  img: "images/p128.jpg",
  html: `
<div class="exercise"><div class="qhead">7</div>
<p>A racing cyclist reaches a higher top speed if the rolling resistance force and the air resistance force are as small as possible. A mechanic makes sure that the cyclist's bike is in perfect condition.</p>
<p>a Name two ways in which the mechanic can make the rolling resistance force of the bike as small as possible.</p>
<p>For the air resistance force: F<sub>w,l</sub> = ½ρ · C<sub>w</sub> · A · v<sup>2</sup>.</p>
<p>b Use this formula to show that C<sub>w</sub> has no unit.</p>
<p>During an investigation into the right position on the bike, a cyclist delivers a certain pedalling force. If he sits in a bent-over position, this affects three quantities in the formula for the air resistance force.</p>
<p>c Which three quantities does his position affect? Explain your answer.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a For example: pump the tyres up hard (hard tyres deform less); use narrow, smooth tyres; make the bike lighter (it presses less hard on the road). (Oiling the chain and bearings also helps the bike run more easily.)</p>
<p>b Units: N = kg m s<sup>−2</sup>.<span class="calc">ρ · A · v<sup>2</sup> → kg m<sup>−3</sup> · m<sup>2</sup> · (m s<sup>−1</sup>)<sup>2</sup> = kg m<sup>−3+2+2</sup> s<sup>−2</sup> = kg m s<sup>−2</sup> = N</span> The right side without C<sub>w</sub> already has the unit N (½ has no unit), just like F<sub>w,l</sub> on the left. So C<sub>w</sub> has no unit.</p>
<p>c 1. The frontal area A becomes smaller when he bends forward. 2. The drag coefficient C<sub>w</sub> becomes smaller, because his streamline is better. 3. As a result, with the same pedalling force he reaches a higher speed v. (The air density ρ doesn't depend on his position.)</p></div></details></div>

<div class="exercise"><div class="qhead">8</div>
<p>In an emergency stop the braking force is at its maximum and the brakes lock. The rolling resistance force is then 0 N and the sliding friction force acts on the wheels.</p>
<p>In figure 19 the braking distance is plotted against the speed for different situations. A driver makes an emergency stop on a dry road surface. The braking force is then 6.0 kN and the braking distance 30 m. The mass of the car is 7.2·10<sup>2</sup> kg.</p>
<p class="fig">Figure 19 – Graph of braking distance s<sub>rem</sub> (m, 0 to 80) against speed v (km h<sup>−1</sup>, 0 to 100). Three upward-curving lines for braking forces of 2 kN (blue, steepest, reaches 80 m at about 77 km/h), 4 kN (red, about 68 m at 100 km/h) and 6 kN (black, about 44 m at 100 km/h).</p>
<p>a Show that on a dry road the coefficient of sliding friction is 0.85.</p>
<p>In heavy rain the coefficient of sliding friction turns out to be 33% lower than on a dry road. The driver then drives at a lower speed, so that the braking distance in an emergency stop is still 30 m.</p>
<p>b Determine the speed at which the driver is then driving.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a The braking force is the maximum sliding friction force. On a horizontal road F<sub>n</sub> = F<sub>z</sub>.<span class="calc">F<sub>n</sub> = m · g = 7.2·10<sup>2</sup> × 9.81 = 7.06·10<sup>3</sup> N</span><span class="calc">f = <span class="frac"><span>F<sub>w,s,max</sub></span><span>F<sub>n</sub></span></span> = <span class="frac"><span>6.0·10<sup>3</sup></span><span>7.06·10<sup>3</sup></span></span> = 0.849 ≈ 0.85</span></p>
<p>b <span class="calc">f<sub>regen</sub> = 0.67 × 0.85 = 0.57</span><span class="calc">F<sub>rem</sub> = f · F<sub>n</sub> = 0.57 × 7.06·10<sup>3</sup> = 4.0·10<sup>3</sup> N = 4.0 kN</span> So use the 4 kN line in figure 19. Read where it reaches s<sub>rem</sub> = 30 m: <b>v ≈ 67 km h<sup>−1</sup></b> (a reading between about 65 and 70 km/h is fine).</p></div></details></div>

<div class="exercise"><div class="qhead">9</div>
<p>Mylo has a small block and a plate, both made of Plexiglas. The mass of the block is 250 g and the mass of the plate is 2.0 kg. He investigates how the sliding friction force between the block and the (horizontal) plate depends on the pulling force. Mylo attaches a spring balance to the block and pulls horizontally on the spring balance. He does two experiments. The results of experiment 1 are shown in the diagram of figure 20.</p>
<p class="fig">Figure 20 – Graph of the friction force F<sub>w,s</sub> (N, 0 to 3.0) against the pulling force F<sub>trek</sub> (N, 0 to 4.0). Measuring points lie on a straight line from (0, 0) to about (2.2 N, 2.2 N); after that the line is flat at about 2.2 N, with measuring points at about 2.5, 3.0, 3.5 and 4.0 N.</p>
<p>a Explain why the slope of the graph is equal to 1.0.</p>
<p>(Exercise 9 continues on the next page.)</p></div>
`
});

window.PAGES.push({
  id: "p129", order: 129, book: 129, group: "3.1 Forces",
  title: "3.1 Exercise 9 (end) and checklist",
  img: "images/p129.jpg",
  html: `
<div class="exercise"><div class="qhead">9 (continued)</div>
<p>From figure 20 it follows that the maximum sliding friction force is 2.2 N.</p>
<p>b Explain how Mylo determined the maximum sliding friction force experimentally.</p>
<p>c Determine the coefficient of sliding friction between Plexiglas and Plexiglas.</p>
<p>For experiment 2 Mylo tilts the block onto another side. This changes only the area of the underside of the block. This area is half of that in experiment 1. Mylo then carries out experiment 2 in the same way as experiment 1.</p>
<p>d Explain whether the measurement results of experiment 2 are the same as those of experiment 1.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>(Answer to all parts of exercise 9, which starts on page 128.)</p>
<p>a As long as the block doesn't move, the forces on it balance: the friction force is exactly as big as the pulling force. So F<sub>w,s</sub> = F<sub>trek</sub>, and the slope ΔF<sub>w,s</sub> / ΔF<sub>trek</sub> = 1.0.</p>
<p>b He pulled harder and harder on the spring balance and read the balance at the moment the block started to slide (or while it slid along steadily). The friction force doesn't get bigger after that, so that reading, 2.2 N, is the maximum sliding friction force.</p>
<p>c Only the block lies on the plate, so the normal force equals the gravity on the block:<span class="calc">F<sub>n</sub> = m · g = 0.250 × 9.81 = 2.45 N</span><span class="calc">f = <span class="frac"><span>F<sub>w,s,max</sub></span><span>F<sub>n</sub></span></span> = <span class="frac"><span>2.2</span><span>2.45</span></span> = 0.90</span>(The 2.0 kg of the plate doesn't matter.)</p>
<p>d Yes, the results are the same. F<sub>w,s,max</sub> = f · F<sub>n</sub> depends only on the materials (same Plexiglas, so same f) and the normal force (same block, same mass, so same F<sub>n</sub>). The size of the contact area does not appear in the formula.</p></div></details></div>

<h2>Checklist of concepts and learning goals <span class="nl">checklist begrippen en leerdoelen</span></h2>
<p>Check whether you can explain the concepts and learning goals and whether you can answer questions about them at the three different levels. Haven't mastered a learning goal yet? Then study the linked exercises again.</p>
<table><tr><th colspan="2">Concepts (begrippen)</th></tr>
<tr><td>force <span class="nl">kracht</span></td><td>extension <span class="nl">uitrekking</span></td></tr>
<tr><td>spring balance / force meter <span class="nl">veerunster</span></td><td>spring constant <span class="nl">veerconstante</span></td></tr>
<tr><td>force scale <span class="nl">krachtenschaal</span></td><td>stiff spring <span class="nl">stugge veer</span></td></tr>
<tr><td>vector <span class="nl">vector</span></td><td>slack (soft) spring <span class="nl">slappe veer</span></td></tr>
<tr><td>point of application <span class="nl">aangrijpingspunt</span></td><td>sliding friction force <span class="nl">schuifwrijvingskracht</span></td></tr>
<tr><td>line of action <span class="nl">werklijn</span></td><td>coefficient of sliding friction <span class="nl">schuifwrijvingscoëfficiënt</span></td></tr>
<tr><td>muscle force <span class="nl">spierkracht</span></td><td>rolling resistance force <span class="nl">rolweerstandskracht</span></td></tr>
<tr><td>gravitational force <span class="nl">zwaartekracht</span></td><td>air resistance force <span class="nl">luchtweerstandskracht</span></td></tr>
<tr><td>centre of gravity <span class="nl">zwaartepunt</span></td><td>streamline <span class="nl">stroomlijn</span></td></tr>
<tr><td>normal force <span class="nl">normaalkracht</span></td><td>frontal area <span class="nl">frontaal oppervlak</span></td></tr>
<tr><td>tension force <span class="nl">spankracht</span></td><td>drag coefficient <span class="nl">luchtweerstandscoëfficiënt</span></td></tr>
<tr><td>spring force <span class="nl">veerkracht</span></td><td></td></tr></table>

<table><tr><th>Learning goals (leerdoelen)</th><th>Knowing (weten)</th><th>Applying (toepassen)</th><th>Reasoning (redeneren)</th></tr>
<tr><td>I can name a force and state the possible effects of the force.</td><td>1a, 9a</td><td>2a</td><td>2d</td></tr>
<tr><td>I can state the direction, the point of application and the line of action of a force.</td><td>1bc, 3b</td><td>1d, 3cd, 4a</td><td></td></tr>
<tr><td>I can do calculations with the force scale.</td><td>3b</td><td>3ac</td><td>5</td></tr>
<tr><td>I can do calculations and reason with the formulas for gravity and the spring force.</td><td>2b</td><td>2c, 4b, 6b, 8a, 9c</td><td>6ac, 7bc, 8b, 9d</td></tr>
<tr><td>I can describe resistance forces and do calculations and reason with the formulas for the sliding friction force and the air resistance force.</td><td>7a</td><td>9b</td><td></td></tr></table>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Use this page before a test.</b> Cover the English and ask her to explain each Dutch word. The goals table shows the three levels: "weten" (just know it), "toepassen" (use it in a calculation), "redeneren" (explain/reason). If the "redeneren" exercises (2d, 5, 6ac, 7bc, 8b, 9d) go well, she has mastered 3.1.</p>
<p><b>Watch out for (exercises 7–9):</b> friction is only f · F<sub>n</sub> when the object slides; the contact area does not matter for friction; km/h must be converted to m/s for formulas (÷ 3.6), but in exercise 8 she reads km/h straight off the graph.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Does a block slide more easily if you put it on a smaller side?" (No: friction depends on f and F<sub>n</sub>, not on area.)</li>
<li>"If the road is wet and f is lower, why must you drive slower?" (The maximum braking force is smaller, so you need more distance to stop from the same speed.)</li>
<li>"What three things change when a cyclist bends forward?" (A smaller, C<sub>w</sub> smaller, so v higher.)</li>
</ul></div>
`
});
