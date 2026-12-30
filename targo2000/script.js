/* =========================================================
   ТАРГО — интерактив одностраничника (без библиотек)
   1) табы каталога и прайса      2) модалки направлений
   3) лайтбокс галереи            4) конфигуратор проекта
   5) заявка: прайс + конфигуратор + форма
   6) отзывы, аккордеон, меню, маска телефона
   ========================================================= */
'use strict';

/* Точка приёма заявок. Пусто — форма работает в демо-режиме
   (показывает подтверждение и не отправляет данные наружу). */
const LEAD_ENDPOINT = '';

const $  = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

/* ---------- Тост-уведомление ---------- */
const toastEl = $('#toast');
let toastTimer = null;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
}

/* =========================================================
   ДАННЫЕ МОДАЛЬНЫХ КАРТОЧЕК
   Контент собран со старого сайта targo2000.ru:
   названия разделов, материалы, услуги, факты о производстве.
   ========================================================= */
const MODALS = {
  /* ---------- Кухни и дом ---------- */
  kuhni: {
    kicker: 'Для дома · кухни', title: 'Кухонные гарнитуры на заказ', img: 'img/photo_16.jpg',
    text: 'Проектируем и производим кухни на заказ на собственном производстве в Тюмени. Форма, размеры и наполнение — под ваше помещение: прямые и угловые гарнитуры, нижние и верхние модули, столешницы, фартук, мойка и техника. Работаем и по вашим размерам, и по готовому дизайн-проекту.',
    list: ['Фасады: пластик, акриловый пластик, МДФ, искусственный камень', 'Столешницы из искусственного камня и ЛДСП', 'Стёкла с УФ-печатью по технологии УФО — рисунок для фасадов и вставок', 'Мебельная подсветка любой сложности: LED-профили, ленты, выключатели', 'В галерее — готовый «Кухонный гарнитур №39»'],
    note: 'Стоимость кухни рассчитываем после замера: она зависит от длины гарнитура, материалов фасадов, фурнитуры и техники.',
    cfg: 'kitchen', form: 'Кухня'
  },
  shkafy: {
    kicker: 'Для дома · хранение', title: 'Шкафы-купе на заказ', img: 'img/photo_27.jpg',
    text: 'Встроенные и корпусные шкафы-купе по вашим размерам: от ниши в прихожей до гардеробной комнаты. Раздвижные двери, зеркальные и матовые полотна, комбинированные фасады, внутреннее наполнение — штанги, полки, ящики.',
    list: ['Зеркальные, матовые и комбинированные фасады', 'Алюминиевые профили и фурнитура', 'Наполнение под ваш гардероб: штанги, полки, ящики', 'Изготовление и монтаж после замера'],
    note: 'Цена зависит от размеров, типа дверей и наполнения — рассчитаем после замера.',
    cfg: 'wardrobe', form: 'Шкаф-купе'
  },
  garderobnye: {
    kicker: 'Для дома · хранение', title: 'Гардеробные', img: 'img/photo_19.jpg',
    text: 'Гардеробная в отдельной комнате, нише или под лестницей: проектируем наполнение на полную высоту, подбираем материалы и фурнитуру, чтобы вещи, обувь и чемоданы заняли своё место, а не пол.',
    list: ['Штанги для плечиков, полки, ящики', 'Открытые и закрытые секции', 'Материалы: ЛДСП, МДФ, зеркала, алюминиевые профили', 'В одном стиле с остальной мебелью дома'],
    note: 'Стоимость — после замера: зависит от размеров и наполнения.',
    cfg: 'dressing', form: 'Гардеробная'
  },
  ldsp: {
    kicker: 'Для дома и бизнеса', title: 'Стеллажи и мебель из ЛДСП', img: 'img/photo_07.jpg',
    text: 'Открытые стеллажи, полки и корпусная мебель из ЛДСП: для дома, офиса и торгового зала. Цвет и размеры — на заказ, под ваше пространство и задачи хранения.',
    list: ['Открытые стеллажи и полки любых размеров', 'Корпусная мебель под ниши и стены', 'Цвета и декоры ЛДСП на выбор', 'Стеллажи для магазинов — см. «Торговое оборудование»'],
    note: 'Стоимость зависит от размеров, цвета и количества секций — рассчитаем после замера.',
    cfg: 'hall', form: 'Прихожая, гостиная, спальня, детская'
  },
  prihozhie: {
    kicker: 'Для дома', title: 'Прихожие',
    text: 'Прихожие на заказ: шкафы с зеркалами, открытые секции, сиденья и хранение обуви — в размерах вашего коридора. Подберём материалы и цвет в тон интерьеру, установим после изготовления.',
    list: ['Шкафы с зеркальными дверями', 'Открытые секции и полки для обуви', 'Сиденья и пуфы в комплекте', 'Под размеры ниши или коридора'],
    note: 'Цена — после замера: зависит от длины прихожей, материалов и наполнения.',
    cfg: 'hall', form: 'Прихожая, гостиная, спальня, детская'
  },
  detskie: {
    kicker: 'Для дома', title: 'Детские',
    text: 'Детские на заказ: кровати, шкафы и столешницы, которые собираются в единую композицию под комнату ребёнка. Продумываем безопасные формы, доступное хранение и место для учёбы.',
    list: ['Кровати и системы хранения', 'Столы и стеллажи в едином стиле', 'Под размеры и планировку комнаты', 'Материалы — на выбор из каталога фасадов'],
    note: 'Стоимость рассчитываем после замера — она зависит от размеров и комплектации.',
    cfg: 'hall', form: 'Прихожая, гостиная, спальня, детская'
  },
  spalni: {
    kicker: 'Для дома', title: 'Спальни',
    text: 'Спальни на заказ: кровати, шкафы, комоды и туалетные столики в едином стиле и материале. Проектируем с учётом розеток, освещения и проходов.',
    list: ['Кровати, шкафы, комоды, столики', 'Единый стиль и материал', 'Встроенные и корпусные решения', 'Подбор цвета ЛДСП и фасадов'],
    note: 'Стоимость — после замера и согласования комплектации.',
    cfg: 'hall', form: 'Прихожая, гостиная, спальня, детская'
  },
  gostinye: {
    kicker: 'Для дома', title: 'Гостиные и стенки',
    text: 'Гостиные и стенки на заказ: ТВ-зоны, стеллажи и системы хранения по вашим размерам. Закрытые шкафы и открытые полки для книг и декора.',
    list: ['ТВ-зоны и тумбы под технику', 'Стеллажи и открытые полки', 'Комбинированные стенки', 'Под ниши и нестандартные стены'],
    note: 'Рассчитаем после замера: цена зависит от размеров и наполнения.',
    cfg: 'hall', form: 'Прихожая, гостиная, спальня, детская'
  },
  'kuhni-office': {
    kicker: 'Для офиса', title: 'Кухонные гарнитуры для офисов',
    text: 'Компактные кухни для офисов: мойка, хранение и место под технику — на собственном производстве, под размеры помещения. Фасады и цвет — в цвет офисной мебели.',
    list: ['Гарнитуры для комнат приёма пищи', 'Мойка, хранение, место под микроволновку и кофемашину', 'Фасады из пластика, ЛДСП, акрила', 'Единый заказ с офисной мебелью'],
    note: 'Стоимость — после замера и согласования комплектации.',
    cfg: 'office', form: 'Мебель для офиса'
  },

  /* ---------- Офис и гостиницы ---------- */
  stoly: {
    kicker: 'Офис', title: 'Столы для офиса',
    text: 'Офисные столы на заказ: рабочие, переговорные и столы для ресепшена. Размеры, цвет и комплектация (тумба, полка) — под вашу задачу.',
    list: ['Рабочие столы и столы для переговорных', 'Столы для ресепшена', 'Размеры и цвет — под интерьер', 'Единый заказ с шкафами и тумбами'],
    note: 'Стоимость зависит от размеров и количества — рассчитаем после замера.',
    cfg: 'office', form: 'Мебель для офиса'
  },
  'shkafy-office': {
    kicker: 'Офис', title: 'Шкафы и стеллажи для офиса',
    text: 'Офисные шкафы и стеллажи: закрытые и комбинированные системы хранения для документов, архива и оборудования.',
    list: ['Закрытые шкафы для документов', 'Комбинированные стеллажи', 'Под высоту и планировку помещения', 'Цвета ЛДСП на выбор'],
    note: 'Цена — после замера и согласования наполнения.',
    cfg: 'office', form: 'Мебель для офиса'
  },
  'tumby-office': {
    kicker: 'Офис', title: 'Тумбы для офиса',
    text: 'Подкатные и приставные тумбы: для рабочих мест, оргтехники и личных вещей сотрудников.',
    list: ['Подкатные тумбы на колёсах', 'Приставные тумбы к столам', 'Ящики, полки, закрытые секции', 'В одном цвете со столами'],
    note: 'Рассчитаем после замера.',
    cfg: 'office', form: 'Мебель для офиса'
  },
  reception: {
    kicker: 'Офис и торговый зал', title: 'Стойки Reception',
    text: 'Стойки для продавца, оператора, администратора и охраны — из ЛДСП, стекла и металла. На фото — стойка продавца из торгового зала; другие решения есть в галерее 2ГИС.',
    img: 'img/photo_03.jpg',
    list: ['Стойки для продавца и кассира', 'Стойки для оператора и администратора', 'ЛДСП, стекло, алюминиевый профиль', 'Подсветка по желанию'],
    note: 'Стоимость — после замера и согласования материалов.',
    cfg: 'office', form: 'Мебель для офиса'
  },
  'shkafy-odezhdy': {
    kicker: 'Гостиницы', title: 'Шкафы для одежды для гостиниц',
    text: 'Шкафы в номер: открытые и закрытые секции, штанга, полки и место под чемоданы. Материалы — ЛДСП, металл, зеркала.',
    list: ['Открытые и закрытые секции', 'Штанга, полки, крючки', 'Размеры под номер', 'Единый стиль с остальной мебелью'],
    note: 'Рассчитаем после замера и согласования комплектации.',
    cfg: 'office', form: 'Мебель для гостиниц'
  },
  'tumby-hotel': {
    kicker: 'Гостиницы', title: 'Тумбы для гостиниц',
    text: 'Прикроватные и напольные тумбы в едином стиле с остальной мебелью номера: ЛДСП, открытые полки и ящики.',
    list: ['Прикроватные тумбы', 'Напольные тумбы и комоды', 'В едином стиле с мебелью номера', 'Размеры под номер'],
    note: 'Стоимость — после замера.',
    cfg: 'office', form: 'Мебель для гостиниц'
  },
  krovati: {
    kicker: 'Гостиницы', title: 'Кровати для гостиниц',
    text: 'Кровати на заказ под размеры номера: основание и оформление в стиле интерьера. Изготавливаем в комплексе со шкафами и тумбами.',
    list: ['Размеры под номер', 'Основание и изголовье', 'В едином стиле с мебелью номера', 'Комплектация номера в одном заказе'],
    note: 'Стоимость — после замера.',
    cfg: 'office', form: 'Мебель для гостиниц'
  },
  dileram: {
    kicker: 'Опт и дилеры', title: 'Дилерам и оптовым покупателям',
    text: '«Тарго» — производство, розница и опт: производим корпусную мебель, металлические стеллажи, трубные системы и торговое оборудование. Если вы комплектуете магазины, офисы или гостиницы — обсудим условия и наличие.',
    list: ['Торговое оборудование и комплектующие', 'Корпусная мебель на заказ', 'Металлические стеллажи и системы', 'Отгрузка транспортными компаниями по России'],
    note: 'Условия для дилеров — по телефону +7 (3452) 27-48-10 или на info@targo2000.ru.',
    cfg: 'trade', form: 'Торговое оборудование'
  },

  /* ---------- Торговое оборудование ---------- */
  vitriny: {
    kicker: 'Торговый зал · витрины', title: 'Витрины стеклянные и из алюминиевого профиля', img: 'img/photo_02.jpg',
    text: 'Витрины для магазина: стеклянные, угловые, с подсветкой и надставками, из алюминиевого профиля — готовые или под размеры зала. На фото — витрины, установленные в торговом центре.',
    list: ['Витрины из стекла и алюминиевого профиля', 'Угловые и пристенные витрины', 'Стеклянные полки и подсветка', 'Надставки и кассовая часть в комплект'],
    note: 'Цену на витрину считаем по размерам и комплектации — в прайсе есть профили, экраны и крючки.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  prilavki: {
    kicker: 'Торговый зал · прилавки', title: 'Прилавки и передние витрины', img: 'img/photo_12.jpg',
    text: 'Прилавки и передние витрины с витринной частью: ЛДСП, стекло, алюминиевый профиль, подсветка. В галерее — готовый прилавок «ЛАДЬЯ» для магазина.',
    list: ['Прилавки с витриной и без', 'ЛДСП, стекло, алюминиевый профиль', 'Подсветка витринной части', 'Под размеры и стиль магазина'],
    note: 'Стоимость — по размерам и материалам после замера.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  stoyki: {
    kicker: 'Кассовая зона', title: 'Стойки продавца', img: 'img/photo_03.jpg',
    text: 'Стойки для продавца, оператора и кассира: компактные и островные, с полками и подсветкой. На фото — белая стойка продавца с рабочей поверхностью.',
    list: ['Компактные пристенные стойки', 'Островные стойки для зала', 'ЛДСП, стекло, алюминиевый профиль', 'Подсветка и полки для витрины'],
    note: 'Стоимость — после замера и согласования материалов.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  ostrovnoe: {
    kicker: 'Торговый зал', title: 'Островное оборудование', img: 'img/photo_11.jpg',
    text: 'Островные стеллажи и стойки для торгового зала: двусторонние и односторонние, с полками ЛДСП, экономпанелями и крючками. Собираются под длину и проходы магазина.',
    list: ['Островные стеллажи и стойки', 'Полки ЛДСП и стекло', 'Экономпанели и крючки', 'Сборка под размеры зала'],
    note: 'Рассчитаем после замера или по вашей планировке.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  sistemy: {
    kicker: 'Трубные системы', title: 'Системы Joker, Uno, Tritix и Primo', img: 'img/photo_15.jpg',
    text: 'Трубные торговые системы из хромированных труб: вешала, кронштейны, соединители, полки и крючки. Собираем оборудование под ваш зал, а комплектующие можно докупить в интернет-магазине по ценам из прайса на этой странице.',
    list: ['Система Joker (Джокер)', 'Система Uno', 'Система Tritix (Тритикс)', 'Система Primo (Примо)', 'Трубы хромированные и кронштейны'],
    note: 'Готовые элементы — с ценами в прайсе: вешало Joker 1500×1600 — 2 868 ₽, соединитель Uno-01 — 94 ₽.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  stellazhi: {
    kicker: 'Металл', title: 'Стеллажи металлические торговые «Маркет»', img: 'img/photo_28.jpg',
    text: 'Сборные металлические стеллажи для магазина: стойки, полки и кронштейны — собираются под длину и высоту зала. Подходят для магазинов одежды, хозяйственных товаров и материалов.',
    list: ['Стойки и полки металлические', 'Сборка под нужную высоту', 'Односторонние и двусторонние', 'Магазины и торговые галереи'],
    note: 'Стоимость — по количеству секций и полок; уточните у менеджера.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  sklad: {
    kicker: 'Склад и архив', title: 'Складские стеллажи: архивные и грузовые', img: 'img/photo_10.jpg',
    text: 'Лёгкие архивные и грузовые складские стеллажи: хранение документов, архива и товара на поддонах. На фото — складские стеллажи, изготовленные в цехе.',
    list: ['Лёгкие архивные стеллажи', 'Грузовые складские стеллажи', 'Подбор под нагрузку и высоту помещения', 'Сборка на объекте'],
    note: 'Рассчитаем по размерам помещения и количеству секций.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  paneli: {
    kicker: 'Настенный показ', title: 'Экономпанели, перфопанели и крючки', img: 'img/photo_04.jpg',
    text: 'Экономпанели и перфорированные панели для настенного и островного показа: крючки, полки, корзины. На фото — стеллажи с крючками для семян; ещё примеры — стенды для смесителей.',
    list: ['Экономпанели настенные и островные', 'Перфорированные панели', 'Крючки для перфорации и экономпанели — с ценами в прайсе', 'Полки, корзины и кронштейны'],
    note: 'Крючки и кронштейны можно добавить в заявку прямо из прайса на этой странице.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  truby: {
    kicker: 'Торговое оборудование', title: 'Трубы хромированные',
    text: 'Хромированные трубы для торговых систем и вешал: основа для сборки оборудования по вашим размерам. Подходят к системам Joker, Uno, Tritix и Primo.',
    list: ['Овальные и круглые трубы', 'Хромированное покрытие', 'Под размеры зала', 'Комплектующие — в прайсе'],
    note: 'Цены — по запросу: зависят от диаметра и длины.',
    cfg: 'trade', form: 'Комплектующие из прайса'
  },
  led: {
    kicker: 'Подсветка', title: 'Светодиодная подсветка и профили',
    text: 'Алюминиевые профили, рассеиватели, экраны и светодиодная лента для витрин и торгового оборудования. Также проектируем и реализуем мебельную подсветку любой сложности — в кухнях, шкафах и витринах.',
    list: ['Накладные и врезные профили', 'Угловые и гибкие профили', 'Экраны и рассеиватели', 'Цены — в прайсе выше'],
    note: 'Цены на профили и экраны смотрите в прайсе; подбор ленты и блоков питания — у менеджера.',
    cfg: 'trade', form: 'Комплектующие из прайса'
  },
  veshala: {
    kicker: 'Торговое оборудование', title: 'Вешала, стойки и корзины для распродаж',
    text: 'Вешала для одежды и настольные вешала для сумок, стойки и корзины для распродаж. Например, вешало Joker 1500×1600 — 2 868 ₽, настольное вешало на два крючка — 320 ₽.',
    list: ['Вешала для одежды и сумок', 'Стойки для распродаж', 'Корзины и накопители', 'Готовые позиции — в прайсе'],
    note: 'Цены на часть позиций — в прайсе; остальное — по запросу.',
    cfg: 'trade', form: 'Комплектующие из прайса'
  },
  zerkala: {
    kicker: 'Торговое оборудование', title: 'Зеркала и банкетки',
    text: 'Зеркала и банкетки для примерочных зон и кассовых линий — в едином стиле с торговым оборудованием. Зеркала также используем в фасадах шкафов-купе и прихожих.',
    list: ['Зеркала для примерочных', 'Банкетки для примерочных зон', 'В едином стиле с оборудованием'],
    note: 'Размеры и стоимость — по запросу.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  metall: {
    kicker: 'Торговое оборудование', title: 'Металлические шкафы',
    text: 'Металлические шкафы для хранения и подсобных помещений — рядом со складскими стеллажами и стойками.',
    list: ['Шкафы для подсобных помещений', 'Хранение документов и инвентаря', 'Подбор по размерам'],
    note: 'Наличие и стоимость — по запросу.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  pos: {
    kicker: 'POS и ценники', title: 'Ценникодержатели и POS-материалы',
    text: 'Ценникодержатели, карманы, разделители полок, меловые ценники и акриловые подставки. В прайсе — подставка А5 настольная за 308 ₽ (было 470 ₽), ценникодержатель Linde LF39 — по запросу.',
    list: ['Ценникодержатели для полок', 'Акриловые подставки А5', 'Карманы и разделители', 'Позиции с ценами — в прайсе'],
    note: 'Актуальное наличие уточняйте у менеджера.',
    cfg: 'trade', form: 'Комплектующие из прайса'
  },
  odezhda: {
    kicker: 'Торговое оборудование', title: 'Оборудование для одежды',
    text: 'Вешала, стойки, кронштейны, примерочные и зеркала для магазинов одежды. Собираем зал из трубных систем Joker, Uno, Tritix и Primo или металлических стеллажей «Маркет».',
    list: ['Вешала и стойки', 'Кронштейны и полки', 'Зеркала и банкетки', 'Системы Joker / Uno / Tritix / Primo'],
    note: 'Стоимость — после замера или по планировке зала.',
    cfg: 'trade', form: 'Торговое оборудование'
  },
  kancelyariya: {
    kicker: 'Торговое оборудование', title: 'Оборудование для канцелярии и книг',
    text: 'Стеллажи и витрины для книг, журналов, открыток и канцтоваров. В галерее 2ГИС — более 40 готовых объектов: стеллажи с полками, островные стойки, витрины с подсветкой.',
    list: ['Стеллажи с полками', 'Островные стойки', 'Витрины с подсветкой', 'Комплектующие с ценами — в прайсе'],
    note: 'Стоимость — по размерам и количеству секций.',
    cfg: 'trade', form: 'Торговое оборудование'
  }
};

