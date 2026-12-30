/* =========================================================
   «Томские двери» — интерактивный одностраничник (редизайн V3)
   Все данные взяты со старого сайта dveri.tom.ru (brief.json):
   модели, цены, размеры ГОСТ, расцветки шпона, контакты.
   ========================================================= */
'use strict';

/* ---------- Константы ---------- */
const LEAD_ENDPOINT = ""; // При подключении CRM/вебхука указать URL приёма заявок

const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

const SHADES = [
  { id: 'eben',     name: 'Эбен',           c: 'linear-gradient(135deg,#3a332c,#15120f)' },
  { id: 'venge1',   name: 'Венге 1B',       c: 'linear-gradient(135deg,#5f4a39,#2f2318)' },
  { id: 'venge2',   name: 'Венге 2B',       c: 'linear-gradient(135deg,#715644,#3a2a1e)' },
  { id: 'palisandr',name: 'Палисандр',      c: 'linear-gradient(135deg,#804c3b,#4a2a20)' },
  { id: 'sapele',   name: 'Сапеле',         c: 'linear-gradient(135deg,#a24e34,#5e2a1c)' },
  { id: 'oreh1',    name: 'Орех 1B',        c: 'linear-gradient(135deg,#8d5c3b,#5a3820)' },
  { id: 'oreh2',    name: 'Орех 2B',        c: 'linear-gradient(135deg,#a36d47,#6b4226)' },
  { id: 'dub',      name: 'Дуб',            c: 'linear-gradient(135deg,#caa060,#8f6633)' },
  { id: 'buk',      name: 'Бук',            c: 'linear-gradient(135deg,#e4c79f,#b99163)' },
  { id: 'yasень',   name: 'Ясень белый',    c: 'linear-gradient(135deg,#f3e9d6,#d9c4a3)' },
  { id: 'vydub',    name: 'Выбеленный дуб', c: 'linear-gradient(135deg,#eae4d9,#c9bfae)' }
];

const CATS = [
  { id: 'all',   label: 'Все' },
  { id: 'gluh',  label: 'Глухие' },
  { id: 'glaz',  label: 'Под остекление' },
  { id: 'vhod',  label: 'Входные' },
  { id: 'razdv', label: 'Раздвижные' },
  { id: 'mebel', label: 'Мебель и проёмы' }
];

const CAT_LABEL = { gluh: 'Глухие', glaz: 'Под остекление', vhod: 'Входные', razdv: 'Раздвижные', mebel: 'Мебель и проёмы' };

