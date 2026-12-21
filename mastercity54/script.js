const LEAD_ENDPOINT = "";

(function () {
  "use strict";

  // Mobile navigation drawer
  const burgerBtn = document.getElementById("burger-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function setDrawerOpen(open) {
    if (!burgerBtn || !mobileDrawer) return;
    burgerBtn.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileDrawer.classList.toggle("is-open", open);
  }

  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener("click", () => {
      const isOpen = burgerBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("click", (e) => {
      if (
        mobileDrawer.classList.contains("is-open") &&
        !mobileDrawer.contains(e.target) &&
        !burgerBtn.contains(e.target)
      ) {
        setDrawerOpen(false);
      }
    });
  }

  // Russian phone mask without Backspace stickiness
  function normalizeRuDigits(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits[0] === "8") {
      digits = "7" + digits.slice(1);
    } else if (digits[0] === "9") {
      digits = "7" + digits;
    } else if (digits[0] !== "7") {
      digits = "7" + digits;
    }
    return digits.slice(0, 11);
  }

  function formatRuPhone(digits) {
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

  const form = document.getElementById("request-form");
  const nameInput = document.getElementById("f-name");
  const phoneInput = document.getElementById("f-phone");
  const serviceInput = document.getElementById("f-service");
  const phoneError = document.getElementById("phone-error");
  const formSuccess = document.getElementById("form-success");
  const successText = document.getElementById("success-text");
  const resetBtn = document.getElementById("form-reset-btn");

  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      const val = phoneInput.value;
      const rawDigits = val.replace(/\D/g, "");
      if (rawDigits.length <= 1 && (rawDigits === "" || rawDigits === "7" || rawDigits === "8")) {
        if (e.inputType && e.inputType.startsWith("delete")) {
          phoneInput.value = "";
          phoneError.textContent = "";
          phoneInput.classList.remove("is-invalid");
          return;
        }
      }
      const digits = normalizeRuDigits(val);
      phoneInput.value = formatRuPhone(digits);
      if (digits.length === 11) {
        phoneError.textContent = "";
        phoneInput.classList.remove("is-invalid");
      }
    });

    phoneInput.addEventListener("keydown", (e) => {
      if (e.key === "Backspace") {
        const digits = phoneInput.value.replace(/\D/g, "");
        if (digits.length <= 2 && phoneInput.selectionStart === phoneInput.value.length) {
          e.preventDefault();
          phoneInput.value = "";
          phoneError.textContent = "";
          phoneInput.classList.remove("is-invalid");
        }
      }
    });
  }

  // Prefill service from any card button (.js-pick)
  document.querySelectorAll(".js-pick").forEach((btn) => {
    btn.addEventListener("click", () => {
      const picked = btn.getAttribute("data-service") || "";
      if (form && formSuccess && !formSuccess.hidden) {
        formSuccess.hidden = true;
        form.hidden = false;
      }
      if (serviceInput && picked) {
        serviceInput.value = picked;
      }
      const target = document.getElementById("request");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.setTimeout(() => {
        if (phoneInput) {
          phoneInput.focus({ preventScroll: true });
        }
      }, 450);
    });
  });

  // Form submission
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const digits = normalizeRuDigits(phoneInput ? phoneInput.value : "");
      if (digits.length !== 11) {
        if (phoneError) {
          phoneError.textContent = "Введите корректный номер телефона из 11 цифр.";
        }
        if (phoneInput) {
          phoneInput.classList.add("is-invalid");
          phoneInput.focus();
        }
        return;
      }

      const payload = {
        name: nameInput ? nameInput.value.trim() : "",
        phone: formatRuPhone(digits),
        service: serviceInput ? serviceInput.value.trim() : "",
      };

      if (LEAD_ENDPOINT) {
        try {
          await fetch(LEAD_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } catch (_err) {
          // Keep friendly confirmation even if endpoint is unreachable during local preview
        }
      }

      if (successText) {
        const who = payload.name ? `${payload.name}, спасибо!` : "Спасибо!";
        const topic = payload.service ? ` По теме «${payload.service}»` : "";
        successText.textContent = `${who}${topic} Мы свяжемся по номеру ${payload.phone} в рабочее время (9:00–20:00).`;
      }

      form.hidden = true;
      if (formSuccess) {
        formSuccess.hidden = false;
      }
    });
  }

  if (resetBtn && form && formSuccess) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      if (phoneError) phoneError.textContent = "";
      if (phoneInput) phoneInput.classList.remove("is-invalid");
      formSuccess.hidden = true;
      form.hidden = false;
      if (nameInput) nameInput.focus();
    });
  }
})();
