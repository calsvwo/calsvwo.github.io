// Oefentoets-motor. Gebruik: toets.html?t=34a  → laadt banks/b34.js en speelt BANK['34a'].
// Vraagtypes: {type:'mc', q, opts:[JUIST, fout, fout, fout], hint, uitw, img?}  (opts[0] is altijd het juiste antwoord; wordt gehusseld)
//             {type:'num', q, ans:Number, unit, tol?:0.03 (relatief), hint, uitw, img?}
(function () {
  const $ = id => document.getElementById(id);
  const tid = (new URLSearchParams(location.search).get('t') || '').toLowerCase();
  const par = tid.slice(0, -1);
  let T, i, lives, pts, combo, maxPts, tries, hintUsed, t0, tick, log, order;

  function parse(s) {
    s = s.trim().replace(/\s/g, '').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).replace(/⁻/g, '-')
      .replace(/,/g, '.').replace(/[·x×*]10\^?/i, 'e').replace(/[^0-9.eE+-]/g, '');
    return s === '' ? NaN : parseFloat(s);
  }
  const shuffle = a => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  const plain = h => h.replace(/<[^>]+>/g, '');
  const fig = q => q.img ? `<div class="figrow"><figure class="bookfig" style="max-width:${q.imgw || 420}px"><img src="${q.img}" alt=""></figure></div>` : '';

  function load() {
    if (!/^\d{2,3}[ab]$/.test(tid) || !Game.PARS[par]) return fail('Onbekende toets.');
    const sc = document.createElement('script'); sc.src = `banks/b${par}.js`;
    sc.onload = () => { T = (window.BANK || {})[tid]; T ? intro() : fail('Deze toets bestaat (nog) niet.'); };
    sc.onerror = () => fail('Vragen konden niet geladen worden.');
    document.head.appendChild(sc);
  }
  function fail(msg) { $('toetsIntro').innerHTML = `<p>⚠️ ${msg}</p><p><a class="btn" href="index.html">← Terug naar ${(window.CHAPTER || {}).short || 'het hoofdstuk'}</a></p>`; }

  const EXW = (window.CHAPTER || {}).exWord || 'rekenvoorbeelden';
  function intro() {
    const B = tid.endsWith('b'), P = Game.PARS[par];
    document.title = T.title + ' – Oefentoets';
    $('crumbPar').innerHTML = `<a href="p${par}.html">${P[1]}</a> › Toets ${B ? 'B' : 'A'}`;
    $('backPar').href = `p${par}.html`;
    const best = Game.S.tests[tid];
    $('toetsIntro').innerHTML = `
      <div class="meta">${B ? '🔥 Toets B · moeilijk' : '🟢 Toets A · normaal'} · ${T.questions.length} vragen</div>
      <h1>${P[0]} ${T.title}</h1>${T.intro ? `<p class="lead">${T.intro}</p>` : ''}
      <ul>
        <li>Je hebt <b>3 levens</b> ❤️❤️❤️. Elk fout antwoord kost een leven. Bij 0 levens is de toets voorbij.</li>
        <li>Fout? Je krijgt <b>één herkansing</b> (max. 5 van de 10 punten). Daarna zie je de uitwerking.</li>
        <li>💡 Een <b>hint</b> kost 5 punten. 🔥 Meerdere goed op rij geeft extra XP.</li>
        <li>Rekenvragen: komma of punt mag, machten als <kbd>1,2e3</kbd> of <kbd>1,2·10^3</kbd>. Kleine afrondingsverschillen worden goedgerekend.</li>
        <li>${(window.CHAPTER || {}).toolsLine || 'Pak pen, papier en je rekenmachine.'}</li>
        <li>Haal je een <b>5,5 of hoger</b>, dan krijgt deze stap een ✅ op de pagina van het hoofdstuk.</li>
      </ul>
      <p class="best">${best ? `Jouw beste cijfer: <b>${best.best.toFixed(1).replace('.', ',')}</b> · ${best.attempts}× gemaakt` : 'Je hebt deze toets nog niet gemaakt.'}</p>
      <button class="btn primary" id="startToets">⚔️ Start de toets</button> <a class="btn" href="p${par}.html#voorbeelden">Eerst de ${EXW}</a>`;
    $('startToets').onclick = start;
  }
  function hearts() { $('hearts').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives); }
  function hud() {
    hearts(); $('qnr').textContent = i + 1; $('qtot').textContent = T.questions.length; $('pts').textContent = pts;
    $('combo').textContent = combo >= 2 ? `🔥 Combo ×${combo}` : '';
  }
  function start() {
    i = 0; lives = 3; pts = 0; combo = 0; log = []; maxPts = T.questions.length * 10;
    $('toetsIntro').style.display = 'none'; $('toetsResult').style.display = 'none'; $('toetsGame').style.display = 'block';
    t0 = Date.now(); clearInterval(tick);
    tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $('timer').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 1000);
    show();
  }
  function show() {
    tries = 0; hintUsed = false; hud();
    const q = T.questions[i];
    order = q.type === 'mc' ? shuffle(q.opts.map((t, k) => ({ t, ok: k === 0 }))) : null;
    const inp = q.type === 'mc'
      ? `<div class="opts">${order.map((o, k) => `<button data-k="${k}">${o.t}</button>`).join('')}</div>`
      : `<p><input type="text" id="ans" placeholder="antwoord" autocomplete="off"> ${q.unit || ''} <button class="btn primary" id="check">Controleer</button></p>`;
    $('tq').innerHTML = `<div class="meta">${q.type === 'mc' ? 'meerkeuze' : 'rekenvraag'} · 10 punten</div>
      <h3>Vraag ${i + 1}</h3><p>${q.q}</p>${fig(q)}${inp}
      <p><button class="btn" id="hint">💡 Hint (−5 punten)</button></p>
      <div class="fb" id="tfb"></div><div class="uitw" id="uitw"><b>Uitwerking</b><br>${q.uitw}</div>
      <p><button class="btn primary" id="nextq" style="display:none">Volgende vraag ▶</button></p>`;
    $('hint').onclick = () => { if (!hintUsed) { hintUsed = true; $('tfb').innerHTML = '💡 ' + q.hint; $('hint').disabled = true; } };
    $('nextq').onclick = () => { i++; i < T.questions.length ? show() : finish(false); };
    if (q.type === 'mc') $('tq').querySelectorAll('.opts button').forEach(b => b.onclick = () => answer(order[+b.dataset.k].ok, b));
    else {
      $('check').onclick = () => {
        const v = parse($('ans').value); if (isNaN(v)) { $('tfb').innerHTML = 'Typ een getal.'; return; }
        answer(correct(v, q));
      };
      $('ans').addEventListener('keydown', e => { if (e.key === 'Enter') $('check').click(); }); $('ans').focus();
    }
  }
  // Goed als het binnen de tolerantie valt, óf gelijk is aan het juiste antwoord afgerond op 2, 3 of 4 significante cijfers.
  const sig = (x, n) => { if (x === 0) return 0; const f = Math.pow(10, n - Math.ceil(Math.log10(Math.abs(x)))); return Math.round(x * f) / f; };
  function correct(v, q) {
    const tol = q.tol ?? 0.03;
    if (Math.abs(v - q.ans) <= Math.max(Math.abs(q.ans) * tol, 1e-12)) return true;
    return [2, 3, 4].some(n => Math.abs(v - sig(q.ans, n)) <= Math.abs(q.ans) * 1e-6);
  }
  function lock() {
    $('tq').querySelectorAll('.opts button,#check,#hint').forEach(b => b.disabled = true);
    $('uitw').classList.add('show'); $('nextq').style.display = 'inline-block';
    if (i === T.questions.length - 1) $('nextq').textContent = 'Bekijk resultaat 🏁';
  }
  function rec(ok, p) { log.push({ nr: i + 1, ok, points: p, tries, hint: hintUsed, q: plain(T.questions[i].q).slice(0, 140) }); }
  function answer(ok, btn) {
    tries++;
    if (ok) {
      let p = 10; if (hintUsed) p -= 5; if (tries > 1) p = Math.min(p, 5);
      pts += p; combo++; rec(true, p); if (btn) btn.classList.add('right');
      $('tfb').innerHTML = `✅ Goed! +${p} punten` + (combo >= 3 ? ` 🔥 ${combo} op rij!` : '');
      Game.addXP(5 + Math.min(combo, 5) * 2);
      lock();
    } else {
      combo = 0; lives--; if (btn) { btn.classList.add('wrong'); btn.disabled = true; }
      hud();
      if (lives <= 0) {
        rec(false, 0); $('tfb').innerHTML = '💀 Geen levens meer…'; lock();
        $('nextq').textContent = 'Bekijk resultaat ▶'; $('nextq').onclick = () => finish(true); return;
      }
      if (tries === 1) $('tfb').innerHTML = '❌ Helaas, je verliest een leven. Eén herkansing (max. 5 punten)!' + (hintUsed ? '' : ' Gebruik eventueel de hint.');
      else { rec(false, 0); $('tfb').innerHTML = '❌ Nog steeds niet goed. Bekijk de uitwerking goed.'; lock(); }
    }
    hud();
  }
  function finish(dead) {
    clearInterval(tick);
    $('toetsGame').style.display = 'none';
    const cijfer = Math.max(1, Math.round((1 + 9 * pts / maxPts) * 10) / 10), perfect = pts === maxPts;
    const prev = Game.S.tests[tid] || { best: 0, attempts: 0 };
    Game.S.tests[tid] = { best: Math.max(prev.best, cijfer), last: cijfer, attempts: prev.attempts + 1, at: new Date().toISOString() };
    Game.save();
    if (!dead && cijfer >= 5.5) Game.badge('t' + tid);
    if (perfect) Game.badge('bperfect');
    Game.addXP(Math.round(pts / 2));
    if (window.Track) Track.attempt({ test: 'h3-' + tid, score: pts, max: maxPts, grade: cijfer, correct: log.filter(x => x.ok).length,
      total: T.questions.length, duration: Math.round((Date.now() - t0) / 1000), details: { gameOver: !!dead, answered: log.length, livesLeft: lives, questions: log } });
    const msg = dead ? '💀 Game over! Lees de uitwerkingen hieronder en probeer opnieuw.'
      : perfect ? '💎 FOUTLOOS! Geweldig!' : cijfer >= 8 ? '🏆 Uitstekend gedaan!'
      : cijfer >= 5.5 ? '👍 Voldoende! Kijk nog even naar de vragen die fout gingen.' : '💪 Nog even oefenen: bekijk de ' + EXW + ' en probeer opnieuw.';
    const wrong = log.filter(x => !x.ok).map(x => T.questions[x.nr - 1]);
    const nextStep = passed => {
      const ks = Object.keys(Game.PARS), nx = ks[ks.indexOf(par) + 1];
      if (!passed) return `<a class="btn" href="toets.html?t=${tid.endsWith('a') ? par + 'b' : par + 'a'}">${tid.endsWith('a') ? '🔥 Naar Toets B' : '🟢 Naar Toets A'}</a>`;
      if (tid.endsWith('a')) return `<a class="btn primary" href="toets.html?t=${par}b">Volgende stap: 🔥 Toets B ▶</a>`;
      return nx ? `<a class="btn primary" href="p${nx}.html">Volgende stap: ${Game.PARS[nx][1]} ▶</a>`
                : `<a class="btn primary" href="index.html#hoofdstuktoets">Volgende stap: toets over het hele hoofdstuk ▶</a>`;
    };
    $('toetsResult').innerHTML = `<div class="result"><div>Jouw cijfer</div><div class="grade">${cijfer.toFixed(1).replace('.', ',')}</div>
      <p>${pts} van ${maxPts} punten · ${log.filter(x => x.ok).length} van ${T.questions.length} goed · tijd ${$('timer').textContent}${dead ? ` · gestopt bij vraag ${i + 1}` : ''}</p>
      <p>${msg}</p>
      <p>${nextStep(cijfer >= 5.5 && !dead)} <button class="btn" id="again">🔁 Opnieuw</button> <a class="btn" href="p${par}.html">← Terug naar de paragraaf</a></p></div>
      ${wrong.length ? `<h2>📝 Nakijken</h2>${wrong.map(q => `<div class="card"><p><b>${q.q}</b></p><div class="uitw show"><b>Uitwerking</b><br>${q.uitw}</div></div>`).join('')}` : ''}`;
    $('toetsResult').style.display = 'block';
    $('again').onclick = start;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.addEventListener('DOMContentLoaded', load);
})();
