// Tienda doble: iconos, cabecera, pie, formulario de habilitación y tarjetas. Todo simulado.
const SH=(()=>{
 const mem={};const L=k=>{try{return localStorage.getItem(k)}catch(e){return mem[k]}};const S=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){mem[k]=v}};
 const I={plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',cart:'<path d="M3 4h2.2l2 11h10.4l2-8H6.4"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',down:'<path d="M6 9l6 6 6-6"/>',left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
  store:'<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>'};
 const ic=(n,s=20)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
 const $=s=>document.querySelector(s);
 const hab=()=>L('mp_hab')==='1',locked=()=>MP.mode==='comercio'&&!hab();
 const DEP=['Artigas','Canelones','Cerro Largo','Colonia','Durazno','Flores','Florida','Lavalleja','Maldonado','Montevideo','Paysandú','Río Negro','Rivera','Rocha','Salto','San José','Soriano','Tacuarembó','Treinta y Tres'];
 const prodUrl=p=>'v2-producto.html?id='+p.id;
 const DM=DIVS.reduce((a,d)=>(a[d.id]=d,a),{});
 // ---- cabecera y pie
 function chrome(cur){
  const com=MP.mode==='comercio';
  $('#hdr').innerHTML=`<div class="ann">${com?(hab()?'Comercio habilitado (demo). Precios de lista, IVA incluido.':'Precios solo para comercios habilitados. Registrate y un asesor te habilita.'):'Precios de venta al público (ejemplo), en pesos. Envíos a todo el país.'}</div>
  <header class="hd"><div class="w"><a class="lg" href="v2.html"><img src="img/logo.svg" alt="Melyplan, inicio"></a><nav aria-label="Principal"><a href="v2.html#tienda"${cur==='tienda'?' aria-current="page"':''}>Productos</a><a href="v2.html#marcas">Marcas</a><a href="v2.html#como">Cómo comprar</a><a href="v2.html#contacto">Contacto</a></nav>
  <div class="rt"><div class="sw" role="group" aria-label="Tipo de cliente"><button data-mode="comercio">${ic('store',17)}Soy comercio</button><button data-mode="consumidor">${ic('user',17)}Compro para mí</button></div><button class="cb" data-open-pedido aria-label="Abrir ${com?'pedido':'carrito'}">${ic('cart',22)}<span class="cnt" data-count>0</span></button></div></div></header>`;
  $('#ftr').innerHTML=`<footer class="ft" id="contacto"><div class="w"><div><img src="img/logo-blanco.svg" alt="Melyplan"><p>Importación, representación y distribución.<br>Melyplan S.A.</p></div><div><b>Dirección</b>Gobernador del Pino 4411, Montevideo</div><div><b>Teléfonos</b>2306 3024 · 2307 3644 · 097 300 016</div><div><b>Mail</b>airelibre@melyplan.com.uy<p>Boceto de propuesta, no es el sitio oficial.</p></div></div></footer>`;
  MP.cfg={cart:'v2-carrito.html',checkout:'v2-checkout.html'};
  const m=MP.mode;document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));document.querySelectorAll('[data-count]').forEach(n=>n.textContent=MP.count());
 }
 // ---- popup de habilitación
 let mdl;
 function registro(motivo){
  if(!mdl){mdl=document.createElement('div');mdl.className='mdl';mdl.setAttribute('role','dialog');mdl.setAttribute('aria-modal','true');mdl.setAttribute('aria-label','Solicitud de habilitación');document.body.appendChild(mdl);
   mdl.addEventListener('click',e=>{if(e.target===mdl||e.target.closest('[data-x]'))close();if(e.target.closest('[data-demo]')){L('mp_hab')!=='1'&&S('mp_hab','1');MP.setMode('comercio');close();location.reload()}});
   addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
  mdl.innerHTML=`<div class="bx"><div class="hh"><div class="lkc">${ic('lock',24)}</div><h2>Registrate para recibir tu habilitación</h2><p>${motivo||'Los precios y el pedido online son para comercios. Completá los datos y un asesor de Melyplan te habilita.'}</p></div><button class="x" data-x aria-label="Cerrar">${ic('x',20)}</button>
  <form id="regf"><label class="fld">Nombre y apellido<input required autocomplete="name"></label><label class="fld">Comercio o razón social<input required></label><label class="fld">RUT<input required inputmode="numeric" placeholder="12 dígitos"></label><label class="fld">Rubro<select><option>Ferretería</option><option>Almacén o supermercado</option><option>Pesca y camping</option><option>Bazar y regalería</option><option>Agropecuaria</option><option>Otro</option></select></label>
  <label class="fld">Departamento<select>${DEP.map(d=>`<option${d==='Montevideo'?' selected':''}>${d}</option>`).join('')}</select></label><label class="fld">WhatsApp o teléfono<input required type="tel" autocomplete="tel"></label><label class="fld f">Mail<input required type="email" autocomplete="email"></label>
  <div class="f"><div class="fld" style="margin-bottom:6px">Líneas que te interesan</div><div class="lns">${DIVS.map(d=>`<label><input type="checkbox" ${d.id==='biosoyl'?'checked':''}><span>${d.n}</span></label>`).join('')}</div></div>
  <button class="btn f" type="submit" style="min-height:52px">Solicitar habilitación</button><p class="mk f">Boceto: los datos no se envían a ningún lado.</p></form></div>`;
  mdl.querySelector('#regf').onsubmit=e=>{e.preventDefault();mdl.querySelector('.bx').innerHTML=`<button class="x" data-x style="background:var(--tinte);color:var(--navy)" aria-label="Cerrar">${ic('x',20)}</button><div class="okb"><div class="ck">${ic('check',30)}</div><h3>Solicitud enviada</h3><p>Un asesor te contacta para habilitar tu cuenta y activar tu lista de precios.</p><button class="btn" data-demo>Ver la tienda como comercio habilitado (demo)</button><p class="mk" style="margin-top:12px">Simulado: acá no se envió nada.</p></div>`};
  mdl.classList.add('on');setTimeout(()=>{const f=mdl.querySelector('input');f&&f.focus()},50)}
 const close=()=>mdl&&mdl.classList.remove('on');
 // ---- precios y tarjetas
 const priceHTML=(p,big)=>locked()?`<button class="lkp" data-lock>${ic('lock',16)}Precio para comercios</button>`:`<span class="num"${big?' style="font-size:52px"':''}>${p.desde?'<small style="font:600 13px var(--fx)">desde </small>':''}${MP.money(p)}</span>`;
 const pvpHTML=p=>MP.mode==='comercio'&&hab()?`<span class="sub">PVP sugerido $ ${p.pvp.toLocaleString('es-UY')}</span>`:'';
 const addBtn=p=>locked()?`<button class="add lk" data-lock aria-label="Registrate para pedir ${p.n}">${ic('lock',20)}</button>`:`<button class="add" data-a="${p.id}" aria-label="Agregar ${p.n}">${ic('plus',22)}</button>`;
 const card=p=>`<article class="cd"><a class="im" href="${prodUrl(p)}" aria-label="Ver ${p.n}"><img class="${p.img?'':'sf'}" src="img/${p.img||'sin-foto.svg'}" alt="" loading="lazy"></a>${p.nvar>1?`<span class="tg">${p.nvar} variantes</span>`:''}<div class="b"><span class="mk2">${p.marca||DM[p.div].n}</span><h3><a href="${prodUrl(p)}">${p.n}</a></h3><small>${p.u||'&nbsp;'}</small><div class="pr"><div>${priceHTML(p)}${pvpHTML(p)}</div>${addBtn(p)}</div></div></article>`;
 function add(id,btn){if(locked()){registro();return}MP.add(id);if(btn){btn.classList.add('ok');btn.innerHTML=ic('check',20);setTimeout(()=>{btn.classList.remove('ok');btn.innerHTML=ic('plus',22)},800)}MP.open()}

 function bienvenida(){try{if(sessionStorage.getItem('mp_welcome'))return;sessionStorage.setItem('mp_welcome','1')}catch(x){}
  setTimeout(()=>{if(document.querySelector('.mdl.on'))return;const w=document.createElement('div');w.className='mdl on wl';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label','Elegí cómo comprar');
   w.innerHTML=`<div class="bx"><div class="hh"><h2>Bienvenido a Melyplan</h2><p>¿Cómo querés comprar? Podés cambiarlo cuando quieras desde el menú de arriba.</p></div><button class="x" data-x aria-label="Cerrar">${ic('x',20)}</button><div class="opc"><button data-w="comercio"><span class="ico">${ic('store',30)}</span><b>Soy comercio</b><small>Lista de precios para revender. Se habilita con un registro.</small></button><button data-w="consumidor"><span class="ico">${ic('user',30)}</span><b>Compro para mí</b><small>Precios al público, carrito y envío.</small></button></div></div>`;
   document.body.appendChild(w);const cl=()=>{w.remove()};
   w.addEventListener('click',e=>{if(e.target===w||e.target.closest('[data-x]'))return cl();const b=e.target.closest('[data-w]');if(!b)return;const m=b.dataset.w;cl();
    if(m==='comercio'&&!hab()){try{sessionStorage.setItem('mp_ask','1')}catch(x){}MP.setMode('comercio');registro()}else MP.setMode(m)});
   const bt=w.querySelector('[data-w]');bt&&bt.focus()},2000)}
 function wire(){document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a){e.preventDefault();add(a.dataset.a,a)}if(e.target.closest('[data-lock]')){e.preventDefault();registro()}
  const m=e.target.closest('[data-mode]');if(m&&m.dataset.mode==='comercio'&&!hab()&&!sessionStorage.getItem('mp_ask')){try{sessionStorage.setItem('mp_ask','1')}catch(x){}setTimeout(()=>registro(),250)}})}
 const money2=(v)=>MP.money({mon:'UYU'},v);
 return{ic,chrome,registro,card,priceHTML,pvpHTML,addBtn,add,wire,bienvenida,hab,locked,DM,prodUrl,L,S,DEP,close}
})();
