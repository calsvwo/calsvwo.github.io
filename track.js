// Voortgang en toetsresultaten opslaan op de server (Cloudflare Pages Functions + D1).
// Werkt stil op de achtergrond; zonder server (bijv. lokaal geopend bestand) doet het niets.
const Track = (() => {
  // Alleen actief op de Cloudflare-versie; op GitHub Pages (github.io) en lokaal staat het uit.
  const API = (location.protocol.startsWith('http') && !location.hostname.endsWith('github.io')) ? '/api' : null;
  const LOCAL_KEYS = ['krachtlab-h3-v1', 'starshollow-h3-v1', 'h3quiz-high'];
  const QKEY = 'track-queue';
  let user = null, timers = {};

  async function call(path, opts = {}) {
    const r = await fetch(API + path, { credentials: 'same-origin', headers: { 'content-type': 'application/json' }, ...opts });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }

  // Wie is er ingelogd? Wisselt de gebruiker op dit apparaat, dan lokale voortgang wissen.
  const ready = (async () => {
    if (!API) return null;
    try {
      user = await call('/me');
      const owner = localStorage.getItem('track-owner');
      if (owner && owner !== user.email) { LOCAL_KEYS.forEach(k => localStorage.removeItem(k)); localStorage.removeItem(QKEY); }
      localStorage.setItem('track-owner', user.email);
      flush();
      return user;
    } catch (e) { return null; }
  })();

  function status(msg, ok = true) {
    let el = document.getElementById('track-status');
    if (!el) {
      el = document.createElement('div'); el.id = 'track-status';
      el.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:300;background:#000b;color:#fff;font:13px system-ui,sans-serif;padding:6px 12px;border-radius:99px;pointer-events:none';
      document.body.appendChild(el);
    }
    el.textContent = msg; el.style.background = ok ? '#000b' : '#991b1bdd';
  }
  ready.then(u => { if (u) { const show = () => status('👤 ' + u.name + (u.admin ? ' (admin)' : '')); document.body ? show() : addEventListener('DOMContentLoaded', show); } });

  // Toetspoging opslaan; mislukt het, dan in een wachtrij en later opnieuw proberen.
  async function attempt(a) {
    const u = await ready; if (!u) return;
    const q = JSON.parse(localStorage.getItem(QKEY) || '[]'); q.push(a); localStorage.setItem(QKEY, JSON.stringify(q));
    await flush();
  }
  async function flush() {
    const q = JSON.parse(localStorage.getItem(QKEY) || '[]'); if (!q.length) return;
    const left = [];
    for (const a of q) { try { await call('/attempt', { method: 'POST', body: JSON.stringify(a) }); } catch (e) { left.push(a); } }
    localStorage.setItem(QKEY, JSON.stringify(left));
    if (user) status(left.length ? '⚠️ Resultaat nog niet opgeslagen, wordt later opnieuw geprobeerd' : '✅ Resultaat opgeslagen · ' + user.name, !left.length);
  }

  // Leervoortgang: opslaan (met kleine vertraging) en bij openen ophalen.
  function saveProgress(site, data) {
    clearTimeout(timers[site]);
    timers[site] = setTimeout(() => saveProgressNow(site, data), 1500);
  }
  async function saveProgressNow(site, data) {
    const u = await ready; if (!u) return;
    try { await call('/progress', { method: 'POST', body: JSON.stringify({ site, data }) }); } catch (e) { }
  }
  // Als de server méér voortgang heeft (ander apparaat), die overnemen en de pagina één keer herladen.
  async function syncProgress(site) {
    const u = await ready; if (!u) return;
    try {
      const { data } = await call('/progress?site=' + encodeURIComponent(site));
      const local = JSON.parse(localStorage.getItem(site) || 'null');
      if (data && (!local || (data.xp || 0) > (local.xp || 0))) {
        localStorage.setItem(site, JSON.stringify(data));
        if (!sessionStorage.getItem('synced-' + site)) { sessionStorage.setItem('synced-' + site, 1); location.reload(); }
      } else if (local && (!data || (local.xp || 0) > (data.xp || 0))) {
        saveProgressNow(site, local);
      }
    } catch (e) { }
  }
  window.addEventListener('online', flush);
  return { ready, attempt, saveProgress, saveProgressNow, syncProgress };
})();
window.Track = Track;