/* =========================================================
   1. ТАБЫ (каталог и прайс) — универсальный механизм data-tabs
   ========================================================= */
$$('[data-tabs]').forEach(group => {
  const name = group.dataset.tabs;
  const panels = document.querySelector('[data-tabgroup="' + name + '"]');
  if (!panels) return;
  $$('[data-tab]', group).forEach(btn => {
    btn.addEventListener('click', () => {
      $$('[data-tab]', group).forEach(b => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      $$('[data-panel]', panels).forEach(p => p.classList.toggle('is-active', p.dataset.panel === btn.dataset.tab));
    });
  });
});

/* =========================================================
   2. МОДАЛЬНЫЕ КАРТОЧКИ НАПРАВЛЕНИЙ
   ========================================================= */
const modal = $('#modal');
const modalBody = $('#modalBody');
let lastFocused = null;

function openModal(key) {
  const d = MODALS[key];
  if (!d) return;
  lastFocused = document.activeElement;
  const imgHtml = d.img ? '<figure class="m-fig"><img src="' + d.img + '" alt="' + d.title + '"></figure>' : '';
  const listHtml = d.list ? '<ul class="m-list">' + d.list.map(i => '<li>' + i + '</li>').join('') + '</ul>' : '';
  modalBody.innerHTML =
    imgHtml +
    '<div class="m-body">' +
      '<span class="m-kicker">' + d.kicker + '</span>' +
      '<h3>' + d.title + '</h3>' +
      '<p>' + d.text + '</p>' +
      listHtml +
      '<p class="m-note">' + d.note + '</p>' +
      '<div class="m-actions">' +
        '<button class="btn" type="button" data-mcta="cfg" data-cfgtype="' + (d.cfg || '') + '" data-kind="' + d.form + '">Рассчитать такой проект</button>' +
        '<button class="btn btn-ghost" type="button" data-mcta="form" data-kind="' + d.form + '">Оставить заявку</button>' +
      '</div>' +
    '</div>';
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('.modal-close', modal).focus({ preventScroll: true });
  modalBody.scrollTop = 0;
}
function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocused && lastFocused.focus) lastFocused.focus({ preventScroll: true });
}

