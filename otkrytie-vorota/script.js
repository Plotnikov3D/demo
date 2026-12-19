document.addEventListener('DOMContentLoaded', () => {
  // 1. Фильтрация карточек каталога
  const tabButtons = document.querySelectorAll('.tab-btn');
  const productCards = document.querySelectorAll('.product-card');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      productCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 2. Выбор услуги/ворот и переход к форме заявки
  const requestSection = document.getElementById('request');
  const commentInput = document.getElementById('clientComment');
  const phoneInput = document.getElementById('clientPhone');
  const nameInput = document.getElementById('clientName');
  const phoneError = document.getElementById('phoneError');
  const formStatus = document.getElementById('formStatus');
  const leadForm = document.getElementById('leadForm');

  document.querySelectorAll('.js-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.dataset.item || '';

      if (commentInput && item) {
        commentInput.value = 'Интересует: ' + item;
        commentInput.classList.add('is-picked');
        setTimeout(() => commentInput.classList.remove('is-picked'), 1500);
      }

      if (formStatus) {
        formStatus.className = 'form-status';
        formStatus.textContent = '';
      }

      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (phoneInput) {
        setTimeout(() => {
          phoneInput.focus({ preventScroll: true });
        }, 420);
      }
    });
  });

  // 3. Российская маска телефона без залипания на Backspace
  function extractRuDigits(raw) {
    let digits = (raw || '').replace(/\D/g, '');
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
    let formatted = '+7 (' + digits.slice(1, 4);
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
    phoneInput.addEventListener('input', (e) => {
      const rawDigits = phoneInput.value.replace(/\D/g, '');
      const isDelete = e.inputType && e.inputType.indexOf('delete') === 0;

      if (!rawDigits || (isDelete && rawDigits.length <= 1)) {
        phoneInput.value = '';
      } else if (rawDigits === '7' || rawDigits === '8') {
        phoneInput.value = isDelete ? '' : '+7';
      } else {
        const digits = extractRuDigits(rawDigits);
        phoneInput.value = formatRuPhone(digits);
      }

      phoneInput.classList.remove('is-invalid');
      if (phoneError) phoneError.textContent = '';
    });

    phoneInput.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace') {
        const digits = phoneInput.value.replace(/\D/g, '');
        if (digits.length <= 1) {
          phoneInput.value = '';
        }
      }
    });
  }

  // 4. Отправка формы заявки (подтверждение в DOM)
  if (leadForm && phoneInput) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const digits = extractRuDigits(phoneInput.value);
      if (digits.length !== 11) {
        phoneInput.classList.add('is-invalid');
        if (phoneError) {
          phoneError.textContent = 'Введите корректный российский номер из 11 цифр, например +7 (977) 339-53-53.';
        }
        phoneInput.focus();
        return;
      }

      const clientName = nameInput ? nameInput.value.trim() : '';
      const clientPhone = formatRuPhone(digits);
      const clientComment = commentInput ? commentInput.value.trim() : '';

      const greeting = clientName ? clientName + ', заявка принята!' : 'Заявка принята!';
      const detail = clientComment
        ? ' Позиция: «' + clientComment.replace(/^Интересует:\s*/i, '') + '».'
        : '';

      if (formStatus) {
        formStatus.textContent =
          greeting +
          ' Перезвоним на ' +
          clientPhone +
          ' в течение 5 минут и согласуем бесплатный замер.' +
          detail;
        formStatus.className = 'form-status is-success';
      }

      leadForm.reset();
      phoneInput.classList.remove('is-invalid');
      if (phoneError) phoneError.textContent = '';
    });
  }
});
