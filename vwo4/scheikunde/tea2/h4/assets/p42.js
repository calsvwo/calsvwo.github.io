// Labs voor 4.2 Zouten en water (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,r,bind,used}=K;

  // ---------- 1. Oplos-lab: verhoudingsformule, oplos- en indampvergelijking ----------
  // f = formule zonder lading, c = lading, s = samengesteld ion, n = naam, col = kleur in de tekening
  const POS={
    Na:{f:'Na',c:1,n:'natrium'}, K:{f:'K',c:1,n:'kalium'}, NH4:{f:'NH<sub>4</sub>',c:1,s:1,n:'ammonium'},
    Ag:{f:'Ag',c:1,n:'zilver'}, Mg:{f:'Mg',c:2,n:'magnesium'}, Ca:{f:'Ca',c:2,n:'calcium'},
    Ba:{f:'Ba',c:2,n:'barium'}, Cu:{f:'Cu',c:2,n:'koper(II)'}, Zn:{f:'Zn',c:2,n:'zink'},
    Pb:{f:'Pb',c:2,n:'lood(II)'}, Al:{f:'Al',c:3,n:'aluminium'}, Fe:{f:'Fe',c:3,n:'ijzer(III)'}
  };
  const NEG={
    Cl:{f:'Cl',c:1,n:'chloride'}, Br:{f:'Br',c:1,n:'bromide'}, I:{f:'I',c:1,n:'jodide'},
    OH:{f:'OH',c:1,s:1,n:'hydroxide'}, NO3:{f:'NO<sub>3</sub>',c:1,s:1,n:'nitraat'},
    Ac:{f:'CH<sub>3</sub>COO',c:1,s:1,n:'acetaat'}, SO4:{f:'SO<sub>4</sub>',c:2,s:1,n:'sulfaat'},
    CO3:{f:'CO<sub>3</sub>',c:2,s:1,n:'carbonaat'}, S:{f:'S',c:2,n:'sulfide'}, PO4:{f:'PO<sub>4</sub>',c:3,s:1,n:'fosfaat'}
  };
  // combinaties die geen gewoon zout in water geven (reageren met water of bestaan niet)
  const SKIP=['Al-CO3','Fe-CO3','Al-S','Fe-S','Ag-OH','Cu-I','Fe-I'];
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const ch=c=>c>0?(c===1?'+':c+'+'):(c===-1?'−':(-c)+'−');
  const ion=(o,sign)=>`${o.f}<sup>${ch(sign*o.c)}</sup>`;
  const part=(o,k)=>k===1?o.f:(o.s?`(${o.f})<sub>${k}</sub>`:`${o.f}<sub>${k}</sub>`);
  const co=k=>k===1?'':k+' ';

  function oplosLab(){
    if(!$('p42opSvg')) return;
    bind(['p42pos','p42neg','p42n'],()=>{
      const P=POS[$('p42pos').value], N=NEG[$('p42neg').value], n=+$('p42n').value/100;
      $('p42no').textContent=n.toFixed(2).replace('.',',');
      if(SKIP.includes($('p42pos').value+'-'+$('p42neg').value)){
        $('p42opSvg').innerHTML=`<text x="210" y="120" text-anchor="middle" fill="#f59e0b" font-size="15" font-weight="700">⚠️ Kies een andere combinatie</text>`;
        $('p42opOut').innerHTML=`<b>${P.n}${N.n}</b>: dit zout bestaat niet als gewoon zout of reageert met water.\nIn Binas 45A staat bij deze combinatie geen g, m of s. Kies een ander ion.`;
        return;
      }
      const l=P.c*N.c/gcd(P.c,N.c), a=l/P.c, b=l/N.c, F=part(P,a)+part(N,b);
      // tekening: links het vaste zout (ionrooster), rechts losse gehydrateerde ionen
      let svg=`<rect x="10" y="40" width="150" height="150" rx="10" fill="#1e293b" stroke="#475569"/>
        <text x="85" y="30" text-anchor="middle" fill="#e2e8f0" font-size="13">1 formule-eenheid (s)</text>
        <text x="210" y="118" text-anchor="middle" fill="#38bdf8" font-size="13">oplossen</text>
        <line x1="175" y1="128" x2="240" y2="128" stroke="#38bdf8" stroke-width="3"/><polygon points="252,128 238,121 238,135" fill="#38bdf8"/>
        <rect x="262" y="40" width="150" height="150" rx="10" fill="#0c4a6e" stroke="#38bdf8"/>
        <text x="337" y="30" text-anchor="middle" fill="#e2e8f0" font-size="13">in water (aq)</text>`;
      const items=[]; for(let i=0;i<a;i++) items.push(['+',P,'#f472b6']); for(let i=0;i<b;i++) items.push(['−',N,'#22c55e']);
      const cols=Math.ceil(Math.sqrt(items.length)), sz=Math.min(34,120/cols);
      items.forEach((it,i)=>{
        const x=30+(i%cols)*(sz*2+4)+sz, y=60+Math.floor(i/cols)*(sz*2+4)+sz;
        svg+=`<circle cx="${x}" cy="${y}" r="${sz}" fill="${it[2]}" opacity=".85"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="${Math.max(11,sz*.6)}" fill="#0b1222" font-weight="700">${it[0]}</text>`;
        const rx=285+((i*53)%110), ry=62+((i*37)%110);
        svg+=`<circle cx="${rx+10}" cy="${ry+10}" r="15" fill="none" stroke="#e2e8f0" stroke-dasharray="3 3"/><circle cx="${rx+10}" cy="${ry+10}" r="10" fill="${it[2]}"/><text x="${rx+10}" y="${ry+14}" text-anchor="middle" font-size="11" fill="#0b1222" font-weight="700">${it[0]}</text>`;
      });
      svg+=`<text x="210" y="225" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="700">${a} + ${b} = ${a+b} ionen per formule-eenheid</text>
        <text x="210" y="248" text-anchor="middle" fill="#94a3b8" font-size="12">stippelrand = mantel van watermoleculen (hydratatie)</text>`;
      $('p42opSvg').innerHTML=svg;
      $('p42opOut').innerHTML=
        `<b>${P.n}${N.n}</b>: ionen ${ion(P,1)} en ${ion(N,-1)}\n`+
        `Lading: ${a} × (${P.c}+) + ${b} × (${N.c}−) = 0 → verhoudingsformule <b>${F}</b>\n`+
        `Oplosvergelijking: ${F} (s) → ${co(a)}${ion(P,1)} (aq) + ${co(b)}${ion(N,-1)} (aq)\n`+
        `Indampvergelijking: ${co(a)}${ion(P,1)} (aq) + ${co(b)}${ion(N,-1)} (aq) → ${F} (s)\n`+
        `${r(n,3)} mol ${F} → ${r(a*n,3)} mol ${ion(P,1)} + ${r(b*n,3)} mol ${ion(N,-1)} = <b>${r((a+b)*n,3)} mol ionen</b>\n`+
        (P.s||N.s?'Samengesteld ion: blijft heel, de index buiten de haakjes wordt de coëfficiënt.\n':'')+
        `Lost dit zout goed op? Zoek het op in Binas 45A: alleen bij g schrijf je de oplosvergelijking.`;
      used('p42-oplos');
    });
  }

  // ---------- 2. Hydraat-lab: molaire massa, massa% kristalwater, opneembaar water ----------
  // M van het watervrije zout (g/mol), n = mol kristalwater, kleur watervrij -> hydraat
  const HYD={
    CuSO4:{f:'CuSO<sub>4</sub>',n:5,M:159.61,naam:'koper(II)sulfaat',k:['wit','blauw']},
    MgSO4:{f:'MgSO<sub>4</sub>',n:7,M:120.37,naam:'magnesiumsulfaat',k:['wit','wit']},
    CaCl2:{f:'CaCl<sub>2</sub>',n:2,M:110.98,naam:'calciumchloride',k:['wit','wit']},
    MgCl2:{f:'MgCl<sub>2</sub>',n:6,M:95.21,naam:'magnesiumchloride',k:['wit','wit']},
    CoCl2:{f:'CoCl<sub>2</sub>',n:6,M:129.83,naam:'kobalt(II)chloride',k:['blauw','rood']},
    Na2CO3:{f:'Na<sub>2</sub>CO<sub>3</sub>',n:10,M:105.99,naam:'natriumcarbonaat (soda)',k:['wit','wit']}
  };
  const MW=18.016, KL={wit:'#e2e8f0',blauw:'#38bdf8',rood:'#f472b6'};
  function hydLab(){
    if(!$('p42hySvg')) return;
    bind(['p42hy','p42hm'],()=>{
      const H=HYD[$('p42hy').value], m=+$('p42hm').value; $('p42hmo').textContent=m;
      const Mh=H.M+H.n*MW, pct=H.n*MW/Mh*100, nz=m/H.M, mw=nz*H.n*MW;
      let svg=`<rect x="10" y="20" width="400" height="34" rx="6" fill="#1e293b"/>
        <rect x="10" y="20" width="${400*(100-pct)/100}" height="34" rx="6" fill="#64748b"/>
        <rect x="${10+400*(100-pct)/100}" y="20" width="${400*pct/100}" height="34" fill="#38bdf8"/>
        <text x="16" y="42" fill="#0b1222" font-size="13" font-weight="700">zout ${r(100-pct,3)}%</text>
        <text x="404" y="42" text-anchor="end" fill="#0b1222" font-size="13" font-weight="700">kristalwater ${r(pct,3)}%</text>`;
      svg+=`<circle cx="90" cy="120" r="38" fill="${KL[H.k[0]]}"/><text x="90" y="125" text-anchor="middle" font-size="12" fill="#0b1222" font-weight="700">watervrij</text>
        <text x="90" y="178" text-anchor="middle" fill="#e2e8f0" font-size="12">${H.k[0]}</text>
        <text x="210" y="112" text-anchor="middle" fill="#38bdf8" font-size="13">+ ${H.n} H₂O</text>
        <line x1="150" y1="122" x2="262" y2="122" stroke="#38bdf8" stroke-width="3"/><polygon points="274,122 260,115 260,129" fill="#38bdf8"/>
        <circle cx="330" cy="120" r="38" fill="${KL[H.k[1]]}"/><text x="330" y="125" text-anchor="middle" font-size="12" fill="#0b1222" font-weight="700">hydraat (s)</text>
        <text x="330" y="178" text-anchor="middle" fill="#e2e8f0" font-size="12">${H.k[1]}</text>`;
      $('p42hySvg').innerHTML=svg;
      $('p42hyOut').innerHTML=
        `Zouthydraat van ${H.naam}: <b>${H.f}·${H.n}H<sub>2</sub>O (s)</b>\n`+
        `M = ${r(H.M,5)} + ${H.n} × 18,02 = <b>${r(Mh,5)} g/mol</b>\n`+
        `Massa% kristalwater = ${H.n} × 18,02 / ${r(Mh,5)} × 100% = <b>${r(pct,3)}%</b>\n`+
        `${m} g watervrij zout = ${m} / ${r(H.M,5)} = ${r(nz,3)} mol → neemt ${H.n} × ${r(nz,3)} = ${r(nz*H.n,3)} mol water op = <b>${r(mw,3)} g water</b>`;
      used('p42-hyd');
    });
  }

  document.addEventListener('DOMContentLoaded',()=>{ oplosLab(); hydLab(); });
  if(document.readyState!=='loading'){ oplosLab(); hydLab(); }
})();
