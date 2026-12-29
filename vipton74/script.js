/* ==========================================================================
   Виптон74 — логика интерактивного одностраничника
   --------------------------------------------------------------------------
   - Калькулятор тонировки (живой пересчёт по прайсу студии)
   - Модальные карточки услуг (полное описание + прайс)
   - Lightbox галереи
   - Табы-чипсы каталога услуг
   - Аккордеон FAQ
   - Маска телефона, отправка формы
   - Мобильное меню
   ========================================================================== */

/* ---------- 1. Данные калькулятора тонировки (из прайса vipton74.ru) ---------- */
const TONING = {
  // Классы автомобилей: цены [UltraVision, Llumar] по зонам
  classes: [
    { id: 1, cars: "Kia Rio, Solaris, Omoda C5, Tiggo 2–4", rear: [5500, 7500], doors: [2500, 3500], windshield: [3000, 4000] },
    { id: 2, cars: "Vesta, Granta, Octavia, Haval F7, Jolion, CS55", rear: [6000, 7500], doors: [2500, 3500], windshield: [3000, 4000] },
    { id: 3, cars: "Camry, Corolla, Mazda 3–6, Tiggo 7–8, Creta", rear: [7000, 8500], doors: [2500, 3500], windshield: [3000, 4000] },
    { id: 4, cars: "Audi A4–A6, BMW 1–5, X1–X4, Tiguan, Cayenne", rear: [7500, 9500], doors: [2500, 3500], windshield: [3500, 4000] },
    { id: 5, cars: "Monjaro, Kodiaq, Tank 300–500, BMW X5–X6, GLE", rear: [8500, 10500], doors: [2500, 3500], windshield: [3500, 4500] },
    { id: 6, cars: "LC 100–300, Prado, Highlander, GLS, X7, Escalade", rear: [9500, 11500], doors: [3000, 4000], windshield: [3500, 4500] },
    { id: 7, cars: "Минивены и микроавтобусы: Multivan, Vito", rear: [10000, 12000], doors: [3000, 4000], windshield: [3500, 4500] },
  ],
  films: [
    { id: "ultra", name: "UltraVision", warranty: "гарантия 5 лет" },
    { id: "llumar", name: "Llumar", warranty: "гарантия 10 лет" },
  ],
  strip: 1500, // полоса на лобовое стекло
};

const ZONES = [
  { id: "rear", label: "Задняя часть", note: "задние стёкла и заднее боковое", priceKey: "rear" },
  { id: "doors", label: "Передние двери", note: "два передних боковых стекла", priceKey: "doors" },
  { id: "windshield", label: "Лобовое стекло", note: "полное лобовое", priceKey: "windshield" },
  { id: "strip", label: "Полоса на лобовое", note: "верхняя полоса 15 см", priceKey: "strip" },
];

const LEAD_ENDPOINT = "";

