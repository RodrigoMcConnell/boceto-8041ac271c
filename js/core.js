// Núcleo común: pedido (localStorage), modo comercio/consumidor y panel lateral. Todo simulado.
const MP=(()=>{
 const mem={};const L=k=>{try{return localStorage.getItem(k)}catch(e){return mem[k]}};const S=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){mem[k]=v}};
 const fmt=n=>'$\u00a0'+n.toLocaleString('es-UY',{minimumFractionDigits:(n%1?2:0),maximumFractionDigits:2});
 const by=id=>P.find(p=>p.id===id);
 let q=JSON.parse(L('mp_q')||'{}'),mode=L('mp_mode')||'comercio',sent=false;const subs=[];
 const price=p=>mode==='comercio'?p.precio:p.pvp,mon=p=>mode==='comercio'?p.mon:'UYU',money=(p,n=price(p))=>(mon(p)==='USD'?'US$\u00a0'+n.toLocaleString('es-UY',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2}):fmt(n));
 const api={cfg:null,fmt,by,price,mon,money,
  get mode(){return mode},setMode(m){if(m===mode)return;mode=m;S('mp_mode',m);emit()},
  qty:id=>q[id]||0,
  set(id,n){n=Math.max(0,Math.min(9999,Math.floor(+n)||0));if(n)q[id]=n;else delete q[id];S('mp_q',JSON.stringify(q));sent=false;emit()},
  add(id,n=1){api.set(id,api.qty(id)+n)},
  count:()=>Object.values(q).reduce((a,b)=>a+b,0),
  totals:()=>{const t={UYU:0,USD:0};Object.entries(q).forEach(([id,n])=>{const p=by(id);t[mon(p)]+=price(p)*n});return t},
  totalStr(){const t=api.totals(),a=[];if(t.USD)a.push(money({mon:'USD'},t.USD));if(t.UYU||!a.length)a.push(fmt(t.UYU));return a.join(' + ')},
  on:f=>subs.push(f),open(){render();el.classList.add('on');el.querySelector('.x').focus()},close(){el.classList.remove('on')}};
 const emit=()=>{subs.forEach(f=>f());if(el.classList.contains('on'))render()};
 const el=document.createElement('div');el.id='mpd';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Tu pedido');document.body.appendChild(el);
 function render(){
  const ids=Object.keys(q),com=mode==='comercio';
  if(sent){el.innerHTML=`<div class="v"></div><aside><header><h2>Pedido enviado</h2><button class="x" aria-label="Cerrar">×</button></header><div class="ok"><span class="chip">Simulado</span><h3>${com?'Recibimos tu pedido':'Gracias por tu compra'}</h3><p>${com?'Un asesor de Melyplan te confirma stock, fecha de entrega y condiciones de pago.':'Te escribimos para coordinar el pago y la entrega.'}</p><p class="mk" style="margin-top:14px">Esto es un boceto: no se envió nada.</p></div></aside>`;wire();return}
  el.innerHTML=`<div class="v"></div><aside><header><h2>${com?'Tu pedido':'Tu compra'}</h2><button class="x" aria-label="Cerrar">×</button></header>
  ${ids.length?`<ul>${ids.map(id=>{const p=by(id);return `<li><img src="img/${p.img||'sin-foto.svg'}" alt=""><div><b>${p.n} ${p.u.split(',')[0].length<9?p.u:''}</b><small>${money(p)} c/u</small></div><div class="stp" data-id="${id}"><button data-d="-1" aria-label="Menos">−</button><input value="${q[id]}" inputmode="numeric" aria-label="Cantidad"><button data-d="1" aria-label="Más">+</button></div></li>`}).join('')}</ul>`:`<div class="vac">Todavía no agregaste productos.</div>`}
  <footer><div class="tot"><span>${com?'Total, IVA incluido':'Total'}</span><span class="num" style="font-size:26px;text-align:right">${api.totalStr()}</span></div>
  ${MP.cfg&&MP.cfg.cart?'':`<input class="f" placeholder="${com?'Nombre del comercio o RUT':'Nombre y apellido'}" aria-label="${com?'Comercio':'Nombre'}"><input class="f" placeholder="${com?'Teléfono o mail de contacto':'Dirección de entrega'}" aria-label="Contacto">
  `}${MP.cfg&&MP.cfg.cart?(ids.length?`<a class="btn" href="${MP.cfg.checkout}">${com?'Enviar pedido':'Finalizar compra'}</a>`:'')+`<a class="btn o" style="color:var(--navy)" href="${MP.cfg.cart}">Ver ${com?'pedido':'carrito'}</a>`:`<button class="btn" id="env" ${ids.length?'':'disabled'}>${com?'Enviar pedido':'Comprar'}</button>`}<span class="mk">${com?'Precios de lista para comerciantes (pesos o dólares según la línea), IVA incluido.':'Precios de ejemplo para consumidor final.'} Boceto: el envío es simulado.</span></footer></aside>`;wire()}
 function wire(){el.querySelector('.v').onclick=el.querySelector('.x').onclick=api.close;
  el.querySelectorAll('.stp').forEach(s=>{const id=s.dataset.id;s.onclick=e=>{const b=e.target.closest('[data-d]');if(b)api.set(id,api.qty(id)+ +b.dataset.d)};s.querySelector('input').onchange=e=>api.set(id,e.target.value)});
  const b=el.querySelector('#env');if(b)b.onclick=()=>{sent=true;q={};S('mp_q','{}');emit();render()}}
 addEventListener('keydown',e=>{if(e.key==='Escape')api.close()});
 // botones declarativos: [data-open-pedido], [data-count], [data-total], [data-mode=…]
 document.addEventListener('click',e=>{const o=e.target.closest('[data-open-pedido]');if(o)api.open();const m=e.target.closest('[data-mode]');if(m)api.setMode(m.dataset.mode)});
 const paint=()=>{document.querySelectorAll('[data-count]').forEach(n=>n.textContent=api.count());document.querySelectorAll('[data-total]').forEach(n=>n.textContent=api.totalStr());document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode))};
 api.on(paint);addEventListener('DOMContentLoaded',paint);paint();
 return api})();
