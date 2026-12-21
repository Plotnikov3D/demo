(() => {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const form = document.getElementById('requestForm');
  const nameInput = document.getElementById('clientName');
  const phoneInput = document.getElementById('clientPhone');
  const interestInput = document.getElementById('interestField');
  const consentCheck = document.getElementById('consentCheck');
  const phoneError = document.getElementById('phoneError');
  const consentError = document.getElementById('consentError');
  const formSuccess = document.getElementById('formSuccess');
  const formSuccessText = document.getElementById('formSuccessText');
  const resetFormBtn = document.getElementById('resetFormBtn');
  const requestSection = document.getElementById('request');

  function getPhoneDigits(value) {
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
      const isDeleting = e.inputType && e.inputType.startsWith('delete');
      const digitsOnly = raw.replace(/\D/g, '');

      if (isDeleting && digitsOnly.length <= 1) {
        phoneInput.value = '';
        phoneError.textContent = '';
        return;
      }

      const normalized = getPhoneDigits(raw);
      if (!normalized || (isDeleting && normalized === '7')) {
        phoneInput.value = '';
        phoneError.textContent = '';
        return;
      }

      phoneInput.value = formatRuPhone(normalized);
      if (phoneError.textContent && normalized.length === 11) {
        phoneError.textContent = '';
      }
    });

    phoneInput.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace') {
        const digitsOnly = phoneInput.value.replace(/\D/g, '');
        if (digitsOnly.length <= 1) {
          e.preventDefault();
          phoneInput.value = '';
          phoneError.textContent = '';
        }
      }
    });
  }

  document.querySelectorAll('.js-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const service = btn.dataset.service || '';
      if (form && formSuccess) {
        form.hidden = false;
        formSuccess.hidden = true;
      }
      if (interestInput && service) {
        interestInput.value = service;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(() => {
        if (phoneInput) phoneInput.focus({ preventScroll: true });
      }, 360);
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      phoneError.textContent = '';
      consentError.textContent = '';

      const digits = getPhoneDigits(phoneInput ? phoneInput.value : '');
      let valid = true;

      if (digits.length !== 11) {
        phoneError.textContent = 'Введите полный номер телефона (11 цифр).';
        valid = false;
      }

      if (consentCheck && !consentCheck.checked) {
        consentError.textContent = 'Подтвердите согласие на обратную связь.';
        valid = false;
      }

      if (!valid) {
        if (digits.length !== 11 && phoneInput) {
          phoneInput.focus();
        }
        return;
      }

      const clientName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '';
      const interest = interestInput && interestInput.value.trim() ? interestInput.value.trim() : '';

      const greeting = clientName ? `${clientName}, спасибо.` : 'Спасибо.';
      const topic = interest ? ` По вашему запросу («${interest}»)` : '';
      formSuccessText.textContent = `${greeting}${topic} мы перезвоним на номер ${formatRuPhone(digits)} в рабочее время и согласуем удобный визит замерщика.`;

      form.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && form && formSuccess) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      if (consentCheck) consentCheck.checked = true;
      phoneError.textContent = '';
      consentError.textContent = '';
      form.hidden = false;
      formSuccess.hidden = true;
      if (nameInput) nameInput.focus();
    });
  }
})();
