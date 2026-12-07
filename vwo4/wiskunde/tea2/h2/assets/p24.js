// Lab voor 2.4 Vergelijkingen oplossen: grafiek van y = x^n snijden met y = c (gebruikt window.LabKit)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,r,bind,used}=K;
  // exponenten: [waarde, label, soort]  soort: 'pos' (positief geheel), 'neg' (negatief geheel), 'gebr' (gebroken/decimaal, x >= 0)
  const NS=[[-4,'−4','neg'],[-3,'−3','neg'],[-2,'−2','neg'],[-1,'−1','neg'],[1/3,'⅓','gebr'],[1/2,'½','gebr'],[2/3,'⅔','gebr'],
            [1.35,'1,35','gebr'],[1.5,'1½','gebr'],[2,'2','pos'],[3,'3','pos'],[4,'4','pos'],[5,'5','pos'],[6,'6','pos']];
  const X0=-3,X1=3,Y0=-10,Y1=10, px=x=>20+(x-X0)/(X1-X0)*380, py=y=>280-(y-Y0)/(Y1-Y0)*260;
  const sup=s=>`<tspan dy="-7" font-size="11">${s}</tspan><tspan dy="7"></tspan>`;
  const f=(x,n,s)=>{ if(s==='gebr'&&x<0) return NaN; if(s==='neg'&&Math.abs(x)<1e-9) return NaN; return Math.sign(x)**(Number.isInteger(n)?Math.abs(n)%2:0)*Math.pow(Math.abs(x),n); };
  function lab(){
    bind(['p24n','p24c'],()=>{
      const [n,lbl,s]=NS[+$('p24n').value], c=+$('p24c').value;
      $('p24no').textContent=lbl; $('p24co').textContent=r(c,3);
      // grafiek
      let g='', seg=[];
      const segs=[];
      for(let i=0;i<=600;i++){ const x=X0+i*(X1-X0)/600, y=f(x,n,s);
        if(!isFinite(y)||y<Y0-2||y>Y1+2){ if(seg.length>1) segs.push(seg); seg=[]; continue; }
        seg.push(`${px(x).toFixed(1)},${py(Math.max(Y0-2,Math.min(Y1+2,y))).toFixed(1)}`); }
      if(seg.length>1) segs.push(seg);
      for(let k=-2;k<=2;k++) if(k) g+=`<line x1="${px(k)}" y1="20" x2="${px(k)}" y2="280" stroke="#334155"/>`;
      for(let k=-8;k<=8;k+=2) if(k) g+=`<line x1="20" y1="${py(k)}" x2="400" y2="${py(k)}" stroke="#334155"/>`;
      g+=`<line x1="20" y1="${py(0)}" x2="400" y2="${py(0)}" stroke="#94a3b8"/><line x1="${px(0)}" y1="20" x2="${px(0)}" y2="280" stroke="#94a3b8"/>`;
      for(let k=-2;k<=2;k++) if(k) g+=`<text x="${px(k)-4}" y="${py(0)+14}" fill="#94a3b8" font-size="11">${k}</text>`;
      for(let k=-8;k<=8;k+=4) if(k) g+=`<text x="${px(0)+4}" y="${py(k)+4}" fill="#94a3b8" font-size="11">${k}</text>`;
      g+=`<defs><clipPath id="p24clip"><rect x="20" y="20" width="380" height="260"/></clipPath></defs><g clip-path="url(#p24clip)">`;
      segs.forEach(sg=>g+=`<polyline points="${sg.join(' ')}" fill="none" stroke="#38bdf8" stroke-width="3"/>`);
      g+=`<line x1="20" y1="${py(c)}" x2="400" y2="${py(c)}" stroke="#f472b6" stroke-width="2.5" stroke-dasharray="7 4"/>`;
      // oplossingen
      let sol=[], txt='';
      const nm=lbl;
      if(s==='pos'){
        if(c===0){ sol=[0]; txt='c = 0 → x = 0 (één oplossing)'; }
        else if(n%2===1){ const v=Math.sign(c)*Math.pow(Math.abs(c),1/n); sol=[v]; txt=`n = ${n} is oneven → één oplossing:\nx = ${n===1?'':n+'e-machtswortel van '}${r(c,3)} ≈ ${r(v,3)}`; }
        else if(c>0){ const v=Math.pow(c,1/n); sol=[v,-v]; txt=`n = ${n} is even en c > 0 → twee oplossingen:\nx ≈ ${r(v,3)} of x ≈ −${r(v,3)}`; }
        else { txt=`n = ${n} is even en c < 0 → geen oplossing\n(x${n===2?'²':'^'+n} is nooit negatief)`; }
      } else if(s==='neg'){
        const k=-n;
        if(c===0) txt=`x^${lbl} = 1/x^${k} wordt nooit 0 → geen oplossing`;
        else if(k%2===1){ const v=Math.sign(c)*Math.pow(Math.abs(1/c),1/k); sol=[v]; txt=`x^${lbl} = ${r(c,3)} → x^${k} = 1/${r(c,3)}\nk = ${k} oneven → één oplossing: x ≈ ${r(v,3)}`; }
        else if(c>0){ const v=Math.pow(1/c,1/k); sol=[v,-v]; txt=`x^${lbl} = ${r(c,3)} → x^${k} = 1/${r(c,3)}\neven en positief → x ≈ ${r(v,3)} of x ≈ −${r(v,3)}`; }
        else txt=`x^${lbl} = 1/x^${k} is altijd positief → geen oplossing`;
      } else {
        if(c>0){ const v=Math.pow(c,1/n); sol=[v]; txt=`gebroken exponent (x ≥ 0): x = c^(1/a)\nx = ${r(c,3)}^(1/${lbl}) ≈ ${r(v,3)}`; }
        else if(c===0){ sol=[0]; txt='c = 0 → x = 0'; }
        else txt=`x^${lbl} is voor x ≥ 0 nooit negatief → geen oplossing`;
      }
      sol.forEach(x=>{ if(x>=X0&&x<=X1) g+=`<circle cx="${px(x)}" cy="${py(c)}" r="6" fill="#22c55e" stroke="#fff" stroke-width="1.5"/>`; });
      g+=`</g><text x="26" y="38" fill="#38bdf8" font-size="15" font-weight="700">y = x${sup(lbl)}</text>
        <text x="320" y="${Math.min(272,Math.max(36,py(c)-6))}" fill="#f472b6" font-size="14" font-weight="700">y = ${r(c,3)}</text>`;
      $('p24Svg').innerHTML=g;
      const out=sol.filter(x=>x<X0||x>X1).length?'\n(een oplossing ligt buiten het venster)':'';
      $('p24Out').textContent=`Vergelijking: x^${nm} = ${r(c,3)}\nAantal snijpunten: ${sol.length}\n`+txt+out;
      used('p24-lab');
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{ if(document.getElementById('p24Svg')) lab(); });
})();
