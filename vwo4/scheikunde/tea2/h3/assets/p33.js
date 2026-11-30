// Labs voor 3.3 Binding tussen moleculen (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,r,bind,used}=K;
  const AM={H:1.008,C:12.01,N:14.01,O:16.00,F:19.00};
  // Stoffen en kookpunten uit het boek (figuur 3.18, 3.19, 3.23, opgave 29 en 38). vorm: 'r' = lang/recht, 'b' = bolvormig/vertakt
  // pol: dipoolmolecuul?  hb: aantal O–H/N–H-groepen
  const ST=[
    ['methaan',{C:1,H:4},112,'r',0,0],
    ['ethaan',{C:2,H:6},185,'r',0,0],
    ['propaan',{C:3,H:8},231,'r',0,0],
    ['butaan',{C:4,H:10},273,'r',0,0],
    ['methylpropaan',{C:4,H:10},261,'b',0,0],
    ['pentaan',{C:5,H:12},309,'r',0,0],
    ['dimethylpropaan',{C:5,H:12},283,'b',0,0],
    ['hexaan',{C:6,H:14},342,'r',0,0],
    ['fluormethaan',{C:1,H:3,F:1},195,'r',1,0],
    ['fluorethaan',{C:2,H:5,F:1},235,'r',1,0],
    ['methaanamine',{C:1,H:5,N:1},267,'r',1,1],
    ['ethaanamine',{C:2,H:7,N:1},290,'r',1,1],
    ['methanol',{C:1,H:4,O:1},338,'r',1,1],
    ['ethanol',{C:2,H:6,O:1},351,'r',1,1],
    ['propaan-1-ol',{C:3,H:8,O:1},370,'r',1,1],
    ['ethaan-1,2-diol',{C:2,H:6,O:2},471,'r',1,2],
    ['water',{H:2,O:1},373,'r',1,2]
  ];
  const M=f=>Object.entries(f).reduce((s,[e,n])=>s+AM[e]*n,0);
  const sub=n=>n>1?String(n).split('').map(d=>'₀₁₂₃₄₅₆₇₈₉'[d]).join(''):'';
  const formula=f=>['C','H','N','O','F'].filter(e=>f[e]).map(e=>e+sub(f[e])).join('');
  const kind=s=>s[5]?'#22c55e':s[4]?'#f59e0b':'#38bdf8';
  const bonds=s=>'vanderwaals'+(s[4]?' + dipool-dipool':'')+(s[5]?' + waterstofbruggen ('+s[5]+'× O–H/N–H)':'');

  // 1. Kookpunt-vergelijker
  function kpLab(){
    const opts=ST.map((s,i)=>`<option value="${i}">${s[0]}</option>`).join('');
    $('p33kA').innerHTML=opts; $('p33kB').innerHTML=opts; $('p33kA').value=3; $('p33kB').value=4;
    const X=m=>40+m*4.3, Y=T=>230-(T-100)*0.53;
    bind(['p33kA','p33kB'],()=>{
      const a=ST[+$('p33kA').value], b=ST[+$('p33kB').value], Ma=M(a[1]), Mb=M(b[1]);
      let svg=`<line x1="40" y1="230" x2="410" y2="230" stroke="#94a3b8"/><line x1="40" y1="20" x2="40" y2="230" stroke="#94a3b8"/>
        <text x="410" y="222" text-anchor="end" fill="#94a3b8" font-size="12">molecuulmassa (u) →</text>
        <text x="46" y="16" fill="#94a3b8" font-size="12">kookpunt (K)</text>`;
      [20,40,60,80].forEach(m=>svg+=`<text x="${X(m)-8}" y="245" fill="#94a3b8" font-size="11">${m}</text>`);
      [200,300,400].forEach(T=>svg+=`<text x="8" y="${Y(T)+4}" fill="#94a3b8" font-size="11">${T}</text><line x1="40" x2="410" y1="${Y(T)}" y2="${Y(T)}" stroke="#1e293b"/>`);
      ST.forEach(s=>{ svg+=`<circle cx="${X(M(s[1]))}" cy="${Y(s[2])}" r="5" fill="${kind(s)}" opacity=".45"/>`; });
      [[a,'A'],[b,'B']].forEach(([s,l])=>{ const x=X(M(s[1])), y=Y(s[2]);
        svg+=`<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#e2e8f0" stroke-width="3"/><text x="${l==='A'?x+11:x-24}" y="${y-8}" fill="#e2e8f0" font-weight="700" font-size="14">${l}</text>`; });
      svg+=`<circle cx="280" cy="160" r="5" fill="#38bdf8"/><text x="289" y="164" fill="#38bdf8" font-size="11">alleen vanderwaals</text>
        <circle cx="280" cy="176" r="5" fill="#f59e0b"/><text x="289" y="180" fill="#f59e0b" font-size="11">+ dipool-dipool</text>
        <circle cx="280" cy="192" r="5" fill="#22c55e"/><text x="289" y="196" fill="#22c55e" font-size="11">+ waterstofbruggen</text>`;
      $('p33kpSvg').innerHTML=svg;
      let why;
      if(a===b) why='Kies twee verschillende stoffen.';
      else {
        const hi=a[2]>b[2]?a:b, lo=hi===a?b:a, dM=Math.abs(Ma-Mb);
        if(hi[5]>lo[5]) why=`${hi[0]} heeft meer O–H/N–H-groepen → meer waterstofbruggen → sterkere binding tussen de moleculen.`;
        else if(hi[4]>lo[4]) why=`${hi[0]} bestaat uit dipoolmoleculen → naast vanderwaals ook dipool-dipoolbindingen.`;
        else if(hi[5]&&hi[1].O&&!lo[1].O) why=`Allebei waterstofbruggen, maar ${hi[0]} heeft O–H en ${lo[0]} N–H. In figuur 3.23 zie je dat O–H het kookpunt meer verhoogt dan N–H.`;
        else if(dM<0.05) why=`Zelfde molecuulmassa! ${hi[0]} is ${hi[3]==='r'?'langgerekt':'minder bolvormig'} → groter contactoppervlak → sterkere vanderwaalsbinding.`;
        else if((Ma>Mb)===(a===hi)) why=`Zelfde soort bindingen; ${hi[0]} heeft de grotere molecuulmassa → sterkere vanderwaalsbinding.`;
        else why='Let op: hier wint niet de zwaarste stof. Kijk naar de soorten bindingen.';
        why=`Hoogste kookpunt: ${hi[0]} (${hi[2]} K tegen ${lo[2]} K).\n💡 ${why}`;
      }
      $('p33kpOut').textContent=`A: ${a[0]} ${formula(a[1])}  M = ${r(Ma,4)} u  kookpunt ${a[2]} K\n   bindingen: ${bonds(a)}\n`+
        `B: ${b[0]} ${formula(b[1])}  M = ${r(Mb,4)} u  kookpunt ${b[2]} K\n   bindingen: ${bonds(b)}\n${why}`;
      used('p33-kp');
    });
  }

  // 2. Thermometer-lab: gas of niet bij temperatuur T?
  function tLab(){
    const pick=[2,3,5,7,10,12,13,16];
    bind(['p33T'],()=>{
      const T=+$('p33T').value; $('p33To').textContent=T; $('p33Tc').textContent=T-273;
      const Y=t=>235-(t-100)*0.5;
      let svg=`<line x1="20" y1="${Y(T)}" x2="415" y2="${Y(T)}" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="22" y="${Y(T)-5}" fill="#ef4444" font-size="12" font-weight="700">T = ${T} K</text>`;
      const gas=[], nog=[];
      pick.forEach((i,k)=>{ const s=ST[i], x=30+k*49, g=T>s[2]; (g?gas:nog).push(s[0]);
        svg+=`<rect x="${x}" y="${Y(s[2])}" width="34" height="${235-Y(s[2])}" rx="4" fill="${kind(s)}" opacity="${g?0.35:0.9}"/>
          <text x="${x+17}" y="${Y(s[2])-4}" text-anchor="middle" fill="#e2e8f0" font-size="10">${s[2]}</text>
          <text x="${x+17}" y="250" text-anchor="middle" fill="#e2e8f0" font-size="9">${s[0].replace('propaan-1-ol','prop-1-ol').replace('methaanamine','meth.amine')}</text>
          <text x="${x+17}" y="${Math.min(Y(s[2])+22,228)}" text-anchor="middle" font-size="16">${g?'💨':'💧'}</text>`; });
      $('p33tSvg').innerHTML=svg;
      $('p33tOut').textContent=`T = ${T} K = ${T-273} °C\nBoven het kookpunt (gas, alle bindingen tussen de moleculen verbroken): ${gas.join(', ')||'–'}\n`+
        `Onder het kookpunt (vloeibaar of vast): ${nog.join(', ')||'–'}`;
      used('p33-t');
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{
    [['p33kpSvg',kpLab],['p33tSvg',tLab]].forEach(([id,fn])=>{ if(document.getElementById(id)) fn(); });
  });
})();