/* открытие по клику на любой элемент с data-modal */
document.addEventListener('click', e => {
  const trig = e.target.closest('[data-modal]');
  if (trig) { openModal(trig.dataset.modal); return; }
  if (e.target.closest('[data-modal-close]')) closeModal();
});
/* клавиатура: Enter/Space на role=button, Escape закрывает */
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-modal][role="button"]')) {
    e.preventDefault();
    openModal(e.target.dataset.modal);
  }
  if (e.key === 'Escape') {
    if (modal.classList.contains('is-open')) closeModal();
    if (lb.classList.contains('is-open')) closeLb();
    if (menu.classList.contains('is-open')) closeMenu();
  }
});

/* кнопки внутри модалки */
modalBody.addEventListener('click', e => {
  const btn = e.target.closest('[data-mcta]');
  if (!btn) return;
  const kind = btn.dataset.kind || '';
  if (btn.dataset.mcta === 'cfg') {
    const t = btn.dataset.cfgtype;
    if (t) setCfgType(t, true);
    closeModal();
    document.getElementById('configurator').scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast('Тип проекта подставлен в конфигуратор — выберите размер и материалы');
  } else {
    closeModal();
    setKind(kind);
    document.getElementById('contacts').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => { const n = $('#inName'); if (n) n.focus({ preventScroll: true }); }, 500);
  }
});

