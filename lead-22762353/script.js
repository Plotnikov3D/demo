/* ==========================================================================
   «Хоккайдо» — логика одностраничника.
   Каталог (табы + поиск + модалки), живой подбор, Lightbox, FAQ, форма заявки.
   ========================================================================== */

const LEAD_ENDPOINT = "";

/* ---------- Данные каталога (реальные позиции из прайса сайта) ---------- */
const PRODUCTS = [
  // ДВС и КПП — контрактные АКПП из Японии
  { c: "dvs", b: "Audi", n: "АКПП Audi Q7, 4L, BAR, № 09D300039, 4WD", o: "OEM 09D300038KX", p: 57000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW 3 Series, E90, N20", o: "OEM 24007638363", p: 65000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW 3 Series, E90, N46B20B", o: "OEM 24007556041", p: 35000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW 3 Series, E90, N52B25A", o: "№ 23007626309 · OEM 23007626310", p: 45000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW 5 Series, F07, N55B30A, 2009–2013", o: "№ 24008486455 · OEM 24008617271", p: 60000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW 5 Series, F10, N52B30AF, 2009–2013", o: "OEM 224008624104", p: 85000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW B47C20A", o: "OEM 24008642606", p: 70000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW N20B20A", o: "OEM 24008601690", p: 28000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW N47D20C", o: "OEM 24008614198", p: 80000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW N53B30", o: "№ 24007630973 · OEM 24007630974", p: 40000 },
  { c: "dvs", b: "BMW", n: "АКПП BMW N55B30A", o: "№ 24007643972 · OEM 240007643974", p: 120000 },
  { c: "dvs", b: "Honda", n: "АКПП Honda Accord, CU2, K24A, № ML5A", o: "OEM 21111-R90-000", p: 27000 },
  { c: "dvs", b: "Honda", n: "АКПП Honda CR-V, RM1, R20A, № M6YA", o: "OEM 21210RFH325", p: 32000 },
  { c: "dvs", b: "Honda", n: "АКПП Honda Elysion, RR1, K24A, № MKHA, п/п", o: "OEM 21111RCL000", p: 25000 },
  { c: "dvs", b: "Honda", n: "АКПП Honda Stepwgn, RF3, K20A, № MSWA, п/п", o: "OEM 21111-R", p: 7500 },
  { c: "dvs", b: "Honda", n: "АКПП Honda Stepwgn, RF7, K24A, № MRSA, п/п", o: "OEM 21210PPW010", p: 8820 },
  { c: "dvs", b: "Honda", n: "АКПП Honda Stepwgn, RG1, K20A, № MTJA, п/п", o: "OEM 21111-RTJ-010", p: 6500 },
  { c: "dvs", b: "Honda", n: "АКПП Honda Stream, RN6, R18A, № SXEA, п/п", o: "OEM 21111-RPC-000", p: 14500 },
  { c: "dvs", b: "Honda", n: "АКПП Honda Stream, RN8, R20A, № MWWA, п/п", o: "OEM 21210-RFH-325", p: 8000 },

  // Контрактные запчасти — подушки безопасности из Японии
  { c: "contract", b: "BMW", n: "AIRBAG (подушка безопасности) BMW 5, E60, 2003 г., правый руль", o: "OEM 72127039708", p: 1500 },
  { c: "contract", b: "BMW", n: "AIRBAG BMW 5, E60, RL", o: "OEM 601190501C", p: 750 },
  { c: "contract", b: "Honda", n: "AIRBAG Honda CR-V, RM1", o: "OEM 77820-T0A-N82", p: 3000 },
  { c: "contract", b: "Lexus", n: "AIRBAG Lexus IS250, GSE20, L", o: "OEM 73960-53010", p: 1200 },
  { c: "contract", b: "Mazda", n: "AIRBAG Mazda CX7, ER3P, правый руль", o: "OEM E2216035X-02", p: 900 },
  { c: "contract", b: "Mercedes-Benz", n: "AIRBAG Mercedes-Benz E-Class, W211, RR", o: "OEM A2038600205", p: 450 },
  { c: "contract", b: "Mitsubishi", n: "AIRBAG Mitsubishi Lancer X, CY4A, R", o: "OEM 7030A072YA", p: 300 },
  { c: "contract", b: "Nissan", n: "AIRBAG Nissan Murano, PNZ50, L", o: "OEM K85P1CA500", p: 1800 },
  { c: "contract", b: "Nissan", n: "AIRBAG Nissan X-Trail, NT30", o: "", p: 1250 },
  { c: "contract", b: "Suzuki", n: "AIRBAG Suzuki Escudo, TD54W", o: "OEM 7391065J00ZCA", p: 1000 },
  { c: "contract", b: "Toyota", n: "AIRBAG Toyota Avensis, 250, 2005 г.", o: "OEM 73900-05020-A0", p: 850 },
  { c: "contract", b: "Toyota", n: "AIRBAG Toyota Caldina, 190", o: "OEM 45130-2B170", p: 500 },

  // Новые запчасти — подвеска и тормоза (PANDA PARTS)
  { c: "new", b: "Toyota", n: "Тяга рулевая Toyota HiAce, LH100", o: "", p: 1350 },
  { c: "new", b: "Nissan", n: "Амортизатор передний левый KYB Nissan Sunny", o: "54303-4Z000", p: 7500 },
  { c: "new", b: "Honda", n: "Диск тормозной Honda Saber, UA4, J25A, 99–03, передний (PANDA PARTS)", o: "45251-S87-A00", p: 1800 },
  { c: "new", b: "Mitsubishi", n: "Диск тормозной Mitsubishi CU2/5W, F36/46/47A, передний (PANDA PARTS)", o: "MR128659", p: 2100 },
  { c: "new", b: "Mitsubishi", n: "Диск тормозной Mitsubishi EA#, E5#,7#,8#, CR6-9, CK4A, CM5A, передний (PANDA PARTS)", o: "MR389722", p: 1400 },
  { c: "new", b: "Mitsubishi", n: "Диск тормозной Mitsubishi Lancer, Cedia CB#, CK6, CS#, 94–03, передний (PANDA PARTS)", o: "MR699285", p: 1700 },
  { c: "new", b: "Mitsubishi", n: "Диск тормозной Mitsubishi Pajero III, Sport V6#,7#, K9#, 99–, передний (PANDA PARTS)", o: "MB618716", p: 1900 },
  { c: "new", b: "Mazda", n: "Диск тормозной Mazda 3, Axela BK1/BL, 06–08, передний (PANDA PARTS)", o: "C26Y-33-25XA", p: 2400 },
  { c: "new", b: "Mazda", n: "Диск тормозной Mazda 6, Atenza GG#, GH#, 02–07, передний (PANDA PARTS)", o: "G31Y-33-25XA", p: 3200 },
  { c: "new", b: "Mazda", n: "Диск тормозной Mazda Familia, 323, BJ#, 1.5/1.8, 98–04, передний (PANDA PARTS)", o: "BR70-33-25XF", p: 1500 },
  { c: "new", b: "Honda", n: "Диск тормозной Honda Accord, 08–, задний (PANDA PARTS)", o: "42510-TA0-A00", p: 1600 },
  { c: "new", b: "Honda", n: "Диск тормозной Honda CR-V III, RE5, 07–, передний (PANDA PARTS)", o: "45251-SWW-G01", p: 2200 },

  // Шины летние
  { c: "tires", b: "", n: "Автошина летняя 175 R16C K-135, склад, износ до 0%", o: "", p: 2500, s: "R16" },
  { c: "tires", b: "", n: "Автошина летняя 195/60 R15 Maxxis Map1 88H, износ до 0%", o: "", p: 2800, s: "R15" },
  { c: "tires", b: "", n: "Автошина летняя 205/50 R17 Bridgestone RE-040, износ до 0%", o: "", p: 6100, s: "R17" },
  { c: "tires", b: "", n: "Автошина летняя 205/65 R15 Amtel NV-116, износ до 0%", o: "", p: 2650, s: "R15" },
  { c: "tires", b: "", n: "Автошина летняя 215/45 R18 Bridgestone S001 XL 93Y, износ до 0%", o: "", p: 5850, s: "R18" },
  { c: "tires", b: "", n: "Автошина летняя 215/55 R16 Hankook K135 93V, износ до 0%", o: "", p: 9450, s: "R16" },
  { c: "tires", b: "", n: "Автошина летняя 215/75 R15 Dunlop GrandTrek AT5 100/97S, износ до 0%", o: "", p: 11000, s: "R15" },
  { c: "tires", b: "", n: "Автошина летняя 225/45 R19 Nokian Tyres Hakka Black 2 XL 96W, износ до 0%", o: "", p: 16250, s: "R19" },
  { c: "tires", b: "", n: "Автошина летняя 225/60 R16 Nokian Hakka Z XL, износ до 0%", o: "", p: 6050, s: "R16" },
  { c: "tires", b: "", n: "Автошина летняя 235/60 R16 Nokian Hakka Z XL, износ до 0%", o: "", p: 5900, s: "R16" },
  { c: "tires", b: "", n: "Автошина летняя 235/65 R17 Michelin Latitude Tour HP XL, износ до 0%", o: "", p: 7650, s: "R17" },
  { c: "tires", b: "", n: "Автошина летняя 235/75 R15 LingLong Crosswind A/T100 XL 109T, износ до 0%", o: "", p: 10900, s: "R15" },
  { c: "tires", b: "", n: "Автошина летняя 245/45 R18 Nokian Tyres Hakka Black 2 XL 100Y, износ до 0%", o: "", p: 12700, s: "R18" },
  { c: "tires", b: "", n: "Автошина летняя 245/60 R18 Mazzini Ecosaver 104H, износ до 0%", o: "", p: 9350, s: "R18" },
  { c: "tires", b: "", n: "Автошина летняя 255/45 R20 Nokian Tyres Hakka Black 2 SUV XL 105Y, износ до 0%", o: "", p: 20550, s: "R20" },
  { c: "tires", b: "", n: "Автошина летняя 255/50 R20 Bridgestone D H/P Sport, склад, износ до 0%", o: "", p: 4500, s: "R20" },
  { c: "tires", b: "", n: "Автошина летняя 285/60 R18 Yokohama Geolandar G-015 116H, износ до 0%", o: "", p: 19600, s: "R18" },
  { c: "tires", b: "", n: "Автошина летняя 30×9.5 R15 Triangle TR246 104Q, износ до 0%", o: "", p: 5000, s: "R15" },

  // Диски
  { c: "disks", b: "", n: "Диск железный 5×114,3, 15\", б/у", o: "", p: 1500, s: "R15" },
  { c: "disks", b: "", n: "Диск железный 4×100, 14\", б/у", o: "", p: 1000, s: "R14" },
  { c: "disks", b: "", n: "Диск железный 4×100, 15\", б/у", o: "", p: null, s: "R15" },
  { c: "disks", b: "", n: "Диск железный «Банан», б/у", o: "", p: 5000, s: "" }
];

const CATS = {
  dvs: {
    t: "ДВС и КПП",
    img: "img/photo_02.jpg",
    alt: "Склад автотехцентра «Хоккайдо»",
    d: "Контрактные автоматические коробки передач из Японии. Двигатели и КПП привозим из наличия и под заказ; запчасти перед снятием тестируются специалистами в Японии."
  },
  contract: {
    t: "Контрактные запчасти",
    img: "img/photo_05.jpg",
    alt: "Магазин запчастей «Хоккайдо»",
    d: "Контрактные запчасти из Японии: подушки безопасности, кузовные элементы, навесное оборудование, подвеска. Нет нужной детали — закажем напрямую из Японии через стол заказов."
  },
  new: {
    t: "Новые запчасти",
    img: "img/photo_02.jpg",
    alt: "Склад запчастей «Хоккайдо»",
    d: "Новые запчасти в наличии в розничном магазине: подвеска, тормозные диски, расходные материалы и масла ведущих брендов — от популярных до оригинальных."
  },
  tires: {
    t: "Шины",
    img: "img/photo_01.jpg",
    alt: "Открытая площадка шин «Хоккайдо»",
    d: "Летние шины на самой большой открытой площадке Кемеровской области. Наличие уточняйте перед покупкой по телефону 8 (3842) 33-07-55."
  },
  disks: {
    t: "Диски",
    img: "img/photo_06.jpg",
    alt: "Шинный центр «Хоккайдо»",
    d: "Железные диски б/у из Японии на открытой площадке: более 30 000 шин и дисков в наличии. Наличие уточняйте по телефону 8 (3842) 33-07-55."
  }
};

const BADGE = {
  dvs: "Контракт · Япония",
  contract: "Контракт · Япония",
  new: "Новое",
  tires: "Новая шина",
  disks: "Б/у"
};

const GALLERY = [
  { src: "img/photo_01.jpg", cap: "Открытая площадка шин и дисков", alt: "Открытая площадка шин и дисков «Хоккайдо»" },
  { src: "img/photo_02.jpg", cap: "Склад — более 3 500 м²", alt: "Склад автотехцентра «Хоккайдо»" },
  { src: "img/photo_03.jpg", cap: "Клиентская зона: ТВ, Wi-Fi и кофе", alt: "Клиентская зона автотехцентра" },
  { src: "img/photo_04.jpg", cap: "Масла ведущих брендов", alt: "Широкий ассортимент масел" },
  { src: "img/photo_05.jpg", cap: "Магазин запчастей и ресепшн", alt: "В наличии запчасти различных производителей" },
  { src: "img/photo_06.jpg", cap: "Шинный центр", alt: "Шинный центр «Хоккайдо»" }
];

const PARTS_BRANDS = ["BMW", "Honda", "Toyota", "Nissan", "Mazda", "Mitsubishi", "Mercedes-Benz", "Audi", "Lexus", "Suzuki"];
const WHEEL_SIZES = ["R14", "R15", "R16", "R17", "R18", "R19", "R20"];

/* ---------- Утилиты ---------- */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

function fmtPrice(n) {
  if (n === null || n === undefined) return null;
  return new Intl.NumberFormat("ru-RU").format(n) + " ₽";
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

/* ---------- Состояние ---------- */
const state = {
  cat: "dvs",
  showAll: false,
  query: "",
  pickerMode: "parts",
  pickerValue: "BMW",
  selected: null
};

/* ---------- Каталог ---------- */
const prodGrid = $("#prodGrid");
const catalogNote = $("#catalogNote");
const showAllBtn = $("#showAll");
const searchInput = $("#catalogSearch");

function filteredItems() {
  if (state.query) {
    const q = state.query.toLowerCase();
    return PRODUCTS.filter((p) => (p.n + " " + (p.o || "") + " " + (p.b || "")).toLowerCase().includes(q));
  }
  return PRODUCTS.filter((p) => p.c === state.cat);
}

function renderCatalog() {
  const items = filteredItems();
  const limit = (window.matchMedia("(max-width: 640px)").matches) ? 4 : 6;
  const visible = state.showAll ? items : items.slice(0, limit);

  if (items.length === 0) {
    prodGrid.innerHTML = `<div class="cat-empty"><b>Ничего не найдено</b>Попробуйте изменить запрос или закажите деталь через стол заказов — привезём из Японии.</div>`;
  } else {
    prodGrid.innerHTML = visible.map((p) => {
      const price = fmtPrice(p.p);
      return `<button class="pcard" type="button" data-id="${p._id}" aria-label="${esc(p.n)}">
        <span class="pill ${p.c === "dvs" || p.c === "contract" ? "pill-red" : ""}">${esc(BADGE[p.c])}</span>
        <span class="pcard-name">${esc(p.n)}</span>
        <span class="pcard-oem">${esc(p.o || "—")}</span>
        <span class="pcard-bottom">
          <span class="pcard-price ${price ? "" : "is-request"}">${price ? price : "Цена по запросу"}</span>
          <span class="pcard-arrow"><svg class="ico"><use href="#i-arrow"/></svg></span>
        </span>
      </button>`;
    }).join("");
  }

  // подписи
  if (state.query) {
    catalogNote.innerHTML = `По запросу «${esc(state.query)}» найдено <b>${items.length}</b> позиций во всех разделах.`;
  } else {
    const cat = CATS[state.cat];
    const total = items.length;
    const shown = Math.min(visible.length, total);
    catalogNote.innerHTML = state.showAll
      ? `Показаны все <b>${total}</b> позиций раздела «${esc(cat.t)}».`
      : `Показаны первые <b>${shown}</b> из <b>${total}</b> позиций раздела «${esc(cat.t)}». Нажмите «Показать все», чтобы увидеть полный список.`;
  }

  // кнопка «показать все»
  if (state.query || items.length <= limit) {
    showAllBtn.hidden = true;
  } else {
    showAllBtn.hidden = state.showAll;
    showAllBtn.textContent = `Показать все ${items.length} позиций`;
  }
}

// привязка id к объектам (один раз)
PRODUCTS.forEach((p, i) => { p._id = i; });

prodGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".pcard");
  if (!card) return;
  const id = Number(card.dataset.id);
  openModal(PRODUCTS[id]);
});

