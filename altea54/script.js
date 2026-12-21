(() => {
  'use strict';

  const form = document.getElementById('leadForm');
  const nameInput = document.getElementById('clientName');
  const phoneInput = document.getElementById('clientPhone');
  const taskInput = document.getElementById('clientTask');
  const phoneError = document.getElementById('phoneError');
  const successBox = document.getElementById('formSuccess');
  const successText = document.getElementById('formSuccessText');
  const resetBtn = document.getElementById('formReset');
  const requestSection = document.getElementById('request');

  function extractDigits(value) {
    let digits = (value || '').replace(/\D/g, '');
    if (digits.startsWith('8')) {
      digits = '7' + digits.slice(1);
    } else if (digits.length > 0 && !digits.startsWith('7')) {
      digits = '7' + digits;
    }
    return digits.slice(0, 11);
  }

  function formatRuPhone(digits) {
    if (digits.length <= 1) return '';
    let result = '+7';
    if (digits.length > 1) result += ' (' + digits.slice(1, 4);
    if (digits.length > 4) result += ') ' + digits.slice(4, 7);
    if (digits.length > 7) result += '-' + digits.slice(7, 9);
    if (digits.length > 9) result += '-' + digits.slice(9, 11);
    return result;
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', () => {
      const digits = extractDigits(phoneInput.value);
      phoneInput.value = formatRuPhone(digits);
      if (phoneError && !phoneError.hidden) {
        phoneError.hidden = true;
        phoneError.textContent = '';
        phoneInput.classList.remove('is-invalid');
      }
    });

    phoneInput.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace') {
        const digits = extractDigits(phoneInput.value);
        if (digits.length <= 1) {
          phoneInput.value = '';
        }
      }
    });
  }

  document.querySelectorAll('.js-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const service = btn.getAttribute('data-service') || '';
      if (taskInput && service) {
        taskInput.value = service;
      }
      if (successBox && !successBox.hidden && form) {
        successBox.hidden = true;
        form.hidden = false;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(() => {
        if (phoneInput) {
          phoneInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const digits = extractDigits(phoneInput ? phoneInput.value : '');

      if (digits.length !== 11) {
        if (phoneError) {
          phoneError.textContent = 'Введите полный номер телефона — 11 цифр.';
          phoneError.hidden = false;
        }
        if (phoneInput) {
          phoneInput.classList.add('is-invalid');
          phoneInput.focus();
        }
        return;
      }

      const name = nameInput ? nameInput.value.trim() : '';
      const task = taskInput ? taskInput.value.trim() : '';
      const greeting = name ? `${name}, спасибо!` : 'Спасибо!';
      const detail = task ? ` Запрос: «${task}».` : '';

      if (successText) {
        successText.textContent = `${greeting}${detail} Дизайнер перезвонит на ${formatRuPhone(digits)} с 09:00 до 21:00.`;
      }

      form.hidden = true;
      if (successBox) {
        successBox.hidden = false;
      }
    });
  }

  if (resetBtn && form && successBox) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      successBox.hidden = true;
      form.hidden = false;
      if (phoneError) {
        phoneError.hidden = true;
        phoneError.textContent = '';
      }
      if (phoneInput) {
        phoneInput.classList.remove('is-invalid');
        phoneInput.focus();
      }
    });
  }
})();
