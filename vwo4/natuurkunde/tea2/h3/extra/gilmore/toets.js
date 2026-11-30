// Oefentoets H3.1–3.3: vragen + spelmotor
// type 'num': ans = juiste waarde, unit = eenheid; type 'mc': opts + ans (index)
const Q = [
 {par:'3.1',type:'mc',q:'Welke kracht wijst op een helling <b>altijd verticaal omlaag</b>?',opts:['Normaalkracht','Zwaartekracht','Schuifwrijvingskracht','Spankracht'],ans:1,
  hint:'Deze kracht wijst altijd naar het middelpunt van de aarde.',
  uitw:'De zwaartekracht F<sub>z</sub> begint in het zwaartepunt en wijst altijd verticaal omlaag, ook op een helling. De normaalkracht staat loodrecht op de helling; de wrijving werkt langs de helling.'},
 {par:'3.1',type:'num',q:'De krachtenschaal is 1,0 cm ≙ 250 N. Een krachtpijl is 3,6 cm lang. Bepaal de grootte van de kracht.',ans:900,unit:'N',
  hint:'Lengte × aantal newton per centimeter.',
  uitw:'F = 3,6 × 250 = 900 N → <b>9,0·10² N</b> (2 significante cijfers).'},
 {par:'3.1',type:'num',q:'Rory\'s etui heeft een massa van 350 g. Bereken de zwaartekracht op het etui.',ans:3.43,unit:'N',
  hint:'Eerst gram omrekenen naar kilogram. g = 9,81 m s⁻².',
  uitw:'m = 350 g = 0,350 kg<br>F<sub>z</sub> = m · g = 0,350 × 9,81 = 3,43 N → <b>3,43 N</b>'},
 {par:'3.1',type:'num',q:'Kirk test een veer voor zijn nieuwste bijbaan. Een blokje van 250 g hangt stil aan de veer. De veer is 8,0 cm uitgerekt. Bereken de veerconstante C.',ans:30.66,unit:'N m⁻¹',
  hint:'Stilhangen → F<sub>v</sub> = F<sub>z</sub>. Daarna F<sub>v</sub> = C · u met u in meter.',
  uitw:'F<sub>z</sub> = 0,250 × 9,81 = 2,4525 N<br>Blokje hangt stil → F<sub>v</sub> = F<sub>z</sub> = 2,4525 N<br>u = 8,0 cm = 0,080 m<br>C = F<sub>v</sub> / u = 2,4525 / 0,080 = 30,66 → <b>31 N m⁻¹</b>'},
 {par:'3.1',type:'num',q:'Een veer met C = 45 N m⁻¹ wordt uitgerekt met een kracht van 1,8 N. Bereken de uitrekking <b>in cm</b>.',ans:4.0,unit:'cm',
  hint:'u = F<sub>v</sub> / C geeft meters. Reken daarna om naar cm.',
  uitw:'u = F<sub>v</sub> / C = 1,8 / 45 = 0,040 m = <b>4,0 cm</b>'},
 {par:'3.1',type:'mc',q:'Luke\'s kist met koffiebonen gaat pas schuiven bij een duwkracht van 450 N. Lorelai duwt met 200 N en de kist blijft staan. Hoe groot is de schuifwrijvingskracht?',opts:['0 N','200 N','250 N','450 N'],ans:1,
  hint:'Bij stilstand is de wrijving precies even groot als de duwkracht.',
  uitw:'De kist staat stil, dus F<sub>w,s</sub> = F<sub>duw</sub> = <b>200 N</b> (tegengesteld gericht). 450 N is alleen de <i>maximale</i> wrijving.'},
 {par:'3.1',type:'num',q:'Een kist koffiebonen van 40 kg staat op de horizontale vloer van Luke\'s Diner. f = 0,30. Bereken de maximale schuifwrijvingskracht.',ans:117.7,unit:'N',
  hint:'Horizontaal → F<sub>n</sub> = F<sub>z</sub> = m · g. Daarna F<sub>w,s,max</sub> = f · F<sub>n</sub>.',
  uitw:'F<sub>n</sub> = F<sub>z</sub> = 40 × 9,81 = 392,4 N<br>F<sub>w,s,max</sub> = f · F<sub>n</sub> = 0,30 × 392,4 = 117,7 N → <b>1,2·10² N</b>'},
 {par:'3.1',type:'num',q:'Kirk rijdt op zijn scooter door Stars Hollow met 54 km/h. A = 0,40 m², C<sub>w</sub> = 0,80, ρ = 1,293 kg m⁻³. Bereken de luchtweerstandskracht.',ans:46.55,unit:'N',
  hint:'Eerst km/h ÷ 3,6. Vergeet het kwadraat van v niet.',
  uitw:'v = 54 / 3,6 = 15 m/s<br>F<sub>w,l</sub> = ½ · ρ · C<sub>w</sub> · A · v² = 0,5 × 1,293 × 0,80 × 0,40 × 15² = 46,55 N → <b>47 N</b>'},
 {par:'3.2',type:'num',q:'Op het stadsfeest trekt team Luke met 620 N naar links en team Kirk met 480 N naar rechts. Bereken de grootte van de resulterende kracht op het touw.',ans:140,unit:'N',
  hint:'Tegengestelde richting → aftrekken.',
  uitw:'Werklijnen vallen samen, richtingen tegengesteld:<br>F<sub>res</sub> = 620 − 480 = <b>140 N naar links</b> (richting van de grootste kracht).'},
 {par:'3.2',type:'num',q:'Paul Anka trekt met 24 N aan zijn riem, een andere hond met 32 N. De riemen staan loodrecht op elkaar. Bereken de resulterende kracht.',ans:40,unit:'N',
  hint:'Rechte hoek → Pythagoras.',
  uitw:'F<sub>res</sub>² = 24² + 32² = 576 + 1024 = 1600<br>F<sub>res</sub> = √1600 = <b>40 N</b>'},
 {par:'3.2',type:'num',q:'Zelfde situatie (24 N ⊥ 32 N). Bereken de hoek tussen F<sub>res</sub> en de kracht van 32 N.',ans:36.87,unit:'°',
  hint:'De 24 N ligt tegenover de hoek, de 32 N ligt eraan. Welke goniometrische verhouding?',
  uitw:'tan α = overstaand / aanliggend = 24 / 32 = 0,75<br>α = tan⁻¹(0,75) = 36,87° → <b>37°</b>'},
 {par:'3.2',type:'mc',q:'Twee krachten van 8 N en 5 N maken een hoek met elkaar (niet 0° en niet 180°). Welke resulterende kracht is mogelijk?',opts:['2 N','10 N','14 N','15 N'],ans:1,
  hint:'De resultante zit altijd tussen het verschil en de som van de krachten.',
  uitw:'Kleinst mogelijk (180°): 8 − 5 = 3 N. Grootst mogelijk (0°): 8 + 5 = 13 N. Alleen <b>10 N</b> ligt daartussen.'},
 {par:'3.2',type:'mc',img:'fig29-bord',q:'Het bord van Luke\'s Diner hangt aan twee touwen die elk schuin omhoog lopen met spankracht 1,6 N. Wat geldt voor de resulterende kracht van de touwen?',opts:['Precies 3,2 N','Kleiner dan 3,2 N','Groter dan 3,2 N','0 N'],ans:1,
  hint:'De touwen trekken voor een deel opzij. Wat gebeurt er met die delen?',
  uitw:'De horizontale delen van de spankrachten heffen elkaar op. Alleen de verticale delen tellen op, dus F<sub>res</sub> is <b>kleiner dan 1,6 + 1,6 = 3,2 N</b>. (Krachten onder een hoek mag je niet zomaar optellen.)'},
 {par:'3.3',type:'num',q:'Rory trekt met 250 N aan een slee met kerstbomen. Het touw maakt 35° met de horizontaal. Bereken de horizontale component F<sub>trek,hor</sub>.',ans:204.8,unit:'N',
  hint:'De horizontale component ligt áán de hoek van 35°.',
  uitw:'cos(35°) = F<sub>trek,hor</sub> / F<sub>trek</sub><br>F<sub>trek,hor</sub> = 250 × cos(35°) = 204,8 N → <b>2,0·10² N</b>'},
 {par:'3.3',type:'num',q:'Zelfde slee (250 N onder 35°). Bereken de verticale component F<sub>trek,vert</sub>.',ans:143.4,unit:'N',
  hint:'De verticale component ligt tegenover de hoek.',
  uitw:'sin(35°) = F<sub>trek,vert</sub> / F<sub>trek</sub><br>F<sub>trek,vert</sub> = 250 × sin(35°) = 143,4 N → <b>1,4·10² N</b>'},
 {par:'3.3',type:'num',q:'Sookie\'s taartendoos van 12 kg staat op een laadplank met een helling van 30°. Bereken de component van de zwaartekracht <b>evenwijdig</b> aan de helling, F<sub>z,//</sub>.',ans:58.86,unit:'N',
  hint:'F<sub>z,//</sub> = F<sub>z</sub> · sin α. Controle: bij α = 0° moet het 0 zijn.',
  uitw:'F<sub>z</sub> = 12 × 9,81 = 117,72 N<br>F<sub>z,//</sub> = F<sub>z</sub> · sin(30°) = 117,72 × 0,500 = 58,86 N → <b>59 N</b>'},
 {par:'3.3',type:'num',q:'Zelfde doos (12 kg, helling 30°). Bereken de component <b>loodrecht</b> op de helling, F<sub>z,⊥</sub>.',ans:101.95,unit:'N',
  hint:'De hoek tussen F<sub>z</sub> en F<sub>z,⊥</sub> is gelijk aan de hellingshoek.',
  uitw:'F<sub>z,⊥</sub> = F<sub>z</sub> · cos(30°) = 117,72 × 0,866 = 101,95 N → <b>1,0·10² N</b> (dit is ook de grootte van F<sub>n</sub>)'},
 {par:'3.3',type:'num',q:'Op een helling van 20° is de component van de zwaartekracht langs de helling 150 N. Bereken de massa van het voorwerp.',ans:44.71,unit:'kg',
  hint:'Werk terug: F<sub>z</sub> = F<sub>z,//</sub> / sin α, daarna m = F<sub>z</sub> / g.',
  uitw:'sin(20°) = F<sub>z,//</sub> / F<sub>z</sub> → F<sub>z</sub> = 150 / sin(20°) = 150 / 0,3420 = 438,6 N<br>m = F<sub>z</sub> / g = 438,6 / 9,81 = 44,7 kg → <b>45 kg</b>'}
];