// табы
$$(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const cat = tab.dataset.cat;
    if (!cat || cat === state.cat) return;
    state.cat = cat;
    state.showAll = false;
    state.query = "";
    searchInput.value = "";
    $$(".tab").forEach((t) => {
      const on = t.dataset.cat === cat;
      t.classList.toggle("on", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });
    renderCatalog();
  });
});

// поиск
let searchTimer = null;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.query = searchInput.value.trim();
    state.showAll = false;
    renderCatalog();
  }, 120);
});

// показать все
showAllBtn.addEventListener("click", () => {
  state.showAll = true;
  renderCatalog();
  showAllBtn.hidden = true;
});

/* ---------- Модальное окно «Подробнее» ---------- */
const modal = $("#modal");
const modalImg = $("#modalImg");
const modalCap = $("#modalCap");
const modalBadge = $("#modalBadge");
const modalTitle = $("#modalTitle");
const modalOem = $("#modalOem");
const modalDesc = $("#modalDesc");
const modalSpecs = $("#modalSpecs");
const modalPrice = $("#modalPrice");
const modalPriceNote = $("#modalPriceNote");
const modalOrder = $("#modalOrder");
const modalWa = $("#modalWa");

function openModal(p) {
  const cat = CATS[p.c];
  modalImg.src = cat.img;
  modalImg.alt = cat.alt;
  modalCap.textContent = cat.t;
  modalBadge.textContent = BADGE[p.c];
  modalTitle.textContent = p.n;
  modalOem.textContent = p.o ? "Артикул / OEM: " + p.o : "Артикул / OEM: —";
  modalDesc.textContent = cat.d;

  const specs = [
    ["Категория", cat.t],
    ["Марка", p.b || "—"],
  ];
  if (p.o) specs.push(["Номер / OEM", p.o]);
  specs.push(["Площадка", "Склад и магазин, ул. Баумана, 8в, Кемерово"]);
  specs.push(["Доставка", "Самовывоз или курьерская доставка"]);
  if (p.c === "tires" || p.c === "disks") {
    specs.push(["Наличие", "Уточняйте: 8 (3842) 33-07-55"]);
  } else if (p.c === "dvs") {
    specs.push(["Гарантия", "На контрактные ДВС — 1 год / 50 000 км"]);
  } else {
    specs.push(["Заказ", "Стол заказов из Японии — привезём напрямую"]);
  }
  modalSpecs.innerHTML = specs.map(([k, v]) => `<li><span>${esc(k)}</span><b>${esc(v)}</b></li>`).join("");

  const price = fmtPrice(p.p);
  if (price) {
    modalPrice.textContent = price;
    modalPrice.classList.remove("is-request");
    modalPriceNote.textContent = "Цена из прайса автотехцентра";
  } else {
    modalPrice.textContent = "Цена по запросу";
    modalPrice.classList.add("is-request");
    modalPriceNote.textContent = "Уточняйте наличие и стоимость у менеджера";
  }

  const waText = encodeURIComponent("Здравствуйте! Интересует позиция: " + p.n + (p.o ? " (" + p.o + ")" : "") + (p.p ? ", " + fmtPrice(p.p) : "") + ". Уточните наличие и сроки.");
  modalWa.href = "https://wa.me/79029830555?text=" + waText;

  modalOrder.onclick = () => {
    addToLead(p);
    closeModal();
  };

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close='modal']")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (lightbox.classList.contains("open")) closeLightbox();
    else if (modal.classList.contains("open")) closeModal();
    else if (writeSheet.classList.contains("open")) closeSheet();
    else if (drawer.classList.contains("open")) closeDrawer();
  }
});

