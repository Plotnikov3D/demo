(() => {
  'use strict';

  // Mobile menu toggle
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burgerBtn && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.hidden = true;
      burgerBtn.setAttribute('aria-expanded', 'false');
    };

    burgerBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      burgerBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Safe Russian phone mask (no Backspace trapping)
  const formatRuPhone = (raw) => {
    let digits = raw.replace(/\D/g, '');
    if (!digits) return '';

    if (digits[0] === '8') {
      digits = '7' + digits.slice(1);
    } else if (digits[0] !== '7') {
      digits = '7' + digits;
    }

    digits = digits.slice(0, 11);

    if (digits.length <= 1) return '';

    let out = '+7 (' + digits.slice(1, 4);
    if (digits.length > 4) out += ') ' + digits.slice(4, 7);
    if (digits.length > 7) out += '-' + digits.slice(7, 9);
    if (digits.length > 9) out += '-' + digits.slice(9, 11);
    return out;
  };

  const getPhoneDigits = (value) => {
    let digits = value.replace(/\D/g, '');
    if (digits.length === 10 && digits[0] === '9') {
      digits = '7' + digits;
    } else if (digits.length === 11 && digits[0] === '8') {
      digits = '7' + digits.slice(1);
    }
    return digits;
  };

  document.querySelectorAll('.js-phone').forEach((input) => {
    input.addEventListener('input', () => {
      const formatted = formatRuPhone(input.value);
      input.value = formatted;
      input.classList.remove('is-error');
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace') {
        const digits = input.value.replace(/\D/g, '');
        if (digits.length <= 2) {
          input.value = '';
          e.preventDefault();
        }
      }
    });
  });

  // Pick service / hardware / call -> smooth scroll to #request, prefill & focus phone
  const requestSection = document.getElementById('request');
  const interestInput = document.getElementById('interestInput');
  const phoneInput = document.getElementById('phoneInput');

  document.querySelectorAll('.js-pick').forEach((btn) => {
    btn.addEventListener('click', () => {
      const interest = btn.getAttribute('data-interest') || '';
      if (interestInput && interest) {
        interestInput.value = interest;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      window.setTimeout(() => {
        if (phoneInput) phoneInput.focus({ preventScroll: true });
      }, 420);
    });
  });

  // Forms handling (inline DOM confirmation, no alert())
  document.querySelectorAll('.js-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const phoneEl = form.querySelector('.js-phone');
      const consentEl = form.querySelector('.js-consent');
      const feedbackEl = form.querySelector('.form-feedback');
      const interestEl = form.querySelector('input[name="interest"]');

      if (!phoneEl || !feedbackEl) return;

      const digits = getPhoneDigits(phoneEl.value);
      feedbackEl.className = 'form-feedback';
      phoneEl.classList.remove('is-error');

      if (digits.length !== 11 || digits[0] !== '7') {
        phoneEl.classList.add('is-error');
        feedbackEl.classList.add('is-error');
        feedbackEl.textContent = 'Пожалуйста, введите полный номер телефона из 11 цифр.';
        phoneEl.focus();
        return;
      }

      if (consentEl && !consentEl.checked) {
        feedbackEl.classList.add('is-error');
        feedbackEl.textContent = 'Отметьте согласие с Политикой конфиденциальности.';
        return;
      }

      const topic = interestEl && interestEl.value.trim()
        ? ` по теме «${interestEl.value.trim()}»`
        : '';

      feedbackEl.classList.add('is-success');
      feedbackEl.textContent = `Заявка принята${topic}. Мы перезвоним на ${phoneEl.value} и согласуем удобное время.`;
      phoneEl.value = '';

      const nameEl = form.querySelector('input[name="name"]');
      if (nameEl) nameEl.value = '';
    });
  });

  // Privacy policy modal
  const policyModal = document.getElementById('policyModal');
  const policyClose = document.getElementById('policyClose');

  if (policyModal && policyClose) {
    const openModal = () => {
      policyModal.hidden = false;
      policyModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      policyModal.hidden = true;
      policyModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.js-open-policy').forEach((btn) => {
      btn.addEventListener('click', openModal);
    });

    policyClose.addEventListener('click', closeModal);
    policyModal.addEventListener('click', (e) => {
      if (e.target === policyModal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !policyModal.hidden) closeModal();
    });
  }
})();
