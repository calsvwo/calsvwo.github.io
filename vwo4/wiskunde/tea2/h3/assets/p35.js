// Labs voor 3.5 Vergelijkingen oplossen (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,r,bind,used}=K;
  const nl=x=>{ const v=Math.round(x*1000)/1000; return (Object.is(v,-0)?0:v).toString().replace('.',','); };
  const W=420,H=280;
  const sg=v=>v<0?` − ${nl(-v)}`:` + ${nl(v)}`; // ' + 2' of ' − 1'
  const lin=(a,b)=>`${a===1?'':a===-1?'−':nl(a)}x${sg(b)}`.replace(/^−?0x/,'');
  // tekenhulp: assen en een functie als polyline
  function frame(x0,x1,y0,y1){
    const X=x=>(x-x0)/(x1-x0)*W, Y=y=>H-(y-y0)/(y1-y0)*H;
    let s='';
    const sx=Math.max(1,Math.round((x1-x0)/10)), sy=Math.pow(10,Math.floor(Math.log10((y1-y0)/2)));
    for(let x=Math.ceil(x0/sx)*sx;x<=x1;x+=sx) s+=`<line x1="${X(x)}" y1="0" x2="${X(x)}" y2="${H}" stroke="#1e293b"/>`+(x?`<text x="${X(x)+2}" y="${Math.min(H-4,Math.max(12,Y(0)+13))}" fill="#94a3b8" font-size="10">${x}</text>`:'');
    for(let y=Math.ceil(y0/sy)*sy;y<=y1;y+=sy) s+=`<line x1="0" y1="${Y(y)}" x2="${W}" y2="${Y(y)}" stroke="#1e293b"/>`+(y?`<text x="${Math.min(W-30,Math.max(2,X(0)+3))}" y="${Y(y)-2}" fill="#94a3b8" font-size="10">${y}</text>`:'');
    s+=`<line x1="0" y1="${Y(0)}" x2="${W}" y2="${Y(0)}" stroke="#64748b" stroke-width="1.5"/><line x1="${X(0)}" y1="0" x2="${X(0)}" y2="${H}" stroke="#64748b" stroke-width="1.5"/>`;
    const plot=(f,col,dash,a=x0,b=x1)=>{
      let pts=[], out='';
      const flush=()=>{ if(pts.length>1) out+=`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="3"${dash?' stroke-dasharray="7 5"':''}/>`; pts=[]; };
      for(let i=0;i<=400;i++){ const x=a+(b-a)*i/400, y=f(x);
        if(!isFinite(y)||y<y0-(y1-y0)||y>y1+(y1-y0)){ flush(); continue; }
        pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`); }
      flush(); return out;
    };
    return {X,Y,s,plot};
  }

  // 1. Wortel-lab: a·x + b = √(x + c)
  function wortelLab(){
    if(!$('p35wSvg')) return;
    bind(['p35wa','p35wb','p35wc'],()=>{
      const a=+$('p35wa').value, b=+$('p35wb').value, c=+$('p35wc').value;
      $('p35wao').textContent=nl(a); $('p35wbo').textContent=nl(b); $('p35wco').textContent=nl(c);
      const F=frame(-4,8,-5,6);
      let svg=F.s+F.plot(x=>a*x+b,'#38bdf8',false)
        +F.plot(x=>Math.sqrt(x+c),'#22c55e',false,-c,8)
        +F.plot(x=>-Math.sqrt(x+c),'#f472b6',true,-c,8);
      // (ax+b)² = x + c → a²x² + (2ab−1)x + (b²−c) = 0
      const A=a*a, B=2*a*b-1, C=b*b-c;
      let xs=[], txt=`Kwadrateren: (${lin(a,b)})² = x${sg(c)}\n`;
      if(A===0){ xs=[-C/B]; txt+=`→ ${nl(B)}x${sg(C)} = 0\n`; }
      else {
        const D=B*B-4*A*C;
        txt+=`→ ${nl(A)}x²${sg(B)}x${sg(C)} = 0,  D = ${nl(D)}\n`;
        if(D<-1e-12) txt+='D < 0: geen uitkomsten, dus geen oplossing.\n';
        else if(Math.abs(D)<1e-12) xs=[-B/(2*A)];
        else xs=[(-B-Math.sqrt(D))/(2*A),(-B+Math.sqrt(D))/(2*A)];
      }
      let good=[];
      xs.forEach(x=>{
        const L=a*x+b, ok=x+c>=-1e-12&&L>=-1e-9, R=Math.sqrt(Math.max(0,x+c));
        txt+=`x = ${r(x,3)}: links ${r(L,3)}, rechts √${r(x+c,3)} = ${r(R,3)} → ${ok?'✓ voldoet':'✗ voldoet niet (links negatief)'}\n`;
        if(ok) good.push(x);
        const px=F.X(x), py=F.Y(L);
        svg+=ok?`<circle cx="${px}" cy="${py}" r="6" fill="#22c55e" stroke="#fff" stroke-width="2"/>`
               :`<g stroke="#ef4444" stroke-width="3"><line x1="${px-6}" y1="${py-6}" x2="${px+6}" y2="${py+6}"/><line x1="${px-6}" y1="${py+6}" x2="${px+6}" y2="${py-6}"/></g>`;
      });
      txt+=good.length?`Oplossing: ${good.map(x=>'x = '+r(x,3)).join(' ∨ ')}`:'Er is geen oplossing.';
      svg+=`<text x="8" y="18" fill="#38bdf8" font-size="13" font-weight="700">y = ${lin(a,b)}</text><text x="8" y="34" fill="#22c55e" font-size="13" font-weight="700">y = √(x${sg(c)})</text><text x="8" y="50" fill="#f472b6" font-size="13" font-weight="700">y = −√(x${sg(c)})</text>`;
      $('p35wSvg').innerHTML=svg; $('p35wOut').textContent=txt;
      used('p35-wortel');
    });
  }

  // 2. Venster-lab: 3x² = 2^x
  function vensterLab(){
    if(!$('p35vSvg')) return;
    const YM=[10,20,50,100,200,500], sols=[-0.48759,0.74829,7.33427];
    bind(['p35vx','p35vy'],()=>{
      const xm=+$('p35vx').value, ym=YM[+$('p35vy').value];
      $('p35vxo').textContent=nl(xm); $('p35vyo').textContent=ym;
      const F=frame(-2,xm,-ym/5,ym);
      let svg=F.s+F.plot(x=>3*x*x,'#38bdf8',false)+F.plot(x=>Math.pow(2,x),'#f59e0b',false);
      let seen=0, txt='Y1 = 3X², Y2 = 2^X\n';
      sols.forEach(x=>{
        const y=3*x*x, vis=x<=xm&&y<=ym;
        if(vis){ seen++; svg+=`<circle cx="${F.X(x)}" cy="${F.Y(y)}" r="6" fill="#22c55e" stroke="#fff" stroke-width="2"/>`; txt+=`snijpunt zichtbaar: x ≈ ${r(x,3)}\n`; }
      });
      txt+=`Zichtbaar: ${seen} van de 3 snijpunten.`+(seen<3?' Maak het venster groter!':' 🎉 Nu zie je ze allemaal.');
      svg+=`<text x="8" y="18" fill="#38bdf8" font-size="13" font-weight="700">y = 3x²</text><text x="8" y="34" fill="#f59e0b" font-size="13" font-weight="700">y = 2^x</text>`;
      $('p35vSvg').innerHTML=svg; $('p35vOut').textContent=txt;
      used('p35-venster');
    });
  }

  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',()=>{wortelLab();vensterLab();}):(wortelLab(),vensterLab());
})();