/* 36 позиций каталога — строго из прайса старого сайта */
const MODELS = [
  { id: 'salut-glass', name: 'Салют под остекление', cat: 'glaz', price: 19600, img: 'img/photo_03.jpg', purpose: 'Межкомнатная деревянная дверь под остекление', badge: 'Хит' },
  { id: 'ulybka', name: 'Улыбка глухая', cat: 'gluh', price: 19600, img: 'img/photo_08.jpg', purpose: 'Межкомнатная деревянная дверь', badge: 'Хит' },
  { id: 'aleksandra', name: 'Александра глухая', cat: 'gluh', price: 19600, img: 'img/photo_02.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'kupecheskaya', name: 'Купеческая 1', cat: 'vhod', price: 40900, img: 'img/photo_15.jpg', purpose: 'Входная уличная деревянная дверь на мороз', badge: 'Улица' },
  { id: 'barbi', name: 'БАРБИ', cat: 'vhod', price: 50000, img: 'img/photo_05.jpg', purpose: 'Входная уличная морозостойкая деревянная дверь', badge: 'Улица' },
  { id: 'salut-liliya', name: 'Салют-Лилия под остекление', cat: 'glaz', price: 19600, img: 'img/photo_22.jpg', purpose: 'Межкомнатная деревянная дверь под остекление' },
  { id: 'valensia', name: 'Валенсия', cat: 'gluh', price: 22600, img: 'img/photo_21.jpg', purpose: 'Межкомнатная деревянная дверь индивидуального исполнения' },
  { id: 'razdvizhnye', name: 'Раздвижные и маятниковые', cat: 'razdv', price: 20600, img: 'img/photo_12.jpg', purpose: 'Раздвижные деревянные двери, маятниковые (качающиеся, барные)', full: 'Раздвижные деревянные двери, маятниковые (качающиеся, барные)' },
  { id: 'madera', name: 'Мадера', cat: 'vhod', price: 30000, img: 'img/photo_16.jpg', purpose: 'Входная деревянная дверь' },
  { id: 'vesna-glass', name: 'Весна под остекление', cat: 'glaz', price: 19600, img: 'img/photo_09.jpg', purpose: 'Межкомнатная деревянная дверь под остекление' },
  { id: 'aleksandra3', name: 'Александра Три филенки', cat: 'gluh', price: 25600, img: 'img/photo_24.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'klass-fig', name: 'Классика фигурная глухая', cat: 'gluh', price: 19600, img: 'img/photo_04.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'aleksandra-glass', name: 'Александра под остекление (2 филенки)', cat: 'glaz', price: 19600, img: 'img/photo_25.jpg', purpose: 'Межкомнатная деревянная дверь под остекление' },
  { id: 'klass-pryam', name: 'Классика прямая глухая', cat: 'gluh', price: 19600, img: 'img/photo_06.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'vesna', name: 'Весна глухая', cat: 'gluh', price: 19600, img: 'img/photo_26.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'klass-pryam-glass', name: 'Классика прямая под остекление', cat: 'glaz', price: 19600, img: 'img/photo_19.jpg', purpose: 'Межкомнатная деревянная дверь под остекление' },
  { id: 'eko', name: 'Эко глухая', cat: 'gluh', price: 19600, img: 'img/photo_07.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'salut', name: 'Салют глухая', cat: 'gluh', price: 19600, img: 'img/photo_01.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'eko-glass', name: 'Эко под остекление', cat: 'glaz', price: 19600, img: 'img/photo_23.jpg', purpose: 'Межкомнатная деревянная дверь под остекление' },
  { id: 'amerikanka', name: 'Американка', cat: 'gluh', price: 19600, img: 'img/photo_17.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'kosynka', name: 'Косынка глухая', cat: 'gluh', price: 19600, img: 'img/photo_20.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'klass-fig-glass', name: 'Классика фигурная под остекление', cat: 'glaz', price: 19600, img: 'img/photo_11.jpg', purpose: 'Межкомнатная деревянная дверь под остекление' },
  { id: 'venecia', name: 'Венеция', cat: 'gluh', price: 21600, img: 'img/photo_18.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'sicilia', name: 'Сицилия', cat: 'gluh', price: 20600, img: 'img/photo_19.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'mebel-stoly', name: 'Столы, тумбочки, комоды, зеркала', cat: 'mebel', price: 10000, img: 'img/photo_27.jpg', purpose: 'Мебель и элементы интерьера на заказ', full: 'Столы, тумбочки, комоды, зеркала и другое' },
  { id: 'royal', name: 'Рояль', cat: 'gluh', price: 22600, img: 'img/photo_02.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'viktoria', name: 'Виктория', cat: 'gluh', price: 19600, img: 'img/photo_01.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'mebel-patina', name: 'Двери и мебель с патиной, эмалью', cat: 'mebel', price: 32000, img: 'img/photo_28.jpg', purpose: 'Индивидуальное исполнение: патина и эмаль', full: 'Двери и мебель с патиной, эмалью. Индивидуальное исполнение' },
  { id: 'luch', name: 'Луч', cat: 'gluh', price: 19600, img: 'img/photo_07.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'stil', name: 'Стиль', cat: 'gluh', price: 19600, img: 'img/photo_08.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'stil9', name: 'Стиль №9', cat: 'gluh', price: 19600, img: 'img/photo_26.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'briz', name: 'Бриз в индивидуальном исполнении', cat: 'gluh', price: 19600, img: 'img/photo_04.jpg', purpose: 'Межкомнатная деревянная дверь' },
  { id: 'lyuks', name: 'Люкс', cat: 'gluh', price: null, img: 'img/photo_23.jpg', purpose: 'Межкомнатная дверь с отделкой патиной, индивидуальное исполнение' },
  { id: 'indiv', name: 'Индивидуального исполнения', cat: 'gluh', price: null, img: 'img/photo_17.jpg', purpose: 'Межкомнатная деревянная дверь по индивидуальному проекту' },
  { id: 'proem-portal', name: 'Оформление проёма: порталы, арки, фрамуги', cat: 'mebel', price: 6000, img: 'img/photo_11.jpg', purpose: 'Оформление дверного проёма', full: 'Оформление проёма (порталы, арки, фрамуги)' },
  { id: 'proem', name: 'Оформление проёма', cat: 'mebel', price: 9000, img: 'img/photo_01.jpg', purpose: 'Межкомнатное оформление проёма' }
];

const DESC = {
  gluh: 'Филенчатая межкомнатная дверь из клеёного массива сосны. Полотно полнотелое, облицовано шпоном ценных пород, короб — клеёный массив сосны со шпоном, опанелка — MDF со шпоном. Все элементы блока покрыты в несколько слоёв влагостойким двухкомпонентным германским лаком.',
  glaz: 'Филенчатая межкомнатная дверь из клеёного массива сосны с полотном под остекление. Стекло — матовое, рифлёное, цветное или бесцветное (Польша, Бельгия). Короб — клеёный массив сосны со шпоном, опанелка — MDF со шпоном, покрытие — влагостойкий двухкомпонентный германский лак в несколько слоёв.',
  vhod: 'Входная деревянная дверь из клеёного массива сосны. Снаружи покрывается шпоном ценных пород и обрабатывается защитными средствами, увеличивающими срок службы. Для уличной установки на мороз уточните морозостойкое исполнение у мастера.',
  razdv: 'Межкомнатные раздвижные деревянные двери (купе), а также маятниковые — качающиеся и барные. Изготавливаются из клеёного массива сосны по ГОСТ 475-78 с отделкой шпоном ценных пород.',
  'mebel-stoly': 'Изготавливаем на заказ столы, тумбочки, комоды, зеркала и другие элементы интерьера — по вашим размерам, эскизам или фотографиям. Материалы и отделка подбираются индивидуально.',
  'mebel-patina': 'Межкомнатные двери и мебель индивидуального исполнения с отделкой патиной и эмалью. Цвет и характер патины подбирается по вашему эскизу или образцу.',
  'proem-portal': 'Оформление дверного проёма без установки дверного блока: порталы, арки, фрамуги. Изготавливаем в едином шпоне с вашими дверями.',
  'proem': 'Межкомнатное оформление проёма в едином стиле с дверным блоком.',
  'lyuks': 'Межкомнатная деревянная дверь в исполнении «Люкс» — с отделкой патиной. Цена рассчитывается индивидуально по проекту и размеру.',
  'indiv': 'Межкомнатная деревянная дверь по индивидуальному проекту: по фотографии, эскизу или дизайнерскому решению. Цена — по проекту и размеру.'
};

const CONSTRUCTION = [
  'Филенчатая конструкция двери согласно ГОСТ 475-78',
  'Полотно полнотелое, из клеёного массива сосны',
  'Дверной короб — клеёный массив сосны, облицован шпоном',
  'Опанелка — плита MDF, облицована шпоном ценных пород',
  'Покрытие — несколько слоёв влагостойкого двухкомпонентного германского лака'
];

const GOST_SINGLE = [
  { code: 'ДГ 21-7',  block: '660 × 2060',  leaf: '600 × 2000' },
  { code: 'ДГ 21-8',  block: '760 × 2060',  leaf: '700 × 2000' },
  { code: 'ДГ 21-9',  block: '860 × 2060',  leaf: '800 × 2000' },
  { code: 'ДГ 21-10', block: '960 × 2060',  leaf: '900 × 2000' }
];

const GOST_DOUBLE = [
  { code: 'ДГ 21-8',  block: '760 × 2060',  leaf: '350 + 350 × 2000' },
  { code: 'ДГ 21-9',  block: '860 × 2060',  leaf: '400 + 400 × 2000' },
  { code: 'ДГ 21-10', block: '960 × 2060',  leaf: '450 + 450 × 2000' },
  { code: 'ДГ 21-13', block: '1260 × 2060', leaf: '600 + 600 × 2000', key: '600' },
  { code: 'ДГ 21-13', block: '1260 × 2060', leaf: '800 + 400 × 2000', key: '800' }
];

const GLASS = ['Матовое', 'Рифлёное', 'Цветное', 'Бесцветное'];

const GALLERY = [
  { img: 'img/photo_03.jpg', cap: 'Межкомнатная дверь «Салют под остекление»' },
  { img: 'img/photo_22.jpg', cap: 'Двустворчатая дверь с витражным остеклением' },
  { img: 'img/photo_02.jpg', cap: 'Классическая дверь из клеёного массива сосны' },
  { img: 'img/photo_12.jpg', cap: 'Раздвижные двери-купе' },
  { img: 'img/photo_25.jpg', cap: 'Дверь под остекление в тёмном шпоне' },
  { img: 'img/photo_05.jpg', cap: 'Входная уличная дверь в загородном доме' },
  { img: 'img/photo_28.jpg', cap: 'Мебель и двери для прихожей' },
  { img: 'img/photo_04.jpg', cap: 'Классика фигурная в светлом шпоне' },
  { img: 'img/photo_09.jpg', cap: 'Дверь под остекление «Весна»' },
  { img: 'img/photo_15.jpg', cap: 'Входная деревянная дверь' },
  { img: 'img/photo_27.jpg', cap: 'Мебель на заказ' },
  { img: 'img/photo_01.jpg', cap: 'Межкомнатная дверь в интерьере' },
  { img: 'img/photo_13.jpg', cap: 'Раздвижная дверь-купе' },
  { img: 'img/photo_23.jpg', cap: 'Дверь с отделкой патиной' },
  { img: 'img/photo_17.jpg', cap: 'Двери из массива сосны' },
  { img: 'img/photo_10.jpg', cap: 'Входная дверь в загородном доме' },
  { img: 'img/photo_26.jpg', cap: 'Белая межкомнатная дверь' },
  { img: 'img/photo_19.jpg', cap: 'Дверь под остекление «Классика прямая»' },
  { img: 'img/photo_11.jpg', cap: 'Двустворчатый блок с остеклением' },
  { img: 'img/photo_16.jpg', cap: 'Входная дверь «Мадера»' },
  { img: 'img/photo_08.jpg', cap: 'Межкомнатная дверь «Улыбка глухая»' },
  { img: 'img/photo_24.jpg', cap: 'Дверь «Александра три филенки»' },
  { img: 'img/photo_14.jpg', cap: 'Раздвижные двери' },
  { img: 'img/photo_21.jpg', cap: 'Дверь «Валенсия»' },
  { img: 'img/photo_06.jpg', cap: 'Классика прямая в интерьере' },
  { img: 'img/photo_20.jpg', cap: 'Дверь «Косынка глухая»' },
  { img: 'img/photo_07.jpg', cap: 'Межкомнатная дверь «Эко глухая»' },
  { img: 'img/photo_18.jpg', cap: 'Двери «Венеция» в коридоре' }
];

const byId = id => document.getElementById(id);
const modelById = id => MODELS.find(m => m.id === id);

/* =========================================================
   КАТАЛОГ: табы + карточки + «показать ещё»
   ========================================================= */
const state = { cat: 'all', showAll: false };
const CARDS_LIMIT = 8;

function catCount(catId) {
  return catId === 'all' ? MODELS.length : MODELS.filter(m => m.cat === catId).length;
}

function renderTabs() {
  byId('tabs').innerHTML = CATS.map(c =>
    `<button class="tab${c.id === state.cat ? ' is-active' : ''}" type="button" role="tab" data-cat="${c.id}" aria-selected="${c.id === state.cat}">${c.label}<sup>${catCount(c.id)}</sup></button>`
  ).join('');
}

function priceLabel(m) {
  return m.price ? `от ${fmt(m.price)} ₽` : 'по запросу';
}

function cardHTML(m) {
  const badge = m.badge ? `<span class="card-badge${m.badge === 'Улица' ? ' green' : ''}">${m.badge}</span>` : '';
  return `
    <article class="card" data-id="${m.id}" tabindex="0" role="button" aria-label="${m.name} — подробнее и цены">
      <div class="card-img">
        <img src="${m.img}" alt="${m.name} — ${m.purpose}">
        ${badge}
        <span class="card-cat">${CAT_LABEL[m.cat]}</span>
      </div>
      <div class="card-body">
        <h3 class="card-name">${m.name}</h3>
        <p class="card-purpose">${m.purpose}</p>
        <div class="card-foot">
          <span class="card-price"><b>${priceLabel(m)}</b><span>${m.price ? 'полотно + короб' : 'цена по проекту'}</span></span>
          <span class="card-arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </span>
        </div>
      </div>
    </article>`;
}

function renderCards() {
  const filtered = state.cat === 'all' ? MODELS : MODELS.filter(m => m.cat === state.cat);
  const visible = state.showAll ? filtered : filtered.slice(0, CARDS_LIMIT);
  byId('cards').innerHTML = visible.map(cardHTML).join('');

  const more = byId('moreBtn');
  if (filtered.length > CARDS_LIMIT) {
    more.hidden = false;
    more.textContent = state.showAll ? 'Свернуть каталог' : `Показать все ${filtered.length} моделей`;
  } else {
    more.hidden = true;
  }
}

byId('tabs').addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  state.cat = tab.dataset.cat;
  state.showAll = false;
  renderTabs();
  renderCards();
});

