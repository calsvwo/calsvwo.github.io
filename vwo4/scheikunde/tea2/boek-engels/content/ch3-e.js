// Chapter 3, section 3.5 Molar volume – textbook pages 92–96, plus key-terms overview p. 101
var G3 = "Chapter 3 – Molecular Substances";

window.PAGES.push({
  id: "p092", order: 92, book: 92, group: G3,
  title: "3.5 Molar volume",
  img: "images/p092.jpg",
  html: `
<div class="text-box"><div class="box-title">Compressed air <span class="nl">perslucht</span></div>
<p>Compressed air is air that has been squeezed together. Among other things, it is used to drive machines, to pump up tyres, and as breathing air for the fire brigade. It is also used for diving. To know how long you can stay under water, you need to know how much oxygen goes into a diving cylinder and how much you use per minute.</p></div>
<p class="fig">Opening photo – three scuba divers swimming above a coral reef, with air bubbles rising.</p>

<div class="learn"><div class="box-title">You will learn</div>
<table><tr><th>Topic</th><th>Practise in exercise</th></tr>
<tr><td>to calculate with the molar volume</td><td>49 to 59</td></tr></table></div>

<h2>3.5 Molar volume <span class="nl">molair volume</span></h2>
<p>You might think that, at the same pressure, more small molecules than large molecules fit into a gas cylinder. But an experiment shows that this isn't true. In that experiment, three balloons are filled with the same volume of the gases hydrogen (balloon 1), oxygen (balloon 2) and carbon dioxide (balloon 3). You fill each balloon with 1.00 dm<sup>3</sup> of gas. If you also measure the mass of each gas while filling, you find the following:</p>
<ul>
<li>1.00 dm<sup>3</sup> of hydrogen has a mass of 0.0846 g.</li>
<li>1.00 dm<sup>3</sup> of oxygen has a mass of 1.34 g.</li>
<li>1.00 dm<sup>3</sup> of carbon dioxide has a mass of 1.85 g.</li>
</ul>
<p>Using the calculation scheme (see figure 3.38) you can now work out how many moles of each gas are in the balloons.</p>
<p>balloon 1: 0.0846 g H<sub>2</sub> corresponds to <span class="frac"><span>0.0846 g</span><span>2.016 g mol<sup>−1</sup></span></span> = 0.0420 mol</p>
<p>balloon 2: 1.34 g O<sub>2</sub> corresponds to <span class="frac"><span>1.34 g</span><span>32.00 g mol<sup>−1</sup></span></span> = 0.0420 mol</p>
<p>balloon 3: 1.85 g CO<sub>2</sub> corresponds to <span class="frac"><span>1.85 g</span><span>44.010 g mol<sup>−1</sup></span></span> = 0.0420 mol</p>
<p>These calculations show that 1.00 dm<sup>3</sup> of each of the three gases contains the same number of moles. Because the mole is a measure of the number of molecules, you can also say that each of the three balloons contains the same number of molecules, see figure 3.36. So this does not depend on how big the molecules are. This turns out to be true for <em>all</em> gases at the same temperature and pressure, and is known as <b>Avogadro's law</b> <span class="nl">wet van Avogadro</span>.</p>
<p class="margin-note">Experiment 3.8</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>The photo caption box on the left is slightly cut off and blurred: the first word of the title and the first words of a few lines are hard to read. The title is most likely "Perslucht" (compressed air), and the rest of the text could be read with confidence. On the right edge you can see the start of page 93 (figure 3.36 with the balloons, partly covered by a finger). That is translated on the next page.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> a balloon of hydrogen and a balloon of carbon dioxide of the same size (at the same temperature and pressure) contain the <em>same number of molecules</em>, even though CO<sub>2</sub> molecules are much heavier and bigger. That is Avogadro's law. The reason: in a gas the molecules are very far apart, so the size of the molecules themselves hardly matters.</p></div>
`
});