/* =========================================================
   3. ЛАЙТБОКС ГАЛЕРЕИ
   ========================================================= */
const galleryBtns = $$('#gallery .gal-btn');
const GALLERY = galleryBtns.map(b => {
  const img = b.querySelector('img');
  return { src: img.getAttribute('src'), alt: img.getAttribute('alt') || '', cap: b.querySelector('span').textContent.trim() };
});
const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbCount = $('#lbCount');
let lbIdx = 0;

function showLb(i) {
  lbIdx = (i + GALLERY.length) % GALLERY.length;
  const g = GALLERY[lbIdx];
  lbImg.src = g.src;
  lbImg.alt = g.alt;
  lbCap.innerHTML = '<b>' + (lbIdx + 1) + '</b>' + g.cap;
  lbCount.textContent = (lbIdx + 1) + ' / ' + GALLERY.length;
}
function openLb(i) {
  showLb(i);
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLb() {
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
galleryBtns.forEach((b, i) => b.addEventListener('click', () => openLb(i)));
$('#lbPrev').addEventListener('click', () => showLb(lbIdx - 1));
$('#lbNext').addEventListener('click', () => showLb(lbIdx + 1));
$('#lbClose').addEventListener('click', closeLb);
lb.addEventListener('click', e => {
  if (e.target === lb || e.target.classList.contains('lb-fig')) closeLb();
});
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('is-open')) return;
  if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
  if (e.key === 'ArrowRight') showLb(lbIdx + 1);
});

