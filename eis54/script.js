(function () {
  'use strict';

  // Mobile menu
  var menuToggle = document.getElementById('menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      setDrawerOpen(mobileDrawer.hidden);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileDrawer.hidden) {
        setDrawerOpen(false);
      }
    });
  }

  // Phone mask (no Backspace sticking)
  var phoneInput = document.getElementById('req-phone');
  var phoneError = document.getElementById('phone-error');

  function extractRuDigits(value) {
    var digits = value.replace(/\D/g, '');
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
    var out = '+7';
    if (digits.length > 1) {
      out += ' (' + digits.slice(1, 4);
    }
    if (digits.length > 4) {
      out += ') ' + digits.slice(4, 7);
    }
    if (digits.length > 7) {
      out += '-' + digits.slice(7, 9);
    }
    if (digits.length > 9) {
      out += '-' + digits.slice(9, 11);
    }
    return out;
  }

  function clearPhoneError() {
    if (phoneInput) phoneInput.classList.remove('is-invalid');
    if (phoneError) {
      phoneError.hidden = true;
      phoneError.textContent = '';
    }
  }

  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      var raw = phoneInput.value;
      var digits = extractRuDigits(raw);
      if (digits.length <= 1) {
        phoneInput.value = '';
      } else {
        phoneInput.value = formatRuPhone(digits);
      }
      if (digits.length === 11) {
        clearPhoneError();
      }
    });

    phoneInput.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace') {
        var digits = phoneInput.value.replace(/\D/g, '');
        if (digits.length <= 1) {
          phoneInput.value = '';
          e.preventDefault();
        }
      }
    });

    phoneInput.addEventListener('focus', function () {
      clearPhoneError();
    });
  }

  // Pick service -> scroll to #request, prefill topic, focus phone
  var topicInput = document.getElementById('req-topic');
  var requestSection = document.getElementById('request');
  var leadForm = document.getElementById('lead-form');
  var formResult = document.getElementById('form-result');

  document.querySelectorAll('.js-pick').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var serviceName = btn.getAttribute('data-service') || '';
      if (formResult && !formResult.hidden && leadForm) {
        formResult.hidden = true;
        leadForm.hidden = false;
      }
      if (topicInput && serviceName) {
        topicInput.value = 'Интересует: ' + serviceName + '. Нужен выезд инженера на объект в Новосибирске.';
        topicInput.classList.add('is-highlighted');
        setTimeout(function () {
          topicInput.classList.remove('is-highlighted');
        }, 1600);
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(function () {
        if (phoneInput) {
          phoneInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  // Form submit & inline confirmation
  var nameInput = document.getElementById('req-name');
  var successSummary = document.getElementById('success-summary');
  var resetBtn = document.getElementById('reset-form');

  if (leadForm) {
    leadForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var digits = phoneInput ? extractRuDigits(phoneInput.value) : '';

      if (digits.length !== 11) {
        if (phoneInput) {
          phoneInput.classList.add('is-invalid');
          phoneInput.focus();
        }
        if (phoneError) {
          phoneError.textContent = 'Введите корректный номер телефона (11 цифр, например +7 (383) 287-59-10).';
          phoneError.hidden = false;
        }
        return;
      }

      clearPhoneError();

      var userName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '';
      var formattedPhone = formatRuPhone(digits);
      var topicText = topicInput && topicInput.value.trim() ? topicInput.value.trim() : '';

      if (successSummary) {
        var greeting = userName ? userName + ', спасибо!' : 'Спасибо!';
        var details = ' Номер для связи: ' + formattedPhone + '.';
        if (topicText) {
          details += ' Тема: «' + topicText.replace(/^Интересует:\s*/i, '') + '».';
        }
        details += ' Мы свяжемся в рабочее время (09:00–19:00) для согласования выезда инженера.';
        successSummary.textContent = greeting + details;
      }

      leadForm.hidden = true;
      if (formResult) {
        formResult.hidden = false;
      }
    });
  }

  if (resetBtn && leadForm && formResult) {
    resetBtn.addEventListener('click', function () {
      formResult.hidden = true;
      leadForm.hidden = false;
      if (phoneInput) phoneInput.focus();
    });
  }
})();
