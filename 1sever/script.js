(function () {
  'use strict';

  // --- Мобильное меню ---
  var burgerBtn = document.getElementById('burgerBtn');
  var mobileMenu = document.getElementById('mobileMenu');

  function closeMenu() {
    if (!mobileMenu || !burgerBtn) return;
    mobileMenu.hidden = true;
    burgerBtn.classList.remove('is-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
  }

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', function () {
      var isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      burgerBtn.classList.toggle('is-open', !isOpen);
      burgerBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  // --- Российская маска телефона без залипания на Backspace ---
  var phoneInput = document.getElementById('clientPhone');
  var phoneError = document.getElementById('phoneError');

  function extractDigits(value) {
    var d = value.replace(/\D/g, '');
    if (!d) return '';
    if (d[0] === '8') {
      d = '7' + d.slice(1);
    } else if (d[0] === '9') {
      d = '7' + d;
    } else if (d[0] !== '7') {
      d = '7' + d;
    }
    return d.slice(0, 11);
  }

  function formatRuPhone(digits) {
    if (!digits || digits === '7') return '';
    var out = '+7';
    if (digits.length > 1) {
      out += ' (' + digits.slice(1, 4);
    }
    if (digits.length > 4) {
      out += ') ' + digits.slice(4, 7);
    }
    if (digits.length > 7) {
      out += '-' + digits.slice(7, 9);
    }
    if (digits.length > 9) {
      out += '-' + digits.slice(9, 11);
    }
    return out;
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      var digits = extractDigits(phoneInput.value);
      phoneInput.value = formatRuPhone(digits);
      if (phoneError && !phoneError.hidden && digits.length === 11) {
        phoneError.hidden = true;
        phoneInput.classList.remove('is-invalid');
      }
    });

    phoneInput.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace') {
        var digits = phoneInput.value.replace(/\D/g, '');
        if (digits.length <= 2) {
          e.preventDefault();
          phoneInput.value = '';
        }
      }
    });
  }

  // --- Выбор направления (.js-pick) -> скролл к #request + подстановка + фокус ---
  var interestInput = document.getElementById('clientInterest');
  var requestSection = document.getElementById('request');

  document.querySelectorAll('.js-pick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-interest') || '';
      if (interestInput && value) {
        interestInput.value = value;
      }
      closeMenu();
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(function () {
        if (phoneInput) {
          phoneInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  // --- Отправка формы с подтверждением в DOM ---
  var form = document.getElementById('requestForm');
  var formSuccess = document.getElementById('formSuccess');
  var successSummary = document.getElementById('successSummary');
  var resetFormBtn = document.getElementById('resetFormBtn');
  var nameInput = document.getElementById('clientName');

  if (form && formSuccess) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var digits = phoneInput ? extractDigits(phoneInput.value) : '';
      if (digits.length !== 11) {
        if (phoneError) phoneError.hidden = false;
        if (phoneInput) {
          phoneInput.classList.add('is-invalid');
          phoneInput.focus();
        }
        return;
      }

      if (phoneError) phoneError.hidden = true;
      if (phoneInput) phoneInput.classList.remove('is-invalid');

      var clientName = nameInput ? nameInput.value.trim() : '';
      var interest = interestInput ? interestInput.value.trim() : '';
      var phoneFormatted = formatRuPhone(digits);

      if (successSummary) {
        var parts = [];
        parts.push(clientName ? clientName + ', спасибо за обращение!' : 'Спасибо за обращение!');
        if (interest) {
          parts.push('Записали направление: «' + interest + '».');
        }
        parts.push('Позвоним на номер ' + phoneFormatted + ' в ближайшее время.');
        successSummary.textContent = parts.join(' ');
      }

      form.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && form && formSuccess) {
    resetFormBtn.addEventListener('click', function () {
      form.reset();
      if (phoneError) phoneError.hidden = true;
      if (phoneInput) phoneInput.classList.remove('is-invalid');
      formSuccess.hidden = true;
      form.hidden = false;
      if (nameInput) nameInput.focus();
    });
  }
})();
