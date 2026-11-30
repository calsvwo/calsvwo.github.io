// Labs voor 3.2 Binding in moleculen (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,bind,used}=K;
  const f1=x=>x.toFixed(1).replace('.',',');

  // 1. Elektronegativiteit-lab
  const EN={H:2.1,C:2.5,N:3.0,O:3.4,F:4.0,S:2.6,Cl:3.2,Br:3.0};
  const COL={H:'#e2e8f0',C:'#94a3b8',N:'#38bdf8',O:'#ef4444',F:'#a3e635',S:'#f59e0b',Cl:'#22c55e',Br:'#b45309'};
  const RAD={H:24,C:32,N:31,O:30,F:28,S:38,Cl:38,Br:42};
  function enLab(){
    bind(['enA','enB'],()=>{
      const a=$('enA').value, b=$('enB').value, ea=EN[a], eb=EN[b];
      const d=Math.round(Math.abs(ea-eb)*10)/10, polair=d>0.4;
      const xa=110, xb=310, y=100;
      // elektronenpaar schuift naar het atoom met de hoogste elektronegativiteit
      const shift=Math.max(-1,Math.min(1,(eb-ea)/2))*70, ex=210+shift;
      const neg = ea===eb ? '' : (ea>eb ? a : b);
      const dl=(x,s,c)=>`<text x="${x}" y="${y-RAD.Br-14}" text-anchor="middle" fill="${c}" font-size="20" font-weight="700">${s}</text>`;
      let delta='';
      if(polair){ delta = (ea>eb ? dl(xa,'δ−','#f472b6')+dl(xb,'δ+','#38bdf8') : dl(xa,'δ+','#38bdf8')+dl(xb,'δ−','#f472b6')); }
      $('p32enSvg').innerHTML=`<line x1="${xa}" y1="${y}" x2="${xb}" y2="${y}" stroke="#475569" stroke-width="10"/>
        <circle cx="${xa}" cy="${y}" r="${RAD[a]}" fill="${COL[a]}" opacity=".9"/>
        <circle cx="${xb}" cy="${y}" r="${RAD[b]}" fill="${COL[b]}" opacity=".9"/>
        <text x="${xa}" y="${y+7}" text-anchor="middle" font-size="20" font-weight="700" fill="#0b1222">${a}</text>
        <text x="${xb}" y="${y+7}" text-anchor="middle" font-size="20" font-weight="700" fill="#0b1222">${b}</text>
        <circle cx="${ex-7}" cy="${y}" r="6" fill="#fde047"/><circle cx="${ex+7}" cy="${y}" r="6" fill="#fde047"/>
        <text x="${ex}" y="${y+30}" text-anchor="middle" fill="#fde047" font-size="12">elektronenpaar</text>
        ${delta}
        <text x="${xa}" y="${y+70}" text-anchor="middle" fill="#e2e8f0" font-size="14">EN = ${f1(ea)}</text>
        <text x="${xb}" y="${y+70}" text-anchor="middle" fill="#e2e8f0" font-size="14">EN = ${f1(eb)}</text>
        <text x="210" y="190" text-anchor="middle" fill="${polair?'#f472b6':'#22c55e'}" font-size="16" font-weight="700">${polair?'polaire atoombinding':'apolaire atoombinding'}</text>`;
      const hi=Math.max(ea,eb), lo=Math.min(ea,eb);
      $('p32enOut').textContent=`${a}–${b}: verschil = ${f1(hi)} − ${f1(lo)} = ${f1(d)}\n`+
        (polair?`${f1(d)} > 0,4 → POLAIR. ${neg} heeft de hoogste elektronegativiteit en wordt δ−.`:
        (d===0.4?`0,4 ≤ 0,4 → APOLAIR (precies 0,4 telt nog als apolair!)`:
         `${f1(d)} ≤ 0,4 → APOLAIR. Het elektronenpaar zit (bijna) in het midden.`));
      used('p32-en');
    });
  }

  // 2. Naamgever-lab
  const NAAM={H:'waterstof',C:'koolstof',N:'stikstof',P:'fosfor',S:'zwavel',Si:'silicium',Cl:'chloor',Br:'broom',I:'jood'};
  const ACHTER={O:'oxide',S:'sulfide',F:'fluoride',Cl:'chloride',Br:'bromide',I:'jodide'};
  const TEL=['','mono','di','tri','tetra','penta','hexa'];
  function naamLab(){
    bind(['nmA','nmi','nmB','nmj'],()=>{
      const A=$('nmA').value, i=+$('nmi').value, B=$('nmB').value, j=+$('nmj').value;
      const sub=n=>n>1?String(n).replace(/\d/g,c=>'₀₁₂₃₄₅₆₇₈₉'[c]):'';
      const formule=A+sub(i)+B+sub(j);
      const t1 = i===1 ? '' : TEL[i];
      let t2 = TEL[j], suf = ACHTER[B];
      // spelling zoals in het boek: mono-oxide, tri-jodide
      let deel2 = t2+suf;
      if(t2==='mono' && suf==='oxide') deel2='mono-oxide';
      if(t2==='tri' && suf==='jodide') deel2='tri-jodide';
      const naam = t1+NAAM[A]+deel2;
      let uitleg = `Telwoord 1: index ${i} → ${i===1?'mono, maar aan het begin weglaten':TEL[i]}\n`+
        `Atoomsoort 1: ${A} = ${NAAM[A]}\n`+
        `Telwoord 2: index ${j} → ${TEL[j]}\n`+
        `Achtervoegsel: ${B} → ${suf}\n`+
        `Formule ${formule}  →  naam: ${naam}`;
      if(A===B) uitleg='Kies twee verschillende atoomsoorten.';
      $('p32nmOut').textContent=uitleg;
      used('p32-naam');
    });
  }

  document.addEventListener('DOMContentLoaded',()=>{
    if($('p32enSvg')) enLab();
    if($('p32nmOut')) naamLab();
  });
})();