window.PAGES.push({
  id: "p093", order: 93, book: 93, group: G3,
  title: "3.5 Molar volume (Vm)",
  img: "images/p093.jpg",
  html: `
<p class="fig">Figure 3.36 – Different gases at the same temperature, volume and pressure. Three equal circles (balloons): the top one contains 5 small H<sub>2</sub> molecules (pairs of tiny white balls), the middle one 5 O<sub>2</sub> molecules (pairs of red balls) and the bottom one 5 CO<sub>2</sub> molecules (a black ball between two red balls). Same number of molecules in each.</p>

<p>In the balloon experiment, 1.00 dm<sup>3</sup> of gas corresponds to 0.0420 mol. Of course you can also turn this round. Then you see how big the volume of one mole of gas is under these conditions. You can use a ratio table <span class="nl">verhoudingstabel</span> for this.</p>
<table><tr><th>amount of gas (mol)</th><td>0.0420</td><td>1.00</td></tr>
<tr><th>volume (dm<sup>3</sup>)</th><td>1.00</td><td>x</td></tr></table>
<p>x = <span class="frac"><span>1.00 dm<sup>3</sup> × 1.00 mol</span><span>0.0420 mol</span></span> = 23.8 dm<sup>3</sup></p>
<p>So under these conditions, 1.00 mol of gas has a volume of 23.8 dm<sup>3</sup>. This is the <b class="term">molar volume (V<sub>m</sub>)</b> <span class="nl">molair volume</span> of a gas. In the experiment, V<sub>m</sub> = 23.8 dm<sup>3</sup> mol<sup>−1</sup>.</p>

<p>The molar volume depends on the temperature and on the pressure. If the temperature (T) goes up (at constant pressure), the molar volume gets bigger, because a gas expands when the temperature rises. If you increase the pressure (p) (at constant temperature), the molar volume gets smaller, because the molecules are pushed closer together, see figure 3.37. The molar volume is usually given at the so-called <b>standard pressure</b> <span class="nl">standaarddruk</span> (p<sub>0</sub>). Standard pressure equals 1.013 bar (= 1.013 · 10<sup>5</sup> Pa).</p>
<p>Binas table 7A gives two values for the molar volume, both measured at p = p<sub>0</sub> but at different temperatures (T = 273 K = 0 °C and T = 298 K = 25 °C). In Binas the molar volume is given in m<sup>3</sup> mol<sup>−1</sup>. If you multiply the values by 10<sup>3</sup>, you get dm<sup>3</sup> mol<sup>−1</sup>.</p>

<p>The theory about calculations that you have met in this book so far is summarised in a calculation scheme <span class="nl">rekenschema</span>, see figure 3.38. You only use the direct conversion from moles to volume and back, using the molar volume, for gases.</p>
<p>In examples 1 and 2 you see how to calculate with the molar volume.</p>

<p class="fig">Figure 3.37 – In these gas cylinders, gas is stored under pressure. (Photo: a pile of coloured gas cylinders with labels such as oxygen, nitrogen, carbon dioxide, propane, helium, argon and acetylene.)</p>

<div class="note"><div class="box-title">Translator's note</div>
<p>Binas table 7A values (at p<sub>0</sub>): V<sub>m</sub> = 22.4 · 10<sup>−3</sup> m<sup>3</sup> mol<sup>−1</sup> = <b>22.4 dm<sup>3</sup> mol<sup>−1</sup> at 273 K</b>, and 24.5 · 10<sup>−3</sup> m<sup>3</sup> mol<sup>−1</sup> = <b>24.5 dm<sup>3</sup> mol<sup>−1</sup> at 298 K</b>. These are the values used in the answers below. The 23.8 dm<sup>3</sup> mol<sup>−1</sup> from the balloon experiment fits a room temperature a bit below 25 °C.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> one mole of <em>any</em> gas takes up the same space at the same temperature and pressure: 22.4 L at 0 °C and 24.5 L at 25 °C (both at normal air pressure). Warmer → bigger; more pressure → smaller. Note: 1 dm<sup>3</sup> = 1 L, and 1 m<sup>3</sup> = 1000 dm<sup>3</sup>.</p></div>
`
});

