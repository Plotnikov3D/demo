/* ============================================================
   «Потолок Маркет» — script.js
   Данные: каталог (14 направлений), прайс (22 сметы из
   старого сайта), фото работ, акционная ставка 430 ₽/м².
   ============================================================ */
'use strict';

const LEAD_ENDPOINT = ""; // при необходимости укажите URL приёма заявок

/* ---------- Короткие помощники ---------- */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const fmt = (n) => Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ');
const num = (v) => { const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : 0; };
const digits = (v) => String(v).replace(/\D/g, '');

/* ============================================================
   КАТАЛОГ: 14 направлений из старого сайта
   cat: facture | profile | light | decor
   ============================================================ */
const CATS = [
  { id: 'all',     label: 'Все направления' },
  { id: 'facture', label: 'Фактуры полотна' },
  { id: 'profile', label: 'Теневые и конструкции' },
  { id: 'light',   label: 'Свет и карнизы' },
  { id: 'decor',   label: 'Декор и печать' }
];

const CAT_FULL = {
  facture: 'Фактуры полотна',
  profile: 'Теневые и конструкции',
  light:   'Свет и карнизы',
  decor:   'Декор и печать'
};

const CATALOG = [
  {
    id: 'mat', cat: 'facture', shortCat: 'Фактура', img: 'img/photo_08.png',
    title: 'Матовые потолки',
    alt: 'Белый матовый натяжной потолок на кухне со встраиваемыми светильниками',
    short: 'Выглядят как идеально побеленный потолок — мягкий свет без бликов.',
    full: 'Матовое полотно слегка шероховато на ощупь и не блестит: разница с глянцем — как между матовой и глянцевой фотографией. Устойчиво к повышенной влажности, перепадам температур и солнечным лучам, конденсат на полотне не скапливается, а уход сводится к обычному мытью. В каталоге более 20 оттенков — в 8 из 10 случаев дизайнеры интерьеров выбирают именно матовые потолки.',
    specs: [
      ['Марки полотна', 'MSD Classic, MSD Evolution, BAUF (Германия), TEQTUM KM2'],
      ['Цвета', 'более 20 оттенков'],
      ['Ширина полотна', '200 / 320 / 540 см'],
      ['Свойства', 'влагостойкое, не боится солнца, без конденсата'],
      ['Уход', 'легко моется, не требует дополнительного ухода']
    ],
    priceTitle: 'Белое матовое полотно — 430 ₽/м² с монтажом по акции',
    priceText: 'Ширина полотна 2,0 м, при общем заказе более 30 м². Для другого цвета, ширины или площади — расчёт после бесплатного замера.',
    opt: 'Фактуры полотна: матовые, сатиновые, глянцевые, стилизованные'
  },
  {
    id: 'satin', cat: 'facture', shortCat: 'Фактура', img: 'img/photo_05.jpg',
    title: 'Сатиновые потолки',
    alt: 'Сатиновый белый натяжной потолок в коридоре со встраиваемыми светильниками',
    short: 'Мягкий перламутровый блеск — что-то среднее между матовым и глянцем.',
    full: 'Сатиновые потолки похожи на ткань: дают мягкий рассеянный свет и лёгкий перламутровый отблеск. Это средний вариант между глянцевыми и матовыми полотнами — подходит для спален, гостиных и детских, где не хочется зеркального эффекта.',
    specs: [
      ['Фактуры', 'белый, цветной, Evolution'],
      ['Ширина полотна', '320 / 540 см'],
      ['Эффект', 'мягкий перламутровый блеск, «как ткань»'],
      ['Полотно', 'MSD Classic (S)']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Цена зависит от площади, ширины полотна и освещения. Ориентир по прайсу: санузел 4 м² — 4 960 ₽, детская 6 м² — 5 350 ₽, гостиная 10 м² — 7 950 ₽ с установкой.',
    opt: 'Фактуры полотна: матовые, сатиновые, глянцевые, стилизованные'
  },
  {
    id: 'gloss', cat: 'facture', shortCat: 'Фактура', img: 'img/photo_04.jpg',
    title: 'Глянцевые потолки',
    alt: 'Глянцевый натяжной потолок с трековыми и встраиваемыми светильниками',
    short: 'Гладкая зеркальная поверхность — визуально увеличивает комнату.',
    full: 'Главное свойство глянцевых потолков — гладкая зеркальная поверхность полотна. Она отражает свет и делает помещение визуально выше, поэтому глянец чаще выбирают для невысоких комнат, кухонь и коридоров. Доступны белые, цветные и фактурные варианты: облака, галактика, металлик, перламутр.',
    specs: [
      ['Фактуры', 'белый, цветной, облака (глянец), галактика, металлик, перламутр'],
      ['Ширина полотна', '320 / 540 см'],
      ['Эффект', 'гладкая зеркальная поверхность'],
      ['Где чаще заказывают', 'кухни, коридоры, невысокие комнаты']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Ориентир по прайсу: коридор 3 м² без шва — 3 890 ₽, кухня 12 м² с люстрой — 11 130 ₽, спальня 9 м² цветной — 7 640 ₽ с установкой.',
    opt: 'Фактуры полотна: матовые, сатиновые, глянцевые, стилизованные'
  },
  {
    id: 'styled', cat: 'facture', shortCat: 'Фактура', img: 'img/photo_10.jpg',
    title: 'Стилизованные потолки',
    alt: 'Цветной натяжной потолок со световой линией по периметру',
    short: 'Имитация мрамора, дерева, бетона и других материалов.',
    full: 'Стилизованные полотна имитируют поверхность разных материалов — мрамора, дерева, бетона, штукатурки, перламутра и металлика. Такой потолок становится частью дизайн-проекта: подбираем фактуру под интерьер и согласовываем образцы до монтажа.',
    specs: [
      ['Фактуры', 'мрамор, дерево, бетон, «вдохновение», штукатурка'],
      ['Дополнительно', 'галактика, перламутр, металлик, кожа'],
      ['Фактурные полотна', 'St, Dream, Se, Brocade, Volour'],
      ['Ширина полотна', '320 см']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Фактурные и стилизованные полотна считаются индивидуально: цена зависит от выбранной фактуры, ширины полотна и конструкции.',
    opt: 'Фотопечать, резные и стилизованные потолки'
  },
  {
    id: 'shadow', cat: 'profile', shortCat: 'Профиль', img: 'img/photo_10.jpg',
    title: 'Теневые потолки',
    alt: 'Натяжной потолок с теневым профилем и ровной световой линией у стены',
    short: 'Без плинтуса: полотно уходит в тень специального профиля.',
    full: 'Теневой профиль даёт тонкую ровную тень по периметру — потолок выглядит «парящим» без маскировочной ленты. Используем алюминиевый профиль AL (Premium) и ПВХ (Standart), в том числе на внешних углах. Часто комбинируем с матовым белым полотном MSD Classic шириной 320 и 540 см.',
    specs: [
      ['Профиль', 'теневой алюминиевый AL (Premium), теневой ПВХ (Standart)'],
      ['Плинтус', 'не используется — ровная теневая линия по периметру'],
      ['Углы', 'внешние углы с профилем EuroKraab'],
      ['Объект из портфолио', 'ЖК «Янтарная долина», Крауля, 170']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Теневой профиль считается по погонным метрам периметра. Точная смета — после замера; примеры готовых объектов смотрите в разделе «Фото работ».',
    opt: 'Теневые, парящие, двухуровневые потолки'
  },
  {
    id: 'float', cat: 'profile', shortCat: 'Профиль', img: 'img/photo_09.jpg',
    title: 'Парящие потолки',
    alt: 'Парящий натяжной потолок со светодиодной подсветкой по периметру',
    short: 'Светящийся зазор по периметру из светодиодной ленты.',
    full: 'Эффект парящего потолка создаётся специальным профилем и светодиодной лентой: по периметру остаётся светящийся зазор. Это мягкая фоновая подсветка — вечером можно выключить верхний свет и оставить только контур. Хорошо сочетается со световыми линиями и трек-системами.',
    specs: [
      ['Конструкция', 'специальный профиль + светодиодная лента'],
      ['Свет', 'контурная подсветка по периметру'],
      ['Комбинации', 'световые линии, трек-системы, ниши под карниз'],
      ['Назначение', 'фоновая подсветка гостиных и спален']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Цена зависит от периметра, типа ленты и профиля. Ленты и комплектующие можно заказать у нас — всё в одном договоре.',
    opt: 'Теневые, парящие, двухуровневые потолки'
  },
  {
    id: 'double', cat: 'profile', shortCat: 'Профиль', img: 'img/photo_06.jpg',
    title: 'Двухуровневые потолки',
    alt: 'Двухуровневый натяжной потолок с теневым профилем и потолочным светильником',
    short: 'Конструкции любой формы на системе алюминиевых профилей.',
    full: 'Двухуровневые потолки собирают на профессиональной системе алюминиевых профилей DOUBLE VISION. Конструкция может быть прямой, криволинейной и комбинированной, с подсветкой по контуру и нишами под освещение — например, двухуровневый потолок на кухне или в гостиной.',
    specs: [
      ['Система', 'профессиональные алюминиевые профили DOUBLE VISION'],
      ['Форма', 'прямые, криволинейные, комбинированные'],
      ['Свет', 'контурная подсветка, ниши, световые линии'],
      ['Объекты', 'двухуровневые потолки на кухне и в гостиной']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Расчёт конструкции индивидуальный: учитываются форма, перепад уровней, подсветка и количество комплектующих.',
    opt: 'Теневые, парящие, двухуровневые потолки'
  },
  {
    id: 'classic', cat: 'profile', shortCat: 'Профиль', img: 'img/photo_08.png',
    title: 'Классический ПВХ с плинтусом',
    alt: 'Классический матовый натяжной потолок с плинтусом на багете ПВХ',
    short: 'Профиль ПВХ и плинтус (маскировочная лента) по периметру.',
    full: 'Классический вариант: полотно заводится в стеновой багет ПВХ, а стык закрывается плинтусом — маскировочной лентой в цвет. Надёжное решение для квартир и домов, самое доступное по стоимости. Багет и плинтус считаются по погонным метрам периметра.',
    specs: [
      ['Профиль', 'стеновой багет ПВХ'],
      ['Отделка', 'плинтус (маскировочная лента) в цвет полотна'],
      ['Расчёт', 'багет и плинтус — по погонным метрам периметра'],
      ['Пример из прайса', 'Кухня 8 м² — 6 585 ₽ с установкой']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Ориентир по прайсу: ванная 4 м² — 4 440 ₽, детская 6 м² — 5 350 ₽, кухня 8 м² — 6 585 ₽ с установкой.',
    opt: 'Расчёт стоимости потолка'
  },
  {
    id: 'lines', cat: 'light', shortCat: 'Свет', img: 'img/photo_07.jpg',
    title: 'Световые линии',
    alt: 'Натяжной потолок со световыми линиями в виде геометрического рисунка',
    short: 'SLOTT и Flexy — выразительная альтернатива люстре.',
    full: 'Световые линии — оригинальная альтернатива светильникам и люстрам: линейные светильники дают ровный свет и подчёркивают геометрию потолка. Рекомендуем устанавливать в гостиные, кухни, детские, прихожие, студии, ванные и офисы. Системы SLOTT (3 вида интеграции освещения) и Flexy, включая нишевые световые линии.',
    specs: [
      ['Системы', 'SLOTT (3 вида интеграции освещения), Flexy'],
      ['Типы', 'встраиваемые линии, нишевые линии SLOTT'],
      ['Где рекомендуем', 'гостиные, кухни, детские, прихожие, студии, ванные, офисы'],
      ['Пример из портфолио', 'геометрические линии в санузле — фото в галерее']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Цена зависит от протяжённости линий, системы (SLOTT или Flexy) и типа интеграции. Учитывается на замере вместе с раскладкой потолка.',
    opt: 'Световые линии и трек-системы'
  },
  {
    id: 'track', cat: 'light', shortCat: 'Свет', img: 'img/photo_04.jpg',
    title: 'Трек-системы',
    alt: 'Трек-система с поворотными светильниками на натяжном потолке',
    short: 'LumFer Track 25 Light, накладные треки и магнитная Flexy magnetic.',
    full: 'Трековые светильники на шинопроводе выполняют функции акцентированного и общего освещения. Ставим встраиваемые и накладные трек-системы LumFer Track 25 Light, магнитную систему Flexy magnetic, а также конструкции под трек на этапе монтажа потолка.',
    specs: [
      ['Оборудование', 'LumFer Track 25 Light, накладные трек-системы'],
      ['Магнитная система', 'Flexy magnetic'],
      ['Конструкция', 'закладная под трек на этапе монтажа потолка'],
      ['Пример из прайса', 'Кухня 8 м² с треком — 8 415 ₽ с установкой']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Считается по количеству метров трека, числу светильников и типу системы. Ориентир: кухня 8 м² с конструкцией под трек — 8 415 ₽ с установкой.',
    opt: 'Световые линии и трек-системы'
  },
  {
    id: 'spots', cat: 'light', shortCat: 'Свет', img: 'img/photo_05.jpg',
    title: 'Встраиваемые светильники',
    alt: 'Встраиваемые точечные светильники в натяжном потолке коридора',
    short: 'Более 100 вариантов: ECOLA, ARLIGHT, FERON.',
    full: 'Встраиваемые точечные светильники — базовое освещение потолка. Подбираем приборы под интерьер: ECOLA, ARLIGHT, FERON, встраиваемый BH53 и подвесные модели. По акции за каждые 2 метра потолка дарим светильник Ecola H4 белый и лампу 7 Вт при заказе установки светильников.',
    specs: [
      ['Производители', 'ECOLA, ARLIGHT, FERON'],
      ['Модели', 'встраиваемый BH53, подвесные и накладные'],
      ['Ассортимент', 'более 100 вариантов'],
      ['Подарок по акции', 'за каждые 2 м потолка — Ecola H4 белый и лампа 7 Вт']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Цена зависит от количества светильников и модели. Ориентир: коридор 6 м² с 6 светильниками — 7 550 ₽, коридор 5 м² с 8 светильниками — 8 350 ₽ с установкой.',
    opt: 'Светильники и карнизы в нише'
  },
  {
    id: 'cornice', cat: 'light', shortCat: 'Карнизы', img: 'img/photo_03.jpg',
    title: 'Карнизы в нише',
    alt: 'Скрытый карниз для штор в нише натяжного потолка с подсветкой',
    short: 'Flexy GARDINA2, ПК-15, пластиковые и профиль-карниз для ванной.',
    full: 'Скрытые карнизы для штор монтируются в нишу потолка: Flexy GARDINA2 (П-образная ниша с подсветкой), ПК-15 (ниша со встроенным карнизом), двух- и трёхрядные пластиковые карнизы, однорядный slott motion с возможностью установки электропривода и профиль-карниз для ванной. Конструкцию и комплектацию согласуем до монтажа.',
    specs: [
      ['Системы', 'Flexy GARDINA2, ПК-15, slott motion, профиль-карниз ПВХ'],
      ['Пластиковые карнизы', 'двух- и трёхрядные, на потолок и в нишу'],
      ['Для ванной', 'профиль-карниз для шторы, встроенный в потолок'],
      ['Условия', 'акции и подарки уточняйте у менеджеров на замере']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Карниз и ниша считаются по погонным метрам. В прайсе карниз уже входит в примеры: детская 6 м² — 5 350 ₽, гостиная 15 м² — 10 780 ₽ с установкой.',
    opt: 'Светильники и карнизы в нише'
  },
  {
    id: 'print', cat: 'decor', shortCat: 'Декор', img: 'img/photo_07.jpg',
    title: 'Фотопечать',
    alt: 'Декоративный натяжной потолок с подсветкой и рисунком',
    short: 'Печать на полотне, которая проявляется при включении подсветки.',
    full: 'Фотопечать на натяжном потолке — печать на полотне и фабричная фотопечать ЭСФ. Отдельное решение — фотопечать, которая проявляется при включении подсветки: днём это ровный потолок, вечером — светящийся рисунок. Комбинируется с контурной подсветкой и световыми линиями.',
    specs: [
      ['Варианты', 'печать на полотне, фабричная фотопечать ЭСФ'],
      ['Эффект', 'фотопечать проявляется при включении подсветки'],
      ['Ширина полотна', '320 см'],
      ['Комбинации', 'контурная подсветка, световые линии']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Цена зависит от площади печати, выбранного изображения и подсветки. Макет согласуем до производства.',
    opt: 'Фотопечать, резные и стилизованные потолки'
  },
  {
    id: 'carved', cat: 'decor', shortCat: 'Декор', img: 'img/photo_09.jpg',
    title: 'Резные потолки',
    alt: 'Натяжной потолок со световыми линиями сложной формы',
    short: 'Композиция из двух полотен с подсветкой.',
    full: 'Резные натяжные потолки — композиция из двух полотен с подсветкой между ними: узор вырезается по эскизу и собирается на объекте. Сложное декоративное решение для гостиных, спален и общественных пространств; проект согласуем до монтажа.',
    specs: [
      ['Конструкция', 'композиция из двух полотен с подсветкой'],
      ['Изготовление', 'резка по эскизу, сборка на объекте'],
      ['Где уместно', 'гостиные, спальни, общественные пространства'],
      ['Этап', 'проект согласуем до монтажа']
    ],
    priceTitle: 'Стоимость — после бесплатного замера',
    priceText: 'Расчёт индивидуальный: зависит от эскиза, количества полотен и подсветки. Эскиз и смету согласуем до монтажа.',
    opt: 'Фотопечать, резные и стилизованные потолки'
  }
];

/* ============================================================
   ПРАЙС: 22 готовые сметы со старого сайта (главная + /price)
   group — вкладка, tag — помещение и площадь, price — с установкой
   ============================================================ */
const PRICE_GROUPS = [
  { id: 'all',      label: 'Все расчёты' },
  { id: 'bath',     label: 'Ванные и санузлы' },
  { id: 'kitchen',  label: 'Кухни' },
  { id: 'kids',     label: 'Детские' },
  { id: 'living',   label: 'Гостиные и спальни' },
  { id: 'hall',     label: 'Коридоры' },
  { id: 'business', label: 'Магазины и офисы' }
];

const PRICES = [
  /* --- Ванные и санузлы --- */
  { group: 'bath', tag: 'Ванная · 4 м²', area: 4, title: 'Натяжной потолок в ванную', price: 4440,
    lines: ['Матовое белое полотно MSD Classic (S), ширина 320 см', 'Стойка для светильника и отверстие — 4 шт.', 'Багет стеновой ПВХ 8 м.п. + плинтус белый 8 м.п.'],
    foot: 'MSD Classic (S) · 4 м²' },
  { group: 'bath', tag: 'Санузел · 4 м²', area: 4, title: 'Натяжной потолок в санузел', price: 4960,
    lines: ['Сатиновое белое полотно MSD Classic (S), ширина 320 см', 'Стойка для светильника и отверстие — 5 шт.', 'Багет стеновой ПВХ 8 м.п. + плинтус белый 8 м.п.'],
    foot: 'MSD Classic (S) · 4 м²' },
  { group: 'bath', tag: 'Санузел · 6 м²', area: 6, title: 'Натяжной потолок в санузел', price: 6370,
    lines: ['Багет ПВХ 10 м.п. + плинтус белый 10 м.п.', 'Стойка для светильника и отверстие — 2 шт.'],
    foot: 'Багет 10 м.п. · 2 светильника' },

  /* --- Кухни --- */
  { group: 'kitchen', tag: 'Кухня · 8 м²', area: 8, title: 'Матовый потолок на кухне', price: 6585,
    lines: ['Матовое белое полотно MSD Classic (S), ширина 320 см', 'Стойка для светильника — 2 шт., установка вентиляции — 1 шт.', 'Багет ПВХ 11 м.п. + плинтус белый 11 м.п.'],
    foot: 'MSD Classic (S) · 8 м²' },
  { group: 'kitchen', tag: 'Кухня · 8 м²', area: 8, title: 'Потолок с конструкцией под трек', price: 8415,
    lines: ['Сатиновое белое полотно MSD Classic (S), ширина 320 см', 'Установка вентиляции — 1 шт.', 'Конструкция для трека с установкой — 2 м.п.', 'Багет ПВХ 12 м.п. + плинтус белый 12 м.п.'],
    foot: 'С треком · 8 м²' },
  { group: 'kitchen', tag: 'Кухня · 12 м²', area: 12, title: 'Глянцевый потолок с люстрой', price: 11130,
    lines: ['Глянцевое белое полотно MSD Classic (S), ширина 320 см', 'Окантовка и отверстие — 1 шт., закладная под люстру — 1 шт.', 'Стойка для светильника — 2 шт.', 'Багет ПВХ 14 м.п. + плинтус 14 м.п., карниз ПВХ 2 м.п.'],
    foot: 'MSD Classic (S) · 12 м²' },

  /* --- Детские --- */
  { group: 'kids', tag: 'Детская · 6 м²', area: 6, title: 'Сатиновый потолок в детскую', price: 5350,
    lines: ['Сатиновое белое полотно MSD Classic (S), ширина 320 см', 'Стойка для светильника и отверстие — 2 шт.', 'Багет ПВХ 8 м.п. + плинтус 8 м.п., карниз ПВХ 1 м.п.'],
    foot: 'MSD Classic (S) · 6 м²' },
  { group: 'kids', tag: 'Детская · 9 м²', area: 9, title: 'Матовый потолок без шва', price: 6580,
    lines: ['Матовое белое полотно, ширина 3,5 м — без шва', 'Багет ПВХ 12 м.п. + плинтус белый 12 м.п.', 'Обработка углов — 4 шт., стойка и отверстие под люстру — 1 шт.'],
    foot: 'Без шва · 3,5 м' },
  { group: 'kids', tag: 'Детская · 13,5 м²', area: 13.5, title: 'Потолок MSD Classic', price: 9950,
    lines: ['Полотно MSD Classic (S) — 13,5 м²', 'Багет стеновой ПВХ 15 м.п. + плинтус белый 15 м.п.'],
    foot: 'MSD Classic (S) · 13,5 м²' },

  /* --- Гостиные и спальни --- */
  { group: 'living', tag: 'Гостиная · 10 м²', area: 10, title: 'Сатиновый потолок без шва', price: 7950,
    lines: ['Сатиновое белое полотно без шва — 10 м²', 'Комплектацию уточним на бесплатном замере'],
    foot: 'Без шва · 10 м²' },
  { group: 'living', tag: 'Гостиная · 14 м²', area: 14, title: 'Матовый потолок 320 см', price: 13600,
    lines: ['Матовое белое полотно, ширина 320 см', 'Багет ПВХ 14 м.п. + плинтус белый 14 м.п.'],
    foot: 'Матовый · 14 м²' },
  { group: 'living', tag: 'Гостиная · 15 м²', area: 15, title: 'Матовый потолок с карнизом', price: 10780,
    lines: ['Матовое белое полотно MSD Classic (S), ширина 320 см', 'Окантовка и отверстие — 1 шт.', 'Багет ПВХ 16 м.п. + плинтус 16 м.п., карниз ПВХ 3 м.п.'],
    foot: 'MSD Classic (S) · 15 м²' },
  { group: 'living', tag: 'Гостиная · 18 м²', area: 18, title: 'Глянцевый цветной потолок', price: 13600,
    lines: ['Глянцевое цветное полотно MSD Classic (S), ширина 320 см', 'Обработка угла — 4 шт., окантовка и отверстие — 1 шт.', 'Стойка для светильника — 2 шт.', 'Багет ПВХ 18 м.п. + плинтус 18 м.п.'],
    foot: 'MSD Classic (S) · 18 м²' },
  { group: 'living', tag: 'Спальня · 9 м²', area: 9, title: 'Глянцевый цветной потолок', price: 7640,
    lines: ['Глянцевое цветное натяжное полотно — 9 м²', 'Комплектацию уточним на бесплатном замере'],
    foot: 'Цветной глянец · 9 м²' },
  { group: 'living', tag: 'Спальня · 12 м²', area: 12, title: 'Натяжной потолок в спальню', price: 8170,
    lines: ['Готовая смета из прайса компании — 12 м²', 'Фактуру и комплектацию согласуем на бесплатном замере'],
    foot: 'Готовый расчёт · 12 м²' },
  { group: 'living', tag: 'Спальня · 14 м²', area: 14, title: 'Потолок с обработкой углов', price: 9790,
    lines: ['Багет ПВХ 18 м.п. + плинтус белый 18 м.п.', 'Обработка углов — 4 шт.'],
    foot: 'Багет 18 м.п. · 4 угла' },

  /* --- Коридоры --- */
  { group: 'hall', tag: 'Коридор · 3 м²', area: 3, title: 'Глянцевый потолок без шва', price: 3890,
    lines: ['Глянцевое белое полотно без шва', 'Багет ПВХ 8 м.п. + плинтус белый 8 м.п.', 'Обработка углов — 5 шт.'],
    foot: 'Без шва · 3 м²' },
  { group: 'hall', tag: 'Коридор · 5 м²', area: 5, title: 'Потолок с 8 светильниками', price: 8350,
    lines: ['Обработка углов — 10 шт.', 'Труба — 1 шт.', 'Стойка и отверстие для светильника — 8 шт.'],
    foot: '8 светильников · 5 м²' },
  { group: 'hall', tag: 'Коридор · 6 м²', area: 6, title: 'Потолок с 6 светильниками', price: 7550,
    lines: ['Багет ПВХ 11 м.п. + плинтус белый 11 м.п.', 'Обработка углов — 8 шт.', 'Стойка и отверстие для светильника — 6 шт.'],
    foot: '6 светильников · 6 м²' },

  /* --- Магазины и офисы --- */
  { group: 'business', tag: 'Офис · 12 м²', area: 12, title: 'Натяжной потолок в офис', price: 8520,
    lines: ['Багет ПВХ 14 м.п. + плинтус белый 14 м.п.', 'Стойка и отверстие для светильника — 1 шт.'],
    foot: 'Офис · 12 м²' },
  { group: 'business', tag: 'Магазин · 30 м²', area: 30, title: 'Натяжной потолок в магазин', price: 24350,
    lines: ['Багет ПВХ 22 м.п. + плинтус белый 22 м.п.', 'Труба — 2 шт.'],
    foot: 'Магазин · 30 м²' },
  { group: 'business', tag: 'Автосалон · 64 м²', area: 64, title: 'Глянцевый цветной потолок без шва', price: 42800,
    lines: ['Глянцевое цветное полотно без шва', 'Багет ПВХ 32 м.п. + плинтус белый 32 м.п.', 'Обработка углов — 6 шт., стойка и отверстие для светильника — 9 шт.'],
    foot: 'Автосалон · 64 м²' }
];

/* ============================================================
   ФОТО РАБОТ: 9 фотографий, первое фото — крупная плитка
   ============================================================ */
const PHOTOS = [
  { src: 'img/photo_07.jpg', cap: 'Световые линии и геометрическая раскладка в санузле' },
  { src: 'img/photo_02.jpg', cap: 'Монтаж полотна бригадой «Потолок Маркет»' },
  { src: 'img/photo_03.jpg', cap: 'Скрытый карниз в нише с подсветкой' },
  { src: 'img/photo_04.jpg', cap: 'Трек-система и встраиваемые светильники' },
  { src: 'img/photo_06.jpg', cap: 'Двухуровневый потолок с теневым профилем' },
  { src: 'img/photo_05.jpg', cap: 'Матовый потолок со встроенными светильниками в коридоре' },
  { src: 'img/photo_08.png', cap: 'Матовый потолок на кухне со светильниками' },
  { src: 'img/photo_09.jpg', cap: 'Световые линии вдоль потолка' },
  { src: 'img/photo_10.jpg', cap: 'Цветной потолок со световой линией по периметру' }
];

const ARROW_SVG = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
const ZOOM_SVG  = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>';

/* ============================================================
   КАТАЛОГ: вкладки, карточки, модальное окно
   ============================================================ */
function renderCatalogTabs(active) {
  const box = $('#catalogTabs');
  box.innerHTML = CATS.map((c) => {
    const count = c.id === 'all' ? CATALOG.length : CATALOG.filter((i) => i.cat === c.id).length;
    const on = c.id === active;
    return `<button class="tab${on ? ' is-active' : ''}" type="button" role="tab" id="ctab-${c.id}" aria-selected="${on}" aria-controls="catalogGrid" tabindex="${on ? 0 : -1}" data-cat="${c.id}">${c.label}<span class="cnt">${count}</span></button>`;
  }).join('');
}

function renderCatalog(cat) {
  const items = cat === 'all' ? CATALOG : CATALOG.filter((i) => i.cat === cat);
  $('#catalogGrid').innerHTML = items.map((i) => `
    <article class="cat-card" role="button" tabindex="0" data-id="${i.id}" aria-label="${i.title} — открыть подробное описание">
      <div class="cat-media">
        <img src="${i.img}" alt="${i.alt || i.title}">
        <span class="cat-tag">${i.shortCat}</span>
      </div>
      <div class="cat-body">
        <h3>${i.title}</h3>
        <p>${i.short}</p>
        <span class="cat-more">Подробнее ${ARROW_SVG}</span>
      </div>
    </article>`).join('');
}

$('#catalogTabs').addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  renderCatalogTabs(tab.dataset.cat);
  renderCatalog(tab.dataset.cat);
  const fresh = $('#catalogTabs .tab.is-active');
  if (fresh) fresh.focus();
});

/* WAI-ARIA tablist: стрелки, Home, End — перенос фокуса по .tab */
$('#catalogTabs').addEventListener('keydown', (e) => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  const tabs = $$('.tab', $('#catalogTabs'));
  const i = tabs.indexOf(tab);
  let next = -1;
  if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
  else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = tabs.length - 1;
  if (next < 0) return;
  e.preventDefault();
  const target = tabs[next];
  const cat = target.dataset.cat;
  renderCatalogTabs(cat);
  renderCatalog(cat);
  target.focus();
});

$('#catalogGrid').addEventListener('click', (e) => {
  const card = e.target.closest('.cat-card');
  if (card) openProduct(card.dataset.id);
});

/* Карточки каталога: Enter/Space открывают модальное окно услуги */
$('#catalogGrid').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.cat-card');
  if (!card) return;
  e.preventDefault();
  openProduct(card.dataset.id);
});

/* ---------- Модальное окно ---------- */
const modal = $('#modal');
const modalContent = $('#modalContent');
let modalOpener = null;

function openProduct(id) {
  const item = CATALOG.find((i) => i.id === id);
  if (!item) return;
  modalOpener = document.activeElement;

  modalContent.innerHTML = `
    <div class="modal-hero">
      <img src="${item.img}" alt="${item.alt || item.title}">
      <span class="modal-tag">${CAT_FULL[item.cat] || 'Каталог'}</span>
    </div>
    <div class="modal-body">
      <h3 id="modalTitle">${item.title}</h3>
      <p>${item.full}</p>
      <dl class="modal-specs">
        ${item.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
      </dl>
      <div class="modal-price">
        <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20V4h6a4 4 0 0 1 0 8H7"/><path d="M5 16h9"/></svg>
        <div><b>${item.priceTitle}</b><span>${item.priceText}</span></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary" type="button" data-order="${item.id}">Рассчитать этот вариант</button>
        <a class="btn btn-light" href="tel:+73432271122">+7 (343) 227-11-22</a>
      </div>
    </div>`;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  const closeBtn = $('.modal-close', modal);
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (modalOpener && typeof modalOpener.focus === 'function') modalOpener.focus();
}

modal.addEventListener('click', (e) => {
  if (e.target.closest('[data-modal-close]')) closeModal();
  const orderBtn = e.target.closest('[data-order]');
  if (orderBtn) {
    const item = CATALOG.find((i) => i.id === orderBtn.dataset.order);
    if (item) {
      closeModal();
      prefillLead(item.opt, `Интересует направление: ${item.title}. ${item.priceTitle}.`);
    }
  }
});

/* ============================================================
   ПРАЙС: вкладки и карточки
   ============================================================ */
function renderPriceTabs(active) {
  $('#priceTabs').innerHTML = PRICE_GROUPS.map((g) => {
    const count = g.id === 'all' ? PRICES.length : PRICES.filter((p) => p.group === g.id).length;
    const on = g.id === active;
    return `<button class="tab${on ? ' is-active' : ''}" type="button" role="tab" id="ptab-${g.id}" aria-selected="${on}" aria-controls="priceGrid" tabindex="${on ? 0 : -1}" data-group="${g.id}">${g.label}<span class="cnt">${count}</span></button>`;
  }).join('');
}

/* Вкладка «Все расчёты»: 22 позиции компактным прайс-листом в две колонки.
   Клик по строке подставляет позицию в форму заявки. */
function renderPriceAll() {
  $('#priceAll').innerHTML = PRICES.map((p, idx) => `
    <button class="prow" type="button" data-price="${idx}" aria-label="${p.tag}: ${p.title} — ${fmt(p.price)} ₽ с установкой">
      <span class="prow-tag">${p.tag}</span>
      <span class="prow-title">${p.title}</span>
      <span class="prow-price">${fmt(p.price)} ₽</span>
    </button>`).join('');
}

function renderPrices(group) {
  const grid = $('#priceGrid');
  const all = $('#priceAll');
  if (group === 'all') {
    grid.classList.add('is-hidden');
    all.classList.add('is-active');
    return;
  }
  all.classList.remove('is-active');
  grid.classList.remove('is-hidden');
  const list = PRICES.filter((p) => p.group === group);
  grid.innerHTML = list.map((p) => {
    const idx = PRICES.indexOf(p);
    return `
    <article class="price-card">
      <div class="pc-top">
        <div class="pc-title"><small>${p.tag}</small>${p.title}</div>
        <div class="pc-price">${fmt(p.price)} ₽<small>с установкой</small></div>
      </div>
      <ul class="pc-list">${p.lines.map((l) => `<li>${l}</li>`).join('')}</ul>
      <div class="pc-foot">
        <span>${p.foot}</span>
        <button class="link-btn" type="button" data-price="${idx}">В заявку →</button>
      </div>
    </article>`;
  }).join('');
}

$('#priceTabs').addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  renderPriceTabs(tab.dataset.group);
  renderPrices(tab.dataset.group);
  const fresh = $('#priceTabs .tab.is-active');
  if (fresh) fresh.focus();
});

/* WAI-ARIA tablist: стрелки, Home, End — перенос фокуса по .tab */
$('#priceTabs').addEventListener('keydown', (e) => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  const tabs = $$('.tab', $('#priceTabs'));
  const i = tabs.indexOf(tab);
  let next = -1;
  if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
  else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = tabs.length - 1;
  if (next < 0) return;
  e.preventDefault();
  const target = tabs[next];
  const group = target.dataset.group;
  renderPriceTabs(group);
  renderPrices(group);
  target.focus();
});

function onPricePick(e) {
  const btn = e.target.closest('[data-price]');
  if (!btn) return;
  const p = PRICES[Number(btn.dataset.price)];
  if (!p) return;
  prefillLead('Расчёт стоимости потолка', `Интересует пример из прайса: ${p.tag} — «${p.title}», ${fmt(p.price)} ₽ с установкой.`);
}
$('#priceGrid').addEventListener('click', onPricePick);
$('#priceAll').addEventListener('click', onPricePick);

/* ============================================================
   КАЛЬКУЛЯТОР: площадь и ориентир по акционной ставке 430 ₽/м²
   ============================================================ */
const RATE = 430;          // акционная ставка, ₽/м² с монтажом
const MIN_ACC = 30;        // условие акции: общий заказ более 30 м²
const calcLen = $('#calcLen');
const calcWid = $('#calcWid');

function clampVal(v, lo, hi) {
  if (!Number.isFinite(v) || v <= 0) return lo;
  return Math.min(hi, Math.max(lo, Math.round(v * 2) / 2));
}

function nearestPrice(area) {
  let best = PRICES[0];
  let bestDiff = Infinity;
  PRICES.forEach((p) => {
    const d = Math.abs(p.area - area);
    if (d < bestDiff) { bestDiff = d; best = p; }
  });
  return best;
}

function updateCalc() {
  const L = clampVal(num(calcLen.value), 1, 20);
  const W = clampVal(num(calcWid.value), 1, 20);
  const S = Math.round(L * W * 10) / 10;

  const areaEl = $('#calcArea');
  const sumEl = $('#calcSum');
  const noteEl = $('#calcNote');
  const exEl = $('#calcExample');

  areaEl.textContent = fmt(S) + ' м²';

  if (S > MIN_ACC) {
    sumEl.textContent = '≈ ' + fmt(S * RATE) + ' ₽';
    sumEl.classList.remove('is-small');
    noteEl.innerHTML = `Ориентир по акции: ${fmt(S)} м² × 430 ₽/м² с монтажом — белое матовое полотно, ширина 2,0 м, общий заказ более 30 м².`;
  } else {
    sumEl.textContent = 'от 430 ₽/м²';
    sumEl.classList.add('is-small');
    noteEl.innerHTML = `Ставка 430 ₽/м² с монтажом действует при общем заказе более 30 м². Для помещения ${fmt(S)} м² точную стоимость назовём после бесплатного замера или по телефону +7 (343) 227-11-22.`;
  }

  const near = nearestPrice(S);
  exEl.innerHTML = `Ближайший пример из прайса: <b>${near.tag}</b> — <b>${fmt(near.price)} ₽</b> с установкой (${near.title.toLowerCase()}).`;
}

function stepCalc(targetId, delta) {
  const input = $('#' + targetId);
  const next = clampVal(num(input.value) + delta, 1, 20);
  // type="number" принимает только точку как разделитель — не заменяем на запятую,
  // иначе браузер очищает поле и расчёт сбрасывается
  input.value = String(next);
  updateCalc();
}

$$('.stepper button').forEach((b) => {
  b.addEventListener('click', () => stepCalc(b.dataset.target, parseFloat(b.dataset.step)));
});

[calcLen, calcWid].forEach((input) => {
  input.addEventListener('input', updateCalc);
  input.addEventListener('blur', () => {
    const v = clampVal(num(input.value), 1, 20);
    input.value = String(v); // см. комментарий выше: только точка
    updateCalc();
  });
});

$('#calcSend').addEventListener('click', () => {
  const L = clampVal(num(calcLen.value), 1, 20);
  const W = clampVal(num(calcWid.value), 1, 20);
  const S = Math.round(L * W * 10) / 10;
  const estimate = S > MIN_ACC
    ? `ориентир ${fmt(S * RATE)} ₽ по ставке 430 ₽/м²`
    : 'площадь меньше 30 м² — нужен расчёт менеджера';
  prefillLead('Расчёт стоимости потолка', `Расчёт с сайта: помещение ${L} × ${W} м = ${fmt(S)} м², ${estimate}.`);
});

/* ============================================================
   ФОРМА: предзаполнение из каталога, прайса и калькулятора
   ============================================================ */
function prefillLead(topic, comment) {
  const select = $('#leadTopic');
  const textarea = $('#leadComment');
  const formCard = $('#formCard');

  // Если заявка уже отправлена — возвращаем форму к вводу
  if (formCard.classList.contains('form-success')) {
    formCard.classList.remove('form-success');
    $('#formOk').classList.remove('show');
  }

  if (select && topic) {
    const option = Array.from(select.options).find((o) => o.value === topic);
    if (option) select.value = topic;
  }
  if (textarea && comment) textarea.value = comment;

  $('#contacts').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => {
    const name = $('#leadName');
    if (name) name.focus({ preventScroll: true });
  }, 520);
}

/* ---------- Маска телефона +7 (___) ___-__-__ ---------- */
function formatPhone(raw) {
  let d = digits(raw);
  if (!d) return '';
  if (d[0] === '8') d = '7' + d.slice(1);
  if (d[0] !== '7') d = '7' + d;
  d = d.slice(0, 11);
  let out = '+7';
  if (d.length > 1) out += ' (' + d.slice(1, 4);
  if (d.length >= 4) out += ') ' + d.slice(4, 7);
  if (d.length >= 8) out += '-' + d.slice(7, 9);
  if (d.length >= 10) out += '-' + d.slice(9, 11);
  return out;
}

const phoneInput = $('#leadPhone');
if (phoneInput) {
  phoneInput.addEventListener('focus', () => {
    if (!phoneInput.value) phoneInput.value = '+7 (';
  });
  phoneInput.addEventListener('input', () => {
    phoneInput.value = formatPhone(phoneInput.value);
  });
  phoneInput.addEventListener('blur', () => {
    if (digits(phoneInput.value).length <= 1) phoneInput.value = '';
  });
}

/* ---------- Валидация и отправка ---------- */
function setFieldError(wrapperSel, on) {
  const el = $(wrapperSel);
  if (el) el.classList.toggle('is-error', on);
}

const form = $('#leadForm');
if (form) {
  $('#leadName').addEventListener('input', () => setFieldError('#fName', false));
  $('#leadPhone').addEventListener('input', () => setFieldError('#fPhone', false));
  $('#leadConsent').addEventListener('change', () => $('#fConsent').classList.remove('is-error'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;

    const name = $('#leadName');
    if (name.value.trim().length < 2) { setFieldError('#fName', true); ok = false; }

    if (digits(phoneInput.value).length !== 11) { setFieldError('#fPhone', true); ok = false; }

    const consent = $('#leadConsent');
    if (!consent.checked) { $('#fConsent').classList.add('is-error'); ok = false; }

    if (!ok) {
      const firstError = form.querySelector('.field.is-error input');
      if (firstError) firstError.focus();
      return;
    }

    const payload = {
      name: name.value.trim(),
      phone: phoneInput.value,
      topic: $('#leadTopic').value,
      comment: $('#leadComment').value.trim(),
      source: 'potolokmt.ru'
    };

    // Если задан адрес приёма заявок — отправляем; сайт работает и без него
    if (LEAD_ENDPOINT) {
      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    }

    $('#formCard').classList.add('form-success');
    $('#formOk').classList.add('show');
    $('#formOk').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

/* ============================================================
   ГАЛЕРЕЯ И ЛАЙТБОКС
   ============================================================ */
function renderGallery() {
  const grid = $('#galleryGrid');
  grid.innerHTML = PHOTOS.slice(0, 5).map((p, i) => `
    <button class="gal-item" type="button" data-lb="${i}" aria-label="Открыть фото: ${p.cap}">
      <img src="${p.src}" alt="${p.cap}">
      <span class="gal-zoom" aria-hidden="true">${ZOOM_SVG}</span>
      <span class="gal-cap">${p.cap}</span>
    </button>`).join('');
}

const lightbox = $('#lightbox');
const lbImg = $('#lbImg');
const lbCap = $('#lbCap');
const lbCount = $('#lbCount');
let lbIndex = 0;

function showPhoto(i) {
  lbIndex = (i + PHOTOS.length) % PHOTOS.length;
  const p = PHOTOS[lbIndex];
  lbImg.src = p.src;
  lbImg.alt = p.cap;
  lbCap.textContent = p.cap;
  lbCount.textContent = (lbIndex + 1) + ' / ' + PHOTOS.length;
}

function openLightbox(i) {
  showPhoto(i);
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
  $('#lbNext').focus();
}

function closeLightbox() {
  lightbox.classList.remove('open');
  if (!modal.classList.contains('open')) document.body.style.overflow = '';
}

$('#galleryGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-lb]');
  if (btn) openLightbox(Number(btn.dataset.lb));
});

$('#lbPrev').addEventListener('click', () => showPhoto(lbIndex - 1));
$('#lbNext').addEventListener('click', () => showPhoto(lbIndex + 1));

lightbox.addEventListener('click', (e) => {
  // Клик по фону закрывает галерею; клик по изображению — нет
  if (e.target === lightbox) closeLightbox();
  if (e.target.closest('[data-lb-close]')) closeLightbox();
});

/* ============================================================
   МЕНЮ, ШАПКА, КЛАВИАТУРА
   ============================================================ */
const burger = $('#burger');
const drawer = $('#drawer');

burger.addEventListener('click', () => {
  const open = drawer.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});

$$('a', drawer).forEach((a) => {
  a.addEventListener('click', () => {
    drawer.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

const header = $('#header');
let lastScroll = -1;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 12 !== lastScroll > 12) {
    header.classList.toggle('is-scrolled', y > 12);
    lastScroll = y;
  }
}, { passive: true });

document.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPhoto(lbIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(lbIndex + 1);
    return;
  }
  if (e.key === 'Escape') {
    if (modal.classList.contains('open')) { closeModal(); return; }
    if (drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    }
  }
});

/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
   ============================================================ */
renderCatalogTabs('facture');
renderCatalog('facture');
renderPriceTabs('all');
renderPrices('all');
renderPriceAll();
renderGallery();
updateCalc();