/* ---------- Lightbox галереи ---------- */
const lightbox = $("#lightbox");
const lbImg = $("#lbImg");
const lbCap = $("#lbCap");
const lbCount = $("#lbCount");
let lbIndex = 0;

function openLightbox(i) {
  lbIndex = (i + GALLERY.length) % GALLERY.length;
  const g = GALLERY[lbIndex];
  lbImg.src = g.src;
  lbImg.alt = g.alt;
  lbCap.textContent = g.cap;
  lbCount.textContent = (lbIndex + 1) + " / " + GALLERY.length;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}
function lbNav(dir) {
  openLightbox(lbIndex + dir);
}

$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", () => lbNav(-1));
$("#lbNext").addEventListener("click", () => lbNav(1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

// клики по элементам с data-lightbox
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-lightbox]");
  if (!el) return;
  const i = Number(el.dataset.lightbox);
  if (!Number.isNaN(i)) openLightbox(i);
});

// свайп на мобиле
let touchStartX = 0;
lightbox.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) lbNav(dx < 0 ? 1 : -1);
}, { passive: true });

/* ---------- Живой подбор ---------- */
const pickerSeg = $("#pickerSeg");
const pickerChips = $("#pickerChips");
const pickerList = $("#pickerList");
const pickerCount = $("#pickerCount");
const pickerMode = $("#pickerMode");
const pickerHint = $("#pickerHint");
const pickerOrder = $("#pickerOrder");