window.PAGES.push({
  id: "p094", order: 94, book: 94, group: G3,
  title: "3.5 Calculation scheme, examples and summary",
  img: "images/p094.jpg",
  html: `
<p class="fig">Figure 3.38 – Calculation scheme <span class="nl">rekenschema</span>. Three coloured boxes in a row, joined by arrows: on the left a box for the <b>volume</b>, in the middle a box for the <b>mass</b> (in grams), on the right a box for the <b>amount of substance in moles</b>. The words inside the boxes are blurred in the photo; the arrow labels are readable:</p>
<table><tr><th>From</th><th>To</th><th>Do this</th></tr>
<tr><td>volume</td><td>mass</td><td>× density <span class="nl">dichtheid</span> (g cm<sup>−3</sup> or g dm<sup>−3</sup>)</td></tr>
<tr><td>mass</td><td>volume</td><td>÷ density (g cm<sup>−3</sup> or g dm<sup>−3</sup>)</td></tr>
<tr><td>mass (g)</td><td>moles</td><td>÷ molar mass <span class="nl">molmassa</span> (g mol<sup>−1</sup>)</td></tr>
<tr><td>moles</td><td>mass (g)</td><td>× molar mass (g mol<sup>−1</sup>)</td></tr>
<tr><td>moles</td><td>volume</td><td>× molar volume (dm<sup>3</sup> mol<sup>−1</sup> or m<sup>3</sup> mol<sup>−1</sup>) – <b>only for gases</b> <span class="nl">alleen bij gassen</span></td></tr>
<tr><td>volume</td><td>moles</td><td>÷ molar volume (dm<sup>3</sup> mol<sup>−1</sup> or m<sup>3</sup> mol<sup>−1</sup>) – <b>only for gases</b></td></tr></table>
<p class="calc">volume  ⇄ (× / ÷ density)  ⇄  mass in g  ⇄ (÷ / × molar mass)  ⇄  moles
volume  ⇄ (÷ / × molar volume, only for gases)  ⇄  moles</p>

<div class="example"><div class="box-title">Example 1 – From moles of gas to litres</div>
<p>Under certain conditions, the volume of one mole of gas is 24.5 dm<sup>3</sup> mol<sup>−1</sup>.<br>
a Calculate the volume in L of 2.5 mol of nitrogen gas.<br>
b Calculate the volume in L of 2.5 mol of carbon dioxide.</p>
<p>a You have to go from moles of gas to a number of litres, so to a number of dm<sup>3</sup>. You have to multiply by the molar volume:</p>
<p>2.5 mol of nitrogen gas has a volume of 2.5 mol × 24.5 dm<sup>3</sup> mol<sup>−1</sup> = 61 dm<sup>3</sup> = 61 L.</p>
<p>b This is also 61 L. It doesn't matter which gas you have: under the same conditions, every gas takes up the same volume.</p></div>

<div class="example"><div class="box-title">Example 2 – From dm<sup>3</sup> of gas to grams</div>
<p>Under certain conditions, the molar volume of a gas is 30.0 dm<sup>3</sup> mol<sup>−1</sup>. Calculate the mass of 10.0 dm<sup>3</sup> of nitrogen under these conditions.</p>
<p>For this calculation you use the calculation scheme. First, in the scheme, you have to go from dm<sup>3</sup> of gas to moles of gas, so divide by the molar volume.</p>
<p>10.0 dm<sup>3</sup> N<sub>2</sub> corresponds to <span class="frac"><span>10.0 dm<sup>3</sup></span><span>30.0 dm<sup>3</sup> mol<sup>−1</sup></span></span> = 0.333 mol N<sub>2</sub></p>
<p>Next you have to go from moles to grams, so multiply by the molar mass of nitrogen. The molar mass of N<sub>2</sub> = 28.02 g mol<sup>−1</sup>.<br>
So 0.333 mol N<sub>2</sub> has a mass of 0.333 mol × 28.02 g mol<sup>−1</sup> = 9.34 g.</p></div>

<p class="margin-note">Do exercises 49 to 59</p>
<p class="margin-note">Experiment 3.9</p>

<div class="summary"><div class="box-title">Summary</div><ul>
<li>The volume of one mole of gas, the <b>molar volume (V<sub>m</sub>)</b> <span class="nl">molair volume</span>, is the same for all gases at the same temperature and pressure.</li>
</ul></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The text inside the three boxes of the calculation scheme is too blurred to read word for word; the box names above follow from the readable arrow labels. A finger covers the right edge of Example 2 slightly, but no text is lost. There are a couple of faint pencil strokes in Example 2 (near "volume" and "molmassa") – they look like stray marks, not written answers. The right edge of the photo shows the start of page 95 (exercises), translated on the next page.</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> the "calculation scheme" is the map for every amount calculation. Mass ↔ moles goes via the molar mass; volume ↔ mass via the density (any substance); and <b>volume ↔ moles directly via the molar volume – but only for gases</b>.</p>
<p><b>Ask her:</b> "How do you go from litres of a gas to grams?" (Divide by the molar volume to get moles, then multiply by the molar mass.)</p></div>
`
});

