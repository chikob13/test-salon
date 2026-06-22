const STORAGE={lang:'aurum_lang_v4'};
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const copy={
 ru:{nav:{home:'Главная',masters:'Мастера',pricing:'Прайс',shop:'Магазин',menu:'Меню',account:'Кабинет'},buttons:{book:'Записаться',shop:'Открыть магазин'},hero:{eyebrow:'BEAUTY MENU',title:'Прайс, который хочется <span>листать как меню премиального салона</span>',text:'Цены разбиты по категориям, карточки аккуратные, текст не перегружен. Девушкам удобно быстро понять услугу, стоимость и записаться.'},footer:{text:'Прайс-лист вынесен отдельно, чтобы главная страница была легче и дороже визуально.'},all:'Все'},
 kz:{nav:{home:'Басты бет',masters:'Шеберлер',pricing:'Бағалар',shop:'Дүкен',menu:'Мәзір',account:'Кабинет'},buttons:{book:'Жазылу',shop:'Дүкенді ашу'},hero:{eyebrow:'BEAUTY MENU',title:'Премиум салон мәзіріндей <span>қарағың келетін прайс</span>',text:'Бағалар санаттарға бөлінген, карточкалар жинақы, мәтін артық емес. Клиент қызметті, бағаны және жазылу жолын тез түсінеді.'},footer:{text:'Прайс бөлек шығарылды, сондықтан басты бет жеңіл әрі қымбат көрінеді.'},all:'Барлығы'},
 en:{nav:{home:'Home',masters:'Masters',pricing:'Pricing',shop:'Shop',menu:'Menu',account:'Account'},buttons:{book:'Book now',shop:'Open shop'},hero:{eyebrow:'BEAUTY MENU',title:'A price list that feels like <span>a premium salon menu</span>',text:'Prices are grouped by category, cards are clean, and the page is easy to scan and book from.'},footer:{text:'The price list is separated so the homepage stays cleaner and more premium.'},all:'All'}
};
const prices={
 ru:[
  {cat:'Уход за лицом',title:'Чистка + уход',value:'18 000 ₸',desc:'Очищение, маска и завершающий уход для свежего сияния кожи.',tags:['75 мин','лицо','уход']},
  {cat:'Уход за лицом',title:'Premium Glow Facial',value:'26 000 ₸',desc:'Премиальный уход с массажем, маской и восстановлением тона.',tags:['90 мин','сияние','premium']},
  {cat:'Волосы',title:'Стрижка + укладка',value:'12 000 ₸',desc:'Форма, лёгкая укладка и рекомендации по домашнему уходу.',tags:['60 мин','образ','волосы']},
  {cat:'Волосы',title:'Укладка на мероприятие',value:'16 000 ₸',desc:'Аккуратная укладка под платье, макияж, свет и формат события.',tags:['event','волны','вечер']},
  {cat:'Nail',title:'Маникюр + покрытие',value:'11 000 ₸',desc:'Аппаратный маникюр, выравнивание и стойкое покрытие.',tags:['90 мин','гель-лак','чисто']},
  {cat:'Nail',title:'Premium Nail Care',value:'15 000 ₸',desc:'Маникюр, уход за кожей рук, покрытие и мягкий spa-финиш.',tags:['spa','руки','premium']},
  {cat:'Брови / ресницы',title:'Коррекция бровей',value:'7 000 ₸',desc:'Форма, окрашивание и мягкая укладка бровей.',tags:['40 мин','брови','форма']},
  {cat:'Брови / ресницы',title:'Ламинирование ресниц',value:'9 000 ₸',desc:'Подкручивание, питание и визуально более открытый взгляд.',tags:['50 мин','ресницы','натурально']},
  {cat:'Макияж',title:'Вечерний макияж',value:'20 000 ₸',desc:'Готовый образ для мероприятий, фотосессий и особых выходов.',tags:['60 мин','makeup','event']},
  {cat:'Макияж',title:'Свадебный образ',value:'35 000 ₸',desc:'Макияж, лёгкая коррекция образа и финальная посадка под камеру.',tags:['bridal','premium','камера']}
 ],
 kz:[
  {cat:'Бет күтімі',title:'Тазалау + күтім',value:'18 000 ₸',desc:'Теріні тазарту, маска және қорытынды күтім.',tags:['75 мин','бет','күтім']},
  {cat:'Бет күтімі',title:'Premium Glow Facial',value:'26 000 ₸',desc:'Массаж, маска және тері реңін қалпына келтіруі бар премиум күтім.',tags:['90 мин','жарқыл','premium']},
  {cat:'Шаш',title:'Шаш қию + сәндеу',value:'12 000 ₸',desc:'Пішін, жеңіл сәндеу және үй күтіміне ұсыныстар.',tags:['60 мин','образ','шаш']},
  {cat:'Шаш',title:'Іс-шараға сәндеу',value:'16 000 ₸',desc:'Көйлек, макияж және оқиға форматына сай ұқыпты сәндеу.',tags:['event','толқын','кеш']},
  {cat:'Nail',title:'Маникюр + жабын',value:'11 000 ₸',desc:'Аппараттық маникюр, тегістеу және ұзаққа шыдамды жабын.',tags:['90 мин','гель-лак','таза']},
  {cat:'Nail',title:'Premium Nail Care',value:'15 000 ₸',desc:'Маникюр, қол күтімі, жабын және жұмсақ spa-финиш.',tags:['spa','қол','premium']},
  {cat:'Қас / кірпік',title:'Қас түзету',value:'7 000 ₸',desc:'Пішін, бояу және қасты жұмсақ сәндеу.',tags:['40 мин','қас','пішін']},
  {cat:'Қас / кірпік',title:'Кірпік ламинациясы',value:'9 000 ₸',desc:'Бұйралау, қоректендіру және көзқарасты ашық көрсету.',tags:['50 мин','кірпік','табиғи']},
  {cat:'Макияж',title:'Кешкі макияж',value:'20 000 ₸',desc:'Іс-шара, фотосессия және ерекше күндерге дайын образ.',tags:['60 мин','makeup','event']},
  {cat:'Макияж',title:'Тойлық образ',value:'35 000 ₸',desc:'Макияж, образды жеңіл түзету және камераға дайын финал.',tags:['bridal','premium','камера']}
 ],
 en:[
  {cat:'Facial care',title:'Cleansing + Care',value:'18,000 ₸',desc:'Cleansing, mask and finishing care for fresh glowing skin.',tags:['75 min','face','care']},
  {cat:'Facial care',title:'Premium Glow Facial',value:'26,000 ₸',desc:'Premium care with massage, mask and tone recovery.',tags:['90 min','glow','premium']},
  {cat:'Hair',title:'Haircut + Styling',value:'12,000 ₸',desc:'Shape, light styling and home care recommendations.',tags:['60 min','look','hair']},
  {cat:'Hair',title:'Event Styling',value:'16,000 ₸',desc:'Clean styling adapted to the dress, makeup and event format.',tags:['event','waves','evening']},
  {cat:'Nail',title:'Manicure + Coating',value:'11,000 ₸',desc:'Hardware manicure, leveling and long-lasting coating.',tags:['90 min','gel polish','clean']},
  {cat:'Nail',title:'Premium Nail Care',value:'15,000 ₸',desc:'Manicure, hand care, coating and soft spa finish.',tags:['spa','hands','premium']},
  {cat:'Brows / lashes',title:'Brow Correction',value:'7,000 ₸',desc:'Shape, tinting and soft brow styling.',tags:['40 min','brows','shape']},
  {cat:'Brows / lashes',title:'Lash Lamination',value:'9,000 ₸',desc:'Curl, nourishment and a naturally open look.',tags:['50 min','lashes','natural']},
  {cat:'Makeup',title:'Evening Makeup',value:'20,000 ₸',desc:'A complete look for events, shoots and special occasions.',tags:['60 min','makeup','event']},
  {cat:'Makeup',title:'Bridal Look',value:'35,000 ₸',desc:'Makeup, light image correction and camera-ready finish.',tags:['bridal','premium','camera']}
 ]
};
let lang=localStorage.getItem(STORAGE.lang)||'ru', cat='all';
function tr(){return copy[lang]} function path(o,p){return p.split('.').reduce((a,k)=>a?.[k],o)}
function apply(){document.documentElement.lang=lang;$$('[data-i18n]').forEach(el=>{const v=path(tr(),el.dataset.i18n);if(typeof v==='string')el.textContent=v});$$('[data-i18n-html]').forEach(el=>{const v=path(tr(),el.dataset.i18nHtml);if(typeof v==='string')el.innerHTML=v});$$('[data-lang]').forEach(b=>b.classList.toggle('is-active',b.dataset.lang===lang))}
function render(){const cats=['all',...new Set(prices[lang].map(p=>p.cat))];$('[data-pricing-tabs]').innerHTML=cats.map(c=>`<button class="price-tab ${c===cat?'is-active':''}" data-cat="${c}">${c==='all'?tr().all:c}</button>`).join('');const items=prices[lang].filter(p=>cat==='all'||p.cat===cat);$('[data-pricing-grid]').innerHTML=items.map(p=>`<article class="price-card price-card--lux reveal"><div class="price-card__top"><div><span class="price-category">${p.cat}</span><h3>${p.title}</h3></div><span class="price-card__value">${p.value}</span></div><p class="price-card__description">${p.desc}</p><div class="price-card__tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div></article>`).join('');$$('[data-cat]').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;render()});observe()}
function observe(){if(!('IntersectionObserver'in window)){$$('.reveal').forEach(x=>x.classList.add('is-visible'));return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('is-visible')}),{threshold:.12});$$('.reveal').forEach(x=>io.observe(x))}
document.addEventListener('DOMContentLoaded',()=>{apply();render();$('[data-nav-toggle]')?.addEventListener('click',()=> $('[data-nav]').classList.toggle('is-open'));$$('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem(STORAGE.lang,lang);cat='all';apply();render()});observe()});
