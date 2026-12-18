// Chapter 3, section 3.5 Newton's second law – theory and worked examples, book pages 165–172
window.PAGES.push({
  id: "p165", order: 165, book: 165, group: "3.5 Newton's second law",
  title: "3.5 Newton's second law – change of speed caused by a resultant force",
  img: "images/p165.jpg",
  html: `
<h1>3.5 Newton's second law <span class="nl">De tweede wet van Newton</span></h1>
<div class="text-box"><div class="box-title">The speedboat</div>
<p>The speedboat has an engine to move forward. The engine provides a forward force on the boat. The water and the air slow the boat down and provide an opposing force. What is true for the resultant force when the boat speeds up or slows down?</p></div>
<p class="fig">Photo – a red-and-white speedboat (number 226) racing across the sea.</p>

<div class="learn"><div class="box-title">Learning goals</div>
<ul>
<li>I can explain and apply Newton's second law for an object that speeds up or slows down in the <b>horizontal</b> direction.</li>
<li>I can explain and apply Newton's second law for an object that speeds up or slows down in the <b>vertical</b> direction.</li>
<li>I can explain and apply Newton's second law for an object that speeds up or slows down <b>on a slope</b>.</li>
</ul></div>

<h2>Change of speed as a result of a resultant force <span class="nl">snelheidsverandering als gevolg van resulterende kracht</span></h2>
<p>Forces act on the moving speedboat in the horizontal and in the vertical direction. The speedboat does not move (on average) in the vertical direction. So for the forces in the vertical direction, Newton's first law applies: F<sub>res,vert</sub> = 0 N.</p>
<p>The forces in the horizontal direction decide whether the boat speeds up, slows down or moves at constant speed in a straight line (<span class="nl">eenparig rechtlijnig</span>).</p>
<p>Figure 67 shows the direction of motion of a boat and the two horizontal forces acting on the boat. The forward force F<sub>voorwaarts</sub> (<span class="nl">voorwaarts</span> = forward) from the engine acts in the direction of motion. The total friction force F<sub>w</sub> that the boat experiences from the water and the air acts in the opposite direction.</p>
<p>So for the resultant force in the horizontal direction:</p>
<p class="calc"><i>F</i>⃗<sub>res,hor</sub> = <i>F</i>⃗<sub>voorwaarts</sub> + <i>F</i>⃗<sub>w</sub></p>
<p>Forces in the direction of motion are positive. So you calculate the size of F<sub>res,hor</sub> with:</p>
<p class="calc">F<sub>res,hor</sub> = F<sub>voorwaarts</sub> − F<sub>w</sub></p>
<p class="fig">Figure 67 – A speedboat on the water. Two red arrows start at the boat: F<sub>voorwaarts</sub> pointing forward (to the right) and F<sub>w</sub> pointing backward (to the left). Below it a black arrow to the right: "direction of motion" <span class="nl">bewegingsrichting</span>.</p>
`
});

