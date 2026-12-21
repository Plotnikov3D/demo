(function () {
  'use strict';

  // Mobile menu toggle
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burgerBtn && mobileMenu) {
    const closeMenu = function () {
      burgerBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    };

    burgerBtn.addEventListener('click', function () {
      const expanded = burgerBtn.getAttribute('aria-expanded') === 'true';
      burgerBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  // Pick service card -> scroll to #request, prefill topic, focus phone
  const userTopic = document.getElementById('userTopic');
  const userPhone = document.getElementById('userPhone');
  const requestSection = document.getElementById('request');

  document.querySelectorAll('.js-pick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const service = btn.getAttribute('data-service') || '';
      if (userTopic && service) {
        userTopic.value = 'Интересует: ' + service + '. ';
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (userPhone) {
        window.setTimeout(function () {
          userPhone.focus({ preventScroll: true });
        }, 450);
      }
    });
  });

  // Safe Russian phone mask (no Backspace trapping)
  function extractPhoneDigits(value) {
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

  const phoneError = document.getElementById('phoneError');

  if (userPhone) {
    userPhone.addEventListener('input', function () {
      const digits = extractPhoneDigits(userPhone.value);
      userPhone.value = formatRuPhone(digits);
      if (phoneError) {
        phoneError.textContent = '';
      }
      userPhone.classList.remove('is-invalid');
    });

    userPhone.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace') {
        const digits = extractPhoneDigits(userPhone.value);
        if (digits.length <= 1) {
          userPhone.value = '';
        }
      }
    });
  }

  // Form submit validation and inline DOM confirmation
  const requestForm = document.getElementById('requestForm');
  const formSuccess = document.getElementById('formSuccess');
  const formSuccessText = document.getElementById('formSuccessText');
  const userName = document.getElementById('userName');

  if (requestForm && userPhone) {
    requestForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const digits = extractPhoneDigits(userPhone.value);
      if (digits.length !== 11) {
        userPhone.classList.add('is-invalid');
        if (phoneError) {
          phoneError.textContent = 'Введите полный номер телефона из 11 цифр.';
        }
        userPhone.focus();
        return;
      }

      userPhone.classList.remove('is-invalid');
      if (phoneError) {
        phoneError.textContent = '';
      }

      const nameVal = userName ? userName.value.trim() : '';
      const formattedPhone = formatRuPhone(digits);

      if (formSuccess && formSuccessText) {
        formSuccessText.textContent = (nameVal ? nameVal + ', спасибо! ' : 'Спасибо! ') +
          'Мы получили заявку на номер ' + formattedPhone + ' и свяжемся в ближайшее рабочее время (пн–пт с 08:00).';
        formSuccess.hidden = false;
      }

      requestForm.reset();
    });
  }
})();