/* ---------- 2. Данные модальных карточек услуг ---------- */
const SERVICES = {
  toning: {
    tag: "Стёкла",
    title: "Тонировка стёкол",
    img: "img/photo_27.jpg",
    alt: "Тонировка стёкол Audi A5 в студии Виптон74",
    lead: "Тонируем стёкла плёнками производства USA — UltraVision и Llumar. На все работы по тонированию даём пожизненную гарантию.",
    list: [
      "UltraVision — гарантия 5 лет, Llumar — гарантия 10 лет; на работы — пожизненная гарантия.",
      "Тонировка полосы на лобовое стекло — 1 500 ₽.",
      "Атермальные плёнки по ГОСТу: Llumar AIR, Suntek Carbon XP 80, UltraVision, StablePro Ice Cool 86% — светопропускание 86%, стекло остаётся в пределах нормы.",
      "Атермальная тонировка «хамелеон» с фиолетовым оттенком.",
      "Растонирование стёкол автомобиля.",
      "Классы 1–7: от седанов и хетчбеков до минивэнов. Полный прайс — в таблице ниже.",
    ],
    specs: [
      { k: "Классы авто", v: "1–7, от седанов до минивэнов" },
      { k: "Плёнки", v: "UltraVision, Llumar, Suntek, StablePro" },
      { k: "Гарантия", v: "пожизненная на работы · 5–10 лет на плёнку" },
      { k: "Запись", v: "с 9:00 до 21:00" },
    ],
    price: "от 2 500 ₽",
    priceNote: "за передние двери, класс 1",
    extra: "toningTable",
  },
  bronya: {
    tag: "Защита кузова",
    title: "Бронирование кузова антигравийной плёнкой",
    img: "img/photo_16.jpg",
    alt: "Бронирование кузова автомобиля полиуретановой плёнкой",
    lead: "Защищаем лакокрасочное покрытие от сколов и царапин полиуретановой плёнкой. 14 лет бронируем автомобили в Челябинске.",
    list: [
      "Автомобиль всегда выглядит как новый; плёнка защищает кузов от сколов и царапин.",
      "Автомобиль без сколов легче продать.",
      "Плёнка стойка к перепадам температур и воздействию автохимии, самовосстанавливается на солнце.",
      "Качественная плёнка легко демонтируется и служит более 5 лет.",
      "Работаем только с автомобильными плёнками: рекламная плёнка служит менее года и плохо снимается.",
      "Стоимость считаем индивидуально под ваш автомобиль и объём зон.",
    ],
    specs: [
      { k: "Опыт", v: "14 лет бронирования" },
      { k: "Срок службы", v: "более 5 лет" },
      { k: "Гарантия", v: "5 лет" },
      { k: "Расчёт", v: "индивидуально по авто и зонам" },
    ],
    price: "расчёт индивидуально",
    priceNote: "капот, бампер, фары, зеркала, полный кузов",
  },
  glass: {
    tag: "Стёкла",
    title: "Защита лобового стекла и фар",
    img: "img/photo_22.jpg",
    alt: "Защита лобового стекла бронирующей плёнкой",
    lead: "Бронируем лобовое стекло и фары полиуретановой плёнкой ClearPlex, Bray, Never Scratch WPF — защита от камней, гравия, царапин и реагентов.",
    list: [
      "Плёнка толщиной около 200 мкм амортизирует энергию камней и не даёт оставить скол на фаре.",
      "Бронировка лобового: защита от гравия, камней и химии, от царапин в зоне дворников.",
      "Защита салона от УФ-излучения; при ДТП стекло не разлетается на осколки.",
      "Стекло с плёнкой ClearPlex, Bray, Never Scratch WPF выдерживает прямое попадание тяжёлых камней и бутылок.",
      "Бронирующие плёнки бывают прозрачные и с затемнением, наносятся и на уже затонированные стёкла.",
      "Полировка фар снимает защитный лак — плёнка сохраняет пластик и экономит на повторных полировках.",
    ],
    specs: [
      { k: "Плёнки", v: "ClearPlex, Bray, Never Scratch WPF" },
      { k: "Толщина", v: "около 200 мкм" },
      { k: "Цена", v: "расчёт по автомобилю" },
      { k: "Время", v: "зависит от стекла и фар" },
    ],
    price: "расчёт по авто",
    priceNote: "лобовое стекло и фары",
  },
  ceramic: {
    tag: "Уход за кузовом",
    title: "Полировка и нанокерамика",
    img: "img/photo_07.jpg",
    alt: "Нанокерамика кузова Porsche Panamera",
    lead: "Керамическое покрытие кузова — прочный гидрофобный панцирь на основе силикатных соединений. Профессиональные составы: Ceramic Pro 9H, Ceramic Pro Light, HKC Ceramic Coating, EverGlass, Williams Ceramic Coat F1, PolishAngel.",
    list: [
      "Абразивная полировка кузова и фар убирает царапины и потёртости, керамика закрепляет результат.",
      "Защита от ультрафиолета, дорожных реагентов, грязи и мелких царапин.",
      "Цвет кузова становится насыщеннее и не выгорает.",
      "Водоотталкивающий эффект: реже мойки, легче уход.",
      "Стоимость зависит от качества керамики, количества слоёв, объёма и сложности работ.",
      "Перед нанесением — мойка, обезжиривание, абразивная чистка и полировка кузова.",
    ],
    specs: [
      { k: "Составы", v: "Ceramic Pro 9H, HKC, EverGlass, Williams F1" },
      { k: "Эффект", v: "гидрофоб, глубина цвета" },
      { k: "Цена", v: "после осмотра автомобиля" },
      { k: "Комплекс", v: "полировка + керамика" },
    ],
    price: "после осмотра",
    priceNote: "зависит от состава и слоёв",
  },
  polish: {
    tag: "Уход за кузовом",
    title: "Полировка кузова и фар",
    img: "img/photo_26.jpg",
    alt: "Полировка фары автомобиля в детейлинг-студии",
    lead: "Абразивная полировка лакокрасочного покрытия, полировка фар и стёкол, подкраска крупных сколов — кузов снова выглядит как новый.",
    list: [
      "Удаляем царапины и потёртости, возвращаем блеск и глубину цвета.",
      "Полируем фары, фонари и остекление.",
      "Часто делаем в комплексе с керамикой — тогда блеск держится годами.",
      "Подарочный сертификат на полировку — один из самых популярных.",
    ],
    specs: [
      { k: "Что входит", v: "полировка кузова, фар, стёкол" },
      { k: "Комплекс", v: "полировка + керамика" },
      { k: "Цена", v: "после осмотра" },
    ],
    price: "после осмотра",
    priceNote: "зависит от состояния ЛКП",
  },
  antihrom: {
    tag: "Стайлинг",
    title: "Антихром",
    img: "img/photo_15.jpg",
    alt: "Антихром: оклейка хром-элементов чёрной плёнкой",
    lead: "Заменяем непрактичный хром на глянцевую чёрную плёнку: молдинги, окантовка решётки, накладки бампера, значки. Дилерский аналог shadow line у BMW стоит около 63 000 ₽.",
    list: [
      "Плёнка защищает хром от химии, осадков и механических повреждений.",
      "Перед продажей авто плёнку можно снять — хром останется как новый.",
      "Не влияет на дилерскую гарантию, в отличие от перекраски.",
      "Жидкая резина служит до года, китайские копии недолговечны и дороже оклейки — плёнка выгоднее.",
      "Можно оклеить все хром-элементы или выборочно: молдинги вокруг окон, решётку, значки.",
    ],
    specs: [
      { k: "Материал", v: "глянцевая чёрная плёнка" },
      { k: "Элементы", v: "молдинги, решётка, бампер, значки" },
      { k: "Срок", v: "служит долгие годы" },
      { k: "Цена", v: "расчёт по объёму элементов" },
    ],
    price: "расчёт по элементам",
    priceNote: "по объёму элементов",
  },
  wrap: {
    tag: "Стайлинг",
    title: "Оклейка цветной плёнкой",
    img: "img/photo_11.jpg",
    alt: "Оклейка автомобиля цветной плёнкой",
    lead: "Меняем цвет и фактуру кузова: матовая плёнка TeckWrap, полная оклейка или отдельные элементы — крыша, капот, зеркала.",
    list: [
      "Защита лакокрасочного покрытия от царапин, сколов и мелких повреждений.",
      "Полная смена цвета или акцентные элементы: крыша, антихром.",
      "Плёнку можно снять, вернув заводской цвет.",
      "Пример работы — AUDI Q5 в матовой плёнке TeckWrap VCH403n.",
    ],
    specs: [
      { k: "Материалы", v: "TeckWrap, виниловые плёнки" },
      { k: "Варианты", v: "полная оклейка или элементы" },
      { k: "Цена", v: "расчёт по авто и материалу" },
    ],
    price: "расчёт по авто",
    priceNote: "зависит от материала и объёма",
  },
  tuning: {
    tag: "Тюнинг",
    title: "Шумоизоляция, выхлоп и сигнализации",
    img: "img/photo_24.jpg",
    alt: "Установка сигнализации с автозапуском",
    lead: "Дополнительные работы студии: шумоизоляция салона, тюнинг выхлопной системы, установка сигнализаций с автозапуском и противоугонных механических систем.",
    list: [
      "Шумоизоляция салона — с полным фотоотчётом о работе.",
      "Сигнализация с автозапуском: летом салон охлаждён, зимой прогрет.",
      "Тюнинг выхлопной системы — пример: система активного выхлопа на BMW 7.",
      "Автозвук и ксенон — по запросу.",
    ],
    specs: [
      { k: "Работы", v: "шумоизоляция, выхлоп, сигнализации" },
      { k: "Отчёт", v: "фотоотчёт по шумоизоляции" },
      { k: "Цена", v: "по запросу и осмотру" },
    ],
    price: "по запросу",
    priceNote: "зависит от объёма работ",
  },
  gift: {
    tag: "Подарки",
    title: "Подарочные сертификаты",
    img: "img/photo_25.jpg",
    alt: "Вручение подарочного сертификата Виптон74",
    lead: "Сертификат — идеальный подарок автолюбителю: конверт с теснением, вкладыш с пояснением и пластиковая карта с индивидуальным номером.",
    list: [
      "На тонировку, полировку, оклейку плёнкой, комплекс «полировка + керамика».",
      "Номинал подберём под ваш бюджет по телефону.",
      "Сертификат можно использовать целиком или частями.",
      "Отлично подходит на день рождения, 23 февраля, 8 марта и Новый год.",
    ],
    specs: [
      { k: "Виды", v: "тонировка, полировка, оклейка, полировка + керамика" },
      { k: "Оформление", v: "конверт, вкладыш, карта с номером" },
      { k: "Номинал", v: "уточняйте по телефону" },
    ],
    price: "номинал по телефону",
    priceNote: "подберём под бюджет",
  },
};

