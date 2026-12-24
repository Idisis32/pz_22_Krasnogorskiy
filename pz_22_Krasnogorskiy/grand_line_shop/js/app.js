const PRODUCTS=[
{id:1,name:"Манга One Piece. Том 1",category:"Манга",price:890,icon:"📖",desc:"Начало великого путешествия. Первый том манги в коллекцию."},
{id:2,name:"Футболка Pirate Crew",category:"Одежда",price:1990,icon:"👕",desc:"Повседневная футболка с пиратским настроением."},
{id:3,name:"Коллекционная фигурка",category:"Коллекционное",price:3490,icon:"🏴‍☠️",desc:"Декоративная фигурка для полки настоящего фаната."},
{id:4,name:"Набор значков Nakama",category:"Аксессуары",price:690,icon:"📍",desc:"Небольшие детали, чтобы показать свою любовь к истории."},
{id:5,name:"Манга One Piece. Том 2",category:"Манга",price:890,icon:"📚",desc:"Продолжение приключения — пополни свою библиотеку."},
{id:6,name:"Постер Grand Line",category:"Аксессуары",price:790,icon:"🗺️",desc:"Яркий постер для комнаты, рабочего места или коллекции."}
];
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const getCart=()=>{try{return JSON.parse(localStorage.getItem('grandline-cart')||'[]')}catch(e){return []}};
const saveCart=cart=>{localStorage.setItem('grandline-cart',JSON.stringify(cart));updateCount()};
function updateCount(){const count=getCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll('.cart-count').forEach(el=>el.textContent=count)}
function card(p){return `<article class="product-card"><div class="product-art">${p.icon}</div><p class="product-category">${p.category.toUpperCase()}</p><h3>${p.name}</h3><p class="product-desc">${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">＋ В корзину</button></div></article>`}
function renderProducts(id,items){const el=document.getElementById(id);if(el)el.innerHTML=items.map(card).join('')||'<p class="empty-cart">Ничего не найдено. Попробуй другой запрос.</p>'}
function renderCart(){const root=document.getElementById('cart-content');if(!root)return;const cart=getCart();if(!cart.length){root.innerHTML='<div class="cart-items empty-cart">В корзине пока нет сокровищ.<br><a href="catalog.html">Перейти в каталог →</a></div>';return}
const rows=cart.map(item=>{const p=PRODUCTS.find(x=>x.id===item.id);if(!p)return '';return `<div class="cart-row"><div class="cart-icon">${p.icon}</div><div><h3>${p.name}</h3><small>${money(p.price)} / шт.</small><div class="quantity"><button data-qty="${p.id}" data-change="-1">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1">＋</button></div></div><strong>${money(p.price*item.qty)}</strong><button class="remove-btn" data-remove="${p.id}">Удалить</button></div>`}).join('');
const total=cart.reduce((s,x)=>{const p=PRODUCTS.find(y=>y.id===x.id);return s+(p?p.price*x.qty:0)},0);
root.innerHTML=`<div class="cart-items">${rows}</div><aside class="cart-summary"><p class="kicker">СУМКА КАПИТАНА</p><h2>Итого</h2><div class="summary-line"><span>Товары (${cart.reduce((s,x)=>s+x.qty,0)})</span><span>${money(total)}</span></div><div class="summary-line summary-total"><span>К оплате</span><span>${money(total)}</span></div><button class="button" id="checkout">ОТПРАВИТЬ ЗАЯВКУ →</button><p class="product-desc">Демо-оформление: оплата и отправка заказа не подключены.</p></aside>`}
document.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add){const cart=getCart(),id=Number(add.dataset.add),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart(cart);add.textContent='✓ Добавлено';setTimeout(()=>add.textContent='＋ В корзину',900)}
const q=e.target.closest('[data-qty]');if(q){const cart=getCart(),item=cart.find(x=>x.id===Number(q.dataset.qty));if(item){item.qty+=Number(q.dataset.change);saveCart(cart.filter(x=>x.qty>0));renderCart()}}
const r=e.target.closest('[data-remove]');if(r){saveCart(getCart().filter(x=>x.id!==Number(r.dataset.remove)));renderCart()}
if(e.target.closest('#checkout')&&getCart().length){alert('Заявка подготовлена! Для реального оформления подключите серверную часть.');saveCart([]);renderCart()}
});
document.addEventListener('DOMContentLoaded',()=>{updateCount();renderProducts('featured-products',PRODUCTS.slice(0,3));renderProducts('catalog-products',PRODUCTS);renderCart();
const search=document.getElementById('search-products'),filter=document.getElementById('category-filter');function apply(){const q=(search?.value||'').toLowerCase(),c=filter?.value||'all';renderProducts('catalog-products',PRODUCTS.filter(p=>(c==='all'||p.category===c)&&(p.name+' '+p.desc+' '+p.category).toLowerCase().includes(q)))}search?.addEventListener('input',apply);filter?.addEventListener('change',apply);
document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.nav')?.classList.toggle('open'));
document.getElementById('contact-form')?.addEventListener('submit',e=>{e.preventDefault();document.getElementById('form-message').textContent='Послание готово! Для реальной отправки подключите backend.';e.target.reset()});
});