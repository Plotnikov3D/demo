(function () {
  "use strict";

  // Mobile menu
  var burgerBtn = document.getElementById("burgerBtn");
  var mobileMenu = document.getElementById("mobileMenu");

  function setMenuOpen(open) {
    if (!burgerBtn || !mobileMenu) return;
    burgerBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileMenu.hidden = !open;
  }

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", function () {
      var expanded = burgerBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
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

  // Pick service / direction -> scroll to #request, prefill textarea, focus phone
  var itemField = document.getElementById("userItem");
  var phoneInput = document.getElementById("userPhone");
  var requestSection = document.getElementById("request");

  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var selected = btn.getAttribute("data-item") || "";
      if (itemField && selected) {
        itemField.value = selected;
      }
      if (requestSection) {
        requestSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (phoneInput) {
        window.setTimeout(function () {
          phoneInput.focus({ preventScroll: true });
        }, 420);
      }
    });
  });

  // Russian phone mask without Backspace sticking
  function extractDigits(value) {
    return (value || "").replace(/\D/g, "");
  }

  function normalizePhoneDigits(raw) {
    var d = extractDigits(raw);
    if (!d) return "";
    if (d[0] === "8") d = "7" + d.slice(1);
    if (d[0] === "9") d = "7" + d;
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

  var phoneErr = document.getElementById("phoneErr");
  var consentCheck = document.getElementById("consentCheck");
  var consentErr = document.getElementById("consentErr");
  var form = document.getElementById("requestForm");
  var formSuccess = document.getElementById("formSuccess");
  var formSuccessText = document.getElementById("formSuccessText");

  if (phoneInput) {
    phoneInput.addEventListener("input", function (e) {
      var raw = phoneInput.value;
      var digitsRaw = extractDigits(raw);

      if (digitsRaw === "" || digitsRaw === "7" || raw === "+") {
        phoneInput.value = "";
        phoneInput.classList.remove("is-invalid");
        if (phoneErr) phoneErr.textContent = "";
        return;
      }

      if (e.inputType === "deleteContentBackward") {
        var normDel = normalizePhoneDigits(raw);
        if (normDel.length <= 1) {
          phoneInput.value = "";
        } else {
          phoneInput.value = formatRuPhone(normDel);
        }
        return;
      }

      var digits = normalizePhoneDigits(raw);
      phoneInput.value = formatRuPhone(digits);
      if (digits.length === 11) {
        phoneInput.classList.remove("is-invalid");
        if (phoneErr) phoneErr.textContent = "";
      }
    });

    phoneInput.addEventListener("keydown", function (e) {
      if (e.key === "Backspace") {
        var val = phoneInput.value;
        var pos = phoneInput.selectionStart;
        var end = phoneInput.selectionEnd;
        if (pos === end && pos > 0) {
          var prevChar = val[pos - 1];
          if (/[\s()\-]/.test(prevChar)) {
            e.preventDefault();
            var d = extractDigits(val.slice(0, pos)).slice(0, -1);
            var tail = extractDigits(val.slice(pos));
            var merged = normalizePhoneDigits(d + tail);
            phoneInput.value = merged.length <= 1 ? "" : formatRuPhone(merged);
          }
        }
      }
    });

    phoneInput.addEventListener("paste", function () {
      window.setTimeout(function () {
        var digits = normalizePhoneDigits(phoneInput.value);
        phoneInput.value = formatRuPhone(digits);
      }, 0);
    });
  }

  if (consentCheck && consentErr) {
    consentCheck.addEventListener("change", function () {
      if (consentCheck.checked) consentErr.textContent = "";
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      var digits = phoneInput ? normalizePhoneDigits(phoneInput.value) : "";
      if (digits.length !== 11) {
        valid = false;
        if (phoneInput) {
          phoneInput.classList.add("is-invalid");
          phoneInput.focus();
        }
        if (phoneErr) phoneErr.textContent = "Введите корректный номер из 11 цифр.";
      } else {
        if (phoneInput) phoneInput.classList.remove("is-invalid");
        if (phoneErr) phoneErr.textContent = "";
      }

      if (consentCheck && !consentCheck.checked) {
        valid = false;
        if (consentErr) consentErr.textContent = "Необходимо согласие на обработку данных.";
      } else if (consentErr) {
        consentErr.textContent = "";
      }

      if (!valid) {
        if (formSuccess) formSuccess.hidden = true;
        return;
      }

      var nameEl = document.getElementById("userName");
      var nameVal = nameEl ? nameEl.value.trim() : "";
      var itemVal = itemField ? itemField.value.trim() : "";
      var msg = (nameVal ? nameVal + ", " : "") + "мы получили ваш номер " + formatRuPhone(digits);
      if (itemVal) {
        msg += " по запросу «" + itemVal + "»";
      }
      msg += ". Демо-форма: для быстрой связи позвоните +7 (923) 733-03-63 или напишите в MAX.";

      if (formSuccessText) formSuccessText.textContent = msg;
      if (formSuccess) formSuccess.hidden = false;

      form.reset();
      if (consentCheck) consentCheck.checked = true;
    });
  }
})();
