// Spel-motor voor één hoofdstuk (alle paragraafpagina's + toetsen delen één voortgang).
// Hoofdstuk-instellingen staan in assets/chapter.js (window.CHAPTER): key, short, title, pars, levels.
// Pagina-conventies: <body data-par="34">, tabs met data-go="<sectie-id>", XP-elementen met data-id (uniek per hoofdstuk!).
const CH = window.CHAPTER || {};
const SAVE = CH.key || 'chapter-v1';
const S = Object.assign({ xp: 0, done: {}, badges: {}, tests: {}, totals: {} }, JSON.parse(localStorage.getItem(SAVE) || '{}'));
const LEVELS = CH.levels || [
  [0, 'Beginner 🐣'], [150, 'Leerling 📘'], [400, 'Doorzetter 💪'], [750, 'Kenner 🧠'],
  [1200, 'Expert 🎯'], [1800, 'Meester 🥷'], [2500, 'Kampioen 🏆'], [3300, 'Legende 🌟']
];
const PARS = CH.pars || {};
const BADGES = {};
Object.entries(PARS).forEach(([p, [e, t]]) => {
  BADGES['b' + p] = [e, t + ': alles op de pagina gedaan'];
  BADGES['t' + p + 'a'] = ['🥈', t + ': Toets A gehaald'];
  BADGES['t' + p + 'b'] = ['🥇', t + ': Toets B gehaald'];
});
BADGES.bperfect = ['💎', 'Een toets foutloos gemaakt'];

function save() { localStorage.setItem(SAVE, JSON.stringify(S)); if (window.Track) Track.saveProgress(SAVE, S); }
function toast(msg) {
  const t = document.getElementById('toast'); if (!t) return; t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1800);
}
function levelOf(xp) { let i = 0; LEVELS.forEach((l, j) => { if (xp >= l[0]) i = j; }); return i; }
function render() {
  const el = id => document.getElementById(id);
  if (!el('lvl')) return;
  const i = levelOf(S.xp), cur = LEVELS[i][0], nxt = LEVELS[i + 1] ? LEVELS[i + 1][0] : cur + 1;
  el('lvl').textContent = LEVELS[i][1];
  el('xpnum').textContent = S.xp + ' XP';
  el('xpfill').style.width = Math.min(100, (S.xp - cur) / (nxt - cur) * 100) + '%';
  if (el('badges')) el('badges').remove();   // badges worden niet meer getoond (alleen intern bijgehouden)
  steps();
  document.querySelectorAll('[data-best]').forEach(b => {
    const t = S.tests[b.dataset.best];
    b.textContent = t ? `Beste cijfer: ${t.best.toFixed(1).replace('.', ',')} · ${t.attempts}× gemaakt` : 'Nog niet gemaakt';
  });
}
function addXP(n, key) {
  if (key) { if (S.done[key]) return false; S.done[key] = 1; }
  const before = levelOf(S.xp); S.xp += n; save(); render();
  toast(`+${n} XP`);
  if (levelOf(S.xp) > before) setTimeout(() => toast('🎉 Level omhoog: ' + LEVELS[levelOf(S.xp)][1]), 1900);
  checkPageBadge(); return true;
}
function badge(k) {
  if (S.badges[k] || !BADGES[k]) return; S.badges[k] = 1; save(); render();
}
// stappenbalk op een paragraafpagina: 1 Uitleg › 2 Voorbeelden › 3 Toets A › 4 Toets B, met ✅ als klaar
const passed = t => S.tests[t] && S.tests[t].best >= 5.5;
const allDone = sel => { const ids = [...document.querySelectorAll(sel + ' [data-id]')].map(e => e.dataset.id); return ids.length > 0 && ids.every(id => S.done[id]); };
function steps() {
  const par = document.body.dataset.par, nav = document.querySelector('nav.tabs');
  if (!par || !nav) return;
  const items = [['button[data-go="uitleg"]', allDone('#uitleg')], ['button[data-go="voorbeelden"]', allDone('#voorbeelden')],
                 ['a.testA', passed(par + 'a')], ['a.testB', passed(par + 'b')]];
  nav.classList.add('steps');
  items.forEach(([sel, ok], i) => {
    const b = nav.querySelector(sel); if (!b) return;
    if (!b.dataset.label) b.dataset.label = b.innerHTML;
    b.innerHTML = `<span class="sn">${ok ? '✅' : i + 1}</span> ${b.dataset.label}`;
    b.classList.toggle('done', !!ok);
  });
}
function checkPageBadge() {
  const par = document.body.dataset.par; if (!par) return;
  const all = [...document.querySelectorAll('[data-id]')];
  if (all.length && all.every(e => S.done[e.dataset.id])) badge('b' + par);
}
window.Game = { addXP, badge, toast, S, save, render, PARS, BADGES };

