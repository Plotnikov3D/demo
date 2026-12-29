/* ==========================================================================
   «СТАНЦИЯ 231» — интерактив одностраничника
   - каталог: табы категорий + модальные карточки услуг
   - конфигуратор охранного комплекса (тёмный «остров»)
   - лайтбокс галереи
   - форма заявки: RU-маска телефона, валидация, отправка
   ========================================================================== */

(function () {
  'use strict';

  /* Точка приёма заявок. Пока пусто — форма работает в демо-режиме
     (показывает подтверждение без сетевого запроса). */
  const LEAD_ENDPOINT = '';

  /* Выбранное направление/комплекс для заявки. Объявлено на верхнем уровне,
     чтобы конфигуратор мог синхронизировать выбор до инициализации формы. */
  let pickedState = null;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  /* ======================================================================
     1. ДАННЫЕ УСЛУГ (контент со старого сайта 2331337.ru, без выдуманных цен)
     ====================================================================== */
  const SERVICES = {
    complex: {
      tag: 'Охрана', title: 'Охранный комплекс', img: 'img/photo_17.jpg',
      lead: 'Охранный комплекс — это не одна сигнализация, а набор независимых устройств, каждое из которых решает свою задачу.',
      text: [
        '«Лучший охранный комплекс — правильный набор противоугонных устройств, не связанных между собой. У каждого устройства своё предназначение» — так формулирует подход автор центра Алексей.',
        'Сигнализация отвечает за оповещение и блокировку дверей и двигателя, иммобилайзер — за «хитрую» труднодоступную блокировку, замок капота защищает подкапотное пространство, защита ЭБУ и перенос разъёма OBD закрывают точки подключения, GPS-маяк сообщает местоположение.'
      ],
      facts: [
        'Состав комплекса подбирается под задачу и класс автомобиля',
        'Скрытная установка: блоки вне доступа, проводка под капотом — в гофре',
        'Смета согласуется до начала работ'
      ],
      select: 'Охранный комплекс',
      cta: 'Собрать комплекс в подборщике',
      action: 'configurator'
    },

    alarm: {
      tag: 'Охрана', title: 'Установка автосигнализаций', img: 'img/photo_02.jpg',
      lead: 'Автомобильная сигнализация — первый этап в создании охранного комплекса. StarLine: диалоговый код брелоков, GSM-управление, гарантия 3 года.',
      text: [
        'Сигнализация предназначена для подачи световых, звуковых и дистанционных сигналов тревоги. Концевые выключатели дверей, капота и багажника, датчики удара по кузову и стеклу, наклона и движения фиксируют попытку проникновения.',
        'Сервисные функции: центральный замок, стеклоподъёмники, зеркала, автозапуск (при соответствующем подключении). Двусторонняя связь и GSM позволяют получать оповещения и управлять охраной со смартфона.'
      ],
      facts: [
        'Официальный представитель StarLine с апреля 2009 года',
        'Инженеры Федеральной службы поддержки StarLine в Челябинске',
        'Диалоговый код брелоков — защита от перехвата',
        'Гарантия на оборудование StarLine — 3 года',
        'Скрытная установка: штатная матерчатая изолента, блок вне доступа, проводка под капотом в гофре'
      ],
      select: 'Установка автосигнализации'
    },

    immobilizer: {
      tag: 'Охрана', title: 'Установка иммобилайзеров', img: 'img/photo_20.jpg',
      lead: 'Иммобилайзер нужен для более «хитрой» и труднодоступной блокировки двигателя.',
      text: [
        'Это отдельное устройство, не связанное с сигнализацией: даже если злоумышленник обойдёт один рубеж, второй останется независимым.',
        'Работает в составе охранного комплекса — место размещения и способ блокировки подбираем так, чтобы устройство было трудно найти и отключить.'
      ],
      facts: [
        'Независимое устройство в составе комплекса',
        'Скрытное размещение блока',
        'Сочетается с сигнализацией StarLine, замком капота и защитой ЭБУ'
      ],
      select: 'Иммобилайзер'
    },

    hoodlock: {
      tag: 'Охрана', title: 'Замок капота', img: 'img/photo_21.jpg',
      lead: 'Замок капота блокирует доступ в подкапотное пространство и защищает ключевые элементы охраны.',
      text: [
        'Замок капота защищает сирену автосигнализации, иммобилайзер, аккумулятор, ЭБУ двигателя и диагностический разъём — всё, что злоумышленник пытается обесточить или отключить в первую очередь.',
        'В апреле 2014 года мы представили «авторский» замок капота — собственную проработку механизма.'
      ],
      facts: [
        'Защищает сирену, иммобилайзер, АКБ, ЭБУ и разъём OBD',
        'Механический рубеж, не зависящий от электроники',
        '«Авторский» замок капота — с 2014 года'
      ],
      select: 'Замок капота'
    },

    gearlock: {
      tag: 'Охрана', title: 'Замок КПП', img: 'img/photo_22.jpg',
      lead: 'Механическая блокировка коробки передач — дополнительный рубеж на пути угона.',
      text: [
        'Замок КПП блокирует управление коробкой передач: автомобиль нельзя перевести в режим движения, даже если электронные рубежи обойдены.',
        'Устанавливается в составе охранного комплекса — для премиальных автомобилей и как самостоятельный механический рубеж.'
      ],
      facts: [
        'Механическая защита, независимая от электроники',
        'Работает в связке с сигнализацией и иммобилайзером',
        'Подбирается под модель автомобиля'
      ],
      select: 'Замок КПП'
    },

    ecu: {
      tag: 'Охрана', title: 'Защита ЭБУ «Сейф» и блок сертификации Toyota', img: 'img/photo_23.jpg',
      lead: 'Защита ЭБУ не позволит подготовленному злоумышленнику заменить электронный блок управления двигателем на собственный.',
      text: [
        'В «своём» блоке управления не нужен штатный иммобилайзер ключа — поэтому замена ЭБУ часто используется при угоне. Защита «Сейф» закрывает эту возможность.',
        'Отдельно защищаем блок сертификации Toyota — ещё один элемент, который учитывается при построении комплекса.'
      ],
      facts: [
        'Не даёт заменить ЭБУ на «свой» блок без штатного иммобилайзера',
        'Отдельно — блок сертификации Toyota',
        'Работает в связке с замком капота и переносом OBD'
      ],
      select: 'Защита ЭБУ / блок сертификации Toyota'
    },

    gps: {
      tag: 'Охрана', title: 'GPS-маяк', img: 'img/photo_15.jpg',
      lead: 'Автономное устройство с GPS и GSM: в заданный промежуток времени сообщает координаты автомобиля SMS-сообщением.',
      text: [
        'GPS-маяк работает независимо от сигнализации и питания автомобиля. Даже если машину увезли, маяк продолжает сообщать местоположение.',
        'Настраиваем периодичность отправки координат — сообщения приходят на телефон SMS.'
      ],
      facts: [
        'Автономное устройство: GPS + GSM',
        'Отправляет координаты SMS-сообщением',
        'Не зависит от сигнализации и бортовой сети'
      ],
      select: 'GPS-маяк'
    },

    obd: {
      tag: 'Охрана', title: 'Замена места расположения OBD', img: 'img/photo_26.jpg',
      lead: 'Замена места расположения диагностического разъёма не позволит злоумышленнику подключиться своим оборудованием и разблокировать штатный иммобилайзер.',
      text: [
        'Диагностический разъём OBD — удобная точка входа для подключения к автомобилю. Мы переносим его в новое скрытое место, а при желании изготавливаем переходники через другие разъёмы и выносим OBD в подкапотное заблокированное пространство.',
        'Ответная часть переходника остаётся у владельца — для сервисного обслуживания.'
      ],
      facts: [
        'Разъём OBD — в новое скрытое место',
        'Переходник изготавливаем индивидуально',
        'Ответная часть перехода остаётся у владельца',
        'Можно вынести OBD в подкапотное заблокированное пространство'
      ],
      select: 'Перенос разъёма OBD'
    },

    bypass: {
      tag: 'Охрана', title: 'Бесчиповые обходчики штатного иммобилайзера', img: 'img/photo_14.jpg',
      lead: 'Официальный представитель бесчиповых модулей DATA BYPASS с декабря 2010 года.',
      text: [
        'Бесчиповый обходчик обходит штатный иммобилайзер без чипа-дублёра: для автозапуска не нужно оставлять ключ в салоне и жертвовать штатной защитой.',
        'В ноябре 2013 года в работе появились новые «микрообходчики» иммобилайзеров — компактные модули для современных автомобилей.'
      ],
      facts: [
        'DATA BYPASS — официальный представитель с декабря 2010 года',
        'Обход штатного иммобилайзера без чипа-дублёра',
        'Новые «микрообходчики» — с ноября 2013 года',
        'Нужен для автозапуска без ключа в салоне'
      ],
      select: 'Бесчиповый обходчик иммобилайзера'
    },

    r6: {
      tag: 'Охрана', title: 'Цифровая блокировка двигателя StarLine R6', img: 'img/photo_28.jpg',
      lead: 'Беспроводное цифровое реле блокировки двигателя. Цена с установкой — от 5 500 ₽.',
      text: [
        'R6 — цифровая блокировка с беспроводным подключением: даже при отключении блока сигнализации реле продолжит блокировать двигатель.',
        'Управляет замком капота и сиреной, имеет малые размеры и легко скрывается в автомобиле.'
      ],
      facts: [
        'Беспроводное подключение — нет проводов, которые можно найти и перерезать',
        'Диалоговый код и шифрование 128 бит по штатной проводке',
        'Защита от подмены центрального блока сигнализации',
        'Управляет замком капота и сиреной',
        'Малые размеры — легко скрыть в автомобиле'
      ],
      price: { value: 'от 5 500 ₽', note: 'Цена с установкой — опубликована на сайте центра' },
      select: 'StarLine R6'
    },

    sensors: {
      tag: 'Комфорт', title: 'Парковочные радары', img: 'img/photo_03.jpg',
      lead: 'Парктроники помогают при парковке и предупреждают о препятствии.',
      text: [
        'Подбираем комплект под автомобиль и аккуратно встраиваем датчики — в составе работ по электронике или вместе с установкой сигнализации.',
        'Уточните модель и год автомобиля — подскажем подходящий вариант.'
      ],
      facts: [
        'Подбор комплекта под автомобиль',
        'Аккуратное встраивание датчиков',
        'Можно совместить с установкой сигнализации'
      ],
      select: 'Парковочные радары'
    },

    doorlocks: {
      tag: 'Комфорт', title: 'Замки дверей', img: 'img/photo_20.jpg',
      lead: 'Установка и подключение дополнительных замков и приводов дверей — часть комплекса защиты.',
      text: [
        'Дополнительные замки дверей работают вместе с сигнализацией: при постановке на охрану двери блокируются, а попытка открытия фиксируется датчиками.',
        'Подбираем решение под конкретный автомобиль.'
      ],
      facts: [
        'Дополнительные замки и приводы дверей',
        'Связка с сигнализацией и центральным замком',
        'Подбор под модель автомобиля'
      ],
      select: 'Замки дверей'
    },

    shumo: {
      tag: 'Комфорт', title: 'Шумоизоляция', img: 'img/photo_16.jpg',
      lead: 'Снижение шума и вибраций в салоне. Работы идут в отдельном Боксе №2 — с сентября 2015 года.',
      text: [
        'Шумоизоляция делает поездки комфортнее: меньше дорожного шума и вибраций в салоне.',
        'Для работ с шумоизоляцией и оптикой в сентябре 2015 года был запущен Бокс №2 — отдельное помещение со своим оборудованием.'
      ],
      facts: [
        'Отдельный Бокс №2 — с сентября 2015 года',
        'Снижение шума и вибраций в салоне',
        'Объём работ и стоимость — после уточнения деталей'
      ],
      select: 'Шумоизоляция'
    },

    chips: {
      tag: 'Комфорт', title: 'Изготовление чипов', img: 'img/photo_21.jpg',
      lead: 'Чипы для иммобилайзеров и систем доступа.',
      text: [
        'Изготовление чипов — часть работы с иммобилайзерами и автозапуском.',
        'Уточните задачу по телефону: подскажем, что нужно для вашего автомобиля и какие данные понадобятся.'
      ],
      facts: [
        'Чипы для иммобилайзеров и систем доступа',
        'Консультация по телефону до визита',
        'Работаем в связке с установкой охраны'
      ],
      select: 'Изготовление чипов'
    },

    bileds: {
      tag: 'Оптика', title: 'Бидиодовые (BiLed) 3D линзы', img: 'img/photo_09.jpg',
      lead: 'Современный свет: установка BiLed 3D-линз в штатную оптику.',
      text: [
        'Бидиодовые 3D-линзы дают яркий и чёткий свет с ровной светотеневой границей — заметно лучше штатных галогенных фар.',
        'Работы по оптике идут в Боксе №2, запущенном в сентябре 2015 года. После установки рекомендуем отрегулировать фары на стенде WERTHER.'
      ],
      facts: [
        'Установка BiLed 3D-линз в штатную оптику',
        'Отдельный Бокс №2 для работ по оптике',
        'Рекомендуем регулировку фар на лазерном стенде WERTHER'
      ],
      select: 'BiLed 3D линзы'
    },

    werther: {
      tag: 'Оптика', title: 'Регулировка фар на лазерном стенде WERTHER', img: 'img/photo_08.jpg',
      lead: 'Точная настройка светового пучка на лазерном стенде WERTHER.',
      text: [
        'Регулировка на лазерном стенде WERTHER выставляет фары так, чтобы световой пучок был направлен правильно и не слепил встречных.',
        'Рекомендуем после установки линз, снятия оптики или ремонта фар.'
      ],
      facts: [
        'Лазерный стенд WERTHER',
        'Точная настройка светового пучка',
        'Рекомендуется после установки линз и ремонта оптики'
      ],
      select: 'Регулировка фар WERTHER'
    },

    optics: {
      tag: 'Оптика', title: 'Ремонт, чистка и тюнинг оптики', img: 'img/photo_07.jpg',
      lead: 'Восстановление и доработка фар — отдельное направление в Боксе №2 с сентября 2015 года.',
      text: [
        'Ремонт, чистка и тюнинг оптики: возвращаем фарам прозрачность и аккуратный вид, устраняем дефекты, дорабатываем свет.',
        'Работы выполняются в Боксе №2 — отдельном помещении для оптики и шумоизоляции.'
      ],
      facts: [
        'Ремонт, чистка и тюнинг фар',
        'Отдельный Бокс №2 — с сентября 2015 года',
        'После работ — регулировка на стенде WERTHER'
      ],
      select: 'Ремонт, чистка и тюнинг оптики'
    },

    armor: {
      tag: 'Детейлинг', title: 'Бронировка кузова плёнкой', img: 'img/photo_10.jpg',
      lead: 'Антигравийная плёнка защищает ЛКП от сколов и гравия. Отдел бронирования и тонирования — Анатолий.',
      text: [
        'Полиуретановая плёнка принимает на себя удары камней и гравия — то, от чего не защищает керамика.',
        'При бронировании кузова демонтируем внешние детали, чтобы аккуратно оклеить кромки и скрытые зоны.'
      ],
      facts: [
        'Защита ЛКП от сколов и гравия',
        'Демонтаж внешних деталей для аккуратной оклейки кромок',
        'На плёнку можно наносить керамическое покрытие'
      ],
      person: 'Анатолий — отдел бронирования и тонирования · +7 912 898-35-91',
      select: 'Бронировка кузова плёнкой'
    },

    dent: {
      tag: 'Детейлинг', title: 'Выправление вмятин без покраски', img: 'img/photo_11.jpg',
      lead: 'PDR: возвращаем форму кузова без покраски и шпатлёвки.',
      text: [
        'Вмятины выправляются без покраски и шпатлёвки — заводское лакокрасочное покрытие остаётся нетронутым.',
        'Возможность и стоимость ремонта зависят от локации и характера вмятины — уточняйте по телефону или при осмотре.'
      ],
      facts: [
        'Без покраски и шпатлёвки',
        'Заводское ЛКП сохраняется',
        'Оценка — по локации и характеру вмятины'
      ],
      select: 'Выправление вмятин без покраски'
    },

    polish: {
      tag: 'Детейлинг', title: 'Глубокая полировка', img: 'img/photo_02.jpg',
      lead: 'Возвращает ЛКП глубину и блеск, убирает мелкие царапины и «паутинку».',
      text: [
        'Глубокая полировка — подготовительный этап перед нанесением керамики: выравнивает поверхность и раскрывает цвет.',
        'Убирает мелкие царапины и потёртости, возвращает кузову зеркальный блеск.'
      ],
      facts: [
        'Убирает мелкие царапины и «паутинку»',
        'Подготовка перед керамическим покрытием',
        'Работы по полировке — отдел Виктора'
      ],
      person: 'Виктор — полировка, керамика, покраска салона · +7 922 239-57-77',
      select: 'Глубокая полировка'
    },

    ceramic: {
      tag: 'Детейлинг', title: 'Керамическое покрытие', img: 'img/photo_06.jpg',
      lead: 'Нанокерамический состав: зеркальный блеск, гидрофобный эффект, до 2 лет при правильном уходе.',
      text: [
        'Керамика придаёт кузову глянцевый блеск и зеркальный эффект, делает цвет глубоким и ярким. Гидрофобный слой отталкивает воду и загрязнения: пыль, мошки и трава не задерживаются на поверхности.',
        'Керамика не защищает от гравия и серьёзных сколов — как полиуретановая плёнка. Зато её можно наносить поверх антигравийной плёнки. Покрытие наносится без демонтажа внешних деталей.',
        'При правильном уходе покрытие держится до 2 лет.'
      ],
      facts: [
        'Гидрофобный эффект: вода и грязь отталкиваются',
        'Не защищает от гравия и сколов — для этого нужна плёнка',
        'Можно наносить поверх антигравийной плёнки',
        'Без демонтажа внешних деталей',
        'До 2 лет при правильном уходе'
      ],
      person: 'Виктор — полировка, керамика, покраска салона · +7 922 239-57-77',
      select: 'Керамическое покрытие'
    },

    grille: {
      tag: 'Детейлинг', title: 'Сетка на радиатор', img: 'img/photo_08.jpg',
      lead: 'Защитная сетка в бампер: радиатор закрыт от камней, насекомых и мусора.',
      text: [
        'Сетка на радиатор монтируется в бампер и принимает на себя камни, насекомых и мусор — радиатор остаётся чистым и целым.',
        'Устанавливаем в составе работ по кузову и детейлингу.'
      ],
      facts: [
        'Защита радиатора от камней и насекомых',
        'Монтаж в бампер',
        'Подбор под модель автомобиля'
      ],
      select: 'Сетка на радиатор'
    }
  };

  /* ======================================================================
     2. БЛОКИРОВКА СКРОЛЛА (модалка / лайтбокс / мобильное меню)
     ====================================================================== */
  let scrollLocks = 0;
  function lockScroll() {
    scrollLocks += 1;
    document.body.style.overflow = 'hidden';
  }
  function unlockScroll() {
    scrollLocks = Math.max(0, scrollLocks - 1);
    if (scrollLocks === 0) document.body.style.overflow = '';
  }

  /* ======================================================================
     3. МОБИЛЬНОЕ МЕНЮ
     ====================================================================== */
  const burger = $('#burger');
  const nav = $('#nav');

  function closeMenu() {
    if (!nav || !burger) return;
    nav.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  }

  if (burger && nav) {
    burger.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('is-open')) return;
      if (!nav.contains(e.target) && !burger.contains(e.target)) closeMenu();
    });
  }

  /* ======================================================================
     4. ТАБЫ КАТАЛОГА
     ====================================================================== */
  const tabs = $$('.tab');
  const panels = $$('.tab-panel');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const key = tab.getAttribute('data-tab');
      tabs.forEach(function (t) {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-panel') !== key;
      });
      /* Активная вкладка становится выбранным направлением в заявке:
         прежний выбор сбрасывается, а в скрытое поле #fComplex уходит новая категория. */
      const tabLabel = tab.textContent.replace(/\s*\d+\s*$/, '').trim();
      prefillForm(null, '', { label: tabLabel, source: 'tab' }, { scroll: false });
    });
  });

  /* ======================================================================
     5. МОДАЛКА УСЛУГИ
     ====================================================================== */
  const modal = $('#modal');
  const modalImg = $('#modalImg');
  const modalTag = $('#modalTag');
  const modalTitle = $('#modalTitle');
  const modalLead = $('#modalLead');
  const modalText = $('#modalText');
  const modalFacts = $('#modalFacts');
  const modalPrice = $('#modalPrice');
  const modalPriceVal = $('#modalPriceVal');
  const modalPriceNote = $('#modalPriceNote');
  const modalPerson = $('#modalPerson');
  const modalPersonText = $('#modalPersonText');
  const modalCta = $('#modalCta');

  let currentService = null;
  let lastFocused = null;

  function openModal(key) {
    const s = SERVICES[key];
    if (!s || !modal) return;
    currentService = key;
    lastFocused = document.activeElement;

    modalImg.src = s.img;
    modalImg.alt = s.title;
    modalTag.textContent = s.tag;
    modalTitle.textContent = s.title;
    modalLead.textContent = s.lead;

    modalText.innerHTML = '';
    (s.text || []).forEach(function (p) {
      const el = document.createElement('p');
      el.textContent = p;
      modalText.appendChild(el);
    });

    modalFacts.innerHTML = '';
    (s.facts || []).forEach(function (f) {
      const li = document.createElement('li');
      li.textContent = f;
      modalFacts.appendChild(li);
    });

    if (s.price) {
      modalPriceVal.textContent = s.price.value;
      modalPriceNote.textContent = s.price.note;
      modalPrice.classList.add('is-visible');
    } else {
      modalPrice.classList.remove('is-visible');
    }

    if (s.person) {
      modalPersonText.textContent = s.person;
      modalPerson.hidden = false;
    } else {
      modalPerson.hidden = true;
    }

    modalCta.textContent = s.cta || 'Заказать этот вариант';

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    lockScroll();
    const closeBtn = $('.modal-close', modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    unlockScroll();
    currentService = null;
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  $$('[data-close-modal]', modal).forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  if (modalCta) {
    modalCta.addEventListener('click', function () {
      const s = currentService ? SERVICES[currentService] : null;
      if (!s) return;
      if (s.action === 'configurator') {
        closeModal();
        const target = $('#complex');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      closeModal();
      prefillForm(s.select || s.title, 'Интересует услуга: ' + s.title + '.', { label: s.title, source: 'card' });
    });
  }

  /* Клик / Enter / Space по карточке услуги (в каталоге и в прайс-блоке) */
  $$('[data-service]').forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(card.getAttribute('data-service'));
    });
    if (card.getAttribute('role') === 'button') {
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(card.getAttribute('data-service'));
        }
      });
    }
  });

  /* ======================================================================
     6. ЛАЙТБОКС ГАЛЕРЕИ
     ====================================================================== */
  const lightbox = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbCap = $('#lbCap');
  const lbCounter = $('#lbCounter');
  const galItems = $$('.gal-item');
  let lbIndex = 0;

  function showLb(i) {
    if (!galItems.length) return;
    lbIndex = (i + galItems.length) % galItems.length;
    const item = galItems[lbIndex];
    lbImg.src = item.getAttribute('data-full') || $('img', item).src;
    lbImg.alt = item.getAttribute('data-caption') || '';
    lbCap.textContent = item.getAttribute('data-caption') || '';
    lbCounter.textContent = (lbIndex + 1) + ' / ' + galItems.length;
  }

  function openLb(i) {
    if (!lightbox) return;
    showLb(i);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    lockScroll();
    const closeBtn = $('#lbClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeLb() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    unlockScroll();
  }

  galItems.forEach(function (item, i) {
    item.addEventListener('click', function () { openLb(i); });
  });
  if ($('#lbClose')) $('#lbClose').addEventListener('click', closeLb);
  if ($('#lbPrev')) $('#lbPrev').addEventListener('click', function () { showLb(lbIndex - 1); });
  if ($('#lbNext')) $('#lbNext').addEventListener('click', function () { showLb(lbIndex + 1); });
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLb();
    });
  }

  /* Клавиатура: Esc закрывает верхний слой, стрелки листают лайтбокс */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('is-open')) { closeLb(); return; }
      if (modal && modal.classList.contains('is-open')) { closeModal(); return; }
      closeMenu();
    }
    if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showLb(lbIndex - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showLb(lbIndex + 1); }
    }
  });

  /* ======================================================================
     7. КОНФИГУРАТОР ОХРАННОГО КОМПЛЕКСА
     ====================================================================== */
  const LAYERS = {
    alarm: { name: 'Автосигнализация StarLine', note: 'Оповещение, блокировка дверей и двигателя, диалоговый код' },
    r6: { name: 'Цифровая блокировка StarLine R6', note: 'Беспроводное реле блокировки двигателя', price: 'от 5 500 ₽' },
    immo: { name: 'Иммобилайзер', note: 'Дополнительная труднодоступная блокировка двигателя' },
    hood: { name: 'Замок капота', note: 'Защищает сирену, АКБ, ЭБУ и разъём OBD' },
    gear: { name: 'Замок КПП', note: 'Механический рубеж защиты коробки передач' },
    ecu: { name: 'Защита ЭБУ «Сейф»', note: 'Не даёт заменить блок управления на «свой»' },
    obd: { name: 'Перенос разъёма OBD', note: 'Диагностический разъём уходит в скрытое место' },
    gps: { name: 'GPS-маяк', note: 'Автономное устройство: координаты по SMS' }
  };
  const LAYER_ORDER = ['alarm', 'r6', 'immo', 'hood', 'gear', 'ecu', 'obd', 'gps'];
  const TASK_LABELS = {
    max: 'максимальная защита от угона',
    mech: 'защита подкапотного пространства',
    comfort: 'комфорт: GSM и автозапуск',
    gps: 'контроль местоположения'
  };
  const CLASS_LABELS = { base: 'массовый', business: 'бизнес-класс', premium: 'премиум' };

  const cfgState = { task: 'max', carClass: 'business' };

  function buildSet(task, carClass) {
    const set = ['alarm', 'r6'];
    function add(k) { if (set.indexOf(k) === -1) set.push(k); }

    if (task === 'max') {
      add('immo'); add('hood'); add('ecu'); add('obd');
      if (carClass !== 'base') add('gps');
      if (carClass === 'premium') add('gear');
    } else if (task === 'mech') {
      add('hood'); add('gear'); add('ecu'); add('obd');
      if (carClass !== 'base') add('immo');
    } else if (task === 'comfort') {
      add('obd');
      if (carClass !== 'base') add('hood');
      if (carClass === 'premium') add('immo');
    } else { /* gps */
      add('gps');
      if (carClass !== 'base') add('immo');
    }
    return LAYER_ORDER.filter(function (k) { return set.indexOf(k) !== -1; });
  }

  /* Текущий набор из конфигуратора: подпись для формы и строка комментария */
  function currentComplexInfo() {
    const title = $('#cfgTitle') ? $('#cfgTitle').textContent : 'Охранный комплекс';
    const set = buildSet(cfgState.task, cfgState.carClass);
    const names = set.map(function (k) { return LAYERS[k].name; }).join(', ');
    return {
      label: title + ' · ' + TASK_LABELS[cfgState.task] + ' · ' + CLASS_LABELS[cfgState.carClass],
      comment: 'Подбор комплекса: задача — ' + TASK_LABELS[cfgState.task] +
        ', класс авто — ' + CLASS_LABELS[cfgState.carClass] + '. Состав: ' + names + '.'
    };
  }

  function renderCfg() {
    const list = $('#cfgList');
    if (!list) return;
    const set = buildSet(cfgState.task, cfgState.carClass);

    /* Уровень защиты считаем по числу механических и дополнительных рубежей */
    const extra = ['immo', 'hood', 'gear', 'ecu', 'obd'].filter(function (k) {
      return set.indexOf(k) !== -1;
    }).length;
    const level = extra >= 4 ? 3 : (extra >= 2 ? 2 : 1);
    const levelNames = { 1: 'Базовый комплекс', 2: 'Усиленный комплекс', 3: 'Максимальный комплекс' };

    $('#cfgTitle').textContent = levelNames[level];
    $('#cfgMeta').textContent = 'Задача: ' + TASK_LABELS[cfgState.task] + ' · Авто: ' + CLASS_LABELS[cfgState.carClass];
    $$('#cfgLevel .lv-bar').forEach(function (bar, i) {
      bar.classList.toggle('is-on', i < level);
    });

    list.innerHTML = '';
    set.forEach(function (key) {
      const layer = LAYERS[key];
      const li = document.createElement('li');

      const dot = document.createElement('span');
      dot.className = 'cfg-dot';
      dot.setAttribute('aria-hidden', 'true');

      const box = document.createElement('div');
      const b = document.createElement('b');
      b.textContent = layer.name;
      const span = document.createElement('span');
      span.textContent = layer.note;
      box.appendChild(b);
      box.appendChild(span);

      li.appendChild(dot);
      li.appendChild(box);

      if (layer.price) {
        const em = document.createElement('em');
        em.className = 'cfg-price';
        em.textContent = layer.price;
        li.appendChild(em);
      }
      list.appendChild(li);
    });

    /* Если комплекс уже выбран в форме — обновляем его под изменившиеся условия */
    if (pickedState && pickedState.source === 'configurator') {
      const info = currentComplexInfo();
      prefillForm('Охранный комплекс', info.comment, { label: info.label, source: 'configurator' }, { scroll: false });
    }
  }

  function bindCfgGroup(containerId, attr, stateKey) {
    const group = $('#' + containerId);
    if (!group) return;
    $$('.cfg-chip', group).forEach(function (chip) {
      chip.addEventListener('click', function () {
        cfgState[stateKey] = chip.getAttribute(attr);
        $$('.cfg-chip', group).forEach(function (c) {
          const on = c === chip;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        renderCfg();
      });
    });
  }

  bindCfgGroup('cfgTask', 'data-task', 'task');
  bindCfgGroup('cfgClass', 'data-class', 'carClass');
  renderCfg();

  const cfgSend = $('#cfgSend');
  if (cfgSend) {
    cfgSend.addEventListener('click', function () {
      const info = currentComplexInfo();
      prefillForm('Охранный комплекс', info.comment, { label: info.label, source: 'configurator' });
    });
  }

  /* Кнопки «Подобрать комплекс» / «Собрать комплекс»: сразу отмечаем текущий набор
     в форме заявки (без прыжка к форме), чтобы выбранный вариант был виден. */
  $$('a[href="#complex"]').forEach(function (link) {
    link.addEventListener('click', function () {
      const info = currentComplexInfo();
      prefillForm('Охранный комплекс', info.comment, { label: info.label, source: 'configurator' }, { scroll: false });
    });
  });

  /* ======================================================================
     8. ФОРМА ЗАЯВКИ: маска телефона, валидация, отправка
     ====================================================================== */
  const form = $('#leadForm');
  const fName = $('#fName');
  const fPhone = $('#fPhone');
  const fService = $('#fService');
  const fComment = $('#fComment');
  const formSuccess = $('#formSuccess');
  const formCard = $('#formCard');

  /* Выбранный вариант (услуга, вкладка каталога или комплекс) — показываем строкой
     в форме, дублируем в скрытое поле #fComplex и сбрасываем при смене вкладки/отправке. */
  const formPicked = $('#formPicked');
  const formPickedText = $('#formPickedText');
  const fComplex = $('#fComplex');

  function clearPicked() {
    if (fComment && pickedState && pickedState.autoLine) {
      fComment.value = fComment.value.replace(pickedState.autoLine, '').replace(/\n{2,}/g, '\n').trim();
    }
    pickedState = null;
    if (formPicked) formPicked.hidden = true;
    if (formPickedText) formPickedText.textContent = '';
    if (fComplex) fComplex.value = '';
  }

  /* RU-маска: +7 (___) ___-__-__ */
  function maskPhone(value) {
    let d = String(value || '').replace(/\D/g, '');
    if (!d) return '';
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);

    let out = '+7';
    if (d.length > 1) out += ' (' + d.slice(1, 4);
    if (d.length >= 4) out += ') ' + d.slice(4, 7);
    if (d.length >= 7) out += '-' + d.slice(7, 9);
    if (d.length >= 9) out += '-' + d.slice(9, 11);
    return out;
  }

  if (fPhone) {
    fPhone.addEventListener('input', function () {
      fPhone.value = maskPhone(fPhone.value);
      clearError($('#fieldPhone'));
    });
    fPhone.addEventListener('focus', function () {
      if (!fPhone.value) fPhone.value = '+7 (';
    });
    fPhone.addEventListener('blur', function () {
      if (fPhone.value.replace(/\D/g, '').length <= 1) fPhone.value = '';
    });
  }

  const formPickedClear = $('#formPickedClear');
  if (formPickedClear) formPickedClear.addEventListener('click', clearPicked);

  function clearError(field) {
    if (field) field.classList.remove('has-error');
  }

  function setError(field) {
    if (field) field.classList.add('has-error');
  }

  function prefillForm(serviceValue, comment, picked, opts) {
    opts = opts || {};

    /* Сервис меняем только когда он реально передан (вкладка каталога его не трогает) */
    if (serviceValue && fService) {
      const exists = $$('option', fService).some(function (o) { return o.value === serviceValue; });
      fService.value = exists ? serviceValue : 'Другое / не знаю';
    }

    const prevAuto = pickedState && pickedState.autoLine ? pickedState.autoLine : '';

    /* Показываем выбранный вариант прямо в форме и кладём его в скрытое поле */
    if (picked) {
      pickedState = { label: picked.label, source: picked.source || 'card', autoLine: comment || '' };
      if (formPickedText) formPickedText.textContent = picked.label;
      if (formPicked) formPicked.hidden = false;
      if (fComplex) fComplex.value = picked.label;
    }

    if (fComment && comment) {
      let base = fComment.value;
      if (prevAuto && base.indexOf(prevAuto) !== -1) {
        base = base.replace(prevAuto, comment);
      } else {
        const trimmed = base.trim();
        base = trimmed ? (trimmed + '\n' + comment) : comment;
      }
      fComment.value = base;
    }

    if (formSuccess) formSuccess.hidden = true;

    /* Для выбора вкладки/комплекса из шапки — только отметка, без прыжка к форме */
    if (opts.scroll === false) return;

    const target = formCard || $('#contacts');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (formCard) {
      formCard.classList.add('is-highlight');
      window.setTimeout(function () { formCard.classList.remove('is-highlight'); }, 1800);
    }
    if (fName) window.setTimeout(function () { fName.focus({ preventScroll: true }); }, 450);
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameOk = fName && fName.value.trim().length >= 2;
      const digits = fPhone ? fPhone.value.replace(/\D/g, '') : '';
      const phoneOk = digits.length === 11 && digits[0] === '7';

      if (!nameOk) setError($('#fieldName')); else clearError($('#fieldName'));
      if (!phoneOk) setError($('#fieldPhone')); else clearError($('#fieldPhone'));
      if (!nameOk) { if (fName) fName.focus(); return; }
      if (!phoneOk) { if (fPhone) fPhone.focus(); return; }

      /* Название выбранного комплекса/направления: скрытое поле #fComplex,
         а если его не успели заполнить — активная вкладка каталога (поле не пустеет). */
      const activeTab = $('.tab.is-active');
      const tabLabel = activeTab ? activeTab.textContent.replace(/\s*\d+\s*$/, '').trim() : '';
      const payload = {
        name: fName.value.trim(),
        phone: fPhone.value.trim(),
        service: fService ? fService.value : '',
        complex: (fComplex && fComplex.value) ? fComplex.value : tabLabel,
        picked: pickedState ? pickedState.label : '',
        comment: fComment ? fComment.value.trim() : '',
        page: '2331337.ru — Станция 231',
        ts: new Date().toISOString()
      };

      const submitBtn = $('button[type="submit"]', form);
      if (submitBtn) submitBtn.disabled = true;

      function done() {
        if (submitBtn) submitBtn.disabled = false;
        form.reset();
        clearPicked();
        if (formSuccess) {
          formSuccess.hidden = false;
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }

      if (LEAD_ENDPOINT) {
        fetch(LEAD_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).then(done).catch(function () {
          if (submitBtn) submitBtn.disabled = false;
          /* Если приёмник недоступен — не теряем заявку: предлагаем позвонить */
          window.alert('Не удалось отправить заявку. Позвоните, пожалуйста: +7 (351) 2-331-337');
        });
      } else {
        /* Демо-режим: приёмник не настроен, показываем подтверждение */
        window.setTimeout(done, 250);
      }
    });
  }

  /* Сброс ошибок при вводе */
  if (fName) fName.addEventListener('input', function () { clearError($('#fieldName')); });

})();
