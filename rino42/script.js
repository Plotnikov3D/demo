(() => {
  'use strict';

  // Mobile drawer toggle
  const burger = document.querySelector('.burger');
  const drawer = document.getElementById('mobile-drawer');

  if (burger && drawer) {
    const closeDrawer = () => {
      drawer.hidden = true;
      burger.setAttribute('aria-expanded', 'false');
    };

    burger.addEventListener('click', () => {
      const isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      burger.setAttribute('aria-expanded', String(!isOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // Service / price picker -> prefill form and focus phone
  const requestSection = document.getElementById('request');
  const taskInput = document.getElementById('client-task');
  const phoneInput = document.getElementById('client-phone');
  const nameInput = document.getElementById('client-name');
  const phoneError = document.getElementById('phone-error');
  const form = document.getElementById('lead-form');
  const formSuccess = document.getElementById('form-success');
  const formSuccessText = document.getElementById('form-success-text');

  document.querySelectorAll('.js-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const picked = btn.getAttribute('data-service') || '';
      if (taskInput && picked) {
        taskInput.value = `Интересует: ${picked}`;
        taskInput.classList.add('is-highlighted');
        window.setTimeout(() => taskInput.classList.remove('is-highlighted'), 1400);
      }

      if (formSuccess) {
        formSuccess.hidden = true;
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

  // Russian phone mask without Backspace sticking
  function formatRuPhone(rawValue, isDeleting) {
    let digits = rawValue.replace(/\D/g, '');
    if (!digits) return '';

    if (digits[0] === '8') {
      digits = '7' + digits.slice(1);
    } else if (digits[0] !== '7') {
      digits = '7' + digits;
    }

    digits = digits.slice(0, 11);

    if (isDeleting && digits.length <= 1) {
      return '';
    }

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

  if (phoneInput) {
    let prevLength = 0;

    phoneInput.addEventListener('input', (event) => {
      const inputType = event.inputType || '';
      const isDeleting =
        inputType.startsWith('delete') || phoneInput.value.length < prevLength;

      const formatted = formatRuPhone(phoneInput.value, isDeleting);
      phoneInput.value = formatted;
      prevLength = formatted.length;

      if (phoneError && phoneError.textContent) {
        const digits = formatted.replace(/\D/g, '');
        if (digits.length === 11) {
          phoneError.textContent = '';
          phoneInput.classList.remove('is-error');
        }
      }
    });

    phoneInput.addEventListener('blur', () => {
      const digits = phoneInput.value.replace(/\D/g, '');
      if (digits.length <= 1) {
        phoneInput.value = '';
        prevLength = 0;
      }
    });
  }

  // Form submission with strict 11-digit validation & DOM feedback
  if (form && phoneInput) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const digits = phoneInput.value.replace(/\D/g, '');
      if (digits.length !== 11) {
        if (phoneError) {
          phoneError.textContent = 'Введите корректный номер телефона из 11 цифр.';
        }
        phoneInput.classList.add('is-error');
        phoneInput.focus();
        return;
      }

      if (phoneError) {
        phoneError.textContent = '';
      }
      phoneInput.classList.remove('is-error');

      const clientName = nameInput ? nameInput.value.trim() : '';
      const clientPhone = phoneInput.value.trim();

      if (formSuccessText) {
        const greeting = clientName ? `${clientName}, заявка` : 'Заявка';
        formSuccessText.textContent = `${greeting} на номер ${clientPhone} отправлена. Специалист ООО «РИНО» перезвонит в рабочее время (Пн – Пт: 8:00 – 17:00).`;
      }

      if (formSuccess) {
        formSuccess.hidden = false;
      }

      form.reset();
    });
  }
})();
