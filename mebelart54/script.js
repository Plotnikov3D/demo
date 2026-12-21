(function () {
  "use strict";

  // 1. Mobile menu toggle
  var burger = document.querySelector(".burger");
  var mobileMenu = document.getElementById("mobile-menu");

  function closeMenu() {
    if (!burger || !mobileMenu) return;
    burger.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  }

  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      var expanded = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  // 2. Russian phone mask without Backspace stickiness
  var phoneInput = document.getElementById("f-phone");

  function extractRuDigits(raw) {
    var d = raw.replace(/\D/g, "");
    if (!d) return "";
    if (d[0] === "8") d = "7" + d.slice(1);
    else if (d[0] === "9") d = "7" + d;
    else if (d[0] !== "7") d = "7" + d;
    return d.slice(0, 11);
  }

  function formatRuPhone(digits) {
    if (!digits || digits.length <= 1) return "";
    var out = "+7";
    if (digits.length > 1) out += " (" + digits.slice(1, 4);
    if (digits.length > 4) out += ") " + digits.slice(4, 7);
    if (digits.length > 7) out += "-" + digits.slice(7, 9);
    if (digits.length > 9) out += "-" + digits.slice(9, 11);
    return out;
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      var raw = phoneInput.value;
      var onlyDigits = raw.replace(/\D/g, "");
      if (!onlyDigits || onlyDigits === "7" || onlyDigits === "8") {
        phoneInput.value = "";
        return;
      }
      var digits = extractRuDigits(raw);
      phoneInput.value = formatRuPhone(digits);
      clearFieldError(phoneInput);
    });

    phoneInput.addEventListener("keydown", function (e) {
      if (e.key === "Backspace") {
        var digits = phoneInput.value.replace(/\D/g, "");
        if (digits.length <= 1) {
          phoneInput.value = "";
        }
      }
    });
  }

  // 3. Pick service card -> smooth scroll to #request, prefill, focus phone
  var serviceInput = document.getElementById("f-service");
  var requestSection = document.getElementById("request");
  var form = document.getElementById("request-form");
  var successBox = document.getElementById("form-success");
  var successText = document.getElementById("form-success-text");

  function showForm() {
    if (form && successBox) {
      form.hidden = false;
      successBox.hidden = true;
    }
  }

  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var service = btn.getAttribute("data-service") || "";
      showForm();
      if (serviceInput) {
        serviceInput.value = service;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.setTimeout(function () {
        if (phoneInput) phoneInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  // 4. Form validation & clean DOM confirmation (no alert)
  function setFieldError(input, message) {
    if (!input) return;
    var wrap = input.closest(".field");
    if (!wrap) return;
    wrap.classList.add("has-error");
    var err = wrap.querySelector(".field-error");
    if (err) err.textContent = message;
  }

  function clearFieldError(input) {
    if (!input) return;
    var wrap = input.closest(".field");
    if (!wrap) return;
    wrap.classList.remove("has-error");
    var err = wrap.querySelector(".field-error");
    if (err) err.textContent = "";
  }

  var nameInput = document.getElementById("f-name");
  if (nameInput) {
    nameInput.addEventListener("input", function () {
      clearFieldError(nameInput);
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      var nameVal = nameInput ? nameInput.value.trim() : "";
      if (nameVal.length < 2) {
        setFieldError(nameInput, "Укажите, пожалуйста, ваше имя.");
        valid = false;
      } else {
        clearFieldError(nameInput);
      }

      var digits = phoneInput ? extractRuDigits(phoneInput.value) : "";
      if (digits.length !== 11) {
        setFieldError(phoneInput, "Введите корректный номер из 11 цифр.");
        valid = false;
      } else {
        clearFieldError(phoneInput);
      }

      if (!valid) return;

      var chosen = serviceInput ? serviceInput.value.trim() : "";
      if (successText) {
        successText.textContent = chosen
          ? nameVal + ", перезвоним по заявке «" + chosen + "» в рабочее время (Пн–Пт с 10:00 до 20:00)."
          : nameVal + ", перезвоним в рабочее время (Пн–Пт с 10:00 до 20:00) и обсудим ваш проект.";
      }

      form.hidden = true;
      if (successBox) successBox.hidden = false;
      form.reset();
    });
  }

  var resetBtn = document.getElementById("form-reset");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      showForm();
      if (nameInput) nameInput.focus();
    });
  }
})();
