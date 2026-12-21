(function () {
  'use strict';

  // Mobile menu toggle
  var burger = document.querySelector('.burger');
  var mobileMenu = document.getElementById('mobile-menu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      var expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        burger.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // Catalog filter
  var filterBtns = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.product-card');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-category');
        var show = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Safe Russian phone mask (no Backspace trap)
  var phoneInput = document.getElementById('f-phone');
  var phoneError = document.getElementById('phone-error');

  function getRuDigits(value) {
    var d = value.replace(/\D/g, '');
    if (!d) return '';
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d[0] !== '7') d = '7' + d;
    return d.slice(0, 11);
  }

  function formatRuPhone(digits) {
    if (!digits || digits.length <= 1) return '';
    var out = '+7';
    if (digits.length > 1) out += ' (' + digits.slice(1, 4);
    if (digits.length > 4) out += ') ' + digits.slice(4, 7);
    if (digits.length > 7) out += '-' + digits.slice(7, 9);
    if (digits.length > 9) out += '-' + digits.slice(9, 11);
    return out;
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      var digits = getRuDigits(phoneInput.value);
      if (digits.length <= 1) {
        phoneInput.value = '';
      } else {
        phoneInput.value = formatRuPhone(digits);
      }
      if (phoneError) phoneError.textContent = '';
      phoneInput.classList.remove('is-invalid');
    });

    phoneInput.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace') {
        var digits = getRuDigits(phoneInput.value);
        if (digits.length <= 2) {
          e.preventDefault();
          phoneInput.value = '';
        }
      }
    });
  }

  // Pick product / category -> scroll to #request and prefill
  var interestField = document.getElementById('f-interest');
  var requestSection = document.getElementById('request');

  document.querySelectorAll('.js-pick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.getAttribute('data-item') || '';
      if (interestField && item) {
        interestField.value = item;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(function () {
        if (phoneInput) phoneInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  // Form submit handler (in-DOM confirmation, no alert)
  var form = document.getElementById('request-form');
  var successBox = document.getElementById('form-success');
  var successText = document.getElementById('form-success-text');
  var resetBtn = document.getElementById('form-reset');

  if (form && successBox) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var digits = phoneInput ? getRuDigits(phoneInput.value) : '';
      if (digits.length !== 11) {
        if (phoneError) phoneError.textContent = 'Введите номер телефона полностью (11 цифр)';
        if (phoneInput) {
          phoneInput.classList.add('is-invalid');
          phoneInput.focus();
        }
        return;
      }

      var name = (document.getElementById('f-name').value || '').trim();
      var item = (interestField && interestField.value || '').trim();
      var summary = name ? name + ', заявка' : 'Заявка';
      summary += ' на номер ' + formatRuPhone(digits) + ' сформирована.';
      if (item) summary += ' Позиция: ' + item + '.';
      summary += ' В рабочей версии сайта данные уходят менеджеру «Аленсио».';

      if (successText) successText.textContent = summary;
      form.hidden = true;
      successBox.hidden = false;
    });
  }

  if (resetBtn && form && successBox) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      if (phoneError) phoneError.textContent = '';
      if (phoneInput) phoneInput.classList.remove('is-invalid');
      successBox.hidden = true;
      form.hidden = false;
    });
  }
})();
