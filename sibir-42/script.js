(() => {
  // Точка подключения Telegram-бота или почты при передаче сайта клиенту
  const LEAD_ENDPOINT = "";

  // ===== МОБИЛЬНОЕ МЕНЮ =====
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", () => {
      const expanded = burgerBtn.getAttribute("aria-expanded") === "true";
      burgerBtn.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        burgerBtn.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  // ===== МАСКА ТЕЛЕФОНА (без залипания Backspace) =====
  function formatRuPhone(raw) {
    let digits = (raw || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits[0] === "8") digits = "7" + digits.slice(1);
    if (digits[0] !== "7") digits = "7" + digits;
    digits = digits.slice(0, 11);

    let res = "+7";
    if (digits.length > 1) res += " (" + digits.slice(1, 4);
    if (digits.length > 4) res += ") " + digits.slice(4, 7);
    if (digits.length > 7) res += "-" + digits.slice(7, 9);
    if (digits.length > 9) res += "-" + digits.slice(9, 11);
    return res;
  }

  const cbPhone = document.getElementById("cbPhone");
  if (cbPhone) {
    cbPhone.addEventListener("input", () => {
      cbPhone.value = formatRuPhone(cbPhone.value);
    });
  }

  // ===== ПОДСТАНОВКА НАПРАВЛЕНИЯ ИЗ КАРТОЧЕК В ФОРМУ =====
  const cbTopic = document.getElementById("cbTopic");
  document.querySelectorAll(".js-pick-topic").forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.dataset.topic;
      if (cbTopic && topic) {
        cbTopic.value = topic;
      }
    });
  });

  // ===== ФОРМА ОБРАТНОГО ЗВОНКА =====
  const callbackForm = document.getElementById("callbackForm");
  const cbError = document.getElementById("cbError");
  const cbSuccess = document.getElementById("cbSuccess");

  if (callbackForm) {
    callbackForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      cbError.hidden = true;

      const phoneDigits = (cbPhone.value || "").replace(/\D/g, "");
      const consent = document.getElementById("cbConsent").checked;

      if (phoneDigits.length < 11) {
        cbError.textContent = "Пожалуйста, введите корректный номер телефона.";
        cbError.hidden = false;
        cbPhone.focus();
        return;
      }
      if (!consent) {
        cbError.textContent = "Подтвердите согласие на обработку данных.";
        cbError.hidden = false;
        return;
      }

      if (LEAD_ENDPOINT) {
        try {
          await fetch(LEAD_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              source: "callback",
              name: (document.getElementById("cbName").value || "").trim(),
              phone: cbPhone.value,
              topic: cbTopic ? cbTopic.value : ""
            })
          });
        } catch (_) {}
      }

      callbackForm.hidden = true;
      cbSuccess.hidden = false;
    });
  }
})();
