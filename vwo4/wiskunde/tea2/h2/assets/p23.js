// Lab voor 2.3 Machtsfuncties (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,r,bind,used}=K;
  if(!$('p23svg')) return;
  // exponenten: [teller, noemer]
  const N=[[-4,1],[-3,1],[-2,1],[-1,1],[1,4],[1,3],[1,2],[2,3],[1,1],[3,2],[2,1],[3,1],[4,1],[5,1]];
  const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','/':'ᐟ'};
  const expTxt=([p,q])=>q===1?String(p):p+'/'+q;
  const sup=s=>s.split('').map(c=>SUP[c]||c).join('');
  const num=x=>String(Math.round(x*100)/100).replace('.',',');
  const X0=210, Y0=160, SX=38, SY=28, XMAX=5.3, YMAX=5.4;
  const px=x=>X0+x*SX, py=y=>Y0-y*SY;
  const val=(a,[p,q],x)=>{
    if(q!==1){ if(x<0) return NaN; return a*Math.pow(x,p/q); }
    if(p<0 && x===0) return NaN;
    return a*Math.pow(x,p);
  };
  function curve(a,e,col,w){
    const [p,q]=e, out=[]; let seg=[];
    const x1=q!==1?0:-XMAX, steps=600;
    for(let i=0;i<=steps;i++){
      const x=x1+(XMAX-x1)*i/steps, y=val(a,e,x);
      if(!isFinite(y)||Math.abs(y)>YMAX+3){ if(seg.length>1) out.push(seg); seg=[]; continue; }
      seg.push(px(x).toFixed(1)+','+py(Math.max(-YMAX-1,Math.min(YMAX+1,y))).toFixed(1));
    }
    if(seg.length>1) out.push(seg);
    return out.map(s=>`<polyline points="${s.join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`).join('');
  }
  function grid(){
    let s='';
    for(let x=-5;x<=5;x++) s+=`<line x1="${px(x)}" y1="${py(YMAX)}" x2="${px(x)}" y2="${py(-YMAX)}" stroke="#1e293b"/>`+(x?`<text x="${px(x)-4}" y="${Y0+14}" fill="#64748b" font-size="10">${x}</text>`:'');
    for(let y=-5;y<=5;y++) s+=`<line x1="${px(-XMAX)}" y1="${py(y)}" x2="${px(XMAX)}" y2="${py(y)}" stroke="#1e293b"/>`+(y?`<text x="${X0+4}" y="${py(y)+4}" fill="#64748b" font-size="10">${y}</text>`:'');
    s+=`<line x1="${px(-XMAX)}" y1="${Y0}" x2="${px(XMAX)}" y2="${Y0}" stroke="#94a3b8" stroke-width="1.5"/><line x1="${X0}" y1="${py(YMAX)}" x2="${X0}" y2="${py(-YMAX)}" stroke="#94a3b8" stroke-width="1.5"/>`;
    s+=`<text x="${px(XMAX)-8}" y="${Y0-6}" fill="#94a3b8" font-size="12">x</text><text x="${X0+6}" y="${py(YMAX)+10}" fill="#94a3b8" font-size="12">y</text><text x="${X0-12}" y="${Y0+14}" fill="#94a3b8" font-size="10">O</text>`;
    return s;
  }
  function info(e){
    const [p,q]=e;
    if(q!==1) return {soort:'wortelfunctie (gebroken exponent): y = a·'+(q===2?'':sup(String(q)))+'√'+(p===1?'x':'(x'+sup(String(p))+')'),
      sym:'geen symmetrie: de grafiek bestaat alleen voor x ≥ 0', asym:'geen', dom:'x ≥ 0'};
    if(p<0){ const n=-p; return {soort:'gebroken functie: y = a / x'+sup(String(n)), sym:n%2?'puntsymmetrisch in O (oneven exponent)':'lijnsymmetrisch in de y-as (even exponent)', asym:'x = 0 (verticaal) en y = 0 (horizontaal)', dom:'x ≠ 0'}; }
    return {soort:p===1?'rechte lijn y = a·x (exponent 1)':'machtsfunctie met positieve gehele exponent', sym:p%2?'puntsymmetrisch in O (oneven exponent)':'lijnsymmetrisch in de y-as (even exponent)', asym:'geen', dom:'alle x'};
  }
  bind(['p23a','p23n','p23cmp','p23m'],()=>{
    const a=+$('p23a').value/10, e=N[+$('p23n').value], cmp=$('p23cmp').checked, m=N[+$('p23m').value];
    $('p23ao').textContent=num(a); $('p23no').textContent=expTxt(e); $('p23mo').textContent=expTxt(m);
    $('p23m').disabled=!cmp;
    const I=info(e); let s=grid();
    if(e[0]<0){ s+=`<line x1="${X0}" y1="${py(YMAX)}" x2="${X0}" y2="${py(-YMAX)}" stroke="#f472b6" stroke-width="2" stroke-dasharray="6 5"/><line x1="${px(-XMAX)}" y1="${Y0}" x2="${px(XMAX)}" y2="${Y0}" stroke="#f472b6" stroke-width="2" stroke-dasharray="6 5"/>`; }
    if(cmp) s+=curve(1,m,'#22c55e',2.5);
    s+=curve(a,e,'#38bdf8',3.5);
    if(a!==0){ const y1=val(a,e,1); if(Math.abs(y1)<=YMAX) s+=`<circle cx="${px(1)}" cy="${py(y1)}" r="5" fill="#f59e0b"/><text x="${px(1)+8}" y="${py(y1)-6}" fill="#f59e0b" font-size="12" font-weight="700">(1; ${num(a)})</text>`; }
    if(e[0]>0) s+=`<circle cx="${X0}" cy="${Y0}" r="4" fill="#f59e0b"/>`;
    s+=`<text x="10" y="16" fill="#38bdf8" font-size="14" font-weight="700">y = ${a===1?'':num(a)+'·'}x${sup(expTxt(e))}</text>`;
    if(cmp) s+=`<text x="10" y="34" fill="#22c55e" font-size="13" font-weight="700">y = x${sup(expTxt(m))}</text>`;
    $('p23svg').innerHTML=s;
    const f2=val(a,e,2), fm2=val(a,e,-2);
    let t=`Soort: ${I.soort}\nBestaat voor: ${I.dom}\nSymmetrie: ${I.sym}\nAsymptoten: ${I.asym}\n`+
      `f(1) = ${num(a)} · f(2) = ${isFinite(f2)?r(f2,3):"–"} · f(−2) = ${isFinite(fm2)?r(fm2,3):'bestaat niet'}`;
    if(a<0) t+=`\na < 0: de grafiek is gespiegeld in de x-as.`;
    if(cmp){ const ve=e[0]/e[1], vm=m[0]/m[1];
      t+=`\nVergelijk (a = 1): voor x > 1 ligt y = x${sup(expTxt(ve>=vm?e:m))} hoger, voor 0 < x < 1 juist y = x${sup(expTxt(ve>=vm?m:e))}.`;
      if(ve===vm) t=t.replace(/\nVergelijk.*$/,'\nVergelijk: dezelfde exponent, de grafieken vallen samen als a = 1.'); }
    $('p23out').textContent=t;
    used('p23-macht');
  });
})();