window.PAGES.push({
  id: "p166", order: 166, book: 166, group: "3.5 Newton's second law",
  title: "3.5 The four stages of a boat trip",
  img: "images/p166.jpg",
  html: `
<p class="fig">Figure 68 – (v,t) diagram: speed v (m s<sup>−1</sup>) against time t (s), divided by dashed lines into four intervals. I: v = 0. II: the speed rises (an S-shaped curve). III: the speed is constant (flat line). IV: the speed drops back to 0.</p>
<p>Figure 68 shows the (v,t) diagram of the motion of a boat. When the boat moves, only F<sub>voorwaarts</sub> and F<sub>w</sub> act in the horizontal direction, so the boat travels in a straight horizontal line. Assume there is no motion in the vertical direction.</p>
<p>Four time intervals are marked. For each interval you can describe the motion of the boat using the size and direction of F<sub>res,hor</sub>. You can also compare the size of F<sub>voorwaarts</sub> with the size of F<sub>w</sub>. See the table in figure 69.</p>

<table>
<tr><th>Interval</th><th>The boat</th><th>Size of F<sub>res,hor</sub></th><th>Direction of F<sub>res,hor</sub></th><th>Forces on the boat</th></tr>
<tr><td>I</td><td>is at rest</td><td>F<sub>res,hor</sub> = 0 N</td><td>not applicable</td><td>F<sub>voorwaarts</sub> = F<sub>w</sub></td></tr>
<tr><td>II</td><td>speeds up <span class="nl">versnelt</span></td><td>F<sub>res,hor</sub> &gt; 0 N</td><td>in the direction of motion</td><td>F<sub>voorwaarts</sub> &gt; F<sub>w</sub></td></tr>
<tr><td>III</td><td>moves at constant speed <span class="nl">beweegt eenparig</span></td><td>F<sub>res,hor</sub> = 0 N</td><td>not applicable</td><td>F<sub>voorwaarts</sub> = F<sub>w</sub></td></tr>
<tr><td>IV</td><td>slows down <span class="nl">vertraagt</span></td><td>F<sub>res,hor</sub> &lt; 0 N</td><td>opposite to the direction of motion</td><td>F<sub>voorwaarts</sub> &lt; F<sub>w</sub></td></tr>
</table>
<p class="fig">Figure 69</p>

<h3>Explanation <span class="nl">toelichting</span></h3>
<p><b>Interval I</b> – The boat is at rest. So F<sub>voorwaarts</sub> and F<sub>w</sub> are both 0 N, and therefore F<sub>res,hor</sub> = 0 N. This also follows from Newton's first law.</p>
<p><b>Interval II</b> – The speed of the boat increases. This is because F<sub>voorwaarts</sub> is bigger than F<sub>w</sub>. So F<sub>res,hor</sub> &gt; 0 N. The boat speeds up. This acceleration is caused by the resultant force in the direction of motion.</p>
<p><b>Interval III</b> – The boat moves at a constant speed. Here too, according to Newton's first law, F<sub>res,hor</sub> = 0 N. So F<sub>voorwaarts</sub> and F<sub>w</sub> are equal in size.</p>
<p><b>Interval IV</b> – The speed of the boat decreases. This is because F<sub>voorwaarts</sub> is smaller than F<sub>w</sub>. So F<sub>res,hor</sub> &lt; 0 N. The boat slows down. The deceleration is caused by a resultant force opposite to the direction of motion.</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>A hand rests on the right edge of the table, but all the text is still readable. At the far right of the photo you can see a bit of the next page (a QR code); it is translated with page 167.</p></div>
`
});

