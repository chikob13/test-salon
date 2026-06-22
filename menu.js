const STORAGE = {
  lang: 'aurum_lang_v4',
  cart: 'aurum_menu_cart_v1',
  orders: 'aurum_menu_orders_v1'
};

const $ = (s,p=document)=>p.querySelector(s), $$ = (s,p=document)=>[...p.querySelectorAll(s)];

const copy = {
  ru: {
    nav:{home:'Главная',masters:'Мастера',pricing:'Прайс',shop:'Магазин',menu:'Меню',account:'Кабинет'},
    hero:{eyebrow:'AURUM LOUNGE',title:'Красивое lounge-меню <span>с кофе, лимонадами, чаем и перекусами</span>',text:'Для салона это выглядит дорого: клиент может выбрать напиток или лёгкий перекус прямо на сайте и добавить всё в отдельную корзину.',cardOneTitle:'Salon coffee bar',cardOneText:'Кофе для ожидания, после процедуры или в формате takeaway.',cardOneLabel:'fresh roast',cardTwoTitle:'Signature lemonades',cardTwoText:'Классика, strawberry rose и citrus mint для летнего меню.',cardTwoLabel:'iced drinks'},
    buttons:{choose:'Смотреть меню',book:'Записаться'},
    highlights:{oneTitle:'Coffee',oneText:'Эспрессо, американо, капучино и латте в аккуратной подаче.',twoTitle:'Lemonades & Tea',twoText:'Освежающие лимонады и чайные позиции для lounge-зоны.',threeTitle:'Snacks',threeText:'Круассаны, десерты и лёгкие перекусы можно заказать в один клик.'},
    stats:{coffee:'кофейные позиции',teaLemon:'чай и лимонады',snacks:'перекусы'},
    featured:{eyebrow:'SIGNATURE PICKS',title:'Любимые позиции гостей',text:'Самые фотогеничные и вкусные позиции, которые особенно красиво смотрятся в салонном lounge-меню.',badgeSignature:'signature',badgeNew:'new',badgeHit:'hit',badgeChoice:'guest choice',oneTitle:'Vanilla Latte',oneText:'Нежная кофейная классика с мягкой ванильной нотой и premium-подачей.',twoTitle:'Strawberry Rose',twoText:'Лёгкий освежающий лимонад, который красиво выглядит на фото и в сторис.',threeTitle:'Sea Buckthorn Ginger',threeText:'Тёплый чай с уютным вкусом — особенно хорош в прохладный день.',fourTitle:'Matcha Cheesecake',fourText:'Стильный десерт для lounge-зоны: выглядит дорого и дополняет атмосферу салона.'},
    catalog:{eyebrow:'AURUM LOUNGE MENU',title:'Выберите напитки и перекусы',text:'Сделали меню более премиальным: с красивыми фото, вкусными названиями и заметными бейджами hit / new / signature.',noteTitle:'Salon service',noteText:'Можно использовать как сайт-меню для зоны ожидания, coffee bar или небольшого beauty lounge.'},
    cart:{eyebrow:'КОРЗИНА',title:'Ваш заказ',total:'Итого',checkout:'Оформить заказ',empty:'Корзина пока пустая. Добавьте напиток или перекус.'},
    checkout:{eyebrow:'ОФОРМЛЕНИЕ',title:'Оформить заказ',text:'Заказ сохранится в админ-панели вместе с остальными обращениями.',placeholder:'Столик, время, пожелания',submit:'Отправить заказ'},
    forms:{name:'Имя',phone:'Телефон',comment:'Комментарий'},
    toast:{add:'Добавлено в корзину.',empty:'Сначала добавьте позиции в корзину.',order:'Заказ сохранён.'},
    add:'Добавить', all:'Все', volume:'объём', priceFrom:'от',
    badges:{hit:'Хит',new:'New',signature:'Signature',choice:'Выбор гостей'}
  },
  kz: {
    nav:{home:'Басты бет',masters:'Шеберлер',pricing:'Бағалар',shop:'Дүкен',menu:'Мәзір',account:'Кабинет'},
    hero:{eyebrow:'AURUM LOUNGE',title:'Кофе, лимонад, шай және жеңіл тіскебасарлары бар <span>әдемі lounge-мәзір</span>',text:'Салон үшін бұл қымбат әрі жинақы көрінеді: клиент сусын не жеңіл тіскебасар таңдап, бәрін бөлек себетке қоса алады.',cardOneTitle:'Salon coffee bar',cardOneText:'Күту кезінде, процедурадан кейін немесе takeaway форматында кофе.',cardOneLabel:'fresh roast',cardTwoTitle:'Signature lemonades',cardTwoText:'Жазғы мәзірге классика, strawberry rose және citrus mint.',cardTwoLabel:'iced drinks'},
    buttons:{choose:'Мәзірді қарау',book:'Жазылу'},
    highlights:{oneTitle:'Coffee',oneText:'Эспрессо, американо, капучино және латте әдемі ұсынылады.',twoTitle:'Lemonades & Tea',twoText:'Lounge-аймаққа арналған сергітетін лимонадтар мен шайлар.',threeTitle:'Snacks',threeText:'Круассан, десерт және жеңіл тіскебасарларға бір батырмамен тапсырыс беруге болады.'},
    stats:{coffee:'кофе позициялары',teaLemon:'шай және лимонад',snacks:'тіскебасарлар'},
    featured:{eyebrow:'SIGNATURE PICKS',title:'Қонақтардың сүйікті позициялары',text:'Салондағы lounge-мәзірде ерекше әдемі көрінетін ең фотогеник әрі дәмді позициялар.',badgeSignature:'signature',badgeNew:'new',badgeHit:'hit',badgeChoice:'guest choice',oneTitle:'Vanilla Latte',oneText:'Жұмсақ ваниль реңкі бар нәзік кофе классикасы және premium-ұсыныс.',twoTitle:'Strawberry Rose',twoText:'Фото мен стористе әдемі көрінетін жеңіл сергітетін лимонад.',threeTitle:'Sea Buckthorn Ginger',threeText:'Жайлы дәмі бар жылы шай — салқын күнге өте жақсы.',fourTitle:'Matcha Cheesecake',fourText:'Lounge-аймаққа арналған стильді десерт: қымбат көрінеді және салон атмосферасын толықтырады.'},
    catalog:{eyebrow:'AURUM LOUNGE MENU',title:'Сусындар мен тіскебасарларды таңдаңыз',text:'Мәзірді одан да премиалды еттік: әдемі фотолар, дәмді атаулар және hit / new / signature бейдждері бар.',noteTitle:'Salon service',noteText:'Күту аймағына, coffee bar-ға немесе шағын beauty lounge-қа арналған сайт-мәзір ретінде қолдануға болады.'},
    cart:{eyebrow:'СЕБЕТ',title:'Тапсырысыңыз',total:'Барлығы',checkout:'Тапсырыс беру',empty:'Себет бос. Сусын не тіскебасар қосыңыз.'},
    checkout:{eyebrow:'РӘСІМДЕУ',title:'Тапсырыс беру',text:'Тапсырыс админ-панельде басқа өтінімдермен бірге сақталады.',placeholder:'Үстел, уақыт, тілектер',submit:'Тапсырыс жіберу'},
    forms:{name:'Аты',phone:'Телефон',comment:'Түсініктеме'},
    toast:{add:'Себетке қосылды.',empty:'Алдымен себетке позиция қосыңыз.',order:'Тапсырыс сақталды.'},
    add:'Қосу', all:'Барлығы', volume:'көлемі', priceFrom:'бастап',
    badges:{hit:'Хит',new:'New',signature:'Signature',choice:'Қонақ таңдауы'}
  },
  en: {
    nav:{home:'Home',masters:'Masters',pricing:'Pricing',shop:'Shop',menu:'Menu',account:'Account'},
    hero:{eyebrow:'AURUM LOUNGE',title:'A beautiful lounge menu <span>with coffee, lemonades, tea and snacks</span>',text:'This looks premium for a salon: the client can choose a drink or a light snack right on the website and add everything to a dedicated cart.',cardOneTitle:'Salon coffee bar',cardOneText:'Coffee for waiting time, after a treatment or as takeaway.',cardOneLabel:'fresh roast',cardTwoTitle:'Signature lemonades',cardTwoText:'Classic, strawberry rose and citrus mint for a fresh seasonal menu.',cardTwoLabel:'iced drinks'},
    buttons:{choose:'View menu',book:'Book now'},
    highlights:{oneTitle:'Coffee',oneText:'Espresso, americano, cappuccino and latte presented in a clean premium way.',twoTitle:'Lemonades & Tea',twoText:'Refreshing lemonades and tea positions for the salon lounge area.',threeTitle:'Snacks',threeText:'Croissants, desserts and light snacks can be ordered in one click.'},
    stats:{coffee:'coffee drinks',teaLemon:'tea & lemonades',snacks:'snacks'},
    featured:{eyebrow:'SIGNATURE PICKS',title:'Guest favorites',text:'The most photogenic and tasty items that look especially strong in a salon lounge menu.',badgeSignature:'signature',badgeNew:'new',badgeHit:'hit',badgeChoice:'guest choice',oneTitle:'Vanilla Latte',oneText:'A soft coffee classic with a gentle vanilla note and premium presentation.',twoTitle:'Strawberry Rose',twoText:'A light refreshing lemonade that looks beautiful in photos and stories.',threeTitle:'Sea Buckthorn Ginger',threeText:'A warm tea with a cozy taste — especially good on a cool day.',fourTitle:'Matcha Cheesecake',fourText:'A stylish dessert for the lounge area that looks premium and completes the salon atmosphere.'},
    catalog:{eyebrow:'AURUM LOUNGE MENU',title:'Choose drinks and snacks',text:'The menu is now more premium: beautiful photos, tastier naming, and visible hit / new / signature badges.',noteTitle:'Salon service',noteText:'It can work as a web menu for the waiting zone, a coffee bar, or a small beauty lounge.'},
    cart:{eyebrow:'CART',title:'Your order',total:'Total',checkout:'Checkout',empty:'The cart is empty. Add a drink or snack.'},
    checkout:{eyebrow:'CHECKOUT',title:'Place order',text:'The order will be saved in the admin panel together with other requests.',placeholder:'Table, time, notes',submit:'Send order'},
    forms:{name:'Name',phone:'Phone',comment:'Comment'},
    toast:{add:'Added to cart.',empty:'Add items to the cart first.',order:'Order saved.'},
    add:'Add', all:'All', volume:'volume', priceFrom:'from',
    badges:{hit:'Hit',new:'New',signature:'Signature',choice:'Guest choice'}
  }
};

