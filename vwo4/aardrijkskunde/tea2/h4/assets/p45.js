// Lab voor 4.5 Politieke ontwikkelingen na 1980 (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,bind,used}=K;
  const names=['inspraak','stabiliteit','effectiviteit','regelgeving','rechtsorde','corruptiebeheersing','zaken doen'];
  const ids=names.map((_,i)=>'p45s'+i);
  function spinLab(){
    bind(ids,()=>{
      const v=ids.map(id=>+$(id).value), cx=210, cy=150, R=110, n=v.length;
      ids.forEach((id,i)=>{ $(id+'o').textContent=v[i]; });
      const pt=(i,val)=>{ const a=-Math.PI/2+i*2*Math.PI/n; return [cx+R*val/100*Math.cos(a), cy+R*val/100*Math.sin(a)]; };
      let s='';
      [25,50,75,100].forEach(l=>{ s+=`<polygon points="${v.map((_,i)=>pt(i,l).map(x=>x.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${l===50?'#94a3b8':'#334155'}" stroke-width="${l===50?2:1}" ${l===50?'stroke-dasharray="6 5"':''}/>`; });
      v.forEach((_,i)=>{ const [x,y]=pt(i,100), [lx,ly]=pt(i,122); s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#475569"/>`+
        `<text x="${lx}" y="${ly+4}" fill="#e2e8f0" font-size="11" text-anchor="middle">${names[i]}</text>`; });
      const avg=v.reduce((a,b)=>a+b,0)/n;
      const col=avg>=65?'#22c55e':avg<35?'#ef4444':'#f59e0b';
      s+=`<polygon points="${v.map((x,i)=>pt(i,x).map(q=>q.toFixed(1)).join(',')).join(' ')}" fill="${col}" fill-opacity="0.25" stroke="${col}" stroke-width="3"/>`;
      $('p45spinSvg').innerHTML=s;
      const low=names.filter((_,i)=>v[i]<50), weak=v[4]<35&&v[5]<35&&v[1]<35;
      let verdict;
      if(avg>=65&&!low.length) verdict='✅ Good governance: transparant, doelmatig en weinig corrupt bestuur.';
      else if(weak&&v[0]<35) verdict='🚨 Lijkt op een fragile state: zwak, onstabiel bestuur, veel corruptie en weinig inspraak.';
      else if(v[0]>=50&&(v[4]<50||v[5]<50)) verdict='⚖️ Typisch Latijns-Amerikaans patroon: wel inspraak (verkiezingen), maar zwakke rechtsorde en veel corruptie.';
      else verdict='🔶 Gemengd bestuur: op sommige aspecten goed, op andere zwak.';
      $('p45spinOut').textContent=`Gemiddelde score: ${avg.toFixed(0)} (stippellijn = 50)\n`+
        `Onder 50: ${low.length?low.join(', '):'geen'}\n${verdict}`;
      used('p45-spin');
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{ if(document.getElementById('p45spinSvg')) spinLab(); });
})();
