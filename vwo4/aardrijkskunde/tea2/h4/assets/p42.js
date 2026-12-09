// 4.2 labs: vicieuze cirkel (volgorde) en bronnen-detective (bron 13 en 14)
(function(){
  const {$, used} = window.LabKit;
  // 1. Vicieuze cirkel
  const box = $('p42cirkel');
  if(box){
    const steps = [
      'Kinderen groeien op in armoede, in een wijk met slechte voorzieningen',
      'Het onderwijs is ondermaats en wordt niet gestimuleerd; leerlingen vallen vroegtijdig uit',
      'Zonder goede opleiding en door discriminatie vinden ze alleen werk in de informele sector',
      'Ze verdienen weinig: hun sociale mobiliteit is beperkt',
      'Hun eigen kinderen groeien ook weer op in armoede'];
    const order = [2,4,0,3,1];
    let next = 0;
    const out = $('p42cirkelOut');
    function render(){
      box.innerHTML = order.map(i => `<button class="btn" data-i="${i}" ${i<next?'disabled':''}>${i<next?'✅ '+(i+1)+'. ':''}${steps[i]}</button>`).join('');
      box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.i;
        if(i === next){
          next++;
          out.innerHTML = next === steps.length
            ? '<span class="p42-ok">🎉 Rond! Stap 5 brengt je terug bij stap 1: zo blijft armoede generaties lang bestaan.</span>'
            : `<span class="p42-ok">Goed!</span> Wat is het gevolg van stap ${next}?`;
          used('p42-cirkel');
          if(next === steps.length) used('p42-cirkel');
        } else {
          next = 0;
          out.innerHTML = '<span class="p42-no">Niet de goede volgorde.</span> Begin opnieuw: wat is de oorzaak van alles?';
        }
        render();
      }));
    }
    render();
  }
  // 2. Bronnen-detective
  const det = $('p42det');
  if(det){
    const items = [
      {k:'13A', t:'Bron 13 – A (blauw): de eerste Europese bewoners van Brazilië', ok:'Portugezen'},
      {k:'13B', t:'Bron 13 – B (rood): verse arbeidskrachten voor de plantagehouders (piek 1890–99)', ok:'Italianen'},
      {k:'13C', t:'Bron 13 – C (paars): het merendeel vestigde zich in Argentinië en Uruguay', ok:'Spanjaarden'},
      {k:'13D', t:'Bron 13 – D (groen): nu een grote etnische minderheid in Brazilië', ok:'Japanners'},
      {k:'14D', t:'Bron 14 – D: ongeveer de helft in de hoogste inkomensklasse', ok:'Europees'},
      {k:'14C', t:'Bron 14 – C: het grootste deel in de laagste inkomensklasse', ok:'oorspronkelijk'}];
    const choices = {'13':['Portugezen','Italianen','Spanjaarden','Japanners'], '14':['Afrikaans','gemengd Afrikaans-Europees','Europees','oorspronkelijk']};
    det.innerHTML = items.map(it => `<div class="p42-row"><select class="p42-sel" id="p42s${it.k}"><option value="">– kies –</option>${choices[it.k.slice(0,2)].map(c=>`<option>${c}</option>`).join('')}</select><span>${it.t}</span></div>`).join('');
    $('p42detBtn').addEventListener('click', () => {
      let good = 0;
      items.forEach(it => { const s = $('p42s'+it.k); const ok = s.value === it.ok; if(ok) good++; s.style.borderColor = s.value ? (ok ? '#22c55e' : '#ef4444') : '#475569'; });
      $('p42detOut').innerHTML = `${good} van de ${items.length} goed. ` + (good === items.length
        ? '<span class="p42-ok">Top! Redenering bron 14: hoe lichter de huidskleur, hoe hoger de inkomensklasse (op de Aziatische groep na staat de Europese groep bovenaan).</span>'
        : 'Tip bron 13: de slavernij werd eind 19e eeuw afgeschaft en de Japanners kwamen pas begin 20e eeuw. Tip bron 14: gebruik de regel "hoe donkerder, hoe lager".');
      used('p42-det'); used('p42-det');
    });
  }
})();
