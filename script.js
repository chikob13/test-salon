const STORAGE = {
  lang: 'aurum_lang_v4',
  bookings: 'aurum_bookings_v4',
  clients: 'aurum_clients_v4',
  subscribers: 'aurum_subscribers_v4',
  orders: 'aurum_orders_v4',
  cart: 'aurum_cart_v4'
};

const t = {
  ru: {
    nav:{concept:'Ваш сайт',services:'Услуги',masters:'Наши мастера',pricing:'Прайс',shop:'Магазин',menu:'Меню',contact:'Контакты'},
    buttons:{account:'Кабинет',book:'Записаться',seeConcept:'Как может выглядеть сайт',bookNow:'Записаться сейчас'},
    hero:{eyebrow:'AURUM BEAUTY STUDIO',title:'Сайт салона, после которого хочется нажать <span>«Записаться»</span>',text:'Премиальная витрина, онлайн-запись, кабинет клиента, страница мастеров, магазин с корзиной и отдельная админ-панель — всё в одном аккуратном интерфейсе.',fact1:'удобно с телефона',fact2:'товары и корзина',fact3:'отдельная панель',floatingLabel:'Хук для клиента',floatingTitle:'Запись за 30 секунд',floatingText:'Клиент не ищет WhatsApp внизу сайта — кнопка всегда рядом.'},
    concept:{eyebrow:'КАК МОЖЕТ ВЫГЛЯДЕТЬ ВАШ САЙТ',title:'Не лендинг «для галочки», а сайт, который выглядит как готовый бренд.',text:'Такой формат подходит салонам, косметологиям, студиям маникюра, SPA, барбершопам и клиникам эстетики. Клиент видит уровень сервиса, выбирает мастера, смотрит прайс, добавляет товары в корзину и быстро оставляет заявку.',pill1:'мультиязычность',pill2:'мобильная версия',pill3:'магазин и корзина',pill4:'страница мастеров',pill5:'админка отдельно',mockTitle:'Премиальный beauty-сайт',mockText:'Услуги, мастера, запись, магазин, акции и клиентская база.',mockCard1:'Онлайн-запись',mockCard2:'Прайс',mockCard3:'Корзина'},
    modules:{eyebrow:'ОТДЕЛЬНЫЕ ВКЛАДКИ',title:'Прайс, маркетплейс и lounge-меню вынесены в отдельные страницы',text:'Так сайт выглядит чище: главная продаёт атмосферу, прайс помогает выбрать услугу, магазин продаёт уходовую косметику, а lounge-меню показывает кофе, лимонады, чай и перекусы.',priceTag:'BEAUTY MENU',priceTitle:'Красивый прайс-лист',priceText:'Услуги сгруппированы по категориям, цены читаются легко, а карточки выглядят как премиальное меню.',shopTag:'BEAUTY MARKET',shopTitle:'Маркетплейс с корзиной',shopText:'Уходовую косметику, сыворотки, кремы и наборы можно добавить в корзину и отправить заказ.',menuTag:'AURUM LOUNGE',menuTitle:'Меню напитков и перекусов',menuText:'Кофе, лимонады, чай и лёгкие перекусы можно красиво показать отдельной страницей с собственной корзиной.',open:'Открыть →'},
    services:{eyebrow:'УСЛУГИ',title:'Понятные услуги, красивые карточки, сильные плюсы',text:'Каждый блок объясняет клиенту не только «что это», но и почему стоит записаться.'},
    specialists:{eyebrow:'МАСТЕРА',title:'Лица команды повышают доверие',text:'На главной показываем короткое превью, а полная команда открывается отдельной красивой страницей.',button:'Открыть страницу мастеров'},
    pricing:{eyebrow:'BEAUTY MENU',title:'Прайс-лист, который не выглядит как таблица из Excel',text:'Цены оформлены как меню услуг: приятно смотреть, легко выбрать, удобно отправить заявку.'},
    shop:{eyebrow:'BEAUTY MARKET',title:'Мини-маркетплейс внутри сайта',text:'Клиент может купить уходовую косметику, сыворотки, кремы, SPF и наборы прямо через корзину сайта. Это создаёт эффект «вау» и даёт дополнительную продажу.'},
    cart:{eyebrow:'КОРЗИНА',title:'Ваш заказ',total:'Итого',checkout:'Оформить заказ',empty:'Корзина пока пустая. Добавьте уходовую косметику или набор.'},
    benefits:{eyebrow:'ПОЧЕМУ ЗАХОЧЕТСЯ ТАКОЙ САЙТ',title:'Он продаёт атмосферу ещё до первого визита.',item1:'Сразу показывает уровень салона и визуальный вкус',item2:'Помогает выбрать услугу без лишних переписок',item3:'Собирает заявки, клиентов, подписчиков и заказы',item4:'Работает как посадочная страница для Instagram, TikTok, 2GIS и рекламы',promoTitle:'Акция для новых клиентов',promoText:'Скидка 15% на первое посещение или подарок при записи — хороший триггер для первой заявки.',promoButton:'Получить предложение'},
    newsletter:{eyebrow:'КЛИЕНТСКАЯ БАЗА',title:'Подписки, акции и повторные продажи',text:'Форма подписки помогает собирать базу клиентов для скидок, напоминаний и сезонных предложений.',placeholder:'Ваш email',button:'Подписаться',note:'В демо-версии подписчики сохраняются в отдельной админ-панели.'},
    contact:{title:'Контакты',addressLabel:'Адрес:',address:'Алматы, пр. Абая 98, 2 этаж',phoneLabel:'Телефон:',hoursLabel:'График:',hours:'ежедневно, 10:00–20:00'},
    footer:{text:'Готовый концепт сайта для beauty-бизнеса: витрина, запись, мастера, магазин, клиентская база и отдельная админ-панель.',admin:'Админ-панель'},
    booking:{eyebrow:'ОНЛАЙН-ЗАПИСЬ',title:'Оставьте заявку',text:'Заявка сохранится в отдельной демо-админке и будет видна в разделе заявок.',agree:'Согласен(на) на обработку персональных данных и получение уведомлений.',submit:'Отправить заявку'},
    forms:{name:'Имя',namePlaceholder:'Ваше имя',phone:'Телефон',service:'Услуга',servicePlaceholder:'Выберите услугу',date:'Дата',comment:'Комментарий',commentPlaceholder:'Удобное время, мастер, пожелания',email:'Email',password:'Пароль'},
    auth:{registerTab:'Регистрация',loginTab:'Вход',eyebrow:'ЛИЧНЫЙ КАБИНЕТ',title:'Создайте клиентский профиль',text:'Профиль нужен для истории заявок, персональных скидок и быстрых повторных записей.',checkbox:'Получать акции, напоминания и персональные предложения.',submit:'Создать профиль',loginEyebrow:'ВХОД',loginTitle:'Войти в демо-кабинет',loginText:'Введите email, который использовали при регистрации в этой демо-версии.',loginButton:'Войти'},
    checkout:{eyebrow:'ОФОРМЛЕНИЕ',title:'Оформить заказ',text:'Заказ сохранится в отдельной демо-админке.',commentPlaceholder:'Адрес, время, пожелания',submit:'Отправить заказ'},
    alts:{hero:'Премиальный салон красоты',promo:'Премиальный макияж'},
    toast:{booking:'Заявка сохранена.',register:'Профиль создан. Добро пожаловать.',login:'Вы вошли в демо-кабинет.',notFound:'Клиент с таким email не найден.',sub:'Подписка сохранена.',cart:'Добавлено в корзину.',order:'Заказ сохранён.'},
    labels:{add:'Добавить',from:'от',duration:'длительность',all:'Все'}
  },
  kz: {
    nav:{concept:'Сайтыңыз',services:'Қызметтер',masters:'Біздің шеберлер',pricing:'Бағалар',shop:'Дүкен',menu:'Мәзір',contact:'Байланыс'},
    buttons:{account:'Кабинет',book:'Жазылу',seeConcept:'Сайт үлгісін көру',bookNow:'Қазір жазылу'},
    hero:{eyebrow:'AURUM BEAUTY STUDIO',title:'Клиент бірден <span>«Жазылу»</span> батырмасын басқысы келетін сайт',text:'Премиум витрина, онлайн-жазылу, клиент кабинеті, шеберлер беті, себеті бар дүкен және бөлек әкімші панелі — бәрі бір ыңғайлы интерфейсте.',fact1:'телефонға ыңғайлы',fact2:'тауарлар мен себет',fact3:'бөлек панель',floatingLabel:'Клиентке хук',floatingTitle:'30 секундта жазылу',floatingText:'Клиент WhatsApp іздемейді — батырма әрқашан қолжетімді.'},
    concept:{eyebrow:'САЙТЫҢЫЗ ҚАЛАЙ КӨРІНУІ МҮМКІН',title:'Жай ғана лендинг емес, дайын бренд сияқты көрінетін сайт.',text:'Бұл формат салондарға, косметологияға, маникюр студияларына, SPA, барбершоптарға және эстетика клиникаларына сай келеді. Клиент сервис деңгейін көріп, шеберді таңдап, прайсты қарап, тауарды себетке қосып, тез өтінім қалдырады.',pill1:'көптілділік',pill2:'мобильді нұсқа',pill3:'дүкен және себет',pill4:'шеберлер беті',pill5:'админка бөлек',mockTitle:'Премиум beauty-сайт',mockText:'Қызметтер, шеберлер, жазылу, дүкен, акциялар және клиент базасы.',mockCard1:'Онлайн-жазылу',mockCard2:'Баға',mockCard3:'Себет'},
    modules:{eyebrow:'БӨЛЕК БЕТТЕР',title:'Баға, маркетплейс және lounge-мәзір бөлек беттерге шығарылды',text:'Сайт таза көрінеді: басты бет атмосфераны сатады, прайс қызмет таңдауға көмектеседі, дүкен күтім косметикасын сатады, ал lounge-мәзір кофе, лимонад, шай және жеңіл ас ұсынады.',priceTag:'BEAUTY MENU',priceTitle:'Әдемі прайс',priceText:'Қызметтер санаттарға бөлінген, бағалар оңай оқылады, карточкалар премиум мәзір сияқты көрінеді.',shopTag:'BEAUTY MARKET',shopTitle:'Себеті бар маркетплейс',shopText:'Күтім косметикасын, сарысуларды, кремдерді және жинақтарды себетке қосып, тапсырыс жіберуге болады.',menuTag:'AURUM LOUNGE',menuTitle:'Сусындар мен тіскебасар мәзірі',menuText:'Кофе, лимонад, шай және жеңіл тіскебасарларды жеке бетте өз себетімен әдемі көрсетуге болады.',open:'Ашу →'},
    services:{eyebrow:'ҚЫЗМЕТТЕР',title:'Түсінікті қызметтер, әдемі карталар, нақты артықшылықтар',text:'Әр блок клиентке қызметтің не екенін және неге жазылу керек екенін түсіндіреді.'},
    specialists:{eyebrow:'ШЕБЕРЛЕР',title:'Команда тұлғалары сенімді арттырады',text:'Басты бетте қысқаша таныстыру, толық команда бөлек әдемі бетте ашылады.',button:'Шеберлер бетін ашу'},
    pricing:{eyebrow:'BEAUTY MENU',title:'Excel кестесіне ұқсамайтын прайс',text:'Бағалар әдемі қызмет мәзірі ретінде берілген: көру жағымды, таңдау жеңіл.'},
    shop:{eyebrow:'BEAUTY MARKET',title:'Сайт ішіндегі мини-маркетплейс',text:'Клиент күтім косметикасын, сарысуларды, кремдерді, SPF және жинақтарды сайт себеті арқылы сатып ала алады. Бұл әсер береді және қосымша сатылым ашады.'},
    cart:{eyebrow:'СЕБЕТ',title:'Тапсырысыңыз',total:'Барлығы',checkout:'Тапсырыс беру',empty:'Себет бос. Күтім косметикасын немесе жинақ қосыңыз.'},
    benefits:{eyebrow:'НЕГЕ ОСЫНДАЙ САЙТ ҚАЛАЙДЫ',title:'Ол бірінші келуден бұрын атмосфераны сатады.',item1:'Салон деңгейін және визуалдық талғамды бірден көрсетеді',item2:'Қызмет таңдауға артық хат алмасусыз көмектеседі',item3:'Өтінім, клиент, жазылушы және тапсырыс жинайды',item4:'Instagram, TikTok, 2GIS және жарнамаға қону беті ретінде жұмыс істейді',promoTitle:'Жаңа клиенттерге акция',promoText:'Алғашқы келуге 15% жеңілдік немесе сыйлық — алғашқы өтінімге жақсы триггер.',promoButton:'Ұсыныс алу'},
    newsletter:{eyebrow:'КЛИЕНТ БАЗАСЫ',title:'Жазылым, акция және қайталама сатылым',text:'Жазылым формасы жеңілдіктер, еске салулар және маусымдық ұсыныстар үшін клиент базасын жинайды.',placeholder:'Email енгізіңіз',button:'Жазылу',note:'Демо-нұсқада жазылушылар бөлек админ-панельде сақталады.'},
    contact:{title:'Байланыс',addressLabel:'Мекенжай:',address:'Алматы, Абай даңғылы 98, 2-қабат',phoneLabel:'Телефон:',hoursLabel:'Кесте:',hours:'күн сайын, 10:00–20:00'},
    footer:{text:'Beauty-бизнеске арналған дайын сайт концепті: витрина, жазылу, шеберлер, дүкен, клиент базасы және бөлек админ-панель.',admin:'Админ-панель'},
    booking:{eyebrow:'ОНЛАЙН-ЖАЗЫЛУ',title:'Өтінім қалдырыңыз',text:'Өтінім бөлек демо-админкада сақталады.',agree:'Дербес деректерді өңдеуге және хабарламалар алуға келісемін.',submit:'Өтінімді жіберу'},
    forms:{name:'Аты',namePlaceholder:'Атыңыз',phone:'Телефон',service:'Қызмет',servicePlaceholder:'Қызметті таңдаңыз',date:'Күні',comment:'Түсініктеме',commentPlaceholder:'Ыңғайлы уақыт, шебер, тілектер',email:'Email',password:'Пароль'},
    auth:{registerTab:'Тіркелу',loginTab:'Кіру',eyebrow:'ЖЕКЕ КАБИНЕТ',title:'Клиент профилін жасаңыз',text:'Профиль өтінім тарихы, жеке жеңілдіктер және жылдам қайта жазылу үшін қажет.',checkbox:'Акциялар, еске салулар және жеке ұсыныстар алу.',submit:'Профиль жасау',loginEyebrow:'КІРУ',loginTitle:'Демо-кабинетке кіру',loginText:'Тіркелген email енгізіңіз.',loginButton:'Кіру'},
    checkout:{eyebrow:'РӘСІМДЕУ',title:'Тапсырыс беру',text:'Тапсырыс бөлек демо-админкада сақталады.',commentPlaceholder:'Мекенжай, уақыт, тілектер',submit:'Тапсырысты жіберу'},
    alts:{hero:'Премиум сұлулық салоны',promo:'Премиум макияж'},toast:{booking:'Өтінім сақталды.',register:'Профиль жасалды.',login:'Демо-кабинетке кірдіңіз.',notFound:'Бұл email бойынша клиент табылмады.',sub:'Жазылым сақталды.',cart:'Себетке қосылды.',order:'Тапсырыс сақталды.'},labels:{add:'Қосу',from:'бастап',duration:'ұзақтығы',all:'Барлығы'}
  },
  en: {
    nav:{concept:'Your Site',services:'Services',masters:'Our Masters',pricing:'Pricing',shop:'Shop',menu:'Menu',contact:'Contact'},buttons:{account:'Account',book:'Book Now',seeConcept:'See website concept',bookNow:'Book now'},
    hero:{eyebrow:'AURUM BEAUTY STUDIO',title:'A salon website that makes clients click <span>“Book Now”</span>',text:'Premium storefront, online booking, client account, masters page, shopping cart and a separate admin panel — all inside one polished interface.',fact1:'mobile-friendly',fact2:'products and cart',fact3:'separate panel',floatingLabel:'Client hook',floatingTitle:'Booking in 30 seconds',floatingText:'The client does not search for WhatsApp — the button is always nearby.'},
    concept:{eyebrow:'WHAT YOUR WEBSITE COULD LOOK LIKE',title:'Not a basic landing page, but a website that feels like a finished brand.',text:'This format fits salons, cosmetology clinics, nail studios, SPA, barbershops and aesthetic clinics. The client sees service level, chooses a master, checks pricing, adds products to cart and quickly leaves a request.',pill1:'multilingual',pill2:'mobile version',pill3:'shop and cart',pill4:'masters page',pill5:'separate admin',mockTitle:'Premium beauty website',mockText:'Services, masters, booking, shop, offers and client base.',mockCard1:'Online booking',mockCard2:'Pricing',mockCard3:'Cart'},
    services:{eyebrow:'SERVICES',title:'Clear services, beautiful cards, strong benefits',text:'Each block explains what the service is and why the client should book.'},specialists:{eyebrow:'MASTERS',title:'Team faces build trust',text:'The homepage shows a short preview, while the full team opens on a separate beautiful page.',button:'Open masters page'},pricing:{eyebrow:'BEAUTY MENU',title:'A price list that does not look like an Excel table',text:'Prices are presented as a service menu: pleasant to view, easy to choose, simple to request.'},shop:{eyebrow:'BEAUTY MARKET',title:'A mini marketplace inside the website',text:'The client can buy skincare, serums, creams and care sets directly from the website cart. It creates a wow-effect and adds extra revenue.'},cart:{eyebrow:'CART',title:'Your order',total:'Total',checkout:'Checkout',empty:'Your cart is empty. Add a skincare product or care set.'},benefits:{eyebrow:'WHY CLIENTS WANT THIS SITE',title:'It sells the atmosphere before the first visit.',item1:'Immediately shows salon level and visual taste',item2:'Helps choose a service without extra messaging',item3:'Collects requests, clients, subscribers and orders',item4:'Works as a landing page for Instagram, TikTok, 2GIS and ads',promoTitle:'Offer for new clients',promoText:'15% off the first visit or a booking gift — a strong trigger for the first request.',promoButton:'Claim offer'},newsletter:{eyebrow:'CLIENT BASE',title:'Subscriptions, offers and repeat sales',text:'The subscription form helps collect a client base for discounts, reminders and seasonal offers.',placeholder:'Your email',button:'Subscribe',note:'In this demo, subscribers are saved inside the separate admin panel.'},contact:{title:'Contact',addressLabel:'Address:',address:'Almaty, Abay Ave. 98, 2nd floor',phoneLabel:'Phone:',hoursLabel:'Hours:',hours:'daily, 10:00–20:00'},footer:{text:'Ready concept for a beauty business: storefront, booking, masters, shop, client base and separate admin panel.',admin:'Admin Panel'},booking:{eyebrow:'ONLINE BOOKING',title:'Leave a request',text:'The request will be saved in the separate demo admin panel.',agree:'I agree to personal data processing and notifications.',submit:'Submit request'},forms:{name:'Name',namePlaceholder:'Your name',phone:'Phone',service:'Service',servicePlaceholder:'Choose service',date:'Date',comment:'Comment',commentPlaceholder:'Preferred time, master, notes',email:'Email',password:'Password'},auth:{registerTab:'Register',loginTab:'Login',eyebrow:'CLIENT ACCOUNT',title:'Create a client profile',text:'The profile is used for request history, personal discounts and quick repeat bookings.',checkbox:'Receive offers, reminders and personal deals.',submit:'Create profile',loginEyebrow:'LOGIN',loginTitle:'Enter demo account',loginText:'Enter the email used in this demo registration.',loginButton:'Login'},checkout:{eyebrow:'CHECKOUT',title:'Place order',text:'The order will be saved in the separate demo admin panel.',commentPlaceholder:'Address, time, notes',submit:'Send order'},alts:{hero:'Premium beauty salon',promo:'Premium makeup'},toast:{booking:'Request saved.',register:'Profile created.',login:'You entered the demo account.',notFound:'No client found with this email.',sub:'Subscription saved.',cart:'Added to cart.',order:'Order saved.'},labels:{add:'Add',from:'from',duration:'duration',all:'All'}
  }
};