window.PAGES.push({
  id: "p095", order: 95, book: 95, group: G3,
  title: "3.5 Exercises 49–56",
  img: "images/p095.jpg",
  html: `
<h2>Exercises <span class="nl">opgaven</span></h2>
<div class="note"><div class="box-title">Translator's note</div>
<p>No exercise numbers are circled on this page and no answers are written in. There are only two tiny pencil strokes (after "maagwand" in 53 and under "mol" in 55) that look like stray marks. Levels: A = basic, B = applying, C = harder; ◉ = key exercise, ★ = challenge. Values used in the answers: V<sub>m</sub> = 24.5 dm<sup>3</sup> mol<sup>−1</sup> at 298 K and p<sub>0</sub> (Binas 7A), molar masses from the Binas atomic masses (H 1.008, He 4.003, C 12.01, N 14.01, O 16.00, Ne 20.18, Cl 35.45).</p></div>

<div class="exercise"><div class="qhead"><span class="lvl A">A</span> 49</div>
<p>What does Avogadro's law say?</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Equal volumes of all gases, at the same temperature and pressure, contain the same number of molecules (so the same number of moles). In other words: the molar volume is the same for all gases at the same T and p.</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl A">A</span> 50</div>
<p>How do you use the molar volume to convert a volume of gas into a number of moles?</p>
<details class="answer"><summary>Show answer</summary><div>
<p>You divide the volume by the molar volume: <span class="calc">n (mol) = V (dm³) ÷ V_m (dm³ mol⁻¹)</span>Make sure the units match (dm<sup>3</sup> with dm<sup>3</sup> mol<sup>−1</sup>, or m<sup>3</sup> with m<sup>3</sup> mol<sup>−1</sup>).</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">B</span> 51</div>
<p>Calculate how many moles the following amounts of gas correspond to at T = 298 K and p = p<sub>0</sub>:</p>
<p>a 12.0 dm<sup>3</sup> carbon dioxide<br>b 4.0 L hydrogen cyanide <span class="nl">blauwzuurgas</span><br>c 18 m<sup>3</sup> ozone<br>d 1.0 mL argon</p>
<details class="answer"><summary>Show answer</summary><div>
<p>At 298 K and p<sub>0</sub>: V<sub>m</sub> = 24.5 dm<sup>3</sup> mol<sup>−1</sup> (Binas 7A). Divide the volume (in dm<sup>3</sup>) by V<sub>m</sub>. The kind of gas doesn't matter.</p>
<p>a <span class="calc">12.0 dm³ ÷ 24.5 dm³ mol⁻¹ = 0.4898 → 0.490 mol</span></p>
<p>b 4.0 L = 4.0 dm<sup>3</sup> <span class="calc">4.0 ÷ 24.5 = 0.163 → 0.16 mol</span></p>
<p>c 18 m<sup>3</sup> = 18 · 10<sup>3</sup> dm<sup>3</sup> <span class="calc">18 000 ÷ 24.5 = 734.7 → 7.3 · 10² mol</span>(Or in m<sup>3</sup>: 18 ÷ 24.5 · 10<sup>−3</sup> m<sup>3</sup> mol<sup>−1</sup> gives the same.)</p>
<p>d 1.0 mL = 1.0 · 10<sup>−3</sup> dm<sup>3</sup> <span class="calc">1.0·10⁻³ ÷ 24.5 = 4.08·10⁻⁵ → 4.1 · 10⁻⁵ mol</span></p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">B</span> 52</div>
<p>Calculate the volume in L of the following amounts of gas. Assume a molar volume of 2.40 · 10<sup>−2</sup> m<sup>3</sup> mol<sup>−1</sup>.</p>
<p>a 2.0 mol methane<br>b 0.30 mol oxyhydrogen gas <span class="nl">knalgas</span> (a mixture of hydrogen and oxygen in the volume ratio 2 : 1)<br>c 6.0 · 10<sup>−2</sup> mol hydrogen<br>d 2.5 mmol carbon monoxide</p>
<details class="answer"><summary>Show answer</summary><div>
<p>First convert the molar volume: 2.40 · 10<sup>−2</sup> m<sup>3</sup> mol<sup>−1</sup> × 10<sup>3</sup> = 24.0 dm<sup>3</sup> mol<sup>−1</sup> = 24.0 L mol<sup>−1</sup>. Then multiply the moles by V<sub>m</sub>.</p>
<p>a <span class="calc">2.0 mol × 24.0 L mol⁻¹ = 48 L</span></p>
<p>b It's a mixture, but Avogadro's law holds for all gas molecules together, so just use the total 0.30 mol: <span class="calc">0.30 × 24.0 = 7.2 L</span>(The 2 : 1 ratio doesn't change the total volume: 4.8 L hydrogen + 2.4 L oxygen.)</p>
<p>c <span class="calc">6.0·10⁻² × 24.0 = 1.44 → 1.4 L</span></p>
<p>d 2.5 mmol = 2.5 · 10<sup>−3</sup> mol <span class="calc">2.5·10⁻³ × 24.0 = 0.060 L (= 6.0 · 10⁻² L)</span></p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">B</span> 53</div>
<p>The acid in the stomach is hydrochloric acid. This is a solution of hydrogen chloride, a substance produced by cells in the stomach wall. Hydrogen chloride is a gas at standard pressure and temperature.</p>
<p>In a gas syringe <span class="nl">gasmeetspuit</span>, 100.0 cm<sup>3</sup> of pure hydrogen chloride is measured out. Under the conditions of this experiment, this amount of hydrogen chloride has a mass of 0.146 g. Calculate the molar volume in m<sup>3</sup> mol<sup>−1</sup> under these conditions.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Step 1 – moles of HCl. M(HCl) = 1.008 + 35.45 = 36.46 g mol<sup>−1</sup>. <span class="calc">n = 0.146 g ÷ 36.46 g mol⁻¹ = 4.004 · 10⁻³ mol</span></p>
<p>Step 2 – volume in m<sup>3</sup>: 100.0 cm<sup>3</sup> = 0.1000 dm<sup>3</sup> = 1.000 · 10<sup>−4</sup> m<sup>3</sup>.</p>
<p>Step 3 – molar volume = volume ÷ moles: <span class="calc">V_m = 1.000·10⁻⁴ m³ ÷ 4.004·10⁻³ mol = 2.497·10⁻² → 2.50 · 10⁻² m³ mol⁻¹</span>(3 significant figures, because 0.146 g has 3.) That is 25.0 dm<sup>3</sup> mol<sup>−1</sup>, a bit more than 24.5, so the room was slightly warmer than 25 °C.</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">B</span> 54 <span class="key"></span></div>
<p>Four identical balloons are each filled with 1.00 dm<sup>3</sup> of a gas. The four gases are neon, propane, helium and air. Assume that air consists of 21 percent by volume oxygen and 79 percent by volume nitrogen.</p>
<p>a Calculate the mass in grams of the contents of each balloon (V<sub>m</sub> = 22.2 dm<sup>3</sup> mol<sup>−1</sup>).<br>
b Explain what will happen to each of the four balloons if you let them go in the air, see figure 3.39.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Each balloon contains the same number of moles: <span class="calc">n = 1.00 dm³ ÷ 22.2 dm³ mol⁻¹ = 0.04505 mol</span>Then mass = n × M:</p>
<table><tr><th>gas</th><th>M (g mol<sup>−1</sup>)</th><th>mass = 0.04505 × M</th></tr>
<tr><td>neon (Ne)</td><td>20.18</td><td>0.909 g</td></tr>
<tr><td>propane (C<sub>3</sub>H<sub>8</sub>)</td><td>3 × 12.01 + 8 × 1.008 = 44.09</td><td>1.99 g</td></tr>
<tr><td>helium (He)</td><td>4.003</td><td>0.180 g</td></tr>
<tr><td>air</td><td>see below</td><td>1.30 g</td></tr></table>
<p>Air: 0.21 dm<sup>3</sup> O<sub>2</sub> and 0.79 dm<sup>3</sup> N<sub>2</sub>.<span class="calc">O₂: 0.21 ÷ 22.2 × 32.00 = 0.303 g
N₂: 0.79 ÷ 22.2 × 28.02 = 0.997 g
air: 0.303 + 0.997 = 1.30 g</span></p>
<p>b Compare with the 1.30 g of air that each balloon pushes aside. <b>Helium</b> (0.180 g) and <b>neon</b> (0.909 g) are lighter than the same volume of air, so these balloons rise (helium much faster). <b>Propane</b> (1.99 g) is heavier than air, so it sinks. The <b>air</b> balloon contains exactly as much as the air it replaces; together with the weight of the rubber it slowly sinks to the ground. (Strictly, the rubber also adds mass to every balloon, so the neon balloon only rises if the rubber is light.)</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">B</span> 55</div>
<p>At ECN in Petten, a process has been developed in which methane is produced from (waste) wood. An essential part of the plant is a so-called gasification reactor <span class="nl">vergassingsreactor</span>, in which wood is converted at about 850 °C into product gas: a mixture of different gases. For a certain kind of wood, the product gas from the gasification reactor contains 0.35 percent by volume of benzene (C<sub>6</sub>H<sub>6</sub>). Calculate how many grams of benzene are present per m<sup>3</sup> of product gas. Give the result in the correct number of significant figures. The molar volume under these conditions is 92 dm<sup>3</sup> mol<sup>−1</sup>.</p>
<p><i>After the CE (central exam) havo 2022-III</i></p>
<details class="answer"><summary>Show answer</summary><div>
<p>Step 1 – volume of benzene in 1 m<sup>3</sup> = 1000 dm<sup>3</sup>: <span class="calc">0.35/100 × 1000 dm³ = 3.5 dm³ benzene</span></p>
<p>Step 2 – moles: <span class="calc">3.5 dm³ ÷ 92 dm³ mol⁻¹ = 0.0380 mol</span></p>
<p>Step 3 – grams: M(C<sub>6</sub>H<sub>6</sub>) = 6 × 12.01 + 6 × 1.008 = 78.11 g mol<sup>−1</sup> <span class="calc">0.0380 mol × 78.11 g mol⁻¹ = 2.97 g → 3.0 g</span>2 significant figures, because 0.35 and 92 each have 2. The molar volume (92) is so large because the temperature is 850 °C.</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl B">B</span> 56</div>
<p>Coca-Cola is the best-known soft drink in the world. The drink was developed in 1886 by the pharmacist Pemberton during the American Prohibition. It was originally sold in little jugs, as a thick syrup that you had to dilute yourself with water.</p>
<p>When a barman one day had the idea of mixing the syrup with carbonated water, the Coca-Cola we know today was born. Today's Coca-Cola contains on average 7 g of CO<sub>2</sub> per litre.</p>
<p>a Calculate the volume in L of 7 g of CO<sub>2</sub> gas at T = 298 K and p = p<sub>0</sub>.</p>
<p>If you have a 1 L beaker of Coca-Cola without CO<sub>2</sub> and try to dissolve the volume of CO<sub>2</sub> calculated in part a in it, it won't work.</p>
<p>b Use Binas table 44A to explain why that doesn't work.<br>
c What do you have to do to dissolve all of the calculated CO<sub>2</sub>?</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a M(CO<sub>2</sub>) = 44.01 g mol<sup>−1</sup>; V<sub>m</sub> = 24.5 dm<sup>3</sup> mol<sup>−1</sup> (298 K, Binas 7A). <span class="calc">n = 7 g ÷ 44.01 g mol⁻¹ = 0.159 mol
V = 0.159 mol × 24.5 dm³ mol⁻¹ = 3.9 dm³ → 4 L</span>(Strictly 1 significant figure, because "7 g" has 1: 4 L.)</p>
<p>b Binas table 44A gives the solubility of gases in water. At 298 K and p<sub>0</sub>, only about 1.5 g of CO<sub>2</sub> (well under 1 L of the gas) dissolves per litre of water. 7 g is several times more than that, so most of the CO<sub>2</sub> won't dissolve; it simply bubbles away. (Check the exact figure in her own Binas.)</p>
<p>c Dissolve it under higher pressure (in a closed bottle with extra CO<sub>2</sub> pressure on top), and preferably at a low temperature, because gases dissolve better when it is colder. That's how soft-drink factories do it, and why a bottle fizzes when you open it.</p></div></details></div>

<p class="fig">Figure 3.39 – These balloons float because their density is lower than that of air. (Photo: hot-air balloons in the sky above a field.)</p>
`
});

