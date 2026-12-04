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

  // 2b. Highlight the navigation link of the section currently in view (scroll-spy)
  const navLinks = [...document.querySelectorAll(".nav-link")];
  if ("IntersectionObserver" in window && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
  }

  // 3. Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  const PUBLIC_EMAIL = "nurislamsyrgabayev@gmail.com"; // also used in buildMailtoUrl()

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

      formFeedback.textContent = getNestedValue(dict, "contact.successMsg");
      formFeedback.className = "text-xs font-medium text-emerald-700";
      formFeedback.classList.remove("hidden");

      window.location.href = buildMailtoUrl(nameVal, subjectVal, messageVal);
    });
  }
});

// Builds a mailto: URL that stays under MAX_MAILTO_LENGTH characters.
// Long messages are shortened BEFORE encoding, so a percent-escape such as %D0%B0
// (one Cyrillic letter) is never cut in half and the link always stays valid.
const MAX_MAILTO_LENGTH = 1900;

function buildMailtoUrl(name, subject, message) {
  const email = "nurislamsyrgabayev@gmail.com";
  const encodedSubject = encodeURIComponent(`[Portfolio] ${subject} — ${name}`);
  const make = (text) => `mailto:${email}?subject=${encodedSubject}&body=${encodeURIComponent(`From: ${name}\n\n${text}`)}`;

  const full = make(message);
  if (full.length <= MAX_MAILTO_LENGTH) return full;

  // Binary search for the longest prefix (by Unicode code points) that still fits.
  const chars = Array.from(message);
  let lo = 0;
  let hi = chars.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (make(chars.slice(0, mid).join("") + "…").length <= MAX_MAILTO_LENGTH) lo = mid;
    else hi = mid - 1;
  }
  return make(chars.slice(0, lo).join("") + "…");
}

window.PortfolioContact = { buildMailtoUrl };
