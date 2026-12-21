document.addEventListener("DOMContentLoaded", function () {
  var burger = document.querySelector(".burger");
  var mobileMenu = document.getElementById("mobile-menu");

  if (burger && mobileMenu) {
    burger.addEventListener("click", function () {
      var expanded = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!expanded));
      burger.classList.toggle("is-open", !expanded);
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        burger.setAttribute("aria-expanded", "false");
        burger.classList.remove("is-open");
        mobileMenu.hidden = true;
      });
    });
  }

  var form = document.getElementById("request-form");
  var phoneInput = document.getElementById("f-phone");
  var interestInput = document.getElementById("f-interest");
  var nameInput = document.getElementById("f-name");
  var phoneError = document.getElementById("phone-error");
  var successBox = document.getElementById("form-success");
  var successText = document.getElementById("form-success-text");
  var resetBtn = document.getElementById("form-reset-btn");
  var requestSection = document.getElementById("request");

  function extractDigits(value) {
    var d = value.replace(/\D/g, "");
    if (!d) return "";
    if (d[0] === "8") {
      d = "7" + d.slice(1);
    } else if (d[0] === "9") {
      d = "7" + d;
    } else if (d[0] !== "7") {
      d = "7" + d;
    }
    return d.slice(0, 11);
  }

  function formatRuPhone(digits) {
    if (!digits || digits === "7") return "";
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
      var raw = phoneInput.value;
      var digits = extractDigits(raw);
      if (!digits || digits.length <= 1) {
        phoneInput.value = "";
      } else {
        phoneInput.value = formatRuPhone(digits);
      }
      if (phoneError && !phoneError.hidden && digits.length === 11) {
        phoneError.hidden = true;
        phoneInput.classList.remove("is-error");
      }
    });

    phoneInput.addEventListener("keydown", function (e) {
      if (e.key === "Backspace") {
        var digits = extractDigits(phoneInput.value);
        if (digits.length <= 1) {
          phoneInput.value = "";
        }
      }
    });
  }

  document.querySelectorAll(".js-pick").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var pick = btn.getAttribute("data-pick");
      if (pick && interestInput) {
        interestInput.value = pick;
      }
      if (form) {
        form.querySelectorAll("button[type='submit']").forEach(function (b) {
          b.disabled = false;
          b.textContent = "Отправить заявку";
        });
      }
      if (phoneError) phoneError.hidden = true;
      if (phoneInput) phoneInput.classList.remove("is-error");
      if (requestSection) {
        e.preventDefault();
        if (successBox && !successBox.hidden) {
          successBox.hidden = true;
        }
        requestSection.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(function () {
          if (phoneInput) {
            phoneInput.focus({ preventScroll: true });
          }
        }, 420);
      }
    });
  });

  if (form && phoneInput) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var digits = extractDigits(phoneInput.value);
      if (digits.length !== 11) {
        phoneInput.classList.add("is-error");
        if (phoneError) phoneError.hidden = false;
        phoneInput.focus();
        return;
      }

      phoneInput.classList.remove("is-error");
      if (phoneError) phoneError.hidden = true;

      var clientName = nameInput && nameInput.value.trim() ? nameInput.value.trim() + ", " : "";
      var topic = interestInput && interestInput.value.trim() ? " («" + interestInput.value.trim() + "»)" : "";
      if (successText) {
        successText.textContent =
          clientName +
          "спасибо за обращение" +
          topic +
          ". Мы перезвоним по номеру " +
          formatRuPhone(digits) +
          " с 9:00 до 21:00.";
      }
      if (successBox) {
        successBox.hidden = false;
      }
      form.querySelectorAll("button[type='submit']").forEach(function (b) {
        b.disabled = true;
      });
    });
  }

  if (resetBtn && form) {
    resetBtn.addEventListener("click", function () {
      form.reset();
      if (successBox) successBox.hidden = true;
      if (phoneError) phoneError.hidden = true;
      if (phoneInput) phoneInput.classList.remove("is-error");
      form.querySelectorAll("button[type='submit']").forEach(function (b) {
        b.disabled = false;
      });
      if (nameInput) nameInput.focus();
    });
  }
});
