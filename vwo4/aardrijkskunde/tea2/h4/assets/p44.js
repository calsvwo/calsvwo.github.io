// Labs voor 4.4 Politieke ontwikkelingen tot 1980 (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,bind,used}=K;

  // 1. Tijdlijn-lab
  const P=[
    {a:1500,b:1800,c:'#38bdf8',n:'Koloniale periode',w:'Moederlanden (Madrid, Lissabon) en kolonisten',k:'cliëntelisme',t:'Kolonisten pikken land in; de oorspronkelijke bevolking moet voor hen werken (uitbuiting, schending van mensenrechten).'},
    {a:1800,b:1930,c:'#f59e0b',n:'Elite aan de macht',w:'De elite (grootgrondbezitters) in een oligarchie',k:'oligarchie, el progreso',t:'Na de onafhankelijkheid: export van handelsgewassen naar Europa. Rijke steden, maar arbeiders met lage lonen → stakingen en opstanden.'},
    {a:1930,b:1950,c:'#f472b6',n:'Het volk aan de macht?',w:'Populistische leiders (Juan Perón, Argentinië)',k:'populisme',t:'Wereldcrisis 1929 → industrie voor de binnenlandse markt, werk in de steden, sociale programma\'s. Later: nationaliseren, vriendjespolitiek, corruptie, staatsschuld.'},
    {a:1950,b:1980,c:'#ef4444',n:'Het leger aan de macht',w:'Het leger, vaak gesteund door de VS',k:'staatsgreep (coup), militaire dictatuur',t:'Socialistische ideeën en guerrillabewegingen → elite en VS (Koude Oorlog) bang → staatsgrepen; repressie in o.a. Chili en Argentinië.'}];
  const E=[[1500,'begin koloniale periode'],[1810,'begin 19e eeuw: onafhankelijkheid'],[1880,'1880–1920: koffiebloei Colombia'],[1929,'1929: wereldcrisis'],[1946,'1946: Perón aan de macht'],[1952,'jaren 1950: roadtrip Che Guevara'],[1976,'1976: Videla aan de macht']];
  const X=y=>20+(y-1500)/480*380;
  const MAPS=[[1980,'d','1980'],[1970,'c','1970'],[1960,'b','1960'],[1930,'a','1930']];
  function tl(){
    bind(['p44tlY'],()=>{
      const y=+$('p44tlY').value; $('p44tlYo').textContent=y;
      const p=P.find(q=>y>=q.a&&y<q.b)||P[3];
      let s='';
      P.forEach(q=>{s+=`<rect x="${X(q.a)}" y="50" width="${X(q.b)-X(q.a)}" height="22" fill="${q.c}" opacity="${q===p?1:0.35}"/>`;});
      [1500,1600,1700,1800,1900,1980].forEach(v=>{s+=`<text x="${X(v)}" y="90" fill="#94a3b8" font-size="11" text-anchor="middle">${v}</text>`;});
      E.forEach(([v,l])=>{s+=`<line x1="${X(v)}" y1="44" x2="${X(v)}" y2="78" stroke="#e2e8f0" stroke-width="1"/>`;});
      const near=E.filter(([v])=>Math.abs(v-y)<=12).map(e=>e[1]);
      s+=`<polygon points="${X(y)},46 ${X(y)-7},32 ${X(y)+7},32" fill="#22c55e"/>`;
      s+=`<text x="210" y="22" fill="${p.c}" font-size="16" font-weight="700" text-anchor="middle">${p.a}–${p.b}: ${p.n}</text>`;
      s+=`<text x="210" y="118" fill="#e2e8f0" font-size="12" text-anchor="middle">${near.length?'📌 '+near.join(' · '):''}</text>`;
      s+=`<text x="210" y="140" fill="#94a3b8" font-size="11" text-anchor="middle">kernbegrip: ${p.k}</text>`;
      $('p44tlSvg').innerHTML=s;
      $('p44tlOut').textContent=`Wie heeft de macht? ${p.w}\nWat gebeurt er? ${p.t}`;
      const m=MAPS.find(q=>y>=q[0]), img=$('p44tlMap');
      if(m){img.src=`img/p44-fig20${m[1]}-kaart-${m[2]}.jpg`; img.style.display='block'; $('p44tlCap').textContent=`Bron 20, kaart ${m[2]}: groen = democratie, donkerpaars = autocratie, roze = anocratie.`;}
      else{img.style.display='none'; $('p44tlCap').textContent='Bron 20 begint pas in 1930. Schuif verder!';}
      used('p44-tl');
    });
  }

  // 2. Sorteer-lab
  const S=[
    ['Grote stukken land worden door kolonisten ingepikt',0],
    ['Het beleid wordt bepaald vanuit Madrid en Lissabon',0],
    ['Een kleine groep (oligarchie) streeft naar el progreso',1],
    ['In Colombia zorgt de koffiesector voor sterke groei',1],
    ['Door de wereldcrisis valt met export weinig te verdienen; de eigen industrie wordt gestimuleerd',2],
    ['Evita Perón spreekt een menigte vrouwen toe',2],
    ['Het overheidsapparaat groeit door nationaliseren en vriendjespolitiek',2],
    ['Guerrillabewegingen komen op; de elite is bang haar privileges te verliezen',3],
    ['Het leger pleegt een staatsgreep, gesteund door de VS',3],
    ['Jorge Videla leidt een militaire junta in Argentinië',3]];
  const N=['1500–1800 Koloniale periode','1800–1930 Elite aan de macht','1930–1950 Het volk aan de macht?','1950–1980 Het leger aan de macht'];
  function sortLab(){
    const box=$('p44sort'); if(!box) return;
    const order=S.map((_,i)=>i).sort((a,b)=>((a*7+3)%S.length)-((b*7+3)%S.length));
    box.innerHTML=order.map(i=>`<div class="row" id="p44sr${i}"><span>${S[i][0]}</span><select id="p44ss${i}"><option value="">kies…</option>${N.map((n,j)=>`<option value="${j}">${n}</option>`).join('')}</select></div>`).join('');
    const upd=()=>{
      let ok=0, done=0;
      S.forEach((s,i)=>{const v=$('p44ss'+i).value, row=$('p44sr'+i); row.classList.remove('ok','no');
        if(v!==''){done++; if(+v===s[1]){ok++; row.classList.add('ok');} else row.classList.add('no');}});
      $('p44sortOut').textContent=`Goed: ${ok} van ${S.length}`+(ok===S.length?' 🎉 Perfect! Je kent het ritme van actie en reactie.':done===S.length?' → verbeter de rode regels.':'');
      if(done) used('p44-sort');
    };
    S.forEach((_,i)=>$('p44ss'+i).addEventListener('change',upd));
    upd();
  }

  function init(){ tl(); sortLab(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