(function(){
  const $=id=>document.getElementById(id);
  let i, lives, pts, combo, maxPts, tries, hintUsed, t0, tick, wrongs, log;
  function parse(s){
    s=s.trim().replace(/\s/g,'').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g,c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).replace(/,/g,'.').replace(/[·x×*]10\^?/i,'e').replace(/[^0-9.eE+-]/g,'');
    return s===''?NaN:parseFloat(s);
  }
  function hearts(){ $('hearts').textContent='❤️'.repeat(lives)+'🖤'.repeat(3-lives); }
  function hud(){ hearts(); $('qnr').textContent=i+1; $('qtot').textContent=Q.length; $('pts').textContent=pts;
    $('combo').textContent=combo>=2?`🔥 Combo ×${combo}`:''; }
  function start(){
    i=0; lives=3; pts=0; combo=0; wrongs=0; log=[]; maxPts=Q.length*10;
    $('toetsIntro').style.display='none'; $('toetsResult').style.display='none'; $('toetsGame').style.display='block';
    t0=Date.now(); clearInterval(tick); tick=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000); $('timer').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');},1000);
    show();
  }
  function show(){
    tries=0; hintUsed=false; hud();
    const q=Q[i];
    let inp = q.type==='mc'
      ? `<div class="opts">${q.opts.map((o,k)=>`<button data-k="${k}">${o}</button>`).join('')}</div>`
      : `<p><input type="text" id="ans" placeholder="antwoord" autocomplete="off"> ${q.unit} <button class="btn primary" id="check">Controleer</button></p>`;
    $('tq').innerHTML=`<div class="meta">Paragraaf ${q.par} · ${q.type==='mc'?'meerkeuze':'rekenvraag'} · 10 punten</div>
      <h3>Vraag ${i+1}</h3><p>${q.q}</p>${q.img?`<div class="figrow"><figure class="bookfig" style="max-width:420px"><img src="img/${q.img}.jpg" alt=""></figure></div>`:''}${inp}
      <p><button class="btn" id="hint">💡 Hint (−5 punten)</button></p>
      <div class="fb" id="tfb"></div><div class="uitw" id="uitw"><b>Uitwerking</b><br>${q.uitw}</div>
      <p><button class="btn" id="readq">🔊 Lees voor</button> <button class="btn primary" id="nextq" style="display:none">Volgende vraag ▶</button></p>`;
    $('hint').onclick=()=>{ if(!hintUsed){ hintUsed=true; $('tfb').innerHTML='💡 '+q.hint; $('hint').disabled=true; } };
    $('nextq').onclick=()=>{ i++; i<Q.length?show():finish(); };
    $('readq').onclick=()=>VO.play([['paris','Vraag '+(i+1)+'. '+VO.textOf($('tq').querySelector('h3+p'))]]);
    if(VO.on) VO.play([['paris','Vraag '+(i+1)+'. '+VO.textOf($('tq').querySelector('h3+p'))]]);
    if(q.type==='mc') $('tq').querySelectorAll('.opts button').forEach(b=>b.onclick=()=>answer(+b.dataset.k===q.ans,b));
    else { $('check').onclick=()=>{ const v=parse($('ans').value); if(isNaN(v)){ $('tfb').innerHTML='Typ een getal.'; return; }
        answer(Math.abs(v-q.ans)<=Math.abs(q.ans)*0.03); };
      $('ans').addEventListener('keydown',e=>{ if(e.key==='Enter') $('check').click(); }); $('ans').focus(); }
  }
  function lock(){ $('tq').querySelectorAll('.opts button,#check,#hint').forEach(b=>b.disabled=true); $('uitw').classList.add('show'); $('nextq').style.display='inline-block'; }
  function answer(ok,btn){
    tries++;
    if(ok){
      let p=10; if(hintUsed) p-=5; if(tries>1) p=Math.min(p,5);
      pts+=p; combo++; rec(true,p); if(btn) btn.classList.add('right');
      $('tfb').innerHTML=`✅ Goed! +${p} punten`+(combo>=3?` 🔥 ${combo} op rij!`:'');
      Game.addXP(5+Math.min(combo,5)*2);
      if(VO.on) VO.play([VO.pick(VO.REACT.toetsRight)]);
      lock();
    } else {
      combo=0; lives--; wrongs++; if(btn){ btn.classList.add('wrong'); btn.disabled=true; }
      hud();
      if(VO.on) VO.play([VO.pick(VO.REACT.toetsWrong)]);
      if(lives<=0){ rec(false,0); $('tfb').innerHTML='💀 Geen levens meer…'; lock(); $('nextq').textContent='Bekijk resultaat ▶'; $('nextq').onclick=()=>finish(true); return; }
      if(tries===1){ $('tfb').innerHTML='❌ Helaas, je verliest een leven. Eén herkansing (max. 5 punten)!'+(hintUsed?'':' Gebruik eventueel de hint.'); }
      else { rec(false,0); $('tfb').innerHTML='❌ Nog steeds niet goed. Bekijk de uitwerking goed.'; lock(); }
    }
    hud();
  }
  function rec(ok,p){ log.push({nr:i+1,par:Q[i].par,ok,points:p,tries,hint:hintUsed,q:Q[i].q.replace(/<[^>]+>/g,'').slice(0,140)}); }
  function finish(dead){
    clearInterval(tick);
    $('toetsGame').style.display='none';
    const cijfer=Math.max(1,Math.round((1+9*pts/maxPts)*10)/10);
    const perfect=pts===maxPts;
    if(window.Track) Track.attempt({test:'gilmore-toets',score:pts,max:maxPts,grade:cijfer,correct:log.filter(x=>x.ok).length,total:Q.length,duration:Math.round((Date.now()-t0)/1000),details:{gameOver:!!dead,answered:log.length,livesLeft:lives,questions:log}});
    if(!dead && cijfer>=5.5) Game.badge('btoets');
    if(perfect) Game.badge('bperfect');
    Game.addXP(Math.round(pts/2));
    const msg=dead?'💀 Geen levens meer. Paris schudt haar hoofd. Lees de uitwerkingen in "Rekenvoorbeelden" en probeer opnieuw.'
      : perfect?'💎 FOUTLOOS! Zelfs Paris is onder de indruk.'
      : cijfer>=8?'🏆 Geweldig! Lorelai trakteert op koffie bij Luke.': cijfer>=5.5?'👍 Voldoende! Oefen de vragen die fout gingen nog eens.':'💪 Nog even oefenen. Kijk de labs en rekenvoorbeelden nog een keer door.';
    $('toetsResult').innerHTML=`<div>Jouw cijfer</div><div class="grade">${cijfer.toFixed(1).replace('.',',')}</div>
      <p>${pts} van ${maxPts} punten · ${wrongs} fout(en) · tijd ${$('timer').textContent}${dead?` · gestopt bij vraag ${i+1}`:''}</p>
      <p>${msg}</p><button class="btn primary" id="again">🔁 Opnieuw</button>`;
    $('toetsResult').style.display='block';
    if(VO.on) VO.play([['paris','Je cijfer is '+cijfer.toFixed(1).replace('.',',')+'.'], (!dead&&cijfer>=5.5)?VO.REACT.resultGood:VO.REACT.resultBad]);
    $('again').onclick=start;
  }
  document.addEventListener('DOMContentLoaded',()=>{ $('startToets').onclick=start; });
})();
