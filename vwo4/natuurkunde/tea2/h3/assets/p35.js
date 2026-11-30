// Labs voor 3.5 De tweede wet van Newton. Gebruikt window.LabKit uit labs.js.
(function(){
const {$,r,arrow,bind,used}=window.LabKit;
const G=9.81, RHO=1.293;

// Helper: assenstelsel + polyline in een rechthoek (x0,y0,w,h)
function axes(x0,y0,w,h,xl,yl,xmax,ymax){
  let s=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#0f172a" stroke="#334155"/>`;
  for(let i=1;i<4;i++){ s+=`<line x1="${x0+i*w/4}" y1="${y0}" x2="${x0+i*w/4}" y2="${y0+h}" stroke="#1e293b"/><line x1="${x0}" y1="${y0+i*h/4}" x2="${x0+w}" y2="${y0+i*h/4}" stroke="#1e293b"/>`; }
  s+=`<text x="${x0+w-2}" y="${y0+h+14}" fill="#94a3b8" font-size="11" text-anchor="end">${xl}</text>`;
  s+=`<text x="${x0+3}" y="${y0-4}" fill="#94a3b8" font-size="11">${yl}</text>`;
  s+=`<text x="${x0}" y="${y0+h+14}" fill="#94a3b8" font-size="10">0</text>`;
  s+=`<text x="${x0+w/2}" y="${y0+h+14}" fill="#94a3b8" font-size="10" text-anchor="middle">${r(xmax/2,2)}</text>`;
  s+=`<text x="${x0-3}" y="${y0+8}" fill="#94a3b8" font-size="10" text-anchor="end">${r(ymax,2)}</text>`;
  return s;
}
function poly(pts,x0,y0,w,h,xmax,ymax,col,wd=3){
  const p=pts.map(([x,y])=>`${(x0+x/xmax*w).toFixed(1)},${(y0+h-Math.max(0,Math.min(y,ymax))/ymax*h).toFixed(1)}`).join(' ');
  return `<polyline points="${p}" fill="none" stroke="${col}" stroke-width="${wd}"/>`;
}

// 1. Newton-lab: F_voorwaarts, F_w en m → F_res, a en een live (v,t)-diagram
function newtonLab(){
  if(!$('p35nSvg')) return;
  bind(['p35nF','p35nW','p35nM'],()=>{
    const F=+$('p35nF').value, W=+$('p35nW').value, m=+$('p35nM').value, Fr=F-W, a=Fr/m, v0=5;
    $('p35nFo').textContent=F; $('p35nWo').textContent=W; $('p35nMo').textContent=m;
    const sc=0.045, bx=210;
    let state = Fr>0?'🚀 versneld: F_res in de bewegingsrichting':Fr<0?'🛑 vertraagd: F_res tegen de bewegingsrichting in':'➡️ eenparig: F_res = 0 N';
    let s=`<rect x="0" y="70" width="420" height="40" fill="#0c4a6e"/>
      <rect x="${bx-45}" y="52" width="90" height="24" rx="10" fill="#e2e8f0"/><text x="${bx}" y="69" text-anchor="middle" font-size="12" fill="#0f172a" font-weight="700">${m} kg</text>
      ${arrow(bx+45,64,bx+45+F*sc,64,'#38bdf8','F_voorw')}
      ${arrow(bx-45,64,bx-45-W*sc,64,'#ef4444','F_w')}
      ${Math.abs(Fr)>20?arrow(bx,40,bx+Fr*sc,40,'#22c55e','F_res'):''}
      <text x="8" y="18" fill="#f59e0b" font-size="13" font-weight="700">${state.replace('F_res','F res')}</text>
      <text x="8" y="100" fill="#94a3b8" font-size="11">bewegingsrichting →</text>`;
    // (v,t)-diagram 0–10 s
    const pts=[]; let stop=null;
    for(let t=0;t<=10.001;t+=0.25){ let v=v0+a*t; if(v<0){ v=0; if(stop===null) stop=-v0/a; } pts.push([t,v]); }
    const vmax=Math.max(10,Math.ceil((v0+Math.max(0,a)*10)/5)*5);
    s+=axes(40,135,360,135,'t (s)','v (m s⁻¹)',10,vmax)+poly(pts,40,135,360,135,10,vmax,'#f472b6');
    $('p35nSvg').innerHTML=s;
    $('p35nOut').textContent=`F_res = F_voorwaarts − F_w = ${F} − ${W} = ${Fr} N\n`+
      `a = F_res / m = ${Fr} / ${m} = ${r(a,3)} m s⁻²\n`+
      `(v,t): rechte lijn met helling ${r(a,3)} m s⁻² (start v = ${v0} m s⁻¹)`+(stop!==null?`\nNa ${r(stop,2)} s staat de boot stil (dan houdt F_w op).`:'');
    used('p35-newton');
  });
}

// 2. Raaklijn-lab: (v,t)-diagram van een optrekkende auto; raaklijn → a op één tijdstip
function raakLab(){
  if(!$('p35rSvg')) return;
  const vt=37, tau=36, m=890;
  const v=t=>vt*(1-Math.exp(-t/tau)), av=t=>vt/tau*Math.exp(-t/tau);
  bind(['p35rT'],()=>{
    const t=+$('p35rT').value; $('p35rTo').textContent=t;
    const x0=50,y0=20,w=350,h=200,tm=160,vm=40;
    const X=tt=>x0+tt/tm*w, Y=vv=>y0+h-vv/vm*h;
    const pts=[]; for(let s=0;s<=tm;s+=2) pts.push([s,v(s)]);
    const a=av(t), vv=v(t), t1=Math.max(0,t-40), t2=Math.min(tm,t+40);
    let s=axes(x0,y0,w,h,'t (s)','v (m s⁻¹)',tm,vm)+poly(pts,x0,y0,w,h,tm,vm,'#f472b6');
    s+=`<line x1="${X(t1)}" y1="${Y(vv+a*(t1-t))}" x2="${X(t2)}" y2="${Y(vv+a*(t2-t))}" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="7 4"/>`;
    s+=`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(t)}" y2="${Y(vv)}" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    s+=`<circle cx="${X(t)}" cy="${Y(vv)}" r="5" fill="#e2e8f0"/>`;
    s+=`<text x="${x0+8}" y="${y0+h+30}" fill="#f59e0b" font-size="12">— — raaklijn (a op tijdstip t)</text><text x="${x0+210}" y="${y0+h+30}" fill="#22c55e" font-size="12">- - - a_gem vanaf 0 s</text>`;
    $('p35rSvg').innerHTML=s;
    $('p35rOut').textContent=`v(${t} s) = ${r(vv,3)} m s⁻¹\n`+
      `a = (Δv/Δt)_raaklijn = ${r(a,3)} m s⁻²  →  F_res = m·a = ${m} × ${r(a,3)} = ${r(m*a,3)} N\n`+
      (t>0?`a_gem (0 → ${t} s) = Δv/Δt = ${r(vv,3)} / ${t} = ${r(vv/t,3)} m s⁻²`:'Bij t = 0 s is de raaklijn het steilst: a is maximaal.');
    used('p35-raak');
  });
}

// 3. Topsnelheid-lab: F_motor constant, F_w,l groeit met v² → F_res en a nemen af tot 0
function topLab(){
  if(!$('p35tSvg')) return;
  bind(['p35tF','p35tM','p35tC'],()=>{
    const Fm=+$('p35tF').value, m=+$('p35tM').value, cw=+$('p35tC').value/100, A=1.9, Frol=110;
    $('p35tFo').textContent=Fm; $('p35tMo').textContent=m; $('p35tCo').textContent=r(cw,2);
    const k=0.5*RHO*cw*A, vtop=Math.sqrt(Math.max(0,Fm-Frol)/k);
    let v=0; const pv=[], pl=[], pr=[]; const T=160, dt=0.2;
    for(let t=0;t<=T+1e-9;t+=dt){ const Fl=k*v*v, Fr=Fm-Frol-Fl; pv.push([t,v]); pl.push([t,Fl]); pr.push([t,Fr]); v+=Fr/m*dt; }
    const Fmax=Math.ceil(Fm/500)*500, vmax=Math.max(10,Math.ceil(vtop/10)*10);
    let s=axes(40,20,160,160,'t (s)','F (N)',T,Fmax);
    s+=poly([[0,Fm],[T,Fm]],40,20,160,160,T,Fmax,'#e2e8f0',2)+poly([[0,Frol],[T,Frol]],40,20,160,160,T,Fmax,'#94a3b8',2);
    s+=poly(pl,40,20,160,160,T,Fmax,'#ef4444')+poly(pr,40,20,160,160,T,Fmax,'#38bdf8');
    s+=axes(250,20,160,160,'t (s)','v (m s⁻¹)',T,vmax)+poly(pv,250,20,160,160,T,vmax,'#f472b6');
    s+=`<text x="40" y="215" font-size="11" fill="#e2e8f0">— F_motor</text><text x="105" y="215" font-size="11" fill="#94a3b8">— F_w,rol</text><text x="40" y="230" font-size="11" fill="#ef4444">— F_w,l</text><text x="105" y="230" font-size="11" fill="#38bdf8">— F_res,hor</text>`;
    s+=`<line x1="250" y1="${20+160-vtop/vmax*160}" x2="410" y2="${20+160-vtop/vmax*160}" stroke="#22c55e" stroke-dasharray="5 4"/><text x="255" y="215" font-size="11" fill="#22c55e">- - topsnelheid</text>`;
    $('p35tSvg').innerHTML=s;
    $('p35tOut').textContent=`t = 0 s: F_w,l = 0 N → F_res = ${Fm} − ${Frol} = ${Fm-Frol} N, a = ${r((Fm-Frol)/m,3)} m s⁻²\n`+
      `Topsnelheid als F_motor = F_w,rol + F_w,l → F_w,l = ${Fm-Frol} N\n`+
      `v_top = √(2·${Fm-Frol} / (1,293 × ${r(cw,2)} × 1,9)) = ${r(vtop,3)} m s⁻¹ = ${r(vtop*3.6,3)} km/h`;
    used('p35-top');
  });
}
newtonLab(); raakLab(); topLab();
})();
