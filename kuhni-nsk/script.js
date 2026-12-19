document.addEventListener('DOMContentLoaded', () => {
  /* 1. Mobile navigation drawer */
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

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        closeMenu();
      }
    });
  }

  /* 2. Catalog category filter */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      productCards.forEach((card) => {
        const match = target === 'all' || card.dataset.category === target;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* 3. Pick model -> smooth scroll to #request + prefill comment + focus phone */
  const requestSection = document.getElementById('request');
  const reqPhone = document.getElementById('reqPhone');
  const reqComment = document.getElementById('reqComment');
  const requestForm = document.getElementById('requestForm');
  const formSuccess = document.getElementById('formSuccess');

  document.querySelectorAll('.js-pick').forEach((button) => {
    button.addEventListener('click', () => {
      const modelInfo = button.dataset.model || '';

      if (formSuccess && !formSuccess.hidden && requestForm) {
        formSuccess.hidden = true;
        requestForm.hidden = false;
      }

      if (reqComment && modelInfo) {
        reqComment.value = `Интересует: ${modelInfo}. Нужен бесплатный 3D-дизайн-проект и точный расчёт.`;
        reqComment.classList.add('is-picked');
        window.setTimeout(() => reqComment.classList.remove('is-picked'), 1400);
      }

      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (reqPhone) {
        window.setTimeout(() => {
          reqPhone.focus({ preventScroll: true });
        }, 420);
      }
    });
  });

  /* 4. Russian phone mask without Backspace sticking */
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
    if (!digits) return '';
    let out = '+7';
    if (digits.length > 1) out += ' (' + digits.slice(1, 4);
    if (digits.length > 4) out += ') ' + digits.slice(4, 7);
    if (digits.length > 7) out += '-' + digits.slice(7, 9);
    if (digits.length > 9) out += '-' + digits.slice(9, 11);
    return out;
  }

  const phoneError = document.getElementById('phoneError');

  if (reqPhone) {
    reqPhone.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace') {
        const val = reqPhone.value;
        if (val === '+7' || val === '+7 ' || val === '+7 (' || val === '7' || val === '8') {
          e.preventDefault();
          reqPhone.value = '';
        }
      }
    });

    reqPhone.addEventListener('input', (e) => {
      const rawDigits = reqPhone.value.replace(/\D/g, '');
      const isDeleting = e.inputType && e.inputType.startsWith('delete');

      if (!rawDigits || (isDeleting && rawDigits.length <= 1)) {
        reqPhone.value = '';
      } else {
        const normalized = extractRuDigits(reqPhone.value);
        reqPhone.value = formatRuPhone(normalized);
      }

      if (phoneError && !phoneError.hidden) {
        const digits = extractRuDigits(reqPhone.value);
        if (digits.length === 11) {
          phoneError.hidden = true;
          reqPhone.classList.remove('is-error');
        }
      }
    });
  }

  /* 5. Form validation (11 digits) & inline DOM confirmation */
  const reqName = document.getElementById('reqName');
  const successText = document.getElementById('successText');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (requestForm && reqPhone) {
    requestForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const digits = extractRuDigits(reqPhone.value);
      if (digits.length !== 11) {
        reqPhone.classList.add('is-error');
        if (phoneError) phoneError.hidden = false;
        reqPhone.focus();
        return;
      }

      reqPhone.classList.remove('is-error');
      if (phoneError) phoneError.hidden = true;

      const userName = reqName ? reqName.value.trim() : '';
      const formattedPhone = formatRuPhone(digits);

      if (successText) {
        const greeting = userName ? `${userName}, спасибо за заявку!` : 'Спасибо за заявку!';
        successText.textContent = `${greeting} Дизайнер-консультант «Кухни-НСК» перезвонит на номер ${formattedPhone} в рабочее время и подготовит бесплатный 3D-проект.`;
      }

      requestForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && requestForm && formSuccess) {
    resetFormBtn.addEventListener('click', () => {
      requestForm.reset();
      if (phoneError) phoneError.hidden = true;
      if (reqPhone) reqPhone.classList.remove('is-error');
      formSuccess.hidden = true;
      requestForm.hidden = false;
      if (reqName) reqName.focus();
    });
  }
});
