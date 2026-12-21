(function () {
  'use strict';

  // Mobile menu drawer
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function closeMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  // Safe Russian phone mask (no Backspace trap on separators)
  var phoneInput = document.getElementById('f-phone');
  var nameInput = document.getElementById('f-name');
  var topicInput = document.getElementById('f-topic');
  var errName = document.getElementById('err-name');
  var errPhone = document.getElementById('err-phone');

  function extractPhoneDigits(value) {
    var digits = value.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8' || digits[0] === '7') {
      digits = '7' + digits.slice(1);
    } else {
      digits = '7' + digits;
    }
    return digits.slice(0, 11);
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
      var rawDigits = phoneInput.value.replace(/\D/g, '');
      if (!rawDigits || rawDigits === '7' || rawDigits === '8') {
        phoneInput.value = '';
        return;
      }
      var digits = extractPhoneDigits(phoneInput.value);
      phoneInput.value = formatRuPhone(digits);
      if (errPhone && digits.length === 11) {
        errPhone.textContent = '';
        phoneInput.classList.remove('is-invalid');
      }
    });

    phoneInput.addEventListener('blur', function () {
      var digits = phoneInput.value.replace(/\D/g, '');
      if (digits.length <= 1) phoneInput.value = '';
    });
  }

  if (nameInput) {
    nameInput.addEventListener('input', function () {
      if (errName && nameInput.value.trim().length >= 2) {
        errName.textContent = '';
        nameInput.classList.remove('is-invalid');
      }
    });
  }

  // Pick category / service -> scroll to #request, pre-fill topic, focus phone
  document.querySelectorAll('.js-pick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var topic = btn.getAttribute('data-topic') || '';
      var section = document.getElementById('request');
      if (topicInput && topic) {
        topicInput.value = 'Интересует: ' + topic;
      }
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      closeMenu();
      window.setTimeout(function () {
        if (phoneInput) phoneInput.focus({ preventScroll: true });
      }, 420);
    });
  });

  // Form validation and in-DOM confirmation
  var form = document.getElementById('request-form');
  var formContent = document.getElementById('form-content');
  var formSuccess = document.getElementById('form-success');
  var successSummary = document.getElementById('success-summary');
  var formReset = document.getElementById('form-reset');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var nameVal = nameInput ? nameInput.value.trim() : '';
      if (nameVal.length < 2) {
        valid = false;
        if (errName) errName.textContent = 'Укажите ваше имя';
        if (nameInput) nameInput.classList.add('is-invalid');
      } else {
        if (errName) errName.textContent = '';
        if (nameInput) nameInput.classList.remove('is-invalid');
      }

      var digits = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
      if (digits.length !== 11) {
        valid = false;
        if (errPhone) errPhone.textContent = 'Введите номер полностью: 11 цифр';
        if (phoneInput) phoneInput.classList.add('is-invalid');
      } else {
        if (errPhone) errPhone.textContent = '';
        if (phoneInput) phoneInput.classList.remove('is-invalid');
      }

      if (!valid) return;

      var topicVal = topicInput ? topicInput.value.trim() : '';
      if (successSummary) {
        successSummary.textContent = topicVal
          ? nameVal + ', ваш запрос («' + topicVal + '») подготовлен для номера ' + phoneInput.value + '.'
          : nameVal + ', ваш запрос подготовлен для номера ' + phoneInput.value + '.';
      }

      if (formContent && formSuccess) {
        formContent.hidden = true;
        formSuccess.hidden = false;
      }
    });
  }

  if (formReset && form && formContent && formSuccess) {
    formReset.addEventListener('click', function () {
      form.reset();
      formSuccess.hidden = true;
      formContent.hidden = false;
    });
  }
})();
