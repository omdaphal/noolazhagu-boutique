const items=[
{id:1,name:'Kanchipuram Heritage Silk',cat:'Silk',price:8490,tag:'SIGNATURE',desc:'Zari-inspired detailing · Occasion wear',img:'https://peepalclothing.com/cdn/shop/files/SereneSkyBlueLinenSareewithClassicSilverZariBorderandTasselDetails1_3a4783e1-e7fd-45f5-bc74-f28dc90bbed2.png?v=1767034476&width=1445'},
{id:2,name:'Banarasi Celebration Saree',cat:'Festive',price:6290,tag:'FESTIVE FAVOURITE',desc:'A graceful statement for special moments',img:'https://rmkv.com/cdn/shop/files/gii1898_1_81dd65e0-870b-4c64-b96f-f30edf0cc489.webp?v=1758528797'},
{id:3,name:'Soft Cotton Elegance',cat:'Everyday',price:1890,tag:'EASY ELEGANCE',desc:'Lightweight feel for everyday occasions',img:'https://sutraclothing.in/cdn/shop/files/SAM_0250.webp?v=1758885054&width=1000'},
{id:4,name:'Temple Border Silk',cat:'Silk',price:7290,tag:'TIMELESS PICK',desc:'Classic border styling with refined finish',img:'https://goswadeshi.in/cdn/shop/products/as-20ln1186-_282_29---copy_1800x1800.jpg?v=1763809284'},
{id:5,name:'Festive Rose Tissue',cat:'Festive',price:4590,tag:'NEW EDIT',desc:'A luminous look for celebrations',img:'https://ethnilux.com/cdn/shop/files/organza-blush-pink-saree-with-multicolor-floral-embroidery-designer-blouse-0-01-02_hero.png?v=1782111797'},
{id:6,name:'Linen Blend Classic',cat:'Everyday',price:2490,tag:'BOUTIQUE PICK',desc:'Understated texture with effortless charm',img:'https://isadoralife.com/cdn/shop/files/WhatsAppImage2025-04-05at11.28.03AM2.jpg?v=1743958640&width=1333'},
{id:7,name:'Royal Wedding Silk',cat:'Silk',price:11990,tag:'BRIDAL EDIT',desc:'A memorable drape for once-in-a-lifetime days',img:'https://houseofbanaras.in/cdn/shop/articles/HOB_0160_1_1.webp?v=1764052486'},
{id:8,name:'Evening Festive Drape',cat:'Festive',price:5390,tag:'LIMITED EDIT',desc:'Elegant colour and detail for evening occasions',img:'https://mudranfashion.com/cdn/shop/files/38.png?v=1756311811&width=3840'}];
items.push(
{id:9,name:'Tussar Heritage Weave',cat:'Tussar Silk',price:3890,tag:'NATURAL TEXTURE',desc:'Textured elegance for festive moments',img:'https://houseofbanaras.in/cdn/shop/articles/HOB_0160_1_1.webp?v=1764052486'},
{id:10,name:'Paper Silk Celebration',cat:'Paper Silk',price:3190,tag:'LIGHT & LUSTROUS',desc:'A graceful sheen for celebrations',img:'https://ethnilux.com/cdn/shop/files/organza-blush-pink-saree-with-multicolor-floral-embroidery-designer-blouse-0-01-02_hero.png?v=1782111797'},
{id:11,name:'Mul Cotton Everyday',cat:'Mul Cotton',price:1590,tag:'SOFT ESSENTIAL',desc:'An airy everyday drape with a soft hand feel',img:'https://sutraclothing.in/cdn/shop/files/SAM_0250.webp?v=1758885054&width=1000'},
{id:12,name:'Soft Linen Drape',cat:'Linen',price:2490,tag:'BOUTIQUE PICK',desc:'Understated texture with effortless charm',img:'https://isadoralife.com/cdn/shop/files/WhatsAppImage2025-04-05at11.28.03AM2.jpg?v=1743958640&width=1333'}
);
const galleryImages=[
'https://peepalclothing.com/cdn/shop/files/SereneSkyBlueLinenSareewithClassicSilverZariBorderandTasselDetails1_3a4783e1-e7fd-45f5-bc74-f28dc90bbed2.png?v=1767034476&width=1445',
'https://rmkv.com/cdn/shop/files/gii1898_1_81dd65e0-870b-4c64-b96f-f30edf0cc489.webp?v=1758528797',
'https://sutraclothing.in/cdn/shop/files/SAM_0250.webp?v=1758885054&width=1000',
'https://goswadeshi.in/cdn/shop/products/as-20ln1186-_282_29---copy_1800x1800.jpg?v=1763809284',
'https://ethnilux.com/cdn/shop/files/organza-blush-pink-saree-with-multicolor-floral-embroidery-designer-blouse-0-01-02_hero.png?v=1782111797',
'https://isadoralife.com/cdn/shop/files/WhatsAppImage2025-04-05at11.28.03AM2.jpg?v=1743958640&width=1333',
'https://houseofbanaras.in/cdn/shop/articles/HOB_0160_1_1.webp?v=1764052486',
'https://mudranfashion.com/cdn/shop/files/38.png?v=1756311811&width=3840'
];
items.forEach((p,i)=>p.images=[p.img,...galleryImages.filter(url=>url!==p.img).slice(i%3,(i%3)+2)]);
let filter='All',bag=[];const grid=document.getElementById('grid'),fmt=n=>'₹'+n.toLocaleString('en-IN'),toast=document.getElementById('toast');
const categoryFilters=document.getElementById('categoryFilters');
if(categoryFilters){[...new Set(items.map(p=>p.cat))].forEach(cat=>{const button=document.createElement('button');button.dataset.filter=cat;button.textContent=cat;categoryFilters.appendChild(button)});}
// Luxury saree showcase: gently cycles each card through its own gallery.
const sareeMotionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
 const card=entry.target;
 if(entry.isIntersecting){card._startSareeMotion?.()}
 else if(card._sareeTimer){clearInterval(card._sareeTimer);card._sareeTimer=null}
}),{threshold:.18});
function changeSareePhoto(card,product,index){
 const image=card.querySelector('.product-main-image');
 if(!image||!product.images?.length)return;
 const next=(index+product.images.length)%product.images.length;
 if(Number(card.dataset.activePhoto||0)===next)return;
 card.dataset.activePhoto=String(next);
 image.classList.add('saree-photo-out');
 window.setTimeout(()=>{image.src=product.images[next];image.alt=`${product.name} – saree view ${next+1}`;image.classList.remove('saree-photo-out');image.classList.add('saree-photo-in');window.setTimeout(()=>image.classList.remove('saree-photo-in'),650)},180);
 card.querySelectorAll('.product-thumb').forEach((thumb,i)=>thumb.classList.toggle('active',i===next));
}
function initSareeMotion(){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 grid.querySelectorAll('[data-product-card]').forEach(card=>{
  if(card.dataset.sareeMotionReady)return;
  card.dataset.sareeMotionReady='1';card.dataset.activePhoto='0';
  const product=items.find(p=>p.id===Number(card.dataset.productCard));
  if(!product||!product.images||product.images.length<2)return;
  const stop=()=>{if(card._sareeTimer){clearInterval(card._sareeTimer);card._sareeTimer=null}};
  const start=()=>{if(card._sareeTimer||card.dataset.manualPhoto==='1'||document.hidden)return;
   card._sareeTimer=setInterval(()=>{
    if(card.matches(':hover')||card.contains(document.activeElement))return;
    changeSareePhoto(card,product,Number(card.dataset.activePhoto||0)+1);
   },4800);
  };
  card._startSareeMotion=start;card.addEventListener('mouseenter',stop);card.addEventListener('mouseleave',start);
  card.addEventListener('focusin',stop);card.addEventListener('focusout',start);
  sareeMotionObserver.observe(card);start();
 });
}
document.addEventListener('visibilitychange',()=>grid.querySelectorAll('[data-product-card]').forEach(card=>{
 if(document.hidden&&card._sareeTimer){clearInterval(card._sareeTimer);card._sareeTimer=null}
 else if(!document.hidden)card._startSareeMotion?.();
}));
function cardMarkup(p){return `<article class="card" id="product-${p.id}" data-product-card="${p.id}"><div class="cardimg"><img class="product-main-image" src="${p.img}" alt="${p.name} saree" loading="lazy" onerror="this.classList.add('image-failed');this.removeAttribute('src')"><span class="image-caption">NOOLAZHAGU · ${p.cat.toUpperCase()}</span><div class="product-thumbs" aria-label="More ${p.name} photos">${p.images.slice(0,3).map((url,i)=>`<button type="button" class="product-thumb ${i===0?'active':''}" data-gallery="${p.id}" data-image="${i}" aria-label="View photo ${i+1} of ${p.name}"><img src="${url}" alt="" loading="lazy"></button>`).join('')}</div></div><div class="cardinfo"><small class="product-meta">${p.cat} <span>·</span> NOOLAZHAGU EDIT</small><h3>${p.name}</h3><p>${p.desc}</p><div class="cardfoot"><b>${fmt(p.price)}</b><button class="add" data-add="${p.id}"><i class="fas fa-plus"></i><span>ADD TO BAG</span></button></div></div></article>`}
function render(){let a=items.filter(p=>filter==='All'||p.cat===filter),s=document.getElementById('sort').value;if(s==='low')a.sort((x,y)=>x.price-y.price);if(s==='high')a.sort((x,y)=>y.price-x.price);grid.innerHTML=a.length?a.map(cardMarkup).join(''):'<div class="catalog-empty"><i class="fas fa-magnifying-glass"></i><h3>No sarees found</h3><p>Try another collection or search term.</p><button class="reset-search" id="resetCatalog">VIEW ALL SAREES</button></div>';initSareeMotion()}
function say(t){toast.textContent=t;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1800)}
function update(){const total=bag.reduce((n,p)=>n+p.qty,0),subtotal=bag.reduce((n,p)=>n+p.qty*p.price,0);document.querySelectorAll('.count').forEach(e=>e.textContent=total);
const bagTrigger=document.getElementById('bagOpen');
if(bagTrigger)bagTrigger.setAttribute('aria-label',`Open shopping bag, ${total} ${total===1?'item':'items'}`);const cart=document.getElementById('cartItems');cart.innerHTML=bag.length?bag.map(p=>`<div class="cartline"><img class="cart-thumb" src="${p.img}" alt="${p.name}"><div class="cart-details"><strong>${p.name}</strong><small>${p.cat} · ${fmt(p.price)}</small><div class="cart-actions"><button class="qty-btn" data-qty="${p.id}" data-step="-1" aria-label="Decrease quantity">−</button><span class="qty-value">${p.qty}</span><button class="qty-btn" data-qty="${p.id}" data-step="1" aria-label="Increase quantity">+</button><button class="remove-btn" data-remove="${p.id}">REMOVE</button></div></div><b class="cart-price">${fmt(p.qty*p.price)}</b></div>`).join(''):'<div class="empty-bag"><i class="fas fa-bag-shopping"></i><h4>Your bag is waiting</h4><p>Discover a drape that feels like it was made for you.</p></div>';document.getElementById('subtotal').textContent=fmt(subtotal);const progress=document.getElementById('shippingProgress'),message=document.getElementById('shippingMessage');if(progress)progress.style.width=Math.min(100,subtotal/2999*100)+'%';if(message)message.textContent=subtotal>=2999?'Lovely choice — your order qualifies for complimentary shipping!':`Add ${fmt(2999-subtotal)} more for complimentary shipping`;}
function closeBag(){document.getElementById('drawer').classList.remove('open');document.getElementById('overlay').classList.remove('show');document.getElementById('bagOpen').setAttribute('aria-expanded','false');document.body.classList.remove('bag-open')}
document.addEventListener('click',e=>{const thumb=e.target.closest('[data-gallery]');if(thumb){const product=items.find(p=>p.id===Number(thumb.dataset.gallery));const card=thumb.closest('.card');if(product&&card){card.dataset.manualPhoto='1';if(card._sareeTimer){clearInterval(card._sareeTimer);card._sareeTimer=null;}changeSareePhoto(card,product,Number(thumb.dataset.image));}return;}let a=e.target.closest('[data-add]');if(a){let p=items.find(x=>x.id===+a.dataset.add),f=bag.find(x=>x.id===p.id);f?f.qty++:bag.push({...p,qty:1});update();say('Added to your bag')}let q=e.target.closest('[data-qty]');if(q){let p=bag.find(x=>x.id===+q.dataset.qty);if(p){p.qty+=+q.dataset.step;if(p.qty<=0)bag=bag.filter(x=>x.id!==p.id);update()}}let r=e.target.closest('[data-remove]');if(r){bag=bag.filter(x=>x.id!==+r.dataset.remove);update()}let b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));render()}let c=e.target.closest('[data-cat]');if(c){filter=c.dataset.cat;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter===filter));render()}let reset=e.target.closest('#resetCatalog');if(reset){filter='All';document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter==='All'));render()}});
document.getElementById('sort').addEventListener('change',render);document.getElementById('bagOpen').onclick=()=>{document.getElementById('drawer').classList.add('open');document.getElementById('overlay').classList.add('show');document.getElementById('bagOpen').setAttribute('aria-expanded','true');document.body.classList.add('bag-open')};document.getElementById('bagClose').onclick=closeBag;document.getElementById('overlay').onclick=closeBag;document.getElementById('checkout').onclick=()=>say('Demo only — connect WhatsApp or checkout to accept orders.');
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.onclick=()=>{let o=nav.classList.toggle('open');menu.classList.toggle('active',o);menu.setAttribute('aria-expanded',String(o))};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.classList.remove('active');menu.setAttribute('aria-expanded','false')});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target)){nav.classList.remove('open');menu.classList.remove('active');menu.setAttribute('aria-expanded','false')}});
const panel=document.getElementById('searchbox'),searchInput=document.getElementById('searchInput'),searchResults=document.getElementById('searchResults');
function closeSearch(){
 panel.classList.remove('show');
 searchInput.value='';
 searchResults.innerHTML='<p class="search-empty">Start typing to explore our collection.</p>';
 document.body.classList.remove('search-open');
}
function normalizeSearch(value){
 return String(value||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
}
const searchAliases={
 silk:'silk kanchipuram banarasi zari heritage wedding bridal',
 kanchipuram:'silk kanjeevaram kanjivaram traditional',
 kanjeevaram:'silk kanchipuram traditional',
 banarasi:'silk wedding bridal brocade',
 cotton:'cotton handloom everyday breathable',
 linen:'linen handloom everyday lightweight',
 festive:'festive celebration party occasion',
 wedding:'bridal wedding silk celebration',
 bridal:'bridal wedding silk occasion',
 everyday:'everyday cotton linen casual',
 organza:'organza festive party occasion',
 handloom:'handloom cotton linen traditional', tussar:'tussar silk traditional', 'mul cotton':'mul cotton cotton everyday', 'paper silk':'paper silk festive'
};
function searchProductText(p){
 return normalizeSearch([p.name,p.cat,p.desc,p.tag,p.fabric,p.occasion,searchAliases[normalizeSearch(p.cat)]||'',...normalizeSearch(p.name).split(' ').map(w=>searchAliases[w]||'')].join(' '));
}
function runSearch(raw){
 const q=normalizeSearch(raw);
 if(!q){
  searchResults.innerHTML='<p class="search-empty">Start typing to explore our collection.</p>';
  return;
 }
 const tokens=q.split(' ').filter(t=>t && !['saree','sarees','the','for','and'].includes(t));
 if(!tokens.length){searchResults.innerHTML='<p class="search-empty">Try a fabric, collection or occasion such as silk, cotton, linen or festive.</p>';return;}
 if(q.length<2){
  searchResults.innerHTML='<p class="search-empty">Please enter at least 2 characters to search.</p>';
  return;
 }
 const found=items.map(p=>{
  const words=searchProductText(p).split(' ');
  const score=tokens.reduce((n,t)=>n+(words.some(w=>w.startsWith(t))?1:0),0);
  return {p,score};
 }).filter(x=>x.score===tokens.length)
   .sort((a,b)=>b.score-a.score)
   .map(x=>x.p);
 searchResults.innerHTML=found.length
 ? `<div class="search-result-count">${found.length} ${found.length===1?'SAREE':'SAREES'} FOUND</div>`+
   found.map(p=>`<button class="search-result" type="button" data-search-product="${p.id}" aria-label="View ${p.name}"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.opacity='.18'"><span><b>${p.name}</b><small>${p.cat} · ${p.tag}</small></span><strong>${fmt(p.price)}</strong><i class="fas fa-arrow-right"></i></button>`).join('')
 : '<div class="search-no-results"><i class="fas fa-magnifying-glass"></i><b>No matching sarees yet</b><span>Try a fabric, collection or occasion such as silk, cotton, linen or festive.</span></div>';
}
function openSearch(){
 panel.classList.add('show');
 document.body.classList.add('search-open');
 setTimeout(()=>searchInput.focus(),80);
}
document.getElementById('searchOpen').onclick=openSearch;
document.getElementById('searchClose').onclick=closeSearch;
document.getElementById('searchClear').onclick=()=>{searchInput.value='';searchInput.focus();runSearch('')};
searchInput.addEventListener('input',e=>runSearch(e.target.value));
document.querySelectorAll('[data-search-term]').forEach(button=>button.addEventListener('click',()=>{
 searchInput.value=button.dataset.searchTerm;
 runSearch(searchInput.value);
}));
searchResults.addEventListener('click',e=>{
 const button=e.target.closest('[data-search-product]');
 if(!button)return;
 const productId=Number(button.dataset.searchProduct);
 closeSearch();
 filter='All';
 document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter==='All'));
 document.getElementById('sort').value='featured';
 render();
 const card=document.querySelector(`[data-product-card="${productId}"]`);
 if(card){
  card.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
  card.classList.add('search-highlight');
  setTimeout(()=>card.classList.remove('search-highlight'),2200);
 }
});
panel.addEventListener('click',e=>{if(e.target===panel)closeSearch()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&panel.classList.contains('show'))closeSearch();
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}
});
document.getElementById('newsletter').onsubmit=e=>{e.preventDefault();say('Demo form — connect an email service before launch.');e.target.reset()};document.getElementById('year').textContent=new Date().getFullYear();

// Curated section animation is CSS-driven on page load (no observer dependency).

const obs=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visible');obs.unobserve(x.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(x=>obs.observe(x));render();update();
// Graceful fallback if the hosted hero film is unavailable.
const heroFilm=document.querySelector('.hero-video');
if(heroFilm){
 heroFilm.addEventListener('error',()=>{heroFilm.style.display='none';});
 heroFilm.addEventListener('canplay',()=>{heroFilm.classList.add('video-ready');});
}
