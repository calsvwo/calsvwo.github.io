// Labs voor 3.1 Een indeling van stoffen: Indeelmachine en Stroomkring.
(function(){
  const {$, bind, used} = window.LabKit;
  const ALL = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm'.split(' ');
  const NONMET = 'H He B C N O F Ne Si P S Cl Ar As Se Br Kr Te I Xe At Rn'.split(' ');
  const sub = s => s.replace(/(\d+)/g, m => [...m].map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join(''));

  // ---------- 1. Indeelmachine ----------
  if ($('p31-idx-svg')) bind(['p31-idx-in'], () => {
    const f = $('p31-idx-in').value.replace(/\s/g, '');
    const syms = f.match(/[A-Z][a-z]?/g) || [];
    const bad = syms.filter(s => !ALL.includes(s)) ;
    const uniq = [...new Set(syms)];
    let out, col = '#94a3b8', soort = '?';
    if (!f) out = 'Typ een formule…';
    else if (!syms.length || bad.length) out = 'Onbekend symbool: ' + (bad.join(', ') || f) + '\nLet op hoofdletters: Co = kobalt, CO = koolstofmono-oxide.';
    else {
      const met = uniq.filter(s => !NONMET.includes(s)), non = uniq.filter(s => NONMET.includes(s));
      const lijst = uniq.map(s => s + (NONMET.includes(s) ? ' = niet-metaal' : ' = metaal')).join('\n');
      if (met.length && !non.length) { soort = 'METAAL'; col = '#38bdf8';
        out = lijst + '\n→ alleen metaal → METAAL\nMetaalrooster, metaalbinding. Geleidt vast en vloeibaar.'; }
      else if (met.length) { soort = 'ZOUT'; col = '#f472b6';
        out = lijst + '\n→ metaal + niet-metaal → ZOUT\nIonrooster, ionbinding. Geleidt alleen vloeibaar of opgelost.'; }
      else { soort = 'MOLECULAIRE STOF'; col = '#22c55e';
        out = lijst + '\n→ alleen niet-metalen → MOLECULAIRE STOF\nMolecuulrooster, vanderwaalsbinding. Geleidt nooit.';
        if (/NH4/.test(f)) out += '\n⚠️ Uitzondering: stoffen met NH₄ zijn zouten (dat leer je later).'; }
    }
    const boxes = uniq.filter(s => ALL.includes(s)).slice(0, 7).map((s, i) => {
      const nm = NONMET.includes(s), x = 14 + i * 58;
      return `<rect x="${x}" y="14" width="50" height="50" rx="8" fill="${nm ? '#14532d' : '#0c4a6e'}" stroke="${nm ? '#22c55e' : '#38bdf8'}" stroke-width="2"/>
        <text x="${x + 25}" y="47" text-anchor="middle" font-size="22" font-weight="700" fill="#e2e8f0">${s}</text>`;
    }).join('');
    $('p31-idx-svg').innerHTML = boxes + `<text x="14" y="100" font-size="22" font-weight="700" fill="${col}">${f ? sub(f) + ' → ' + soort : ''}</text>`;
    $('p31-idx-out').textContent = out;
    used('p31-idx');
  });

  // ---------- 2. Stroomkring ----------
  const STOF = { Cu:['metaal','Cu⁺/Cu²⁺'], Zn:['metaal','Zn²⁺'], Na:['metaal','Na⁺'], KNO3:['zout','K⁺','NO₃⁻'], SnCl2:['zout','Sn²⁺','Cl⁻'],
                 NaI:['zout','Na⁺','I⁻'], C24H50:['mol'], I2:['mol'], CH4N2O:['mol'] };
  let parts = [], mode = '', raf = null;
  function setup(){
    const s = $('p31-kring-stof').value, fase = $('p31-kring-fase').value, t = STOF[s][0];
    let lamp = false, txt, mobile = false;
    if (fase === 'g') txt = 'Gasfase: de deeltjes zitten ver uit elkaar. In de gasfase geleidt geen enkele stof stroom. 💡 uit';
    else if (t === 'metaal') {
      if (fase === 'aq') txt = 'Een metaal lost niet op in water: kies vast of vloeibaar.';
      else { lamp = true; mobile = fase === 'l';
        txt = fase === 's' ? 'Metaalrooster: de VRIJE ELEKTRONEN bewegen tussen de vaste metaalionen → stroom. 💡 aan'
                           : 'Vloeibaar metaal: metaalionen ÉN vrije elektronen bewegen vrij → stroom. 💡 aan'; }
    } else if (t === 'zout') {
      if (fase === 's') txt = 'Ionrooster: wel geladen ionen, maar ze zitten VAST → geen stroom. 💡 uit';
      else { lamp = true; mobile = true; txt = (fase === 'l' ? 'Gesmolten zout' : 'Opgelost zout') + ': de ionen kunnen vrij bewegen → stroom. 💡 aan'; }
    } else { mobile = fase !== 's';
      txt = 'Moleculaire stof: moleculen zijn ONGELADEN → geen stroom, ' + (fase === 's' ? 'vast' : fase === 'l' ? 'vloeibaar' : 'opgelost') + ' of niet. 💡 uit'; }
    // deeltjes maken
    parts = []; const n = fase === 'g' ? 6 : 20;
    for (let i = 0; i < n; i++) {
      const gx = 150 + (i % 5) * 30, gy = 150 + Math.floor(i / 5) * 24;
      let kind = t === 'metaal' ? 'pos' : t === 'zout' ? ((i + Math.floor(i / 5)) % 2 ? 'neg' : 'pos') : 'mol';
      const free = fase === 'g' || mobile;
      parts.push({ kind, x: free ? 140 + Math.random() * 140 : gx, y: free ? 140 + Math.random() * 80 : gy, gx, gy, free,
                   vx: (Math.random() - .5) * 1.6, vy: (Math.random() - .5) * 1.6 });
    }
    if (t === 'metaal' && fase !== 'aq' && fase !== 'g') for (let i = 0; i < 12; i++)
      parts.push({ kind: 'e', x: 140 + Math.random() * 140, y: 140 + Math.random() * 80, free: true, vx: (Math.random() - .5) * 3, vy: (Math.random() - .5) * 3 });
    mode = { lamp, s, fase, t };
    $('p31-kring-out').textContent = txt;
    if (!raf) raf = requestAnimationFrame(tick);
    used('p31-kring');
  }
  function tick(){
    raf = requestAnimationFrame(tick);
    const svg = $('p31-kring-svg'); if (!svg) return;
    parts.forEach(p => {
      if (p.free) { p.x += p.vx; p.y += p.vy; if (p.x < 132 || p.x > 288) p.vx *= -1; if (p.y < 132 || p.y > 228) p.vy *= -1; }
      else { p.x = p.gx + (Math.random() - .5) * 2; p.y = p.gy + (Math.random() - .5) * 2; }
    });
    const L = mode.lamp;
    const dots = parts.map(p => p.kind === 'e' ? `<text x="${p.x}" y="${p.y}" font-size="11" fill="#fbbf24" text-anchor="middle">e⁻</text>`
      : p.kind === 'mol' ? `<circle cx="${p.x - 5}" cy="${p.y}" r="6" fill="#22c55e"/><circle cx="${p.x + 5}" cy="${p.y}" r="6" fill="#22c55e"/>`
      : `<circle cx="${p.x}" cy="${p.y}" r="${p.kind === 'neg' ? 10 : 8}" fill="${p.kind === 'neg' ? '#a855f7' : '#38bdf8'}"/><text x="${p.x}" y="${p.y + 4}" font-size="11" text-anchor="middle" fill="#0f172a" font-weight="700">${p.kind === 'neg' ? '−' : '+'}</text>`).join('');
    svg.innerHTML = `
      <path d="M150 125 V60 H198 M216 60 H342 M378 60 H400 V100 H270 V125" stroke="#e2e8f0" stroke-width="3" fill="none"/>
      <rect x="196" y="40" width="6" height="40" fill="#e2e8f0"/><rect x="210" y="50" width="6" height="20" fill="#e2e8f0"/>
      <text x="206" y="32" text-anchor="middle" font-size="12" fill="#94a3b8">batterij</text>
      <circle cx="360" cy="60" r="18" fill="${L ? '#fde047' : '#334155'}" stroke="#e2e8f0" stroke-width="2"/>
      ${L ? '<circle cx="360" cy="60" r="30" fill="#fde047" opacity=".25"/>' : ''}
      <rect x="125" y="125" width="170" height="110" rx="6" fill="${mode.fase === 'aq' ? '#0c4a6e55' : '#1e293b'}" stroke="#94a3b8" stroke-width="2"/>
      <rect x="146" y="118" width="8" height="40" fill="#94a3b8"/><rect x="266" y="118" width="8" height="40" fill="#94a3b8"/>
      ${dots}
      <text x="10" y="150" font-size="13" fill="#e2e8f0">${STOF[mode.s][0] === 'mol' ? 'moleculaire stof' : STOF[mode.s][0]}</text>
      <text x="10" y="170" font-size="13" fill="#94a3b8">${{s:'vast',l:'vloeibaar',aq:'opgelost',g:'gas'}[mode.fase]}</text>
      <text x="320" y="135" font-size="15" font-weight="700" fill="${L ? '#22c55e' : '#ef4444'}">${L ? '💡 brandt' : '⚫ uit'}</text>`;
  }
  if ($('p31-kring-svg')) { $('p31-kring-stof').addEventListener('change', setup); $('p31-kring-fase').addEventListener('change', setup); setup(); }
})();
