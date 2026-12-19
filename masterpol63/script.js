(function () {
  'use strict';

  /* Mobile Menu */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    if (!burgerBtn || !mobileMenu) return;
    burgerBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.hidden = true;
  }

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', function () {
      const expanded = burgerBtn.getAttribute('aria-expanded') === 'true';
      burgerBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMobileMenu();
      }
    });
  }

  /* Price List Tabs */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-tab');

      tabButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      tabPanels.forEach(function (panel) {
        const match = panel.getAttribute('data-panel') === target;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
    });
  });

  /* Phone Input Mask (Russian +7, Backspace-friendly) */
  const phoneInput = document.getElementById('clientPhone');
  const phoneError = document.getElementById('phoneError');

  function extractNormalizedDigits(rawValue) {
    let digits = rawValue.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') {
      digits = '7' + digits.slice(1);
    } else if (digits[0] !== '7') {
      digits = '7' + digits;
    }
    return digits.slice(0, 11);
  }

  function formatRuPhone(digits) {
    if (!digits) return '';
    let formatted = '+7';
    if (digits.length > 1) {
      formatted += ' (' + digits.slice(1, 4);
    }
    if (digits.length > 4) {
      formatted += ') ' + digits.slice(4, 7);
    }
    if (digits.length > 7) {
      formatted += '-' + digits.slice(7, 9);
    }
    if (digits.length > 9) {
      formatted += '-' + digits.slice(9, 11);
    }
    return formatted;
  }

  function clearPhoneError() {
    if (phoneInput) phoneInput.classList.remove('is-invalid');
    if (phoneError) phoneError.textContent = '';
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
      const isDeleting = e.inputType && e.inputType.indexOf('delete') === 0;
      const rawDigits = phoneInput.value.replace(/\D/g, '');

      if (!rawDigits || (isDeleting && rawDigits.length <= 1)) {
        phoneInput.value = '';
        clearPhoneError();
        return;
      }

      const normalized = extractNormalizedDigits(phoneInput.value);
      phoneInput.value = formatRuPhone(normalized);

      if (normalized.length === 11) {
        clearPhoneError();
      }
    });

    phoneInput.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace') {
        const rawDigits = phoneInput.value.replace(/\D/g, '');
        if (rawDigits.length <= 1) {
          e.preventDefault();
          phoneInput.value = '';
          clearPhoneError();
        }
      }
    });
  }

  /* Service Pickers -> Prefill Request Form & Focus Phone */
  const requestSection = document.getElementById('request');
  const requestForm = document.getElementById('requestForm');
  const formSuccess = document.getElementById('formSuccess');
  const serviceField = document.getElementById('clientService');
  const nameField = document.getElementById('clientName');
  const successSummary = document.getElementById('successSummary');
  const resetFormBtn = document.getElementById('resetFormBtn');

  let highlightTimer = null;

  document.querySelectorAll('.js-pick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const picked = btn.getAttribute('data-service') || '';

      if (requestForm && formSuccess && !formSuccess.hidden) {
        formSuccess.hidden = true;
        requestForm.hidden = false;
      }

      if (serviceField && picked) {
        serviceField.value = picked;
        serviceField.classList.add('is-highlighted');
        clearTimeout(highlightTimer);
        highlightTimer = setTimeout(function () {
          serviceField.classList.remove('is-highlighted');
        }, 1800);
      }

      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (phoneInput) {
        setTimeout(function () {
          phoneInput.focus({ preventScroll: true });
        }, 420);
      }
    });
  });

  /* Form Submit & Inline DOM Confirmation */
  if (requestForm && phoneInput && formSuccess) {
    requestForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const digits = extractNormalizedDigits(phoneInput.value);
      if (digits.length !== 11) {
        phoneInput.classList.add('is-invalid');
        if (phoneError) {
          phoneError.textContent = 'Введите корректный российский номер из 11 цифр.';
        }
        phoneInput.focus();
        return;
      }

      clearPhoneError();

      const clientName = nameField ? nameField.value.trim() : '';
      const clientService = serviceField ? serviceField.value.trim() : '';

      if (successSummary) {
        let msg = clientName
          ? clientName + ', заявка принята! '
          : 'Заявка принята! ';
        msg += 'Мастер перезвонит на ' + formatRuPhone(digits) + ' в рабочее время (ежедневно 9:00–21:00)';
        if (clientService) {
          msg += ' по запросу: «' + clientService + '».';
        } else {
          msg += ' и согласует удобное время замера.';
        }
        successSummary.textContent = msg;
      }

      requestForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && requestForm && formSuccess) {
    resetFormBtn.addEventListener('click', function () {
      requestForm.reset();
      clearPhoneError();
      formSuccess.hidden = true;
      requestForm.hidden = false;
      if (phoneInput) phoneInput.focus();
    });
  }
})();
