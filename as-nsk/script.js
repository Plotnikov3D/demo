(function () {
  'use strict';

  // Mobile menu toggle
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burger && mobileMenu) {
    const closeMenu = () => {
      burger.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    };

    burger.addEventListener('click', () => {
      const expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Phone mask (Russian +7 format, smooth Backspace without sticking)
  const phoneInput = document.getElementById('userPhone');
  const phoneError = document.getElementById('phoneError');

  function extractDigits(value) {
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
    if (!digits) return '';
    let result = '+7';
    if (digits.length > 1) {
      result += ' (' + digits.slice(1, 4);
    }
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
    phoneInput.addEventListener('input', (e) => {
      const raw = phoneInput.value;
      const rawDigits = raw.replace(/\D/g, '');

      // Clear completely when deleted down to +7 or 7
      if (e.inputType === 'deleteContentBackward' && rawDigits.length <= 1) {
        phoneInput.value = '';
        phoneInput.classList.remove('is-invalid');
        if (phoneError) phoneError.textContent = '';
        return;
      }

      if (!rawDigits) {
        phoneInput.value = '';
        return;
      }

      const digits = extractDigits(raw);
      phoneInput.value = formatRuPhone(digits);

      if (digits.length === 11) {
        phoneInput.classList.remove('is-invalid');
        if (phoneError) phoneError.textContent = '';
      }
    });

    phoneInput.addEventListener('blur', () => {
      const digits = extractDigits(phoneInput.value);
      if (digits.length === 1) {
        phoneInput.value = '';
      }
    });
  }

  // Service card pickers -> scroll to #request, prefill interest, focus phone
  const interestInput = document.getElementById('userInterest');
  const requestSection = document.getElementById('request');

  document.querySelectorAll('.js-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const service = btn.getAttribute('data-service') || '';
      if (interestInput && service) {
        interestInput.value = 'Интересует: ' + service + '. ';
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(() => {
        if (phoneInput) phoneInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  // Request form validation and inline confirmation (no alert)
  const form = document.getElementById('requestForm');
  const successBox = document.getElementById('formSuccess');
  const confirmPhone = document.getElementById('confirmPhone');

  if (form && phoneInput) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const digits = extractDigits(phoneInput.value);

      if (digits.length !== 11) {
        phoneInput.classList.add('is-invalid');
        if (phoneError) {
          phoneError.textContent = 'Введите корректный номер телефона (11 цифр).';
        }
        if (successBox) successBox.hidden = true;
        phoneInput.focus();
        return;
      }

      const formatted = formatRuPhone(digits);
      phoneInput.classList.remove('is-invalid');
      if (phoneError) phoneError.textContent = '';
      if (confirmPhone) confirmPhone.textContent = formatted;
      if (successBox) successBox.hidden = false;

      form.reset();
    });
  }
})();