const items = {
  ru:[
    {id:'espresso',cat:'Кофе',img:'assets/menu/coffee-photo.png',tag:'single origin',badge:'hit',title:'Espresso',desc:'Классический эспрессо для бодрого старта или после процедуры.',price:1700, volume:'30 мл'},
    {id:'americano',cat:'Кофе',img:'assets/menu/coffee-photo.png',tag:'soft roast',badge:'choice',title:'Americano',desc:'Мягкий американо с комфортной подачей для lounge-зоны.',price:1900, volume:'250 мл'},
    {id:'cappuccino',cat:'Кофе',img:'assets/menu/coffee-photo.png',tag:'milk foam',badge:'hit',title:'Cappuccino',desc:'Нежный капучино с плотной молочной пеной.',price:2400, volume:'280 мл'},
    {id:'latte',cat:'Кофе',img:'assets/menu/coffee-photo.png',tag:'signature',badge:'signature',title:'Vanilla Latte',desc:'Мягкий латте с ванильной ноткой и красивой подачей.',price:2600, volume:'320 мл'},
    {id:'classicLemon',cat:'Лимонады',img:'assets/menu/lemonade-photo.png',tag:'fresh citrus',badge:'choice',title:'Classic Lemonade',desc:'Освежающий лимонад с ярким цитрусовым вкусом.',price:2300, volume:'350 мл'},
    {id:'berryLemon',cat:'Лимонады',img:'assets/menu/lemonade-photo.png',tag:'berry sparkle',badge:'new',title:'Strawberry Rose',desc:'Ягодный лимонад с клубникой и лёгкой розовой нотой.',price:2600, volume:'350 мл'},
    {id:'mintLemon',cat:'Лимонады',img:'assets/menu/lemonade-photo.png',tag:'mint tonic',badge:'hit',title:'Citrus Mint',desc:'Холодный лимонад с лаймом, лимоном и мятой.',price:2500, volume:'350 мл'},
    {id:'jasmineTea',cat:'Чай',img:'assets/menu/tea-photo.png',tag:'green tea',badge:'choice',title:'Jasmine Green Tea',desc:'Лёгкий жасминовый зелёный чай в чайнике.',price:2200, volume:'400 мл'},
    {id:'gingerTea',cat:'Чай',img:'assets/menu/tea-photo.png',tag:'warming',badge:'hit',title:'Sea Buckthorn Ginger',desc:'Согревающий чай с облепихой и имбирём.',price:2500, volume:'400 мл'},
    {id:'chamomileTea',cat:'Чай',img:'assets/menu/tea-photo.png',tag:'calm blend',badge:'new',title:'Chamomile Vanilla',desc:'Спокойный ромашковый чай с мягкой ванильной нотой.',price:2300, volume:'400 мл'},
    {id:'croissant',cat:'Перекусы',img:'assets/menu/snacks-photo.png',tag:'butter bakery',badge:'hit',title:'Butter Croissant',desc:'Свежий круассан к кофе или чаю.',price:1800, volume:'1 шт'},
    {id:'cookie',cat:'Перекусы',img:'assets/menu/snacks-photo.png',tag:'protein bite',badge:'choice',title:'Protein Cookie',desc:'Сытное печенье для быстрого перекуса без тяжести.',price:1600, volume:'1 шт'},
    {id:'fruitcup',cat:'Перекусы',img:'assets/menu/snacks-photo.png',tag:'yogurt parfait',badge:'new',title:'Berry Yogurt Cup',desc:'Стаканчик с йогуртом, гранолой и ягодами.',price:2400, volume:'180 г'},
    {id:'cheesecake',cat:'Перекусы',img:'assets/menu/snacks-photo.png',tag:'dessert',badge:'signature',title:'Matcha Cheesecake',desc:'Небольшой десерт для красивой salon-lounge подачи.',price:2800, volume:'1 порция'}
  ],
  kz:[
    {id:'espresso',cat:'Кофе',img:'assets/menu/coffee-photo.png',tag:'single origin',badge:'hit',title:'Espresso',desc:'Сергек бастауға немесе процедурадан кейін ішуге арналған классикалық эспрессо.',price:1700, volume:'30 мл'},
    {id:'americano',cat:'Кофе',img:'assets/menu/coffee-photo.png',tag:'soft roast',badge:'choice',title:'Americano',desc:'Lounge-аймаққа лайық жұмсақ американо.',price:1900, volume:'250 мл'},
    {id:'cappuccino',cat:'Кофе',img:'assets/menu/coffee-photo.png',tag:'milk foam',badge:'hit',title:'Cappuccino',desc:'Қою сүт көбігі бар нәзік капучино.',price:2400, volume:'280 мл'},
    {id:'latte',cat:'Кофе',img:'assets/menu/coffee-photo.png',tag:'signature',badge:'signature',title:'Vanilla Latte',desc:'Ваниль реңкі бар жұмсақ латте және әдемі ұсыныс.',price:2600, volume:'320 мл'},
    {id:'classicLemon',cat:'Лимонадтар',img:'assets/menu/lemonade-photo.png',tag:'fresh citrus',badge:'choice',title:'Classic Lemonade',desc:'Айқын цитрусты дәмі бар сергітетін лимонад.',price:2300, volume:'350 мл'},
    {id:'berryLemon',cat:'Лимонадтар',img:'assets/menu/lemonade-photo.png',tag:'berry sparkle',badge:'new',title:'Strawberry Rose',desc:'Құлпынай мен раушан реңкі бар жидек лимонады.',price:2600, volume:'350 мл'},
    {id:'mintLemon',cat:'Лимонадтар',img:'assets/menu/lemonade-photo.png',tag:'mint tonic',badge:'hit',title:'Citrus Mint',desc:'Лайм, лимон және жалбыз қосылған салқын лимонад.',price:2500, volume:'350 мл'},
    {id:'jasmineTea',cat:'Шай',img:'assets/menu/tea-photo.png',tag:'green tea',badge:'choice',title:'Jasmine Green Tea',desc:'Шәйнекте ұсынылатын жеңіл жасминді жасыл шай.',price:2200, volume:'400 мл'},
    {id:'gingerTea',cat:'Шай',img:'assets/menu/tea-photo.png',tag:'warming',badge:'hit',title:'Sea Buckthorn Ginger',desc:'Шырғанақ пен зімбір қосылған жылы шай.',price:2500, volume:'400 мл'},
    {id:'chamomileTea',cat:'Шай',img:'assets/menu/tea-photo.png',tag:'calm blend',badge:'new',title:'Chamomile Vanilla',desc:'Жұмсақ ваниль реңкі бар тыныштандыратын түймедақ шайы.',price:2300, volume:'400 мл'},
    {id:'croissant',cat:'Тіскебасарлар',img:'assets/menu/snacks-photo.png',tag:'butter bakery',badge:'hit',title:'Butter Croissant',desc:'Кофе не шайға арналған жаңа круассан.',price:1800, volume:'1 дана'},
    {id:'cookie',cat:'Тіскебасарлар',img:'assets/menu/snacks-photo.png',tag:'protein bite',badge:'choice',title:'Protein Cookie',desc:'Жылдам тіскебасарға арналған тойымды печенье.',price:1600, volume:'1 дана'},
    {id:'fruitcup',cat:'Тіскебасарлар',img:'assets/menu/snacks-photo.png',tag:'yogurt parfait',badge:'new',title:'Berry Yogurt Cup',desc:'Йогурт, гранола және жидектері бар стакан.',price:2400, volume:'180 г'},
    {id:'cheesecake',cat:'Тіскебасарлар',img:'assets/menu/snacks-photo.png',tag:'dessert',badge:'signature',title:'Matcha Cheesecake',desc:'Salon-lounge форматына сай шағын десерт.',price:2800, volume:'1 порция'}
  ],
  en:[
    {id:'espresso',cat:'Coffee',img:'assets/menu/coffee-photo.png',tag:'single origin',badge:'hit',title:'Espresso',desc:'A classic espresso for a strong start or an after-treatment ritual.',price:1700, volume:'30 ml'},
    {id:'americano',cat:'Coffee',img:'assets/menu/coffee-photo.png',tag:'soft roast',badge:'choice',title:'Americano',desc:'A smooth americano designed for the lounge area.',price:1900, volume:'250 ml'},
    {id:'cappuccino',cat:'Coffee',img:'assets/menu/coffee-photo.png',tag:'milk foam',badge:'hit',title:'Cappuccino',desc:'A creamy cappuccino with rich milk foam.',price:2400, volume:'280 ml'},
    {id:'latte',cat:'Coffee',img:'assets/menu/coffee-photo.png',tag:'signature',badge:'signature',title:'Vanilla Latte',desc:'A soft latte with a light vanilla note and premium presentation.',price:2600, volume:'320 ml'},
    {id:'classicLemon',cat:'Lemonades',img:'assets/menu/lemonade-photo.png',tag:'fresh citrus',badge:'choice',title:'Classic Lemonade',desc:'A refreshing lemonade with bright citrus character.',price:2300, volume:'350 ml'},
    {id:'berryLemon',cat:'Lemonades',img:'assets/menu/lemonade-photo.png',tag:'berry sparkle',badge:'new',title:'Strawberry Rose',desc:'A berry lemonade with strawberry and a light rose touch.',price:2600, volume:'350 ml'},
    {id:'mintLemon',cat:'Lemonades',img:'assets/menu/lemonade-photo.png',tag:'mint tonic',badge:'hit',title:'Citrus Mint',desc:'An iced lemonade with lime, lemon and mint.',price:2500, volume:'350 ml'},
    {id:'jasmineTea',cat:'Tea',img:'assets/menu/tea-photo.png',tag:'green tea',badge:'choice',title:'Jasmine Green Tea',desc:'A light jasmine green tea served in a teapot.',price:2200, volume:'400 ml'},
    {id:'gingerTea',cat:'Tea',img:'assets/menu/tea-photo.png',tag:'warming',badge:'hit',title:'Sea Buckthorn Ginger',desc:'A warming tea with sea buckthorn and ginger.',price:2500, volume:'400 ml'},
    {id:'chamomileTea',cat:'Tea',img:'assets/menu/tea-photo.png',tag:'calm blend',badge:'new',title:'Chamomile Vanilla',desc:'A calm chamomile tea with a soft vanilla note.',price:2300, volume:'400 ml'},
    {id:'croissant',cat:'Snacks',img:'assets/menu/snacks-photo.png',tag:'butter bakery',badge:'hit',title:'Butter Croissant',desc:'A fresh croissant to pair with coffee or tea.',price:1800, volume:'1 pc'},
    {id:'cookie',cat:'Snacks',img:'assets/menu/snacks-photo.png',tag:'protein bite',badge:'choice',title:'Protein Cookie',desc:'A filling cookie for a quick snack without heaviness.',price:1600, volume:'1 pc'},
    {id:'fruitcup',cat:'Snacks',img:'assets/menu/snacks-photo.png',tag:'yogurt parfait',badge:'new',title:'Berry Yogurt Cup',desc:'A cup with yogurt, granola and berries.',price:2400, volume:'180 g'},
    {id:'cheesecake',cat:'Snacks',img:'assets/menu/snacks-photo.png',tag:'dessert',badge:'signature',title:'Matcha Cheesecake',desc:'A small signature dessert for a polished salon lounge feel.',price:2800, volume:'1 serving'}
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
  const cats = ['all', ...new Set(items[lang].map(p => p.cat))];
  $('[data-menu-filters]').innerHTML = cats.map(c => `<button class="price-tab ${c === cat ? 'is-active' : ''}" data-cat="${c}">${c === 'all' ? tr().all : c}</button>`).join('');
  $$('[data-cat]').forEach(b => b.onclick = () => { cat = b.dataset.cat; renderItems(); });
}

function badgeLabel(name){ return tr().badges?.[name] || name; }

function renderItems() {
  renderFilters();
  const list = items[lang].filter(p => cat === 'all' || p.cat === cat);
  $('[data-menu-grid]').innerHTML = list.map(p => `
    <article class="product-card product-card--market reveal premium-menu-card">
      <div class="premium-menu-card__media">
        <img src="${p.img}" alt="${p.title}">
        <span class="menu-card__category">${p.cat}</span>
        <span class="premium-badge premium-badge--${p.badge || 'choice'}">${badgeLabel(p.badge || 'choice')}</span>
      </div>
      <div class="product-card__body">
        <div class="premium-meta-row">
          <span class="product-card__tag">${p.tag}</span>
          <span class="premium-volume">${tr().volume}: ${p.volume}</span>
        </div>
        <div class="product-card__head"><h3>${p.title}</h3><span class="product-card__price">${money(p.price)}</span></div>
        <p>${p.desc}</p>
        <button class="gold-btn gold-btn--small" data-add="${p.id}">${tr().add}</button>
      </div>
    </article>`).join('');
  $$('[data-add]').forEach(b => b.onclick = () => add(b.dataset.add));
  observe();
}

function add(id) {
  const p = items[lang].find(x => x.id === id);
  if (!p) return;
  const item = cart.find(x => x.id === id);
  if (item) item.qty++;
  else cart.push({ id: p.id, title: p.title, price: p.price, qty: 1 });
  write(STORAGE.cart, cart);
  renderCart();
  toast(tr().toast.add);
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
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  write(STORAGE.cart, cart);
  renderCart();
}

function openCheckout() {
  if (!cart.length) { toast(tr().toast.empty); return; }
  $('[data-checkout-modal]').classList.add('is-open');
  document.body.classList.add('no-scroll');
}
function closeModal() { $$('.modal.is-open').forEach(m => m.classList.remove('is-open')); document.body.classList.remove('no-scroll'); }
function toast(m) { const el = $('[data-toast]'); el.textContent = m; el.classList.add('is-visible'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('is-visible'), 2200); }
function observe() {
  if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(x => x.classList.add('is-visible')); return; }
  if (observe.io) observe.io.disconnect();
  observe.io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); }), { threshold: .12 });
  $$('.reveal').forEach(x => observe.io.observe(x));
}

