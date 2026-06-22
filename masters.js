const pageCopy = {
  ru: {
    nav: { about: 'О салоне', services: 'Услуги', masters: 'Наши мастера', pricing: 'Прайс', shop:'Магазин', menu:'Меню', account:'Кабинет', contact: 'Контакты' },
    buttons: { back: 'На главную', book: 'Записаться' },
    hero: { eyebrow: 'КОМАНДА AURUM', title: 'Наши мастера <span>премиальный сервис начинается с сильной команды</span>', text: 'Отдельная страница мастеров делает сайт сильнее: больше доверия, понятнее специализация и выше конверсия в запись.', fact1: 'мастеров в команде', fact2: 'направлений услуг', fact3: 'премиальная подача' },
    section: { eyebrow: 'НАШИ МАСТЕРА', title: 'Команда, которую хочется показать отдельно', text: 'Здесь клиент видит лица, направления, опыт и может быстрее выбрать специалиста под свою задачу.' },
    cta: { eyebrow: 'ГОТОВО К ПРОДАЖЕ', title: 'Отдельная страница мастеров усиливает доверие к бренду', text: 'Такой блок особенно хорошо работает для салонов, клиник, студий массажа и любых beauty-проектов, где важен личный контакт с мастером.', cardTitle: 'Хотите дальше усиливать сайт?', item1: 'добавить реальные отзывы', item2: 'видео-блок про салон', item3: 'онлайн-запись с календарём', item4: 'карточки услуг под каждого мастера' },
    footer: { text: 'Отдельная страница мастеров — часть готовой концепции сайта для beauty-бизнеса.' },
    alts: { master1: 'Портрет мастера салона', master2: 'Портрет мастера салона' },
    card: { exp: 'Опыт', focus: 'Направления', book: 'Записаться к мастеру' }
  },
  kz: {
    nav: { about: 'Салон туралы', services: 'Қызметтер', masters: 'Біздің шеберлер', pricing: 'Бағалар', shop:'Дүкен', menu:'Мәзір', account:'Кабинет', contact: 'Байланыс' },
    buttons: { back: 'Басты бетке', book: 'Жазылу' },
    hero: { eyebrow: 'AURUM КОМАНДАСЫ', title: 'Біздің шеберлер <span>премиум сервис мықты командадан басталады</span>', text: 'Шеберлерге арналған бөлек бет сайтты күшейтеді: сенім артады, мамандану түсінікті болады және жазылу ықтималдығы өседі.', fact1: 'командадағы шебер', fact2: 'қызмет бағыты', fact3: 'премиум ұсыну' },
    section: { eyebrow: 'БІЗДІҢ ШЕБЕРЛЕР', title: 'Бөлек көрсетуге тұрарлық команда', text: 'Бұл жерде клиент тұлғаларды, бағыттарды және тәжірибені көріп, өзіне лайық маманды тезірек таңдайды.' },
    cta: { eyebrow: 'САТУҒА ДАЙЫН', title: 'Шеберлердің бөлек беті брендке сенімді күшейтеді', text: 'Мұндай бет салондар, клиникалар, массаж студиялары және шебермен жеке байланыс маңызды beauty-жобалар үшін жақсы жұмыс істейді.', cardTitle: 'Сайтты одан әрі күшейткім келеді?', item1: 'нақты пікірлер қосу', item2: 'салон туралы видео-блок', item3: 'күнтізбесі бар онлайн-жазылу', item4: 'әр шеберге жеке қызмет карталары' },
    footer: { text: 'Шеберлердің жеке беті — beauty-бизнеске арналған дайын сайт концепциясының бір бөлігі.' },
    alts: { master1: 'Салон шеберінің портреті', master2: 'Салон шеберінің портреті' },
    card: { exp: 'Тәжірибе', focus: 'Бағыттар', book: 'Шеберге жазылу' }
  },
  en: {
    nav: { about: 'About', services: 'Services', masters: 'Our Masters', pricing: 'Pricing', shop:'Shop', menu:'Menu', account:'Account', contact: 'Contact' },
    buttons: { back: 'Back Home', book: 'Book Now' },
    hero: { eyebrow: 'AURUM TEAM', title: 'Our Masters <span>premium service begins with a strong team</span>', text: 'A separate masters page makes the website stronger: more trust, clearer specialization and better booking conversion.', fact1: 'masters in team', fact2: 'service directions', fact3: 'premium presentation' },
    section: { eyebrow: 'OUR MASTERS', title: 'A team worth showing separately', text: 'Here clients see faces, specializations and experience, making it easier to choose the right specialist.' },
    cta: { eyebrow: 'READY TO SELL', title: 'A dedicated masters page builds more trust in the brand', text: 'This works especially well for salons, clinics, massage studios and any beauty project where personal connection with the specialist matters.', cardTitle: 'Want to strengthen the site even more?', item1: 'add real reviews', item2: 'add a salon video block', item3: 'add booking with calendar', item4: 'service cards for each master' },
    footer: { text: 'A dedicated masters page is part of this ready beauty business website concept.' },
    alts: { master1: 'Salon master portrait', master2: 'Salon master portrait' },
    card: { exp: 'Experience', focus: 'Specialties', book: 'Book this master' }
  }
};

