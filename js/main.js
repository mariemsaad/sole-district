/* SOLE DISTRICT — main UI logic: layout, animations, shop, product, cart, checkout pages */
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const params=new URLSearchParams(location.search);
const PAGE=document.body.dataset.page;
const ICON={
 search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z"/></svg>',
 bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>'};

/* ---------- Fallback image (inline SVG) if a remote image fails ---------- */
function imgFallback(img){
  img.onerror=null; const t=(img.alt||'SOLE DISTRICT').toUpperCase().slice(0,26);
  img.src='data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#0d0d0d"/></linearGradient></defs><rect width="900" height="900" fill="url(#g)"/><text x="450" y="450" fill="#e10600" font-family="Impact,sans-serif" font-size="54" text-anchor="middle">${t}</text><text x="450" y="500" fill="#888" font-family="sans-serif" font-size="22" text-anchor="middle" letter-spacing="8">SOLE DISTRICT</text></svg>`);
}
document.addEventListener('error',e=>{ if(e.target.tagName==='IMG'&&!e.target.src.startsWith('data:')) imgFallback(e.target) },true);

/* ---------- Layout injection ---------- */
const NAV=[['Shop','shop.html'],['Sneakers','shop.html?cat=sneakers'],['Streetwear','shop.html?cat=streetwear'],['New Drops','shop.html?cat=new'],['Best Sellers','shop.html?cat=best'],['About','about.html']];
function buildLayout(){
  $('#app-header').innerHTML=`
  <div id="loader"><div class="loader-logo"><span>SOLE</span><span>DISTRICT</span></div><div class="loader-bar"><i></i></div></div>
  <div class="cursor" id="cursor"></div><div class="cursor-dot" id="cursorDot"></div>
  <div class="announce"><div class="marquee"><span>FREE SHIPPING ON ORDERS OVER $150</span><span>•</span><span>LIMITED DROPS EVERY FRIDAY</span><span>•</span><span>FREE SHIPPING ON ORDERS OVER $150</span><span>•</span><span>LIMITED DROPS EVERY FRIDAY</span><span>•</span></div></div>
  <header class="header" id="header"><div class="header-in">
   <button class="burger" id="burger" aria-label="Menu"><i></i><i></i></button>
   <a href="index.html" class="logo">SOLE<b>DISTRICT</b></a>
   <nav class="nav">${NAV.map(n=>`<a href="${n[1]}" data-nav="${n[1]}">${n[0]}</a>`).join('')}</nav>
   <div class="icons">
    <button class="ic" id="searchBtn" aria-label="Search">${ICON.search}</button>
    <a class="ic hide-m" href="contact.html" aria-label="Account">${ICON.user}</a>
    <a class="ic" href="wishlist.html" aria-label="Wishlist">${ICON.heart}<em data-wish-count>0</em></a>
    <a class="ic cart-btn" href="cart.html" aria-label="Cart">${ICON.bag}<em data-cart-count>0</em></a>
   </div></div></header>
  <div class="search-overlay" id="searchOv"><button class="close" id="searchClose">✕</button>
   <form id="searchForm"><input id="searchInput" placeholder="SEARCH SNEAKERS, HOODIES, CAPS…" autocomplete="off"></form><div id="searchRes" class="search-res"></div></div>
  <div class="mmenu" id="mmenu"><nav>${[['Home','index.html'],...NAV,['Wishlist','wishlist.html'],['Contact','contact.html'],['FAQ','faq.html']].map((n,i)=>`<a href="${n[1]}" style="--i:${i}">${n[0]}</a>`).join('')}</nav><p>STEP INTO YOUR OWN CULTURE.</p></div>
  <div class="toast" id="toast"></div>
  <div class="modal" id="modal"><div class="modal-box" id="modalBox"></div></div>`;
  $('#app-footer').innerHTML=`<footer class="footer"><div class="foot-big">SOLE DISTRICT</div><div class="foot-grid">
   <div><h4>Shop</h4><a href="shop.html">All</a><a href="shop.html?cat=sneakers">Sneakers</a><a href="shop.html?cat=streetwear">Streetwear</a><a href="shop.html?cat=new">New Drops</a><a href="shop.html?cat=best">Best Sellers</a></div>
   <div><h4>Help</h4><a href="faq.html">FAQ</a><a href="contact.html">Contact</a><a href="faq.html#shipping">Shipping</a><a href="faq.html#returns">Returns</a></div>
   <div><h4>Company</h4><a href="about.html">About</a><a href="wishlist.html">Wishlist</a><a href="cart.html">Cart</a></div>
   <div><h4>Follow</h4><a href="#" onclick="return false">Instagram</a><a href="#" onclick="return false">TikTok</a><a href="#" onclick="return false">YouTube</a><a href="#" onclick="return false">X / Twitter</a></div></div>
   <div class="foot-bot"><span>© 2026 SOLE DISTRICT. All rights reserved. Fictional brand — demo store.</span><span>STEP INTO YOUR OWN CULTURE.</span></div></footer>`;
  const cur=location.pathname.split('/').pop()+location.search;
  $$('[data-nav]').forEach(a=>{ if(a.dataset.nav===cur||(!location.search&&a.dataset.nav===location.pathname.split('/').pop()&&a.dataset.nav!=='shop.html'))a.classList.add('active') });
}

/* ---------- Toast / modal ---------- */
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2400)}
function openModal(html){ $('#modalBox').innerHTML='<button class="close" id="mclose">✕</button>'+html; $('#modal').classList.add('open'); document.body.classList.add('lock'); $('#mclose').onclick=closeModal; }
function closeModal(){ $('#modal').classList.remove('open'); document.body.classList.remove('lock'); }