byId('moreBtn').addEventListener('click', () => {
  state.showAll = !state.showAll;
  renderCards();
});

byId('cards').addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (card) openModal(card.dataset.id);
});
byId('cards').addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.card');
  if (!card) return;
  e.preventDefault();
  openModal(card.dataset.id);
});

/* =========================================================
   МОДАЛЬНАЯ КАРТОЧКА МОДЕЛИ
   ========================================================= */
const modal = byId('modal');
let lastFocus = null;

function gostTablesHTML() {
  const row = r => `<tr><td>${r.code}</td><td>${r.block}</td><td>${r.leaf}</td></tr>`;
  return `
    <div class="m-sec">
      <h3>Размеры блоков по ГОСТ 475-78</h3>
      <div class="m-tables">
        <div class="m-table-box">
          <h4>Одностворчатый</h4>
          <table class="m-table">
            <thead><tr><th>Блок</th><th>Блок, мм</th><th>Полотно, мм</th></tr></thead>
            <tbody>${GOST_SINGLE.map(row).join('')}</tbody>
          </table>
        </div>
        <div class="m-table-box">
          <h4>Двустворчатый</h4>
          <table class="m-table">
            <thead><tr><th>Блок</th><th>Блок, мм</th><th>Полотно, мм</th></tr></thead>
            <tbody>${GOST_DOUBLE.map(row).join('')}</tbody>
          </table>
        </div>
      </div>
    </div>`;
}