const masterData = {
  ru: [
    { image: 'assets/master-1.jpg', name: 'Динара Абилова', role: 'Косметолог-эстетист', exp: '8 лет', desc: 'Спокойная, аккуратная подача и сильная экспертиза в уходовых протоколах для кожи лица.', tags: ['уход за лицом', 'чистка', 'восстановление кожи'] },
    { image: 'assets/master-2.jpg', name: 'Айгерим Сарсенова', role: 'Старший косметолог', exp: '10 лет', desc: 'Работает с премиальными уходами, spa-настроением и сервисом, который хочется рекомендовать.', tags: ['spa-уход', 'anti-age', 'сервис'] },
    { image: 'assets/master-3.jpg', name: 'Малика Нургалиева', role: 'Beauty-консультант', exp: '6 лет', desc: 'Отвечает за комфортный клиентский путь, подбор процедур и общее ощущение дорогого сервиса.', tags: ['консультации', 'подбор ухода', 'сервис'] },
    { image: 'assets/master-4.jpg', name: 'Алина Ким', role: 'Визажист и nail-мастер', exp: '7 лет', desc: 'Сильна в вечерних образах, съёмочных макияжах и аккуратной nail-подаче премиального уровня.', tags: ['макияж', 'образы', 'маникюр'] },
    { image: 'assets/master-5.jpg', name: 'Камила Омарова', role: 'Топ-стилист по волосам', exp: '9 лет', desc: 'Работает с формой, цветом и укладкой. Подходит клиентам, которым важен законченный образ.', tags: ['волосы', 'укладки', 'цвет и стиль'] },
    { image: 'assets/master-6.jpg', name: 'Назерке Тлеубек', role: 'Эстетист и spa-мастер', exp: '5 лет', desc: 'Мягкий сервис, деликатная работа и процедуры, которые создают ощущение заботы и чистоты бренда.', tags: ['spa', 'эстетика', 'уходовые ритуалы'] }
  ],
  kz: [
    { image: 'assets/master-1.jpg', name: 'Динара Әбілова', role: 'Косметолог-эстетист', exp: '8 жыл', desc: 'Бет терісіне арналған күтім хаттамаларында мықты тәжірибесі бар, сабырлы әрі ұқыпты маман.', tags: ['бет күтімі', 'тазалау', 'қалпына келтіру'] },
    { image: 'assets/master-2.jpg', name: 'Айгерім Сәрсенова', role: 'Аға косметолог', exp: '10 жыл', desc: 'Премиум күтім, spa-көңіл күйі және ұсынуға тұрарлық сервис қалыптастырады.', tags: ['spa-күтім', 'anti-age', 'сервис'] },
    { image: 'assets/master-3.jpg', name: 'Малика Нұрғалиева', role: 'Beauty-кеңесші', exp: '6 жыл', desc: 'Клиенттің ыңғайлы жолына, процедураны таңдауға және қымбат сервис сезіміне жауап береді.', tags: ['кеңес', 'күтім таңдау', 'сервис'] },
    { image: 'assets/master-4.jpg', name: 'Алина Ким', role: 'Визажист және nail-шебер', exp: '7 жыл', desc: 'Кешкі образдар, түсірілімге арналған макияж және премиум деңгейдегі ұқыпты nail-подача.', tags: ['макияж', 'образ', 'маникюр'] },
    { image: 'assets/master-5.jpg', name: 'Камила Омарова', role: 'Топ шаш стилисті', exp: '9 жыл', desc: 'Пішін, түс және сәндеумен жұмыс істейді. Дайын образ маңызды клиенттерге өте қолайлы.', tags: ['шаш', 'сәндеу', 'түс пен стиль'] },
    { image: 'assets/master-6.jpg', name: 'Назерке Тілеубек', role: 'Эстетист және spa-шебер', exp: '5 жыл', desc: 'Жұмсақ сервис, ұқыпты жұмыс және брендтің тазалығын сездіретін күтім рәсімдері.', tags: ['spa', 'эстетика', 'күтім'] }
  ],
  en: [
    { image: 'assets/master-1.jpg', name: 'Dinara Abilova', role: 'Cosmetologist & Esthetician', exp: '8 years', desc: 'Calm presentation and strong expertise in facial care protocols and client comfort.', tags: ['facial care', 'cleansing', 'skin recovery'] },
    { image: 'assets/master-2.jpg', name: 'Aigerim Sarsenova', role: 'Senior Cosmetologist', exp: '10 years', desc: 'Focused on premium skincare, spa-level atmosphere and service clients want to recommend.', tags: ['spa care', 'anti-age', 'service'] },
    { image: 'assets/master-3.jpg', name: 'Malika Nurgaliyeva', role: 'Beauty Consultant', exp: '6 years', desc: 'Helps build a smooth client journey, procedure selection and a premium service feeling.', tags: ['consulting', 'care selection', 'service'] },
    { image: 'assets/master-4.jpg', name: 'Alina Kim', role: 'Makeup & Nail Artist', exp: '7 years', desc: 'Strong in evening looks, shoot-ready makeup and premium-level nail presentation.', tags: ['makeup', 'looks', 'manicure'] },
    { image: 'assets/master-5.jpg', name: 'Kamila Omarova', role: 'Top Hair Stylist', exp: '9 years', desc: 'Works with shape, color and styling for clients who want a fully finished look.', tags: ['hair', 'styling', 'color & style'] },
    { image: 'assets/master-6.jpg', name: 'Nazerke Tleubek', role: 'Esthetician & Spa Specialist', exp: '5 years', desc: 'Soft service, delicate work and rituals that create a clean premium brand feeling.', tags: ['spa', 'esthetic care', 'rituals'] }
  ]
};

