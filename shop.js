const STORAGE = { lang: 'aurum_lang_v4', cart: 'aurum_cart_v4', orders: 'aurum_orders_v4' };
const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];

const copy = {
  ru: {
    nav: { home: 'Главная', masters: 'Мастера', pricing: 'Прайс', shop: 'Магазин', menu: 'Меню', account: 'Кабинет' },
    buttons: { choose: 'Выбрать товары', price: 'Смотреть прайс' },
    hero: { eyebrow: 'BEAUTY MARKET', title: 'Магазин уходовой косметики <span>с удобной корзиной</span>', text: 'Не услуги, а реальные товары: очищение, сыворотки, кремы, SPF, патчи и уход для волос. Всё можно добавить в корзину и оформить как в мини-маркетплейсе.' },
    cart: { eyebrow: 'КОРЗИНА', title: 'Ваш заказ', total: 'Итого', checkout: 'Оформить заказ', empty: 'Корзина пока пустая. Добавьте уходовую косметику или набор.' },
    checkout: { eyebrow: 'ОФОРМЛЕНИЕ', title: 'Оформить заказ', text: 'Заказ сохранится в отдельной админ-панели.', placeholder: 'Адрес, время, пожелания', submit: 'Отправить заказ' },
    forms: { name: 'Имя', phone: 'Телефон', comment: 'Комментарий' },
    add: 'В корзину', all: 'Все товары', toast: { add: 'Товар добавлен в корзину.', order: 'Заказ сохранён.', empty: 'Сначала добавьте товар.' }
  },
  kz: {
    nav: { home: 'Басты бет', masters: 'Шеберлер', pricing: 'Бағалар', shop: 'Дүкен', menu: 'Мәзір', account: 'Кабинет' },
    buttons: { choose: 'Тауар таңдау', price: 'Бағаны көру' },
    hero: { eyebrow: 'BEAUTY MARKET', title: 'Күтім косметика дүкені <span>ыңғайлы себетпен</span>', text: 'Қызметтер емес, нақты тауарлар: тазалау, сарысу, крем, SPF, патчтар және шаш күтімі. Барлығын себетке қосып, мини-маркетплейс сияқты рәсімдеуге болады.' },
    cart: { eyebrow: 'СЕБЕТ', title: 'Тапсырысыңыз', total: 'Барлығы', checkout: 'Тапсырыс беру', empty: 'Себет бос. Күтім косметикасын немесе жинақ қосыңыз.' },
    checkout: { eyebrow: 'РӘСІМДЕУ', title: 'Тапсырыс беру', text: 'Тапсырыс бөлек админ-панельде сақталады.', placeholder: 'Мекенжай, уақыт, тілектер', submit: 'Тапсырысты жіберу' },
    forms: { name: 'Аты', phone: 'Телефон', comment: 'Түсініктеме' },
    add: 'Себетке қосу', all: 'Барлық тауарлар', toast: { add: 'Тауар себетке қосылды.', order: 'Тапсырыс сақталды.', empty: 'Алдымен тауар қосыңыз.' }
  },
  en: {
    nav: { home: 'Home', masters: 'Masters', pricing: 'Pricing', shop: 'Shop', menu: 'Menu', account: 'Account' },
    buttons: { choose: 'Choose products', price: 'View pricing' },
    hero: { eyebrow: 'BEAUTY MARKET', title: 'Skincare shop <span>with a smooth cart</span>', text: 'Not services, but real retail products: cleansers, serums, creams, SPF, eye patches and hair care. Clients can add products to cart and order like in a mini marketplace.' },
    cart: { eyebrow: 'CART', title: 'Your order', total: 'Total', checkout: 'Checkout', empty: 'Your cart is empty. Add a skincare product or care set.' },
    checkout: { eyebrow: 'CHECKOUT', title: 'Place order', text: 'The order will be saved in the separate admin panel.', placeholder: 'Address, time, notes', submit: 'Send order' },
    forms: { name: 'Name', phone: 'Phone', comment: 'Comment' },
    add: 'Add to cart', all: 'All products', toast: { add: 'Product added to cart.', order: 'Order saved.', empty: 'Add a product first.' }
  }
};

