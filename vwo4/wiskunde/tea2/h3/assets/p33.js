// Labs voor 3.3 Soorten functies (gebruikt window.LabKit uit labs.js)
(function(){
  const K=window.LabKit; if(!K) return;
  const {$,used}=K;
  const nf=x=>{ const v=Math.round(x*100)/100; return (Object.is(v,-0)?0:v).toString().replace('.',','); };
  const W=420,H=260,X0=-6,X1=6;
  // assenstelsel + grafiek als polylines (onderbroken buiten bereik of bij een sprong)
  function plot(f,Y0,Y1,extra,cid){
    const sx=x=>(x-X0)/(X1-X0)*W, sy=y=>H-(y-Y0)/(Y1-Y0)*H;
    let g='';
    for(let x=Math.ceil(X0);x<=X1;x++) g+=`<line x1="${sx(x)}" y1="0" x2="${sx(x)}" y2="${H}" stroke="#334155" stroke-width="1"/>`;
    const st=(Y1-Y0)>14?2:1;
    for(let y=Math.ceil(Y0/st)*st;y<=Y1;y+=st) g+=`<line x1="0" y1="${sy(y)}" x2="${W}" y2="${sy(y)}" stroke="#334155" stroke-width="1"/>`;
    g+=`<line x1="0" y1="${sy(0)}" x2="${W}" y2="${sy(0)}" stroke="#94a3b8" stroke-width="2"/><line x1="${sx(0)}" y1="0" x2="${sx(0)}" y2="${H}" stroke="#94a3b8" stroke-width="2"/>`;
    g+=`<text x="${W-12}" y="${sy(0)-6}" fill="#94a3b8" font-size="13">x</text><text x="${sx(0)+6}" y="14" fill="#94a3b8" font-size="13">y</text>`;
    let segs=[],cur=[],prev=null; const N=600, M=(Y1-Y0)*3;
    for(let i=0;i<=N;i++){
      const x=X0+(X1-X0)*i/N, y=f(x);
      const ok=isFinite(y)&&y>Y0-M&&y<Y1+M;
      if(!ok||(prev!==null&&Math.abs(y-prev)>(Y1-Y0))){ if(cur.length>1) segs.push(cur); cur=[]; }
      if(ok) cur.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
      prev=ok?y:null;
    }
    if(cur.length>1) segs.push(cur);
    g+=segs.map(s=>`<polyline points="${s.join(' ')}" fill="none" stroke="#f472b6" stroke-width="3"/>`).join('');
    return `<defs><clipPath id="${cid}"><rect x="0" y="0" width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#${cid})">${g}${extra?extra(sx,sy):''}</g>`;
  }
  const lead=(v,t)=>v===1?t:v===-1?'−'+t:nf(v).replace('-','−')+t;
  const sgnTerm=(v,s)=>v===0?'':(v<0?' − ':' + ')+(Math.abs(v)===1&&s?'':nf(Math.abs(v)))+s;

  // 1. Functiezoo-lab
  function zooLab(){
    if(!$('p33zooSvg')) return;
    const ids=['p33zt','p33za','p33zb','p33zc'];
    const fn=()=>{
      const t=$('p33zt').value, a=+$('p33za').value, b=+$('p33zb').value, c=+$('p33zc').value;
      $('p33zao').textContent=nf(a); $('p33zbo').textContent=nf(b); $('p33zco').textContent=nf(c);
      let f, form, soort, D, use, extra=null;
      if(t==='const'){ f=()=>c; form=`f(x) = ${nf(c)}`; soort='constante functie'; D='ℝ'; use='c'; }
      else if(t==='lin'){ f=x=>a*x+c; form=`f(x) = ${lead(a,'x')}${sgnTerm(c,'')}`; soort=a===0?'a = 0 → geen x meer: constante functie!':'lineaire functie (eerstegraadsfunctie)'; D='ℝ'; use='a en c'; }
      else if(t==='kwad'){ f=x=>a*x*x+b*x+c; form=`f(x) = ${lead(a,'x²')}${sgnTerm(b,'x')}${sgnTerm(c,'')}`; soort=a===0?'a = 0 → geen x² meer: '+(b===0?'constante functie!':'lineaire functie!'):(a>0?'kwadratische functie: dalparabool':'kwadratische functie: bergparabool'); D='ℝ'; use='a, b en c'; }
      else if(t==='macht'){ const n=Math.max(1,Math.round(Math.abs(b))); f=x=>Math.pow(x,n); form=`f(x) = x^${n}   (n = afgeronde |b|)`; soort=`machtsfunctie${n===1?' (= lineair)':n===2?' (= kwadratisch)':''}`+(n%2?': van linksonder naar rechtsboven':': U-vorm'); D='ℝ'; use='b (als exponent n)'; }
      else if(t==='exp'){ const g=Math.abs(a)<0.25?0.25:Math.abs(a); f=x=>c*Math.pow(g,x); form=`f(x) = ${nf(c)} · ${nf(g)}^x   (g = |a|)`; soort=g===1?'g = 1 → f(x) = c: constante functie!':`exponentiële functie, ${(g>1)===(c>0)?'stijgend':'dalend'}; horizontale asymptoot y = 0`; D='ℝ'; use='a (als groeifactor g) en c'; }
      else if(t==='wort'){ f=x=>{const u=a*x+b; return u<0?NaN:c+Math.sqrt(u);}; form=`f(x) = ${nf(c)} + √(${nf(a)}x${sgnTerm(b,'')})`;
        if(a===0){ soort=b<0?'onder de wortel staat een negatief getal: geen grafiek':'a = 0 → geen x onder de wortel: constante functie!'; D=b<0?'∅ (leeg)':'ℝ'; }
        else { const e=-b/a; soort=`wortelfunctie, beginpunt (${nf(e)}, ${nf(c)})`; D=a>0?`[${nf(e)}, →⟩`:`⟨←, ${nf(e)}]`;
          extra=(sx,sy)=>`<circle cx="${sx(e)}" cy="${sy(c)}" r="5" fill="#22c55e"/>`; }
        use='a, b en c'; }
      else { f=x=>Math.abs(x-b)<1e-9?NaN:a/(x-b)+c; form=`f(x) = ${nf(a)}/(x${sgnTerm(-b,'')})${sgnTerm(c,'')}`;
        soort=a===0?'a = 0 → f(x) = c: constante functie!':`gebroken functie (hyperbool); asymptoten x = ${nf(b)} en y = ${nf(c)}`; D=a===0?'ℝ':`ℝ zonder ${nf(b)}`;
        if(a!==0) extra=(sx,sy)=>`<line x1="${sx(b)}" y1="0" x2="${sx(b)}" y2="${H}" stroke="#f59e0b" stroke-dasharray="6 5" stroke-width="2"/><line x1="0" y1="${sy(c)}" x2="${W}" y2="${sy(c)}" stroke="#f59e0b" stroke-dasharray="6 5" stroke-width="2"/>`;
        use='a, b en c'; }
      $('p33zooSvg').innerHTML=plot(f,-6,6,extra,'p33clipZ');
      $('p33zooOut').textContent=`${form}\nSoort: ${soort}\nDomein: D_f = ${D}\n(Gebruikte schuifjes: ${use})`;
      used('p33-zoo');
    };
    ids.forEach(i=>$(i).addEventListener('input',fn)); fn();
  }

  // 2. Factoren-lab
  function facLab(){
    if(!$('p33facSvg')) return;
    const ids=['p33fn','p33fa','p33fp','p33fq','p33fr','p33fs'];
    const fn=()=>{
      const n=+$('p33fn').value, a=+$('p33fa').value, z=['p33fp','p33fq','p33fr','p33fs'].map(i=>+$(i).value).slice(0,n);
      $('p33fno').textContent=n; $('p33fao').textContent=nf(a);
      ['p','q','r','s'].forEach((k,i)=>{ $('p33f'+k+'o').textContent=i<n?nf(+$('p33f'+k).value):'(niet gebruikt)'; $('p33f'+k).disabled=i>=n; });
      const f=x=>z.reduce((p,v)=>p*(x-v),a);
      // uitwerken: coëfficiënten (laagste macht eerst)
      let co=[a]; z.forEach(v=>{ const nc=Array(co.length+1).fill(0); co.forEach((c,i)=>{ nc[i+1]+=c; nc[i]-=v*c; }); co=nc; });
      let s=''; for(let i=co.length-1;i>=0;i--){ const c=Math.round(co[i]*1000)/1000; if(c===0) continue;
        const pw=i===0?'':i===1?'x':'x^'+i, abs=Math.abs(c), num=(abs===1&&i>0)?'':nf(abs);
        s+=(s===''?(c<0?'−':''):(c<0?' − ':' + '))+num+pw; }
      const fac=z.map(v=>v===0?'x':`(x ${v<0?'+':'−'} ${nf(Math.abs(v))})`).join('');
      const uniq=[...new Set(z)].sort((u,v)=>u-v);
      $('p33facSvg').innerHTML=plot(f,-8,8,(sx,sy)=>uniq.map(v=>`<circle cx="${sx(v)}" cy="${sy(0)}" r="5" fill="#22c55e"/>`).join(''),'p33clipF');
      $('p33facOut').textContent=a===0?'a = 0 → f(x) = 0 voor elke x: geen echte veeltermfunctie van graad '+n+'. Kies a ≠ 0.':
        `f(x) = ${nf(a)}·${fac}\nZonder haakjes: f(x) = ${s}\nGraad: ${n} (${['eerste','tweede','derde','vierde'][n-1]}graadsfunctie)\n`+
        `Nulpunten (snijpunten met de x-as): ${uniq.map(v=>'('+nf(v)+', 0)').join(', ')}\nSnijpunt met de y-as: (0, ${nf(f(0))})`;
      used('p33-fac');
    };
    ids.forEach(i=>$(i).addEventListener('input',fn)); fn();
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',()=>{zooLab();facLab();}):(zooLab(),facLab());
})();