function renderPicker() {
  const mode = state.pickerMode;
  pickerSeg.querySelectorAll("button").forEach((b) => {
    const on = b.dataset.mode === mode;
    b.classList.toggle("on", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });

  if (mode === "parts") {
    pickerChips.innerHTML = PARTS_BRANDS.map((br) =>
      `<button type="button" class="chip ${br === state.pickerValue ? "on" : ""}" data-val="${esc(br)}">${esc(br)}</button>`
    ).join("");
    pickerHint.textContent = "Выберите марку автомобиля — покажем позиции из каталога. Все данные — из реального прайса автотехцентра.";
  } else {
    pickerChips.innerHTML = WHEEL_SIZES.map((sz) =>
      `<button type="button" class="chip ${sz === state.pickerValue ? "on" : ""}" data-val="${esc(sz)}">${esc(sz)}</button>`
    ).join("");
    pickerHint.textContent = "Выберите диаметр колеса — покажем шины и диски из наличия. Наличие уточняйте по телефону 8 (3842) 33-07-55.";
  }

  // фильтрация
  let items = [];
  if (mode === "parts") {
    items = PRODUCTS.filter((p) => p.b === state.pickerValue && (p.c === "dvs" || p.c === "contract" || p.c === "new"));
  } else {
    items = PRODUCTS.filter((p) => p.s === state.pickerValue && (p.c === "tires" || p.c === "disks"));
  }
  items = items.slice().sort((a, b) => {
    const pa = a.p === null ? Infinity : a.p;
    const pb = b.p === null ? Infinity : b.p;
    return pa - pb;
  });

  pickerCount.textContent = items.length;
  pickerMode.textContent = mode === "parts" ? "по марке " + state.pickerValue : "по диаметру " + state.pickerValue;

  if (items.length === 0) {
    pickerList.innerHTML = `<li class="picker-empty">По этому запросу позиций нет. Попробуйте другой диаметр или закажите через стол заказов — привезём из Японии.</li>`;
    return;
  }

  pickerList.innerHTML = items.map((p) => {
    const price = fmtPrice(p.p);
    return `<li>
      <div class="pl-name">${esc(p.n)}${p.o ? `<small>${esc(p.o)}</small>` : ""}</div>
      <div class="pl-right">
        <span class="pl-price ${price ? "" : "is-request"}">${price ? price : "по запросу"}</span>
        <button type="button" class="pl-add" data-id="${p._id}" aria-label="Добавить в заявку"><svg class="ico"><use href="#i-plus"/></svg></button>
      </div>
    </li>`;
  }).join("");

  // клики по чипам и плюсам
  pickerChips.querySelectorAll(".chip").forEach((ch) => {
    ch.addEventListener("click", () => {
      state.pickerValue = ch.dataset.val;
      renderPicker();
    });
  });
  pickerList.querySelectorAll(".pl-add").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PRODUCTS[Number(btn.dataset.id)];
      addToLead(p);
    });
  });
}

