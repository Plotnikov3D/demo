(function () {
  'use strict';

  // Mobile navigation
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');

  function closeMobileNav() {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMobileNav();
    });
  }

  // Form elements
  const form = document.getElementById('requestForm');
  const formSuccess = document.getElementById('formSuccess');
  const successSummary = document.getElementById('successSummary');
  const resetFormBtn = document.getElementById('resetFormBtn');
  const interestInput = document.getElementById('interest');
  const nameInput = document.getElementById('clientName');
  const phoneInput = document.getElementById('clientPhone');
  const consentInput = document.getElementById('consent');
  const phoneError = document.getElementById('phoneError');
  const consentError = document.getElementById('consentError');
  const requestSection = document.getElementById('request');

  // Russian phone formatting without Backspace sticking
  function extractRuDigits(value) {
    let digits = value.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') {
      digits = '7' + digits.slice(1);
    } else if (digits[0] !== '7') {
      digits = '7' + digits;
    }
    return digits.slice(0, 11);
  }

  function formatRuPhone(digits) {
    if (!digits || digits.length <= 1) return '';
    let result = '+7 (' + digits.slice(1, 4);
    if (digits.length > 4) {
      result += ') ' + digits.slice(4, 7);
    }
    if (digits.length > 7) {
      result += '-' + digits.slice(7, 9);
    }
    if (digits.length > 9) {
      result += '-' + digits.slice(9, 11);
    }
    return result;
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
      const isDelete = e.inputType && e.inputType.indexOf('delete') === 0;
      const rawDigits = phoneInput.value.replace(/\D/g, '');

      if (isDelete && rawDigits.length <= 1) {
        phoneInput.value = '';
      } else if (!rawDigits) {
        phoneInput.value = '';
      } else if (rawDigits.length === 1 && (rawDigits === '7' || rawDigits === '8')) {
        phoneInput.value = isDelete ? '' : '+7';
      } else {
        const digits = extractRuDigits(phoneInput.value);
        phoneInput.value = formatRuPhone(digits);
      }

      if (phoneError && phoneError.textContent) {
        phoneError.textContent = '';
        phoneInput.classList.remove('is-invalid');
      }
    });

    phoneInput.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace') {
        const rawDigits = phoneInput.value.replace(/\D/g, '');
        if (rawDigits.length <= 1) {
          phoneInput.value = '';
        }
      }
    });
  }

  // Pick service / catalog category -> scroll to #request, prefill & focus phone
  let pickTimer = null;
  document.querySelectorAll('.js-pick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const picked = btn.getAttribute('data-pick') || btn.textContent.trim();

      if (form && formSuccess && form.hidden) {
        form.hidden = false;
        formSuccess.hidden = true;
      }

      if (interestInput) {
        interestInput.value = picked;
        interestInput.classList.add('is-picked');
        if (pickTimer) clearTimeout(pickTimer);
        pickTimer = setTimeout(function () {
          interestInput.classList.remove('is-picked');
        }, 1800);
      }

      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (phoneInput) {
        setTimeout(function () {
          try {
            phoneInput.focus({ preventScroll: true });
          } catch (err) {
            phoneInput.focus();
          }
        }, 420);
      }
    });
  });

  // Form submission & validation
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;

      const digits = extractRuDigits(phoneInput ? phoneInput.value : '');
      if (digits.length !== 11) {
        valid = false;
        if (phoneError) {
          phoneError.textContent = 'Введите корректный российский номер из 11 цифр.';
        }
        if (phoneInput) {
          phoneInput.classList.add('is-invalid');
          phoneInput.focus();
        }
      } else if (phoneError && phoneInput) {
        phoneError.textContent = '';
        phoneInput.classList.remove('is-invalid');
      }

      if (consentInput && !consentInput.checked) {
        valid = false;
        if (consentError) {
          consentError.textContent = 'Необходимо согласие на обработку персональных данных.';
        }
      } else if (consentError) {
        consentError.textContent = '';
      }

      if (!valid) return;

      const formattedPhone = formatRuPhone(digits);
      const clientName = nameInput ? nameInput.value.trim() : '';
      const interestText = interestInput ? interestInput.value.trim() : '';

      if (successSummary) {
        const parts = [];
        parts.push((clientName ? clientName + ', мы' : 'Мы') + ' получили заявку по номеру ' + formattedPhone + '.');
        if (interestText) {
          parts.push('Запрос: «' + interestText + '».');
        }
        parts.push('Менеджер «Евразия Стил Трейд» свяжется с вами в рабочее время (Пн–Пт, 9:00–18:00).');
        successSummary.textContent = parts.join(' ');
      }

      form.hidden = true;
      if (formSuccess) {
        formSuccess.hidden = false;
      }
    });
  }

  if (consentInput && consentError) {
    consentInput.addEventListener('change', function () {
      if (consentInput.checked) consentError.textContent = '';
    });
  }

  if (resetFormBtn && form && formSuccess) {
    resetFormBtn.addEventListener('click', function () {
      form.reset();
      if (phoneError) phoneError.textContent = '';
      if (consentError) consentError.textContent = '';
      if (phoneInput) phoneInput.classList.remove('is-invalid');
      formSuccess.hidden = true;
      form.hidden = false;
      if (interestInput) interestInput.focus();
    });
  }
})();