/* ---------- 3. Галерея ---------- */
const GALLERY = [
  { src: "img/photo_02.jpg", cap: "Бронирование кузова BMW X3" },
  { src: "img/photo_03.jpg", cap: "Оклейка защитной плёнкой" },
  { src: "img/photo_08.jpg", cap: "Работа в боксе: бронирование" },
  { src: "img/photo_11.jpg", cap: "Оклейка цветной плёнкой" },
  { src: "img/photo_12.jpg", cap: "Тонировка Mercedes GLE" },
  { src: "img/photo_06.jpg", cap: "Тонировка задней части" },
  { src: "img/photo_27.jpg", cap: "Тонировка стёкол Audi A5" },
  { src: "img/photo_22.jpg", cap: "Защита лобового стекла" },
];

/* ---------- 4. Утилиты ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function formatPrice(n) {
  return n.toLocaleString("ru-RU") + " ₽";
}

/* ---------- 5. Мобильное меню ---------- */
const burger = $("#burger");
const nav = $("#nav");
const backdrop = $("#navBackdrop");

function openNav() {
  nav.classList.add("is-open");
  backdrop.classList.add("is-open");
  burger.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeNav() {
  nav.classList.remove("is-open");
  backdrop.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

if (burger) {
  burger.addEventListener("click", () => {
    nav.classList.contains("is-open") ? closeNav() : openNav();
  });
}
if (backdrop) backdrop.addEventListener("click", closeNav);
$$(".nav a").forEach((a) => a.addEventListener("click", closeNav));

/* ---------- 6. Шапка: тень при скролле ---------- */
const header = $(".site-header");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (y > 12 && lastY <= 12) header.classList.add("is-scrolled");
  if (y <= 12 && lastY > 12) header.classList.remove("is-scrolled");
  lastY = y;
}, { passive: true });