pickerSeg.querySelectorAll("button").forEach((b) => {
  b.addEventListener("click", () => {
    state.pickerMode = b.dataset.mode;
    state.pickerValue = state.pickerMode === "parts" ? "BMW" : "R15";
    renderPicker();
  });
});

// Позиции для текущего состояния подбора (частый фильтр — вынесен в хелпер)
function getPickerItems(mode, val) {
  if (mode === "parts") return PRODUCTS.filter((p) => p.b === val && (p.c === "dvs" || p.c === "contract" || p.c === "new"));
  return PRODUCTS.filter((p) => p.s === val && (p.c === "tires" || p.c === "disks"));
}

// Единая точка записи выбранного варианта в форму: отдел, комментарий, чип-подсказка
function applySelection(sel) {
  state.selected = sel;
  $("#leadDept").value = sel.dept;
  $("#leadMsg").value = sel.msg;
  showSelectedChip(sel.chip);
  document.getElementById("contacts").scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => $("#leadName").focus(), 400);
}

pickerOrder.addEventListener("click", () => {
  const mode = state.pickerMode;
  const val = state.pickerValue;
  const items = getPickerItems(mode, val);
  const dept = mode === "parts" ? "dvs" : "wheels";
  const variant = mode === "parts" ? "марка " + val : "диаметр " + val;
  const first = items.slice(0, 3).map((p) => p.n).join("; ");
  const msg = "Подбор из наличия — " + variant + " (" + items.length + " позиций). " +
    (first ? "Например: " + first + ". " : "") +
    "Прошу перезвонить и уточнить наличие и сроки.";
  applySelection({ dept: dept, msg: msg, chip: "Подбор: " + variant + " — " + items.length + " позиций" });
});