/* =========================================================
   4. ОТЗЫВЫ: раскрытие текста и показ ещё 2 отзывов
   ========================================================= */
$$('.rev-more').forEach(btn => {
  btn.addEventListener('click', () => {
    const p = btn.previousElementSibling;
    const open = p.classList.toggle('is-open');
    btn.textContent = open ? 'Свернуть' : 'Читать полностью';
  });
});
const revShowAll = $('#revShowAll');
if (revShowAll) {
  revShowAll.addEventListener('click', () => {
    $$('.rev-extra').forEach(el => el.classList.add('is-shown'));
    revShowAll.style.display = 'none';
  });
}

/* =========================================================
   5. АККОРДЕОН FAQ
   ========================================================= */
$$('#acc .acc-item').forEach(item => {
  const btn = $('.acc-btn', item);
  const panel = $('.acc-panel', item);
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');
    if (isOpen) {
      panel.style.maxHeight = panel.scrollHeight + 'px';
      requestAnimationFrame(() => { panel.style.maxHeight = '0px'; });
      item.classList.remove('is-open');
    } else {
      item.classList.add('is-open');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
  /* после анимации снимаем ограничение, чтобы контент не обрезался при ресайзе */
  panel.addEventListener('transitionend', () => {
    if (item.classList.contains('is-open')) panel.style.maxHeight = 'none';
  });
});

/* =========================================================
   6. КОНФИГУРАТОР ПРОЕКТА (тёмный остров)
   ========================================================= */
const CFG_TYPES = {
  kitchen: 'Кухня', wardrobe: 'Шкаф-купе', dressing: 'Гардеробная',
  hall: 'Прихожая и гостиная', office: 'Мебель для офиса', trade: 'Торговое оборудование'
};
const CFG_SIZES = { small: 'небольшой', medium: 'средний', large: 'большой' };
const CFG_MATS = {
  plastic: ['Пластик', '#EFE8DA'],
  acrylic: ['Акриловый пластик', '#3C4B66'],
  mdf: ['МДФ', '#C08A57'],
  stone: ['Искусственный камень', '#D9D4CB'],
  alu: ['Алюминиевый профиль', '#9FA7B2'],
  glass: ['Стекло с УФ-печатью', '#8FD0DA']
};
const CFG_EXTRAS = { led: 'LED-подсветка', mirror: 'Зеркальные фасады', delivery: 'Доставка и монтаж' };
const CFG_KIND = {
  kitchen: 'Кухня', wardrobe: 'Шкаф-купе', dressing: 'Гардеробная',
  hall: 'Прихожая, гостиная, спальня, детская', office: 'Мебель для офиса', trade: 'Торговое оборудование'
};

const cfg = { type: 'kitchen', size: 'medium', mats: [], extras: [] };
const cfgStage = $('#cfgStage');
const cfgCap = $('#cfgCap');
const cfgTitle = $('#cfgTitle');
const cfgChips = $('#cfgChips');

/* Схематичный предпросмотр: фасады перекрашиваются под выбранный материал */
function cfgPreviewHtml() {
  const t = cfg.type;
  const variant = t === 'kitchen' ? 'kitchen' : t === 'trade' ? 'trade' : t === 'office' ? 'office' : 'wardrobe';
  const mirror = cfg.extras.indexOf('mirror') > -1;
  if (variant === 'kitchen') {
    return '<div class="pv pv-kitchen"><div class="k-upper"><i class="glass"></i><i></i><i></i></div><div class="k-led"></div><div class="k-counter"></div><div class="k-lower"><i></i><i></i><i class="' + (mirror ? 'mirror' : '') + '"></i></div></div>';
  }
  if (variant === 'trade') {
    return '<div class="pv pv-trade"><div class="t-frame"><i></i><i class="alt"></i><i class="' + (mirror ? 'mirror' : '') + '"></i><i class="alt"></i><i></i></div><div class="t-led"></div></div>';
  }
  if (variant === 'office') {
    return '<div class="pv pv-office"><div class="o-top"><i></i><i></i></div><div class="o-desk"></div><div class="o-cab"><i></i><i class="' + (mirror ? 'mirror' : '') + '"></i></div></div>';
  }
  return '<div class="pv pv-wardrobe"><div class="w-case"><i></i><i class="' + (mirror ? 'mirror' : '') + '"></i><i></i></div><div class="w-line"></div></div>';
}

function renderCfg() {
  const fa = cfg.mats.length ? CFG_MATS[cfg.mats[0]][1] : '#EDE7DA';
  const fb = cfg.mats.length > 1 ? CFG_MATS[cfg.mats[1]][1] : fa;
  const led = cfg.extras.indexOf('led') > -1;
  cfgStage.className = 'stage' + (led ? ' has-led' : '');
  cfgStage.style.setProperty('--fa', fa);
  cfgStage.style.setProperty('--fb', fb);
  cfgStage.innerHTML = cfgPreviewHtml();

  const typeLabel = CFG_TYPES[cfg.type];
  const sizeLabel = CFG_SIZES[cfg.size];
  cfgCap.textContent = typeLabel + ' · ' + sizeLabel + ' размер';
  cfgTitle.textContent = typeLabel + ' · ' + sizeLabel + ' размер';

  const chips = [];
  cfg.mats.forEach(k => {
    chips.push('<span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:' + CFG_MATS[k][1] + ';margin-right:6px;vertical-align:0"></i>' + CFG_MATS[k][0] + '</span>');
  });
  cfg.extras.forEach(k => chips.push('<span>' + CFG_EXTRAS[k] + '</span>'));
  cfgChips.innerHTML = chips.length ? chips.join('') : '<span>Материалы не выбраны</span>';
}

/* Сборка текста конфигурации для заявки */
function cfgText() {
  const mats = cfg.mats.length ? cfg.mats.map(k => CFG_MATS[k][0]).join(', ') : 'не выбраны';
  const ex = cfg.extras.length ? cfg.extras.map(k => CFG_EXTRAS[k]).join(', ') : 'без дополнений';
  return 'Конфигурация из конфигуратора: ' + CFG_TYPES[cfg.type] + ' (' + CFG_SIZES[cfg.size] + ' размер). Материалы фасадов: ' + mats + '. Опции: ' + ex + '.';
}

function syncCfgButtons() {
  $$('[data-cfg="type"] button').forEach(b => b.classList.toggle('is-on', b.dataset.v === cfg.type));
  $$('[data-cfg="size"] button').forEach(b => b.classList.toggle('is-on', b.dataset.v === cfg.size));
  $$('[data-cfg="mat"] button').forEach(b => b.classList.toggle('is-on', cfg.mats.indexOf(b.dataset.v) > -1));
  $$('[data-cfg="extra"] button').forEach(b => b.classList.toggle('is-on', cfg.extras.indexOf(b.dataset.v) > -1));
}

function setCfgType(t, silent) {
  if (!CFG_TYPES[t]) return;
  cfg.type = t;
  syncCfgButtons();
  renderCfg();
  if (!silent) toast('Тип проекта: ' + CFG_TYPES[t]);
}

$$('[data-cfg]').forEach(seg => {
  const key = seg.dataset.cfg;
  $$('button', seg).forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.v;
      if (key === 'type') { cfg.type = v; }
      else if (key === 'size') { cfg.size = v; }
      else if (key === 'mat') {
        const i = cfg.mats.indexOf(v);
        if (i > -1) cfg.mats.splice(i, 1);
        else if (cfg.mats.length >= 3) { toast('Можно выбрать не больше трёх материалов — снимите один из отмеченных'); return; }
        else cfg.mats.push(v);
      }
      else if (key === 'extra') {
        const i = cfg.extras.indexOf(v);
        if (i > -1) cfg.extras.splice(i, 1); else cfg.extras.push(v);
      }
      syncCfgButtons();
      renderCfg();
    });
  });
});

