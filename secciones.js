/* Secciones Reforzamiento (quizzes) y Buscador */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const baraja=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/\p{M}/gu,"");
const sinT=h=>{const d=new DOMParser().parseFromString(h,"text/html");d.querySelectorAll("p,li,h2,h3,td").forEach(x=>x.append(" "));return d.body.textContent.replace(/\s+/g," ").trim()};
// Escala chilena con 60 % de exigencia.
export const nota=p=>Math.round((p<.6?1+3*p/.6:4+3*(p-.6)/.4)*10+1e-6)/10;
const coma=n=>n.toFixed(1).replace(".",",");

export function crear(A){
  const {D,E,P,S,SP,esc,ic,href}=A;let banco=null;
  const V=()=>$("#vista"),datos=()=>A.mio().ref??={mejor:{},err:[]};
  const carga=async()=>banco||=await A.json("reforzamiento.json");

  /* ───────── Reforzamiento ───────── */
  async function reforzar(tema){
    V().innerHTML=`<main class="wrap"><p class="nota-inf">Cargando preguntas…</p></main>`;const hash=location.hash;
    try{await carga()}catch{V().innerHTML=`<main class="wrap"><h1>No se pudieron cargar las preguntas</h1><p>Revisa tu conexión y vuelve a entrar.</p></main>`;return}
    if(location.hash!==hash)return;
    if(tema){const t=banco.find(x=>x.id===tema);if(t)return elegir(t)}
    menu()}
  const todas=()=>banco.flatMap(t=>t.q);
  function menu(){
    const r=datos(),err=todas().filter(q=>r.err.includes(q.id));
    V().innerHTML=`<main class="wrap"><h1 class="tp">Reforzamiento</h1><p class="nota-inf">Quizzes con trampas y corrección al tiro. Te explica por qué cada alternativa está mala.</p>
     ${err.length?`<div class="card repaso"><div><h3>Repasar mis errores</h3><p>${err.length} ${err.length===1?"pregunta fallada":"preguntas falladas"}. Salen de la lista cuando las aciertas.</p></div><button class="btn pri" data-err>Repasar</button></div>`:""}
     <h2 class="sec">Por materia</h2><div class="grid">${banco.map(t=>{const m=r.mejor[t.id];return `<button class="card tema" data-t="${t.id}"><h3>${esc(t.t)}</h3><p>${esc(t.d)}</p><p><span class="chip">${t.q.length} preguntas</span> ${m?`<span class="chip ${m>=5?"g":"o"}">Mejor nota ${coma(m)}</span>`:""}</p></button>`}).join("")}</div>
     <h2 class="sec">Con las piezas del mapa</h2><p class="nota-inf">Preguntas nuevas cada vez, sobre nombres en latín, definiciones y patologías.</p><div class="fila" style="margin-top:10px"><select class="btn" data-e aria-label="Especie">${D.especies.map(e=>`<option value="${e.id}">${esc(e.nombre)}</option>`).join("")}</select><select class="btn" data-m aria-label="Sistema"><option value="huesos">Huesos</option><option value="músculos">Músculos</option><option value="órganos">Órganos</option><option value="piel">Piel</option></select><button class="btn pri" data-mapa>Empezar</button></div>
     <footer>Material de estudio. Confirma con tus apuntes y tu profesor si algo no coincide con la clase.</footer></main>`;
    $("[data-e]").value=A.mio().esp||"dog";
    $$("[data-t]",V()).forEach(b=>b.onclick=()=>{location.hash="#/reforzar/"+b.dataset.t});
    const e=$("[data-err]");if(e)e.onclick=()=>quiz("Mis errores",err,null);
    $("[data-mapa]").onclick=()=>{const es=$("[data-e]"),m=$("[data-m]").value,n=SP[es.value].nombre;const l=A.quizMapa(`${m} ${n}`,10).map(q=>({p:q.pregunta,ok:q.ok,m:q.alternativas.filter(x=>x!==q.ok).map(x=>[x,""]),ex:q.explicacion,ver:q.id}));quiz(`${m[0].toUpperCase()+m.slice(1)}, ${n.toLowerCase()}`,l,null)}}
  function elegir(t){
    V().innerHTML=`<main class="wrap"><div class="migas"><a href="#/reforzar">Reforzamiento</a></div><h1 class="tp">${esc(t.t)}</h1><p class="nota-inf">${esc(t.d)}</p><p>¿Cuántas preguntas quieres?</p><div class="fila"><button class="btn" data-n="5">5</button><button class="btn pri" data-n="${t.q.length}">Todas (${t.q.length})</button></div></main>`;
    $$("[data-n]",V()).forEach(b=>b.onclick=()=>quiz(t.t,baraja(t.q).slice(0,+b.dataset.n),+b.dataset.n===t.q.length?t.id:null))}
  function quiz(tit,qs,tema){
    qs=baraja(qs);let i=0;const mal=[];scrollTo(0,0);A.callar();
    const ver=()=>{const q=qs[i],alt=baraja([[q.ok,null],...q.m]);let resp=false;
      V().innerHTML=`<main class="wrap qz"><div class="qtop"><div><b>${esc(tit)}</b><span>Pregunta ${i+1} de ${qs.length} · ${i-mal.length} correctas</span></div><button class="btn pri" data-sig disabled>${i+1<qs.length?"Siguiente":"Ver nota"}</button></div><div class="barra"><span style="width:${i/qs.length*100}%"></span></div>
       <h1>${esc(q.p)}</h1><div class="alts">${alt.map(([a],k)=>`<button class="btn" data-a="${k}">${esc(a)}</button>`).join("")}</div><div data-ex role="status"></div><div class="fila"><button class="btn mini" data-oir>${ic("voz")}Escuchar</button><a class="btn mini" href="#/reforzar" data-salirq>Salir del quiz</a></div></main>`;
      $("[data-salirq]").onclick=e=>{if(location.hash==="#/reforzar"){e.preventDefault();menu()}};
      $("[data-oir]").onclick=()=>A.decir(q.p+" "+alt.map(([a],k)=>`Alternativa ${k+1}: ${a}.`).join(" "));
      $$("[data-a]").forEach(b=>b.onclick=()=>{if(resp)return;resp=true;A.callar();const [a]=alt[b.dataset.a],bien=a===q.ok,r=datos();
        if(!bien)mal.push(q);if(q.id){r.err=r.err.filter(x=>x!==q.id);if(!bien)r.err.push(q.id);A.guardar()}
        $$("[data-a]").forEach((x,k)=>{x.disabled=true;x.classList.add(alt[k][0]===q.ok?"bien":x===b?"mal":"nada")});
        const pq=q.m.filter(x=>x[1]);
        $("[data-ex]").innerHTML=`<div class="esen"><p><b>${bien?"Correcto.":"No era esa."}</b> ${bien?"":`La correcta es <b>${esc(q.ok)}</b>. `}${esc(q.ex)}</p>${pq.length?`<h2 class="tit">Por qué no las otras</h2><ul>${pq.map(([x,w])=>`<li><b>${esc(x)}:</b> ${esc(w)}.</li>`).join("")}</ul>`:""}${q.ver&&E[q.ver]?`<a class="btn" href="${href(q.ver)}" target="_blank">${ic("cubo")}Ver ${esc(E[q.ver].t)} en 3D</a>`:""}</div>`;
        $(".qtop span").textContent=`Pregunta ${i+1} de ${qs.length} · ${i+1-mal.length} correctas`;const s=$("[data-sig]");s.disabled=false;s.focus({preventScroll:true})});
      $("[data-sig]").onclick=()=>{scrollTo(0,0);++i<qs.length?ver():fin()}};
    const fin=()=>{const ok=qs.length-mal.length,n=nota(ok/qs.length),r=datos();if(tema&&n>(r.mejor[tema]||0)){r.mejor[tema]=n;A.guardar()}
      V().innerHTML=`<main class="wrap qz"><h1>${esc(tit)}</h1><p class="notota ${n>=4?"g":"r"}">${coma(n)}</p><p>${ok} de ${qs.length} correctas. ${n>=5?"Muy bien, sobre el 5,0.":n>=4?"Aprobado, pero bajo el 5,0 que piden varios ramos.":"Todavía falta. Repasa las falladas y vuelve a intentarlo."}</p><p class="nota-inf">Nota con escala de 1 a 7 y 60 % de exigencia.</p><div class="fila">${mal.length?`<button class="btn pri" data-r>Repetir las ${mal.length===1?"falladas (1)":`falladas (${mal.length})`}</button>`:""}<button class="btn" data-o>Hacer de nuevo</button><button class="btn" data-v>Volver a Reforzamiento</button></div>
       ${mal.length?`<h2 class="sec">Para repasar</h2><div class="items">${mal.map(q=>`<div class="card"><b>${esc(q.p)}</b><p>${esc(q.ok)}. ${esc(q.ex)}</p></div>`).join("")}</div>`:""}</main>`;
      const b=$("[data-r]");if(b)b.onclick=()=>quiz(tit,mal,null);$("[data-o]").onclick=()=>quiz(tit,qs,tema);$("[data-v]").onclick=()=>{if(location.hash==="#/reforzar")menu();else location.hash="#/reforzar"}};
    qs.length?ver():menu()}

  /* ───────── Buscador ───────── */
  let f={q:"",tipo:"",esp:"",mat:""},turno=0;
  const marca=(t,ps)=>{let h=esc(t);for(const w of ps){const re=new RegExp("("+[...w].map(c=>({a:"[aá]",e:"[eé]",i:"[ií]",o:"[oó]",u:"[uúü]",n:"[nñ]"}[c]||c)).join("")+")(?![^<]*>)(?![a-z#0-9]*;)","giu");h=h.replace(re,"<mark>$1</mark>")}return h};
  function buscador(q){
    if(q!==null)f.q=q;
    V().innerHTML=`<main class="wrap"><h1 class="tp">Buscador</h1>${A.leyenda()}<form class="bq" role="search"><input class="campo" type="search" placeholder="Hueso, músculo, enfermedad, síntoma o nombre en latín" aria-label="Buscar" enterkeyhint="search" autocomplete="off"><button class="btn pri">${ic("buscar")}Buscar</button></form>
     <div class="fila"><select class="btn" data-f="tipo" aria-label="Dónde buscar"><option value="">Todo</option><option value="est">Estructuras</option><option value="pat">Patologías</option><option value="con">Conceptos</option><option value="txt">Dentro de los textos</option><option value="img">Imágenes</option></select><select class="btn" data-f="esp" aria-label="Especie"><option value="">Especie</option>${D.especies.map(e=>`<option value="${e.id}">${esc(e.nombre)}</option>`).join("")}</select><select class="btn" data-f="mat" aria-label="Sistema"><option value="">Sistema</option>${Object.entries(A.NC).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></div><div data-rec></div><div data-res role="region" aria-live="polite" aria-label="Resultados"></div></main>`;
    const i=$(".bq input");i.value=f.q;$$("[data-f]").forEach(s=>{s.value=f[s.dataset.f];s.onchange=()=>{f[s.dataset.f]=s.value;busca()}});
    let t;i.oninput=()=>{f.q=i.value;clearTimeout(t);t=setTimeout(()=>busca(),180)};$(".bq").onsubmit=e=>{e.preventDefault();clearTimeout(t);f.q=i.value;recuerda();busca();i.blur()};
    V().onclick=e=>{if(e.target.closest("[data-res] a"))recuerda();const b=e.target.closest("[data-rq]");if(b){f.q=i.value=b.dataset.rq;busca()}};
    if(matchMedia("(pointer:fine)").matches)i.focus();busca()}
  const recuerda=()=>{const q=f.q.trim(),m=A.mio();if(q.length<2)return;m.busq=[q,...(m.busq||[]).filter(x=>norm(x)!==norm(q))].slice(0,8);A.guardar()};
  async function busca(){
    const n=++turno,q=f.q.trim(),R=$("[data-res]"),C=$("[data-rec]");if(!R)return;
    history.replaceState(null,"","#/buscador"+(q?"?q="+encodeURIComponent(q):""));
    if(q.length<2){R.innerHTML="";const b=A.mio().busq||[];C.innerHTML=(b.length?`<h2 class="sec">Búsquedas recientes</h2><div class="fila">${b.map(x=>`<button class="btn" data-rq="${esc(x)}">${esc(x)}</button>`).join("")}</div>`:"")+`<h2 class="sec">Prueba con</h2><div class="fila">${["fractura","nervio radial","cólico","displasia","Os femoris","vómito"].map(x=>`<button class="btn" data-rq="${x}">${x}</button>`).join("")}</div>`;return}
    C.innerHTML="";const ps=norm(q).split(/[^a-z0-9]+/).filter(w=>w.length>2),okE=e=>(!f.esp||S[e.sis].esp===f.esp)&&(!f.mat||S[e.sis].mat===f.mat),okP=p=>(!f.esp||p.esp.includes(f.esp))&&(!f.mat||p.est.some(i=>E[i]&&S[E[i].sis].mat===f.mat)),va=t=>!f.tipo||f.tipo===t;
    const h=A.fichas(q),es=va("est")?h.filter(x=>x.e&&okE(E[x.id])):[],pa=va("pat")?h.filter(x=>!x.e&&okP(P[x.id])):[];
    const im=va("img")&&ps.length?Object.entries(D.media).filter(([,m])=>ps.every(w=>norm(m.cap).includes(w))).map(([id,m])=>({m,de:[...D.estructuras,...D.patologias].find(x=>x.med.includes(id))})).filter(({de})=>de&&(de.sis?okE(de):okP(de))):[];
    let tx=[];if(va("txt")){try{tx=(await A.secciones(q,{esp:f.esp||undefined,n:60})).filter(x=>x.c>=.6&&!x.d.est&&(E[x.d.id]?okE(E[x.d.id]):okP(P[x.d.id]))).slice(0,f.tipo?30:8)}catch(e){console.error(e)}}
    let co=[];if(va("con")&&!f.esp&&!f.mat&&ps.length){try{const N=c=>norm(c.n+" "+c.al.join(" "));co=(await A.conceptos()).filter(c=>ps.every(w=>(N(c)+" "+norm(c.d)).includes(w))).sort((a,b)=>ps.every(w=>N(b).includes(w))-ps.every(w=>N(a).includes(w))||a.n.length-b.n.length)}catch(e){console.error(e)}}
    if(n!==turno||!R.isConnected)return;
    const lim=f.tipo?200:9,gr=(t,l,tipo,g)=>l.length?`<h2 class="sec">${t} <small>${l.length}</small></h2>${g(l.slice(0,lim))}${l.length>lim?`<button class="btn" style="margin-top:12px" data-mas="${tipo}">Ver los ${l.length}</button>`:""}`:"";
    const frag=d=>{const t=sinT(d.h),u=norm(t);let i=Math.min(...ps.map(w=>u.indexOf(w)).filter(x=>x>=0));if(!isFinite(i))i=0;let a=Math.max(0,i-70);if(a)a=t.indexOf(" ",a)+1;return (a?"… ":"")+t.slice(a,a+230)+(t.length>a+230?"…":"")};
    R.innerHTML=(gr("Estructuras",es,"est",l=>`<div class="grid">${l.map(x=>A.tarjE(E[x.id])).join("")}</div>`)+gr("Patologías",pa,"pat",l=>`<div class="grid">${l.map(x=>A.tarjP(P[x.id])).join("")}</div>`)
      +gr("Conceptos",co,"con",l=>`<div class="grid">${l.map(c=>`<a class="card" href="${c.h}"><b>${esc(c.n)}</b> <span class="chip">${c.m==="canino"?"Anatomía canina 3D":"Bioquímica 3D"}</span><p>${marca(c.d.length>170?c.d.slice(0,170)+"…":c.d,ps)}</p></a>`).join("")}</div>`)
      +gr("Dentro de los textos",tx,"txt",l=>`<div class="items">${l.map(({d})=>{const o=E[d.id]||P[d.id];const es=E[d.id]?[S[o.sis].esp]:o.esp;return `<a class="card esp" ${A.colorEsp(es)} href="${E[d.id]?href(d.id):"#/patologia/"+d.id}"><b>${esc(o.t)}${d.tit||d.h2?": "+esc((d.tit||d.h2).toLowerCase()):""}</b> ${A.chipEsp(es)}<p>${marca(frag(d),ps)}</p></a>`}).join("")}</div>`)
      +gr("Imágenes",im,"img",l=>`<div class="fotos">${l.map(({m,de})=>`<figure><a href="${esc(m.url)}" target="_blank" rel="noreferrer"><img src="${esc(m.url)}" alt="${esc(m.cap)}" loading="lazy"></a><figcaption>${esc(m.cap)}<br><a href="${de.sis?href(de.id):"#/patologia/"+de.id}">${esc(de.t)}</a></figcaption></figure>`).join("")}</div>`))
      ||`<p class="nota-inf" style="margin-top:24px">Sin resultados para «${esc(q)}»${f.tipo||f.esp||f.mat?" con esos filtros":""}. Prueba con otra palabra.</p>`;
    $$("[data-mas]",R).forEach(b=>b.onclick=()=>{f.tipo=b.dataset.mas;$('[data-f="tipo"]').value=f.tipo;scrollTo(0,0);busca()})}
  return {reforzar,buscador,carga,temas:()=>banco};
}
