/* ─────────────────────────────────────────────────────────
   Portfolio Application Logic
   - Default language: English ("en")
   - Supported: en, fr, it, ar (auto RTL)
   - Theme toggle (dark default / light), filters, modal, form
   ───────────────────────────────────────────────────────── */
(function () {
  const SUPPORTED_LANGS = ["en", "fr", "it", "ar"];
  const DEFAULT_LANG = "en";
  const STORAGE_LANG_KEY = "ghani_portfolio_lang";
  const STORAGE_THEME_KEY = "ghani_portfolio_theme";

  let currentLang = localStorage.getItem(STORAGE_LANG_KEY);
  if (!SUPPORTED_LANGS.includes(currentLang)) {
    currentLang = DEFAULT_LANG;
  }

  let currentFilter = "all";
  let toastTimer = null;

  // DOM References
  const htmlEl = document.documentElement;
  const langSwitcher = document.getElementById("lang-switcher");
  const langBtn = document.getElementById("lang-btn");
  const langOptions = document.querySelectorAll(".lang-option");
  const currentLangLabel = document.getElementById("current-lang-label");
  const themeToggle = document.getElementById("theme-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  const projectsGrid = document.getElementById("projects-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const contactEmailLink = document.getElementById("contact-email");
  const contactForm = document.getElementById("contact-form");
  const projectModal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content");
  const modalClose = document.getElementById("modal-close");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("year");

  // Helper: nested key lookup
  function getTranslation(lang, key) {
    const dict = window.PORTFOLIO_TRANSLATIONS[lang] || window.PORTFOLIO_TRANSLATIONS[DEFAULT_LANG];
    return key.split(".").reduce((obj, part) => (obj ? obj[part] : undefined), dict);
  }

  // Helper: toast message
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  // Helper: apply language
  function applyLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;
    currentLang = lang;
    localStorage.setItem(STORAGE_LANG_KEY, lang);

    const isRTL = lang === "ar";
    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", isRTL ? "rtl" : "ltr");
    currentLangLabel.textContent = lang.toUpperCase();

    // Update page title & meta description
    const pageTitle = getTranslation(lang, "meta.title");
    if (pageTitle) document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    const descText = getTranslation(lang, "meta.description");
    if (metaDesc && descText) metaDesc.setAttribute("content", descText);

    // Update text content bindings
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getTranslation(lang, el.getAttribute("data-i18n"));
      if (value !== undefined) el.textContent = value;
    });

    // Update placeholder bindings
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const value = getTranslation(lang, el.getAttribute("data-i18n-placeholder"));
      if (value !== undefined) el.setAttribute("placeholder", value);
    });

    // Highlight active option
    langOptions.forEach((opt) => {
      const active = opt.getAttribute("data-lang") === lang;
      opt.classList.toggle("active", active);
      opt.setAttribute("aria-selected", String(active));
    });

    // Re-render projects in the selected language
    renderProjects();
  }

  // Render projects grid
  function renderProjects() {
    const projects = window.PORTFOLIO_PROJECTS || [];
    const filtered =
      currentFilter === "all"
        ? projects
        : projects.filter((project) => project.category === currentFilter);

    const viewDetailsLabel = getTranslation(currentLang, "projects.viewDetails") || "View Details";

    projectsGrid.innerHTML = "";

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card" + (project.featured && currentFilter === "all" ? " project-card--featured" : "");

      const diagramHtml = (project.diagram || [])
        .map(
          (node) =>
            `<span class="diagram-node ${node.alt ? "diagram-node--alt" : ""}">${node.label}</span>`
        )
        .join(`<span aria-hidden="true">→</span>`);

      const tagsHtml = (project.tags || [])
        .slice(0, 6)
        .map((tag) => `<span class="tag">${tag}</span>`)
        .join("");

      const mailSubject = encodeURIComponent(`Code / Demo request: ${project.title.en}`);
      const repoLinkHtml = project.repoUrl
        ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--muted">
            <svg class="icon icon-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.58A12 12 0 0 0 12 .5z"></path>
            </svg>
            <span>${getTranslation(currentLang, "projects.viewCode") || "GitHub"}</span>
          </a>`
        : `<a href="mailto:abdelghaniabadelia@yahoo.com?subject=${mailSubject}" class="project-link project-link--muted">
            <svg class="icon icon-xs" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.58A12 12 0 0 0 12 .5z"></path>
            </svg>
            <span>${getTranslation(currentLang, "projects.requestCode") || "Request Code"}</span>
          </a>`;

      card.innerHTML = `
        <div class="project-media ${project.themeClass || ""}">
          <div class="project-media__top">
            <span class="project-badge">${project.badge[currentLang] || project.badge.en}</span>
            <span class="project-year">${project.year}</span>
          </div>
          <div class="project-diagram">
            <div class="diagram-row">${diagramHtml}</div>
          </div>
        </div>
        <div class="project-body">
          <h3>${project.title[currentLang] || project.title.en}</h3>
          <p>${project.summary[currentLang] || project.summary.en}</p>
          <div class="project-tags">${tagsHtml}</div>
          <div class="project-footer">
            <button type="button" class="project-link" data-project-id="${project.id}">
              <span>${viewDetailsLabel}</span>
              <svg class="icon icon-xs rtl-flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
            ${repoLinkHtml}
          </div>
        </div>
      `;

      const detailBtn = card.querySelector("[data-project-id]");
      detailBtn.addEventListener("click", () => openProjectModal(project));
      projectsGrid.appendChild(card);
    });

    // Clickable CTA card when viewing "all"
    if (currentFilter === "all") {
      const addCard = document.createElement("a");
      addCard.href = "#contact";
      addCard.className = "project-card project-card--add";
      addCard.innerHTML = `
        <div class="service-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </div>
        <h3>${getTranslation(currentLang, "projects.addTitle")}</h3>
        <p>${getTranslation(currentLang, "projects.addDesc")}</p>
        <span class="btn btn-primary project-card__cta">
          <span>${getTranslation(currentLang, "hero.ctaHire")}</span>
          <svg class="icon icon-sm rtl-flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </span>
      `;
      addCard.addEventListener("click", () => {
        const nameInput = document.getElementById("sender-name");
        if (nameInput) {
          setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
        }
      });
      projectsGrid.appendChild(addCard);
    }
  }

  // Open project modal
  function openProjectModal(project) {
    const title = project.title[currentLang] || project.title.en;
    const summary = project.summary[currentLang] || project.summary.en;
    const highlights = project.highlights[currentLang] || project.highlights.en || [];
    const badge = project.badge[currentLang] || project.badge.en;

    const mailSubject = encodeURIComponent(`Project inquiry: ${project.title.en}`);
    const mailHref = `mailto:abdelghaniabadelia@yahoo.com?subject=${mailSubject}`;

    const primaryActionHtml = project.repoUrl
      ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <svg class="icon icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.58A12 12 0 0 0 12 .5z"></path>
          </svg>
          <span>${getTranslation(currentLang, "projects.viewCode") || "GitHub"}</span>
        </a>`
      : `<a href="${mailHref}" class="btn btn-primary">${getTranslation(currentLang, "projects.sourceBtn")}</a>`;

    modalContent.innerHTML = `
      <span class="section-eyebrow">${badge} · ${project.year}</span>
      <h3 class="modal-title" id="modal-title">${title}</h3>
      <p class="modal-subtitle">${summary}</p>
      <div class="modal-section-title">${getTranslation(currentLang, "projects.highlightsTitle")}</div>
      <ul class="modal-list">
        ${highlights.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <div class="modal-section-title">${getTranslation(currentLang, "projects.stackTitle")}</div>
      <div class="project-tags">
        ${(project.tags || []).map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
      <div class="modal-actions">
        ${primaryActionHtml}
        <button type="button" class="btn btn-secondary" id="modal-close-inline">${getTranslation(currentLang, "projects.closeLabel")}</button>
      </div>
    `;

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";

    const inlineClose = document.getElementById("modal-close-inline");
    if (inlineClose) inlineClose.addEventListener("click", closeProjectModal);
  }

  function closeProjectModal() {
    projectModal.hidden = true;
    document.body.style.overflow = "";
  }

  // Theme setup
  function applyTheme(theme) {
    const valid = theme === "light" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", valid);
    localStorage.setItem(STORAGE_THEME_KEY, valid);
  }

  // Event Listeners — Language Switcher
  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = langSwitcher.classList.toggle("open");
    langBtn.setAttribute("aria-expanded", String(isOpen));
  });

  langOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      const selected = opt.getAttribute("data-lang");
      applyLanguage(selected);
      langSwitcher.classList.remove("open");
      langBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!langSwitcher.contains(e.target)) {
      langSwitcher.classList.remove("open");
      langBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Theme Toggle
  themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Mobile Menu
  mobileMenuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Filter Tabs
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProjects();
    });
  });

  // Modal Close
  modalClose.addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !projectModal.hidden) closeProjectModal();
  });

  // Copy Email
  copyEmailBtn.addEventListener("click", async () => {
    const email = contactEmailLink.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      showToast(getTranslation(currentLang, "contact.copied"));
    } catch {
      const temp = document.createElement("input");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showToast(getTranslation(currentLang, "contact.copied"));
    }
  });

  // Contact Form -> mailto handoff
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:abdelghaniabadelia@yahoo.com?subject=${encodeURIComponent(
      `[Portfolio] ${subject}`
    )}&body=${encodeURIComponent(body)}`;

    showToast(getTranslation(currentLang, "contact.formToast"));
    window.location.href = mailtoUrl;
  });

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Initialize
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  applyTheme(localStorage.getItem(STORAGE_THEME_KEY) || "dark");
  applyLanguage(currentLang);
})();
