// 4.1 Sorteer-lab: stereotiep beeld, perceptie of geografisch beeld?
(function () {
  function start() {
    const list = document.getElementById('p41-sortlist');
    if (!list || !window.LabKit) return;
    const K = ['Stereotiep beeld', 'Perceptie', 'Geografisch beeld'];
    const items = [
      ['Alle Brazilianen houden van voetbal en carnaval.', 0, 'Een algemene karakterisering van een hele groep die niet geheel met de werkelijkheid overeenkomt.'],
      ['La Paz ligt hoog in de Andes; daar heb je een winterjas nodig.', 2, 'Controleerbaar feit over ligging en klimaat (fysisch milieu).'],
      ['Voor een boer die grond wil ontginnen is het regenwoud vooral ruimte voor landbouw.', 1, 'Hoe deze persoon het regenwoud ervaart, hangt af van zijn eigen ervaringen, kennis en belangen.'],
      ['In Zuid-Amerika is elk land corrupt.', 0, 'Generalisatie: Uruguay staat op de corruptie-index 14e, hoger dan België en Japan.'],
      ['Uruguay stond in 2022 op de 14e plaats van de corruptie-index van Transparency International.', 2, 'Concreet, controleerbaar cijfer over de politieke situatie.'],
      ['Een bewoner van een zelfbouwwijk vindt het dure winkelcentrum vooral een plek waar hij niets kan kopen.', 1, 'Zijn oordeel over het winkelcentrum komt voort uit zijn eigen situatie en ervaring.'],
      ['Een groot deel van het oorspronkelijke regenwoud is vervangen door soja- en rietsuikerplantages.', 2, 'Controleerbare informatie over de inrichting van de ruimte.'],
      ['Rio de Janeiro is een levensgevaarlijke stad.', 0, 'Een beeld op basis van één soort nieuws (schietpartijen); onvolledig en gegeneraliseerd.']
    ];
    let done = 0, good = 0;
    list.innerHTML = items.map((it, i) =>
      `<div class="item" data-i="${i}"><b>${i + 1}.</b> ${it[0]}<br>${K.map((k, j) => `<button class="btn" data-j="${j}">${k}</button>`).join('')}<div class="why"></div></div>`).join('');
    list.querySelectorAll('.item').forEach(el => {
      const it = items[+el.dataset.i];
      el.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        if (el.dataset.done) return;
        el.dataset.done = 1; done++;
        const ok = +b.dataset.j === it[1];
        if (ok) good++;
        el.classList.add(ok ? 'ok' : 'no');
        el.querySelector('.why').innerHTML = (ok ? '✅ ' : '❌ Het is: <b>' + K[it[1]] + '</b>. ') + it[2];
        document.getElementById('p41-sortscore').textContent = `Score: ${good} / ${done}` + (done === items.length ? (good === items.length ? ' 🏆 Alles goed!' : ' – lees de uitleg bij de fouten nog eens.') : '');
        window.LabKit.used('p41-sort');
      }));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
