// Lab voor 2.5 Herleiden (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,dashed,bind,used}=K;
  const d2=x=>isFinite(x)?(Math.round(x*100)/100).toFixed(2).replace('.',',').replace(/^-0,00$/,'0,00'):'–';
  const nl=x=>String(Math.round(x*1000)/1000).replace('.',',');

  // Omdraai-lab: P = c·Q^n  ⇔  Q = a·P^b met a = (1/c)^(1/n), b = 1/n
  function omdraaiLab(){
    if(!$('p25omSvg')) return;
    bind(['p25c','p25n','p25q'],()=>{
      const c=+$('p25c').value/10, n=+$('p25n').value/20, Q=+$('p25q').value/10;
      $('p25co').textContent=nl(c); $('p25no').textContent=nl(n); $('p25qo').textContent=nl(Q);
      const X0=44,X1=404,Y0=228,Y1=16,Qmax=10,Pmax=20;
      const sx=q=>X0+(X1-X0)*q/Qmax, sy=p=>Y0-(Y0-Y1)*p/Pmax;
      let svg='';
      for(let i=0;i<=10;i++){ svg+=`<line x1="${sx(i)}" y1="${Y0}" x2="${sx(i)}" y2="${Y1}" stroke="#334155" stroke-width="1"/><text x="${sx(i)-4}" y="${Y0+14}" fill="#94a3b8" font-size="10">${i}</text>`; }
      for(let j=0;j<=20;j+=5){ svg+=`<line x1="${X0}" y1="${sy(j)}" x2="${X1}" y2="${sy(j)}" stroke="#334155" stroke-width="1"/><text x="${X0-22}" y="${sy(j)+4}" fill="#94a3b8" font-size="10">${j}</text>`; }
      svg+=`<line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="#e2e8f0" stroke-width="2"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1}" stroke="#e2e8f0" stroke-width="2"/>
        <text x="${X1-8}" y="${Y0-6}" fill="#e2e8f0" font-size="13" font-style="italic">Q</text><text x="${X0+6}" y="${Y1+10}" fill="#e2e8f0" font-size="13" font-style="italic">P</text>`;
      // grafiek als stukjes polyline binnen het venster
      let seg=[], parts=[];
      for(let k=1;k<=400;k++){ const q=k*Qmax/400, p=c*Math.pow(q,n);
        if(isFinite(p)&&p>=0&&p<=Pmax){ seg.push(`${sx(q).toFixed(1)},${sy(p).toFixed(1)}`); }
        else if(seg.length){ parts.push(seg); seg=[]; } }
      if(seg.length) parts.push(seg);
      parts.forEach(s=>{ if(s.length>1) svg+=`<polyline points="${s.join(' ')}" fill="none" stroke="#38bdf8" stroke-width="3"/>`; });
      const P=c*Math.pow(Q,n), a=Math.pow(1/c,1/n), b=1/n, back=a*Math.pow(P,b);
      if(P<=Pmax){
        svg+=dashed(sx(Q),Y0,sx(Q),sy(P))+dashed(X0,sy(P),sx(Q),sy(P));
        svg+=`<circle cx="${sx(Q)}" cy="${sy(P)}" r="6" fill="#f472b6"/>`;
      }
      svg+=`<text x="${X0+40}" y="${Y1+16}" fill="#38bdf8" font-size="14" font-weight="700">P = ${nl(c)} · Q^${nl(n)}</text>`;
      $('p25omSvg').innerHTML=svg;
      const f2=Math.pow(2,n);
      if(n===0){ $('p25omOut').textContent=`Bij n = 0 is P = ${nl(c)} · Q^0 = ${nl(c)}: P hangt niet van Q af.\nDan kun je Q niet uitdrukken in P (1/0 bestaat niet). Kies een andere n.`; used('p25-omdraai'); return; }
      $('p25omOut').textContent=
        `Formule: P = ${nl(c)} · Q^${nl(n)}\n`+
        `Stap 1  Q^${nl(n)} = P / ${nl(c)}\n`+
        `Stap 2  Q = (P / ${nl(c)})^(1/${nl(n)}) = (1/${nl(c)})^${d2(b)} · P^${d2(b)}\n`+
        `Herleid: Q ≈ ${d2(a)} · P^${d2(b)}   (a = (1/${nl(c)})^(1/${nl(n)}) ≈ ${d2(a)}, b = 1/${nl(n)} ≈ ${d2(b)})\n`+
        `Controle bij Q = ${nl(Q)}: P = ${nl(c)} · ${nl(Q)}^${nl(n)} ≈ ${d2(P)} → terug: Q = a · P^b ≈ ${d2(back)} ✔\n`+
        `Q twee keer zo groot → P wordt ×2^${nl(n)} ≈ ${d2(f2)}`;
      used('p25-omdraai');
    });
  }
  omdraaiLab();
})();