const cfgSend = $('#cfgSend');
if (cfgSend) {
  cfgSend.addEventListener('click', () => {
    leadState.cfg = cfgText();
    setKind(CFG_KIND[cfg.type]);
    composeComment();
    document.getElementById('contacts').scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast('Конфигурация добавлена в форму заявки ✓');
    setTimeout(() => { const n = $('#inName'); if (n) n.focus({ preventScroll: true }); }, 500);
  });
}

/* =========================================================
   7. ЗАЯВКА: позиции прайса + конфигуратор + комментарий
   ========================================================= */
const leadState = { items: new Map(), cfg: '', user: '' };
const kindSelect = $('#inKind');
const commentArea = $('#inComment');
let composing = false;

function setKind(value) {
  if (!kindSelect || !value) return;
  const opt = Array.from(kindSelect.options).find(o => o.value === value);
  kindSelect.value = opt ? opt.value : 'Другое';
  const f = $('#fKind'); if (f) f.classList.remove('is-error');
}

function composeComment() {
  const parts = [];
  if (leadState.cfg) parts.push(leadState.cfg);
  if (leadState.items.size) {
    const lines = Array.from(leadState.items.values()).map(i =>
      '• ' + i.name + ' — ' + i.price + (i.price === 'по запросу' ? '' : ' / ' + i.unit));
    parts.push('Интересует из прайса:\n' + lines.join('\n'));
  }
  if (leadState.user) parts.push('Комментарий: ' + leadState.user);
  composing = true;
  commentArea.value = parts.join('\n\n');
  composing = false;
}

