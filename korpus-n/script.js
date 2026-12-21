(function () {
  "use strict";

  // Mobile menu toggle
  var burger = document.querySelector(".burger");
  var mobileMenu = document.getElementById("mobile-menu");

  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      var expanded = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        burger.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // Prefill request form and focus phone
  var topicInput = document.getElementById("lead-topic");
  var phoneInput = document.getElementById("lead-phone");
  var requestSection = document.getElementById("request");
  var form = document.getElementById("lead-form");
  var formSuccess = document.getElementById("form-success");
  var phoneError = document.getElementById("phone-error");
  var successSummary = document.getElementById("success-summary");
  var resetBtn = document.getElementById("reset-form");

  function showFormIfHidden() {
    if (form && formSuccess && form.hidden) {
      form.hidden = false;
      formSuccess.hidden = true;
    }
  }

  function jumpToRequest(presetText) {
    showFormIfHidden();
    if (topicInput && presetText) {
      topicInput.value = presetText;
    }
    if (requestSection) {
      requestSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.setTimeout(function () {
      if (phoneInput) {
        phoneInput.focus({ preventScroll: true });
      }
    }, 420);
  }

  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      jumpToRequest(btn.getAttribute("data-pick") || "");
    });
  });

  document.querySelectorAll("[data-pick-preset]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      jumpToRequest(link.getAttribute("data-pick-preset") || "");
    });
  });

  // Russian phone mask without Backspace sticking
  function extractRuDigits(raw) {
    var digits = String(raw || "").replace(/\D/g, "");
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
    var out = "+7";
    if (digits.length > 1) out += " (" + digits.slice(1, 4);
    if (digits.length > 4) out += ") " + digits.slice(4, 7);
    if (digits.length > 7) out += "-" + digits.slice(7, 9);
    if (digits.length > 9) out += "-" + digits.slice(9, 11);
    return out;
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      var digits = extractRuDigits(phoneInput.value);
      if (digits.length <= 1) {
        phoneInput.value = "";
      } else {
        phoneInput.value = formatRuPhone(digits);
      }
      if (phoneError) phoneError.textContent = "";
    });

    phoneInput.addEventListener("keydown", function (e) {
      if (e.key === "Backspace") {
        var digits = extractRuDigits(phoneInput.value);
        if (digits.length <= 1) {
          phoneInput.value = "";
          return;
        }
        var selStart = phoneInput.selectionStart;
        var selEnd = phoneInput.selectionEnd;
        if (selStart === selEnd && selStart === phoneInput.value.length) {
          var nextChar = phoneInput.value.slice(-1);
          if (/\D/.test(nextChar)) {
            e.preventDefault();
            var trimmed = digits.slice(0, -1);
            phoneInput.value = trimmed.length <= 1 ? "" : formatRuPhone(trimmed);
          }
        }
      }
    });
  }

  // Form submission
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var digits = extractRuDigits(phoneInput ? phoneInput.value : "");
      if (digits.length !== 11) {
        if (phoneError) {
          phoneError.textContent = "Введите полный номер телефона (11 цифр).";
        }
        if (phoneInput) phoneInput.focus();
        return;
      }

      if (phoneError) phoneError.textContent = "";
      var nameVal = (document.getElementById("lead-name") || {}).value || "";
      var topicVal = topicInput ? topicInput.value.trim() : "";

      if (successSummary) {
        var parts = [];
        parts.push((nameVal.trim() ? nameVal.trim() + ", спасибо! " : "Спасибо! ") + "Заявка зафиксирована на номер " + formatRuPhone(digits) + ".");
        if (topicVal) {
          parts.push("Запрос: «" + topicVal + "».");
        }
        parts.push("Менеджер «Корпус-Н» свяжется в рабочее время: ПН–ПТ с 10:00 до 19:00.");
        successSummary.textContent = parts.join(" ");
      }

      form.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }

  if (resetBtn && form && formSuccess) {
    resetBtn.addEventListener("click", function () {
      form.reset();
      form.hidden = false;
      formSuccess.hidden = true;
      if (phoneError) phoneError.textContent = "";
      if (phoneInput) phoneInput.focus();
    });
  }
})();
