/* ==========================================================================
   СибПК — «Сибирская потолочная компания». Файл 3 из 3: поведение страницы.
   Никаких сборщиков и внешних библиотек: чистый JS.
   ========================================================================== */
(function () {
  "use strict";

  /* Куда отправлять заявку. Пусто — форма работает в демо-режиме:
     валидирует поля и показывает подтверждение без сетевого запроса. */
  const LEAD_ENDPOINT = "";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ----------------------------------------------------------------------
     1. Данные для модальных карточек «Подробнее / Характеристики».
     Тексты собраны по фактам старого сайта; ничего не выдумываем.
     ---------------------------------------------------------------------- */
  const CATALOG = {
    glossy: {
      tag: "Плёнка ПВХ",
      title: "Глянцевый потолок",
      img: "img/photo_08.jpg",
      about: "Глянцевое плёночное полотно отражает свет и делает помещение визуально выше и просторнее. Ровная зеркальная плоскость скрывает неровности базового потолка, трубы и электропровода, а точечные светильники и люстра дают красивые мягкие блики.",
      specs: [
        ["Материал", "Плёнка ПВХ (глянцевая)"],
        ["Поверхность", "Зеркальная, с отражением света и предметов"],
        ["Где подходит", "Гостиная, кухня, прихожая, санузел, небольшие спальни"],
        ["Главный эффект", "Визуально увеличивает высоту и объём помещения"],
        ["Свет", "Поддерживает люстры, точечные светильники, парящую подсветку"],
        ["Уход", "Протирается мягкой сухой или слегка влажной салфеткой"]
      ]
    },
    matte: {
      tag: "Плёнка ПВХ",
      title: "Матовый потолок",
      img: "img/photo_05.jpg",
      about: "Матовое полотно даёт спокойную поверхность без бликов и отражений — потолок выглядит как идеально ровный окрашенный. Это самое универсальное решение для спален и гостиных: оно не спорит с мебелью и подходит к любому стилю интерьера.",
      specs: [
        ["Материал", "Плёнка ПВХ (матовая)"],
        ["Поверхность", "Без бликов, с мягким рассеянным светом"],
        ["Где подходит", "Спальня, гостиная, детская, кабинет"],
        ["Главный эффект", "Спокойный фон и ощущение классического ровного потолка"],
        ["Свет", "Точечные светильники, люстра, скрытая подсветка по периметру"],
        ["Уход", "Мягкая сухая салфетка, без абразивов"]
      ]
    },
    satin: {
      tag: "Плёнка ПВХ",
      title: "Сатиновый потолок",
      img: "img/photo_12.jpg",
      about: "Сатиновое полотно занимает середину между глянцем и матом: у него мягкий перламутровый отблеск, который красиво играет при включённом свете, но при этом не превращает потолок в зеркало. Хороший выбор для гостиных и спален в современном стиле.",
      specs: [
        ["Материал", "Плёнка ПВХ (сатиновая)"],
        ["Поверхность", "Мягкий перламутровый отблеск без зеркальности"],
        ["Где подходит", "Гостиная, спальня, кухня-гостиная"],
        ["Главный эффект", "Благородная фактура и глубина цвета"],
        ["Свет", "Люстры, треки, точечные светильники"],
        ["Уход", "Сухая мягкая салфетка"]
      ]
    },
    fabric: {
      tag: "Тканевое полотно",
      title: "Тканевый потолок",
      img: "img/photo_06.jpg",
      about: "Тканевое натяжное полотно — бесшовное решение с натуральной «дышащей» фактурой. Оно не даёт бликов, спокойно смотрится в спальнях и гостиных и относится к премиальному сегменту натяжных потолков. Мы работаем и с плёночными, и с тканевыми полотнами.",
      specs: [
        ["Материал", "Тканевое полотно (бесшовное)"],
        ["Поверхность", "Матовая, с фактурой ткани, без бликов"],
        ["Где подходит", "Спальня, гостиная, детская, кабинет"],
        ["Главный эффект", "Бесшовная плоскость и «тёплый» вид ткани"],
        ["Свет", "Люстры, бра, точечные светильники, скрытая подсветка"],
        ["Особенность", "Ткань кроится с запасом на усадку и натяжку"]
      ]
    },
    multilevel: {
      tag: "Дизайнерское решение",
      title: "Многоуровневый потолок",
      img: "img/photo_10.jpg",
      about: "Двух- и трёхуровневые конструкции позволяют зонировать пространство, спрятать коммуникации и создать выразительную геометрию. Сочетаем разные фактуры и цвета, добавляем подсветку по контуру — от классических «волн» до строгих прямоугольных форм.",
      specs: [
        ["Конструкция", "Два и более уровня, переходы, ниши"],
        ["Материал", "Плёнка ПВХ и тканевые полотна в комбинации"],
        ["Где подходит", "Гостиные, кухни-гостиные, большие квартиры и дома"],
        ["Главный эффект", "Зонирование и объём без потери высоты"],
        ["Свет", "Скрытая LED-подсветка, точечные светильники, люстры"],
        ["Что учесть", "Больше уровней — больше углов и профиля, поэтому точный расчёт делаем на замере"]
      ]
    },
    floating: {
      tag: "Световое решение",
      title: "Парящий потолок",
      img: "img/photo_09.jpg",
      about: "Парящий потолок — это контур со светодиодной подсветкой по периметру: свет отражается от основного потолка, и полотно словно висит в воздухе. Приём хорошо работает в спальнях, гостиных и кухнях, особенно в сочетании с матовым или сатиновым полотном.",
      specs: [
        ["Конструкция", "Профиль с маскировочной вставкой и LED-лентой"],
        ["Материал", "Плёнка ПВХ (мат, сатин, глянец) или ткань"],
        ["Где подходит", "Спальня, гостиная, кухня, прихожая"],
        ["Главный эффект", "Мягкий световой контур и визуальный «парящий» потолок"],
        ["Свет", "LED-лента по периметру, точечные светильники"],
        ["Что учесть", "Нужен доступ к блоку питания — предусматриваем его на замере"]
      ]
    },
    art: {
      tag: "Дизайнерское решение",
      title: "Арт-потолок",
      img: "img/photo_07.jpg",
      about: "Арт-потолок — это печать на полотне: узоры, цветы, небо, градиенты, детские сюжеты или изображение по вашему макету. Такой потолок становится акцентом комнаты и отлично работает в детских, спальнях и фотозонах.",
      specs: [
        ["Материал", "Плёнка ПВХ с печатью (глянец, мат, сатин)"],
        ["Поверхность", "Полноцветная печать по полотну"],
        ["Где подходит", "Детская, спальня, гостиная, коммерческие интерьеры"],
        ["Главный эффект", "Потолок-картина и главный акцент комнаты"],
        ["Свет", "Точечные светильники и подсветка по контуру"],
        ["Что учесть", "Макет и размер рисунка согласуем до раскроя полотна"]
      ]
    },
    combo: {
      tag: "Дизайнерское решение",
      title: "Комбинированный потолок",
      img: "img/photo_11.jpg",
      about: "Комбинированный потолок соединяет в одной конструкции разные фактуры, цвета и формы: глянец с матом, цветные вставки, арки и полукруги. Это способ получить авторский интерьер, не отказываясь от практичности натяжного полотна.",
      specs: [
        ["Конструкция", "Сочетание фактур, цветов и форм, включая арки"],
        ["Материал", "Плёнка ПВХ разных цветов, ткань, вставки"],
        ["Где подходит", "Гостиная, кухня-гостиная, прихожая, спальня"],
        ["Главный эффект", "Авторский потолок под интерьер и мебель"],
        ["Свет", "Встроенные светильники, скрытая подсветка"],
        ["Что учесть", "Цвета и фактуры подбираем по замере вместе с дизайнером или вами"]
      ]
    },
    sky: {
      tag: "Световое решение",
      title: "Потолок «Звёздное небо»",
      img: "img/photo_04.jpg",
      about: "«Звёздное небо» — точечная подсветка и светящиеся волокна в полотне: над головой получаются отдельные звёзды, созвездия или целый звёздный дождь. Чаще всего это решение заказывают для спален и детских комнат.",
      specs: [
        ["Конструкция", "Опто-оптические волокна и точечные источники света"],
        ["Материал", "Плёнка ПВХ (мат, сатин) или ткань"],
        ["Где подходит", "Спальня, детская, гостиная, домашний кинотеатр"],
        ["Главный эффект", "Эффект настоящего звёздного неба в темноте"],
        ["Свет", "Светящиеся волокна, отдельные «звёзды», подсветка по контуру"],
        ["Что учесть", "Количество звёзд и схему распределения согласуем на замере"]
      ]
    }
  };

  /* ----------------------------------------------------------------------
     2. Шапка: тень при скролле + мобильное меню-шторка.
     ---------------------------------------------------------------------- */
  const hdr = $("#hdr");
  const onScroll = () => {
    if (hdr) hdr.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const drawer = $("#drawer");
  const burger = $("#burger");
  const drawerClose = $("#drawerClose");

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");
    if (burger) burger.setAttribute("aria-expanded", open ? "true" : "false");
    // Шторка закрывает прокрутку фона, чтобы меню не «уплывало»
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (burger) burger.addEventListener("click", () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawer(false));
  if (drawer) {
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) setDrawer(false);
      // Клик по пункту меню: закрываем шторку, плавный скролл делает CSS
      if (e.target.closest("a")) setDrawer(false);
    });
  }

  /* ----------------------------------------------------------------------
     3. Фильтр каталога по категориям (табы-чипсы).
     ---------------------------------------------------------------------- */
  const chips = $$(".chip", $("#types"));
  const tiles = $$(".tile", $("#catGrid"));

  function filterTiles(cat) {
    tiles.forEach((tile) => {
      const show = cat === "all" || tile.dataset.cat === cat;
      tile.classList.toggle("is-hidden", !show);
    });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => {
        c.classList.remove("is-active");
        c.setAttribute("aria-selected", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");
      filterTiles(chip.dataset.filter);
    });
  });

  /* ----------------------------------------------------------------------
     4. Модальная карточка вида потолка.
     ---------------------------------------------------------------------- */
  const modal = $("#modal");
  const mImg = $("#mImg");
  const mTag = $("#mTag");
  const mTitle = $("#modalTitle");
  const mAbout = $("#mAbout");
  const mSpecs = $("#mSpecs");
  const mOrder = $("#mOrder");
  let lastFocus = null;

  function openModal(id) {
    const item = CATALOG[id];
    if (!item || !modal) return;
    mImg.src = item.img;
    mImg.alt = item.title;
    mTag.textContent = item.tag;
    mTitle.textContent = item.title;
    mAbout.textContent = item.about;
    mSpecs.innerHTML = "";
    item.specs.forEach(([k, v]) => {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      const td = document.createElement("td");
      th.textContent = k;
      td.textContent = v;
      tr.append(th, td);
      mSpecs.appendChild(tr);
    });
    // Запоминаем, куда вернуть фокус после закрытия
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    mOrder.dataset.service = item.title;
    $("#modalClose").focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  tiles.forEach((tile) => {
    tile.addEventListener("click", () => openModal(tile.dataset.id));
  });
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    $("#modalClose").addEventListener("click", closeModal);
    mOrder.addEventListener("click", () => {
      const service = mOrder.dataset.service || "Замер и консультация";
      closeModal();
      prefillService(service);
    });
  }

  /* ----------------------------------------------------------------------
     5. Lightbox галереи: ← →, Esc, клик по фону.
     ---------------------------------------------------------------------- */
  const galItems = $$(".gal__item", $("#gal"));
  const lb = $("#lb");
  const lbImg = $("#lbImg");
  const lbCap = $("#lbCap");
  const lbNum = $("#lbNum");
  let lbIdx = 0;

  function lbShow(i) {
    if (!galItems.length) return;
    lbIdx = (i + galItems.length) % galItems.length;
    const item = galItems[lbIdx];
    lbImg.src = item.dataset.full;
    lbImg.alt = item.dataset.cap;
    lbCap.textContent = item.dataset.cap;
    lbNum.textContent = (lbIdx + 1) + " / " + galItems.length;
  }

  function openLb(i) {
    lbShow(i);
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  galItems.forEach((item, i) => item.addEventListener("click", () => openLb(i)));
  if (lb) {
    $("#lbClose").addEventListener("click", closeLb);
    $("#lbPrev").addEventListener("click", (e) => { e.stopPropagation(); lbShow(lbIdx - 1); });
    $("#lbNext").addEventListener("click", (e) => { e.stopPropagation(); lbShow(lbIdx + 1); });
    lb.addEventListener("click", (e) => {
      // Закрываем только по пустому фону, не по картинке и кнопкам
      if (e.target === lb || e.target.classList.contains("lb__stage")) closeLb();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lb && lb.classList.contains("is-open")) closeLb();
      else if (modal && modal.classList.contains("is-open")) closeModal();
      else if (drawer && drawer.classList.contains("is-open")) setDrawer(false);
    }
    if (lb && lb.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") lbShow(lbIdx - 1);
      if (e.key === "ArrowRight") lbShow(lbIdx + 1);
    }
  });

  /* ----------------------------------------------------------------------
     6. Калькулятор комплектации. Считаем только материалы по нормам:
     полотно = площадь × 1,1 (запас 10% на раскрой и подгиб);
     багет = периметр; маскировочная вставка = периметр;
     светильники = сколько указал пользователь. Рубли не выдумываем.
     ---------------------------------------------------------------------- */
  const cArea = $("#cArea");
  const cPer = $("#cPer");
  const cType = $("#cType");
  const cLights = $("#cLights");
  const rArea = $("#rArea");
  const rBag = $("#rBag");
  const rMask = $("#rMask");
  const rLights = $("#rLights");
  const cHint = $("#cHint");

  const num = (el, min, max, fallback) => {
    let v = parseFloat(String(el.value).replace(",", "."));
    if (!isFinite(v)) v = fallback;
    v = Math.min(max, Math.max(min, v));
    return v;
  };
  const fmt = (v) => String(Math.round(v * 10) / 10).replace(".", ",");

  function recalc() {
    if (!cArea || !cPer) return;
    const area = num(cArea, 1, 400, 18);
    const per = num(cPer, 1, 300, 18);
    const lights = Math.round(num(cLights, 0, 80, 0));

    rArea.textContent = fmt(area * 1.1);
    rBag.textContent = fmt(per);
    rMask.textContent = fmt(per);
    rLights.textContent = String(lights);

    if (cHint) {
      cHint.textContent = cType.value === "fabric"
        ? "Тканевое полотно кроится с запасом на усадку и натяжку: в расчёт заложено 10% к площади. Шов на бесшовном тканевом потолке не требуется."
        : "Плёнка ПВХ раскраивается под размер помещения: в расчёт заложен запас 10% на раскрой и подгиб полотна.";
    }
  }

  [cArea, cPer, cType, cLights].forEach((el) => {
    if (el) el.addEventListener("input", recalc);
  });
  recalc();

  // Кнопка «Передать расчёт замерщику» кладёт итог в комментарий формы
  const calcSend = $("#calcSend");
  if (calcSend) {
    calcSend.addEventListener("click", () => {
      const lines = [
        "Расчёт из калькулятора:",
        "площадь " + fmt(num(cArea, 1, 400, 18)) + " м²",
        "периметр " + fmt(num(cPer, 1, 300, 18)) + " м",
        "полотно " + (cType.value === "fabric" ? "тканевое бесшовное" : "плёнка ПВХ"),
        "точек света: " + Math.round(num(cLights, 0, 80, 0)),
        "итого полотно с запасом " + rArea.textContent + " м², багет " + rBag.textContent + " м.п."
      ];
      const comment = $("#fComment");
      if (comment) comment.value = lines.join(", ");
      prefillService("Замер и консультация", false);
    });
  }

  /* ----------------------------------------------------------------------
     7. Маска телефона +7 (___) ___-__-__ (безопасная, по цифрам).
     ---------------------------------------------------------------------- */
  const phoneInput = $("#fPhone");

  function formatPhone(raw) {
    let d = String(raw).replace(/\D/g, "");
    // Российские номера: убираем ведущую 8 или 7, оставляем 10 цифр
    if (d.length && (d[0] === "8" || d[0] === "7")) d = d.slice(1);
    d = d.slice(0, 10);
    let out = "+7";
    if (d.length) out += " (" + d.slice(0, 3);
    if (d.length >= 3) out += ") " + d.slice(3, 6);
    if (d.length >= 6) out += "-" + d.slice(6, 8);
    if (d.length >= 8) out += "-" + d.slice(8, 10);
    return out;
  }

  if (phoneInput) {
    phoneInput.addEventListener("focus", () => {
      if (!phoneInput.value) phoneInput.value = "+7 ";
    });
    phoneInput.addEventListener("input", () => {
      const digitsBefore = phoneInput.value.replace(/\D/g, "").length;
      phoneInput.value = formatPhone(phoneInput.value);
      // Если пользователь стирает всё — не заставляем его бороться с «+7 »
      if (digitsBefore <= 1) phoneInput.value = "";
      phoneInput.dataset.full = phoneInput.value.replace(/\D/g, "").length >= 11 ? "1" : "0";
    });
    phoneInput.addEventListener("blur", () => {
      if (phoneInput.value.replace(/\D/g, "").length <= 1) phoneInput.value = "";
    });
  }

  /* ----------------------------------------------------------------------
     8. Форма заявки: валидация, отправка (или демо-подтверждение).
     ---------------------------------------------------------------------- */
  const form = $("#leadForm");
  const fName = $("#fName");
  const fService = $("#fService");
  const fErr = $("#fErr");
  const fOk = $("#fOk");

  function showError(show) {
    if (fErr) fErr.classList.toggle("is-on", show);
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameOk = fName.value.trim().length >= 2;
      const digits = phoneInput.value.replace(/\D/g, "");
      const phoneOk = digits.length === 11;

      // Подсвечиваем проблемное поле, чтобы человек сразу понял, что поправить
      fName.style.borderColor = nameOk ? "" : "#ff6b77";
      phoneInput.style.borderColor = phoneOk ? "" : "#ff6b77";
      showError(!nameOk || !phoneOk);
      if (!nameOk) { fName.focus(); return; }
      if (!phoneOk) { phoneInput.focus(); return; }

      const payload = {
        name: fName.value.trim(),
        phone: phoneInput.value,
        service: fService ? fService.value : "",
        comment: ($("#fComment") || {}).value || "",
        page: location.href
      };

      const done = () => {
        form.reset();
        if (phoneInput) phoneInput.value = "";
        showError(false);
        if (fOk) {
          fOk.classList.add("is-on");
          fOk.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      };

      if (LEAD_ENDPOINT) {
        fetch(LEAD_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).then(done).catch(() => {
          if (fErr) {
            fErr.textContent = "Не удалось отправить заявку. Позвоните нам: 8 (383) 3333-198.";
            fErr.classList.add("is-on");
          }
        });
      } else {
        done();
      }
    });

    [fName, phoneInput].forEach((el) => {
      if (el) el.addEventListener("input", () => {
        el.style.borderColor = "";
        showError(false);
      });
    });
  }

  /* ----------------------------------------------------------------------
     9. Кнопки-«префиллеры»: подставляют услугу в форму и плавно ведут к ней.
     ---------------------------------------------------------------------- */
  function prefillService(service, scroll = true) {
    if (fService) {
      const opt = Array.from(fService.options).find((o) => o.value === service);
      if (opt) {
        fService.value = service;
      } else {
        // Для нестандартных названий (например, из калькулятора) — «Замер и консультация»
        fService.value = "Замер и консультация";
      }
      // Кратко подсвечиваем выбор, чтобы человек заметил, что поле уже заполнено
      fService.style.borderColor = "#ff8892";
      setTimeout(() => { fService.style.borderColor = ""; }, 1600);
    }
    if (fOk) fOk.classList.remove("is-on");
    if (scroll) {
      const target = $("#contacts");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => { if (fName) fName.focus({ preventScroll: true }); }, 520);
    }
  }

  $$("[data-prefill]").forEach((el) => {
    el.addEventListener("click", () => {
      if (drawer && drawer.classList.contains("is-open")) setDrawer(false);
      prefillService(el.dataset.prefill);
    });
  });

  /* ----------------------------------------------------------------------
     10. Аккордеоны «О компании» и «Этапы».
     На широких экранах <details> всегда раскрыты — контент виден как обычно.
     На 390px «О компании» сворачивается в строку-заголовок, а в этапах
     остаётся раскрытым только первый шаг (data-open-mobile).
     ---------------------------------------------------------------------- */
  const mqMobile = window.matchMedia("(max-width: 480px)");
  const mobaccs = $$(".mobacc");

  function syncAccordions() {
    mobaccs.forEach((d) => {
      if (mqMobile.matches) {
        // Начальное состояние на мобилке фиксируем один раз, дальше — выбор пользователя
        if (!d.dataset.accInit) {
          d.open = d.hasAttribute("data-open-mobile");
          d.dataset.accInit = "1";
        }
      } else {
        d.open = true;
      }
    });
  }
  syncAccordions();
  if (mqMobile.addEventListener) mqMobile.addEventListener("change", syncAccordions);
  else if (mqMobile.addListener) mqMobile.addListener(syncAccordions);

})();