if (commentArea) {
  commentArea.addEventListener('input', () => {
    if (composing) return;
    leadState.user = commentArea.value.replace(/^Комментарий:\s*/, '').trim();
  });
}

document.addEventListener('click', e => {
  const btn = e.target.closest('.add');
  if (!btn) return;
  const name = btn.dataset.name;
  if (!name) return;
  if (leadState.items.has(name)) {
    leadState.items.delete(name);
    btn.classList.remove('is-added');
    btn.textContent = '+ В заявку';
    toast('Убрано из заявки');
  } else {
    leadState.items.set(name, { name: name, price: btn.dataset.price || 'по запросу', unit: btn.dataset.unit || 'шт.' });
    btn.classList.add('is-added');
    btn.textContent = '✓ В заявке';
    toast('Добавлено в заявку: ' + name);
    if (kindSelect && (!kindSelect.value || kindSelect.value === 'Комплектующие из прайса')) setKind('Комплектующие из прайса');
  }
  composeComment();
});

/* =========================================================
   8. ФОРМА ЗАЯВКИ: маска телефона, валидация, отправка
   ========================================================= */
const form = $('#leadForm');
const phoneInput = $('#inPhone');
const nameInput = $('#inName');

/* RU-маска: всегда +7 (XXX) XXX-XX-XX */
if (phoneInput) {
  phoneInput.addEventListener('input', e => {
    let d = e.target.value.replace(/\D/g, '');
    if (!d) { e.target.value = ''; return; }
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);
    let res = '+7';
    if (d.length > 1) res += ' (' + d.slice(1, 4);
    if (d.length >= 5) res += ') ' + d.slice(4, 7);
    if (d.length >= 8) res += '-' + d.slice(7, 9);
    if (d.length >= 10) res += '-' + d.slice(9, 11);
    e.target.value = res;
    $('#fPhone').classList.remove('is-error');
  });
  phoneInput.addEventListener('focus', () => {
    if (!phoneInput.value) phoneInput.value = '+7 (';
  });
  phoneInput.addEventListener('blur', () => {
    if (phoneInput.value.replace(/\D/g, '').length <= 1) phoneInput.value = '';
  });
}
if (nameInput) nameInput.addEventListener('input', () => $('#fName').classList.remove('is-error'));
if (kindSelect) kindSelect.addEventListener('change', () => $('#fKind').classList.remove('is-error'));