const data = {
  "ru": {
    "services": [
      {
        "img": "assets/service-skin.jpg",
        "title": "Уход за лицом",
        "price": "от 18 000 ₸",
        "duration": "75–90 мин",
        "desc": "Диагностика кожи, очищение, маска и финишный уход под конкретный тип кожи. Без перегруженного текста — клиент сразу понимает результат.",
        "pros": [
          "свежий тон кожи",
          "подбор под клиента",
          "понятно для первого визита"
        ]
      },
      {
        "img": "assets/service-hair.jpg",
        "title": "Стрижка и укладка",
        "price": "от 12 000 ₸",
        "duration": "60–120 мин",
        "desc": "Форма, укладка и рекомендации по домашнему уходу, чтобы образ выглядел завершённо не только в салоне.",
        "pros": [
          "видимый результат сразу",
          "можно выбрать мастера",
          "подходит для фото и встреч"
        ]
      },
      {
        "img": "assets/service-nails.jpg",
        "title": "Маникюр и покрытие",
        "price": "от 11 000 ₸",
        "duration": "90–120 мин",
        "desc": "Чистая обработка, выравнивание и стойкое покрытие. Карточка сразу показывает уровень аккуратности.",
        "pros": [
          "чистая подача",
          "стойкое покрытие",
          "нюд или яркий дизайн"
        ]
      },
      {
        "img": "assets/service-lash.jpg",
        "title": "Брови и ресницы",
        "price": "от 7 000 ₸",
        "duration": "40–75 мин",
        "desc": "Форма, окрашивание и ламинирование с натуральным эффектом, без визуального перегруза.",
        "pros": [
          "естественный эффект",
          "быстрая процедура",
          "подчёркивает взгляд"
        ]
      }
    ],
    "specialists": [
      {
        "img": "assets/master-1.jpg",
        "name": "Динара Абилова",
        "role": "Косметолог-эстетист",
        "text": "Уход за лицом, чистка, восстановление кожи."
      },
      {
        "img": "assets/master-4.jpg",
        "name": "Алина Ким",
        "role": "Визажист и nail-мастер",
        "text": "Образы, макияж, маникюр и съёмочная подача."
      },
      {
        "img": "assets/master-5.jpg",
        "name": "Камила Омарова",
        "role": "Топ-стилист по волосам",
        "text": "Стрижки, укладки, цвет и уход за длиной."
      },
      {
        "img": "assets/master-6.jpg",
        "name": "Назерке Тлеубек",
        "role": "Spa-эстетист",
        "text": "Мягкий сервис и уходовые ритуалы."
      }
    ],
    "prices": [
      {
        "cat": "Уход",
        "title": "Signature Facial",
        "value": "18 000 ₸",
        "desc": "Очищение, маска, массаж и финишный уход.",
        "tags": [
          "75 мин",
          "лицо",
          "сияние"
        ]
      },
      {
        "cat": "Уход",
        "title": "Premium Spa Ritual",
        "value": "28 000 ₸",
        "desc": "Глубокий уход с расслабляющим spa-протоколом.",
        "tags": [
          "90 мин",
          "релакс",
          "премиум"
        ]
      },
      {
        "cat": "Волосы",
        "title": "Стрижка + укладка",
        "value": "12 000 ₸",
        "desc": "Форма, лёгкая укладка и рекомендации.",
        "tags": [
          "60 мин",
          "волосы",
          "образ"
        ]
      },
      {
        "cat": "Волосы",
        "title": "Вечерняя укладка",
        "value": "16 000 ₸",
        "desc": "Гладкие волны, объём или собранный образ.",
        "tags": [
          "event",
          "фото",
          "стиль"
        ]
      },
      {
        "cat": "Nail",
        "title": "Маникюр + покрытие",
        "value": "11 000 ₸",
        "desc": "Аппаратный маникюр, выравнивание и гель-лак.",
        "tags": [
          "90 мин",
          "стойко",
          "nude"
        ]
      },
      {
        "cat": "Makeup",
        "title": "Вечерний макияж",
        "value": "20 000 ₸",
        "desc": "Готовый образ для мероприятия или фотосессии.",
        "tags": [
          "60 мин",
          "makeup",
          "glow"
        ]
      }
    ],
    "products": [
      {
        "id": "cleanser",
        "img": "assets/products/cleansing-gel.svg",
        "title": "Aurum Cleansing Gel",
        "price": 7900,
        "tag": "очищение",
        "desc": "Мягкий гель для ежедневного очищения без ощущения стянутости."
      },
      {
        "id": "serum",
        "img": "assets/products/vitamin-serum.svg",
        "title": "Vitamin C Glow Serum",
        "price": 14500,
        "tag": "сияние",
        "desc": "Сыворотка для ровного тона и свежего визуального эффекта кожи."
      },
      {
        "id": "cream",
        "img": "assets/products/barrier-cream.svg",
        "title": "Barrier Repair Cream",
        "price": 12900,
        "tag": "барьер",
        "desc": "Крем для восстановления защитного барьера и мягкости кожи."
      },
      {
        "id": "spf",
        "img": "assets/products/spf-veil.svg",
        "title": "SPF 50 Daily Veil",
        "price": 11200,
        "tag": "spf",
        "desc": "Лёгкая дневная защита, которая не утяжеляет макияж."
      },
      {
        "id": "patches",
        "img": "assets/products/eye-patches.svg",
        "title": "Hydrogel Eye Patches",
        "price": 9800,
        "tag": "eyes",
        "desc": "Патчи для зоны вокруг глаз перед выходом или съёмкой."
      },
      {
        "id": "hairmask",
        "img": "assets/products/hair-mask.svg",
        "title": "Silk Hair Repair Mask",
        "price": 11900,
        "tag": "hair",
        "desc": "Маска для мягкости, блеска и ухода за длиной после салона."
      }
    ]
  },
  "kz": {
    "services": [
      {
        "img": "assets/service-skin.jpg",
        "title": "Бет күтімі",
        "price": "18 000 ₸ бастап",
        "duration": "75–90 мин",
        "desc": "Теріні анықтау, тазалау, маска және тері түріне сай қорытынды күтім. Клиент нәтижені бірден түсінеді.",
        "pros": [
          "тері түсі балғын",
          "клиентке сай таңдау",
          "алғашқы визитке түсінікті"
        ]
      },
      {
        "img": "assets/service-hair.jpg",
        "title": "Шаш қию және сәндеу",
        "price": "12 000 ₸ бастап",
        "duration": "60–120 мин",
        "desc": "Пішін, сәндеу және үй күтіміне кеңес. Образ салоннан кейін де жинақы көрінеді.",
        "pros": [
          "нәтиже бірден көрінеді",
          "шебер таңдауға болады",
          "фото мен кездесуге сай"
        ]
      },
      {
        "img": "assets/service-nails.jpg",
        "title": "Маникюр және жабын",
        "price": "11 000 ₸ бастап",
        "duration": "90–120 мин",
        "desc": "Таза өңдеу, тегістеу және ұзаққа шыдамды жабын. Карточка ұқыптылық деңгейін бірден көрсетеді.",
        "pros": [
          "таза көрініс",
          "төзімді жабын",
          "nude немесе ашық дизайн"
        ]
      },
      {
        "img": "assets/service-lash.jpg",
        "title": "Қас және кірпік",
        "price": "7 000 ₸ бастап",
        "duration": "40–75 мин",
        "desc": "Табиғи әсер беретін пішін, бояу және ламинация. Артық визуалды жүктеме жоқ.",
        "pros": [
          "табиғи әсер",
          "жылдам рәсім",
          "көзқарасты айқындайды"
        ]
      }
    ],
    "specialists": [
      {
        "img": "assets/master-1.jpg",
        "name": "Динара Әбілова",
        "role": "Косметолог-эстетист",
        "text": "Бет күтімі, тазалау және теріні қалпына келтіру."
      },
      {
        "img": "assets/master-4.jpg",
        "name": "Алина Ким",
        "role": "Визажист және nail-шебер",
        "text": "Образ, макияж, маникюр және түсірілімге дайын стиль."
      },
      {
        "img": "assets/master-5.jpg",
        "name": "Камила Омарова",
        "role": "Топ шаш стилисті",
        "text": "Шаш қию, сәндеу, түс және ұзындық күтімі."
      },
      {
        "img": "assets/master-6.jpg",
        "name": "Назерке Тілеубек",
        "role": "Spa-эстетист",
        "text": "Жұмсақ сервис және күтім ритуалдары."
      }
    ],
    "prices": [
      {
        "cat": "Күтім",
        "title": "Signature Facial",
        "value": "18 000 ₸",
        "desc": "Тазалау, маска, массаж және қорытынды күтім.",
        "tags": [
          "75 мин",
          "бет",
          "жарқыл"
        ]
      },
      {
        "cat": "Күтім",
        "title": "Premium Spa Ritual",
        "value": "28 000 ₸",
        "desc": "Босаңсытатын spa-протоколы бар терең күтім.",
        "tags": [
          "90 мин",
          "релакс",
          "премиум"
        ]
      },
      {
        "cat": "Шаш",
        "title": "Шаш қию + сәндеу",
        "value": "12 000 ₸",
        "desc": "Пішін, жеңіл сәндеу және ұсыныстар.",
        "tags": [
          "60 мин",
          "шаш",
          "образ"
        ]
      },
      {
        "cat": "Шаш",
        "title": "Кешкі сәндеу",
        "value": "16 000 ₸",
        "desc": "Жұмсақ толқын, көлем немесе жиналған образ.",
        "tags": [
          "event",
          "фото",
          "стиль"
        ]
      },
      {
        "cat": "Nail",
        "title": "Маникюр + жабын",
        "value": "11 000 ₸",
        "desc": "Аппараттық маникюр, тегістеу және гель-лак.",
        "tags": [
          "90 мин",
          "төзімді",
          "nude"
        ]
      },
      {
        "cat": "Makeup",
        "title": "Кешкі макияж",
        "value": "20 000 ₸",
        "desc": "Іс-шара немесе фотосессияға дайын образ.",
        "tags": [
          "60 мин",
          "makeup",
          "glow"
        ]
      }
    ],
    "products": [
      {
        "id": "cleanser",
        "img": "assets/products/cleansing-gel.svg",
        "title": "Aurum Cleansing Gel",
        "price": 7900,
        "tag": "тазалау",
        "desc": "Күнделікті жұмсақ тазалауға арналған, теріні тартпайтын гель."
      },
      {
        "id": "serum",
        "img": "assets/products/vitamin-serum.svg",
        "title": "Vitamin C Glow Serum",
        "price": 14500,
        "tag": "жарқыл",
        "desc": "Тері реңін біркелкі әрі балғын көрсетуге арналған сарысу."
      },
      {
        "id": "cream",
        "img": "assets/products/barrier-cream.svg",
        "title": "Barrier Repair Cream",
        "price": 12900,
        "tag": "барьер",
        "desc": "Терінің қорғаныс қабатын қалпына келтіріп, жұмсартады."
      },
      {
        "id": "spf",
        "img": "assets/products/spf-veil.svg",
        "title": "SPF 50 Daily Veil",
        "price": 11200,
        "tag": "spf",
        "desc": "Макияжды ауырлатпайтын жеңіл күндізгі қорғаныс."
      },
      {
        "id": "patches",
        "img": "assets/products/eye-patches.svg",
        "title": "Hydrogel Eye Patches",
        "price": 9800,
        "tag": "eyes",
        "desc": "Шығу немесе түсірілім алдында көз айналасына арналған патчтар."
      },
      {
        "id": "hairmask",
        "img": "assets/products/hair-mask.svg",
        "title": "Silk Hair Repair Mask",
        "price": 11900,
        "tag": "hair",
        "desc": "Салоннан кейін шаш ұзындығына жұмсақтық пен жылтыр беретін маска."
      }
    ]
  },
  "en": {
    "services": [
      {
        "img": "assets/service-skin.jpg",
        "title": "Facial care",
        "price": "from 18,000 ₸",
        "duration": "75–90 min",
        "desc": "Skin check, cleansing, mask and finishing care matched to the skin type. The result is clear without overloaded copy.",
        "pros": [
          "fresh skin tone",
          "personal selection",
          "clear for first visit"
        ]
      },
      {
        "img": "assets/service-hair.jpg",
        "title": "Haircut and styling",
        "price": "from 12,000 ₸",
        "duration": "60–120 min",
        "desc": "Shape, styling and home-care advice so the final look stays polished after the salon visit.",
        "pros": [
          "instant visible result",
          "master selection",
          "fits photos and meetings"
        ]
      },
      {
        "img": "assets/service-nails.jpg",
        "title": "Manicure and coating",
        "price": "from 11,000 ₸",
        "duration": "90–120 min",
        "desc": "Clean processing, leveling and long-lasting coating. The card immediately communicates neatness.",
        "pros": [
          "clean finish",
          "long-lasting coating",
          "nude or bright design"
        ]
      },
      {
        "img": "assets/service-lash.jpg",
        "title": "Brows and lashes",
        "price": "from 7,000 ₸",
        "duration": "40–75 min",
        "desc": "Shape, tinting and lamination with a natural effect and no visual overload.",
        "pros": [
          "natural effect",
          "fast procedure",
          "opens the eyes"
        ]
      }
    ],
    "specialists": [
      {
        "img": "assets/master-1.jpg",
        "name": "Dinara Abilova",
        "role": "Cosmetologist & Esthetician",
        "text": "Facial care, cleansing and skin recovery."
      },
      {
        "img": "assets/master-4.jpg",
        "name": "Alina Kim",
        "role": "Makeup and nail artist",
        "text": "Looks, makeup, manicure and shoot-ready styling."
      },
      {
        "img": "assets/master-5.jpg",
        "name": "Kamila Omarova",
        "role": "Top hair stylist",
        "text": "Haircuts, styling, color and length care."
      },
      {
        "img": "assets/master-6.jpg",
        "name": "Nazerke Tleubek",
        "role": "Spa esthetician",
        "text": "Soft service and care rituals."
      }
    ],
    "prices": [
      {
        "cat": "Care",
        "title": "Signature Facial",
        "value": "18,000 ₸",
        "desc": "Cleansing, mask, massage and finishing care.",
        "tags": [
          "75 min",
          "face",
          "glow"
        ]
      },
      {
        "cat": "Care",
        "title": "Premium Spa Ritual",
        "value": "28,000 ₸",
        "desc": "Deep care with a relaxing spa protocol.",
        "tags": [
          "90 min",
          "relax",
          "premium"
        ]
      },
      {
        "cat": "Hair",
        "title": "Haircut + Styling",
        "value": "12,000 ₸",
        "desc": "Shape, light styling and recommendations.",
        "tags": [
          "60 min",
          "hair",
          "look"
        ]
      },
      {
        "cat": "Hair",
        "title": "Evening Styling",
        "value": "16,000 ₸",
        "desc": "Smooth waves, volume or a collected look.",
        "tags": [
          "event",
          "photo",
          "style"
        ]
      },
      {
        "cat": "Nail",
        "title": "Manicure + Coating",
        "value": "11,000 ₸",
        "desc": "Hardware manicure, leveling and gel polish.",
        "tags": [
          "90 min",
          "lasting",
          "nude"
        ]
      },
      {
        "cat": "Makeup",
        "title": "Evening Makeup",
        "value": "20,000 ₸",
        "desc": "A complete look for an event or photoshoot.",
        "tags": [
          "60 min",
          "makeup",
          "glow"
        ]
      }
    ],
    "products": [
      {
        "id": "cleanser",
        "img": "assets/products/cleansing-gel.svg",
        "title": "Aurum Cleansing Gel",
        "price": 7900,
        "tag": "cleanse",
        "desc": "A soft daily cleanser that leaves skin comfortable, not tight."
      },
      {
        "id": "serum",
        "img": "assets/products/vitamin-serum.svg",
        "title": "Vitamin C Glow Serum",
        "price": 14500,
        "tag": "glow",
        "desc": "A serum for a smoother tone and a fresh visual skin effect."
      },
      {
        "id": "cream",
        "img": "assets/products/barrier-cream.svg",
        "title": "Barrier Repair Cream",
        "price": 12900,
        "tag": "barrier",
        "desc": "Cream for restoring the skin barrier and keeping skin soft."
      },
      {
        "id": "spf",
        "img": "assets/products/spf-veil.svg",
        "title": "SPF 50 Daily Veil",
        "price": 11200,
        "tag": "spf",
        "desc": "Light daily protection that does not weigh down makeup."
      },
      {
        "id": "patches",
        "img": "assets/products/eye-patches.svg",
        "title": "Hydrogel Eye Patches",
        "price": 9800,
        "tag": "eyes",
        "desc": "Eye-area patches for a fresh look before going out or shooting."
      },
      {
        "id": "hairmask",
        "img": "assets/products/hair-mask.svg",
        "title": "Silk Hair Repair Mask",
        "price": 11900,
        "tag": "hair",
        "desc": "Mask for softness, shine and length care after the salon."
      }
    ]
  }
};

