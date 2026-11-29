document.addEventListener("DOMContentLoaded", () => {
  const { TRANSLATIONS, setLanguage, getCurrentLanguage, getNestedValue } = window.PortfolioI18N;

  // 1. Initialize language
  setLanguage(getCurrentLanguage());

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.getAttribute("data-lang-btn");
      setLanguage(targetLang);
    });
  });

  // 2. Mobile navigation drawer toggle + Escape key accessibility
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  const closeMobileMenu = () => {
    if (mobileMenu && mobileMenuBtn) {
      mobileMenu.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  };

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
      mobileMenu.classList.toggle("hidden");
    });

    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
        closeMobileMenu();
        mobileMenuBtn.focus();
      }
    });
  }

  // 3. Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  const PUBLIC_EMAIL = "nurislamsyrgabayev@gmail.com";

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener("click", async () => {
      const lang = getCurrentLanguage();
      const msg = getNestedValue(TRANSLATIONS[lang], "contact.copiedMsg") || "Copied!";
      try {
        await navigator.clipboard.writeText(PUBLIC_EMAIL);
        copyFeedback.textContent = msg;
        copyFeedback.classList.remove("hidden");
        setTimeout(() => copyFeedback.classList.add("hidden"), 2500);
      } catch (_) {
        copyFeedback.textContent = PUBLIC_EMAIL;
        copyFeedback.classList.remove("hidden");
      }
    });
  }

  // 4. Client-side validated mailto composer
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const lang = getCurrentLanguage();
      const dict = TRANSLATIONS[lang];
      const nameVal = document.getElementById("sender-name").value.trim();
      const subjectVal = document.getElementById("email-subject").value.trim();
      const messageVal = document.getElementById("email-message").value.trim();

      if (!nameVal || !subjectVal || !messageVal) {
        formFeedback.textContent = getNestedValue(dict, "contact.errEmpty");
        formFeedback.className = "text-xs font-medium text-rose-600";
        formFeedback.classList.remove("hidden");
        return;
      }

      const encodedSubject = encodeURIComponent(`[Portfolio] ${subjectVal} — ${nameVal}`);
      const encodedBody = encodeURIComponent(`From: ${nameVal}\n\n${messageVal}`);
      const mailtoUrl = `mailto:${PUBLIC_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;

      formFeedback.textContent = getNestedValue(dict, "contact.successMsg");
      formFeedback.className = "text-xs font-medium text-emerald-600";
      formFeedback.classList.remove("hidden");

      window.location.href = mailtoUrl.slice(0, 1900);
    });
  }
});