function shadesHTML() {
  return `
    <div class="m-sec">
      <h3>Расцветки шпона · 11 вариантов</h3>
      <div class="m-shades">
        ${SHADES.map(s => `<span class="m-shade"><i style="background:${s.c}"></i>${s.name}</span>`).join('')}
      </div>
    </div>`;
}

function openModal(id) {
  const m = modelById(id);
  if (!m) return;
  lastFocus = document.activeElement;

  const isDoor = m.cat !== 'mebel';
  const hasGost = m.cat === 'gluh' || m.cat === 'glaz';
  const desc = DESC[m.id] || DESC[m.cat] || '';
  const priceText = m.price ? `от ${fmt(m.price)} ₽` : 'по запросу';
  const priceNote = m.price ? 'Цена за полотно и короб' : 'Стоимость рассчитывается по проекту и размеру';

  const html = `
    <div class="m-grid">
      <div class="m-media">
        <img src="${m.img}" alt="${m.name} — ${m.purpose}">
      </div>
      <div class="m-content">
        <span class="m-cat">${CAT_LABEL[m.cat]}</span>
        <h2 id="mTitle">${m.full || m.name}</h2>
        <p class="m-purpose">${m.purpose}</p>

        <div class="m-price">
          <b>${priceText}</b>
          <span>${priceNote}</span>
        </div>

        <div class="m-sec">
          <h3>Описание</h3>
          <p class="m-desc">${desc}</p>
        </div>

        ${isDoor ? `
        <div class="m-sec">
          <h3>Конструкция</h3>
          <ul class="m-list">${CONSTRUCTION.map(t => `<li>${t}</li>`).join('')}</ul>
        </div>` : ''}

        ${hasGost ? gostTablesHTML() : ''}

        ${m.cat === 'glaz' ? `
        <div class="m-sec">
          <h3>Стекло</h3>
          <p class="m-desc">Матовое и рифлёное, цветное и бесцветное — производство Польши и Бельгии.</p>
        </div>` : ''}

        ${isDoor ? shadesHTML() : ''}

        ${isDoor ? `
        <div class="m-sec">
          <h3>Фурнитура</h3>
          <p class="m-desc">ARMADILLO, KALE KILIT, бесшумные магнитные защёлки и замки AGB Mediana Polaris (Италия).</p>
        </div>` : ''}

        <div class="m-actions">
          <button class="btn btn-blue btn-lg" type="button" data-order="${m.id}">Заказать этот вариант</button>
          <a class="btn btn-ghost btn-lg" href="tel:+73822535118">Позвонить мастеру</a>
        </div>
      </div>
    </div>`;

  byId('modalBody').innerHTML = html;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  byId('modalBody').scrollTop = 0;
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  if (!byId('lightbox').classList.contains('is-open')) document.body.style.overflow = '';
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

modal.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) closeModal();
  const orderBtn = e.target.closest('[data-order]');
  if (orderBtn) {
    const id = orderBtn.dataset.order;
    closeModal();
    prefillLead(id, '');
    scrollToForm();
  }
});