/* ---------- Добавление позиции в заявку ---------- */
function addToLead(p) {
  const deptMap = { dvs: "dvs", contract: "zap", new: "zap", tires: "wheels", disks: "wheels" };
  const price = fmtPrice(p.p);
  const msg = p.n + (p.o ? " (" + p.o + ")" : "") + (price ? " — " + price : "");
  applySelection({ dept: deptMap[p.c] || "zap", msg: msg, chip: msg });
}

function showSelectedChip(text) {
  const chip = $("#selectedChip");
  const txt = $("#selectedChipText");
  txt.textContent = "Выбрано: " + text;
  chip.hidden = false;
}
$("#clearSelected").addEventListener("click", () => {
  $("#selectedChip").hidden = true;
  $("#selectedChipText").textContent = "";
  $("#leadMsg").value = "";
  state.selected = null;
});

/* ---------- Маска телефона ---------- */
const phoneInput = $("#leadPhone");
phoneInput.addEventListener("input", (e) => {
  let d = e.target.value.replace(/\D/g, "");
  if (d.length === 0) { e.target.value = ""; return; }
  if (d[0] === "8") d = "7" + d.slice(1);
  if (d[0] !== "7") d = "7" + d;
  d = d.slice(0, 11);
  let out = "+7";
  if (d.length > 1) out += " (" + d.slice(1, 4);
  if (d.length >= 4) out += ") " + d.slice(4, 7);
  if (d.length >= 7) out += "-" + d.slice(7, 9);
  if (d.length >= 9) out += "-" + d.slice(9, 11);
  e.target.value = out;
});

