// Interactieve labs (SVG + schuifjes). Een lab start alleen als zijn <svg id> op de pagina staat.
const $=id=>document.getElementById(id);
const r=(x,d=2)=>{ if(!isFinite(x)) return '–'; const p=Math.pow(10,d-1-Math.floor(Math.log10(Math.abs(x)||1))); return (Math.round(x*p)/p).toString().replace('.',','); };
const deg=a=>a*Math.PI/180;
function arrow(x1,y1,x2,y2,col,lbl,w=4){
  const a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x2-x1,y2-y1); if(L<2) return '';
  const h=Math.min(14,L*.4), p1=[x2-h*Math.cos(a-.4),y2-h*Math.sin(a-.4)], p2=[x2-h*Math.cos(a+.4),y2-h*Math.sin(a+.4)];
  return `<line x1="${x1}" y1="${y1}" x2="${x2-h*.6*Math.cos(a)}" y2="${y2-h*.6*Math.sin(a)}" stroke="${col}" stroke-width="${w}"/>
  <polygon points="${x2},${y2} ${p1} ${p2}" fill="${col}"/>
  ${lbl?`<text x="${x2+8*Math.cos(a)+4}" y="${y2+8*Math.sin(a)+5}" fill="${col}" font-size="15" font-weight="700">${lbl.replace(/_(.+)/,'<tspan dy="4" font-size="11">$1</tspan>')}</text>`:''}`;
}
function dashed(x1,y1,x2,y2){ return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94a3b8" stroke-dasharray="6 5" stroke-width="2"/>`; }
function bind(ids,fn){ ids.forEach(i=>$(i).addEventListener('input',fn)); fn(); }
let labUsed={};
function used(id){ if(!labUsed[id]){ labUsed[id]=1; } else if(labUsed[id]===1){ labUsed[id]=2; Game.addXP(10,'lab-'+id); } }

// 1. Veer-lab: F_v = C·u
function veerLab(){
  bind(['vC','vm'],()=>{
    const C=+$('vC').value, m=+$('vm').value/1000, F=m*9.81, u=F/C;
    $('vCo').textContent=C; $('vmo').textContent=$('vm').value;
    const len=60+Math.min(u*100,30)*7, coils=12; let d=`M150 30 L150 40 `;
    for(let i=0;i<coils;i++){ const y=40+(i+.5)*len/coils; d+=`L${i%2?130:170} ${y} `; }
    d+=`L150 ${40+len} L150 ${50+len}`;
    $('veerSvg').innerHTML=`<rect x="60" y="20" width="180" height="10" fill="#64748b"/>
      <path d="${d}" fill="none" stroke="#fbbf24" stroke-width="3"/>
      <rect x="120" y="${50+len}" width="60" height="40" rx="6" fill="#38bdf8"/>
      <text x="150" y="${75+len}" text-anchor="middle" font-size="13" fill="#04263a" font-weight="700">${$('vm').value} g</text>
      ${arrow(185,50+len,185,50+len-Math.min(F*25,120),'#22c55e','F_v')}
      ${arrow(115,70+len,115,70+len+Math.min(F*25,120),'#ef4444','F_z')}`;
    $('veerOut').textContent=`F_z = m·g = ${r(m,3)} × 9,81 = ${r(F,3)} N\nF_v = F_z (blok hangt stil)\nu = F_v / C = ${r(F,3)} / ${C} = ${r(u,3)} m = ${r(u*100,3)} cm`;
    used('veer');
  });
}
// 2. Wrijvingslab
function wrijfLab(){
  bind(['wF','wm','wf'],()=>{
    const Fd=+$('wF').value, m=+$('wm').value, f=+$('wf').value/100, Fn=m*9.81, Fmax=f*Fn;
    $('wFo').textContent=Fd; $('wmo').textContent=m; $('wfo').textContent=r(f,2);
    const moves=Fd>Fmax, Fw=moves?Fmax:Fd, sc=0.18;
    $('wrijfSvg').innerHTML=`<rect x="0" y="150" width="420" height="20" fill="#475569"/>
      <rect x="170" y="70" width="90" height="80" rx="4" fill="${moves?'#f59e0b':'#64748b'}"/>
      <text x="215" y="115" text-anchor="middle" fill="#0f172a" font-weight="700">${m} kg</text>
      ${arrow(260,110,260+Fd*sc,110,'#38bdf8','F_duw')}
      ${arrow(215,148,215-Fw*sc,148,'#ef4444','F_w,s')}
      <text x="10" y="30" fill="${moves?'#22c55e':'#94a3b8'}" font-size="18" font-weight="700">${moves?'🚀 Hij schuift!':'🧱 Blijft staan'}</text>`;
    $('wrijfOut').textContent=`F_n = m·g = ${r(Fn,3)} N\nF_w,s,max = f·F_n = ${r(f,2)} × ${r(Fn,3)} = ${r(Fmax,3)} N\n`+
      (moves?`F_duw > F_w,s,max → kast beweegt, F_w,s = ${r(Fmax,3)} N (maximaal)`:`F_duw ≤ F_w,s,max → kast staat stil, F_w,s = F_duw = ${Fd} N`);
    used('wrijf');
  });
}
// 3. Luchtweerstand
function luchtLab(){
  bind(['lv','lA','lC'],()=>{
    const vk=+$('lv').value, v=vk/3.6, A=+$('lA').value/100, Cw=+$('lC').value/100, F=0.5*1.293*Cw*A*v*v;
    $('lvo').textContent=vk; $('lAo').textContent=r(A,2); $('lCo').textContent=r(Cw,2);
    $('luchtSvg').innerHTML=`<text x="40" y="95" font-size="${40+A*40}">🚴</text>
      ${[0,1,2,3].map(i=>`<line x1="${380-i*12}" y1="${50+i*20}" x2="${300-i*12}" y2="${50+i*20}" stroke="#94a3b8" stroke-width="2" stroke-dasharray="10 6"/>`).join('')}
      ${arrow(150,80,150+Math.min(F*2.2,250),80,'#ef4444','F_w,l')}`;
    $('luchtOut').textContent=`v = ${vk} km/h ÷ 3,6 = ${r(v,3)} m/s\nF_w,l = ½·ρ·C_w·A·v² = 0,5 × 1,293 × ${r(Cw,2)} × ${r(A,2)} × ${r(v,3)}²\nF_w,l = ${r(F,3)} N`;
    used('lucht');
  });
}
// 4. Samenstel-lab (parallellogram)
function samenLab(){
  bind(['s1','s2','sa'],()=>{
    const F1=+$('s1').value, F2=+$('s2').value, a=+$('sa').value;
    $('s1o').textContent=F1; $('s2o').textContent=F2; $('sao').textContent=a;
    const k=2.2, ox=110, oy=230;
    const x1=ox+F1*k, y1=oy, x2=ox+F2*k*Math.cos(deg(a)), y2=oy-F2*k*Math.sin(deg(a)), xr=x1+x2-ox, yr=y1+y2-oy;
    const Fr=Math.sqrt(F1*F1+F2*F2+2*F1*F2*Math.cos(deg(a))), ang=Math.atan2(F2*Math.sin(deg(a)),F1+F2*Math.cos(deg(a)))*180/Math.PI;
    $('samenSvg').innerHTML=dashed(x1,y1,xr,yr)+dashed(x2,y2,xr,yr)+
      arrow(ox,oy,x1,y1,'#38bdf8','F₁')+arrow(ox,oy,x2,y2,'#f472b6','F₂')+arrow(ox,oy,xr,yr,'#22c55e','F_res',5)+
      `<circle cx="${ox}" cy="${oy}" r="5" fill="#fff"/>`;
    let how = a===90?`Hoek = 90° → Pythagoras!\nF_res = √(${F1}² + ${F2}²) = ${r(Fr,3)} N\ntan α = F₂/F₁ = ${r(F2/F1,3)} → α = ${r(ang,3)}°`
      : a===0?`Zelfde richting → optellen: ${F1} + ${F2} = ${F1+F2} N`
      : a===180?`Tegengesteld → aftrekken: |${F1} − ${F2}| = ${Math.abs(F1-F2)} N`
      : `Hoek ≠ 90° → op toets: parallellogram tekenen en meten.\nF_res ≈ ${r(Fr,3)} N, hoek met F₁ ≈ ${r(ang,2)}°`;
    $('samenOut').textContent=how+`\n(Let op: ${F1}+${F2} = ${F1+F2} N is alleen goed bij 0°!)`;
    used('samen');
  });
}
// 5. Helling-lab
function hellingLab(){
  bind(['hm','ha'],()=>{
    const m=+$('hm').value, a=+$('ha').value, Fz=m*9.81, Fp=Fz*Math.sin(deg(a)), Fl=Fz*Math.cos(deg(a));
    $('hmo').textContent=m; $('hao').textContent=a;
    const W=420, x0=20, y0=280, L=380, xt=x0+L*Math.cos(deg(a)), yt=y0-L*Math.sin(deg(a));
    const zx=x0+0.5*L*Math.cos(deg(a)) - 25*Math.sin(deg(a)), zy=y0-0.5*L*Math.sin(deg(a)) - 25*Math.cos(deg(a));
    const k=130/Fz*Math.min(1,m/60+.4);
    const ux=-Math.cos(deg(a)), uy=Math.sin(deg(a)); // langs helling omlaag
    const nx=Math.sin(deg(a)), ny=Math.cos(deg(a));  // loodrecht in helling
    const px=zx+ux*Fp*k, py=zy+uy*Fp*k, lx=zx+nx*Fl*k, ly=zy+ny*Fl*k;
    $('hellingSvg').innerHTML=`<polygon points="${x0},${y0} ${xt},${y0} ${xt},${yt}" fill="#334155"/>
      <text x="${x0+50}" y="${y0-8}" fill="#f59e0b" font-size="15">α = ${a}°</text>
      <rect x="${zx-18}" y="${zy-18}" width="36" height="36" fill="#38bdf8" transform="rotate(${-a} ${zx} ${zy})"/>
      ${dashed(px,py,zx+ux*Fp*k+nx*Fl*k,zy+uy*Fp*k+ny*Fl*k)}${dashed(lx,ly,zx+ux*Fp*k+nx*Fl*k,zy+uy*Fp*k+ny*Fl*k)}
      ${arrow(zx,zy,zx,zy+Fz*k,'#ef4444','F_z',5)}
      ${arrow(zx,zy,px,py,'#22c55e','F_z,//')}
      ${arrow(zx,zy,lx,ly,'#f472b6','F_z,⊥')}
      <circle cx="${zx}" cy="${zy}" r="4" fill="#fff"/>`;
    $('hellingOut').textContent=`F_z = m·g = ${m} × 9,81 = ${r(Fz,3)} N\nF_z,// = F_z·sin(${a}°) = ${r(Fp,3)} N  (trekt je de helling af)\nF_z,⊥ = F_z·cos(${a}°) = ${r(Fl,3)} N  (= F_n, drukt je in de helling)`;
    used('helling');
  });
}
// 6. Ontbind-lab (touw onder hoek)
function ontbindLab(){
  bind(['oF','oa'],()=>{
    const F=+$('oF').value, a=+$('oa').value, H=F*Math.cos(deg(a)), V=F*Math.sin(deg(a));
    $('oFo').textContent=F; $('oao').textContent=a;
    const k=0.25, ox=80, oy=220, x=ox+H*k, y=oy-V*k;
    $('ontbindSvg').innerHTML=`<rect x="10" y="225" width="420" height="10" fill="#475569"/>
      <text x="-66" y="220" font-size="40" transform="scale(-1,1)">🛷</text>
      ${dashed(x,oy,x,y)}${dashed(ox,y,x,y)}
      ${arrow(ox,oy,x,oy,'#22c55e','F_hor')}${arrow(ox,oy,ox,y,'#f472b6','F_vert')}${arrow(ox,oy,x,y,'#38bdf8','F_trek',5)}
      <text x="${ox+40}" y="${oy-8}" fill="#f59e0b">${a}°</text>`;
    $('ontbindOut').textContent=`F_trek,hor = F_trek·cos(${a}°) = ${F} × ${r(Math.cos(deg(a)),3)} = ${r(H,3)} N  (aanliggend → cos)\nF_trek,vert = F_trek·sin(${a}°) = ${F} × ${r(Math.sin(deg(a)),3)} = ${r(V,3)} N  (overstaand → sin)`;
    used('ontbind');
  });
}
// Gedeelde tekenhulp voor labs in andere paragrafen (p34.js, p35.js, …)
window.LabKit={$,r,deg,arrow,dashed,bind,used};
document.addEventListener('DOMContentLoaded',()=>{
  [['veerSvg',veerLab],['wrijfSvg',wrijfLab],['luchtSvg',luchtLab],['samenSvg',samenLab],['hellingSvg',hellingLab],['ontbindSvg',ontbindLab]]
    .forEach(([id,fn])=>{ if(document.getElementById(id)) fn(); });
});