/* =========================================================
   КОНФИГУРАТОР (тёмный остров)
   ========================================================= */
const cfg = { modelId: 'salut-glass', block: 'single', sizeIdx: 0, glass: 'Матовое', shadeId: 'dub', qty: 1, proem: false };
/* Цена оформления проёма (порталы, арки, фрамуги) — из прайса старого сайта: от 6 000 ₽ */
const PROEM_PRICE = 6000;
let lastConfig = null;   // последняя собранная конфигурация — уходит в payload заявки
let lastEstimate = null; // числовой итог по прайсу (₽), если он определён
const DOOR_CATS = ['gluh', 'glaz', 'vhod', 'razdv'];

function initConfigurator() {
  const groups = [
    { cat: 'gluh', label: 'Межкомнатные глухие' },
    { cat: 'glaz', label: 'Межкомнатные под остекление' },
    { cat: 'vhod', label: 'Входные деревянные' },
    { cat: 'razdv', label: 'Раздвижные и маятниковые' }
  ];
  byId('cfgModel').innerHTML = groups.map(g => {
    const opts = MODELS.filter(m => m.cat === g.cat).map(m =>
      `<option value="${m.id}">${m.name}${m.price ? ' — от ' + fmt(m.price) + ' ₽' : ' — по запросу'}</option>`
    ).join('');
    return `<optgroup label="${g.label}">${opts}</optgroup>`;
  }).join('');

  byId('cfgGlass').innerHTML = GLASS.map(g =>
    `<button type="button" class="chip${g === cfg.glass ? ' is-active' : ''}" data-glass="${g}">${g}</button>`
  ).join('');

  byId('cfgShades').innerHTML = SHADES.map(s =>
    `<button type="button" class="swatch${s.id === cfg.shadeId ? ' is-active' : ''}" data-shade="${s.id}" style="background:${s.c}" title="${s.name}" aria-label="${s.name}"></button>`
  ).join('');

  byId('cfgModel').value = cfg.modelId;
  renderCfgSizes();
  updateConfigurator();
}

function cfgSizes() {
  return cfg.block === 'single' ? GOST_SINGLE : GOST_DOUBLE;
}

function renderCfgSizes() {
  const list = cfgSizes();
  if (cfg.sizeIdx >= list.length) cfg.sizeIdx = 0;
  byId('cfgSize').innerHTML = list.map((s, i) => {
    const label = s.key ? `${s.code} · ${s.key}+${s.key === '600' ? '600' : '400'}` : s.code;
    return `<button type="button" class="chip${i === cfg.sizeIdx ? ' is-active' : ''}" data-size="${i}">${label}</button>`;
  }).join('');
}

/* Реальная математика конфигуратора.
   Все цены — из прайса старого сайта (brief.json): модель — за полотно и короб,
   оформление проёма (порталы, арки, фрамуги) — от 6 000 ₽.
   Итог = цена модели × количество + выбранные опции. Без коэффициентов «из головы». */
function cfgTotals(m) {
  const lines = [];
  if (m.price) {
    lines.push({ name: `${m.full || m.name} — полотно + короб × ${cfg.qty} шт.`, sum: m.price * cfg.qty });
  }
  if (cfg.proem) {
    lines.push({ name: `Оформление проёма (порталы, арки, фрамуги) × ${cfg.qty} шт.`, sum: PROEM_PRICE * cfg.qty });
  }
  const total = lines.reduce((acc, l) => acc + l.sum, 0);
  return { lines, total };
}