/* ---------- 7. Чипсы-фильтр услуг ---------- */
const chips = $$("#serviceChips .chip");
const cards = $$("#servicesGrid .svc-card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => {
      c.classList.toggle("is-active", c === chip);
      c.setAttribute("aria-selected", c === chip ? "true" : "false");
    });
    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.cat === filter;
      card.classList.toggle("is-hidden", !show);
    });
  });
});

/* ---------- 8. Калькулятор тонировки ---------- */
const state = {
  classId: 2,
  filmIndex: 0, // 0 = ultra, 1 = llumar
  zones: new Set(["rear", "doors"]),
  priceExpanded: false, // «Показать все 7 классов» в прайс-таблице
};

const classGrid = $("#classGrid");
const classHint = $("#classHint");
const filmToggle = $("#filmToggle");
const tableFilmToggle = $("#tableFilmToggle");
const zoneList = $("#zoneList");
const calcTotal = $("#calcTotal");
const calcSub = $("#calcSub");
const calcLines = $("#calcLines");
const priceTableBody = $("#priceTable tbody");
const priceTable = $("#priceTable");

function renderClassButtons() {
  classGrid.innerHTML = "";
  TONING.classes.forEach((c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "class-btn" + (c.id === state.classId ? " is-active" : "");
    btn.dataset.id = c.id;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", c.id === state.classId ? "true" : "false");
    btn.innerHTML = `<b>${c.id}</b><small>класс</small>`;
    btn.addEventListener("click", () => {
      state.classId = c.id;
      renderClassButtons();
      updateCalc();
      syncPriceTable();
    });
    classGrid.appendChild(btn);
  });
}

