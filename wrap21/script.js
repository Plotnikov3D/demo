(function () {
  "use strict";

  // Mobile menu
  var burgerBtn = document.getElementById("burgerBtn");
  var mobileMenu = document.getElementById("mobileMenu");

  function closeMenu() {
    if (!burgerBtn || !mobileMenu) return;
    burgerBtn.classList.remove("is-open");
    burgerBtn.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  }

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", function () {
      var isOpen = mobileMenu.hidden;
      mobileMenu.hidden = !isOpen;
      burgerBtn.classList.toggle("is-open", isOpen);
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Phone mask without Backspace lock
  var phoneInput = document.getElementById("clientPhone");
  var phoneError = document.getElementById("phoneError");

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
    if (!digits) return "";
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

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      var digits = extractRuDigits(phoneInput.value);
      if (digits === "7" || digits === "") {
        phoneInput.value = "";
      } else {
        phoneInput.value = formatRuPhone(digits);
      }
      if (phoneError && !phoneError.hidden && digits.length === 11) {
        phoneError.hidden = true;
        phoneInput.classList.remove("is-invalid");
      }
    });

    phoneInput.addEventListener("keydown", function (e) {
      if (e.key === "Backspace") {
        var digits = extractRuDigits(phoneInput.value);
        if (digits.length <= 2 && phoneInput.selectionStart === phoneInput.value.length) {
          phoneInput.value = "";
          e.preventDefault();
        }
      }
    });
  }

  // Service pickers -> scroll to #request, prefill, focus phone
  var serviceField = document.getElementById("clientService");
  var requestSection = document.getElementById("request");

  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var picked = btn.getAttribute("data-service") || "";
      if (serviceField && picked) {
        var current = serviceField.value.trim();
        if (!current) {
          serviceField.value = picked;
        } else if (current.indexOf(picked) === -1) {
          serviceField.value = current + "; " + picked;
        }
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

  // Form submit validation
  var form = document.getElementById("requestForm");
  var nameInput = document.getElementById("clientName");
  var consentCheck = document.getElementById("consentCheck");
  var consentError = document.getElementById("consentError");
  var formSuccess = document.getElementById("formSuccess");
  var formSuccessText = document.getElementById("formSuccessText");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var digits = extractRuDigits(phoneInput ? phoneInput.value : "");
      var validPhone = digits.length === 11;
      var validConsent = consentCheck ? consentCheck.checked : true;

      if (phoneError) phoneError.hidden = validPhone;
      if (phoneInput) phoneInput.classList.toggle("is-invalid", !validPhone);
      if (consentError) consentError.hidden = validConsent;

      if (!validPhone) {
        if (phoneInput) phoneInput.focus();
        return;
      }
      if (!validConsent) {
        if (consentCheck) consentCheck.focus();
        return;
      }

      var userName = nameInput ? nameInput.value.trim() : "";
      var task = serviceField ? serviceField.value.trim() : "";
      var msg = (userName ? userName + ", мы " : "Мы ") + "зафиксировали ваш номер " + formatRuPhone(digits);
      if (task) {
        msg += " по задаче «" + task + "»";
      }
      msg += ". Свяжемся с вами в рабочее время, либо напишите сразу в Telegram @wrap21studio.";

      if (formSuccessText) formSuccessText.textContent = msg;
      if (formSuccess) formSuccess.hidden = false;

      form.reset();
      if (consentCheck) consentCheck.checked = true;
    });
  }
})();