document.addEventListener('DOMContentLoaded', () => {
  apply();
  renderItems();
  renderCart();
  observe();

  $('[data-nav-toggle]')?.addEventListener('click', () => $('[data-nav]').classList.toggle('is-open'));
  $$('[data-lang]').forEach(b => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem(STORAGE.lang, lang); cat = 'all'; apply(); renderItems(); renderCart(); });
  $$('[data-scroll-cart]').forEach(b => b.onclick = () => document.querySelector('#cart').scrollIntoView({ behavior: 'smooth' }));
  $('[data-scroll-products]')?.addEventListener('click', () => document.querySelector('#products').scrollIntoView({ behavior: 'smooth' }));
  $('[data-open-checkout]').onclick = openCheckout;
  $$('[data-close-modal]').forEach(b => b.onclick = closeModal);
  $('[data-checkout-form]').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target), orders = read(STORAGE.orders, []);
    orders.unshift({ name: f.get('name'), phone: f.get('phone'), comment: f.get('comment') || '—', items: cart, total: cart.reduce((s, i) => s + i.price * i.qty, 0), source: 'Aurum Lounge', createdAt: now() });
    write(STORAGE.orders, orders);
    cart = [];
    write(STORAGE.cart, cart);
    renderCart();
    closeModal();
    e.target.reset();
    toast(tr().toast.order);
  };
});
