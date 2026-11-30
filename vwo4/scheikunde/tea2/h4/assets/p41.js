// Lab voor 4.1 Formules van zouten: ionen-combinator (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,bind,used}=K;
  // [formule-html, naam, lading, samengesteld?, atomen, meer ladingen mogelijk?]
  const POS=[
    ['Na','natrium',1,0,{Na:1}],['K','kalium',1,0,{K:1}],['Ag','zilver',1,0,{Ag:1}],
    ['NH<sub>4</sub>','ammonium',1,1,{N:1,H:4}],['Cu','koper(I)',1,0,{Cu:1},1],
    ['Mg','magnesium',2,0,{Mg:1}],['Ca','calcium',2,0,{Ca:1}],['Ba','barium',2,0,{Ba:1}],
    ['Zn','zink',2,0,{Zn:1}],['Cu','koper(II)',2,0,{Cu:1},1],['Fe','ijzer(II)',2,0,{Fe:1},1],
    ['Pb','lood(II)',2,0,{Pb:1},1],['Fe','ijzer(III)',3,0,{Fe:1},1],['Al','aluminium',3,0,{Al:1}],
    ['Pb','lood(IV)',4,0,{Pb:1},1]];
  const NEG=[
    ['F','fluoride',1,0,{F:1}],['Cl','chloride',1,0,{Cl:1}],['Br','bromide',1,0,{Br:1}],['I','jodide',1,0,{I:1}],
    ['O','oxide',2,0,{O:1}],['S','sulfide',2,0,{S:1}],['OH','hydroxide',1,1,{O:1,H:1}],
    ['NO<sub>3</sub>','nitraat',1,1,{N:1,O:3}],['NO<sub>2</sub>','nitriet',1,1,{N:1,O:2}],
    ['SO<sub>4</sub>','sulfaat',2,1,{S:1,O:4}],['SO<sub>3</sub>','sulfiet',2,1,{S:1,O:3}],
    ['CO<sub>3</sub>','carbonaat',2,1,{C:1,O:3}],['HCO<sub>3</sub>','waterstofcarbonaat',1,1,{H:1,C:1,O:3}],
    ['PO<sub>4</sub>','fosfaat',3,1,{P:1,O:4}],['CH<sub>3</sub>COO','acetaat',1,1,{C:2,H:3,O:2}]];
  const sup=(z,s)=>(z>1?z:'')+s;
  const SUB='₀₁₂₃₄₅₆₇₈₉', SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
  const uni=(h,z,s)=>h.replace(/<sub>(\d+)<\/sub>/g,(m,d)=>d.split('').map(c=>SUB[c]).join(''))+(z>1?SUP[z]:'')+(s==='+'?'⁺':'⁻');
  const opt=(a,s)=>a.map((x,i)=>`<option value="${i}">${uni(x[0],x[2],s)} – ${x[1]}</option>`).join('');
  const ps=$('p41pos'), ns=$('p41neg'); if(!ps||!ns) return;
  ps.innerHTML=opt(POS,'+'); ns.innerHTML=opt(NEG,'−'); ps.value=12; ns.value=9;
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  const part=(ion,n)=>n===1?ion[0]:(ion[3]?`(${ion[0]})`:ion[0])+`<sub>${n}</sub>`;
  const svgTxt=h=>h.replace(/<sub>(\d+)<\/sub>/g,'<tspan baseline-shift="sub" font-size="70%">$1</tspan>');
  function chip(x,y,ion,s,col){
    const w=Math.max(46,ion[0].replace(/<[^>]+>/g,'').length*11+28);
    return `<rect x="${x-w/2}" y="${y-18}" width="${w}" height="36" rx="18" fill="${col}" opacity=".9"/>`+
      `<text x="${x}" y="${y+6}" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="700">${svgTxt(ion[0])}<tspan baseline-shift="super" font-size="11">${sup(ion[2],s)}</tspan></text>`;
  }
  bind(['p41pos','p41neg'],()=>{
    const P=POS[+ps.value], N=NEG[+ns.value], g=gcd(P[2],N[2]), np=N[2]/g, nn=P[2]/g;
    const f=part(P,np)+part(N,nn), name=P[1]+N[1];
    const at={}; [[P,np],[N,nn]].forEach(([ion,k])=>Object.entries(ion[4]).forEach(([e,c])=>at[e]=(at[e]||0)+c*k));
    const tot=Object.values(at).reduce((a,b)=>a+b,0);
    let svg='';
    for(let i=0;i<np;i++) svg+=chip(70, 40+i*50, P,'+','#38bdf8');
    for(let i=0;i<nn;i++) svg+=chip(350, 40+i*50, N,'−','#f472b6');
    const hp=40+(np-1)*25, hn=40+(nn-1)*25;
    svg+=`<text x="70" y="${Math.max(np,nn)*50+30}" text-anchor="middle" fill="#38bdf8" font-size="14">${np} × ${P[2]}+ = ${np*P[2]}+</text>`;
    svg+=`<text x="350" y="${Math.max(np,nn)*50+30}" text-anchor="middle" fill="#f472b6" font-size="14">${nn} × ${N[2]}− = ${nn*N[2]}−</text>`;
    svg+=`<text x="210" y="${(hp+hn)/2-10}" text-anchor="middle" fill="#22c55e" font-size="22" font-weight="700">${svgTxt(f)}</text>`;
    svg+=`<text x="210" y="${(hp+hn)/2+16}" text-anchor="middle" fill="#e2e8f0" font-size="14">${name}</text>`;
    const h=Math.max(np,nn)*50+45; $('p41ionSvg').setAttribute('viewBox',`0 0 420 ${Math.max(h,120)}`);
    $('p41ionSvg').innerHTML=svg;
    const plain=s=>s.replace(/<sub>(\d+)<\/sub>/g,(m,d)=>d.split('').map(c=>'₀₁₂₃₄₅₆₇₈₉'[c]).join(''));
    $('p41ionOut').textContent=
      `Ladingen: ${plain(P[0])} is ${sup(P[2],'+')}, ${plain(N[0])} is ${sup(N[2],'−')}\n`+
      `Neutraal: ${np} × ${P[2]}+ = ${nn} × ${N[2]}− = ${np*P[2]} → verhouding ${np} : ${nn}\n`+
      `Verhoudingsformule: ${plain(f)}`+((P[3]&&np>1)||(N[3]&&nn>1)?'  (samengesteld ion vaker dan 1× → haakjes)':'')+`\n`+
      `Systematische naam: ${name}`+(P[5]?`  (${P[1].split('(')[0]} kan meer ladingen hebben → Romeins cijfer)`:'')+`\n`+
      `Eén formule-eenheid: ${np+nn} ionen, ${tot} atomen (`+Object.entries(at).map(([e,c])=>c+' '+e).join(', ')+`)\n`+
      `Let op: niet elk zout dat je zo kunt maken, bestaat ook echt.`;
    used('p41-ion');
  });
})();
