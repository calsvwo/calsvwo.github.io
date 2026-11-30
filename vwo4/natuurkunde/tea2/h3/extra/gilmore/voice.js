// Voice-over met de Web Speech API (Nederlandse stem van de browser) + ondertitels
const VO = (()=>{
  const syn = window.speechSynthesis;
  let on = localStorage.getItem('gg-vo') !== 'off';
  let voices = { f:null, m:null };
  let queue = [], playing = null, sceneEl = null, gen = 0;

  function pickVoices(){
    if(!syn) return;
    const nl = syn.getVoices().filter(v=>/^nl/i.test(v.lang));
    const MALE=/xander|frank|daan|maarten|willem|ruben|arnaud|guus|male|man/i;
    voices.m = nl.find(v=>MALE.test(v.name)) || nl[0] || null;
    voices.f = nl.find(v=>!MALE.test(v.name) && v.lang==='nl-NL') || nl.find(v=>!MALE.test(v.name)) || nl[0] || null;
  }
  if(syn){ pickVoices(); syn.onvoiceschanged = pickVoices; }

  // Maak formules uitspreekbaar in het Nederlands
  function sayable(t){
    return t.replace(/\s+/g,' ')
      .replace(/·10([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g,(m,e)=>' keer tien tot de '+sup(e))
      .replace(/tan⁻¹/g,'inverse tangens').replace(/(\d),(\d)/g,'$1 komma $2')
      .replace(/m s⁻²/g,' meter per seconde kwadraat').replace(/m s⁻¹|m\/s/g,' meter per seconde')
      .replace(/N m⁻¹/g,' newton per meter').replace(/kg m⁻³/g,' kilogram per kubieke meter')
      .replace(/km\/h/g,' kilometer per uur').replace(/m²/g,' vierkante meter')
      .replace(/(\d)\s?kN\b/g,'$1 kilonewton').replace(/(\d)\s?N\b/g,'$1 newton')
      .replace(/(\d)\s?kg\b/g,'$1 kilogram').replace(/(\d)\s?cm\b/g,'$1 centimeter').replace(/(\d)\s?g\b/g,'$1 gram').replace(/(\d)\s?m\b/g,'$1 meter')
      .replace(/²/g,' kwadraat').replace(/√/g,' de wortel uit ').replace(/≙/g,' komt overeen met ')
      .replace(/[·×]/g,' keer ').replace(/=/g,' is ').replace(/→/g,', dus ').replace(/ \/ /g,' gedeeld door ')
      .replace(/°/g,' graden').replace(/≈/g,' ongeveer ').replace(/⁻¹/g,' tot de min één')
      .replace(/F_?z,\/\//g,'F z evenwijdig').replace(/F_?z,⊥/g,'F z loodrecht').replace(/\/\//g,' evenwijdig ').replace(/⊥/g,' loodrecht ')
      .replace(/F_?w,s,max/g,'F w s max').replace(/_/g,' ')
      .replace(/sin\(/g,'sinus (').replace(/cos\(/g,'cosinus (').replace(/tan\(/g,'tangens (').replace(/tan⁻¹/g,'inverse tangens')
      .replace(/\bα\b|α/g,' alfa ').replace(/ρ/g,' rho ').replace(/Σ/g,' de som van ')
      .replace(/[✔✅❌💡⚠️🔥]/g,'');
  }
  function sup(e){ const m='⁰¹²³⁴⁵⁶⁷⁸⁹'; let n=''; for(const c of e) n+= c==='⁻'?'min ':m.indexOf(c); return n; }
  const textOf = el => sayable(el.innerText || el.textContent || '');

  function setOn(v){ on=v; localStorage.setItem('gg-vo',v?'on':'off'); if(!v) stop();
    const b=document.getElementById('voToggle'); if(b) b.textContent = v?'🔊 Voice-over aan':'🔇 Voice-over uit'; }

  function stop(){ gen++; queue=[]; clearTimeout(playing); playing=null; if(syn) syn.cancel(); document.querySelectorAll('.scene').forEach(s=>s.classList.remove('playing')); }

  // lines: [[char, text], ...]; onDone optioneel
  function play(lines, scene, onDone){
    stop(); sceneEl = scene || null; if(sceneEl) sceneEl.classList.add('playing');
    queue = lines.slice(); const g=gen; next(onDone,g);
  }
  function next(onDone,g){
    if(g!==gen) return;
    if(!queue.length){ if(sceneEl) sceneEl.classList.remove('playing'); playing=null; onDone&&onDone(); return; }
    const [who,text] = queue.shift(), c = CAST[who];
    subtitle(who,text);
    if(!syn || !on){ // zonder spraak: ondertitel tonen en na leestijd door
      playing = setTimeout(()=>next(onDone,g), Math.min(9000, 1200+text.length*45)); return; }
    // korte zinnen voorkomen dat lange uitingen worden afgebroken
    const parts = sayable(text).match(/[^.!?]+[.!?]*/g) || [text];
    parts.forEach((p,i)=>{
      const u = new SpeechSynthesisUtterance(p.trim());
      u.lang='nl-NL'; u.voice = c.male ? voices.m : voices.f; u.pitch=c.pitch; u.rate=c.rate;
      if(i===parts.length-1) u.onend = ()=>next(onDone,g);
      syn.speak(u);
    });
  }
  function subtitle(who,text){
    const c=CAST[who], sc = sceneEl || document.querySelector('section.page.active .scene');
    const bar=document.getElementById('subtitle');
    bar.innerHTML=`<span class="who" style="background:${c.color}">${c.emoji} ${c.name}</span> ${text}`; bar.classList.add('show');
    clearTimeout(bar._h); bar._h=setTimeout(()=>bar.classList.remove('show'), Math.max(4000,text.length*70));
    if(sc){ sc.querySelectorAll('.avatar').forEach(a=>a.classList.toggle('talk',a.dataset.who===who));
      const b=sc.querySelector('.bubble'); b.innerHTML=`<b style="color:${c.color}">${c.name}:</b> ${text}`; }
  }
  const say = (who,text)=>{ if(on) play([[who,text]]); };
  const pick = a => a[Math.floor(Math.random()*a.length)];

  // Scène-paneel bovenaan elke sectie
  function buildScenes(){
    Object.entries(SCENES).forEach(([id,sc])=>{
      const sec=document.getElementById(id); if(!sec) return;
      const who=[...new Set(sc.lines.map(l=>l[0]))];
      const el=document.createElement('div'); el.className='scene'; el.dataset.scene=id;
      el.innerHTML=`<div class="scene-head"><span class="ep">📺 ${sc.title}</span>
        <button class="btn primary sc-play">▶ Speel scène</button><button class="btn sc-stop">⏹</button></div>
        <div class="cast">${who.map(w=>`<div class="avatar" data-who="${w}" style="--c:${CAST[w].color}"><span>${CAST[w].emoji}</span><small>${CAST[w].name}</small></div>`).join('')}</div>
        <div class="bubble"><b style="color:${CAST[sc.lines[0][0]].color}">${CAST[sc.lines[0][0]].name}:</b> ${sc.lines[0][1]}</div>`;
      const h1=sec.querySelector('h1'); h1 ? h1.after(el) : sec.prepend(el);
      el.querySelector('.sc-play').onclick=()=>play(sc.lines, el, ()=>Game.addXP(10,'scene-'+id));
      el.querySelector('.sc-stop').onclick=stop;
    });
  }

  document.addEventListener('DOMContentLoaded',()=>{
    buildScenes(); setOn(on);
    document.getElementById('voToggle').onclick=()=>setOn(!on);
    document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',stop));
    // Hooks (draaien ná de spel-handlers, want die zitten direct op de knoppen)
    document.addEventListener('click',e=>{
      if(!on) return;
      const nx=e.target.closest('.example .next');
      if(nx){ const ex=nx.closest('.example'), st=[...ex.querySelectorAll('.step.show')].pop();
        if(st) play([[STEP_VOICE[ex.dataset.id]||'rory', textOf(st).replace(/^(\S+)/,'$1: ')]]); return; }
      const qb=e.target.closest('.quiz .opts button');
      if(qb){ const fb=qb.closest('.quiz').querySelector('.fb').innerText.replace(/^[✅❌]\s*/,'');
        const r = qb.classList.contains('right') ? pick(REACT.quizRight) : pick(REACT.quizWrong);
        play([r, [r[0], fb]]); }
    });
  });

  return {play,stop,say,sayable,textOf,pick,REACT,get on(){return on;}};
})();
