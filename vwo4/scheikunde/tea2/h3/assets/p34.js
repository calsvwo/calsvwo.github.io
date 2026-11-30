// Labs voor 3.4 Oplossen (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,bind,used}=K;
  const sub=s=>s.replace(/(\d+)/g,'<sub>$1</sub>');

  // 1. Staart-lab: CnH(2n+1)OH, steeds langere hydrofobe staart
  const NAMEN=['methanol','ethanol','propaan-1-ol','butaan-1-ol','pentaan-1-ol','hexaan-1-ol','heptaan-1-ol','octaan-1-ol','nonaan-1-ol','decaan-1-ol'];
  function staartLab(){
    bind(['p34n'],()=>{
      const n=+$('p34n').value; $('p34no').textContent=n;
      const dx=Math.min(40,330/n), x0=30, y=85;
      let s='';
      const xe=x0+n*dx;
      s+=`<rect x="${x0-14}" y="${y-42}" width="${n*dx}" height="84" rx="10" fill="#f59e0b" opacity=".18" stroke="#f59e0b" stroke-dasharray="5 4"/>`;
      s+=`<text x="${x0-10}" y="${y+60}" fill="#f59e0b" font-size="13">hydrofobe staart (${n} C, ${2*n+1} H aan C)</text>`;
      for(let i=0;i<n;i++){
        const x=x0+i*dx+dx/2-6;
        if(i>0) s+=`<line x1="${x-dx+10}" y1="${y}" x2="${x-8}" y2="${y}" stroke="#e2e8f0" stroke-width="2"/>`;
        s+=`<text x="${x-6}" y="${y+5}" fill="#e2e8f0" font-size="14" font-weight="700">C</text>`;
        s+=`<line x1="${x}" y1="${y-9}" x2="${x}" y2="${y-22}" stroke="#94a3b8" stroke-width="1.5"/><text x="${x-4}" y="${y-25}" fill="#94a3b8" font-size="11">H</text>`;
        s+=`<line x1="${x}" y1="${y+9}" x2="${x}" y2="${y+22}" stroke="#94a3b8" stroke-width="1.5"/><text x="${x-4}" y="${y+33}" fill="#94a3b8" font-size="11">H</text>`;
      }
      const xs=x0-6; s+=`<text x="${xs-20}" y="${y+5}" fill="#94a3b8" font-size="11">H</text><line x1="${xs-11}" y1="${y}" x2="${xs+4}" y2="${y}" stroke="#94a3b8" stroke-width="1.5"/>`;
      const xo=xe+4;
      s+=`<line x1="${xo-14}" y1="${y}" x2="${xo+4}" y2="${y}" stroke="#e2e8f0" stroke-width="2"/>`;
      s+=`<circle cx="${xo+22}" cy="${y+6}" r="24" fill="none" stroke="#38bdf8" stroke-width="2.5"/>`;
      s+=`<text x="${xo+6}" y="${y+5}" fill="#38bdf8" font-size="15" font-weight="700">O</text><line x1="${xo+20}" y1="${y+4}" x2="${xo+30}" y2="${y+14}" stroke="#38bdf8" stroke-width="2"/><text x="${xo+29}" y="${y+26}" fill="#38bdf8" font-size="13" font-weight="700">H</text>`;
      s+=`<text x="${xo-4}" y="${y-30}" fill="#38bdf8" font-size="13">hydrofiel</text>`;
      const v=n<=3?['goed oplosbaar in water','#22c55e',1]:n===4?['matig oplosbaar in water','#f59e0b',.55]:['slecht tot niet oplosbaar in water','#ef4444',Math.max(.08,.4-(n-5)*.07)];
      s+=`<text x="16" y="20" fill="${v[1]}" font-size="15" font-weight="700">${NAMEN[n-1]}: ${v[0]}</text>`;
      s+=`<rect x="300" y="150" width="200" height="10" rx="5" fill="#334155"/><rect x="300" y="150" width="${200*v[2]}" height="10" rx="5" fill="${v[1]}"/><text x="300" y="145" fill="#94a3b8" font-size="11">oplosbaarheid in water (kwalitatief)</text>`;
      $('p34staartSvg').innerHTML=s;
      $('p34staartOut').innerHTML=`Molecuulformule: ${sub(`C${n}H${2*n+2}O`)}  (${sub(`C${n}H${2*n+1}OH`)})\n`+
        `1 H-atoom (in de OH-groep) kan een waterstofbrug vormen; ${2*n+1} H-atomen zitten aan C en kunnen dat niet.\n`+
        (n<=3?'Korte staart → de OH-groep "wint": hydrofiel.':n===4?'Butaan-1-ol: de staart van 4 C-atomen remt het oplossen al flink (figuur 3.32).':'Hoe langer de staart, hoe slechter de stof oplost in water.');
      used('p34-staart');
    });
  }

  // 2. Reageerbuis-lab
  // t: fase bij kamertemperatuur, h: hydrofiel?, rho: dichtheid (×10³ kg m⁻³), col: kleur als opgelost in hydrofoob
  const S={
    water:{n:'water',f:'H2O',t:'l',h:1,rho:1.00,why:'OH-groepen: vormt waterstofbruggen'},
    glucose:{n:'glucose',f:'C6H12O6',t:'s',h:1,why:'veel OH-groepen'},
    ureum:{n:'ureum',f:'CH4N2O',t:'s',h:1,why:'NH-groepen'},
    glycerol:{n:'glycerol',f:'C3H8O3',t:'l',h:1,rho:1.26,why:'drie OH-groepen, korte staart (3 C)'},
    methanol:{n:'methanol',f:'CH4O',t:'l',h:1,rho:0.79,why:'OH-groep, korte staart (1 C)'},
    ammoniak:{n:'ammoniak',f:'NH3',t:'g',h:1,why:'NH-groepen'},
    aceton:{n:'aceton',f:'C3H6O',t:'l',h:2,rho:0.79,why:'geen OH/NH, maar de C=O-groep ontvangt waterstofbruggen'},
    hexaan:{n:'hexaan',f:'C6H14',t:'l',h:0,rho:0.66,why:'alleen C en H, geen OH/NH'},
    benzeen:{n:'benzeen',f:'C6H6',t:'l',h:0,rho:0.88,why:'alleen C en H, geen OH/NH'},
    jood:{n:'jood',f:'I2',t:'s',h:0,col:'#a855f7',why:'geen OH/NH'},
    zwavel:{n:'zwavel',f:'S8',t:'s',h:0,col:'#fde047',why:'ring van S-atomen, geen OH/NH'},
    kaarsvet:{n:'kaarsvet',f:'C18H36O2',t:'s',h:0,float:1,why:'OH-groep, maar een heel lange staart (17 C)'}
  };
  const LIQ={water:'#38bdf8',hexaan:'#e2e8f0',benzeen:'#e2e8f0',glycerol:'#7dd3fc',methanol:'#7dd3fc',aceton:'#7dd3fc'};
  const HF=h=>h===1?'hydrofiel':h===0?'hydrofoob':'mengt met beide';
  function buisLab(){
    $('p34stof').innerHTML=Object.entries(S).map(([k,v])=>`<option value="${k}">${v.n} (${v.t})</option>`).join('');
    $('p34stof').value='jood';
    bind(['p34stof','p34opl'],()=>{
      const a=S[$('p34stof').value], ok=$('p34opl').value, b=S[ok];
      const same=a===b, mix=same||a.h===2||a.h===b.h;
      const X=70,W=80,T=30,B=210, H=B-T;
      let s='', verdict, col='#22c55e';
      const tube=`<path d="M${X} ${T-12} L${X} ${B-W/2} A${W/2} ${W/2} 0 0 0 ${X+W} ${B-W/2} L${X+W} ${T-12}" fill="none" stroke="#e2e8f0" stroke-width="3"/>`;
      const clip=`<clipPath id="p34cl"><path d="M${X} ${T} L${X} ${B-W/2} A${W/2} ${W/2} 0 0 0 ${X+W} ${B-W/2} L${X+W} ${T} Z"/></clipPath>`;
      const layer=(y1,y2,c,o)=>`<rect x="${X}" y="${y1}" width="${W}" height="${y2-y1}" fill="${c}" opacity="${o}" clip-path="url(#p34cl)"/>`;
      const lab=(y,t,c)=>`<text x="${X+W+10}" y="${y}" fill="${c||'#e2e8f0'}" font-size="13">← ${t}</text>`;
      let eq='';
      if(same){
        s+=layer(T+30,B,LIQ[ok],.45)+lab(T+90,ok); verdict='Dat is dezelfde stof 🙂'; col='#94a3b8';
      } else if(mix){
        let c=LIQ[ok];
        if(a.t==='s'&&a.col&&ok!=='water') c=a.col;
        s+=layer(T+30,B,c,a.col&&ok!=='water'?.55:.45)+lab(T+90,`één laag: oplossing van ${a.n} in ${ok}`);
        verdict=`✅ ${a.n} lost op in ${ok}`;
        if(ok==='water') eq=`Oplosvergelijking: ${sub(a.f)} (${a.t}) → ${sub(a.f)} (aq)`;
        else eq=`Geen (aq): (aq) betekent opgelost in water. Hier is ${ok} het oplosmiddel.`;
      } else {
        col='#ef4444'; verdict=`❌ ${a.n} lost niet op in ${ok}`;
        if(a.t==='l'){
          const top=a.rho<b.rho?a:b, bot=top===a?b:a, ym=T+30+(H-30)/2;
          s+=layer(T+30,ym,LIQ[top===a?$('p34stof').value:ok],.35)+layer(ym,B,LIQ[bot===a?$('p34stof').value:ok],.7);
          s+=`<line x1="${X}" y1="${ym}" x2="${X+W}" y2="${ym}" stroke="#f472b6" stroke-width="2"/>`;
          s+=lab(T+60,`${top.n} (ρ = ${top.rho.toFixed(2).replace('.',',')})`)+lab(ym+40,`${bot.n} (ρ = ${bot.rho.toFixed(2).replace('.',',')})`);
          eq=`Twee lagen. De stof met de kleinste dichtheid (${top.n}) drijft bovenop. ρ in 10³ kg m⁻³.`;
        } else if(a.t==='s'){
          s+=layer(T+30,B,LIQ[ok],.4);
          let g=''; for(let i=0;i<22;i++){const gx=X+8+(i*37)%(W-16), gy=a.float?T+34+(i%3)*5:B-10-(i%4)*5-((i*13)%3); g+=`<circle cx="${gx}" cy="${gy}" r="3" fill="${a.col||'#f8fafc'}"/>`;}
          s+=`<g clip-path="url(#p34cl)">${g}</g>`+lab(a.float?T+40:B-14,a.float?'vaste stof drijft':'vaste stof op de bodem');
          eq=`De vaste stof blijft zichtbaar: hij lost niet op.`;
        } else {
          s+=layer(T+30,B,LIQ[ok],.4);
          let g=''; for(let i=0;i<9;i++) g+=`<circle cx="${X+15+(i*23)%(W-25)}" cy="${B-25-i*15}" r="5" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>`;
          s+=g+lab(T+90,'gasbelletjes ontsnappen');
          eq='Het gas lost niet op en ontsnapt.';
        }
      }
      $('p34buisSvg').innerHTML=`<defs>${clip}</defs>`+s+tube+`<text x="250" y="${T+4}" fill="${col}" font-size="16" font-weight="700">${verdict}</text>`;
      $('p34buisOut').innerHTML=same?'Kies een andere combinatie.':
        `Stof: ${a.n} (${sub(a.f)}): ${a.why} → ${HF(a.h)}\n`+
        `Oplosmiddel: ${b.n}: ${b.why} → ${HF(b.h)}\n`+
        (a.h===2?'Aceton mengt zowel met water als met hexaan (proef van Rosa, opgave 48).\n':
         mix?'Vuistregel: soort zoekt soort.\n':'Vuistregel: hydrofiel lost niet op in hydrofoob, en omgekeerd.\n')+eq;
      used('p34-buis');
    });
  }

  document.addEventListener('DOMContentLoaded',()=>{
    [['p34staartSvg',staartLab],['p34buisSvg',buisLab]].forEach(([id,fn])=>{ if(document.getElementById(id)) fn(); });
  });
})();
