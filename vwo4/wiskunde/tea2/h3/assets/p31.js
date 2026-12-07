// Lab voor 3.1 Domein en bereik (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K||!document.getElementById('p31Svg')) return;
  const {$,bind,used}=K;
  const X=x=>210+20*x, Y=y=>150-20*y;
  const n=v=>(v<0?'−':'')+String(Math.abs(v)).replace('.',',');
  const lin=p=>p===0?'x':(p>0?`x − ${n(p)}`:`x + ${n(-p)}`);
  const plusq=q=>q===0?'':(q>0?` + ${n(q)}`:` − ${n(-q)}`);
  const coef=a=>a===1?'':a===-1?'−':n(a)+'·';
  const F={
    w:{f:(x,a,p,q)=>x>=p?a*Math.sqrt(x-p)+q:NaN, s:(a,p)=>`${coef(a)}√(${lin(p)})`},
    k:{f:(x,a,p,q)=>a*(x-p)**2+q, s:(a,p)=>`${coef(a)}(${lin(p)})²`},
    v:{f:(x,a,p,q)=>a*(x-p)**4+q, s:(a,p)=>`${coef(a)}(${lin(p)})⁴`},
    d:{f:(x,a,p,q)=>a*(x-p)**3+q, s:(a,p)=>`${coef(a)}(${lin(p)})³`},
    b:{f:(x,a,p,q)=>x===p?NaN:a/(x-p)+q, s:(a,p)=>`${a<0?'−':''}${n(Math.abs(a))}/(${lin(p)})`},
    b2:{f:(x,a,p,q)=>x===p?NaN:a/(x-p)**2+q, s:(a,p)=>`${a<0?'−':''}${n(Math.abs(a))}/(${lin(p)})²`},
    e:{f:(x,a,p,q)=>a*2**(x-p)+q, s:(a,p)=>`${coef(a)}2^(${lin(p)})`}
  };
  // interval list: [lo, hi, loIn, hiIn] with ±Infinity
  const I=(lo,hi,li,hi2)=>[lo,hi,li,hi2];
  const txt=L=>L.map(([lo,hi,li,hin])=>lo===-Infinity&&hi===Infinity?'ℝ':
    `${lo===-Infinity?'⟨←':(li?'[':'⟨')+n(lo)}, ${hi===Infinity?'→⟩':n(hi)+(hin?']':'⟩')}`).join(' ∪ ');
  function info(t,a,p,q){
    const up=a>0;
    if(a===0) return {D:[I(-Infinity,Infinity)],B:[I(q,q,1,1)],why:'a = 0: de functie is constant, de enige functiewaarde is q.'};
    switch(t){
      case 'w': return {D:[I(p,Infinity,1)],B:[up?I(q,Infinity,1):I(-Infinity,q,0,1)],
        why:`Onder de wortel ≥ 0: ${lin(p)} ≥ 0 → x ≥ ${n(p)}\nRandpunt (${n(p)}, ${n(q)}). De wortel is ≥ 0; a ${up?'> 0 → f(x) ≥ ':'< 0 → f(x) ≤ '}${n(q)}`};
      case 'k': case 'v': return {D:[I(-Infinity,Infinity)],B:[up?I(q,Infinity,1):I(-Infinity,q,0,1)],
        why:`Geen wortel, geen breuk → D = ℝ\n${t==='k'?'Kwadraat':'Vierde macht'} ≥ 0; ${up?'dal':'berg'}vorm met top (${n(p)}, ${n(q)})`};
      case 'd': return {D:[I(-Infinity,Infinity)],B:[I(-Infinity,Infinity)],why:'Geen wortel, geen breuk → D = ℝ\nEen derde macht neemt elke waarde aan → B = ℝ'};
      case 'b': return {D:[I(-Infinity,p,0,0),I(p,Infinity,0,0)],B:[I(-Infinity,q,0,0),I(q,Infinity,0,0)],
        why:`Noemer ≠ 0: x ≠ ${n(p)}\nDe breuk is nooit 0 → f(x) ≠ ${n(q)}`};
      case 'b2': return {D:[I(-Infinity,p,0,0),I(p,Infinity,0,0)],B:[up?I(q,Infinity,0):I(-Infinity,q,0,0)],
        why:`Noemer ≠ 0: x ≠ ${n(p)}\nHet kwadraat in de noemer is > 0, dus de breuk is altijd ${up?'positief':'negatief'} en nooit 0 → f(x) ${up?'>':'<'} ${n(q)}`};
      case 'e': return {D:[I(-Infinity,Infinity)],B:[up?I(q,Infinity,0):I(-Infinity,q,0,0)],
        why:`Elke exponent mag → D = ℝ\n2^(…) is altijd > 0 en nadert 0 → f(x) ${up?'>':'<'} ${n(q)}`};
    }
  }
  function axisIv(L,axis,col){
    const c=v=>Math.max(-10.5,Math.min(10.5,v)); let s='';
    L.forEach(([lo,hi,li,hin])=>{
      const a=c(lo),b=c(hi);
      const P=v=>axis==='x'?[X(v),Y(0)]:[X(0),Y(v)];
      const [x1,y1]=P(a),[x2,y2]=P(b);
      s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="7" stroke-opacity=".75" stroke-linecap="round"/>`;
      [[lo,li],[hi,hin]].forEach(([v,inc])=>{ if(isFinite(v)){const [cx,cy]=P(v); s+=`<circle cx="${cx}" cy="${cy}" r="5" fill="${inc?col:'#0f172a'}" stroke="${col}" stroke-width="2.5"/>`;}});
    });
    return s;
  }
  bind(['p31t','p31a','p31p','p31q'],()=>{
    const t=$('p31t').value, a=+$('p31a').value, p=+$('p31p').value, q=+$('p31q').value;
    $('p31ao').textContent=n(a); $('p31po').textContent=n(p); $('p31qo').textContent=n(q);
    let svg=`<defs><clipPath id="p31clip"><rect x="0" y="0" width="420" height="300"/></clipPath></defs>`;
    for(let i=-10;i<=10;i++){ svg+=`<line x1="${X(i)}" y1="0" x2="${X(i)}" y2="300" stroke="#1e293b"/>`; }
    for(let j=-7;j<=7;j++){ svg+=`<line x1="0" y1="${Y(j)}" x2="420" y2="${Y(j)}" stroke="#1e293b"/>`; }
    svg+=`<line x1="0" y1="${Y(0)}" x2="420" y2="${Y(0)}" stroke="#94a3b8"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="300" stroke="#94a3b8"/>
      <text x="408" y="${Y(0)-6}" fill="#94a3b8" font-size="13">x</text><text x="${X(0)+6}" y="14" fill="#94a3b8" font-size="13">y</text>`;
    for(const v of [-8,-4,4,8]) svg+=`<text x="${X(v)-5}" y="${Y(0)+16}" fill="#64748b" font-size="11">${n(v)}</text><text x="${X(0)+4}" y="${Y(v/2*1)+4}" fill="#64748b" font-size="11"></text>`;
    for(const v of [-6,-4,-2,2,4,6]) svg+=`<text x="${X(0)+5}" y="${Y(v)+4}" fill="#64748b" font-size="11">${n(v)}</text>`;
    const f=F[t].f, nfo=info(t,a,p,q);
    svg+=axisIv(nfo.D,'x','#38bdf8')+axisIv(nfo.B,'y','#f472b6');
    // curve, split into segments
    let segs=[],cur=[];
    const start=t==='w'?p:-10.6;
    for(let x=start;x<=10.6;x+=0.01){
      const xx=Math.abs(x-p)<1e-9?p:x, y=f(xx,a,p,q);
      const cross=(t==='b'||t==='b2')&&cur.length&&(cur[cur.length-1][2]<p)!==(xx<p);
      if(!isFinite(y)||Math.abs(y)>40||cross){ if(cur.length>1) segs.push(cur); cur=[]; if(!isFinite(y)||Math.abs(y)>40) continue; }
      cur.push([X(xx),Y(y),xx]);
    }
    if(cur.length>1) segs.push(cur);
    svg+=`<g clip-path="url(#p31clip)">`+segs.map(s=>`<polyline fill="none" stroke="#f59e0b" stroke-width="3" points="${s.map(([u,v])=>u.toFixed(1)+','+v.toFixed(1)).join(' ')}"/>`).join('')+`</g>`;
    if(t==='w'&&a!==0) svg+=`<circle cx="${X(p)}" cy="${Y(q)}" r="5" fill="#f59e0b"/>`;
    if((t==='b'||t==='b2'||t==='e')&&a!==0) svg+=`<line x1="0" y1="${Y(q)}" x2="420" y2="${Y(q)}" stroke="#e2e8f0" stroke-dasharray="6 5"/>`;
    if((t==='b'||t==='b2')&&a!==0) svg+=`<line x1="${X(p)}" y1="0" x2="${X(p)}" y2="300" stroke="#e2e8f0" stroke-dasharray="6 5"/>`;
    $('p31Svg').innerHTML=svg;
    const form=a===0?n(q):(F[t].s(a,p)+plusq(q));
    $('p31Out').textContent=`f(x) = ${form}\n${nfo.why}\nD_f = ${txt(nfo.D)}\nB_f = ${a===0?'alleen de waarde '+n(q):txt(nfo.B)}`;
    used('p31-domein');
  });
})();