/* ---------- Форма заявки ---------- */
const leadForm = $("#leadForm");
leadForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameField = $("#fName");
  const phoneField = $("#fPhone");
  const name = $("#leadName").value.trim();
  const phone = $("#leadPhone").value.trim();
  const digits = phone.replace(/\D/g, "");

  let ok = true;
  if (name.length < 2) { nameField.classList.add("err"); ok = false; } else nameField.classList.remove("err");
  if (digits.length < 11) { phoneField.classList.add("err"); ok = false; } else phoneField.classList.remove("err");

  const status = $("#formStatus");
  if (!ok) {
    status.className = "form-status err";
    status.textContent = "Проверьте имя и телефон — форма не отправлена.";
    return;
  }

  const dept = $("#leadDept").value;
  let msg = $("#leadMsg").value.trim();
  // если пользователь выбрал вариант в подборе, но поле запроса пустое — подставляем выбранное
  if (!msg && state.selected) {
    msg = state.selected.msg;
    $("#leadMsg").value = msg;
    $("#leadDept").value = state.selected.dept;
    showSelectedChip(state.selected.chip);
  }
  const deptLabel = $("#leadDept").options[$("#leadDept").selectedIndex].text;
  const text = "Здравствуйте! Имя: " + name + ", телефон: " + phone + ". Раздел: " + deptLabel + (msg ? ". Запрос: " + msg : "") + ".";
  const waUrl = "https://wa.me/79029830555?text=" + encodeURIComponent(text);

  if (LEAD_ENDPOINT) {
    fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, dept, message: msg, text })
    }).then((r) => {
      if (!r.ok) throw new Error("bad");
      status.className = "form-status ok";
      status.textContent = "Заявка отправлена! Мы перезвоним в рабочее время.";
      leadForm.reset();
      $("#selectedChip").hidden = true;
    }).catch(() => {
      status.className = "form-status err";
      status.innerHTML = "Не удалось отправить автоматически. Отправьте заявку в WhatsApp: <a href=\"" + waUrl + "\" target=\"_blank\" rel=\"noopener\">Открыть WhatsApp</a>";
    });
  } else {
    status.className = "form-status ok";
    status.innerHTML = "Заявка подготовлена. Чтобы она точно дошла, отправьте её в WhatsApp одним нажатием или позвоните +7 950 270-55-55.<br><a href=\"" + waUrl + "\" target=\"_blank\" rel=\"noopener\">Отправить в WhatsApp</a>";
  }
});

