// Endpoint для привязки к Telegram-боту или почте при передаче сайта клиенту
const LEAD_ENDPOINT = "";

document.addEventListener("DOMContentLoaded", () => {
  // ===== Mobile menu =====
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("is-open");
      burgerBtn.setAttribute("aria-expanded", String(open));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("is-open");
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ===== Маска телефона (без залипания Backspace) =====
  function formatPhone(raw) {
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

  const phoneInput = document.getElementById("reqPhone");
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      phoneInput.value = formatPhone(phoneInput.value);
    });
  }

  // ===== Подстановка технологии или ипотеки из карточек =====
  const techSelect = document.getElementById("reqTech");
  const mortgageCheck = document.getElementById("reqMortgage");

  document.querySelectorAll("[data-pick-material]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mat = btn.dataset.pickMaterial;
      if (techSelect && mat) techSelect.value = mat;
    });
  });

  document.querySelectorAll("[data-pick-mortgage]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (mortgageCheck) mortgageCheck.checked = true;
    });
  });

  // ===== Простая форма заявки =====
  const leadForm = document.getElementById("leadForm");
  const errorBox = document.getElementById("leadError");
  const successBox = document.getElementById("leadSuccess");
  const successText = document.getElementById("leadSuccessText");

  if (leadForm) {
    leadForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const phoneRaw = (phoneInput ? phoneInput.value : "").trim();
      const digits = phoneRaw.replace(/\D/g, "");
      if (digits.length < 11) {
        if (errorBox) errorBox.textContent = "Укажите корректный номер телефона (11 цифр).";
        if (phoneInput) phoneInput.focus();
        return;
      }

      if (errorBox) errorBox.textContent = "";
      const city = (document.getElementById("reqCity") || {}).value || "Кемерово";
      const tech = techSelect ? techSelect.value : "";
      const name = ((document.getElementById("reqName") || {}).value || "").trim();
      const mortgage = mortgageCheck ? mortgageCheck.checked : false;

      const payload = { source: "request_form", city, tech, name, phone: phoneRaw, mortgage };

      if (LEAD_ENDPOINT) {
        try {
          await fetch(LEAD_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } catch (_) {}
      }

      leadForm.style.display = "none";
      if (successText) {
        successText.textContent =
          `${name ? name + ", " : ""}заявка зафиксирована: ${tech}, регион — ${city}` +
          (mortgage ? " (с консультацией ипотечного брокера)." : ".") +
          ` Менеджер офиса свяжется по номеру ${phoneRaw}.`;
      }
      if (successBox) successBox.classList.add("is-visible");
    });
  }
});
