// Spel-motor: XP, levels, badges, tabs, flip-kaarten, mini-quizzen, stap-voor-stap voorbeelden
const SAVE = 'starshollow-h3-v1';
const S = JSON.parse(localStorage.getItem(SAVE) || '{"xp":0,"done":{},"badges":{}}');
const LEVELS = [
  [0,'Nieuw in Stars Hollow 🍂'],[100,"Vaste klant bij Luke's ☕"],[250,'Chilton-eerstejaars 🎒'],
  [450,'Redacteur van de Franklin 📰'],[700,'Yale-student 🏛️'],[1000,'Valedictorian 🎓']
];
const BADGES = {
  b31:['🧢',"Aflevering 1 voltooid: Luke's Diner"], b32:['🐕','Aflevering 2 voltooid: Paul Anka'],
  b33:['❄️','Aflevering 3 voltooid: sneeuw in Stars Hollow'], bex:['🧁',"Alle recepten uit Sookie's keuken"],
  btoets:['📋','Paris overleefd (cijfer ≥ 5,5)'], bperfect:['💎','Perfect: zelfs Paris is onder de indruk']
};
function save(){ localStorage.setItem(SAVE, JSON.stringify(S)); if(window.Track) Track.saveProgress(SAVE,S); }
function toast(msg){
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),1800);
}
function levelOf(xp){ let i=0; LEVELS.forEach((l,j)=>{ if(xp>=l[0]) i=j; }); return i; }
function render(){
  const i=levelOf(S.xp), cur=LEVELS[i][0], nxt=LEVELS[i+1]?LEVELS[i+1][0]:cur+1;
  document.getElementById('lvl').textContent=LEVELS[i][1];
  document.getElementById('xpnum').textContent=S.xp+' KP ☕';
  document.getElementById('xpfill').style.width=Math.min(100,(S.xp-cur)/(nxt-cur)*100)+'%';
  document.getElementById('badges').innerHTML=Object.entries(BADGES).map(([k,[e,t]])=>
    `<span title="${t}" class="${S.badges[k]?'':'off'}">${e}</span>`).join('');
  document.querySelectorAll('[data-mission]').forEach(m=>{
    const tag=m.querySelector('.done-tag'); if(tag) tag.textContent=progress(m.dataset.mission);
  });
}
function addXP(n, key){
  if(key){ if(S.done[key]) return false; S.done[key]=1; }
  const before=levelOf(S.xp); S.xp+=n; save(); render();
  toast(`+${n} koffiepunten ☕`);
  if(levelOf(S.xp)>before) setTimeout(()=>toast('🎉 Level omhoog: '+LEVELS[levelOf(S.xp)][1]),1900);
  checkBadges(); return true;
}
function badge(k){ if(S.badges[k]) return; S.badges[k]=1; save(); render(); setTimeout(()=>toast('🏅 Badge: '+BADGES[k][1]),900); }
function progress(sec){
  const all=[...document.querySelectorAll(`#${sec} [data-id]`)];
  if(!all.length) return '';
  const d=all.filter(e=>S.done[e.dataset.id]).length;
  return d===all.length?'✅ voltooid':`${d}/${all.length} gedaan`;
}
function checkBadges(){
  [['p31','b31'],['p32','b32'],['p33','b33'],['pex','bex']].forEach(([sec,b])=>{
    const all=[...document.querySelectorAll(`#${sec} [data-id]`)];
    if(all.length && all.every(e=>S.done[e.dataset.id])) badge(b);
  });
}
window.Game={addXP,badge,toast,S,save};

document.addEventListener('DOMContentLoaded',()=>{
  // tabs
  const go=id=>{
    document.querySelectorAll('section.page').forEach(s=>s.classList.toggle('active',s.id===id));
    document.querySelectorAll('nav.tabs button').forEach(b=>b.classList.toggle('active',b.dataset.go===id));
    window.scrollTo({top:0,behavior:'smooth'}); history.replaceState(null,'','#'+id);
  };
  document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
  go(location.hash.slice(1)||'start');

  // flip-kaarten
  document.querySelectorAll('.flip').forEach(f=>f.addEventListener('click',()=>{
    f.classList.toggle('on'); if(f.dataset.id) addXP(5,f.dataset.id);
  }));

  // mini-quizzen
  document.querySelectorAll('.quiz').forEach(q=>{
    const ans=+q.dataset.ans, fb=q.querySelector('.fb'), btns=[...q.querySelectorAll('.opts button')];
    btns.forEach((b,i)=>b.addEventListener('click',()=>{
      if(q.dataset.locked) return;
      if(i===ans){
        b.classList.add('right'); q.dataset.locked=1;
        fb.innerHTML='✅ '+(fb.dataset.ok||'Goed zo!');
        addXP(q.dataset.tried?5:15,q.dataset.id);
      } else {
        b.classList.add('wrong'); q.dataset.tried=1;
        fb.innerHTML='❌ '+(fb.dataset.no||'Nog niet, probeer opnieuw.');
      }
    }));
    if(S.done[q.dataset.id]){ btns[ans].classList.add('right'); q.dataset.locked=1; fb.innerHTML='✅ '+(fb.dataset.ok||'Goed zo!'); }
  });

  // stap-voor-stap voorbeelden
  document.querySelectorAll('.example').forEach(ex=>{
    const steps=[...ex.querySelectorAll('.step')], btn=ex.querySelector('.next'), all=ex.querySelector('.allsteps');
    let n=0;
    const show=()=>{ steps.forEach((s,i)=>s.classList.toggle('show',i<n));
      if(n>=steps.length){ btn.disabled=true; btn.textContent='✔ Klaar'; addXP(20,ex.dataset.id); }
      else btn.textContent=`Volgende stap ▶ (${n}/${steps.length})`; };
    btn.addEventListener('click',()=>{ n++; show(); });
    if(all) all.addEventListener('click',()=>{ n=steps.length; show(); });
    if(S.done[ex.dataset.id]){ n=steps.length; } show();
  });

  document.getElementById('reset').addEventListener('click',()=>{
    if(confirm('Alle voortgang wissen (ook op de server)?')){ localStorage.removeItem(SAVE);
      const done=()=>location.reload(); window.Track ? Track.saveProgressNow(SAVE,{xp:0,done:{},badges:{}}).then(done,done) : done(); }
  });
  // figuren vergroten
  const lb=document.getElementById('lightbox');
  document.addEventListener('click',e=>{
    const im=e.target.closest('.bookfig img'); if(im){ lb.querySelector('img').src=im.src; lb.classList.add('show'); }
    else if(e.target.closest('#lightbox')) lb.classList.remove('show');
  });
  render();
  if(window.Track) Track.syncProgress(SAVE);
});