const state = { lang: localStorage.getItem('aurum_lang_v4') || 'ru' };
const qs = (s, p = document) => p.querySelector(s);
const qsa = (s, p = document) => [...p.querySelectorAll(s)];
function getByPath(obj, path) { return path.split('.').reduce((acc, key) => acc?.[key], obj); }

function applyTranslations() {
  document.documentElement.lang = state.lang;
  qsa('[data-i18n]').forEach((el) => {
    const value = getByPath(pageCopy[state.lang], el.dataset.i18n);
    if (typeof value === 'string') el.textContent = value;
  });
  qsa('[data-i18n-html]').forEach((el) => {
    const value = getByPath(pageCopy[state.lang], el.dataset.i18nHtml);
    if (typeof value === 'string') el.innerHTML = value;
  });
  qsa('[data-i18n-alt]').forEach((el) => {
    const value = getByPath(pageCopy[state.lang], el.dataset.i18nAlt);
    if (typeof value === 'string') el.alt = value;
  });
  qsa('[data-lang]').forEach((btn) => btn.classList.toggle('is-active', btn.dataset.lang === state.lang));
}

function renderMasters() {
  const container = qs('[data-master-grid]');
  const tr = pageCopy[state.lang].card;
  container.innerHTML = masterData[state.lang].map((item) => `
    <article class="master-card reveal">
      <img src="${item.image}" alt="${item.name}">
      <div class="master-card__body">
        <div class="master-card__top">
          <div>
            <p class="eyebrow">AURUM TEAM</p>
            <h3>${item.name}</h3>
            <p class="master-card__role">${item.role}</p>
          </div>
          <span class="master-card__exp">${tr.exp}: ${item.exp}</span>
        </div>
        <p class="master-card__desc">${item.desc}</p>
        <div class="master-card__tags">
          ${item.tags.map((tag) => `<span>${tag}</span>`).join('')}
        </div>
        <a class="gold-btn gold-btn--small" href="index.html#contact">${tr.book}</a>
      </div>
    </article>
  `).join('');
  observeReveals();
}

function observeReveals() {
  const items = qsa('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  if (observeReveals.io) observeReveals.io.disconnect();
  observeReveals.io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); });
  }, { threshold: 0.12 });
  items.forEach((item) => observeReveals.io.observe(item));
}

function initNav() {
  const nav = qs('[data-nav]');
  qs('[data-nav-toggle]').addEventListener('click', () => nav.classList.toggle('is-open'));
  qsa('[data-lang]').forEach((btn) => btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    localStorage.setItem('aurum_lang_v4', state.lang);
    applyTranslations();
    renderMasters();
  }));
}

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  renderMasters();
  initNav();
  observeReveals();
});