function validateForm() {
  let ok = true;
  const name = nameInput.value.trim();
  if (name.length < 2) { $('#fName').classList.add('is-error'); ok = false; }
  const digits = phoneInput.value.replace(/\D/g, '');
  if (digits.length !== 11) { $('#fPhone').classList.add('is-error'); ok = false; }
  if (!kindSelect.value) { $('#fKind').classList.add('is-error'); ok = false; }
  const consent = $('#inConsent');
  if (!consent.checked) { $('#consentWrap').classList.add('is-error'); ok = false; } else { $('#consentWrap').classList.remove('is-error'); }
  return ok;
}

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm()) {
      const firstErr = $('.field.is-error');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast('Проверьте выделенные поля');
      return;
    }
    const payload = {
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      kind: kindSelect.value,
      comment: commentArea.value.trim()
    };

    /* Если задан LEAD_ENDPOINT — отправляем данные (JSON POST).
       Пустой адрес = демо-режим: показываем подтверждение без сети. */
    const finish = () => {
      form.style.display = 'none';
      const ok = $('#formOk');
      ok.classList.add('is-on');
      $('#formOkText').textContent = payload.name + ', спасибо! Заявка на «' + payload.kind + '» сформирована. Перезвоним на ' + payload.phone + ' в рабочее время (пн–пт, 8:30–18:00). Если нужно быстрее — звоните: +7 (3452) 27-48-10.';
      ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      toast('Заявка сформирована ✓');
    };

    if (LEAD_ENDPOINT) {
      const btn = $('#formSubmit');
      btn.disabled = true; btn.textContent = 'Отправляем…';
      fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); finish(); })
        .catch(() => { btn.disabled = false; btn.textContent = 'Отправить заявку'; toast('Не удалось отправить. Позвоните: +7 (3452) 27-48-10'); });
    } else {
      finish();
    }
  });
}

/* =========================================================
   9. МОБИЛЬНОЕ МЕНЮ
   ========================================================= */
const menu = $('#menu');
const burger = $('#burger');
function openMenu() {
  menu.classList.add('is-open');
  menu.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
if (burger) burger.addEventListener('click', openMenu);
$('#menuClose').addEventListener('click', closeMenu);
$$('[data-menu-link]', menu).forEach(a => a.addEventListener('click', closeMenu));

/* =========================================================
   10. СТАРТ
   ========================================================= */
syncCfgButtons();
renderCfg();
