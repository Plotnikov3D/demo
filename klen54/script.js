(function () {
  'use strict';

  // Mobile navigation toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      const opened = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(opened));
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Russian phone mask without Backspace sticking
  const phoneInput = document.getElementById('userPhone');
  const phoneError = document.getElementById('phoneError');

  function extractDigits(value) {
    let digits = value.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8' || digits[0] === '9') {
      if (digits[0] === '8') {
        digits = '7' + digits.slice(1);
      } else {
        digits = '7' + digits;
      }
    } else if (digits[0] !== '7') {
      digits = '7' + digits;
    }
    return digits.slice(0, 11);
  }

  function formatPhone(digits) {
    if (!digits) return '';
    let out = '+7';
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
    phoneInput.addEventListener('input', function (e) {
      const raw = e.target.value;
      const digitsOnly = raw.replace(/\D/g, '');
      if (e.inputType && e.inputType.startsWith('delete') && (digitsOnly === '' || digitsOnly === '7')) {
        e.target.value = '';
        if (phoneError) phoneError.textContent = '';
        return;
      }
      const digits = extractDigits(raw);
      e.target.value = formatPhone(digits);
      if (phoneError) phoneError.textContent = '';
    });

    phoneInput.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace') {
        const digitsOnly = phoneInput.value.replace(/\D/g, '');
        if (digitsOnly.length <= 1 && phoneInput.selectionStart === phoneInput.value.length) {
          phoneInput.value = '';
          e.preventDefault();
        }
      }
    });
  }

  // Pick service from catalog cards/chips -> smooth scroll to #request and prefill
  const serviceInput = document.getElementById('userService');
  const requestSection = document.getElementById('request');

  document.querySelectorAll('.js-pick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const chosen = btn.getAttribute('data-service') || '';
      if (serviceInput && chosen) {
        serviceInput.value = chosen;
      }
      if (formSuccess && requestForm && !formSuccess.hidden) {
        formSuccess.hidden = true;
        requestForm.hidden = false;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (phoneInput) {
        window.setTimeout(function () {
          phoneInput.focus({ preventScroll: true });
        }, 420);
      }
    });
  });

  // Form validation & calm inline confirmation (no alert)
  const requestForm = document.getElementById('requestForm');
  const formSuccess = document.getElementById('formSuccess');
  const successText = document.getElementById('successText');
  const consentInput = document.getElementById('userConsent');
  const consentError = document.getElementById('consentError');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (requestForm) {
    requestForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      const phoneDigits = extractDigits(phoneInput ? phoneInput.value : '');
      if (phoneDigits.length !== 11) {
        if (phoneError) phoneError.textContent = 'Введите полный номер телефона (11 цифр).';
        valid = false;
      } else if (phoneError) {
        phoneError.textContent = '';
      }

      if (consentInput && !consentInput.checked) {
        if (consentError) consentError.textContent = 'Подтвердите согласие на обработку данных.';
        valid = false;
      } else if (consentError) {
        consentError.textContent = '';
      }

      if (!valid) return;

      const nameVal = (document.getElementById('userName').value || '').trim();
      const serviceVal = (serviceInput ? serviceInput.value : '').trim();

      if (successText) {
        let msg = nameVal ? nameVal + ', спасибо!' : 'Спасибо!';
        msg += ' Заявка на\u00a0расчёт';
        if (serviceVal) msg += ' («' + serviceVal + '»)';
        msg += ' принята в\u00a0демо-режиме. Менеджер фабрики «Клён» свяжется по\u00a0номеру ' + formatPhone(phoneDigits) + '.';
        successText.textContent = msg;
      }

      requestForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }

  if (consentInput && consentError) {
    consentInput.addEventListener('change', function () {
      if (consentInput.checked) consentError.textContent = '';
    });
  }

  if (resetFormBtn && requestForm && formSuccess) {
    resetFormBtn.addEventListener('click', function () {
      requestForm.reset();
      formSuccess.hidden = true;
      requestForm.hidden = false;
      if (phoneError) phoneError.textContent = '';
      if (consentError) consentError.textContent = '';
    });
  }
})();
