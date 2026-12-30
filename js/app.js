/* ─────────────────────────────────────────────────────────
   Portfolio Logic — EN default, FR / IT / AR (auto RTL)
   ───────────────────────────────────────────────────────── */
(function () {
  const SUPPORTED_LANGS = ["en", "fr", "it", "ar"];
  const DEFAULT_LANG = "en";
  const STORAGE_LANG_KEY = "ghani_portfolio_lang";
  const STORAGE_THEME_KEY = "ghani_portfolio_theme";

  let currentLang = localStorage.getItem(STORAGE_LANG_KEY);
  if (!SUPPORTED_LANGS.includes(currentLang)) currentLang = DEFAULT_LANG;

  let currentFilter = "all";
  let toastTimer = null;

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

  function getTranslation(lang, key) {
    const dict = window.PORTFOLIO_TRANSLATIONS[lang] || window.PORTFOLIO_TRANSLATIONS[DEFAULT_LANG];
    return key.split(".").reduce((obj, part) => (obj ? obj[part] : undefined), dict);
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  function applyLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;
    currentLang = lang;
    localStorage.setItem(STORAGE_LANG_KEY, lang);

    htmlEl.setAttribute("lang", lang);
    htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    currentLangLabel.textContent = lang.toUpperCase();

    const pageTitle = getTranslation(lang, "meta.title");
    if (pageTitle) document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    const descText = getTranslation(lang, "meta.description");
    if (metaDesc && descText) metaDesc.setAttribute("content", descText);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getTranslation(lang, el.getAttribute("data-i18n"));
      if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const value = getTranslation(lang, el.getAttribute("data-i18n-placeholder"));
      if (value !== undefined) el.setAttribute("placeholder", value);
    });

    langOptions.forEach((opt) => {
      const active = opt.getAttribute("data-lang") === lang;
      opt.classList.toggle("active", active);
      opt.setAttribute("aria-selected", String(active));
    });

    renderProjects();
  }

  function renderProjects() {
    const projects = window.PORTFOLIO_PROJECTS || [];
    const filtered =
      currentFilter === "all"
        ? projects
        : projects.filter((project) => project.category === currentFilter);

    const viewDetailsLabel = getTranslation(currentLang, "projects.viewDetails") || "Details";
    projectsGrid.innerHTML = "";

    filtered.forEach((project, idx) => {
      const row = document.createElement("article");
      row.className = "project-row";

      const indexStr = String(idx + 1).padStart(2, "0");
      const stackLine = (project.tags || []).join(" · ");
      const mailSubject = encodeURIComponent(`Code / demo request: ${project.title.en}`);
      const repoLinkHtml = project.repoUrl
        ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="project-link project-link--muted">${getTranslation(currentLang, "projects.viewCode") || "GitHub ↗"}</a>`
        : `<a href="mailto:abdelghaniabadelia@yahoo.com?subject=${mailSubject}" class="project-link project-link--muted">${getTranslation(currentLang, "projects.requestCode") || "Request code"}</a>`;

      row.innerHTML = `
        <div class="project-meta">
          <span class="project-idx">${indexStr}</span>
          <span>${project.year}</span>
        </div>
        <div class="project-heading">
          <span class="project-cat">${project.badge[currentLang] || project.badge.en}</span>
          <h3>${project.title[currentLang] || project.title.en}</h3>
        </div>
        <div class="project-summary">
          <p>${project.summary[currentLang] || project.summary.en}</p>
          <div class="project-stack-line">${stackLine}</div>
        </div>
        <div class="project-actions-col">
          <button type="button" class="project-link" data-project-id="${project.id}">
            <span>${viewDetailsLabel}</span>
            <span class="rtl-flip" aria-hidden="true">→</span>
          </button>
          ${repoLinkHtml}
        </div>
      `;

      row.querySelector("[data-project-id]").addEventListener("click", () => openProjectModal(project));
      projectsGrid.appendChild(row);
    });

    if (currentFilter === "all") {
      const band = document.createElement("a");
      band.href = "#contact";
      band.className = "project-cta-band";
      band.innerHTML = `
        <div>
          <h3>${getTranslation(currentLang, "projects.addTitle")}</h3>
          <p>${getTranslation(currentLang, "projects.addDesc")}</p>
        </div>
        <span class="project-cta-action">
          <span>${getTranslation(currentLang, "hero.ctaHire")}</span>
          <span class="rtl-flip" aria-hidden="true">→</span>
        </span>
      `;
      band.addEventListener("click", () => {
        const nameInput = document.getElementById("sender-name");
        if (nameInput) setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      });
      projectsGrid.appendChild(band);
    }
  }

  function openProjectModal(project) {
    const title = project.title[currentLang] || project.title.en;
    const summary = project.summary[currentLang] || project.summary.en;
    const highlights = project.highlights[currentLang] || project.highlights.en || [];
    const badge = project.badge[currentLang] || project.badge.en;

    const mailSubject = encodeURIComponent(`Project inquiry: ${project.title.en}`);
    const mailHref = `mailto:abdelghaniabadelia@yahoo.com?subject=${mailSubject}`;

    const primaryActionHtml = project.repoUrl
      ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${getTranslation(currentLang, "projects.viewCode") || "GitHub ↗"}</a>`
      : `<a href="${mailHref}" class="btn btn-primary">${getTranslation(currentLang, "projects.sourceBtn")}</a>`;

    modalContent.innerHTML = `
      <span class="eyebrow">${badge} · ${project.year}</span>
      <h3 class="modal-title" id="modal-title">${title}</h3>
      <p class="modal-subtitle">${summary}</p>
      <div class="modal-section-title">${getTranslation(currentLang, "projects.highlightsTitle")}</div>
      <ul class="modal-list">
        ${highlights.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <div class="modal-section-title">${getTranslation(currentLang, "projects.stackTitle")}</div>
      <p class="project-stack-line">${(project.tags || []).join(" · ")}</p>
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

  function applyTheme(theme) {
    const valid = theme === "light" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", valid);
    localStorage.setItem(STORAGE_THEME_KEY, valid);
  }

  // Language switcher
  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = langSwitcher.classList.toggle("open");
    langBtn.setAttribute("aria-expanded", String(isOpen));
  });

  langOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      applyLanguage(opt.getAttribute("data-lang"));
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

  themeToggle.addEventListener("click", () => {
    applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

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

  modalClose.addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !projectModal.hidden) closeProjectModal();
  });

  copyEmailBtn.addEventListener("click", async () => {
    const email = contactEmailLink.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement("input");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    showToast(getTranslation(currentLang, "contact.copied"));
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:abdelghaniabadelia@yahoo.com?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(body)}`;
    showToast(getTranslation(currentLang, "contact.formToast"));
    window.location.href = mailtoUrl;
  });

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  applyTheme(localStorage.getItem(STORAGE_THEME_KEY) || "dark");
  applyLanguage(currentLang);
})();
