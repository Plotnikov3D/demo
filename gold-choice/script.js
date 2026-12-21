(function () {
  "use strict";

  // Мобильное меню
  var burger = document.querySelector(".burger");
  var mobileMenu = document.getElementById("mobile-menu");

  function closeMenu() {
    if (!burger || !mobileMenu) return;
    burger.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  }

  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      var isOpen = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!isOpen));
      mobileMenu.hidden = isOpen;
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Предзаполнение поля «Что интересует» по клику на карточку или кнопку
  var commentInput = document.getElementById("comment");
  var phoneInput = document.getElementById("phone");
  var requestSection = document.getElementById("request");
  var leadForm = document.getElementById("leadForm");
  var formSuccess = document.getElementById("formSuccess");

  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-pick") || "";
      if (leadForm && formSuccess && leadForm.hidden) {
        leadForm.hidden = false;
        formSuccess.hidden = true;
      }
      if (commentInput && text) {
        commentInput.value = text;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setTimeout(function () {
        if (phoneInput) {
          phoneInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  // Российская маска телефона без залипания на Backspace
  function extractRuDigits(raw) {
    var d = raw.replace(/\D/g, "");
    if (!d) return "";
    if (d[0] === "8") d = "7" + d.slice(1);
    if (d[0] !== "7") d = "7" + d;
    return d.slice(0, 11);
  }

  function formatRuPhone(digits) {
    if (!digits || digits.length <= 1) return "";
    var out = "+7";
    if (digits.length > 1) {
      out += " (" + digits.slice(1, 4);
    }
    if (digits.length > 4) {
      out += ") " + digits.slice(4, 7);
    }
    if (digits.length > 7) {
      out += "-" + digits.slice(7, 9);
    }
    if (digits.length > 9) {
      out += "-" + digits.slice(9, 11);
    }
    return out;
  }

  var phoneError = document.getElementById("phoneError");

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      var digits = extractRuDigits(phoneInput.value);
      if (digits.length <= 1) {
        phoneInput.value = "";
      } else {
        phoneInput.value = formatRuPhone(digits);
      }
      if (phoneError && phoneError.textContent) {
        phoneError.textContent = "";
        phoneInput.classList.remove("is-error");
      }
    });

    phoneInput.addEventListener("keydown", function (e) {
      if (e.key === "Backspace") {
        var digits = extractRuDigits(phoneInput.value);
        if (digits.length <= 1) {
          phoneInput.value = "";
        }
      }
    });
  }

  // Отправка формы (показ подтверждения в DOM без alert)
  var nameInput = document.getElementById("name");
  var successText = document.getElementById("successText");
  var resetFormBtn = document.getElementById("resetFormBtn");

  if (leadForm && phoneInput) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var digits = extractRuDigits(phoneInput.value);
      if (digits.length !== 11) {
        phoneInput.classList.add("is-error");
        if (phoneError) {
          phoneError.textContent = "Введите корректный номер телефона (11 цифр).";
        }
        phoneInput.focus();
        return;
      }

      phoneInput.classList.remove("is-error");
      if (phoneError) phoneError.textContent = "";

      var clientName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "";
      if (successText) {
        successText.textContent =
          (clientName ? clientName + ", спасибо! " : "Спасибо! ") +
          "Заявка на номер " + formatRuPhone(digits) +
          " получена. Менеджер «Голд Чойс» свяжется с вами в рабочее время (Пн–Пт, 9:00–18:00).";
      }

      leadForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && leadForm && formSuccess) {
    resetFormBtn.addEventListener("click", function () {
      leadForm.reset();
      if (phoneError) phoneError.textContent = "";
      if (phoneInput) phoneInput.classList.remove("is-error");
      formSuccess.hidden = true;
      leadForm.hidden = false;
      if (nameInput) nameInput.focus();
    });
  }
})();
