// Endpoint для подключения Telegram-бота или почты при передаче сайта клиенту
const LEAD_ENDPOINT = "";

(function () {
  // Mobile menu toggle
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      burgerBtn.setAttribute("aria-expanded", String(!isOpen));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Phone mask (safe Backspace)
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

  const contactPhone = document.getElementById("contactPhone");
  if (contactPhone) {
    contactPhone.addEventListener("input", () => {
      contactPhone.value = formatPhone(contactPhone.value);
    });
  }

  // Catalog "Select fence" -> prefill contact form comment
  const contactComment = document.getElementById("contactComment");
  document.querySelectorAll(".js-pick-fence").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fence = btn.dataset.fence;
      if (contactComment && fence) {
        contactComment.value = "Интересует: " + fence + ". Подскажите точную стоимость под наш участок.";
      }
    });
  });

  // Contact form submit
  const contactForm = document.getElementById("contactForm");
  const contactFormStatus = document.getElementById("contactFormStatus");
  if (contactForm && contactFormStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = contactForm.querySelector('input[name="name"]');
      const phoneInput = contactForm.querySelector('input[name="phone"]');
      const name = nameInput ? nameInput.value.trim() : "";
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const digits = phone.replace(/\D/g, "");

      if (name.length < 2) {
        contactFormStatus.textContent = "Пожалуйста, укажите ваше имя.";
        contactFormStatus.className = "form-status is-err";
        return;
      }
      if (digits.length < 11) {
        contactFormStatus.textContent = "Введите корректный номер телефона (11 цифр).";
        contactFormStatus.className = "form-status is-err";
        return;
      }

      if (LEAD_ENDPOINT) {
        fetch(LEAD_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            source: "contact_form",
            name,
            phone,
            comment: contactComment ? contactComment.value.trim() : "",
          }),
        }).catch(() => {});
      }

      contactFormStatus.textContent = "Заявка принята (демо-режим). Мы подготовим расчёт и свяжемся с вами.";
      contactFormStatus.className = "form-status is-ok";
      contactForm.reset();
    });
  }
})();
