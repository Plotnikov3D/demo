(function () {
  'use strict';

  var form = document.getElementById('request-form');
  var nameInput = document.getElementById('client-name');
  var phoneInput = document.getElementById('client-phone');
  var commentInput = document.getElementById('client-comment');
  var phoneError = document.getElementById('phone-error');
  var formStatus = document.getElementById('form-status');
  var requestSection = document.getElementById('request');

  var prevDigitsLen = 0;

  function extractRuDigits(rawValue) {
    var digits = rawValue.replace(/\D/g, '');
    if (!digits) return '';
    if (digits.charAt(0) === '8') {
      digits = '7' + digits.slice(1);
    } else if (digits.charAt(0) !== '7') {
      digits = '7' + digits;
    }
    return digits.slice(0, 11);
  }

  function formatRuPhone(rawValue, isDeleting) {
    var digits = extractRuDigits(rawValue);
    if (!digits) {
      return '';
    }
    if (digits.length <= 1) {
      return isDeleting ? '' : '+7';
    }

    var formatted = '+7 (' + digits.slice(1, 4);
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

  function clearPhoneError() {
    if (phoneError) phoneError.textContent = '';
    if (phoneInput) phoneInput.classList.remove('is-invalid');
  }

  if (phoneInput) {
    phoneInput.addEventListener('keydown', function (event) {
      if (event.key === 'Backspace') {
        var digits = phoneInput.value.replace(/\D/g, '');
        if (digits.length <= 1) {
          event.preventDefault();
          phoneInput.value = '';
          prevDigitsLen = 0;
          clearPhoneError();
        }
      }
    });

    phoneInput.addEventListener('input', function (event) {
      var raw = phoneInput.value;
      var currentDigits = raw.replace(/\D/g, '');
      var isDeleting =
        (event.inputType && event.inputType.indexOf('delete') === 0) ||
        currentDigits.length < prevDigitsLen;

      if (currentDigits.length === 0) {
        phoneInput.value = '';
        prevDigitsLen = 0;
        clearPhoneError();
        return;
      }

      if (isDeleting && currentDigits.length <= 1) {
        phoneInput.value = '';
        prevDigitsLen = 0;
        clearPhoneError();
        return;
      }

      var formatted = formatRuPhone(raw, isDeleting);
      phoneInput.value = formatted;
      prevDigitsLen = formatted.replace(/\D/g, '').length;
      clearPhoneError();
    });
  }

  var pickButtons = document.querySelectorAll('.js-pick');
  pickButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var serviceText = button.getAttribute('data-service') || '';
      if (commentInput && serviceText) {
        commentInput.value = serviceText;
        commentInput.classList.add('is-highlighted');
        window.setTimeout(function () {
          commentInput.classList.remove('is-highlighted');
        }, 1200);
      }

      if (formStatus) {
        formStatus.hidden = true;
      }

      if (requestSection) {
        requestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (phoneInput) {
        window.setTimeout(function () {
          try {
            phoneInput.focus({ preventScroll: true });
          } catch (err) {
            phoneInput.focus();
          }
        }, 350);
      }
    });
  });

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var digits = extractRuDigits(phoneInput ? phoneInput.value : '');
      if (digits.length !== 11) {
        if (phoneError) {
          phoneError.textContent = 'Введите полный номер телефона из 11 цифр, например +7 (913) 927-28-86.';
        }
        if (phoneInput) {
          phoneInput.classList.add('is-invalid');
          phoneInput.focus();
        }
        return;
      }

      clearPhoneError();

      var clientName = nameInput ? nameInput.value.trim() : '';
      var clientPhone = phoneInput ? phoneInput.value.trim() : '';
      var clientComment = commentInput ? commentInput.value.trim() : '';

      if (formStatus) {
        formStatus.innerHTML = '';
        var titleEl = document.createElement('strong');
        titleEl.textContent = clientName
          ? clientName + ', заявка принята!'
          : 'Заявка принята!';

        var msgEl = document.createElement('span');
        var details = 'Мы получили ваш номер ' + clientPhone;
        if (clientComment) {
          details += ' (' + clientComment + ')';
        }
        details += '. Сергей перезвонит напрямую для уточнения глубины и стоимости. Для срочного вопроса звоните: +7 (913) 927-28-86.';
        msgEl.textContent = details;

        formStatus.appendChild(titleEl);
        formStatus.appendChild(msgEl);
        formStatus.hidden = false;
      }

      form.reset();
      prevDigitsLen = 0;
    });
  }
})();
