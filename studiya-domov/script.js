(function () {
  // URL для отправки заявок (подключается при передаче сайта клиенту: Telegram-бот или почта)
  const LEAD_ENDPOINT = "";

  // Мобильное меню
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.hasAttribute("hidden");
      if (isHidden) {
        mobileMenu.removeAttribute("hidden");
        burgerBtn.setAttribute("aria-expanded", "true");
      } else {
        mobileMenu.setAttribute("hidden", "");
        burgerBtn.setAttribute("aria-expanded", "false");
      }
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.setAttribute("hidden", "");
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Маска телефона (без залипания при Backspace)
  function formatPhone(value) {
    let digits = (value || "").replace(/\D/g, "");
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

  document.querySelectorAll('input[type="tel"]').forEach((input) => {
    input.addEventListener("input", () => {
      input.value = formatPhone(input.value);
    });
  });

  // Подстановка выбранного направления из каталога в форму заявки
  const reqComment = document.getElementById("reqComment");
  document.querySelectorAll(".js-pick-project").forEach((btn) => {
    btn.addEventListener("click", () => {
      const project = btn.dataset.project;
      if (reqComment && project) {
        reqComment.value = `Интересует направление: ${project}. Подскажите по типовым планировкам и стоимости.`;
      }
    });
  });

  // Форма обратной связи
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const contactError = document.getElementById("contactError");
    const contactOk = document.getElementById("contactOk");

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const phone = document.getElementById("reqPhone");
      const digits = (phone.value || "").replace(/\D/g, "");
      if (digits.length < 11) {
        contactError.textContent = "Введите корректный номер телефона для обратной связи.";
        contactError.hidden = false;
        contactOk.hidden = true;
        phone.focus();
        return;
      }

      contactError.hidden = true;
      contactOk.hidden = false;

      if (LEAD_ENDPOINT) {
        const fd = new FormData(contactForm);
        fetch(LEAD_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(fd.entries()))
        }).catch(() => {});
      }

      contactForm.reset();
    });
  }
})();
