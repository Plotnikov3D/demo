(function () {
  "use strict";

  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  function closeMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Elements
  const leadForm = document.getElementById("leadForm");
  const nameInput = document.getElementById("clientName");
  const phoneInput = document.getElementById("clientPhone");
  const emailInput = document.getElementById("clientEmail");
  const orderInput = document.getElementById("orderText");
  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const emailError = document.getElementById("emailError");
  const formSuccess = document.getElementById("formSuccess");
  const formSuccessText = document.getElementById("formSuccessText");
  const formReset = document.getElementById("formReset");

  // Service / product pick buttons
  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.getAttribute("data-item") || "";
      const target = document.getElementById("request");

      if (formSuccess && !formSuccess.hidden) {
        formSuccess.hidden = true;
      }

      if (orderInput && item) {
        orderInput.value = item;
      }

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      window.setTimeout(function () {
        if (phoneInput) {
          phoneInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  // Russian phone mask without Backspace sticking
  function extractRuDigits(value) {
    let digits = String(value || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits[0] === "8") {
      digits = "7" + digits.slice(1);
    } else if (digits[0] !== "7") {
      digits = "7" + digits;
    }
    return digits.slice(0, 11);
  }

  function formatRuPhone(digits) {
    if (!digits || digits.length <= 1) return "";
    let out = "+7";
    if (digits.length > 1) out += " (" + digits.slice(1, 4);
    if (digits.length > 4) out += ") " + digits.slice(4, 7);
    if (digits.length > 7) out += "-" + digits.slice(7, 9);
    if (digits.length > 9) out += "-" + digits.slice(9, 11);
    return out;
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      const digits = extractRuDigits(phoneInput.value);
      if (digits.length <= 1) {
        phoneInput.value = "";
      } else {
        phoneInput.value = formatRuPhone(digits);
      }
      if (phoneError) phoneError.textContent = "";
      phoneInput.classList.remove("is-invalid");
    });

    phoneInput.addEventListener("keydown", function (e) {
      if (e.key === "Backspace") {
        const digits = extractRuDigits(phoneInput.value);
        if (digits.length <= 1) {
          phoneInput.value = "";
        }
      }
    });
  }

  function clearFieldState(input, errorEl) {
    if (errorEl) errorEl.textContent = "";
    if (input) input.classList.remove("is-invalid");
  }

  if (nameInput) {
    nameInput.addEventListener("input", function () {
      clearFieldState(nameInput, nameError);
    });
  }

  if (emailInput) {
    emailInput.addEventListener("input", function () {
      clearFieldState(emailInput, emailError);
    });
  }

  // Form submission & validation
  if (leadForm) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();

      let valid = true;
      const nameVal = nameInput ? nameInput.value.trim() : "";
      const phoneDigits = phoneInput ? extractRuDigits(phoneInput.value) : "";
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const orderVal = orderInput ? orderInput.value.trim() : "";

      clearFieldState(nameInput, nameError);
      clearFieldState(phoneInput, phoneError);
      clearFieldState(emailInput, emailError);

      if (nameVal.length < 2) {
        if (nameError) nameError.textContent = "Укажите, пожалуйста, ваше имя.";
        if (nameInput) nameInput.classList.add("is-invalid");
        valid = false;
      }

      if (phoneDigits.length !== 11) {
        if (phoneError) phoneError.textContent = "Введите полный номер телефона (11 цифр).";
        if (phoneInput) phoneInput.classList.add("is-invalid");
        valid = false;
      }

      if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (emailError) emailError.textContent = "Проверьте корректность адреса email.";
        if (emailInput) emailInput.classList.add("is-invalid");
        valid = false;
      }

      if (!valid) return;

      if (formSuccess && formSuccessText) {
        const subjectPart = orderVal ? " по направлению «" + orderVal + "»" : "";
        formSuccessText.textContent =
          nameVal +
          ", ваша заявка" +
          subjectPart +
          " принята к демонстрации. Номер для связи: " +
          formatRuPhone(phoneDigits) +
          ". Для оперативного расчёта позвоните +7 (983) 321-53-66 или напишите в Telegram / MAX.";
        formSuccess.hidden = false;
        formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  if (formReset && leadForm && formSuccess) {
    formReset.addEventListener("click", function () {
      leadForm.reset();
      formSuccess.hidden = true;
      if (nameInput) nameInput.focus({ preventScroll: true });
    });
  }
})();