function renderFilmToggle(container, onChange) {
  container.innerHTML = "";
  TONING.films.forEach((f, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "film-btn" + (i === state.filmIndex ? " is-active" : "");
    btn.dataset.index = i;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", i === state.filmIndex ? "true" : "false");
    btn.innerHTML = `<b>${f.name}</b><small>${f.warranty}</small>`;
    btn.addEventListener("click", () => {
      state.filmIndex = i;
      renderFilmToggle(filmToggle, null);
      renderFilmToggle(tableFilmToggle, null);
      updateCalc();
      syncPriceTable();
    });
    container.appendChild(btn);
  });
}

function renderZones() {
  zoneList.innerHTML = "";
  ZONES.forEach((z) => {
    const label = document.createElement("label");
    label.className = "zone";
    const checked = state.zones.has(z.id);
    label.innerHTML = `
      <input type="checkbox" data-zone="${z.id}" ${checked ? "checked" : ""}>
      <span class="zone__box" aria-hidden="true"></span>
      <span class="zone__name">${z.label}<span class="zone__note">${z.note}</span></span>
      <span class="zone__price" data-zone-price="${z.id}">—</span>
    `;
    const input = label.querySelector("input");
    input.addEventListener("change", () => {
      if (input.checked) state.zones.add(z.id);
      else state.zones.delete(z.id);
      updateCalc();
    });
    zoneList.appendChild(label);
  });
}

function currentClass() {
  return TONING.classes.find((c) => c.id === state.classId);
}

function zonePrice(zoneId) {
  const c = currentClass();
  const film = state.filmIndex;
  if (zoneId === "rear") return c.rear[film];
  if (zoneId === "doors") return c.doors[film];
  if (zoneId === "windshield") return c.windshield[film];
  if (zoneId === "strip") return TONING.strip;
  return 0;
}

