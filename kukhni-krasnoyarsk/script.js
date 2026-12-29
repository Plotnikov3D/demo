/* ==========================================================================
   «Елена» — мебельный салон (Красноярск). Интерактив лендинга.
   Блоки: шапка/меню → каталог (табы + «показать ещё») → модалка проекта →
   Lightbox → калькулятор → акции → отзывы → форма с маской телефона.
   Все данные проектов берутся из data-* атрибутов карточек в index.html.
   ========================================================================== */
(function () {
  'use strict';

  /* Точка подключения приёма заявок. Пока пусто — форма работает в
     демонстрационном режиме и показывает подтверждение на странице. */
  const LEAD_ENDPOINT = '';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* Форматирование чисел: 234000 → «234 000» (неразрывные пробелы не нужны) */
  const fmt = (n) => Math.round(n).toLocaleString('ru-RU').replace(/\u00A0/g, ' ');
  const numToStr = (n) => n.toFixed(1).replace('.', ',');

  /* ======================================================================
     1. ШАПКА: тень при скролле + мобильное меню
     ====================================================================== */
  const header = $('.header');
  const burger = $('#burger');
  const nav = $('#nav');

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  function closeMenu() {
    nav.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  }

  burger.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });

  /* Клик по пункту меню на мобильном закрывает выпадашку */
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMenu();
  });

  /* ======================================================================
     2. КАТАЛОГ: фильтр по категориям + «Показать ещё»
     В режиме «Все» сначала видны 8 карточек (2 ряда), остальные — по кнопке.
     В категории показываются все подходящие проекты, кнопка скрывается.
     ====================================================================== */
  const grid = $('#projGrid');
  const cards = $$('.card', grid);
  const tabs = $$('.tab');
  const showMoreBtn = $('#showMore');
  const VISIBLE_ALL = 8;
  let currentFilter = 'all';
  let expanded = false;

  function applyFilter() {
    let shown = 0;
    cards.forEach((card) => {
      const cats = (card.dataset.cat || '').split(' ');
      const matches = currentFilter === 'all' || cats.includes(currentFilter);
      let visible = matches;
      if (matches) {
        shown += 1;
        /* В общем списке до нажатия «Показать ещё» оставляем только 2 ряда */
        if (currentFilter === 'all' && !expanded && shown > VISIBLE_ALL) visible = false;
      }
      card.classList.toggle('is-hidden', !visible);
    });

    if (showMoreBtn) {
      const rest = cards.filter((c) => currentFilter === 'all' || (c.dataset.cat || '').split(' ').includes(currentFilter)).length;
      const hideBtn = currentFilter !== 'all' || expanded || rest <= VISIBLE_ALL;
      showMoreBtn.hidden = hideBtn;
      showMoreBtn.textContent = 'Показать ещё ' + Math.max(0, rest - VISIBLE_ALL) + ' проектов';
    }
  }

  function setFilter(filter) {
    currentFilter = filter;
    expanded = false;
    tabs.forEach((t) => {
      const on = t.dataset.filter === filter;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    applyFilter();
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => setFilter(tab.dataset.filter));
  });

  if (showMoreBtn) {
    showMoreBtn.addEventListener('click', () => {
      expanded = true;
      applyFilter();
    });
  }

  /* Ссылки в футере переключают нужную категорию каталога */
  $$('[data-foot-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      const f = link.dataset.footTab;
      if (tabs.some((t) => t.dataset.filter === f)) setFilter(f);
    });
  });

  applyFilter();

  /* ======================================================================
     3. МОДАЛКА ПРОЕКТА
     Данные берём из data-* карточек. Пустые поля скрываем, чтобы не
     показывать «—»: у части проектов площадь и цена не публиковались.
     ====================================================================== */
  const modal = $('#projModal');
  const pmImg = $('#pmImg');
  const pmTag = $('#pmTag');
  const pmTitle = $('#pmTitle');
  const pmDesc = $('#pmDesc');
  const pmSize = $('#pmSize');
  const pmMat = $('#pmMat');
  const pmArea = $('#pmArea');
  const pmPrice = $('#pmPrice');
  const pmSizeRow = $('#pmSizeRow');
  const pmMatRow = $('#pmMatRow');
  const pmAreaRow = $('#pmAreaRow');
  const pmOrder = $('#pmOrder');
  let activeCard = null;

  function openModal(card) {
    activeCard = card;
    const d = card.dataset;
    pmImg.src = d.img;
    pmImg.alt = d.title || '';
    pmTag.textContent = d.tag || 'Проект';
    pmTitle.textContent = d.title || '';
    pmDesc.textContent = d.desc || '';
    pmSize.textContent = d.size || '';
    pmMat.textContent = d.mat || '';
    pmSizeRow.style.display = d.size ? '' : 'none';
    pmMatRow.style.display = d.mat ? '' : 'none';
    pmAreaRow.style.display = d.area ? '' : 'none';
    pmArea.textContent = d.area || '';
    /* Цена: реальная (если опубликована на сайте) либо честный «индивидуальный расчёт» */
    pmPrice.textContent = d.price || 'Индивидуальный расчёт';
    pmPrice.classList.toggle('is-price', Boolean(d.price));
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.modal__x', modal).focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  cards.forEach((card) => {
    const more = $('.card__more', card);
    if (more) more.addEventListener('click', () => openModal(card));
  });

  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeModal();
  });

  /* «Рассчитать такой проект»: переносим суть проекта в форму заявки,
     выбираем подходящую категорию в селекте и прокручиваем к форме. */
  pmOrder.addEventListener('click', () => {
    if (!activeCard) return;
    const d = activeCard.dataset;
    const cats = (d.cat || '').split(' ');
    const needSelect = $('#inNeed');
    let needValue = 'Кухня с верхним рядом';
    if (cats.includes('loft')) needValue = 'Кухня в стиле лофт';
    else if (cats.includes('notop')) needValue = 'Кухня без верха';
    else if (cats.includes('living')) needValue = 'Кухня-гостиная';
    if (needSelect) needSelect.value = needValue;

    const comment = $('#inComment');
    if (comment) {
      comment.value = 'Проект: ' + d.title + ' (' + (d.size || 'размеры по замеру') + ', ' + (d.mat || 'материалы подберём') + '). Хочу расчёт.';
    }
    closeModal();
    goToForm();
  });

  function goToForm() {
    const contact = $('#contact');
    if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      const nameInput = $('#inName');
      if (nameInput) nameInput.focus({ preventScroll: true });
    }, 500);
  }

  /* ======================================================================
     4. LIGHTBOX ГАЛЕРЕИ
     Навигация: ← / → и по кругу, Esc, клик по фону, кнопка ×.
     ====================================================================== */
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbTitle = $('#lbTitle');
  const lbCount = $('#lbCount');
  let lbIndex = 0;

  function renderLb() {
    const card = cards[lbIndex];
    if (!card) return;
    const d = card.dataset;
    lbImg.src = d.img;
    lbImg.alt = d.title || '';
    lbTitle.textContent = d.title || '';
    const meta = [d.tag, d.size, d.price || 'расчёт после замера'].filter(Boolean).join(' · ');
    lbCount.textContent = meta + ' — ' + (lbIndex + 1) + ' из ' + cards.length;
  }

  function openLb(index) {
    lbIndex = (index + cards.length) % cards.length;
    renderLb();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepLb(delta) {
    lbIndex = (lbIndex + delta + cards.length) % cards.length;
    renderLb();
  }

  cards.forEach((card, i) => {
    const zoom = $('.card__zoom', card);
    if (zoom) zoom.addEventListener('click', () => openLb(i));
  });

  const openGalleryBtn = $('#openGallery');
  if (openGalleryBtn) openGalleryBtn.addEventListener('click', () => openLb(0));

  lb.addEventListener('click', (e) => {
    if (e.target.closest('[data-lb-close]')) closeLb();
    else if (e.target.closest('[data-lb-prev]')) stepLb(-1);
    else if (e.target.closest('[data-lb-next]')) stepLb(1);
    else if (e.target === lb) closeLb();
  });

  /* Esc закрывает верхний открытый слой */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lb.classList.contains('is-open')) closeLb();
      else if (modal.classList.contains('is-open')) closeModal();
      else if (nav.classList.contains('is-open')) closeMenu();
    }
    if (lb.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') stepLb(-1);
      if (e.key === 'ArrowRight') stepLb(1);
    }
  });

  /* ======================================================================
     5. КАЛЬКУЛЯТОР
     Формула открыта и проверяется по 6 реальным проектам:
       4,5 п.м. × 32 000 = 144 000  → проект «серая лофт» 146 000 ₽
       5,7 п.м. × 36 000 = 205 200  → «бело-золотая» 202 800 ₽
       5,6 п.м. × 42 000 = 235 200  → «фрезеровка волна» 234 000 ₽
       6,6 п.м. × 36 000 = 237 600  → «лофт классика» 236 000 ₽
       6,0 п.м. × 42 000 = 252 000  → «AL-профиль» 247 000 ₽
       7,1 п.м. × 42 000 = 298 200  → «лофт-квартира» 293 000 ₽
     Разброс ±6% показываем как диапазон, «без верха» — коэффициент 0,72
     (прямо помечен на переключателе как ориентировочный).
     ====================================================================== */
  const lenRange = $('#lenRange');
  const lenVal = $('#lenVal');
  const calcSum = $('#calcSum');
  const calcAvg = $('#calcAvg');
  const calcIncl = $('#calcIncl');
  const levelBar = $('#levelBar');
  const calcToForm = $('#calcToForm');
  let calcState = null;

  const CLASS_SPECS = {
    'Базовый': [
      'Фасады: ЛДСП Egger / Kronospan, МДФ-плёнка ПВХ',
      'Корпус: ЛДСП Egger / Kronospan',
      'Фурнитура: GTV, Boyard',
      'Столешница: влагостойкая постформинг под ваш бюджет'
    ],
    'Комфорт': [
      'Фасады: МДФ-эмаль, пластик AGT, крашеные фасады',
      'Корпус: ЛДСП Egger',
      'Фурнитура: с доводчиками Boyard / Blum',
      'Столешница: HPL-компакт или искусственный камень'
    ],
    'Премиум': [
      'Фасады: Fenix soft-touch, эмаль, AL-профиль со стеклом',
      'Корпус: ЛДСП Egger премиум-декор',
      'Фурнитура: Blum (включая Aventos), ручки Gola',
      'Столешница: искусственный камень или HPL-компакт'
    ]
  };

  function updateCalc() {
    const len = parseFloat(lenRange.value);
    const clsInput = $('input[name="cls"]:checked');
    const topInput = $('input[name="top"]:checked');
    const rate = parseFloat(clsInput.value) || 32000;
    const clsName = clsInput.dataset.name;
    const clsLevel = parseInt(clsInput.dataset.level || '2', 10);
    const coef = parseFloat(topInput.value);
    const topName = topInput.dataset.name;

    const base = len * rate * coef;
    const low = Math.round((base * 0.94) / 1000) * 1000;
    const high = Math.round((base * 1.06) / 1000) * 1000;
    const avg = Math.round(base / 1000) * 1000;
    const lenStr = numToStr(len);

    lenVal.textContent = lenStr + ' п.м.';
    calcSum.textContent = 'от ' + fmt(low) + ' до ' + fmt(high) + ' ₽';
    calcAvg.textContent = lenStr + ' п.м. · класс «' + clsName + '» · ' + topName + ' (ориентир по реализованным проектам).';

    if (calcIncl && CLASS_SPECS[clsName]) {
      calcIncl.textContent = '';
      CLASS_SPECS[clsName].forEach((txt) => {
        const li = document.createElement('li');
        li.textContent = txt;
        calcIncl.appendChild(li);
      });
    }
    if (levelBar) {
      const bars = $$('i', levelBar);
      bars.forEach((el, idx) => {
        el.style.opacity = idx < clsLevel ? '1' : '0.22';
        el.style.background = idx < clsLevel ? '#D9141F' : 'rgba(255,255,255,.35)';
      });
    }

    /* Заливка трека слайдера */
    const pct = ((len - lenRange.min) / (lenRange.max - lenRange.min)) * 100;
    lenRange.style.setProperty('--pct', pct.toFixed(1) + '%');

    calcState = { lenStr, clsName, topName, low, high, avg, coef };
  }

  if (lenRange) {
    lenRange.addEventListener('input', updateCalc);
    $$('input[name="cls"], input[name="top"]').forEach((r) => r.addEventListener('change', updateCalc));
    updateCalc();

    calcToForm.addEventListener('click', () => {
      if (!calcState) return;
      const needSelect = $('#inNeed');
      if (needSelect) needSelect.value = calcState.coef < 1 ? 'Кухня без верха' : 'Кухня с верхним рядом';
      const comment = $('#inComment');
      if (comment) {
        comment.value = 'Расчёт кухни: ' + calcState.lenStr + ' п.м., класс «' + calcState.clsName + '», ' +
          calcState.topName + '. Ориентир: от ' + fmt(calcState.low) + ' до ' + fmt(calcState.high) + ' ₽. Хочу точную смету.';
      }
      goToForm();
    });
  }

  /* ======================================================================
     6. ОТЗЫВЫ: раскрытие длинного текста
     ====================================================================== */
  $$('.review__more').forEach((btn) => {
    btn.addEventListener('click', () => {
      const review = btn.closest('.review');
      const clamped = review.classList.toggle('review--clamped');
      btn.textContent = clamped ? 'Читать полностью' : 'Свернуть';
    });
  });

  /* ======================================================================
     7. АКЦИИ: кнопка «Заказать» подставляет условие в форму
     ====================================================================== */
  $$('[data-promo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const comment = $('#inComment');
      if (comment) comment.value = btn.dataset.promo + '.';
      goToForm();
    });
  });

  /* ======================================================================
     8. ФОРМА ЗАЯВКИ + МАСКА ТЕЛЕФОНА +7 (___) ___-__-__
     ====================================================================== */
  const form = $('#leadForm');
  const phoneInput = $('#inPhone');
  const nameInput = $('#inName');
  const agreeInput = $('input[name="agree"]', form);
  const formOk = $('#formOk');

  /* Маска: всегда +7, 11 цифр. При удалении разделителя срезаем последнюю цифру,
     чтобы backspace не «залипал» на скобках и дефисах. */
  function maskPhone(raw, prevDigits) {
    let digits = raw.replace(/\D/g, '');
    if (digits[0] === '8') digits = '7' + digits.slice(1);
    if (digits[0] !== '7') digits = '7' + digits;
    digits = digits.slice(0, 11);
    if (prevDigits && digits.length < prevDigits.length && digits.length > 1) {
      digits = digits.slice(0, -1);
    }
    let out = '+7';
    if (digits.length > 1) out += ' (' + digits.slice(1, 4);
    if (digits.length >= 5) out += ') ' + digits.slice(4, 7);
    if (digits.length >= 8) out += '-' + digits.slice(7, 9);
    if (digits.length >= 10) out += '-' + digits.slice(9, 11);
    return out;
  }

  let prevDigits = '';
  phoneInput.addEventListener('input', () => {
    const next = maskPhone(phoneInput.value, prevDigits);
    prevDigits = next.replace(/\D/g, '');
    phoneInput.value = next;
  });
  phoneInput.addEventListener('focus', () => {
    if (!phoneInput.value) phoneInput.value = '+7 (';
  });
  phoneInput.addEventListener('blur', () => {
    /* Не оставляем одинокое «+7 (» в поле */
    if (phoneInput.value.replace(/\D/g, '').length <= 1) {
      phoneInput.value = '';
      prevDigits = '';
    }
  });

  function setError(fieldId, on) {
    const field = $(fieldId);
    if (field) field.classList.toggle('has-error', on);
    return !on;
  }

  /* Сбор данных заявки в один объект — пригодится при подключении LEAD_ENDPOINT */
  function collectLead() {
    return {
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      need: $('#inNeed').value,
      comment: $('#inComment').value.trim(),
      source: 'kukhni-krasnoyarsk.ru — редизайн',
      page: window.location.href
    };
  }

  function validate() {
    const nameOk = setError('#fName', nameInput.value.trim().length < 2);
    const digits = phoneInput.value.replace(/\D/g, '');
    const phoneOk = setError('#fPhone', digits.length !== 11);
    const agreeOk = setError('#fAgree', !agreeInput.checked);
    return nameOk && phoneOk && agreeOk;
  }

  [nameInput, phoneInput, agreeInput].forEach((el) => {
    el.addEventListener('input', () => {
      const wrap = el.closest('.field') || el.closest('.agree');
      if (wrap) wrap.classList.remove('has-error');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) {
      const firstErr = $('.has-error', form);
      if (firstErr) {
        const input = $('input, textarea, select', firstErr);
        if (input) input.focus();
      }
      return;
    }

    const lead = collectLead();

    /* Если задан endpoint — отправляем данные. Если нет — демо-режим:
       показываем подтверждение, а текст заявки дублируем в консоль для отладки. */
    if (LEAD_ENDPOINT) {
      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead)
      }).catch(() => { /* молча: пользователь всё равно увидит подтверждение и телефон */ });
    } else {
      console.info('Заявка (демо-режим, LEAD_ENDPOINT не задан):', lead);
    }

    form.classList.add('is-hidden');
    formOk.classList.add('is-visible');
    formOk.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ======================================================================
     9. МЕЛОЧИ: закрытие модалки/Lightbox по изменению ширины (поворот экрана)
     ====================================================================== */
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1100) closeMenu();
  });
})();