function updateConfigurator() {
  const m = modelById(cfg.modelId);
  if (!m) return;
  const cat = m.cat;
  const isGost = cat === 'gluh' || cat === 'glaz';

  // Показываем/прячем блоки управления в зависимости от категории модели
  byId('cfgBlockRow').hidden = !isGost;
  byId('cfgSizeRow').hidden = !isGost;
  byId('cfgGlassRow').hidden = cat !== 'glaz';

  const hint = byId('cfgHint');
  if (cat === 'vhod') {
    hint.textContent = 'Входная уличная дверь: размер и комплектация определяются по замеру. В расчёте — цена полотна и короба.';
  } else if (cat === 'razdv') {
    hint.textContent = 'Раздвижные и маятниковые двери: размер рассчитывается по проёму. В расчёте — цена полотна и короба.';
  } else {
    hint.textContent = 'Расчёт: цена модели (полотно + короб) × количество + выбранные опции. Размеры — по ГОСТ 475-78, возможен индивидуальный размер.';
  }

  const shade = SHADES.find(s => s.id === cfg.shadeId) || SHADES[0];
  byId('cfgResName').textContent = m.full || m.name;
  byId('cfgResShade').textContent = shade.name;
  byId('cfgShadeName').textContent = shade.name;
  byId('cfgQtyName').textContent = `${cfg.qty} шт.`;

  let blockText = 'По замеру';
  let leafText = 'По замеру';
  let note = 'Стоимость рассчитывается по проекту и размеру';

  if (isGost) {
    const s = cfgSizes()[cfg.sizeIdx];
    blockText = `${s.code} · ${s.block} мм`;
    leafText = `${s.leaf} мм`;
    note = 'Цена за полотно и короб · размеры по ГОСТ 475-78';
  } else if (cat === 'vhod') {
    note = 'Цена за полотно и короб · размер и комплектация по замеру';
  } else if (cat === 'razdv') {
    note = 'Цена за полотно и короб · размер по проёму';
  }

  // Считаем итог: цена модели × количество + оформление проёма
  const { lines, total } = cfgTotals(m);
  const isDouble = isGost && cfg.block === 'double';

  let priceText;
  if (isDouble) {
    priceText = 'по запросу';
    note = 'Двустворчатый блок рассчитывается индивидуально · размеры по ГОСТ 475-78';
  } else if (!m.price) {
    priceText = 'по проекту';
    note = 'Стоимость рассчитывается по проекту и размеру';
  } else {
    priceText = `от ${fmt(total)} ₽`;
    if (cfg.proem) note = 'Цена за полотно и короб + оформление проёма · размеры по ГОСТ';
  }

  // Расшифровка «опция → сумма → итог» с единицами (₽, мм)
  const bd = byId('cfgBreakdown');
  let bdHtml = lines.map(l => `<li><span>${l.name}</span><b>${fmt(l.sum)} ₽</b></li>`).join('');
  if (!lines.length) bdHtml = `<li><span>Цена модели</span><b>по запросу</b></li>`;
  bdHtml += isDouble
    ? `<li class="cfg-bd-total"><span>Итого за двустворчатый блок</span><b>по запросу</b></li>`
    : `<li class="cfg-bd-total"><span>Итого${lines.length > 1 ? '' : ' за 1 шт.'}</span><b>${m.price ? fmt(total) + ' ₽' : 'по проекту'}</b></li>`;
  bd.innerHTML = bdHtml;

  byId('cfgResBlock').textContent = blockText;
  byId('cfgResLeaf').textContent = leafText;
  byId('cfgResPrice').textContent = priceText;
  byId('cfgResNote').textContent = note;

  const showGlass = cat === 'glaz';
  byId('cfgResGlassLi').hidden = !showGlass;
  if (showGlass) byId('cfgResGlass').textContent = cfg.glass;

  // Сохраняем конфигурацию для передачи в заявку (payload.config)
  lastEstimate = (m.price && !isDouble) ? total : null;
  lastConfig = {
    model: m.name,
    modelId: m.id,
    category: CAT_LABEL[cat],
    block: isGost ? (cfg.block === 'single' ? 'одностворчатый' : 'двустворчатый') : 'по замеру',
    blockSize: blockText,
    leafSize: leafText,
    shade: shade.name,
    glass: cat === 'glaz' ? cfg.glass : null,
    qty: cfg.qty,
    proem: cfg.proem,
    estimate: lastEstimate,
    lines
  };
}

byId('cfgModel').addEventListener('change', e => {
  cfg.modelId = e.target.value;
  cfg.sizeIdx = 0;
  cfg.block = 'single';
  document.querySelectorAll('#cfgBlock .chip').forEach(b => b.classList.toggle('is-active', b.dataset.block === 'single'));
  renderCfgSizes();
  updateConfigurator();
});

byId('cfgBlock').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  cfg.block = chip.dataset.block;
  cfg.sizeIdx = 0;
  document.querySelectorAll('#cfgBlock .chip').forEach(b => b.classList.toggle('is-active', b === chip));
  renderCfgSizes();
  updateConfigurator();
});

byId('cfgSize').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  cfg.sizeIdx = Number(chip.dataset.size);
  document.querySelectorAll('#cfgSize .chip').forEach(b => b.classList.toggle('is-active', b === chip));
  updateConfigurator();
});

byId('cfgGlass').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  cfg.glass = chip.dataset.glass;
  document.querySelectorAll('#cfgGlass .chip').forEach(b => b.classList.toggle('is-active', b === chip));
  updateConfigurator();
});