window.PAGES.push({
  id: "p167", order: 167, book: 167, group: "3.5 Newton's second law",
  title: "3.5 Acceleration as a vector; resultant force and acceleration",
  img: "images/p167.jpg",
  html: `
<p>Acceleration has a size and a direction, so it is a vector. The direction of the acceleration is the same as that of the resultant force.</p>
<ul>
<li>A motion is <b>speeding up</b> (<span class="nl">versneld</span>) if the direction of motion is the same as the direction of the acceleration, which is the same as the direction of the resultant force. See figure 70a.</li>
<li>A motion is <b>slowing down</b> (<span class="nl">vertraagd</span>) if the direction of motion is opposite to the direction of the acceleration, which is opposite to the direction of the resultant force. See figure 70b.</li>
</ul>
<p class="fig">Figure 70 – (a) A boat with the arrow F<sub>res</sub> pointing forward, the same way as the "direction of motion" arrow: <i>speeding up</i>. (b) The same boat with F<sub>res</sub> pointing backward, against the direction of motion: <i>slowing down</i>.</p>

<p class="margin-note">QR code – Applet "Newton's second law". In this applet you can practise with Newton's second law.</p>

<h2>Relationship between resultant force and acceleration <span class="nl">verband tussen resulterende kracht en versnelling</span></h2>
<p>The acceleration of the boat in time intervals II and IV is not constant. You can see this from the steepness of the graph in the (v,t) diagram of figure 68.</p>
<p>At the start of time interval II the acceleration of the boat increases. In the middle of period II the graph is a straight sloping line, so the acceleration is constant there. At the end of interval II the acceleration decreases to zero. After that the boat moves at a constant speed.</p>
<p>Figure 71 shows the relationship between the acceleration of the boat and the resultant force on the boat at the start of interval II. This relationship also follows from the experiments on the air track in the applet: if the resultant force on an object is twice as big, the acceleration of the object is also twice as big. So the resultant force and the acceleration are <b class="term">directly proportional</b> <span class="nl">recht evenredig</span>. The constant is the mass.</p>
<p class="fig">Figure 71 – Graph of acceleration a (m s<sup>−2</sup>, 0 to 0.6) against resultant force F<sub>res</sub> (N, 0 to 3·10<sup>3</sup>). The points lie on a straight line through the origin, from (0, 0) to about (3·10<sup>3</sup> N, 0.6 m s<sup>−2</sup>); for example 1·10<sup>3</sup> N gives 0.2 m s<sup>−2</sup>.</p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> a resultant (net) force does not keep something moving; it <em>changes</em> the speed. Net force forward → speeds up; net force zero → constant speed (or at rest); net force backward → slows down. Acceleration always points the same way as the net force.</p>
<p><b>Watch out for:</b> thinking that a moving boat at constant speed needs a net forward force. It doesn't: engine force and friction are equal (interval III). Also, in Dutch "vertraagd" (slowing down) means a negative acceleration, not "delayed".</p>
<p><b>Ask her:</b></p>
<ul>
<li>"The boat is cruising at constant speed. Which is bigger, F<sub>voorwaarts</sub> or F<sub>w</sub>?" (Neither: they are equal, so F<sub>res</sub> = 0 N.)</li>
<li>"What does figure 71 tell you?" (Twice the force gives twice the acceleration: a straight line through the origin, so F<sub>res</sub> and a are directly proportional. Slope check: 3000 N / 0.6 m s<sup>−2</sup> = 5000, so the boat's mass is about 5·10<sup>3</sup> kg.)</li>
<li>"If the boat slows down, which way does the acceleration point?" (Backwards, opposite to the motion.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p168", order: 168, book: 168, group: "3.5 Newton's second law",
  title: "3.5 Resultant force and mass; Newton's second law F = m·a",
  img: "images/p168.jpg",
  html: `
<h2>Relationship between resultant force and mass <span class="nl">verband tussen resulterende kracht en massa</span></h2>
<p>Figure 72 shows a car and a shopping trolley. You can easily get the shopping trolley moving. To give the car the same acceleration as the shopping trolley, you have to exert a much bigger force. This is because the car has a bigger mass than the shopping trolley. This also follows from the difference in inertia (<span class="nl">traagheid</span>) between the shopping trolley and the car.</p>
<p>The diagram in figure 73 gives the relationship between the resultant force on an object and the mass of the object when you keep the acceleration constant. The relationship between the resultant force and the mass is also directly proportional, and here the constant is the acceleration. You can see this relationship in the applet too.</p>
<p class="fig">Figure 72 – Photo of a white car parked next to a shopping trolley.</p>
<p class="fig">Figure 73 – Graph of mass m (kg, 0 to 60) against resultant force F<sub>res</sub> (N, 0 to 60). The points lie on a straight line through the origin, ending at about (60 N, 50 kg).</p>

<h2>Newton's second law <span class="nl">tweede wet van Newton</span></h2>
<p>The relationship between the resultant force, the mass and the acceleration is called <b class="term">Newton's second law</b> <span class="nl">tweede wet van Newton</span>. Newton's second law says:</p>
<div class="summary"><div class="box-title">Formula</div>
<p class="calc">F<sub>res</sub> = m · a</p>
<table><tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr>
<tr><td>F<sub>res</sub></td><td>resultant force</td><td>N</td></tr>
<tr><td>m</td><td>mass</td><td>kg</td></tr>
<tr><td>a</td><td>acceleration</td><td>m s<sup>−2</sup></td></tr></table></div>
<p>In Binas table 35A3 the formula for Newton's second law is written as <i>F</i>⃗<sub>res</sub> = Σ<i>F</i>⃗<sub>i</sub> = m · <i>a</i>⃗, in which <i>F</i>⃗<sub>res</sub> and <i>a</i>⃗ are vector quantities. The formula shows that the direction of the acceleration is the same as that of the resultant force. For calculating the size of the resultant force, the arrows on the vector quantities in the formula don't matter.</p>
<div class="note"><div class="box-title">Translator's note</div>
<p>The last paragraph is printed with its lines slightly jumbled in the photo; the translation follows the obvious meaning. Σ (sigma) means "the sum of all the forces".</p></div>
`
});

window.PAGES.push({
  id: "p169", order: 169, book: 169, group: "3.5 Newton's second law",
  title: "3.5 Newton's laws during a motion; Example 13 (question)",
  img: "images/p169.jpg",
  html: `
<h2>Newton's laws during a motion <span class="nl">wetten van Newton tijdens een beweging</span></h2>
<p>You can find the resultant force on an object in two ways:</p>
<ul>
<li>If the size and direction of all the forces on the object are given, you use the methods for adding forces (<span class="nl">krachten samenstellen</span>, section 3.2).</li>
<li>If the mass and the acceleration are given, you use the formula of Newton's second law. Sometimes you only know the average acceleration. Then Newton's second law gives you the average resultant force on the object.</li>
</ul>
<p>How you calculate or find the (average) acceleration depends on the information you are given.</p>
<ul>
<li>With the formula a<sub>gem</sub> = <span class="frac"><span>Δv</span><span>Δt</span></span> you calculate the average acceleration (<span class="nl">gem = gemiddeld</span> = average) if you know the starting and final speed and the time taken.</li>
<li>The graph in a (v,t) diagram gives information about the acceleration:
<ul><li>You find the average acceleration in a time interval with a<sub>gem</sub> = <span class="frac"><span>Δv</span><span>Δt</span></span> by reading off the time and speed at the matching points on the graph.</li>
<li>You find the acceleration at one moment from the steepness of the <b class="term">tangent</b> <span class="nl">raaklijn</span> to the graph at that moment: a = (<span class="frac"><span>Δv</span><span>Δt</span></span>)<sub>raaklijn</sub>.</li></ul></li>
</ul>

<div class="example"><div class="box-title">Example 13 – Forces in an accelerated motion in a vertical direction</div>
<p>In volleyball a player often jumps straight up from standing. See figure 74. The speed of the centre of gravity (<span class="nl">zwaartepunt</span>) of a volleyball player during the push-off and the following motion off the ground, vertically upwards, is shown in figure 75.</p>
<p class="fig">Figure 74 – Photo of two volleyball players (numbers 17 and 18) jumping up at the net with their arms raised.</p>
<p class="fig">Figure 75 – (v,t) diagram: v (m s<sup>−1</sup>, 0 to 4) against t (s, 0 to 0.4). The speed rises steeply from 0 to a peak of about 2.9 m s<sup>−1</sup> at t = 0.1 s, then falls along a straight line to 0 at t = 0.4 s.</p>
<p>During the jump the "push-off force" (<span class="nl">afzetkracht</span>) and the gravitational force are important. The push-off force is the force of the ground on the volleyball player during the push-off.</p>
<p>In this exercise, air resistance is neglected. The volleyball player has a mass of 75 kg.</p>
<p><b>a</b> Using figure 75, determine the maximum push-off force on the volleyball player.</p>
<p>Between t = 0.1 s and 0.4 s the graph in the (v,t) diagram is a straight line with a slope of about −10 m s<sup>−2</sup>.</p>
<p><b>b</b> Explain why you can expect the acceleration of the volleyball player between t = 0.1 s and 0.4 s to be about −10 m s<sup>−2</sup>.</p>
<p><i>(The example continues on the next page.)</i></p>
</div>
`
});

window.PAGES.push({
  id: "p170", order: 170, book: 170, group: "3.5 Newton's second law",
  title: "3.5 Example 13 (part c and worked solution)",
  img: "images/p170.jpg",
  html: `
<div class="example"><div class="box-title">Example 13 (continued)</div>
<p>At the moment t = 0.4 s the speed is 0 m s<sup>−1</sup>.</p>
<p><b>c</b> Does this mean that the resultant force on the volleyball player is then 0 N? Explain your answer.</p>
<h4>Worked solution <span class="nl">uitwerking</span></h4>
<p><b>a</b> You calculate the maximum push-off force with Newton's second law and the forces in the vertical direction.</p>
<p class="calc">F<sub>res,vert</sub> = m · a and <i>F</i>⃗<sub>res,vert</sub> = <i>F</i>⃗<sub>afzet</sub> + <i>F</i>⃗<sub>z</sub><br>m = 75 kg</p>
<p>The direction of motion is upwards. The push-off force points upwards and is positive. The gravitational force points downwards and is therefore negative.</p>
<p class="calc">F<sub>afzet</sub> − F<sub>z</sub> = m · a<br>F<sub>z</sub> = m · g = 75 × 9.81 = 735.8 N</p>
<p>You find the acceleration from the steepness of the tangent at t = 0.0 s in the (v,t) diagram. See figure 76.</p>
<p class="fig">Figure 76 – The same graph as figure 75, with a dashed tangent line drawn along the steep start of the curve at t = 0. The tangent goes from (0 s, 0 m s<sup>−1</sup>) to (0.080 s, 4.0 m s<sup>−1</sup>).</p>
<p class="calc">a = (<span class="frac"><span>Δv</span><span>Δt</span></span>)<sub>raaklijn</sub> = <span class="frac"><span>4.0 − 0.0</span><span>0.080</span></span> = 50.0 m s<sup>−2</sup></p>
<p>Filling in F<sub>z</sub>, m and a in the formula F<sub>afzet</sub> − F<sub>z</sub> = m · a:</p>
<p class="calc">F<sub>afzet</sub> − 735.8 = 75 × 50<br>F<sub>afzet</sub> = 4.486·10<sup>3</sup> N<br>Rounded: F<sub>afzet</sub> = 4.5·10<sup>3</sup> N</p>
<p><b>b</b> From t = 0.1 s the volleyball player is off the ground. Between t = 0.1 s and 0.4 s the ground no longer exerts a force on the volleyball player. Because air resistance is neglected, only gravity acts on the volleyball player.</p>
<p class="calc">F<sub>res,vert</sub> = −F<sub>z</sub><br>m · a = −m · g with g = 9.81 m s<sup>−2</sup><br>a = −9.81 m s<sup>−2</sup></p>
<p>This is about −10 m s<sup>−2</sup>.</p>
<p><b>c</b> No, the resultant force on the volleyball player is not 0 N. At t = 0.4 s the volleyball player is at the highest point of the motion. Gravity still acts on the player there, making the player fall down with increasing speed.</p>
</div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> F<sub>res</sub> = m·a. In a vertical problem, first decide which direction is positive (the direction of motion), then write F<sub>res</sub> as "up forces minus down forces". The push-off force is about 4500 N, six times her body weight: the ground must beat gravity <em>and</em> give the big acceleration.</p>
<p><b>Common mistakes:</b> forgetting gravity (writing F<sub>afzet</sub> = m·a = 3750 N); reading the acceleration off the curve instead of drawing a tangent; and thinking "speed is zero, so force is zero" (part c). At the top of a jump she is stopped for an instant, but gravity is still pulling, so the acceleration is still −9.81 m s<sup>−2</sup>.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Why is the slope of the graph after 0.1 s about −10?" (Only gravity acts, so a = −g = −9.81 m s<sup>−2</sup>.)</li>
<li>"How do you find the acceleration at one moment from a (v,t) graph?" (Draw the tangent at that moment and calculate its slope Δv/Δt.)</li>
<li>"Is the net force zero at the highest point?" (No, it equals the gravitational force, about 736 N downwards.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p171", order: 171, book: 171, group: "3.5 Newton's second law",
  title: "3.5 Two perpendicular directions; accelerating on a horizontal road",
  img: "images/p171.jpg",
  html: `
<p>If several forces act on an object in different directions, you apply Newton's first and second laws as follows. You choose two directions at right angles to each other (<span class="nl">onderling loodrecht</span>):</p>
<ul>
<li>The first direction is the direction of motion of the object. In this direction you apply Newton's first or second law.</li>
<li>The other direction is perpendicular to the direction of motion. In this direction you always apply Newton's first law, because the object does not move in this direction.</li>
</ul>
<p>If a force acts on the object whose line of action does not match one of these two directions, you resolve this force (<span class="nl">ontbinden</span>, section 3.3) into a component in the direction of motion and a component perpendicular to it.</p>

<h2>Newton's laws for an accelerating motion on a horizontal road <span class="nl">wetten van Newton bij een versnelde beweging op een horizontale weg</span></h2>
<p>When a car drives on a horizontal road, five forces act on the car: the gravitational force F<sub>z</sub>, the normal force F<sub>n</sub>, the forward force F<sub>motor</sub> from the engine, the rolling resistance force F<sub>w,rol</sub> (<span class="nl">rolweerstandskracht</span>) and the air resistance force F<sub>w,l</sub> (<span class="nl">luchtweerstandskracht</span>). Gravity and the normal force act in the vertical direction. Because the car does not move in the vertical direction, Newton's first law says F<sub>res,vert</sub> = 0 N.</p>
<p>For the resultant force on the car in the horizontal direction:</p>
<p class="calc"><i>F</i>⃗<sub>res,hor</sub> = <i>F</i>⃗<sub>motor</sub> + <i>F</i>⃗<sub>w,rol</sub> + <i>F</i>⃗<sub>w,l</sub></p>
<p>The engine provides a force in the direction of motion, so the engine force is positive. The rolling resistance and the air resistance point the opposite way to the engine force. So:</p>
<p class="calc">F<sub>res,hor</sub> = F<sub>motor</sub> − F<sub>w,rol</sub> − F<sub>w,l</sub></p>
<p>If the car drives at constant speed, Newton's first law applies: F<sub>res,hor</sub> = 0 N. This means that F<sub>motor</sub> = F<sub>w,rol</sub> + F<sub>w,l</sub>. At constant speed, the engine force is only needed to cancel out the opposing forces.</p>
<p>If the car speeds up or slows down, Newton's second law applies in the horizontal direction: F<sub>res,hor</sub> = m · a, and so F<sub>motor</sub> − F<sub>w,rol</sub> − F<sub>w,l</sub> = m · a.</p>
<p>During motion at constant speed the air resistance force is constant. During speeding up or slowing down it isn't, because F<sub>w,l</sub> depends on the speed. You may assume that the rolling resistance force <em>is</em> constant during a motion.</p>
<p>When a car speeds up, F<sub>motor</sub> is bigger than the total resistance force (F<sub>w,rol</sub> and F<sub>w,l</sub>). When the car speeds up from standstill, the air resistance force at t = 0 s is 0 N. Because the speed increases, the air resistance force keeps getting bigger. See the red graph in figure 77.</p>
<p>If the engine force stays constant, the resultant force F<sub>res,hor</sub> therefore decreases. See the blue graph in figure 77.</p>
<p class="fig">Figure 77 – (F,t) diagram: F (N, 0 to 1200) against t (s, 0 to 160). Four graphs: F<sub>motor</sub> a horizontal black line at 1000 N; F<sub>w,rol</sub> a horizontal black line at about 110 N; F<sub>w,l</sub> (red) rising from 0 N in an S-curve and levelling off at about 890 N from roughly 100–140 s; F<sub>res,hor</sub> (blue) starting at about 890 N and falling to 0 N by about 140 s.</p>
`
});

window.PAGES.push({
  id: "p172", order: 172, book: 172, group: "3.5 Newton's second law",
  title: "3.5 Top speed; Example 14 (question)",
  img: "images/p172.jpg",
  html: `
<p>According to Newton's second law, the acceleration then also decreases. See figure 78a. The speed still keeps increasing, but the steepness of the tangent to the graph in the (v,t) diagram decreases. See figure 78b.</p>
<p>The air resistance force keeps increasing until finally the sum of the air resistance force F<sub>w,l</sub> and the rolling resistance force F<sub>w,rol</sub> becomes as big as the engine force F<sub>motor</sub>. Compare the values of the forces in figure 77 from t = 140 s onwards. Then the resultant force is 0 N and there is no more acceleration. From t = 140 s the speed stays constant as long as the engine force doesn't change. You then say that the car is driving at its <b class="term">top speed</b> <span class="nl">topsnelheid</span> for that engine force.</p>
<p>In figure 78a you can see that the graph in the (a,t) diagram has the same shape as the graph of F<sub>res,hor</sub> in the (F,t) diagram of figure 77, because F<sub>res,hor</sub> = m · a.</p>
<p class="fig">Figure 78 – (a) (a,t) diagram: a (m s<sup>−2</sup>, 0 to 1.2) against t (s, 0 to 160); the acceleration starts at about 1.0 m s<sup>−2</sup> and falls to 0 at about 140 s. (b) (v,t) diagram: v (m s<sup>−1</sup>, 0 to 40) against t (s, 0 to 160); the speed rises steeply at first, then more and more slowly, levelling off at about 37 m s<sup>−1</sup>.</p>

<div class="example"><div class="box-title">Example 14 – Forces in an accelerating motion on a horizontal road</div>
<p>Julia is driving a small passenger car that speeds up from standstill. After 140 s the car reaches a constant speed. The car and Julia together have a mass of 890 kg. The frontal area of the car is 1.9 m<sup>2</sup>. The engine force is 1000 N and the rolling resistance force is 110 N.</p>
<p><b>a</b> Using figure 78, determine the average resultant force on the car from t = 0.0 s until the top speed is reached. Give your answer in two significant figures.</p>
<p>The acceleration in the horizontal direction is determined by the engine force, the rolling resistance force and the air resistance force. The sum of the opposing forces has the symbol F<sub>w</sub>.</p>
<p>Figure 79 shows an arrow for the engine force at three moments.</p>
<p class="fig">Figure 79 – Three arrows of equal length, each labelled F<sub>motor</sub> and pointing to the left (the dot at the right end is the point where the force acts): (a) t = 0 s, (b) t = 40 s, (c) t = 140 s.</p>
<p><b>b</b> In each figure, sketch the arrow for F<sub>w</sub>.</p>
<p><b>c</b> Using figure 78b, determine the drag coefficient (<span class="nl">luchtweerstandscoëfficiënt</span>) c<sub>w</sub>. Give your answer in two significant figures.</p>
<p><i>(The worked solution, "Uitwerking", is on page 173, which is translated on the next page.)</i></p>
</div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> a car's engine force stays the same, but air resistance grows as the car goes faster. So the net force, and with it the acceleration, shrinks until it is zero: then the car is at top speed (engine force = rolling resistance + air resistance).</p>
<p><b>To check her own answers before reading p173</b> (based on reading the graphs; small differences are fine): (a) a<sub>gem</sub> = Δv/Δt = 37/140 = 0.264 m s<sup>−2</sup>, so F<sub>res,gem</sub> = 890 × 0.264 = 235 N ≈ 2.3·10<sup>2</sup> N (the same as the book gets on p173; don't round 0.264 to 0.26 halfway, or you get 2.4·10<sup>2</sup> N). (b) F<sub>w</sub> points to the right (opposite F<sub>motor</sub>): at 0 s it is only 110 N (about 1/9 of the motor arrow); at 40 s about 1000 − 330 ≈ 670 N (about two thirds); at 140 s exactly as long as the motor arrow. (c) At top speed F<sub>w,l</sub> = 1000 − 110 = 890 N; with F<sub>w,l</sub> = ½·ρ·c<sub>w</sub>·A·v<sup>2</sup> and ρ = 1.293 kg/m<sup>3</sup>, v ≈ 37 m/s: c<sub>w</sub> = 2 × 890 / (1.293 × 1.9 × 37<sup>2</sup>) ≈ 0.53. Compare with the book's solution on p173, which may use a slightly different reading of v.</p>
<p><b>Ask her:</b></p>
<ul>
<li>"Why does the car stop accelerating even though the engine keeps pushing?" (Air resistance grows with speed until the opposing forces equal the engine force; then F<sub>res</sub> = 0.)</li>
<li>"Why do the blue graph in figure 77 and figure 78a look the same?" (Because a = F<sub>res</sub>/m and the mass is constant.)</li>
<li>"In which direction do you apply the first law, and in which the second?" (Perpendicular to the motion: always the first law. Along the motion: the second law, or the first if the speed is constant.)</li>
</ul></div>
`
});
