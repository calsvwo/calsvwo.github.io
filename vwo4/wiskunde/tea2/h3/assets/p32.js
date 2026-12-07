// Labs voor 3.2 Gebroken functies (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,bind,used}=K;
  // nette getallen met decimale komma; halven als ½
  const nf=x=>{ if(Math.abs(x)<1e-9) x=0; const s=(Math.round(x*1000)/1000).toString().replace('-','−').replace('.',','); return s; };
  const W=420,H=300,X0=-8,X1=8,Y0=-8,Y1=8;
  const sx=x=>(x-X0)/(X1-X0)*W, sy=y=>H-(y-Y0)/(Y1-Y0)*H;
  function axes(){
    let s='';
    for(let i=X0;i<=X1;i++) s+=`<line x1="${sx(i)}" y1="0" x2="${sx(i)}" y2="${H}" stroke="#1e293b" stroke-width="1"/>`;
    for(let j=Y0;j<=Y1;j++) s+=`<line x1="0" y1="${sy(j)}" x2="${W}" y2="${sy(j)}" stroke="#1e293b" stroke-width="1"/>`;
    s+=`<line x1="0" y1="${sy(0)}" x2="${W}" y2="${sy(0)}" stroke="#94a3b8" stroke-width="1.5"/><line x1="${sx(0)}" y1="0" x2="${sx(0)}" y2="${H}" stroke="#94a3b8" stroke-width="1.5"/>`;
    for(let i=X0+2;i<X1;i+=2) if(i) s+=`<text x="${sx(i)-5}" y="${sy(0)+14}" fill="#94a3b8" font-size="10">${i<0?'−'+(-i):i}</text>`;
    for(let j=Y0+2;j<Y1;j+=2) if(j) s+=`<text x="${sx(0)+4}" y="${sy(j)+4}" fill="#94a3b8" font-size="10">${j<0?'−'+(-j):j}</text>`;
    return s+`<text x="${W-12}" y="${sy(0)-6}" fill="#94a3b8" font-size="12">x</text><text x="${sx(0)+6}" y="12" fill="#94a3b8" font-size="12">y</text>`;
  }
  const vline=(x,c)=>`<line x1="${sx(x)}" y1="0" x2="${sx(x)}" y2="${H}" stroke="${c}" stroke-width="2" stroke-dasharray="6 5"/>`;
  const hline=(y,c)=>`<line x1="0" y1="${sy(y)}" x2="${W}" y2="${sy(y)}" stroke="${c}" stroke-width="2" stroke-dasharray="6 5"/>`;
  // grafiek als polylines; breek af bij asymptoten (va = lijst x-waarden) en buiten beeld
  function plot(f,va,col){
    let out='',pts=[];
    const flush=()=>{ if(pts.length>1) out+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="3"/>`; pts=[]; };
    const N=800;
    for(let i=0;i<=N;i++){
      const x=X0+(X1-X0)*i/N;
      if(va.some(v=>Math.abs(x-v)<1e-6)){ flush(); continue; }
      if(i>0){ const xp=X0+(X1-X0)*(i-1)/N; if(va.some(v=>(xp-v)*(x-v)<0)) flush(); }
      const y=f(x);
      if(!isFinite(y)){ flush(); continue; }
      const yc=Math.max(Y0-20,Math.min(Y1+20,y));
      pts.push(sx(x).toFixed(1)+','+sy(yc).toFixed(1));
    }
    flush(); return out;
  }

  // 1. Asymptoot-lab: f(x) = a/(x − p) + q
  if($('p32hypSvg')) bind(['p32a','p32p','p32q'],()=>{
    const a=+$('p32a').value, p=+$('p32p').value, q=+$('p32q').value;
    $('p32ao').textContent=nf(a); $('p32po').textContent=nf(p); $('p32qo').textContent=nf(q);
    let svg=axes(), txt;
    if(a===0){
      svg+=plot(()=>q,[],'#f59e0b');
      txt=`a = 0: f(x) = ${nf(q)} is een constante functie (geen breuk meer), dus ook geen asymptoten.`;
    } else {
      svg+=vline(p,'#f472b6')+hline(q,'#22c55e')+plot(x=>a/(x-p)+q,[p],'#38bdf8');
      svg+=`<text x="${Math.min(sx(p)+5,W-70)}" y="16" fill="#f472b6" font-size="13" font-weight="700">x = ${nf(p)}</text><text x="6" y="${sy(q)-6}" fill="#22c55e" font-size="13" font-weight="700">y = ${nf(q)}</text>`;
      const noem = p===0?'x':(p>0?`x − ${nf(p)}`:`x + ${nf(-p)}`);
      txt=`f(x) = ${nf(a)}/(${noem}) ${q<0?'− '+nf(-q):'+ '+nf(q)}\n`+
          `Verticale asymptoot: noemer = 0 → x = ${nf(p)}\n`+
          `Horizontale asymptoot: f(1000) = ${nf(a/(1000-p)+q)}  → y = ${nf(q)}\n`+
          `D_f = ⟨←, ${nf(p)}⟩ ∪ ⟨${nf(p)}, →⟩    B_f = ⟨←, ${nf(q)}⟩ ∪ ⟨${nf(q)}, →⟩\n`+
          (p!==0?`Snijpunt y-as: f(0) = ${nf(a/(-p)+q)}\n`:'Geen snijpunt met de y-as (x = 0 hoort niet bij het domein)\n')+
          (q!==0?`Nulpunt: ${nf(a)}/(${noem}) = ${nf(-q)} → x = ${nf(p-a/q)}\n`:'Geen nulpunt: de breuk wordt nooit 0\n')+
          (a>0?'a > 0: takken rechtsboven en linksonder het snijpunt van de asymptoten':'a < 0: takken linksboven en rechtsonder het snijpunt van de asymptoten');
    }
    $('p32hypSvg').innerHTML=svg; $('p32hypOut').textContent=txt;
    used('p32-hyp');
  });

  // 2. Noemer-lab: f(x) = q + a/(x² + c)
  if($('p32kwSvg')) bind(['p32ba','p32bc','p32bq'],()=>{
    const a=+$('p32ba').value, c=+$('p32bc').value, q=+$('p32bq').value;
    $('p32bao').textContent=nf(a); $('p32bco').textContent=nf(c); $('p32bqo').textContent=nf(q);
    let svg=axes(), txt, va=[];
    if(a===0){
      svg+=plot(()=>q,[],'#f59e0b');
      txt=`a = 0: f(x) = ${nf(q)} is constant: geen breuk, geen asymptoten.`;
    } else {
      if(c<0){ const w=Math.sqrt(-c); va=[-w,w]; }
      else if(c===0) va=[0];
      va.forEach(v=>svg+=vline(v,'#f472b6'));
      svg+=hline(q,'#22c55e')+plot(x=>q+a/(x*x+c),va,'#38bdf8');
      const top=c!==0?q+a/c:null, sq=c<0?(Number.isInteger(Math.sqrt(-c))?nf(Math.sqrt(-c)):`√${-c}`):'';
      let vat, D, B;
      if(c<0){ vat=`x² = ${nf(-c)} → x = −${sq} ∨ x = ${sq}: twee verticale asymptoten`; D=`⟨←, −${sq}⟩ ∪ ⟨−${sq}, ${sq}⟩ ∪ ⟨${sq}, →⟩`;
        B = a>0?`⟨←, ${nf(top)}] ∪ ⟨${nf(q)}, →⟩`:`⟨←, ${nf(q)}⟩ ∪ [${nf(top)}, →⟩`; }
      else if(c===0){ vat='x² = 0 → x = 0: één verticale asymptoot'; D='⟨←, 0⟩ ∪ ⟨0, →⟩';
        B = a>0?`⟨${nf(q)}, →⟩`:`⟨←, ${nf(q)}⟩`; }
      else { vat=`x² + ${nf(c)} ≥ ${nf(c)} is nooit 0: geen verticale asymptoot`; D='ℝ';
        B = a>0?`⟨${nf(q)}, ${nf(top)}]`:`[${nf(top)}, ${nf(q)}⟩`; }
      txt=`f(x) = ${nf(q)} + ${nf(a)}/(x² ${c<0?'− '+nf(-c):'+ '+nf(c)})\n`+
          `Noemer = 0? ${vat}\n`+
          `Horizontale asymptoot: y = ${nf(q)}\n`+
          (c!==0?`${c>0?'Top':'Top van het middenstuk'}: f(0) = ${nf(q)} + ${nf(a)}/${c<0?'('+nf(c)+')':nf(c)} = ${nf(top)}\n`:'')+
          `D_f = ${D}\nB_f = ${B}`;
      if(c!==0) svg+=`<circle cx="${sx(0)}" cy="${sy(Math.max(Y0,Math.min(Y1,top)))}" r="5" fill="#f59e0b"/>`;
    }
    $('p32kwSvg').innerHTML=svg; $('p32kwOut').textContent=txt;
    used('p32-kw');
  });
})();