/* ---------- Global interactions ---------- */
function initGlobal(){
  // Loader (once per session)
  const L=$('#loader'); const seen=sessionStorage.getItem('sd_seen');
  if(seen){L.remove();document.body.classList.add('ready')} else {
    sessionStorage.setItem('sd_seen',1); setTimeout(()=>{L.classList.add('done');document.body.classList.add('ready');setTimeout(()=>L.remove(),800)},1600)}
  // Header scroll state
  const h=$('#header'); addEventListener('scroll',()=>h.classList.toggle('stuck',scrollY>40),{passive:true});
  // Mobile menu
  $('#burger').onclick=()=>{const o=$('#mmenu').classList.toggle('open');$('#burger').classList.toggle('x',o);document.body.classList.toggle('lock',o)};
  // Search overlay
  const so=$('#searchOv'), si=$('#searchInput');
  $('#searchBtn').onclick=()=>{so.classList.add('open');setTimeout(()=>si.focus(),200)};
  $('#searchClose').onclick=()=>so.classList.remove('open');
  addEventListener('keydown',e=>{if(e.key==='Escape'){so.classList.remove('open');closeModal()}});
  si.oninput=()=>{const q=si.value.trim().toLowerCase();
    $('#searchRes').innerHTML=q?PRODUCTS.filter(p=>(p.name+p.brand+p.sub+p.cat).toLowerCase().includes(q)).slice(0,6).map(p=>`<a href="product.html?id=${p.id}"><img src="${p.imgs[0].replace('w=900','w=200')}" alt="${p.name}"><span>${p.name}<small>${money(p.price)}</small></span></a>`).join('')||'<p>No results.</p>':''};
  $('#searchForm').onsubmit=e=>{e.preventDefault();location.href='shop.html?q='+encodeURIComponent(si.value)};
  // Modal backdrop
  $('#modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
  // Page transitions
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');
    if(!a||a.target||e.metaKey||e.ctrlKey||/^(#|mailto|http|javascript)/.test(a.getAttribute('href')))return;
    const href=a.getAttribute('href'); if(href.startsWith('#'))return;
    e.preventDefault(); document.body.classList.add('leaving'); setTimeout(()=>location.href=href,380)});
  addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leaving')});
  // Custom cursor (fine pointers only)
  if(matchMedia('(pointer:fine)').matches){
    document.body.classList.add('has-cursor'); const c=$('#cursor'),d=$('#cursorDot'); let x=0,y=0,cx=0,cy=0;
    addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;d.style.transform=`translate(${x}px,${y}px)`});
    (function loop(){cx+=(x-cx)*.15;cy+=(y-cy)*.15;c.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();
    document.addEventListener('mouseover',e=>c.classList.toggle('hover',!!e.target.closest('a,button,.card,input,select,.swatch,.size')));
  }
  Cart.badge(); Wish.badge();
}
/* Magnetic buttons + reveal on scroll + parallax (re-run after dynamic render) */
function initFX(){
  $$('.magnetic:not([data-fx])').forEach(b=>{b.dataset.fx=1;
    b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`;b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px')});
    b.addEventListener('mouseleave',()=>b.style.transform='')});
  const io=window._io||(window._io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12}));
  $$('.reveal:not(.in)').forEach((el,i)=>{el.style.transitionDelay=(el.dataset.d||0)+'s';io.observe(el)});
  $$('.card:not([data-tilt])').forEach(c=>{c.dataset.tilt=1;const im=$('.card-img',c);if(!im||!matchMedia('(pointer:fine)').matches)return;
    c.addEventListener('mousemove',e=>{const r=im.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.setProperty('--rx',(-y*6)+'deg');im.style.setProperty('--ry',(x*8)+'deg')});
    c.addEventListener('mouseleave',()=>{im.style.setProperty('--rx','0deg');im.style.setProperty('--ry','0deg')})});
}
let ticking=false;
addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{
  $$('[data-parallax]').forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;el.style.transform=`translate3d(0,${(r.top-innerHeight/2)*parseFloat(el.dataset.parallax)}px,0)`});ticking=false})},{passive:true});

/* ---------- Product card ---------- */
function cardHTML(p){
  const disc=p.old?Math.round((1-p.price/p.old)*100):0;
  const b=[]; if(p.stock===0)b.push('<span class="badge out">SOLD OUT</span>'); else {if(p.badges.includes('new'))b.push('<span class="badge new">NEW</span>');if(p.badges.includes('bestseller'))b.push('<span class="badge best">BESTSELLER</span>');if(disc)b.push(`<span class="badge sale">-${disc}%</span>`)}
  return `<article class="card reveal">
   <div class="card-img"><a href="product.html?id=${p.id}" aria-label="${p.name}"><img class="i1" loading="lazy" src="${p.imgs[0]}" alt="${p.name}"><img class="i2" loading="lazy" src="${p.imgs[1]}" alt="${p.name} alternate"></a>
    <div class="badges">${b.join('')}</div>
    <button class="wish ${Wish.has(p.id)?'on':''}" data-wish="${p.id}" aria-label="Wishlist">${ICON.heart}</button>
    <button class="qv" data-qv="${p.id}">QUICK VIEW</button></div>
   <div class="card-info"><small>${p.brand}</small><h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
    <p class="price">${money(p.price)} ${p.old?`<s>${money(p.old)}</s>`:''}</p></div></article>`;
}
function renderGrid(el,list,stagger=true){
  el.innerHTML=list.map(cardHTML).join('')||'<p class="empty">No products match your filters.</p>';
  $$('.card',el).forEach((c,i)=>c.dataset.d=stagger?(i%4)*.08:0); initFX();
}
document.addEventListener('click',e=>{
  const w=e.target.closest('[data-wish]'); if(w){e.preventDefault();const on=Wish.toggle(+w.dataset.wish);toast(on?'Added to wishlist':'Removed from wishlist');if(PAGE==='wishlist')renderWishlist();return}
  const q=e.target.closest('[data-qv]'); if(q){quickView(+q.dataset.qv)}
});
function quickView(id){
  const p=getProduct(id); let size=null;
  openModal(`<div class="qv-grid"><img src="${p.imgs[0]}" alt="${p.name}"><div><small>${p.brand}</small><h2>${p.name}</h2><p class="price big">${money(p.price)} ${p.old?`<s>${money(p.old)}</s>`:''}</p><p>${p.desc}</p>
   <div class="sizes" id="qvSizes">${p.sizes.map(s=>`<button class="size" data-s="${s}">${s}</button>`).join('')}</div>
   <button class="btn solid magnetic" id="qvAdd" ${p.stock===0?'disabled':''}>${p.stock===0?'SOLD OUT':'ADD TO BAG'}</button> <a class="link" href="product.html?id=${p.id}">View full details →</a></div></div>`);
  $$('#qvSizes .size').forEach(b=>b.onclick=()=>{$$('#qvSizes .size').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');size=b.dataset.s});
  $('#qvAdd').onclick=()=>{if(!size)return toast('Please select a size');Cart.add(p.id,size,p.colors[0],1);toast('Added to bag');closeModal()};
}

/* ---------- HOME ---------- */
function initHome(){
  const hero=$('.hero'); setTimeout(()=>hero.classList.add('go'),seenDelay());
  renderGrid($('#gTrend'),PRODUCTS.filter(p=>p.cat==='sneakers').slice(0,4));
  renderGrid($('#gNew'),PRODUCTS.filter(p=>p.badges.includes('new')).slice(0,4));
  renderGrid($('#gBest'),PRODUCTS.filter(p=>p.badges.includes('bestseller')).slice(0,4));
  // Countdown to next Friday 18:00 local
  const target=(()=>{const d=new Date();d.setDate(d.getDate()+((5-d.getDay()+7)%7||7));d.setHours(18,0,0,0);return d})();
  const t=()=>{let s=Math.max(0,(target-Date.now())/1000|0);const v=[s/86400|0,s/3600%24|0,s/60%60|0,s%60];
    $$('#cd b').forEach((b,i)=>b.textContent=String(v[i]).padStart(2,'0'))};t();setInterval(t,1000);
  // Reviews slider
  let ri=0;const rs=$$('.review');setInterval(()=>{rs[ri].classList.remove('on');ri=(ri+1)%rs.length;rs[ri].classList.add('on')},4500);
  $('#nlForm').onsubmit=e=>{e.preventDefault();localStorage.setItem('sd_news',$('#nlMail').value);e.target.reset();toast('Welcome to the District. Check your inbox.')};
}
const seenDelay=()=>sessionStorage.getItem('sd_seen')&&!$('#loader')?100:1700;

/* ---------- SHOP ---------- */
function initShop(){
  const cat=params.get('cat')||'all'; const S={cat,q:params.get('q')||'',brand:[],size:[],color:[],sub:[],max:200,sort:'newest',page:1};
  const titles={all:'SHOP ALL',sneakers:'SNEAKERS',streetwear:'STREETWEAR',new:'NEW DROPS',best:'BEST SELLERS'};
  $('#shopTitle').textContent=titles[cat]||'SHOP ALL'; $('#shopSearch').value=S.q;
  const base=()=>PRODUCTS.filter(p=>cat==='sneakers'||cat==='streetwear'?p.cat===cat:cat==='new'?p.badges.includes('new'):cat==='best'?p.badges.includes('bestseller'):true);
  const pool=base(), uniq=f=>[...new Set(pool.flatMap(f))].sort();
  const group=(id,label,vals,key)=>$(id).innerHTML=`<h4>${label}</h4><div class="chips">${vals.map(v=>`<label class="chip"><input type="checkbox" data-k="${key}" value="${v}"><span>${v}</span></label>`).join('')}</div>`;
  group('#fBrand','Brand',uniq(p=>[p.brand]),'brand'); group('#fSub','Category',uniq(p=>[p.sub]),'sub');
  group('#fSize','Size',uniq(p=>p.sizes.map(String)).sort((a,b)=>isNaN(a)-isNaN(b)||a-b),'size'); group('#fColor','Color',uniq(p=>p.colors),'color');
  const PER=8;
  function apply(){
    let l=pool.filter(p=>(!S.brand.length||S.brand.includes(p.brand))&&(!S.sub.length||S.sub.includes(p.sub))&&(!S.size.length||p.sizes.some(s=>S.size.includes(String(s))))&&(!S.color.length||p.colors.some(c=>S.color.includes(c)))&&p.price<=S.max&&(!S.q||(p.name+p.brand+p.sub+p.colors.join()).toLowerCase().includes(S.q.toLowerCase())));
    const sorts={newest:(a,b)=>b.date-a.date,popular:(a,b)=>(b.badges.includes('bestseller')-a.badges.includes('bestseller'))||b.stock-a.stock,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price};
    l.sort(sorts[S.sort]); $('#count').textContent=l.length+' products';
    renderGrid($('#grid'),l.slice(0,S.page*PER)); $('#more').style.display=l.length>S.page*PER?'inline-flex':'none';
  }
  $$('#filters input[data-k]').forEach(i=>i.onchange=()=>{S[i.dataset.k]=$$(`input[data-k=${i.dataset.k}]:checked`).map(x=>x.value);S.page=1;apply()});
  $('#fPrice').oninput=e=>{S.max=+e.target.value;$('#pv').textContent='$'+S.max;S.page=1;apply()};
  $('#sort').onchange=e=>{S.sort=e.target.value;apply()};
  $('#shopSearch').oninput=e=>{S.q=e.target.value;S.page=1;apply()};
  $('#more').onclick=()=>{S.page++;apply()};
  $('#clearF').onclick=()=>{$$('#filters input[type=checkbox]').forEach(c=>c.checked=false);Object.assign(S,{brand:[],size:[],color:[],sub:[],max:200,page:1});$('#fPrice').value=200;$('#pv').textContent='$200';apply()};
  $('#fToggle').onclick=()=>$('#filters').classList.toggle('open');
  apply();
}

/* ---------- PRODUCT ---------- */
function initProduct(){
  const p=getProduct(params.get('id'))||PRODUCTS[0]; document.title=p.name+' — SOLE DISTRICT';
  const rv=JSON.parse(localStorage.getItem('sd_recent')||'[]').filter(i=>i!==p.id); localStorage.setItem('sd_recent',JSON.stringify([p.id,...rv].slice(0,8)));
  let size=null,color=p.colors[0],qty=1,cur=0; const out=p.stock===0, disc=p.old?Math.round((1-p.price/p.old)*100):0;
  $('#pd').innerHTML=`<div class="gallery"><div class="thumbs">${p.imgs.map((im,i)=>`<button class="th ${i?'':'on'}" data-i="${i}"><img src="${im.replace('w=900','w=200')}" alt=""></button>`).join('')}</div>
    <div class="stage" id="stage"><img id="mainImg" src="${p.imgs[0]}" alt="${p.name}"></div></div>
   <div class="pd-info"><nav class="crumbs"><a href="index.html">Home</a> / <a href="shop.html?cat=${p.cat}">${p.cat}</a> / ${p.name}</nav><small>${p.brand}</small><h1>${p.name}</h1>
    <p class="price big">${money(p.price)} ${p.old?`<s>${money(p.old)}</s><span class="badge sale">-${disc}%</span>`:''}</p>
    ${out?'<p class="oos">OUT OF STOCK — this item is currently unavailable.</p>':p.stock<=10?`<p class="low">Only ${p.stock} left — selling fast</p>`:''}
    <p class="desc">${p.desc}</p>
    <h4>Color: <span id="cName">${color}</span></h4><div class="swatches">${p.colors.map((c,i)=>`<button class="swatch ${i?'':'sel'}" data-c="${c}">${c}</button>`).join('')}</div>
    <h4>Size <a href="#" class="link" onclick="toast('EU sizing shown. Order your usual size unless noted.');return false">Size guide</a></h4>
    <div class="sizes" id="sizes">${p.sizes.map((s,i)=>`<button class="size ${out||(p.stock<5&&i%3===1&&typeof s==='number')?'dis':''}" data-s="${s}" ${out||(p.stock<5&&i%3===1&&typeof s==='number')?'disabled':''}>${s}</button>`).join('')}</div>
    <div class="buy"><div class="qty"><button id="qm">−</button><span id="qv">1</span><button id="qp">+</button></div>
     <button class="btn solid magnetic grow" id="add" ${out?'disabled':''}>${out?'SOLD OUT':'ADD TO BAG'}</button>
     <button class="wish-lg ${Wish.has(p.id)?'on':''}" data-wish="${p.id}" aria-label="Wishlist">${ICON.heart}</button></div>
    <div class="acc"><details open><summary>Description & specs</summary><table>${Object.entries(p.specs).map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}<tr><th>SKU</th><td>SD-${String(p.id).padStart(4,'0')}</td></tr></table></details>
     <details><summary>Shipping</summary><p>Free standard shipping over $150 (3–5 business days). Express 1–2 days for $18. Orders ship within 24h.</p></details>
     <details><summary>Returns</summary><p>Free 30-day returns on unworn items in original packaging. Final-sale drops are marked on the product page.</p></details></div></div>`;
  const main=$('#mainImg'),stage=$('#stage');
  $$('.th').forEach(t=>t.onclick=()=>{$$('.th').forEach(x=>x.classList.remove('on'));t.classList.add('on');main.classList.add('swap');setTimeout(()=>{main.src=p.imgs[t.dataset.i];main.classList.remove('swap')},180)});
  stage.onmousemove=e=>{const r=stage.getBoundingClientRect();main.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;main.style.transform='scale(2)'};
  stage.onmouseleave=()=>main.style.transform='scale(1)';
  $$('#sizes .size').forEach(b=>b.onclick=()=>{$$('#sizes .size').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');size=b.dataset.s});
  $$('.swatch').forEach(b=>b.onclick=()=>{$$('.swatch').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');color=b.dataset.c;$('#cName').textContent=color});
  $('#qm').onclick=()=>$('#qv').textContent=qty=Math.max(1,qty-1); $('#qp').onclick=()=>$('#qv').textContent=qty=Math.min(10,qty+1);
  $('#add').onclick=()=>{if(!size){$('#sizes').classList.add('shake');setTimeout(()=>$('#sizes').classList.remove('shake'),500);return toast('Please select a size')}
    Cart.add(p.id,isNaN(size)?size:+size,color,qty);toast(`${p.name} added to bag`)};
  renderGrid($('#related'),PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4));
  const rec=rv.map(getProduct).filter(Boolean).slice(0,4); if(rec.length)renderGrid($('#recent'),rec); else $('#recentWrap').remove();
  Wish.badge(); initFX();
}

/* ---------- WISHLIST ---------- */
function renderWishlist(){
  const l=Wish.get().map(getProduct).filter(Boolean);
  $('#wlEmpty').style.display=l.length?'none':'block'; renderGrid($('#wlGrid'),l,false);
}
/* ---------- CART ---------- */
function renderCart(){
  const T=Cart.totals(), box=$('#cartItems');
  $('#cartEmpty').style.display=T.items.length?'none':'block'; $('#cartWrap').style.display=T.items.length?'grid':'none';
  box.innerHTML=T.items.map((i,idx)=>`<div class="line"><a href="product.html?id=${i.p.id}"><img src="${i.p.imgs[0].replace('w=900','w=300')}" alt="${i.p.name}"></a>
   <div class="line-info"><small>${i.p.brand}</small><h3>${i.p.name}</h3><p>${i.color}</p>
   <label>Size <select data-sz="${idx}">${i.p.sizes.map(s=>`<option ${s==i.size?'selected':''}>${s}</option>`).join('')}</select></label>
   <div class="qty"><button data-q="${idx}" data-d="-1">−</button><span>${i.qty}</span><button data-q="${idx}" data-d="1">+</button></div></div>
   <div class="line-price"><b>${money(i.p.price*i.qty)}</b>${i.p.old?`<s>${money(i.p.old*i.qty)}</s>`:''}<button class="link" data-rm="${idx}">Remove</button></div></div>`).join('');
  $('#sum').innerHTML=sumHTML(T);
  $$('[data-q]',box).forEach(b=>b.onclick=()=>{Cart.setQty(+b.dataset.q,Cart.get()[b.dataset.q].qty+ +b.dataset.d);renderCart()});
  $$('[data-rm]',box).forEach(b=>b.onclick=()=>{Cart.remove(+b.dataset.rm);renderCart();toast('Item removed')});
  $$('[data-sz]',box).forEach(s=>s.onchange=()=>{Cart.setSize(+s.dataset.sz,isNaN(s.value)?s.value:+s.value);renderCart()});
}
function sumHTML(T,ship){return `<div class="row"><span>Subtotal</span><span>${money(T.subtotal)}</span></div>
  ${T.saleSavings?`<div class="row red"><span>Sale savings</span><span>−${money(T.saleSavings)} (already applied)</span></div>`:''}
  ${T.promoDisc?`<div class="row red"><span>Promo DISTRICT10</span><span>−${money(T.promoDisc)}</span></div>`:''}
  <div class="row"><span>Shipping</span><span>${T.shipping?money(T.shipping):'FREE'}</span></div><div class="row total"><span>Total</span><span>${money(T.total)}</span></div>`}
function initCart(){
  renderCart(); $('#promoForm').onsubmit=e=>{e.preventDefault();toast(Cart.applyPromo($('#promo').value)?'Promo applied: 10% off':'Invalid code (try DISTRICT10)');renderCart()};
}
/* ---------- CHECKOUT ---------- */
function initCheckout(){
  const get=()=>($('input[name=ship]:checked')||{}).value||'standard'; const draw=()=>{const T=Cart.totals(get());
    $('#coItems').innerHTML=T.items.map(i=>`<div class="mini"><img src="${i.p.imgs[0].replace('w=900','w=150')}" alt=""><div><b>${i.p.name}</b><small>${i.color} · ${i.size} · ×${i.qty}</small></div><span>${money(i.p.price*i.qty)}</span></div>`).join('');$('#coSum').innerHTML=sumHTML(T)};
  if(!Cart.count()){location.replace('cart.html');return}
  draw(); $$('input[name=ship]').forEach(r=>r.onchange=draw);
  $$('input[name=pay]').forEach(r=>r.onchange=()=>{$$('.pay-panel').forEach(p=>p.classList.toggle('on',p.dataset.p===r.value))});
  $('#coForm').onsubmit=e=>{e.preventDefault(); const T=Cart.totals(get()); const f=Object.fromEntries(new FormData(e.target));
    /* NO payment is processed. Replace this block with a call to your provider (Stripe, Adyen, PayPal…) using #payment-mount. */
    const order={no:'SD-'+Date.now().toString().slice(-8),date:new Date().toISOString(),customer:{name:f.first+' '+f.last,email:f.email,addr:`${f.address}, ${f.city} ${f.zip}, ${f.country}`},ship:get(),pay:f.pay,items:T.items.map(i=>({name:i.p.name,img:i.p.imgs[0],size:i.size,color:i.color,qty:i.qty,price:i.p.price})),totals:{subtotal:T.subtotal,promo:T.promoDisc,shipping:T.shipping,total:T.total}};
    localStorage.setItem('sd_order',JSON.stringify(order)); Cart.clear(); localStorage.removeItem(Cart.promoKey); location.href='confirmation.html'};
}
function initConfirm(){
  const o=JSON.parse(localStorage.getItem('sd_order')||'null'); if(!o){$('#confBox').innerHTML='<h1>NO RECENT ORDER</h1><a class="btn solid" href="shop.html">START SHOPPING</a>';return}
  $('#confBox').innerHTML=`<div class="check">✓</div><h1>ORDER CONFIRMED</h1><p>Thanks ${o.customer.name.split(' ')[0]}. A confirmation will be sent to ${o.customer.email}.</p>
   <p class="ordno">ORDER ${o.no}</p><div class="conf-items">${o.items.map(i=>`<div class="mini"><img src="${i.img.replace('w=900','w=150')}" alt=""><div><b>${i.name}</b><small>${i.color} · ${i.size} · ×${i.qty}</small></div><span>${money(i.price*i.qty)}</span></div>`).join('')}</div>
   <div class="row total"><span>Total paid</span><span>${money(o.totals.total)}</span></div><p class="muted">Delivering to ${o.customer.addr} · ${o.ship} delivery</p>
   <a class="btn solid magnetic" href="shop.html">CONTINUE SHOPPING</a>`;
}
function initContact(){ const f=$('#contactForm'); if(f)f.onsubmit=e=>{e.preventDefault();f.reset();toast('Message sent. We reply within 24h.')} }
function initFaq(){ $$('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq details').forEach(o=>o!==d&&(o.open=false))})); }

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded',()=>{
  buildLayout(); initGlobal();
  ({home:initHome,shop:initShop,product:initProduct,wishlist:renderWishlist,cart:initCart,checkout:initCheckout,confirm:initConfirm,contact:initContact,faq:initFaq})[PAGE]?.();
  initFX(); if(PAGE!=='home')document.body.classList.add('ready');
});