window.PAGES.push({
  id: "p096", order: 96, book: 96, group: G3,
  title: "3.5 Exercises 57–59 and experiments",
  img: "images/p096.jpg",
  html: `
<div class="exercise"><div class="qhead"><span class="lvl C">C</span> 57 <span class="star"></span></div>
<p>Benzene (C<sub>6</sub>H<sub>6</sub>) is a hydrophobic solvent that used to be used a lot in laboratories, even for washing your hands. It was also used as a fuel for trams. Nowadays benzene is classed as a carcinogenic (cancer-causing) substance, and so it is no longer used.</p>
<p>Use the densities of benzene and water in Binas table 11 to calculate whether the molar volume of these two liquids is the same under the same conditions, just as for gases.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>Molar volume of a liquid = volume of 1 mol = molar mass ÷ density. From Binas table 11 (at 298 K): benzene ρ ≈ 0.88 · 10<sup>3</sup> kg m<sup>−3</sup> = 0.88 g cm<sup>−3</sup>; water ρ ≈ 1.00 · 10<sup>3</sup> kg m<sup>−3</sup> = 1.00 g cm<sup>−3</sup> (check the exact values in her Binas edition).</p>
<p><span class="calc">benzene: M = 78.11 g mol⁻¹ → V_m = 78.11 ÷ 0.88 = 89 cm³ mol⁻¹
water:   M = 18.02 g mol⁻¹ → V_m = 18.02 ÷ 1.00 = 18.0 cm³ mol⁻¹</span></p>
<p>So <b>no</b>: the molar volume of benzene is about 5 times as large as that of water. Avogadro's law only works for gases. In a gas the molecules are far apart, so their own size doesn't matter. In a liquid the molecules touch each other, so bigger molecules take up more space.</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">C</span> 58</div>
<p>Compressed-air cylinders <span class="nl">persluchtflessen</span> used for diving contain an amount of air that has been pressed into the cylinder under high pressure, see figure 3.40. A 12 L compressed-air cylinder contains air at a pressure of 300 bar. The outside air has a pressure of only 1.00 bar.</p>
<p>At constant temperature, the product of pressure × volume has a constant value: p × V = constant.</p>
<p>a Calculate how many litres of air at 1.00 bar have been compressed into a 12 L cylinder at a pressure of 300 bar.</p>
<p>The amount of air a person breathes in each time depends on fitness and body weight. Assume here that a diver breathes in on average 800 mL of air with each breath, at a rate of 16 times per minute.</p>
<p>b Calculate how many hours you can use a compressed-air cylinder before it is empty.</p>
<p>Air consists almost entirely of nitrogen and oxygen in a volume ratio of 4 : 1. If you don't dive deep, the air comes out of the cylinder through the regulator <span class="nl">ademautomaat</span> at a pressure of 1.00 bar.</p>
<p>c Use your answer to part a to calculate how many grams of oxygen are in the compressed-air cylinder at T = 298 K.</p>
<p>Oxygen uptake also depends on fitness and body weight. Suppose that the diver's lungs take up on average 1200 mL of pure oxygen per minute.</p>
<p>d Calculate how many grams of oxygen are taken up by the lungs per minute.<br>
e Calculate how long the diver could theoretically last with one compressed-air cylinder.<br>
f Give a reason why this answer doesn't match your answer to part b.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a p<sub>1</sub> × V<sub>1</sub> = p<sub>2</sub> × V<sub>2</sub>: <span class="calc">300 bar × 12 L = 1.00 bar × V
V = 3600 L = 3.6 · 10³ L</span></p>
<p>b Air used per minute: <span class="calc">0.800 L × 16 = 12.8 L per minute
3600 L ÷ 12.8 L min⁻¹ = 281 min
281 min ÷ 60 = 4.7 h</span>(2 significant figures, from the 12 L.)</p>
<p>c Oxygen is 1 part in 5 (ratio 4 : 1): <span class="calc">V(O₂) = 3600 L ÷ 5 = 720 L (at 1.00 bar)
n = 720 dm³ ÷ 24.5 dm³ mol⁻¹ = 29.4 mol
m = 29.4 mol × 32.00 g mol⁻¹ = 940 g = 9.4 · 10² g</span>(V<sub>m</sub> = 24.5 dm<sup>3</sup> mol<sup>−1</sup> at 298 K and p<sub>0</sub>; 1.00 bar is close enough to p<sub>0</sub> = 1.013 bar.)</p>
<p>d <span class="calc">n = 1.200 dm³ ÷ 24.5 dm³ mol⁻¹ = 0.0490 mol per minute
m = 0.0490 × 32.00 = 1.57 g per minute</span></p>
<p>e <span class="calc">940 g ÷ 1.57 g min⁻¹ = 600 min = 10 h (1.0 · 10¹ h)</span>(Quick check: 720 L ÷ 1.200 L per minute = 600 min.)</p>
<p>f In part e you assume that <em>all</em> the oxygen in the cylinder is taken up by the lungs. In reality the lungs only take up a small part of the oxygen you breathe in: most of it is breathed out again, together with the nitrogen, and is lost as bubbles in the water. The cylinder empties at the rate you <em>breathe in</em> air (part b), not at the rate your body uses oxygen. So the real time is about 4.7 h (in fact even less, because some air always stays behind in the cylinder).</p></div></details></div>

<div class="exercise"><div class="qhead"><span class="lvl C">C</span> 59</div>
<p>To make the spirit cognac, white wine from the French Cognac region has to be distilled. While distilling wine, Reza obtained 1.00 g of alcohol, C<sub>2</sub>H<sub>6</sub>O. During the distillation, the temperature was kept at 80 °C. The molar volume under these conditions is 29.5 dm<sup>3</sup> mol<sup>−1</sup>.</p>
<p>a Look up the density of alcohol in your Binas (T = 293 K).<br>
b Calculate how many mL of liquid alcohol Reza obtained after cooling to 293 K.<br>
c Explain whether the amount of alcohol molecules in the distillate is smaller than, equal to or larger than the number of alcohol molecules that passed through the condenser.<br>
d Calculate how many mL of alcohol vapour passed through the condenser.</p>
<details class="answer"><summary>Show answer</summary><div>
<p>a Binas table 11, ethanol: ρ = 0.80 · 10<sup>3</sup> kg m<sup>−3</sup> = 0.80 g cm<sup>−3</sup> (more precisely 0.789; use the value in her Binas).</p>
<p>b <span class="calc">V = m ÷ ρ = 1.00 g ÷ 0.80 g cm⁻³ = 1.25 cm³ ≈ 1.3 mL</span>(With 0.789 g cm<sup>−3</sup>: 1.27 mL.)</p>
<p>c <b>Equal.</b> In the condenser the vapour only condenses (a phase change): the molecules stay the same molecules and none are lost. All the alcohol molecules that went through the condenser end up in the distillate.</p>
<p>d M(C<sub>2</sub>H<sub>6</sub>O) = 2 × 12.01 + 6 × 1.008 + 16.00 = 46.07 g mol<sup>−1</sup>. <span class="calc">n = 1.00 g ÷ 46.07 g mol⁻¹ = 0.02171 mol
V = 0.02171 mol × 29.5 dm³ mol⁻¹ = 0.640 dm³ = 640 mL (6.40 · 10² mL)</span>So 1.3 mL of liquid was once about 640 mL of vapour: about 500 times as much space.</p></div></details></div>

<p class="fig">Figure 3.40 – Divers have a special watch to keep track of how long they still have oxygen. (Photo: a diver in a wetsuit with gloves, looking at a large dive computer on the wrist.)</p>

<h2>Experiments <span class="nl">experimenten</span></h2>
<div class="text-box"><div class="box-title">3.8 Density of gases <span class="nl">dichtheid van gassen</span></div>
<p>How heavy are equal volumes of different gases?</p></div>
<div class="text-box"><div class="box-title">3.9 Carbon dioxide gas in soft drinks <span class="nl">koolstofdioxidegas in frisdrank</span></div>
<p>You determine the amount of carbon dioxide gas in a soft drink.</p>
<ul><li>Full instructions on Chemie Overal online.</li></ul>
<p><b>Practise with the Skills trainer "Molar volume"</b> <span class="nl">Vaardighedentrainer Molair volume</span>.</p></div>

<div class="note"><div class="box-title">Translator's note</div>
<p>The level letter in front of exercise 57 is partly cut off at the edge of the photo; it looks like a C. Section 3.5 has exercises 49 to 59 (the "You will learn" box says 49 t/m 59). No handwriting or circled numbers on this page. A finger at the right edge only covers the next page (the start of "Gemengde opgaven").</p></div>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Key idea:</b> one mole of any gas has the same volume at the same temperature and pressure (Avogadro's law). That volume is the <b>molar volume</b>: 22.4 dm<sup>3</sup> at 273 K and 24.5 dm<sup>3</sup> at 298 K (Binas 7A). So for gases you can go straight from litres to moles (÷ V<sub>m</sub>) and back (× V<sub>m</sub>), and then on to grams with the molar mass.</p>
<p><b>Common mistakes:</b></p>
<ul>
<li>Using the molar volume for liquids or solids. It only works for gases (exercise 57 shows why).</li>
<li>Mixing units: Binas gives V<sub>m</sub> in m<sup>3</sup> mol<sup>−1</sup> (24.5 · 10<sup>−3</sup>); in dm<sup>3</sup> that's 24.5. Remember 1 L = 1 dm<sup>3</sup> = 1000 mL = 1000 cm<sup>3</sup>, and 1 m<sup>3</sup> = 1000 dm<sup>3</sup>.</li>
<li>Choosing the wrong V<sub>m</sub>: 273 K (0 °C) → 22.4; 298 K (25 °C) → 24.5; otherwise use the value the question gives.</li>
<li>Thinking a heavier gas takes up more space. Same volume = same number of molecules, whatever the gas.</li>
</ul>
<p><b>Ask her:</b></p>
<ul>
<li>"Which contains more molecules: 1 L of helium or 1 L of CO<sub>2</sub>, both at room temperature?" (The same number. Avogadro's law.)</li>
<li>"How many litres is 2 mol of oxygen at 25 °C?" (2 × 24.5 = 49 L.)</li>
<li>"How do you get from 10 L of a gas to grams?" (Divide by the molar volume to get moles, then multiply by the molar mass.)</li>
<li>"What happens to the molar volume if you heat a gas?" (It gets bigger: the gas expands.)</li>
</ul></div>
`
});

