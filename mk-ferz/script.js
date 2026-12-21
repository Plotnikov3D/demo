(function () {
  "use strict";

  // Mobile menu toggle
  var burgerBtn = document.getElementById("burgerBtn");
  var siteNav = document.getElementById("siteNav");

  if (burgerBtn && siteNav) {
    burgerBtn.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
      burgerBtn.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        burgerBtn.setAttribute("aria-expanded", "false");
        burgerBtn.setAttribute("aria-label", "Открыть меню");
      });
    });
  }

  // Smooth scroll & prefill form topic from any .js-pick button
  var requestSection = document.getElementById("request");
  var topicInput = document.getElementById("leadTopic");
  var phoneInput = document.getElementById("leadPhone");
  var nameInput = document.getElementById("leadName");
  var noteInput = document.getElementById("leadNote");
  var leadForm = document.getElementById("leadForm");
  var formSuccess = document.getElementById("formSuccess");
  var formSuccessText = document.getElementById("formSuccessText");
  var formResetBtn = document.getElementById("formResetBtn");
  var phoneError = document.getElementById("phoneError");

  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      var pickValue = btn.getAttribute("data-pick");
      if (btn.tagName.toLowerCase() === "a") {
        event.preventDefault();
      }

      if (leadForm && formSuccess && !formSuccess.hidden) {
        formSuccess.hidden = true;
        leadForm.hidden = false;
      }

      if (topicInput && pickValue) {
        topicInput.value = pickValue;
      }

      if (requestSection) {
        requestSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      window.setTimeout(function () {
        if (phoneInput) {
          phoneInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  // Russian phone mask without Backspace sticking
  function getRuDigits(raw) {
    var digits = raw.replace(/\D/g, "");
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

  function clearPhoneError() {
    if (phoneInput) phoneInput.classList.remove("is-invalid");
    if (phoneError) phoneError.textContent = "";
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", function () {
      clearPhoneError();
      var digits = getRuDigits(phoneInput.value);
      if (digits.length <= 1) {
        phoneInput.value = "";
        return;
      }
      phoneInput.value = formatRuPhone(digits);
    });

    phoneInput.addEventListener("keydown", function (event) {
      if (event.key === "Backspace") {
        var digits = getRuDigits(phoneInput.value);
        if (digits.length <= 1) {
          phoneInput.value = "";
        }
      }
    });
  }

  // Form submit with inline confirmation (no alert())
  if (leadForm && phoneInput && formSuccess && formSuccessText) {
    leadForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var digits = getRuDigits(phoneInput.value);

      if (digits.length !== 11) {
        phoneInput.classList.add("is-invalid");
        if (phoneError) {
          phoneError.textContent = "Введите корректный номер телефона из 11 цифр.";
        }
        phoneInput.focus();
        return;
      }

      clearPhoneError();
      var clientName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "";
      var clientTopic = topicInput && topicInput.value.trim() ? topicInput.value.trim() : "";
      var formattedPhone = formatRuPhone(digits);

      var parts = [];
      if (clientName) {
        parts.push(clientName + ", мы приняли вашу заявку");
      } else {
        parts.push("Мы приняли вашу заявку");
      }
      parts.push("на номер " + formattedPhone);
      if (clientTopic) {
        parts.push("по направлению «" + clientTopic + "»");
      }

      formSuccessText.textContent =
        parts.join(" ") +
        ". Чтобы ускорить встречу с дизайнером, можно также позвонить по телефону +7 (383) 255-82-92 или написать в Telegram @design_mkferz.";

      leadForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (formResetBtn && leadForm && formSuccess) {
    formResetBtn.addEventListener("click", function () {
      leadForm.reset();
      if (noteInput) noteInput.value = "";
      clearPhoneError();
      formSuccess.hidden = true;
      leadForm.hidden = false;
      if (nameInput) nameInput.focus();
    });
  }
})();
