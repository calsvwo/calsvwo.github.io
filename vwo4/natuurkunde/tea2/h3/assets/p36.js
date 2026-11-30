// Labs voor 3.6 De derde wet van Newton (gebruikt window.LabKit uit labs.js)
(function(){
  const {$,r,arrow,dashed,bind,used}=window.LabKit;
  const G=9.81;
  const sci=x=>{ if(x===0) return '0'; const e=Math.floor(Math.log10(Math.abs(x))); if(e>=-2&&e<4) return r(x,2); return r(x/Math.pow(10,e),2)+'·10^'+e; };
  const sup=s=>s.replace(/\^(-?\d+)/,(m,e)=>e.split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'['0123456789'.indexOf(c)]||'⁻').join(''));
  const emo=m=>m<5?'🧱':m<300?'🧍':m<1e4?'🚗':m<1e7?'🚢':m<1e20?'⛰️':'🌍';

  // 1. Wisselwerking-lab: even grote krachten, verschillende versnellingen
  function wwLab(){
    if(!$('k36Svg')) return;
    bind(['k36F','k36mA','k36mB'],()=>{
      const F=+$('k36F').value, mA=+$('k36mA').value, mB=Math.pow(10,+$('k36mB').value/10);
      const aA=F/mA, aB=F/mB;
      $('k36Fo').textContent=F; $('k36mAo').textContent=mA; $('k36mBo').textContent=sup(sci(mB));
      const L=F*0.38, ka=12, la=x=>Math.min(x*ka,170);
      $('k36Svg').innerHTML=`<rect x="0" y="200" width="420" height="20" fill="#475569"/>
        <text x="150" y="198" font-size="64" text-anchor="middle">${emo(mA)}</text>
        <text x="270" y="198" font-size="64" text-anchor="middle">${emo(mB)}</text>
        <text x="150" y="40" fill="#38bdf8" text-anchor="middle" font-weight="700">A: ${mA} kg</text>
        <text x="270" y="40" fill="#f472b6" text-anchor="middle" font-weight="700">B: ${sup(sci(mB))} kg</text>
        ${dashed(210,50,210,200)}
        <circle cx="210" cy="125" r="5" fill="#fff"/>
        ${arrow(210,115,210-L,115,'#f472b6','F_BA')}
        ${arrow(210,135,210+L,135,'#38bdf8','F_AB')}
        ${arrow(150,70,150-la(aA),70,'#22c55e',aA*ka>=2?'a_A':'')}
        ${aB*ka>=2?arrow(270,70,270+la(aB),70,'#22c55e','a_B'):`<text x="282" y="75" fill="#22c55e" font-size="13">a ≈ 0</text>`}`;
      $('k36Out').textContent=`Derde wet: F_AB = F_BA = ${F} N (even groot, tegengesteld)\n`+
        `A: a = F / m = ${F} / ${mA} = ${r(aA,3)} m s⁻²\n`+
        `B: a = F / m = ${F} / ${sup(sci(mB))} = ${sup(sci(aB))} m s⁻²\n`+
        (mB>1e20?'🌍 B is (bijna) zo zwaar als de aarde: van de beweging van B merk je niets!':
         Math.abs(mA-mB)<0.5?'Gelijke massa’s → gelijke versnellingen.':'Zelfde kracht, maar het lichtere voorwerp krijgt de grootste versnelling.');
      used('p36-ww');
    });
  }

  // 2. Lift-lab: weegschaal in een lift
  function liftLab(){
    if(!$('liftSvg')) return;
    document.querySelectorAll('[data-lifta]').forEach(b=>b.addEventListener('click',()=>{
      $('k36a').value=b.dataset.lifta; $('k36a').dispatchEvent(new Event('input'));
    }));
    bind(['k36m','k36a'],()=>{
      const m=+$('k36m').value, a=+$('k36a').value/100, Fz=m*G, Fn=Math.max(m*(G+a),0);
      $('k36mo').textContent=m; $('k36ao').textContent=r(a,3).replace(/^0$/,'0');
      const k=0.105, cx=200;
      const kg=Fn/G;
      let txt;
      if(Math.abs(a)<0.005) txt='a = 0: lift staat stil of gaat met constante snelheid → F_gew = F_z';
      else if(a<=-9.8) txt='a = −g: vrije val (kabel gebroken) → geen normaalkracht, je bent GEWICHTLOOS';
      else if(a>0) txt='a omhoog: lift trekt op naar boven óf remt af op weg naar beneden → F_gew > F_z ("zwaarder")';
      else txt='a omlaag: lift remt af bij aankomst boven óf trekt op naar beneden → F_gew < F_z ("lichter")';
      $('liftSvg').innerHTML=`<rect x="110" y="20" width="180" height="410" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
        <line x1="200" y1="0" x2="200" y2="20" stroke="#94a3b8" stroke-width="3" ${a<=-9.8?'stroke-dasharray="3 6"':''}/>
        <rect x="160" y="196" width="80" height="12" rx="3" fill="#e2e8f0"/>
        <text x="200" y="190" font-size="70" text-anchor="middle">🧍</text>
        <circle cx="${cx}" cy="150" r="4" fill="#fff"/>
        ${arrow(cx-34,196,cx-34,196-Fn*k,'#22c55e','F_n')}
        ${arrow(cx,150,cx,150+Fz*k,'#ef4444','F_z')}
        ${arrow(cx+34,208,cx+34,208+Fn*k,'#38bdf8','F_gew')}
        ${Math.abs(a)>=0.005?arrow(330,150,330,150-Math.max(-60,Math.min(60,a*8)),'#f59e0b','a'):''}
        <rect x="10" y="30" width="90" height="46" rx="8" fill="#0f172a" stroke="#f59e0b"/>
        <text x="55" y="50" fill="#f59e0b" font-size="12" text-anchor="middle">weegschaal</text>
        <text x="55" y="68" fill="#f59e0b" font-size="15" text-anchor="middle" font-weight="700">${r(kg,3)} kg</text>`;
      $('liftOut').textContent=`F_z = m·g = ${m} × 9,81 = ${r(Fz,3)} N (verandert nooit)\n`+
        `F_res = F_n − F_z = m·a → F_n = m·(g + a) = ${m} × (9,81 + ${r(a,3)}) = ${r(Fn,3)} N\n`+
        `Derde wet: F_gew = F_n = ${r(Fn,3)} N → de weegschaal toont ${r(Fn,3)} / 9,81 = ${r(kg,3)} kg\n${txt}`;
      used('p36-lift');
    });
  }

  // 3. Magneten-lab (opgave 46)
  function magLab(){
    if(!$('magSvg')) return;
    bind(['k36m1','k36m2'],()=>{
      const m1=+$('k36m1').value/1000, m2=+$('k36m2').value/1000, F1=m1*G, F2=m2*G, Fn=F1+F2, k=110;
      $('k36m1o').textContent=$('k36m1').value; $('k36m2o').textContent=$('k36m2').value;
      $('magSvg').innerHTML=`<rect x="60" y="240" width="300" height="22" rx="6" fill="#64748b"/>
        <rect x="205" y="40" width="10" height="200" fill="#94a3b8"/>
        <rect x="160" y="200" width="100" height="40" rx="6" fill="#f472b6"/><text x="210" y="225" text-anchor="middle" fill="#0f172a" font-weight="700">2</text>
        <rect x="160" y="100" width="100" height="40" rx="6" fill="#38bdf8"/><text x="210" y="125" text-anchor="middle" fill="#0f172a" font-weight="700">1</text>
        <text x="215" y="170" fill="#94a3b8" font-size="12">zwevend</text>
        ${arrow(150,120,150,120+F1*k,'#ef4444','F_z,1')}
        ${arrow(130,140,130,140-F1*k,'#22c55e','F_21')}
        ${arrow(275,220,275,220+F2*k,'#ef4444','F_z,2')}
        ${arrow(300,200,300,200+F1*k,'#f59e0b','F_12')}
        ${arrow(330,240,330,240-Fn*k,'#22c55e','F_n')}
        <text x="20" y="330" fill="#38bdf8" font-size="12">(F_gew,2 van magneet 2 op de voet: niet getekend)</text>`;
      $('magOut').textContent=`Magneet 1 zweeft (1e wet): F_21 = F_z,1 = ${m1.toFixed(3).replace(".",",")} × 9,81 = ${r(F1,3)} N\n`+
        `3e wet: F_12 = −F_21, magneet 1 duwt magneet 2 omlaag met ${r(F1,3)} N\n`+
        `Magneet 2 in rust: F_n = F_z,2 + F_12 = ${r(F2,3)} + ${r(F1,3)} = ${r(Fn,3)} N\n`+
        `3e wet: F_gew,2 = F_n = (m₁ + m₂)·g = ${r(Fn,3)} N`;
      used('p36-mag');
    });
  }
  wwLab(); liftLab(); magLab();
})();