window.PAGES.push({
  id: "p101", order: 101, book: 101, group: G3,
  title: "Chapter 3 – Overview of key terms",
  img: "images/p101.jpg",
  html: `
<h2>Overview of key terms <span class="nl">overzicht begrippen</span></h2>
<div class="note"><div class="box-title">Translator's note</div>
<p>Page 100 was not photographed. However, this page starts with the heading "Overzicht begrippen" and runs alphabetically from "Atoombinding" to "Waterstofbrug", so it may well be the complete list for chapter 3. If page 100 also has key terms, please send a photo of it. The left edge of the photo shows a bit of page 100 (the end of an exercise); that is not translated here.</p></div>

<table><tr><th>Dutch term</th><th>English</th><th>Definition (translated)</th></tr>
<tr><td>Atoombinding</td><td>atomic bond (covalent bond)</td><td>In molecular substances, an atomic bond or <b class="term">covalent bond</b> <span class="nl">covalente binding</span> forms when atoms share electrons with each other. The number of electrons an atom can share is called the <b class="term">covalence</b> <span class="nl">covalentie</span> of the atom. A bond between atoms with a difference in <b class="term">electronegativity</b> <span class="nl">elektronegativiteit</span> of ≤ 0.4 is a <b class="term">non-polar atomic bond</b> <span class="nl">apolaire atoombinding</span>. If the difference in electronegativity is &gt; 0.4, it is a <b class="term">polar atomic bond</b> <span class="nl">polaire atoombinding</span>.</td></tr>
<tr><td>Hydrofiel</td><td>hydrophilic ("water-loving")</td><td>Hydrophilic substances dissolve well in water. They also dissolve well in other hydrophilic liquids, but not in hydrophobic liquids.</td></tr>
<tr><td>Hydrofoob</td><td>hydrophobic ("water-fearing")</td><td>Hydrophobic substances do not dissolve (well) in water. They dissolve well in hydrophobic liquids, but not in hydrophilic liquids.</td></tr>
<tr><td>Indeling van stoffen</td><td>classification of substances</td><td>– <b class="term">metals</b> <span class="nl">metalen</span>, with a <b class="term">metal lattice</b> <span class="nl">metaalrooster</span>. The bond between the atoms is called the <b class="term">metallic bond</b> <span class="nl">metaalbinding</span>.<br>
– <b class="term">salts</b> <span class="nl">zouten</span>, with an <b class="term">ionic lattice</b> <span class="nl">ionrooster</span>. The bond between the ions is called the <b class="term">ionic bond</b> <span class="nl">ionbinding</span>.<br>
– <b class="term">molecular substances</b> <span class="nl">moleculaire stoffen</span>, with a <b class="term">molecular lattice</b> <span class="nl">molecuulrooster</span>. The bond between the molecules is the <b class="term">van der Waals bond</b> <span class="nl">vanderwaalsbinding</span>. The bond inside a molecule is the atomic bond.</td></tr>
<tr><td>Legering</td><td>alloy</td><td>An alloy is a mixture of metals.</td></tr>
<tr><td>Mesoniveau</td><td>meso level</td><td>The meso level covers the structures between the micro level and the macro level. You use the meso level to explain properties of substances from the way the particles of the micro level are arranged into larger structures.</td></tr>
<tr><td>Molair volume (V<sub>m</sub>)</td><td>molar volume</td><td>The molar volume is the volume that one mole of gas has at a certain temperature and pressure.</td></tr>
<tr><td>Oplosvergelijking</td><td>dissolving equation</td><td>You can show the dissolving of substances in a <b class="term">dissolving equation</b> <span class="nl">oplosvergelijking</span>. For molecular substances, the same formula appears before and after the arrow; only the state symbol changes. When dissolving in water, it becomes (aq).</td></tr>
<tr><td>Partiële lading</td><td>partial charge</td><td>In polar atomic bonds, the atom with the greatest electronegativity is δ− and the one with the smallest electronegativity is δ+. This is called the partial charge.</td></tr>
<tr><td>Polair molecuul</td><td>polar molecule</td><td>Molecules that have partial charges and a charge distribution within the molecule are <b class="term">polar</b> <span class="nl">polair</span>. They are also called <b class="term">dipole molecules</b> <span class="nl">dipoolmoleculen</span>. Dipole molecules can form <b class="term">dipole–dipole bonds</b> <span class="nl">dipool-dipoolbindingen</span> with each other.</td></tr>
<tr><td>Structuurformule</td><td>structural formula</td><td>The structural formula of a molecule shows how the atoms in that molecule are connected.</td></tr>
<tr><td>Vanderwaalsbinding</td><td>van der Waals bond</td><td>The van der Waals bond is the bond between molecules in solid and liquid molecular substances. The strength of this bond depends on the molecular mass and the shape of the molecules. The van der Waals bond is also called the <b class="term">molecular bond</b> <span class="nl">molecuulbinding</span>.</td></tr>
<tr><td>Waterstofbrug</td><td>hydrogen bond</td><td>The hydrogen bond is a bond between molecules that contain at least one OH and/or NH group.</td></tr></table>

<p class="margin-note">Practise with the Key-terms trainer <span class="nl">Begrippentrainer</span></p>

<div class="parent"><div class="box-title">For the parent</div>
<p><b>Use this list as a self-test before the chapter test.</b> Read out a Dutch term from the left column (for example "waterstofbrug" or "molair volume") and ask her to explain it in her own words; then check against the English definition. Terms she can't explain are the ones to revise.</p>
<p><b>Watch out for:</b> mixing up bonds <em>inside</em> molecules (atomic/covalent bond) with bonds <em>between</em> molecules (van der Waals bond, dipole–dipole bond, hydrogen bond).</p></div>
`
});