/* ---------- FAQ аккордеон ---------- */
$$(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    const panel = item.querySelector(".faq-a");
    if (open) panel.style.maxHeight = panel.scrollHeight + "px";
    else panel.style.maxHeight = "0px";
  });
});

/* ---------- Шапка: тень при скролле, бургер, drawer ---------- */
const header = $("#siteHeader");
const burger = $("#burger");
const drawer = $("#drawer");

function closeDrawer() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}
function openDrawer() {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  burger.classList.add("open");
  burger.setAttribute("aria-expanded", "true");
}

burger.addEventListener("click", () => {
  if (drawer.classList.contains("open")) closeDrawer(); else openDrawer();
});
drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

/* ---------- Мини-шит «Написать» (мессенджеры из контактов) ---------- */
const writeSheet = $("#writeSheet");
const barWrite = $("#barWrite");
function openSheet() {
  writeSheet.classList.add("open");
  writeSheet.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}
function closeSheet() {
  writeSheet.classList.remove("open");
  writeSheet.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}
barWrite.addEventListener("click", openSheet);
writeSheet.addEventListener("click", (e) => {
  if (e.target === writeSheet || e.target.closest("[data-close='sheet']")) closeSheet();
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
}, { passive: true });

/* ---------- Плавный скролл для якорей + data-goto / data-dept ---------- */
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href^='#']");
  if (!a) return;
  const id = a.getAttribute("href").slice(1);
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  // «Оставить заявку»: если поле запроса пустое, но вариант уже выбран в подборе или модалке —
  // возвращаем его в форму, чтобы заявка не ушла «пустой»
  if (id === "contacts" && state.selected && !$("#leadMsg").value.trim()) {
    $("#leadMsg").value = state.selected.msg;
    $("#leadDept").value = state.selected.dept;
    showSelectedChip(state.selected.chip);
  }
  // переключение таба каталога, если указано
  const goto = a.dataset.goto;
  if (goto) {
    const tab = document.querySelector(`.tab[data-cat="${goto}"]`);
    if (tab) tab.click();
  }
  const dept = a.dataset.dept;
  if (dept) {
    const sel = $("#leadDept");
    if (sel) sel.value = dept;
  }
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  closeDrawer();
});

/* ---------- Инициализация ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // проставляем счётчики табов
  const counts = {};
  PRODUCTS.forEach((p) => { counts[p.c] = (counts[p.c] || 0) + 1; });
  $$(".tab").forEach((t) => {
    const c = t.dataset.cat;
    const b = t.querySelector("b");
    if (b && counts[c] !== undefined) b.textContent = counts[c];
  });

  renderCatalog();
  renderPicker();

  // начальное значение подбора
  state.pickerValue = "BMW";
  renderPicker();
});

// перерисовка каталога при смене ширины (лимит 4/6)
window.addEventListener("resize", () => {
  // только если не раскрыто и нет поиска — чтобы не сбрасывать
  if (!state.showAll && !state.query) renderCatalog();
});
