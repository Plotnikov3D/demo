(function () {
  "use strict";

  // Mobile menu
  var burgerBtn = document.getElementById("burgerBtn");
  var mobileNav = document.getElementById("mobileNav");
  if (burgerBtn && mobileNav) {
    burgerBtn.addEventListener("click", function () {
      var expanded = burgerBtn.getAttribute("aria-expanded") === "true";
      burgerBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        burgerBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Phone mask (no Backspace sticking)
  var phoneInput = document.getElementById("userPhone");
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
    if (!digits || digits === "7") return "";
    var out = "+7";
    var rest = digits.slice(1);
    if (rest.length > 0) {
      out += " (" + rest.slice(0, 3);
    }
    if (digits.length > 4) {
      out += ") " + rest.slice(3, 6);
    }
    if (digits.length > 7) {
      out += "-" + rest.slice(6, 8);
    }
    if (digits.length > 9) {
      out += "-" + rest.slice(8, 10);
    }
    return out;
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      var digits = extractRuDigits(phoneInput.value);
      phoneInput.value = formatRuPhone(digits);
      if (digits.length === 11) {
        phoneInput.classList.remove("is-invalid");
        if (phoneError) phoneError.hidden = true;
      }
    });
    phoneInput.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && phoneInput.value === "+7") {
        phoneInput.value = "";
      }
    });
  }

  // Service pickers -> smooth scroll to #request and prefill
  var serviceInput = document.getElementById("userService");
  var requestSection = document.getElementById("request");

  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var chosen = btn.getAttribute("data-service") || "";
      if (serviceInput && chosen) {
        serviceInput.value = chosen;
      }
      if (formSuccess && leadForm && !formSuccess.hidden) {
        formSuccess.hidden = true;
        leadForm.hidden = false;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.setTimeout(function () {
        if (phoneInput) phoneInput.focus({ preventScroll: true });
      }, 420);
    });
  });

  // Form submit validation & DOM confirmation
  var leadForm = document.getElementById("leadForm");
  var formSuccess = document.getElementById("formSuccess");
  var successSummary = document.getElementById("successSummary");
  var resetFormBtn = document.getElementById("resetFormBtn");

  if (leadForm && phoneInput) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var digits = extractRuDigits(phoneInput.value);
      if (digits.length !== 11) {
        phoneInput.classList.add("is-invalid");
        if (phoneError) phoneError.hidden = false;
        phoneInput.focus();
        return;
      }
      phoneInput.classList.remove("is-invalid");
      if (phoneError) phoneError.hidden = true;

      var nameVal = (document.getElementById("userName").value || "").trim();
      var srvVal = (serviceInput ? serviceInput.value : "").trim();
      var formattedPhone = formatRuPhone(digits);

      var prefix = nameVal ? nameVal + ", запрос" : "Запрос";
      var srvPart = srvVal ? " («" + srvVal + "»)" : "";
      if (successSummary) {
        successSummary.textContent = prefix + " по номеру " + formattedPhone + srvPart + " сформирован. Для быстрой оценки по фото напишите Павлу в мессенджер:";
      }
      leadForm.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && leadForm && formSuccess) {
    resetFormBtn.addEventListener("click", function () {
      formSuccess.hidden = true;
      leadForm.hidden = false;
      if (phoneInput) phoneInput.focus();
    });
  }
})();
