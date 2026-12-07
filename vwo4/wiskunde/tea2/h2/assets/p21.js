// Labs voor 2.1 Negatieve exponenten (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,r,bind,used}=K;
  const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
  const sup=n=>String(n).split('').map(c=>SUP[c]||c).join('');
  const nl=x=>String(x).replace('.',',');
  const fmt=x=>{ if(Math.abs(x-Math.round(x))<1e-9) return nl(Math.round(x)); return r(x,4); };

  // 1. Konijnen-lab: A = 300 · g^t, ook voor negatieve t
  function konijnLab(){
    if(!$('p21konSvg')) return;
    bind(['p21kt','p21kg'],()=>{
      const t=+$('p21kt').value, g=+$('p21kg').value, A0=300, tmin=-5, tmax=3;
      $('p21kto').textContent=nl(t); $('p21kgo').textContent=g;
      const Amax=A0*Math.pow(g,tmax), X=x=>50+(x-tmin)/(tmax-tmin)*350, Y=y=>225-y/Amax*200;
      let pts=[]; for(let x=tmin;x<=tmax+1e-9;x+=0.05) pts.push(`${X(x).toFixed(1)},${Y(A0*Math.pow(g,x)).toFixed(1)}`);
      let ax=`<line x1="50" y1="225" x2="405" y2="225" stroke="#94a3b8"/><line x1="${X(0)}" y1="15" x2="${X(0)}" y2="225" stroke="#94a3b8"/>`;
      for(let k=tmin;k<=tmax;k++) ax+=`<line x1="${X(k)}" y1="225" x2="${X(k)}" y2="230" stroke="#94a3b8"/><text x="${X(k)}" y="245" fill="#e2e8f0" font-size="12" text-anchor="middle">${k}</text>`;
      ax+=`<text x="402" y="218" fill="#e2e8f0" font-size="13" text-anchor="end">t</text><text x="${X(0)+6}" y="25" fill="#e2e8f0" font-size="13">A</text>`;
      let dots=''; for(let k=tmin;k<=tmax;k++){ const y=A0*Math.pow(g,k); dots+=`<circle cx="${X(k)}" cy="${Y(y)}" r="3" fill="#38bdf8"/>`; }
      const A=A0*Math.pow(g,t);
      $('p21konSvg').innerHTML=ax+`<polyline points="${pts.join(' ')}" fill="none" stroke="#38bdf8" stroke-width="3"/>`+dots+
        `<line x1="${X(t)}" y1="225" x2="${X(t)}" y2="${Y(A)}" stroke="#f59e0b" stroke-dasharray="5 4" stroke-width="2"/>`+
        `<circle cx="${X(t)}" cy="${Y(A)}" r="7" fill="#f472b6"/>`+
        `<text x="60" y="30" fill="#f472b6" font-size="15" font-weight="700">jaar ${2012+t}: A = ${fmt(A)}</text>`;
      let uitleg;
      if(t>0) uitleg=`A = 300 · ${g}${sup(t)} = 300 · ${Math.pow(g,t)} = ${fmt(A)}`;
      else if(t===0) uitleg=`A = 300 · ${g}⁰ = 300 · 1 = 300   (g⁰ = 1)`;
      else uitleg=`A = 300 · ${g}${sup(t)} = 300 · 1/${g}${sup(-t)} = 300/${Math.pow(g,-t)} = ${fmt(A)}`;
      $('p21konOut').textContent=`t = ${t} hoort bij het jaar ${2012+t}\n${uitleg}\n`+
        (t<0?`Elk jaar terug in de tijd deel je door ${g}. A wordt steeds kleiner, maar nooit 0 of negatief.`:`Elk jaar verder vermenigvuldig je met ${g}.`);
      used('p21-kon');
    });
  }

  // 2. Wegstreep-lab: a^m · a^n en a^m : a^n met losse factoren a in teller en noemer
  function streepLab(){
    if(!$('p21strSvg')) return;
    bind(['p21sm','p21sn','p21sop'],()=>{
      const m=+$('p21sm').value, n=+$('p21sn').value, div=+$('p21sop').value===1;
      $('p21smo').textContent=m; $('p21sno').textContent=n; $('p21sopo').textContent=div?'delen  a^m : a^n':'vermenigvuldigen  a^m · a^n';
      const n2=div?-n:n;                        // delen door a^n = vermenigvuldigen met a^(−n)
      const T=Math.max(m,0)+Math.max(n2,0), N=Math.max(-m,0)+Math.max(-n2,0), c=Math.min(T,N), e=m+n2;
      const row=(cnt,y,col)=>{ let s=''; const w=30, x0=210-cnt*w/2+w/2;
        for(let i=0;i<cnt;i++){ const x=x0+i*w, gone=i<c;
          s+=`<circle cx="${x}" cy="${y}" r="12" fill="${gone?'#334155':col}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-style="italic" fill="${gone?'#64748b':'#0f172a'}" font-weight="700">a</text>`;
          if(gone) s+=`<line x1="${x-13}" y1="${y+13}" x2="${x+13}" y2="${y-13}" stroke="#ef4444" stroke-width="3"/>`; }
        return s||`<text x="210" y="${y+5}" text-anchor="middle" font-size="18" fill="#e2e8f0">1</text>`; };
      $('p21strSvg').innerHTML=`<text x="10" y="22" fill="#94a3b8" font-size="13">teller</text><text x="10" y="168" fill="#94a3b8" font-size="13">noemer</text>`+
        row(T,60,'#22c55e')+`<line x1="20" y1="110" x2="400" y2="110" stroke="#e2e8f0" stroke-width="3"/>`+row(N,155,'#f59e0b')+
        `<text x="210" y="210" text-anchor="middle" fill="#f472b6" font-size="17" font-weight="700">${c} keer a weggestreept → a${sup(e)}</text>`;
      const br=n<0?`⁽${sup(n)}⁾`:sup(n);
      const op=div?`a${sup(m)} : a${sup(n)} = a${sup(m)}⁻${br}`:`a${sup(m)} · a${sup(n)} = a${sup(m)}⁺${br}`;
      let res=`a${sup(e)}`;
      if(e<0) res+=` = 1/a${sup(-e)}`; if(e===0) res+=' = 1   (a⁰ = 1)';
      $('p21strOut').textContent=(div?`Regel: gᵃ/gᵇ = gᵃ⁻ᵇ → exponenten aftrekken\n`:`Regel: gᵃ · gᵇ = gᵃ⁺ᵇ → exponenten optellen\n`)+
        `${op} = ${res}\n`+(div?`Exponent: ${m} − (${n}) = ${e}`:`Exponent: ${m} + (${n}) = ${e}`);
      used('p21-str');
    });
  }
  konijnLab(); streepLab();
})();
