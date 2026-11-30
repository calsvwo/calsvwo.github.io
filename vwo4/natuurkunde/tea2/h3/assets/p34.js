// Labs voor 3.4 De eerste wet van Newton (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,r,deg,arrow,dashed,bind,used}=K, g=9.81;
  const sgn=(x,t)=>Math.abs(x)<1e-9?0:(x>0?1:-1);

  // 1. Kruiwagen-lab: horizontaal en verticaal F_res
  function kruiLab(){
    bind(['km','kd','kw','kt'],()=>{
      const m=+$('km').value, Fd=+$('kd').value, Fw=+$('kw').value, Ft=+$('kt').value, Fz=m*g;
      $('kmo').textContent=m; $('kdo').textContent=Fd; $('kwo').textContent=Fw; $('kto').textContent=Ft;
      const Fh=Fd-Fw, lift=Ft>Fz, Fn=lift?0:Fz-Ft, k=0.15, zx=210, zy=100;
      const s=sgn(Fh);
      const txt=s===0?['✅ F_res,hor = 0 N → constante snelheid (of rust)','#22c55e']:s>0?['🚀 F_res,hor > 0 → snelheid neemt toe','#f59e0b']:['🐌 F_res,hor < 0 → snelheid neemt af','#ef4444'];
      $('p34kruiSvg').innerHTML=`<rect x="0" y="228" width="420" height="14" fill="#475569"/>
        <line x1="90" y1="150" x2="170" y2="190" stroke="#94a3b8" stroke-width="6"/>
        <polygon points="160,150 270,150 250,200 175,200" fill="#64748b"/>
        <rect x="182" y="66" width="56" height="84" fill="#b45309"/>
        <circle cx="250" cy="210" r="18" fill="#1e293b" stroke="#e2e8f0" stroke-width="4"/>
        <line x1="185" y1="200" x2="180" y2="228" stroke="#94a3b8" stroke-width="5"/>
        ${arrow(zx,zy,zx+Fd*k*2.5,zy,'#38bdf8','F_duw')}
        ${arrow(zx,zy+14,zx-Fw*k*2.5,zy+14,'#f472b6','F_w,rol')}
        ${arrow(zx-8,zy,zx-8,zy+Fz*k,'#e2e8f0','F_z')}
        ${arrow(zx+8,zy,zx+8,zy-Fn*k,'#22c55e','F_n')}
        ${arrow(zx+26,zy-3,zx+26,zy-3-Ft*k,'#f59e0b','F_til')}
        <circle cx="${zx}" cy="${zy}" r="4" fill="#fff"/><text x="${zx-16}" y="${zy-6}" fill="#fff" font-size="12">Z</text>
        <text x="10" y="22" fill="${txt[1]}" font-size="14" font-weight="700">${txt[0].replace(/_(\S+)/,'<tspan dy="4" font-size="11">$1</tspan><tspan dy="-4"></tspan>')}</text>`;
      $('p34kruiOut').textContent=`Horizontaal: F_res,hor = F_duw − F_w,rol = ${Fd} − ${Fw} = ${Fh} N\n`+
        `Verticaal: F_z = m·g = ${m} × 9,81 = ${r(Fz,4)} N\n`+
        (lift?`F_til > F_z → het wiel komt los van de grond (F_n = 0 N, F_res,vert ≠ 0)`:
        `F_til + F_n − F_z = 0 → F_n = ${r(Fz,4)} − ${Ft} = ${r(Fn,4)} N`)+
        `\n${txt[0]}`;
      used('p34-krui');
    });
  }

  // 2. Helling-lab
  function helLab(){
    bind(['hs','hm','ha','hw'],()=>{
      const mode=+$('hs').value, m=+$('hm').value, a=+$('ha').value, Fw=+$('hw').value;
      $('hmo').textContent=m; $('hao').textContent=a; $('hwo').textContent=Fw;
      const Fz=m*g, Fp=Fz*Math.sin(deg(a)), Fl=Fz*Math.cos(deg(a)), c=Math.cos(deg(a)), s=Math.sin(deg(a)), k=0.15;
      const px=210, py=140, ux=c, uy=-s, nx=-s, ny=-c, zx=px+nx*24, zy=py+ny*24;
      const P=(L,dx,dy)=>[zx+dx*L*k, zy+dy*L*k];
      let svg=`<polygon points="${px-210*c},${py+210*s} ${px+210*c},${py-210*s} ${px+210*c},300 ${px-210*c},300" fill="#334155"/>
        <g transform="rotate(${-a} ${zx} ${zy})"><rect x="${zx-36}" y="${zy-24}" width="72" height="48" rx="4" fill="#b45309"/></g>`;
      const zt=P(Fz,0,1), pa=P(Fp,-ux,-uy), pe=P(Fl,-nx,-ny);
      svg+=dashed(pa[0],pa[1],zt[0],zt[1])+dashed(pe[0],pe[1],zt[0],zt[1]);
      svg+=arrow(zx,zy,...zt,'#e2e8f0','F_z')+arrow(zx,zy,...pa,'#ef4444','F_z,//',3)+arrow(zx,zy,...pe,'#ef4444','F_z,⊥',3);
      svg+=arrow(zx,zy,...P(Fl,nx,ny),'#38bdf8','F_n');
      let out=`F_z = m·g = ${m} × 9,81 = ${r(Fz,4)} N\nF_z,// = F_z·sin ${a}° = ${r(Fp,4)} N\nF_z,⊥ = F_z·cos ${a}° = ${r(Fl,4)} N → F_n = F_z,⊥ = ${r(Fl,4)} N (omklappen)\n`;
      if(mode===0){
        svg+=arrow(zx,zy,...P(Fp,ux,uy),'#22c55e','F_w,s');
        out+=`In rust, langs de helling 2 krachten → F_w,s = F_z,// = ${r(Fp,4)} N (omhoog)`;
      } else if(mode===1){
        const Fd=Fp+Fw;
        svg+=arrow(zx+nx*8,zy+ny*8,zx+nx*8-ux*Fw*k,zy+ny*8-uy*Fw*k,'#f472b6','F_w,rol',3)+arrow(zx,zy,...P(Fd,ux,uy),'#22c55e','F_duw');
        out+=`Omhoog, constante snelheid: F_duw − F_z,// − F_w,rol = 0\nF_duw = ${r(Fp,4)} + ${Fw} = ${r(Fd,4)} N`;
      } else {
        const Fh=Fp-Fw;
        svg+=arrow(zx+nx*8,zy+ny*8,zx+nx*8+ux*Fw*k,zy+ny*8+uy*Fw*k,'#f472b6','F_w,rol',3);
        if(Fh>=0){ svg+=arrow(zx,zy,...P(Fh,ux,uy),'#22c55e','F_houd');
          out+=`Omlaag, constante snelheid: F_w,rol wijst nu omhoog!\nF_houd + F_w,rol − F_z,// = 0 → F_houd = ${r(Fp,4)} − ${Fw} = ${r(Fh,4)} N (omhoog)`; }
        else { svg+=arrow(zx,zy,...P(-Fh,-ux,-uy),'#22c55e','F_duw');
          out+=`F_w,rol > F_z,// → je moet hem juist omlaag duwen met ${r(-Fh,4)} N`; }
      }
      svg+=`<circle cx="${zx}" cy="${zy}" r="4" fill="#fff"/><text x="12" y="22" fill="#f59e0b" font-size="14" font-weight="700">α = ${a}°</text>`;
      $('p34helSvg').innerHTML=svg; $('p34helOut').textContent=out;
      used('p34-hel');
    });
  }

  // 3. Schommel-lab: ontbinden en omklappen
  function schLab(){
    bind(['sm','st','sb'],()=>{
      const m=+$('sm').value, th=+$('st').value, b=+$('sb').value;
      $('smo').textContent=m; $('sto').textContent=th; $('sbo').textContent=b;
      const Fz=m*g, T=Fz*Math.cos(deg(b))/Math.cos(deg(th-b)), P=Fz*Math.sin(deg(th))/Math.cos(deg(th-b));
      const k=95/Math.max(Fz,T,P), ox=140, oy=15, L=165;
      const sx=ox+L*Math.sin(deg(th)), sy=oy+L*Math.cos(deg(th));
      const rx=-Math.sin(deg(th)), ry=-Math.cos(deg(th)), qx=Math.cos(deg(b)), qy=-Math.sin(deg(b));
      const zt=[sx,sy+Fz*k], c1=[sx-rx*T*k,sy-ry*T*k], c2=[sx-qx*P*k,sy-qy*P*k];
      $('p34schSvg').innerHTML=`<rect x="${ox-60}" y="${oy-8}" width="120" height="8" fill="#ef4444"/>
        <line x1="${ox}" y1="${oy}" x2="${sx}" y2="${sy}" stroke="#94a3b8" stroke-width="3"/>
        <rect x="${sx-22}" y="${sy-4}" width="44" height="8" fill="#b45309"/>
        <text x="${sx-14}" y="${sy-8}" font-size="26">🧒</text>
        ${dashed(sx-rx*150,sy-ry*150,sx+rx*60,sy+ry*60)}${dashed(sx-qx*120,sy-qy*120,sx+qx*120,sy+qy*120)}
        ${dashed(c1[0],c1[1],zt[0],zt[1])}${dashed(c2[0],c2[1],zt[0],zt[1])}
        ${arrow(sx,sy,...zt,'#e2e8f0','F_z')}
        ${arrow(sx,sy,...c1,'#ef4444','',3)}${arrow(sx,sy,...c2,'#ef4444','',3)}
        ${arrow(sx,sy,sx+rx*T*k,sy+ry*T*k,'#38bdf8','F_span')}
        ${arrow(sx,sy,sx+qx*P*k,sy+qy*P*k,'#22c55e','F_trek')}
        <text x="10" y="290" fill="#94a3b8" font-size="12">rood = componenten van F_z · blauw/groen = omgeklapt</text>`;
      const perp=Math.abs(th-b)<0.5;
      $('p34schOut').textContent=`F_z = m·g = ${m} × 9,81 = ${r(Fz,4)} N\nF_span = ${r(T,3)} N (langs het touw omhoog)\nF_trek = ${r(P,3)} N (langs de onderarm)\n`+
        (b===0?`β = 0°: F_trek = F_z·tan θ, F_span = F_z / cos θ`:perp?`β = θ: trekkracht loodrecht op het touw → kleinste F_trek = F_z·sin θ`:`Hoek tussen touw en trekkracht: ${90+th-b}°`);
      used('p34-sch');
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{
    [['p34kruiSvg',kruiLab],['p34helSvg',helLab],['p34schSvg',schLab]].forEach(([id,fn])=>{ if(document.getElementById(id)) fn(); });
  });
})();
