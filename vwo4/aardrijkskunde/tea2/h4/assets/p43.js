// Lab voor 4.3 Bevolking: spreiding en groei (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,r,bind,used}=K;
  // Knooppunten (tijd 0-100) voor geboorte- en sterftecijfer in promille
  const GB=[[0,40],[40,40],[68,13],[85,10],[100,8]];
  const ST=[[0,36],[18,34],[46,10],[70,9],[85,10],[100,12]];
  function interp(pts,t){
    for(let i=0;i<pts.length-1;i++){const [a,va]=pts[i],[b,vb]=pts[i+1];
      if(t<=b){const u=(t-a)/(b-a), s=(1-Math.cos(Math.PI*u))/2; return va+(vb-va)*s;}}
    return pts[pts.length-1][1];
  }
  const wobble=t=>t<20?2*Math.sin(t*0.8):0;    // fase 1: sterfte schommelt (epidemieen, misoogsten)
  const G=t=>interp(GB,t), S=t=>interp(ST,t)+wobble(t);
  const FASE=[
    [0,20,'Fase 1','Hoog geboorte- én sterftecijfer: de bevolking groeit nauwelijks.','Piramide met brede basis en snel smaller wordend: veel kinderen, weinig ouderen.'],
    [20,40,'Fase 2','Sterftecijfer daalt snel (betere voeding, hygiëne, zorg), geboortecijfer blijft hoog: snelle groei.','Bolivia en Peru zaten in 1970 nog in deze fase.'],
    [40,60,'Fase 3','Geboortecijfer daalt (welvaart, verstedelijking, gezinsplanning): groei nog groot maar afnemend.','Brazilië had in 1970 een tussenpositie: fase 3.'],
    [60,80,'Fase 4','Geboorte- én sterftecijfer laag: kleine natuurlijke groei.','Argentinië, Uruguay en Chili zaten al in 1970 in fase 4; nu de meeste Zuid-Amerikaanse landen.'],
    [80,101,'Fase 5','Geboortecijfer zakt onder het sterftecijfer (vergrijzing): natuurlijke groei klein of negatief.','Piramide met smalle basis en brede top.']];
  // Piramide: breedte per leeftijdsgroep (0-9 ... 80+), sjabloon per fasemidden
  const TPL={10:[1,.78,.6,.46,.34,.24,.15,.08,.03],30:[1,.84,.7,.57,.45,.34,.23,.13,.05],
             50:[.85,.85,.78,.66,.54,.42,.3,.18,.08],70:[.62,.66,.7,.72,.7,.6,.48,.32,.16],90:[.45,.5,.56,.62,.66,.64,.56,.42,.26]};
  function shape(t){
    const ks=[10,30,50,70,90]; if(t<=10) return TPL[10]; if(t>=90) return TPL[90];
    let i=0; while(t>ks[i+1]) i++; const u=(t-ks[i])/(ks[i+1]-ks[i]);
    return TPL[ks[i]].map((v,j)=>v+(TPL[ks[i+1]][j]-v)*u);
  }
  bind(['p43t'],()=>{
    const t=+$('p43t').value, g=G(t), s=S(t), ng=g-s, f=FASE.find(x=>t>=x[0]&&t<x[1]);
    $('p43to').textContent=f[2];
    // grafiek: x 30-260, y: 0 promille = 220, 45 promille = 20
    const X=v=>30+v*2.3, Y=v=>220-v*(200/45);
    let pg='',ps='',area='';
    for(let v=0;v<=100;v+=1){pg+=(v?'L':'M')+X(v)+','+Y(G(v)); ps+=(v?'L':'M')+X(v)+','+Y(S(v));}
    for(let v=0;v<=t;v+=1) area+=(v?'L':'M')+X(v)+','+Y(G(v));
    for(let v=Math.floor(t);v>=0;v-=1) area+='L'+X(v)+','+Y(S(v));
    let bands='';
    FASE.forEach((x,i)=>{bands+=`<rect x="${X(x[0])}" y="20" width="${X(Math.min(x[1],100))-X(x[0])}" height="200" fill="${i%2?'#1e293b':'#0f172a'}" opacity=".7"/><text x="${(X(x[0])+X(Math.min(x[1],100)))/2}" y="236" fill="${x===f?'#f59e0b':'#94a3b8'}" font-size="11" text-anchor="middle">${i+1}</text>`;});
    const w=shape(t); let pyr='';
    w.forEach((v,j)=>{const y=212-j*20, len=v*62, c=j<2?'#22c55e':(j<7?'#ef4444':'#38bdf8');
      pyr+=`<rect x="${345-len}" y="${y}" width="${len}" height="16" fill="${c}"/><rect x="347" y="${y}" width="${len}" height="16" fill="${c}"/>`;});
    $('p43trSvg').innerHTML=`${bands}
      <path d="${area}Z" fill="#f59e0b" opacity=".25"/>
      <path d="${pg}" stroke="#f472b6" stroke-width="3" fill="none"/><path d="${ps}" stroke="#38bdf8" stroke-width="3" fill="none"/>
      <line x1="${X(t)}" y1="20" x2="${X(t)}" y2="220" stroke="#e2e8f0" stroke-dasharray="4 4"/>
      <circle cx="${X(t)}" cy="${Y(g)}" r="5" fill="#f472b6"/><circle cx="${X(t)}" cy="${Y(s)}" r="5" fill="#38bdf8"/>
      <line x1="30" y1="220" x2="260" y2="220" stroke="#e2e8f0"/><line x1="30" y1="20" x2="30" y2="220" stroke="#e2e8f0"/>
      <text x="172" y="64" fill="#f472b6" font-size="12">geboortecijfer</text><text x="172" y="78" fill="#38bdf8" font-size="12">sterftecijfer</text>
      <text x="4" y="${Y(40)+4}" fill="#94a3b8" font-size="10">40‰</text><text x="4" y="${Y(20)+4}" fill="#94a3b8" font-size="10">20‰</text><text x="10" y="224" fill="#94a3b8" font-size="10">0</text>
      <text x="140" y="252" fill="#94a3b8" font-size="11" text-anchor="middle">fase → tijd</text>
      <text x="346" y="16" fill="#e2e8f0" font-size="12" text-anchor="middle">bevolkingspiramide</text>
      ${pyr}<text x="262" y="226" fill="#94a3b8" font-size="10">0–9</text><text x="262" y="66" fill="#94a3b8" font-size="10">80+</text>`;
    $('p43trOut').textContent=`${f[2]}: ${f[3]}\n`+
      `Geboortecijfer ≈ ${r(g,2)} ‰, sterftecijfer ≈ ${r(s,2)} ‰\n`+
      `Natuurlijke groei = ${r(g,2)} − ${r(s,2)} ≈ ${r(ng,2)} ‰ (${r(ng/10,2)} % per jaar)\n`+
      `👉 ${f[4]}`;
    used('p43-transitie');
  });
})();