const products = {
  ru: [
    { id: 'cleanser', cat: 'Очищение', img: 'assets/products/cleansing-gel.png', tag: 'daily care', title: 'Aurum Cleansing Gel', desc: 'Мягкий гель для ежедневного очищения без ощущения стянутости.', price: 7900 },
    { id: 'serum', cat: 'Сыворотки', img: 'assets/products/vitamin-serum.png', tag: 'glow', title: 'Vitamin C Glow Serum', desc: 'Сыворотка для ровного тона и свежего визуального эффекта кожи.', price: 14500 },
    { id: 'cream', cat: 'Кремы', img: 'assets/products/barrier-cream.png', tag: 'barrier', title: 'Barrier Repair Cream', desc: 'Крем для восстановления защитного барьера и мягкости кожи.', price: 12900 },
    { id: 'spf', cat: 'SPF', img: 'assets/products/spf-veil.png', tag: 'spf 50', title: 'SPF 50 Daily Veil', desc: 'Лёгкая дневная защита, которая не утяжеляет макияж.', price: 11200 },
    { id: 'patches', cat: 'Патчи', img: 'assets/products/eye-patches.png', tag: 'eyes', title: 'Hydrogel Eye Patches', desc: 'Патчи для зоны вокруг глаз перед выходом или съёмкой.', price: 9800 },
    { id: 'hairmask', cat: 'Волосы', img: 'assets/products/hair-mask.png', tag: 'hair repair', title: 'Silk Hair Repair Mask', desc: 'Маска для мягкости, блеска и ухода за длиной после салона.', price: 11900 },
    { id: 'cuticle', cat: 'Руки', img: 'assets/products/cuticle-oil.png', tag: 'nails', title: 'Cuticle Oil Pen', desc: 'Масло-карандаш для кутикулы и аккуратного вида рук каждый день.', price: 5900 },
    { id: 'lash', cat: 'Қас / ресницы', img: 'assets/products/lash-serum.png', tag: 'brow & lash', title: 'Brow & Lash Serum', desc: 'Сыворотка для ежедневного ухода за бровями и ресницами.', price: 8700 }
  ],
  kz: [
    { id: 'cleanser', cat: 'Тазалау', img: 'assets/products/cleansing-gel.png', tag: 'daily care', title: 'Aurum Cleansing Gel', desc: 'Күнделікті жұмсақ тазалауға арналған, теріні тартпайтын гель.', price: 7900 },
    { id: 'serum', cat: 'Сарысулар', img: 'assets/products/vitamin-serum.png', tag: 'glow', title: 'Vitamin C Glow Serum', desc: 'Тері реңін біркелкі әрі балғын көрсетуге арналған сарысу.', price: 14500 },
    { id: 'cream', cat: 'Кремдер', img: 'assets/products/barrier-cream.png', tag: 'barrier', title: 'Barrier Repair Cream', desc: 'Терінің қорғаныс қабатын қалпына келтіріп, жұмсартады.', price: 12900 },
    { id: 'spf', cat: 'SPF', img: 'assets/products/spf-veil.png', tag: 'spf 50', title: 'SPF 50 Daily Veil', desc: 'Макияжды ауырлатпайтын жеңіл күндізгі қорғаныс.', price: 11200 },
    { id: 'patches', cat: 'Патчтар', img: 'assets/products/eye-patches.png', tag: 'eyes', title: 'Hydrogel Eye Patches', desc: 'Шығу немесе түсірілім алдында көз айналасына арналған патчтар.', price: 9800 },
    { id: 'hairmask', cat: 'Шаш', img: 'assets/products/hair-mask.png', tag: 'hair repair', title: 'Silk Hair Repair Mask', desc: 'Салоннан кейін шашқа жұмсақтық пен жылтыр беретін маска.', price: 11900 },
    { id: 'cuticle', cat: 'Қол күтімі', img: 'assets/products/cuticle-oil.png', tag: 'nails', title: 'Cuticle Oil Pen', desc: 'Кутикулаға және қолдың ұқыпты көрінісіне арналған май-қалам.', price: 5900 },
    { id: 'lash', cat: 'Қас / кірпік', img: 'assets/products/lash-serum.png', tag: 'brow & lash', title: 'Brow & Lash Serum', desc: 'Қас пен кірпікке күнделікті күтім жасауға арналған сарысу.', price: 8700 }
  ],
  en: [
    { id: 'cleanser', cat: 'Cleansing', img: 'assets/products/cleansing-gel.png', tag: 'daily care', title: 'Aurum Cleansing Gel', desc: 'A soft daily cleanser that leaves skin comfortable, not tight.', price: 7900 },
    { id: 'serum', cat: 'Serums', img: 'assets/products/vitamin-serum.png', tag: 'glow', title: 'Vitamin C Glow Serum', desc: 'A serum for smoother tone and a fresh visual skin effect.', price: 14500 },
    { id: 'cream', cat: 'Creams', img: 'assets/products/barrier-cream.png', tag: 'barrier', title: 'Barrier Repair Cream', desc: 'Cream for restoring the skin barrier and keeping skin soft.', price: 12900 },
    { id: 'spf', cat: 'SPF', img: 'assets/products/spf-veil.png', tag: 'spf 50', title: 'SPF 50 Daily Veil', desc: 'Light daily protection that does not weigh down makeup.', price: 11200 },
    { id: 'patches', cat: 'Eye care', img: 'assets/products/eye-patches.png', tag: 'eyes', title: 'Hydrogel Eye Patches', desc: 'Eye-area patches for a fresh look before going out or shooting.', price: 9800 },
    { id: 'hairmask', cat: 'Hair', img: 'assets/products/hair-mask.png', tag: 'hair repair', title: 'Silk Hair Repair Mask', desc: 'Mask for softness, shine and length care after the salon.', price: 11900 },
    { id: 'cuticle', cat: 'Hands', img: 'assets/products/cuticle-oil.png', tag: 'nails', title: 'Cuticle Oil Pen', desc: 'Oil pen for cuticle care and a neat hand look every day.', price: 5900 },
    { id: 'lash', cat: 'Brows / lashes', img: 'assets/products/lash-serum.png', tag: 'brow & lash', title: 'Brow & Lash Serum', desc: 'Serum for daily brow and lash care.', price: 8700 }
  ]
};