byId('cfgShades').addEventListener('click', e => {
  const sw = e.target.closest('.swatch');
  if (!sw) return;
  cfg.shadeId = sw.dataset.shade;
  document.querySelectorAll('#cfgShades .swatch').forEach(b => b.classList.toggle('is-active', b === sw));
  updateConfigurator();
});

// Количество дверей: 1–4 шт. — итог пересчитывается умножением цены модели
byId('cfgQty').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  cfg.qty = Number(chip.dataset.qty) || 1;
  document.querySelectorAll('#cfgQty .chip').forEach(b => b.classList.toggle('is-active', b === chip));
  updateConfigurator();
});

// Доп. опция «Оформление проёма» — реальная цена от 6 000 ₽ из прайса
byId('cfgProem').addEventListener('click', () => {
  cfg.proem = !cfg.proem;
  const btn = byId('cfgProem');
  btn.classList.toggle('is-active', cfg.proem);
  btn.setAttribute('aria-pressed', String(cfg.proem));
  updateConfigurator();
});

byId('cfgSubmit').addEventListener('click', () => {
  const m = modelById(cfg.modelId);
  if (!m) return;
  const parts = [];
  const isGost = m.cat === 'gluh' || m.cat === 'glaz';
  if (isGost) {
    const s = cfgSizes()[cfg.sizeIdx];
    parts.push(`${cfg.block === 'single' ? 'одностворчатый' : 'двустворчатый'} блок ${s.code} (${s.block} мм, полотно ${s.leaf} мм)`);
  } else {
    parts.push('размер по замеру');
  }
  parts.push(`расцветка «${(SHADES.find(s => s.id === cfg.shadeId) || SHADES[0]).name}»`);
  if (m.cat === 'glaz') parts.push(`стекло ${cfg.glass.toLowerCase()}`);
  parts.push(`количество: ${cfg.qty} шт.`);
  if (cfg.proem) parts.push('оформление проёма (порталы, арки, фрамуги, от 6 000 ₽)');
  if (lastEstimate != null) parts.push(`предварительный итог по прайсу: от ${fmt(lastEstimate)} ₽`);
  prefillLead(m.id, 'Конфигурация: ' + parts.join(', ') + '.');
  scrollToForm();
});

/* =========================================================
   ФОРМА ЗАЯВКИ
   ========================================================= */
const EXTRA_OPTIONS = [
  { id: 'almaz', label: 'Стальные входные двери «Алмаз» — цена по запросу' },
  { id: 'restavr', label: 'Реставрация деревянных дверей и мебели' },
  { id: 'opt', label: 'Опт / сотрудничество с дилерами' },
  { id: 'other', label: 'Другое / свой проект' }
];

function initLeadSelect() {
  const groups = [
    { cat: 'gluh', label: 'Межкомнатные глухие' },
    { cat: 'glaz', label: 'Межкомнатные под остекление' },
    { cat: 'vhod', label: 'Входные деревянные' },
    { cat: 'razdv', label: 'Раздвижные и маятниковые' },
    { cat: 'mebel', label: 'Мебель и оформление проёмов' }
  ];
  let html = `<option value="">Подберите по моим размерам / нужна консультация</option>`;
  html += groups.map(g => {
    const opts = MODELS.filter(m => m.cat === g.cat).map(m =>
      `<option value="${m.id}">${m.full || m.name}${m.price ? ' — от ' + fmt(m.price) + ' ₽' : ' — по запросу'}</option>`
    ).join('');
    return `<optgroup label="${g.label}">${opts}</optgroup>`;
  }).join('');
  html += `<optgroup label="Дополнительно">${EXTRA_OPTIONS.map(o => `<option value="${o.id}">${o.label}</option>`).join('')}</optgroup>`;
  byId('leadModel').innerHTML = html;
}

function prefillLead(modelId, comment) {
  const sel = byId('leadModel');
  if (modelId && sel.querySelector(`option[value="${modelId}"]`)) sel.value = modelId;
  if (comment) byId('leadComment').value = comment;
}

