(function () {
  "use strict";

  // Мобильное меню
  const burger = document.querySelector(".burger");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMenuOpen(open) {
    if (!burger || !mobileMenu) return;
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    mobileMenu.hidden = !open;
  }

  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      setMenuOpen(mobileMenu.hidden);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenuOpen(false);
    });
  }

  // Фильтрация карточек проектов
  const filterTabs = document.querySelectorAll(".filter-tab");
  const projectCards = document.querySelectorAll(".project-card");

  filterTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const filter = tab.getAttribute("data-filter") || "all";

      filterTabs.forEach(function (btn) {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach(function (card) {
        const category = card.getAttribute("data-category") || "";
        const show = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Предзаполнение заявки по клику на карточку/кнопку
  const requestSection = document.getElementById("request");
  const interestInput = document.getElementById("user-interest");
  const phoneInput = document.getElementById("user-phone");
  const nameInput = document.getElementById("user-name");
  const phoneError = document.getElementById("phone-error");
  const formSuccess = document.getElementById("form-success");
  const formSuccessText = document.getElementById("form-success-text");

  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const service = btn.getAttribute("data-service") || "";
      if (interestInput && service) {
        interestInput.value = service;
      }
      if (formSuccess) {
        formSuccess.hidden = true;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.setTimeout(function () {
        if (phoneInput) phoneInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  // Российская маска телефона без залипания на Backspace
  function extractRuDigits(raw) {
    let digits = (raw || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits[0] === "8") {
      digits = "7" + digits.slice(1);
    } else if (digits[0] !== "7") {
      digits = "7" + digits;
    }
    return digits.slice(0, 11);
  }

  function formatRuPhone(raw) {
    const digits = extractRuDigits(raw);
    if (!digits || digits.length <= 1) return "";

    let out = "+7 (" + digits.slice(1, 4);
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

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      const raw = phoneInput.value;
      const digitsOnly = raw.replace(/\D/g, "");
      if (!digitsOnly || digitsOnly === "7") {
        phoneInput.value = "";
      } else {
        phoneInput.value = formatRuPhone(raw);
      }
      phoneInput.classList.remove("is-invalid");
      if (phoneError) phoneError.textContent = "";
    });

    phoneInput.addEventListener("blur", function () {
      const digits = extractRuDigits(phoneInput.value);
      if (digits.length > 0 && digits.length < 11) {
        phoneInput.classList.add("is-invalid");
        if (phoneError) phoneError.textContent = "Введите полный номер телефона из 11 цифр.";
      }
    });
  }

  // Отправка формы (клиентское подтверждение в DOM)
  const requestForm = document.getElementById("request-form");
  if (requestForm) {
    requestForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const digits = extractRuDigits(phoneInput ? phoneInput.value : "");

      if (digits.length !== 11) {
        if (phoneInput) {
          phoneInput.classList.add("is-invalid");
          phoneInput.focus();
        }
        if (phoneError) {
          phoneError.textContent = "Укажите корректный номер телефона (11 цифр).";
        }
        return;
      }

      if (phoneError) phoneError.textContent = "";
      if (phoneInput) phoneInput.classList.remove("is-invalid");

      const userName = nameInput && nameInput.value.trim() ? nameInput.value.trim() + ", " : "";
      const chosen = interestInput && interestInput.value.trim()
        ? " По вопросу: «" + interestInput.value.trim() + "»."
        : "";

      if (formSuccessText) {
        formSuccessText.textContent =
          userName + "заявка на номер " + phoneInput.value + " зафиксирована." + chosen + " Перезвоним в рабочее время или напишите напрямую в MAX / Telegram.";
      }
      if (formSuccess) {
        formSuccess.hidden = false;
      }
      requestForm.reset();
    });
  }
})();