let lang = localStorage.getItem(STORAGE.lang) || 'ru';
let cat = 'all';
let cart = read(STORAGE.cart, []);

function read(k, f) { try { return JSON.parse(localStorage.getItem(k)) ?? f; } catch { return f; } }
function write(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
function now() { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; }
function money(n) { return new Intl.NumberFormat(lang === 'en' ? 'en-US' : 'ru-RU').format(n || 0) + ' ₸'; }
function tr() { return copy[lang]; }
function path(o, p) { return p.split('.').reduce((a, k) => a?.[k], o); }

function apply() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { const v = path(tr(), el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
  $$('[data-i18n-html]').forEach(el => { const v = path(tr(), el.dataset.i18nHtml); if (typeof v === 'string') el.innerHTML = v; });
  $$('[data-i18n-placeholder]').forEach(el => { const v = path(tr(), el.dataset.i18nPlaceholder); if (typeof v === 'string') el.placeholder = v; });
  $$('[data-lang]').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));
}

function renderFilters() {
  const cats = ['all', ...new Set(products[lang].map(p => p.cat))];
  $('[data-product-filters]').innerHTML = cats.map(c => `<button class="price-tab ${c === cat ? 'is-active' : ''}" data-cat="${c}">${c === 'all' ? tr().all : c}</button>`).join('');
  $$('[data-cat]').forEach(b => b.onclick = () => { cat = b.dataset.cat; renderProducts(); });
}
function renderProducts() {
  renderFilters();
  const items = products[lang].filter(p => cat === 'all' || p.cat === cat);
  $('[data-product-grid]').innerHTML = items.map(p => `
    <article class="product-card product-card--market reveal">
      <div class="product-card__media">
        <img src="${p.img}" alt="${p.title}">
        <span class="market-badge">${p.cat}</span>
      </div>
      <div class="product-card__body">
        <div class="market-meta-row">
          <span class="product-card__tag">${p.tag}</span>
          <span class="product-card__price">${money(p.price)}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <button class="gold-btn gold-btn--small" data-add="${p.id}">${tr().add}</button>
      </div>
    </article>`).join('');
  $$('[data-add]').forEach(b => b.onclick = () => add(b.dataset.add));
  observe();
}
function add(id) {
  const p = products[lang].find(x => x.id === id);
  if (!p) return;
  const item = cart.find(x => x.id === id);
  if (item) item.qty++;
  else cart.push({ id: p.id, title: p.title, price: p.price, qty: 1 });
  write(STORAGE.cart, cart); renderCart(); toast(tr().toast.add);
}
function renderCart() {
  const qty = cart.reduce((s, i) => s + i.qty, 0), total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  $('[data-cart-count]').textContent = qty;
  $('[data-floating-count]').textContent = qty;
  $('[data-cart-total]').textContent = money(total);
  $('[data-cart-items]').innerHTML = cart.length ? cart.map(i => `<div class="cart-item"><div><strong>${i.title}</strong><small>${money(i.price)} × ${i.qty}</small></div><div class="cart-actions"><button data-minus="${i.id}">−</button><button data-plus="${i.id}">+</button></div></div>`).join('') : `<p class="cart-empty">${tr().cart.empty}</p>`;
  $$('[data-minus]').forEach(b => b.onclick = () => qtyChange(b.dataset.minus, -1));
  $$('[data-plus]').forEach(b => b.onclick = () => qtyChange(b.dataset.plus, 1));
}
function qtyChange(id, d) {
  const item = cart.find(x => x.id === id); if (!item) return;
  item.qty += d; if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  write(STORAGE.cart, cart); renderCart();
}
function openCheckout() { if (!cart.length) { toast(tr().toast.empty); return; } $('[data-checkout-modal]').classList.add('is-open'); document.body.classList.add('no-scroll'); }
function closeModal() { $$('.modal.is-open').forEach(m => m.classList.remove('is-open')); document.body.classList.remove('no-scroll'); }
function toast(m) { const el = $('[data-toast]'); el.textContent = m; el.classList.add('is-visible'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('is-visible'), 2200); }
function observe() { if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(x => x.classList.add('is-visible')); return; } if (observe.io) observe.io.disconnect(); observe.io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); }), { threshold: .12 }); $$('.reveal').forEach(x => observe.io.observe(x)); }

document.addEventListener('DOMContentLoaded', () => {
  apply(); renderProducts(); renderCart(); observe();
  $('[data-nav-toggle]')?.addEventListener('click', () => $('[data-nav]').classList.toggle('is-open'));
  $$('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem(STORAGE.lang, lang); cat = 'all'; apply(); renderProducts(); renderCart(); });
  $$('[data-scroll-cart]').forEach(b => b.onclick = () => document.querySelector('#cart').scrollIntoView({ behavior: 'smooth' }));
  $('[data-scroll-products]')?.addEventListener('click', () => document.querySelector('#products').scrollIntoView({ behavior: 'smooth' }));
  $('[data-open-checkout]').onclick = openCheckout;
  $$('[data-close-modal]').forEach(b => b.onclick = closeModal);
  $('[data-checkout-form]').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target), orders = read(STORAGE.orders, []); orders.unshift({ name: f.get('name'), phone: f.get('phone'), comment: f.get('comment') || '—', items: cart, total: cart.reduce((s, i) => s + i.price * i.qty, 0), createdAt: now() }); write(STORAGE.orders, orders); cart = []; write(STORAGE.cart, cart); renderCart(); closeModal(); e.target.reset(); toast(tr().toast.order); };
});