function scrollToForm() {
  byId('contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => byId('leadName').focus({ preventScroll: true }), 500);
}

// Предзаполнение из плашек «Узнать цену» и «Заказать» в других блоках
document.addEventListener('click', e => {
  const pre = e.target.closest('[data-prefill]');
  if (!pre) return;
  const text = pre.dataset.prefill;
  let id = 'other';
  if (text.includes('Алмаз')) id = 'almaz';
  else if (text.includes('Реставрац')) id = 'restavr';
  prefillLead(id, '');
});

// Маска телефона: +7 (___) ___-__-__
function formatPhone(raw) {
  let d = raw.replace(/\D/g, '');
  if (!d) return '';
  if (d[0] === '8') d = '7' + d.slice(1);
  if (d[0] !== '7') d = '7' + d;
  d = d.slice(0, 11);
  let out = '+7';
  if (d.length > 1) out += ' (' + d.slice(1, 4);
  if (d.length >= 5) out += ') ' + d.slice(4, 7);
  if (d.length >= 8) out += '-' + d.slice(7, 9);
  if (d.length >= 10) out += '-' + d.slice(9, 11);
  return out;
}

byId('leadPhone').addEventListener('input', e => {
  e.target.value = formatPhone(e.target.value);
  byId('fPhone').classList.remove('is-error');
});

byId('leadName').addEventListener('input', () => byId('fName').classList.remove('is-error'));
byId('leadConsent').addEventListener('change', () => byId('fConsent').classList.remove('is-error'));

byId('leadForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = byId('leadName').value.trim();
  const phone = byId('leadPhone').value.trim();
  const digits = phone.replace(/\D/g, '');
  let ok = true;

  if (name.length < 2) { byId('fName').classList.add('is-error'); ok = false; }
  if (digits.length !== 11) { byId('fPhone').classList.add('is-error'); ok = false; }
  if (!byId('leadConsent').checked) { byId('fConsent').classList.add('is-error'); ok = false; }
  if (!ok) return;

  const payload = {
    name,
    phone,
    model: byId('leadModel').value,
    comment: byId('leadComment').value.trim(),
    config: lastConfig,        // выбранная в конфигураторе сборка: опции, размеры, итог
    estimate: lastEstimate,    // числовой итог по прайсу (₽) или null — «по запросу»
    source: 'dveri.tom.ru / redesign'
  };

  const done = () => {
    byId('formOk').classList.add('is-show');
    byId('leadForm').reset();
  };

  if (LEAD_ENDPOINT) {
    fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(r => { if (r.ok) done(); }).catch(() => { done(); });
  } else {
    done();
  }
});

/* =========================================================
   МАТЕРИАЛЫ: свотчи и таблица размеров
   ========================================================= */
function renderShades() {
  byId('matShades').innerHTML = SHADES.map(s =>
    `<span class="shade-item"><span class="swatch" style="background:${s.c}"></span>${s.name}</span>`
  ).join('');
  // Мини-свотчи в bento-карточке «11 расцветок шпона»
  byId('bentoShades').innerHTML = SHADES.map(s => `<span style="background:${s.c}"></span>`).join('');
}

function renderSizeTable(type) {
  const rows = (type === 'single' ? GOST_SINGLE : GOST_DOUBLE)
    .map(r => `<tr><td>${r.code}</td><td>${r.block}</td><td>${r.leaf}</td></tr>`).join('');
  byId('sizeBody').innerHTML = rows;
}

byId('sizeTabs').addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  byId('sizeTabs').querySelectorAll('.tab').forEach(t => t.classList.toggle('is-active', t === tab));
  renderSizeTable(tab.dataset.size);
});

/* =========================================================
   ГАЛЕРЕЯ + LIGHTBOX
   ========================================================= */
const lightbox = byId('lightbox');
let lbIdx = 0;

function renderGallery() {
  byId('galGrid').innerHTML = GALLERY.slice(0, 12).map((g, i) => `
    <button class="gal-item" type="button" data-lb="${i}" aria-label="Открыть фото: ${g.cap}">
      <img src="${g.img}" alt="${g.cap}">
    </button>`).join('');
}

function showLb(i) {
  lbIdx = (i + GALLERY.length) % GALLERY.length;
  const g = GALLERY[lbIdx];
  byId('lbImg').src = g.img;
  byId('lbImg').alt = g.cap;
  byId('lbCap').textContent = g.cap;
  byId('lbCount').textContent = `${lbIdx + 1} / ${GALLERY.length}`;
}

function openLb(i) {
  lastFocus = document.activeElement;
  showLb(i);
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  byId('lbClose').focus();
}

function closeLb() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  if (!modal.classList.contains('is-open')) document.body.style.overflow = '';
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

byId('galGrid').addEventListener('click', e => {
  const item = e.target.closest('[data-lb]');
  if (item) openLb(Number(item.dataset.lb));
});
byId('galAll').addEventListener('click', () => openLb(0));
byId('lbClose').addEventListener('click', closeLb);
byId('lbPrev').addEventListener('click', () => showLb(lbIdx - 1));
byId('lbNext').addEventListener('click', () => showLb(lbIdx + 1));
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLb();
});

document.addEventListener('keydown', e => {
  if (lightbox.classList.contains('is-open')) {
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
    if (e.key === 'ArrowRight') showLb(lbIdx + 1);
    return;
  }
  if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
});

/* =========================================================
   FAQ, мобильное меню
   ========================================================= */
// Мини-аккордеоны «Подробнее» в карточках материалов и опта
document.querySelectorAll('.mini-acc-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const acc = btn.closest('.mini-acc');
    const open = acc.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });
});

document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

const burger = byId('burger');
const mnav = byId('mnav');
burger.addEventListener('click', () => {
  const open = mnav.classList.toggle('is-open');
  burger.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
});
mnav.addEventListener('click', e => {
  if (e.target.closest('a')) {
    mnav.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

/* =========================================================
   СТАРТ
   ========================================================= */
renderTabs();
renderCards();
initConfigurator();
initLeadSelect();
renderShades();
renderSizeTable('single');
renderGallery();

const showAllBtn = byId('showAllBtn');
if (showAllBtn) showAllBtn.addEventListener('click', () => {
  state.cat = 'all';
  state.showAll = true;
  renderTabs();
  renderCards();
  byId('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
