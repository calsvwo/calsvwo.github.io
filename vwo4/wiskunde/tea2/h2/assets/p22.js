// Labs voor 2.2 Gebroken exponenten (gebruikt window.LabKit als die er is, anders eigen hulpfuncties)
(function(){
  const K=window.LabKit||{};
  const $=K.$||(id=>document.getElementById(id));
  const bind=K.bind||((ids,fn)=>{ ids.forEach(i=>$(i).addEventListener('input',fn)); fn(); });
  const seen={};
  const used=K.used||(id=>{ if(!seen[id]) seen[id]=1; else if(seen[id]===1){ seen[id]=2; if(window.Game) Game.addXP(10,'lab-'+id); } });
  const nl=(x,d)=>{ if(!isFinite(x)) return '–'; let s=(+x.toFixed(d)).toString(); return s.replace('.',','); };
  const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
  const sup=n=>String(n).split('').map(c=>SUP[c]||c).join('');
  const root=(n,x)=>n===1?String(x):n===2?`√${x}`:n===3?`∛${x}`:`${sup(n)}√${x}`;
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const isInt=x=>Math.abs(x-Math.round(x))<1e-9;

  // 1. Breukexponent-lab: y = g^x met het punt x = m/n
  function expLab(){
    bind(['p22g','p22m','p22n'],()=>{
      const g=+$('p22g').value, m=+$('p22m').value, n=+$('p22n').value, e=m/n, y=Math.pow(g,e);
      $('p22go').textContent=g; $('p22mo').textContent=m; $('p22no').textContent=n;
      const x0=Math.min(-1,e), x1=Math.max(2,e), X=x=>40+(x-x0)/(x1-x0)*360;
      let ymax=Math.max(4,Math.min(Math.pow(g,x1),Math.max(4,y*1.3)));
      const Y=v=>225-Math.min(v,ymax*1.05)/ymax*200;
      let pts=[]; for(let i=0;i<=200;i++){ const x=x0+(x1-x0)*i/200, v=Math.pow(g,x); if(v<=ymax*1.05) pts.push(`${X(x).toFixed(1)},${Y(v).toFixed(1)}`); }
      let grid=''; for(let k=Math.ceil(x0);k<=Math.floor(x1);k++){ grid+=`<line x1="${X(k)}" y1="20" x2="${X(k)}" y2="225" stroke="#334155"/><text x="${X(k)-4}" y="242" fill="#94a3b8" font-size="12">${k}</text>`; }
      const out=y<=ymax*1.05;
      $('p22expSvg').innerHTML=`${grid}
        <line x1="40" y1="225" x2="405" y2="225" stroke="#e2e8f0"/><line x1="${X(0)}" y1="15" x2="${X(0)}" y2="230" stroke="#e2e8f0"/>
        <text x="${X(0)+6}" y="22" fill="#e2e8f0" font-size="13">y</text><text x="398" y="218" fill="#e2e8f0" font-size="13">x</text>
        <text x="${X(0)-26}" y="${Y(ymax)+4}" fill="#94a3b8" font-size="11">${nl(ymax,1)}</text>
        <polyline points="${pts.join(' ')}" fill="none" stroke="#38bdf8" stroke-width="3"/>
        ${out?`<line x1="${X(e)}" y1="225" x2="${X(e)}" y2="${Y(y)}" stroke="#f472b6" stroke-dasharray="5 4" stroke-width="2"/>
        <line x1="${X(0)}" y1="${Y(y)}" x2="${X(e)}" y2="${Y(y)}" stroke="#f472b6" stroke-dasharray="5 4" stroke-width="2"/>
        <circle cx="${X(e)}" cy="${Y(y)}" r="6" fill="#f472b6"/>`:''}
        <text x="60" y="30" fill="#f59e0b" font-size="15" font-weight="700">y = ${g}<tspan dy="-6" font-size="11">x</tspan></text>`;
      const d=gcd(m,n), ms=m/d, ns=n/d;
      let L=[`${g}^(${m}/${n})`];
      if(d>1) L.push(`= ${g}^(${ms}/${ns})   (breuk vereenvoudigd)`);
      if(m===0){ L.push('= 1   (alles tot de macht 0 is 1)'); }
      else {
        const am=Math.abs(ms), neg=ms<0, rt=Math.pow(g,1/ns);
        const body=ns===1?`${g}${am===1?'':sup(am)}`:root(ns,am===1?g:`(${g}${sup(am)})`);
        L.push(neg?`= 1 / ${g}^(${am}/${ns}) = 1 / ${body}`:`= ${body}`);
        if(ns>1&&isInt(rt)) L.push(neg?`= 1 / (${root(ns,g)})${am===1?'':sup(am)} = 1 / ${Math.round(rt)}${am===1?'':sup(am)} = 1 / ${Math.round(Math.pow(rt,am))}`:`= (${root(ns,g)})${am===1?'':sup(am)} = ${Math.round(rt)}${am===1?'':sup(am)} = ${Math.round(Math.pow(rt,am))}   ✔ wortel gaat precies op`);
      }
      L.push(`≈ ${nl(y,4)}`);
      if(!out) L.push('(punt valt boven de grafiek: maak g of m kleiner)');
      $('p22expOut').textContent=L.join('\n');
      used('p22-exp');
    });
  }

  // 2. Meeh-lab: H = ∛(c·G²) = c^(1/3)·G^(2/3)
  function meehLab(){
    bind(['p22dier','p22G'],()=>{
      const c=+$('p22dier').value, s=+$('p22G').value, G=s/10, a=Math.cbrt(c), H=a*Math.pow(G,2/3);
      $('p22Go').textContent=nl(G,1);
      const Gmax=100, Hmax=a*Math.pow(Gmax,2/3), X=x=>45+x/Gmax*355, Y=h=>225-h/Hmax*200;
      let pts=[]; for(let i=0;i<=200;i++){ const x=Gmax*i/200; pts.push(`${X(x).toFixed(1)},${Y(a*Math.pow(x,2/3)).toFixed(1)}`); }
      let tick=''; for(let k=0;k<=100;k+=20) tick+=`<text x="${X(k)-6}" y="242" fill="#94a3b8" font-size="11">${k}</text>`;
      $('p22meehSvg').innerHTML=`<line x1="45" y1="225" x2="405" y2="225" stroke="#e2e8f0"/><line x1="45" y1="15" x2="45" y2="225" stroke="#e2e8f0"/>${tick}
        <text x="370" y="218" fill="#e2e8f0" font-size="12">G (kg)</text><text x="50" y="18" fill="#e2e8f0" font-size="12">H (dm²)</text>
        <text x="8" y="${Y(Hmax)+4}" fill="#94a3b8" font-size="11">${nl(Hmax,0)}</text>
        <polyline points="${pts.join(' ')}" fill="none" stroke="#22c55e" stroke-width="3"/>
        <line x1="${X(G)}" y1="225" x2="${X(G)}" y2="${Y(H)}" stroke="#f59e0b" stroke-dasharray="5 4" stroke-width="2"/>
        <circle cx="${X(G)}" cy="${Y(H)}" r="6" fill="#f59e0b"/>`;
      $('p22meehOut').textContent=`H = ∛(c · G²) = ∛(${nl(c,1)} × ${nl(G,1)}²) = ∛${nl(c*G*G,1)}\n`+
        `H ≈ ${nl(H,1)} dm² ≈ ${nl(H*100,0)} cm²\n`+
        `Vorm H = a · G^b: a = ${nl(c,1)}^(1/3) ≈ ${nl(a,2)} en b = 2/3`;
      used('p22-meeh');
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{
    [['p22expSvg',expLab],['p22meehSvg',meehLab]].forEach(([id,fn])=>{ if(document.getElementById(id)) fn(); });
  });
})();
