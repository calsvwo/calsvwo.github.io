// Lab voor 3.4 Grafieken verschuiven en vermenigvuldigen (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,bind,used}=K;
  const W=420, H=320, X0=-8, X1=8, Y0=-8, Y1=8;
  const sx=x=>(x-X0)/(X1-X0)*W, sy=y=>H-(y-Y0)/(Y1-Y0)*H;
  const n=v=>{ const t=Math.round(v*100)/100; return (t<0?'−':'')+String(Math.abs(t)).replace('.',','); };
  // startfuncties: f, formule met X als plaats voor (x − c), dom-test, kenpunt, asymptoten
  const F=[
    {f:x=>x*x, s:X=>X==='x'?'x²':`${X}²`, ok:()=>true, pt:[0,0], pn:'top', ha:null, va:null},
    {f:x=>Math.sqrt(x), s:X=>X==='x'?'√x':`√${X}`, ok:x=>x>=0, pt:[0,0], pn:'randpunt', ha:null, va:null},
    {f:x=>1/x, s:X=>`1/${X}`, ok:x=>Math.abs(x)>1e-9, pt:[1,1], pn:'punt', ha:0, va:0},
    {f:x=>Math.pow(2,x), s:X=>X==='x'?'2^x':`2^${X}`, ok:()=>true, pt:[0,1], pn:'punt', ha:0, va:null}
  ];
  function path(g, ok, col, w, dash){
    let out='', seg=[];
    const flush=()=>{ if(seg.length>1) out+=`<polyline points="${seg.join(' ')}" fill="none" stroke="${col}" stroke-width="${w}"${dash?' stroke-dasharray="7 5"':''}/>`; seg=[]; };
    for(let x=X0; x<=X1+1e-9; x+=0.02){
      if(!ok(x)){ flush(); continue; }
      const y=g(x);
      if(!isFinite(y) || y<Y0-4 || y>Y1+4){ flush(); continue; }
      seg.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
    }
    flush(); return out;
  }
  function grid(){
    let s='';
    for(let i=X0;i<=X1;i++) s+=`<line x1="${sx(i)}" y1="0" x2="${sx(i)}" y2="${H}" stroke="#1e293b"/>`;
    for(let j=Y0;j<=Y1;j++) s+=`<line x1="0" y1="${sy(j)}" x2="${W}" y2="${sy(j)}" stroke="#1e293b"/>`;
    s+=`<line x1="0" y1="${sy(0)}" x2="${W}" y2="${sy(0)}" stroke="#94a3b8"/><line x1="${sx(0)}" y1="0" x2="${sx(0)}" y2="${H}" stroke="#94a3b8"/>`;
    for(let i=X0+2;i<X1;i+=2) if(i) s+=`<text x="${sx(i)-4}" y="${sy(0)+13}" fill="#64748b" font-size="10">${n(i)}</text>`;
    for(let j=Y0+2;j<Y1;j+=2) if(j) s+=`<text x="${sx(0)+4}" y="${sy(j)+4}" fill="#64748b" font-size="10">${n(j)}</text>`;
    return s+`<text x="${W-12}" y="${sy(0)-5}" fill="#94a3b8" font-size="12">x</text><text x="${sx(0)+5}" y="12" fill="#94a3b8" font-size="12">y</text>`;
  }
  const hl=(y,col)=>y>=Y0&&y<=Y1?`<line x1="0" y1="${sy(y)}" x2="${W}" y2="${sy(y)}" stroke="${col}" stroke-dasharray="4 4"/>`:'';
  const vl=(x,col)=>x>=X0&&x<=X1?`<line x1="${sx(x)}" y1="0" x2="${sx(x)}" y2="${H}" stroke="${col}" stroke-dasharray="4 4"/>`:'';
  const dot=(p,col)=>p[1]>=Y0&&p[1]<=Y1&&p[0]>=X0&&p[0]<=X1?`<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="5" fill="${col}"/>`:'';

  function trLab(){
    bind(['p34tf','p34to','p34tc','p34td','p34ta'],()=>{
      const B=F[+$('p34tf').value], ord=+$('p34to').value, c=+$('p34tc').value, d=+$('p34td').value, a=+$('p34ta').value;
      $('p34tco').textContent=n(c); $('p34tdo').textContent=n(d); $('p34tao').textContent=n(a);
      const g = ord===0 ? x=>a*B.f(x-c)+d : x=>a*(B.f(x-c)+d);
      const okg = x=>B.ok(x-c);
      // formules
      const X = c===0?'x':`(x ${c>0?'−':'+'} ${n(Math.abs(c))})`;
      const sh = B.s(X);
      const A = a===1?'':a===-1?'−':`${n(a)}·`;
      const D = d===0?'':` ${d>0?'+':'−'} ${n(Math.abs(d))}`;
      let form;
      if(a===0) form='0';
      else if(ord===0) form=`${A}${sh}${D}`;
      else form=(d===0||a===1)?`${A}${sh}${D}`:`${A}(${sh}${D})`;
      // kenpunt en asymptoten
      const P=[B.pt[0]+c, ord===0? a*B.pt[1]+d : a*(B.pt[1]+d)];
      const ha = B.ha===null?null:(ord===0? a*B.ha+d : a*(B.ha+d));
      let svg=grid();
      if(B.ha!==null) svg+=hl(B.ha,'#38bdf8'); if(B.va!==null) svg+=vl(B.va,'#38bdf8');
      if(ha!==null) svg+=hl(ha,'#f472b6'); if(B.va!==null) svg+=vl(B.va+c,'#f472b6');
      svg+=path(B.f,B.ok,'#38bdf8',2.5,true)+path(g,okg,'#f472b6',3.5,false);
      svg+=dot(B.pt,'#38bdf8')+dot(P,'#f472b6');
      $('p34tSvg').innerHTML=svg;
      const st1 = c===0?'':`${n(Math.abs(c))} naar ${c>0?'rechts':'links'} → vervang x door ${X}\n`;
      const sm = a===1?'':`× ${n(a)} t.o.v. de x-as → hele formule keer ${n(a)}`;
      const sd = d===0?'':`${n(Math.abs(d))} ${d>0?'omhoog':'omlaag'} → ${d>0?'+':'−'} ${n(Math.abs(d))} achter de formule`;
      const steps=[st1.trim(), ...(ord===0?[sm,sd]:[sd,sm])].filter(Boolean);
      let out=`f(x) = ${B.s('x')}\n`+(steps.length?steps.map((t,i)=>`Stap ${i+1}: ${t}`).join('\n')+'\n':'')+`g(x) = ${form}\n`+
        `${B.pn} (${n(B.pt[0])}, ${n(B.pt[1])}) → (${n(P[0])}, ${n(P[1])})`;
      if(B.ha!==null) out+=`\nhorizontale asymptoot y = ${n(B.ha)} → y = ${n(ha)}`;
      if(B.va!==null) out+=`\nverticale asymptoot x = ${n(B.va)} → x = ${n(B.va+c)}`;
      if(a===0) out+='\n⚠️ Factor 0: alle functiewaarden worden 0. Dat is geen echte grafiek meer van dit type.';
      if(a!==1 && d!==0) out+=`\n💡 Andere volgorde zou geven: g(x) = ${ord===0?(a===-1?'−':n(a)+'·')+'('+sh+D+')':A+sh+D}`;
      $('p34tOut').textContent=out;
      used('p34-trans');
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{ if(document.getElementById('p34tSvg')) trLab(); });
})();