function updateCalc() {
  const c = currentClass();
  const film = TONING.films[state.filmIndex];

  // подсказка класса
  classHint.innerHTML = `<b>Класс ${c.id}</b> — ${c.cars}`;

  // цены в строках зон
  ZONES.forEach((z) => {
    const el = zoneList.querySelector(`[data-zone-price="${z.id}"]`);
    if (el) el.textContent = formatPrice(zonePrice(z.id));
  });

  // итог
  let total = 0;
  const lines = [];
  ZONES.forEach((z) => {
    if (state.zones.has(z.id)) {
      const p = zonePrice(z.id);
      total += p;
      lines.push({ label: z.label, value: formatPrice(p) });
    }
  });

  calcTotal.textContent = formatPrice(total);
  calcSub.textContent = `Класс ${c.id} · ${film.name} (${film.warranty})`;

  calcLines.innerHTML = "";
  if (lines.length === 0) {
    const li = document.createElement("li");
    li.className = "is-empty";
    li.textContent = "Выберите хотя бы одну зону";
    calcLines.appendChild(li);
  } else {
    lines.forEach((l) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${l.label}</span><b>${l.value}</b>`;
      calcLines.appendChild(li);
    });
  }

  // подсветка активного класса в прайс-таблице
  syncPriceTable();
}

function renderPriceTable() {
  priceTableBody.innerHTML = "";
  const film = state.filmIndex;
  TONING.classes.forEach((c, idx) => {
    const tr = document.createElement("tr");
    tr.dataset.id = c.id;
    // 6–7 классы — «хвост» таблицы: скрыты до нажатия «Показать все 7 классов»,
    // чтобы тёмный остров читался компактно (строки 1–5 видны сразу)
    if (idx >= 5) tr.classList.add("is-extra");
    if (c.id === state.classId) tr.classList.add("is-active");
    tr.innerHTML = `
      <td data-label="Класс">Класс ${c.id}<small>${c.cars}</small></td>
      <td data-label="Задняя часть">${formatPrice(c.rear[film])}</td>
      <td data-label="Передние двери">${formatPrice(c.doors[film])}</td>
      <td data-label="Лобовое стекло">${formatPrice(c.windshield[film])}</td>
    `;
    tr.addEventListener("click", () => {
      state.classId = c.id;
      renderClassButtons();
      updateCalc();
    });
    priceTableBody.appendChild(tr);
  });

  // Строка «Полоса на лобовое стекло — 1 500 ₽» из старого прайса
  const stripRow = document.createElement("tr");
  stripRow.className = "price-table__strip";
  stripRow.innerHTML = `<td data-label="Услуга">Полоса на лобовое стекло</td><td data-label="Цена" colspan="3">1 500 ₽</td>`;
  priceTableBody.appendChild(stripRow);

  // Состояние «показать все» сохраняем при перерисовке таблицы (смена плёнки/класса).
  // Если выбран 6–7 класс, раскрываем хвост принудительно — иначе подсветка была бы не видна.
  const showAll = state.priceExpanded || state.classId >= 6;
  priceTable.classList.toggle("is-all", showAll);
}

function syncPriceTable() {
  // перерисовать таблицу при смене плёнки
  renderPriceTable();
}

// Инициализация калькулятора
renderClassButtons();
renderFilmToggle(filmToggle, null);
renderFilmToggle(tableFilmToggle, null);
renderZones();
updateCalc();

/* Аккордеон прайса: на мобильных таблица свёрнута по умолчанию */
const priceToggle = $("#priceToggle");
const priceTableWrap = $("#priceTableWrap");
if (priceToggle && priceTableWrap) {
  priceToggle.addEventListener("click", () => {
    const open = priceTableWrap.classList.toggle("is-open");
    priceToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

/* «Показать все 7 классов»: сворачиваем/раскрываем строки 6–7 прайс-таблицы */
const priceMore = $("#priceMore");
if (priceMore) {
  priceMore.addEventListener("click", () => {
    state.priceExpanded = !state.priceExpanded;
    const showAll = state.priceExpanded || state.classId >= 6;
    priceTable.classList.toggle("is-all", showAll);
    priceMore.textContent = state.priceExpanded ? "Свернуть таблицу" : "Показать все 7 классов";
    priceMore.setAttribute("aria-expanded", String(state.priceExpanded));
  });
}

/* ---------- 9. Модальное окно услуги ---------- */
const modal = $("#serviceModal");
const modalImg = $("#modalImg");
const modalTag = $("#modalTag");
const modalTitle = $("#modalTitle");
const modalLead = $("#modalLead");
const modalList = $("#modalList");
const modalExtra = $("#modalExtra");
const modalSpecs = $("#modalSpecs");
const modalPrice = $("#modalPrice");
const modalCta = $("#modalCta");

function openModal(serviceId) {
  const s = SERVICES[serviceId];
  if (!s) return;

  modalTag.textContent = s.tag;
  modalTitle.textContent = s.title;
  modalImg.src = s.img;
  modalImg.alt = s.alt;
  modalLead.textContent = s.lead;

  modalList.innerHTML = "";
  s.list.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalList.appendChild(li);
  });

  modalSpecs.innerHTML = "";
  s.specs.forEach((sp) => {
    const div = document.createElement("div");
    div.className = "modal__spec";
    div.innerHTML = `<span>${sp.k}</span><b>${sp.v}</b>`;
    modalSpecs.appendChild(div);
  });

  modalPrice.innerHTML = `${s.price}<small>${s.priceNote}</small>`;

  // Дополнительный блок: для тонировки — прайс-таблица + пояснения по классам
  modalExtra.innerHTML = "";
  if (s.extra === "toningTable") {
    const wrap = document.createElement("div");
    wrap.className = "modal__table";
    const head = document.createElement("div");
    head.className = "modal__table-head";
    head.innerHTML = `<b>Прайс на тонировку</b><span>UltraVision / Llumar · 7 классов</span>`;
    wrap.appendChild(head);

    const scroll = document.createElement("div");
    scroll.className = "modal__table-scroll";
    const table = document.createElement("table");
    table.innerHTML = `
      <thead>
        <tr>
          <th scope="col">Автомобиль</th>
          <th scope="col">Задняя часть</th>
          <th scope="col">Передние двери</th>
          <th scope="col">Лобовое стекло</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;
    const tbody = table.querySelector("tbody");
    TONING.classes.forEach((c) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>Класс ${c.id}</td>
        <td>${formatPrice(c.rear[0])} <span>/ ${formatPrice(c.rear[1])}</span></td>
        <td>${formatPrice(c.doors[0])} <span>/ ${formatPrice(c.doors[1])}</span></td>
        <td>${formatPrice(c.windshield[0])} <span>/ ${formatPrice(c.windshield[1])}</span></td>
      `;
      tbody.appendChild(tr);
    });
    scroll.appendChild(table);
    wrap.appendChild(scroll);

    const details = document.createElement("details");
    details.className = "modal__details";
    details.innerHTML = `
      <summary>Пояснения по классам автомобилей</summary>
      <div class="modal__details-body">
        ${TONING.classes.map((c) => `<p><b>Класс ${c.id}</b> — ${c.cars}</p>`).join("")}
      </div>
    `;
    wrap.appendChild(details);

    const note = document.createElement("p");
    note.style.cssText = "margin-top:12px;font-size:12.5px;color:var(--muted);line-height:1.5";
    note.textContent = "* Цена может изменяться в зависимости от сложности автомобиля. Тонировка полосы на лобовое стекло — 1 500 ₽.";
    wrap.appendChild(note);

    modalExtra.appendChild(wrap);
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalCta.dataset.service = serviceId;
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

$$("[data-service]").forEach((el) => {
  el.addEventListener("click", () => openModal(el.dataset.service));
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal(el.dataset.service);
    }
  });
});

modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeModal));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!modal.hidden) closeModal();
    if (!lightbox.hidden) closeLightbox();
  }
});

/* ---------- 10. Lightbox галереи ---------- */
const lightbox = $("#lightbox");
const lbImg = $("#lbImg");
const lbCaption = $("#lbCaption");
const lbCounter = $("#lbCounter");
let lbIndex = 0;

function openLightbox(index) {
  lbIndex = (index + GALLERY.length) % GALLERY.length;
  const item = GALLERY[lbIndex];
  lbImg.src = item.src;
  lbImg.alt = item.cap;
  lbCaption.textContent = item.cap;
  lbCounter.textContent = `${lbIndex + 1} / ${GALLERY.length}`;
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  openLightbox(lbIndex + delta);
}

$$(".gallery__item").forEach((el) => {
  // Плитки сверх лимита галереи скрываем: 8 фото = 2 ряда на ПК и 4 ряда на мобилке
  if (parseInt(el.dataset.index, 10) >= GALLERY.length) {
    el.style.display = "none";
    return;
  }
  el.addEventListener("click", () => openLightbox(parseInt(el.dataset.index, 10)));
});

$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => stepLightbox(-1));
$("#lbNext").addEventListener("click", () => stepLightbox(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

/* ---------- 11. FAQ-аккордеон ---------- */
$$(".faq__q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq__item");
    const panel = item.querySelector(".faq__a");
    const isOpen = item.classList.contains("is-open");

    // закрываем остальные в той же колонке? Оставляем независимыми
    if (isOpen) {
      item.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      panel.style.maxHeight = "0px";
    } else {
      item.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
  });
});

/* ---------- 12. Отзывы: показать ещё ---------- */
const reviewsMore = $("#reviewsMore");
const allReviews = $$("#reviewsGrid .review");
// На первом экране — 3 отзыва (один ряд на ПК), остальные раскрываются кнопкой
allReviews.forEach((r, i) => {
  if (i >= 3) r.classList.add("is-extra");
});
if (reviewsMore) {
  const extraCount = allReviews.length - 3;
  reviewsMore.textContent = `Показать ещё ${extraCount} ${extraCount === 1 ? "отзыв" : extraCount < 5 ? "отзыва" : "отзывов"}`;
  reviewsMore.addEventListener("click", () => {
    $$(".review.is-extra").forEach((r) => r.classList.add("is-shown"));
    reviewsMore.parentElement.style.display = "none";
  });
}

// Разворот длинного текста отзыва
$$(".review__toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const review = btn.closest(".review");
    review.classList.toggle("is-open");
    btn.textContent = review.classList.contains("is-open") ? "Свернуть" : "Читать полностью";
  });
});

/* ---------- 13. Маска телефона + форма ---------- */
const phoneInput = $("#leadPhone");
if (phoneInput) {
  phoneInput.addEventListener("input", (e) => {
    let digits = e.target.value.replace(/\D/g, "");
    if (digits.startsWith("8")) digits = "7" + digits.slice(1);
    if (!digits.startsWith("7") && digits.length > 0) digits = "7" + digits;
    digits = digits.slice(0, 11);

    let out = "";
    if (digits.length > 0) out = "+7";
    if (digits.length > 1) out += " (" + digits.slice(1, 4);
    if (digits.length >= 4) out += ")";
    if (digits.length > 4) out += " " + digits.slice(4, 7);
    if (digits.length > 7) out += "-" + digits.slice(7, 9);
    if (digits.length > 9) out += "-" + digits.slice(9, 11);
    e.target.value = out;
  });
}

const leadForm = $("#leadForm");
const formStatus = $("#formStatus");
if (leadForm) {
  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const phone = phoneInput.value.replace(/\D/g, "");
    if (phone.length < 11) {
      phoneInput.classList.add("is-error");
      formStatus.hidden = false;
      formStatus.textContent = "Укажите корректный номер телефона — мы перезвоним.";
      return;
    }
    phoneInput.classList.remove("is-error");

    const data = {
      name: $("#leadName").value.trim(),
      phone: phoneInput.value,
      service: $("#leadService").value,
      comment: $("#leadComment").value.trim(),
      source: "vipton74.ru",
    };

    if (LEAD_ENDPOINT) {
      fetch(LEAD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).catch(() => {});
    }

    formStatus.hidden = false;
    formStatus.textContent = "Спасибо! Заявка принята. Мы перезвоним в ближайшее время. Или позвоните сами: +7 963 46-99-777.";
    leadForm.reset();
  });
}

/* ---------- 14. CTA модалки: подставить услугу в форму ---------- */
modalCta.addEventListener("click", () => {
  const svc = modalCta.dataset.service;
  const map = {
    toning: "Тонировка стёкол",
    bronya: "Бронирование кузова",
    glass: "Защита лобового стекла и фар",
    ceramic: "Нанокерамика",
    polish: "Полировка кузова и фар",
    antihrom: "Антихром",
    wrap: "Оклейка цветной плёнкой",
    tuning: "Шумоизоляция, выхлоп, сигнализация",
    gift: "Подарочный сертификат",
  };
  const select = $("#leadService");
  if (select && map[svc]) select.value = map[svc];
  closeModal();
  const contacts = $("#contacts");
  if (contacts) contacts.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => $("#leadName")?.focus(), 400);
});

/* ---------- 15. Кнопка «Рассчитать с этим расчётом»: подставить в комментарий ---------- */
const calcSubmit = $("#calcSubmit");
if (calcSubmit) {
  calcSubmit.addEventListener("click", () => {
    const c = currentClass();
    const film = TONING.films[state.filmIndex];
    const zones = Array.from(state.zones).map((z) => ZONES.find((x) => x.id === z).label).join(", ");
    const total = calcTotal.textContent;
    const comment = $("#leadComment");
    if (comment) {
      comment.value = `Расчёт тонировки: класс ${c.id} (${c.cars}), плёнка ${film.name}, зоны: ${zones || "—"}, итого ${total}.`;
    }
    const select = $("#leadService");
    if (select) select.value = "Тонировка стёкол";
  });
}

/* ---------- 16. Плавный скролл для якорей ---------- */
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});