let state = {lang: localStorage.getItem(STORAGE.lang)||'ru', priceCat:'all', cart: read(STORAGE.cart, [])};
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}function write(k,v){localStorage.setItem(k,JSON.stringify(v))}function path(o,p){return p.split('.').reduce((a,k)=>a?.[k],o)}function money(n){return new Intl.NumberFormat('ru-RU').format(n)+' ₸'}
function seed(){if(!localStorage.getItem(STORAGE.bookings))write(STORAGE.bookings,[{name:'Салтанат',phone:'+7 701 555 12 21',service:'Маникюр и покрытие',date:'2026-06-28',comment:'После 18:00',createdAt:now()}]);if(!localStorage.getItem(STORAGE.clients))write(STORAGE.clients,[{name:'Айдана Ермек',email:'aidana@mail.kz',phone:'+7 700 445 22 11',subscribed:true,createdAt:now()}]);if(!localStorage.getItem(STORAGE.subscribers))write(STORAGE.subscribers,[{email:'hello@client.com',createdAt:now()}]);if(!localStorage.getItem(STORAGE.orders))write(STORAGE.orders,[])}
function now(){const d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`}
function tr(){return t[state.lang]}
function applyText(){document.documentElement.lang=state.lang;$$('[data-i18n]').forEach(el=>{const v=path(tr(),el.dataset.i18n);if(typeof v==='string')el.textContent=v});$$('[data-i18n-html]').forEach(el=>{const v=path(tr(),el.dataset.i18nHtml);if(typeof v==='string')el.innerHTML=v});$$('[data-i18n-placeholder]').forEach(el=>{const v=path(tr(),el.dataset.i18nPlaceholder);if(typeof v==='string')el.placeholder=v});$$('[data-i18n-alt]').forEach(el=>{const v=path(tr(),el.dataset.i18nAlt);if(typeof v==='string')el.alt=v});$$('[data-lang]').forEach(btn=>btn.classList.toggle('is-active',btn.dataset.lang===state.lang))}
function renderServices(){const list=$('[data-service-list]');list.innerHTML=data[state.lang].services.map((s,i)=>`<article class="service-card reveal"><div class="service-card__media"><img src="${s.img}" alt="${s.title}"></div><div class="service-card__body"><div class="service-card__title-row"><div><p class="eyebrow">AURUM SERVICE</p><h3>${s.title}</h3></div><span class="service-card__price">${s.price}</span></div><p class="service-card__desc">${s.desc}</p><div class="service-card__meta">${s.pros.map(x=>`<span class="service-chip">${x}</span>`).join('')}</div><div class="service-card__footer"><span class="service-card__duration">${tr().labels.duration}: ${s.duration}</span><button class="gold-btn gold-btn--small" type="button" data-book-service="${s.title}">${tr().buttons.book}</button></div></div></article>`).join('');fillServices();observe();$$('[data-book-service]').forEach(b=>b.onclick=()=>openBooking(b.dataset.bookService))}
function renderSpecialists(){const grid=$('[data-specialist-grid]');grid.innerHTML=data[state.lang].specialists.map(m=>`<article class="specialist-card reveal"><img src="${m.img}" alt="${m.name}"><div class="specialist-card__body"><h3>${m.name}</h3><p><b>${m.role}</b></p><p>${m.text}</p></div></article>`).join('');observe()}
function renderPrices(){const tabs=$('[data-pricing-tabs]'), grid=$('[data-pricing-grid]');if(!tabs||!grid)return;const cats=['all',...new Set(data[state.lang].prices.map(p=>p.cat))];tabs.innerHTML=cats.map(c=>`<button class="price-tab ${c===state.priceCat?'is-active':''}" data-cat="${c}">${c==='all'?tr().labels.all:c}</button>`).join('');const items=data[state.lang].prices.filter(p=>state.priceCat==='all'||p.cat===state.priceCat);grid.innerHTML=items.map(p=>`<article class="price-card reveal"><div class="price-card__top"><h3>${p.title}</h3><span class="price-card__value">${p.value}</span></div><p class="price-card__description">${p.desc}</p><div class="price-card__tags">${p.tags.map(tag=>`<span>${tag}</span>`).join('')}</div></article>`).join('');$$('[data-cat]').forEach(btn=>btn.onclick=()=>{state.priceCat=btn.dataset.cat;renderPrices()});observe()}
function renderProducts(){const grid=$('[data-product-grid]');if(!grid)return;grid.innerHTML=data[state.lang].products.map(p=>`<article class="product-card reveal"><img src="${p.img}" alt="${p.title}"><div class="product-card__body"><span class="product-card__tag">${p.tag}</span><div class="product-card__head"><h3>${p.title}</h3><span class="product-card__price">${money(p.price)}</span></div><p>${p.desc}</p><button class="gold-btn gold-btn--small" data-add-cart="${p.id}">${tr().labels.add}</button></div></article>`).join('');$$('[data-add-cart]').forEach(b=>b.onclick=()=>addCart(b.dataset.addCart));observe()}
function fillServices(){const sel=$('[data-service-select]');if(!sel)return;sel.innerHTML=`<option value="">${tr().forms.servicePlaceholder}</option>`+data[state.lang].services.map(s=>`<option value="${s.title}">${s.title}</option>`).join('')}
function addCart(id){const p=data[state.lang].products.find(x=>x.id===id);const item=state.cart.find(x=>x.id===id);if(item)item.qty++;else state.cart.push({id:p.id,title:p.title,price:p.price,qty:1});write(STORAGE.cart,state.cart);renderCart();toast(tr().toast.cart)}
function renderCart(){const box=$('[data-cart-items]'), count=$('[data-cart-count]'), total=$('[data-cart-total]'), f=$('[data-floating-count]');if(!box||!count||!total)return;let qty=state.cart.reduce((s,i)=>s+i.qty,0), sum=state.cart.reduce((s,i)=>s+i.qty*i.price,0);count.textContent=qty;if(f)f.textContent=qty;total.textContent=money(sum);if(!state.cart.length){box.innerHTML=`<p class="cart-empty">${tr().cart.empty}</p>`;return}box.innerHTML=state.cart.map(i=>`<div class="cart-item"><div><strong>${i.title}</strong><small>${money(i.price)} × ${i.qty}</small></div><div class="cart-actions"><button data-cart-minus="${i.id}">−</button><button data-cart-plus="${i.id}">+</button></div></div>`).join('');$$('[data-cart-minus]').forEach(b=>b.onclick=()=>changeQty(b.dataset.cartMinus,-1));$$('[data-cart-plus]').forEach(b=>b.onclick=()=>changeQty(b.dataset.cartPlus,1))}
function changeQty(id,d){const item=state.cart.find(x=>x.id===id);if(!item)return;item.qty+=d;if(item.qty<=0)state.cart=state.cart.filter(x=>x.id!==id);write(STORAGE.cart,state.cart);renderCart()}
function openBooking(service=''){openModal('[data-booking-modal]');if(service)$('[data-service-select]').value=service}
function openModal(s){const m=$(s);if(!m)return;m.classList.add('is-open');document.body.classList.add('no-scroll')}function closeModal(){ $$('.modal.is-open').forEach(m=>m.classList.remove('is-open'));document.body.classList.remove('no-scroll') }
function toast(msg){const el=$('[data-toast]');el.textContent=msg;el.classList.add('is-visible');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('is-visible'),2400)}
function handleForms(){
  const bookingForm=$('[data-booking-form]');if(bookingForm)bookingForm.onsubmit=e=>{e.preventDefault();const f=new FormData(e.target), arr=read(STORAGE.bookings,[]);arr.unshift({name:f.get('name'),phone:f.get('phone'),service:f.get('service'),date:f.get('date'),comment:f.get('comment')||'—',createdAt:now()});write(STORAGE.bookings,arr);e.target.reset();fillServices();closeModal();toast(tr().toast.booking)};
  const regForm=$('[data-register-form]');if(regForm)regForm.onsubmit=e=>{e.preventDefault();const f=new FormData(e.target), clients=read(STORAGE.clients,[]), subs=read(STORAGE.subscribers,[]);const c={name:f.get('name'),email:f.get('email'),phone:f.get('phone'),subscribed:!!f.get('subscribed'),createdAt:now()};clients.unshift(c);write(STORAGE.clients,clients);if(c.subscribed){subs.unshift({email:c.email,createdAt:now()});write(STORAGE.subscribers,[...new Map(subs.map(s=>[s.email,s])).values()])}showClient(c);e.target.reset();toast(tr().toast.register)};
  const loginForm=$('[data-login-form]');if(loginForm)loginForm.onsubmit=e=>{e.preventDefault();const email=new FormData(e.target).get('email'), c=read(STORAGE.clients,[]).find(x=>x.email===email);if(!c){toast(tr().toast.notFound);return}showClient(c);toast(tr().toast.login)};
  const newsletterForm=$('[data-newsletter-form]');if(newsletterForm)newsletterForm.onsubmit=e=>{e.preventDefault();const email=new FormData(e.target).get('email'), subs=read(STORAGE.subscribers,[]);subs.unshift({email,createdAt:now()});write(STORAGE.subscribers,[...new Map(subs.map(s=>[s.email,s])).values()]);e.target.reset();toast(tr().toast.sub)};
  const checkoutForm=$('[data-checkout-form]');if(checkoutForm)checkoutForm.onsubmit=e=>{e.preventDefault();if(!state.cart.length){toast(tr().cart.empty);return}const f=new FormData(e.target), orders=read(STORAGE.orders,[]);orders.unshift({name:f.get('name'),phone:f.get('phone'),comment:f.get('comment')||'—',items:state.cart,total:state.cart.reduce((s,i)=>s+i.price*i.qty,0),createdAt:now()});write(STORAGE.orders,orders);state.cart=[];write(STORAGE.cart,state.cart);renderCart();e.target.reset();closeModal();toast(tr().toast.order)};
}
function showClient(c){const el=$('[data-client-result]');el.innerHTML=`<strong>${c.name}</strong><br>${c.email}<br>${c.phone}<br><small>${c.subscribed?'AURUM15 · promo active':'Profile created'}</small>`;el.classList.add('is-visible')}
function authTabs(){$$('[data-auth-tab]').forEach(btn=>btn.onclick=()=>{$$('[data-auth-tab]').forEach(b=>b.classList.remove('is-active'));$$('[data-auth-view]').forEach(v=>v.classList.remove('is-active'));btn.classList.add('is-active');$(`[data-auth-view="${btn.dataset.authTab}"]`).classList.add('is-active')})}
function observe(){if(!('IntersectionObserver' in window)){$$('.reveal').forEach(x=>x.classList.add('is-visible'));return}if(observe.io)observe.io.disconnect();observe.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('is-visible')}),{threshold:.12});$$('.reveal').forEach(x=>observe.io.observe(x))}
function init(){seed();applyText();renderServices();renderSpecialists();renderPrices();renderProducts();renderCart();handleForms();authTabs();observe();const navToggle=$('[data-nav-toggle]');if(navToggle)navToggle.onclick=()=> $('[data-nav]').classList.toggle('is-open');$$('[data-lang]').forEach(b=>b.onclick=()=>{state.lang=b.dataset.lang;localStorage.setItem(STORAGE.lang,state.lang);applyText();renderServices();renderSpecialists();renderPrices();renderProducts();renderCart()});$$('[data-open-booking]').forEach(b=>b.onclick=()=>openBooking());$$('[data-open-auth]').forEach(b=>b.onclick=()=>openModal('[data-auth-modal]'));$$('[data-close-modal]').forEach(b=>b.onclick=closeModal);const openCheckout=$('[data-open-checkout]');if(openCheckout)openCheckout.onclick=()=>openModal('[data-checkout-modal]');const scrollShop=$('[data-scroll-shop]');if(scrollShop)scrollShop.onclick=()=>document.querySelector('#shop')?.scrollIntoView({behavior:'smooth'});window.onkeydown=e=>{if(e.key==='Escape')closeModal()};$$('.magnetic-card').forEach(card=>card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`rotateY(${x*5}deg) rotateX(${-y*5}deg)`}));$$('.magnetic-card').forEach(card=>card.addEventListener('mouseleave',()=>card.style.transform=''))}
document.addEventListener('DOMContentLoaded',init);
