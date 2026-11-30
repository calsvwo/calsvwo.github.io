// Labs voor 3.5 Molair volume (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,r,bind,used}=K, NA=6.022e23, M_LUCHT=0.79*28.02+0.21*32.00;
  const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
  const fmtE=x=>{ let e=Math.floor(Math.log10(x)), b=+r(x/Math.pow(10,e),3).replace(',','.'); if(b>=10){b/=10;e++;} return r(b,3)+'·10'+String(e).split('').map(c=>SUP[c]).join(''); };

  // 1. Rekenschema-lab
  const GAS=[['H₂',2.016,'#e2e8f0',1],['He',4.003,'#f9a8d4',1],['CH₄',16.04,'#a3e635',2],['N₂',28.02,'#38bdf8',2],['O₂',32.00,'#ef4444',2],['CO₂',44.01,'#94a3b8',3],['C₃H₈',44.09,'#f59e0b',3],['Cl₂',70.90,'#22c55e',2]];
  function rekLab(){
    if(!$('p35rekSvg')) return;
    bind(['p35g','p35v','p35t','p35p'],()=>{
      const g=GAS[+$('p35g').value], V=+$('p35v').value, T=+$('p35t').value, p=+$('p35p').value;
      const Vm=22.4*(T/273)*(1.013/p), n=V/Vm, m=n*g[1], N=n*NA, rho=g[1]/Vm;
      $('p35vo').textContent=r(V,3); $('p35to').textContent=T+' K ('+(T-273)+' °C)'; $('p35po').textContent=r(p,4);
      // ballon: grootte ~ V, aantal stipjes ~ n
      const R=30+Math.sqrt(V)*14, cx=120, cy=125, dots=Math.min(60,Math.max(1,Math.round(n*25)));
      let d=''; for(let i=0;i<dots;i++){ const a=i*2.399, rr=(R-8)*Math.sqrt((i+.5)/dots); d+=`<circle cx="${cx+rr*Math.cos(a)}" cy="${cy+rr*Math.sin(a)}" r="${2+g[3]}" fill="${g[2]}"/>`; }
      const box=(x,y,c,t1,t2)=>`<rect x="${x}" y="${y}" width="150" height="44" rx="10" fill="${c}"/><text x="${x+75}" y="${y+18}" text-anchor="middle" fill="#e2e8f0" font-size="12">${t1}</text><text x="${x+75}" y="${y+36}" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">${t2}</text>`;
      $('p35rekSvg').innerHTML=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#1e3a5f" stroke="#38bdf8" stroke-width="3"/>${d}
        <line x1="${cx}" y1="${cy+R}" x2="${cx}" y2="${cy+R+18}" stroke="#94a3b8" stroke-width="2"/>
        <text x="${cx}" y="252" text-anchor="middle" fill="#94a3b8" font-size="12">${g[0]} · stipjes ~ aantal mol</text>
        ${box(255,14,'#1e3a5f','volume',r(V,3)+' dm³')}
        <text x="330" y="74" text-anchor="middle" fill="#f59e0b" font-size="12">: Vₘ = ${r(Vm,3)} dm³/mol ↓</text>
        ${box(255,80,'#164e63','hoeveelheid stof',r(n,3)+' mol')}
        <text x="330" y="140" text-anchor="middle" fill="#f472b6" font-size="12">× M = ${r(g[1],4)} g/mol ↓</text>
        ${box(255,146,'#4a2550','massa',r(m,3)+' g')}
        <text x="330" y="212" text-anchor="middle" fill="#22c55e" font-size="12">mol × Nₐ ↓</text><text x="330" y="232" text-anchor="middle" fill="#22c55e" font-size="14" font-weight="700">${fmtE(N)} moleculen</text>`;
      $('p35rekOut').textContent=`V_m ≈ 22,4 × (${T}/273) × (1,013/${r(p,4)}) = ${r(Vm,3)} dm³ mol⁻¹\n`+
        `n = V / V_m = ${r(V,3)} / ${r(Vm,3)} = ${r(n,3)} mol ${g[0]}\n`+
        `m = n · M = ${r(n,3)} × ${r(g[1],4)} = ${r(m,3)} g\n`+
        `aantal moleculen = n × 6,022·10²³ = ${fmtE(N)}\n`+
        `dichtheid = M / V_m = ${r(rho,3)} g dm⁻³`;
      used('p35-rek');
    });
  }

  // 2. Ballon-lab
  const BG=[['waterstof H₂',2.016],['helium He',4.003],['methaan CH₄',16.04],['neon Ne',20.18],['lucht',M_LUCHT],['koolstofdioxide CO₂',44.01],['propaan C₃H₈',44.09]];
  function balLab(){
    if(!$('p35balSvg')) return;
    bind(['p35bg','p35bv','p35br'],()=>{
      const g=BG[+$('p35bg').value], V=+$('p35bv').value, mr=+$('p35br').value, Vm=24.5;
      const n=V/Vm, mg=n*g[1], ml=n*M_LUCHT, tot=mg+mr, diff=ml-tot;
      $('p35bvo').textContent=V; $('p35bro').textContent=r(mr,2);
      const up=diff>0.005, down=diff<-0.005, R=25+Math.sqrt(V)*10, cy=up?40+R:(down?215-R:130), col=up?'#22c55e':(down?'#ef4444':'#f59e0b');
      $('p35balSvg').innerHTML=`<rect x="0" y="240" width="420" height="20" fill="#475569"/>
        <ellipse cx="160" cy="${cy}" rx="${R*.9}" ry="${R}" fill="${col}" opacity=".85"/>
        <path d="M160 ${cy+R} q-8 12 0 24" stroke="#e2e8f0" fill="none" stroke-width="2"/>
        <text x="160" y="${cy+5}" text-anchor="middle" fill="#0f172a" font-weight="700" font-size="13">${g[0].split(' ').pop()}</text>
        <text x="250" y="60" fill="${col}" font-size="20" font-weight="700">${up?'⬆️ Stijgt!':(down?'⬇️ Zakt':'↔️ Zweeft')}</text>
        <text x="250" y="95" fill="#e2e8f0" font-size="13">ballon: ${r(tot,3)} g</text>
        <text x="250" y="118" fill="#e2e8f0" font-size="13">verdrongen lucht: ${r(ml,3)} g</text>`;
      $('p35balOut').textContent=`n = V / V_m = ${V} / 24,5 = ${r(n,3)} mol (voor elk gas gelijk!)\n`+
        `massa gas = ${r(n,3)} × ${r(g[1],4)} = ${r(mg,3)} g; + rubber ${r(mr,2)} g = ${r(tot,3)} g\n`+
        `massa verdrongen lucht = ${r(n,3)} × ${r(M_LUCHT,3)} = ${r(ml,3)} g\n`+
        (up?'ballon lichter dan de lucht die hij opzij duwt → stijgt':down?'ballon zwaarder dan de verdrongen lucht → zakt':'ongeveer even zwaar → zweeft');
      used('p35-bal');
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',()=>{rekLab();balLab();}); else {rekLab();balLab();}
})();