document.addEventListener('DOMContentLoaded', () => {
  const par = document.body.dataset.par;
  if (par) { const ids = [...document.querySelectorAll('[data-id]')].map(e => e.dataset.id);
    const ex = [...document.querySelectorAll('#voorbeelden [data-id]')].map(e => e.dataset.id);
    S.totals[par] = { total: ids.length, ids, ex }; save(); }

  // tabs binnen de pagina
  const pages = [...document.querySelectorAll('section.page')];
  if (pages.length) {
    const go = id => {
      if (!pages.some(s => s.id === id)) id = pages[0].id;
      pages.forEach(s => s.classList.toggle('active', s.id === id));
      document.querySelectorAll('nav.tabs button[data-go]').forEach(b => b.classList.toggle('active', b.dataset.go === id));
      window.scrollTo({ top: 0, behavior: 'smooth' }); history.replaceState(null, '', '#' + id);
    };
    document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));
    go(location.hash.slice(1));
  }

  // flip-kaarten
  document.querySelectorAll('.flip').forEach(f => {
    f.addEventListener('click', () => { f.classList.toggle('on'); if (f.dataset.id) addXP(5, f.dataset.id); });
  });

  // mini-quizzen: <div class="quiz" data-id=".." data-ans="index">…<div class="opts"><button>…</button></div><div class="fb" data-ok data-no></div></div>
  document.querySelectorAll('.quiz').forEach(q => {
    const ans = +q.dataset.ans, fb = q.querySelector('.fb'), btns = [...q.querySelectorAll('.opts button')];
    btns.forEach((b, i) => b.addEventListener('click', () => {
      if (q.dataset.locked) return;
      if (i === ans) {
        b.classList.add('right'); q.dataset.locked = 1;
        fb.innerHTML = '✅ ' + (fb.dataset.ok || 'Goed zo!');
        addXP(q.dataset.tried ? 5 : 15, q.dataset.id);
      } else {
        b.classList.add('wrong'); q.dataset.tried = 1;
        fb.innerHTML = '❌ ' + (fb.dataset.no || 'Nog niet, probeer opnieuw.');
      }
    }));
    if (S.done[q.dataset.id] && btns[ans]) { btns[ans].classList.add('right'); q.dataset.locked = 1; fb.innerHTML = '✅ ' + (fb.dataset.ok || 'Goed zo!'); }
  });

  // stap-voor-stap voorbeelden: <div class="card example" data-id> .step* <button class="btn primary next"> <button class="btn allsteps">
  document.querySelectorAll('.example').forEach(ex => {
    const steps = [...ex.querySelectorAll('.step')], btn = ex.querySelector('.next'), all = ex.querySelector('.allsteps');
    let n = 0;
    const show = () => {
      steps.forEach((s, i) => s.classList.toggle('show', i < n));
      if (n >= steps.length) { btn.disabled = true; btn.textContent = '✔ Klaar'; addXP(20, ex.dataset.id); }
      else btn.textContent = `Volgende stap ▶ (${n}/${steps.length})`;
    };
    btn.addEventListener('click', () => { n++; show(); });
    if (all) all.addEventListener('click', () => { n = steps.length; show(); });
    if (S.done[ex.dataset.id]) n = steps.length; show();
  });

  // figuren vergroten
  const lb = document.getElementById('lightbox');
  if (lb) document.addEventListener('click', e => {
    const im = e.target.closest('.bookfig img'); if (im) { lb.querySelector('img').src = im.src; lb.classList.add('show'); }
    else if (e.target.closest('#lightbox')) lb.classList.remove('show');
  });

  const reset = document.getElementById('reset');
  if (reset) reset.addEventListener('click', () => {
    if (confirm('Alle XP en toetscijfers van ' + (CH.short || 'dit hoofdstuk') + ' wissen?')) { localStorage.removeItem(SAVE); location.reload(); }
  });
  render(); checkPageBadge();
  if (window.Track) Track.syncProgress(SAVE);
});
