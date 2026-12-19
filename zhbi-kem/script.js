(() => {
  'use strict';

  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burgerBtn && mobileMenu) {
    const closeMenu = () => {
      burgerBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.hidden = true;
    };

    burgerBtn.addEventListener('click', () => {
      const expanded = burgerBtn.getAttribute('aria-expanded') === 'true';
      burgerBtn.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu();
      }
    });
  }

  /* Filter tabs for septic schemes */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const septicCards = document.querySelectorAll('#septicGrid .septic-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });
      septicCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.type === filter;
        card.hidden = !match;
      });
    });
  });

  /* Phone mask without Backspace sticking */
  const phoneInput = document.getElementById('clientPhone');
  const phoneError = document.getElementById('phoneError');
  const nameInput = document.getElementById('clientName');
  const commentInput = document.getElementById('clientComment');
  const form = document.getElementById('requestForm');
  const formSuccess = document.getElementById('formSuccess');
  const formSuccessText = document.getElementById('formSuccessText');
  const formResetBtn = document.getElementById('formResetBtn');

  function extractRuDigits(raw) {
    let digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    if (digits[0] === '8') {
      digits = '7' + digits.slice(1);
    } else if (digits[0] === '9') {
      digits = '7' + digits;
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

  function clearPhoneError() {
    if (phoneInput) phoneInput.classList.remove('is-invalid');
    if (phoneError) phoneError.textContent = '';
  }

  if (phoneInput) {
    phoneInput.addEventListener('keydown', (event) => {
      if (event.key === 'Backspace') {
        const val = phoneInput.value;
        const digits = val.replace(/\D/g, '');
        if (digits.length <= 1 || val === '+7' || val === '+7 (' || val === '7') {
          event.preventDefault();
          phoneInput.value = '';
          clearPhoneError();
        }
      }
    });

    phoneInput.addEventListener('input', (event) => {
      const raw = phoneInput.value;
      const isDeleting = event.inputType === 'deleteContentBackward' || event.inputType === 'deleteContentForward';
      const rawDigits = raw.replace(/\D/g, '');

      if (!rawDigits || (isDeleting && rawDigits.length <= 1)) {
        phoneInput.value = '';
        clearPhoneError();
        return;
      }

      const normalized = extractRuDigits(raw);
      phoneInput.value = formatRuPhone(normalized);
      clearPhoneError();
    });
  }

  /* Pick item from catalog -> scroll to #request, prefill comment, focus phone */
  const requestSection = document.getElementById('request');

  document.querySelectorAll('.js-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pickedItem = btn.dataset.item || '';

      if (form && formSuccess && !formSuccess.hidden) {
        formSuccess.hidden = true;
        form.hidden = false;
      }

      if (commentInput && pickedItem) {
        commentInput.value = `Интересует: ${pickedItem}. Нужен расчёт стоимости и доставки.`;
        commentInput.classList.remove('is-picked');
        void commentInput.offsetWidth;
        commentInput.classList.add('is-picked');
      }

      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (phoneInput) {
        window.setTimeout(() => {
          phoneInput.focus({ preventScroll: true });
        }, 420);
      }
    });
  });

  /* Form submit with strict 11-digit validation and DOM confirmation */
  if (form && phoneInput && formSuccess) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const digits = extractRuDigits(phoneInput.value);

      if (digits.length !== 11) {
        phoneInput.classList.add('is-invalid');
        if (phoneError) {
          phoneError.textContent = 'Введите номер телефона полностью — 11 цифр в формате +7 (999) 000-00-00.';
        }
        phoneInput.focus();
        return;
      }

      clearPhoneError();
      const clientName = nameInput ? nameInput.value.trim() : '';
      const formattedPhone = formatRuPhone(digits);

      if (formSuccessText) {
        const greeting = clientName ? `${clientName}, спасибо!` : 'Спасибо!';
        formSuccessText.textContent = `${greeting} Заявка принята. Специалист перезвонит на номер ${formattedPhone} в рабочее время (ежедневно с 9:00 до 21:00).`;
      }

      form.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (formResetBtn && form && formSuccess) {
    formResetBtn.addEventListener('click', () => {
      form.reset();
      if (commentInput) commentInput.classList.remove('is-picked');
      clearPhoneError();
      formSuccess.hidden = true;
      form.hidden = false;
      if (phoneInput) phoneInput.focus();
    });
  }
})();
