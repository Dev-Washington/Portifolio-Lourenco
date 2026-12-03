(() => {
  "use strict";
  const { translations, projects } = window.PORTFOLIO_CONTENT;
  const $ = (selector) => document.querySelector(selector);
  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const normalize = (text) =>
    text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  let language = "pt",
    filter = "all",
    limit = 6,
    activeProject = null,
    lastTrigger = null;
  try {
    const saved = localStorage.getItem("wl-language");
    if (translations[saved]) language = saved;
  } catch {
    /* Storage can be unavailable in private contexts. */
  }
  const t = (key) => translations[language][key] || translations.pt[key] || key;
  const tagLabels = {
    "Gestão integrada": ["Integrated management", "Gestión integrada"],
    Frota: ["Fleet", "Flota"],
    "Ponto digital": ["Time tracking", "Registro de jornada"],
    RH: ["HR", "RR. HH."],
    Gestão: ["Management", "Gestión"],
    Estoque: ["Inventory", "Inventario"],
    Integrações: ["Integrations", "Integraciones"],
    Processos: ["Processes", "Procesos"],
    Comunicação: ["Communication", "Comunicación"],
    Automação: ["Automation", "Automatización"],
    Documentos: ["Documents", "Documentos"],
    Logística: ["Logistics", "Logística"],
    Agendamento: ["Appointments", "Reservas"],
    Varejo: ["Retail", "Comercio"],
    Produto: ["Product", "Producto"],
    Comunidade: ["Community", "Comunidad"],
    Protótipo: ["Prototype", "Prototipo"],
    IA: ["AI", "IA"],
    Educação: ["Education", "Educación"],
  };
  const translateTag = (tag) =>
    language === "pt"
      ? tag
      : tagLabels[tag]?.[language === "en" ? 0 : 1] || tag;
  const grid = $("#project-grid"),
    search = $("#project-search"),
    dialog = $("#project-dialog");
  const excerpt = (text) =>
    text.length > 165 ? text.slice(0, 162).replace(/\s+\S*$/, "") + "…" : text;
  const mediaCaption = (project) =>
    project.media?.caption
      ? t(project.media.caption)
      : `${t("projectImage")} · ${project[language].title}`;
  const projectImages = (project) =>
    project.media?.gallery ||
    (project.media?.image
      ? [{ image: project.media.image, caption: project.media.caption }]
      : []);
  const imageCaption = (project, item) =>
    item.caption ? t(item.caption) : mediaCaption(project);
  const linkLabel = (link) =>
    link.labelKey
      ? t(link.labelKey)
      : t(link.url.includes("github.com/") ? "publicCode" : "visit");
  const projectLogo = (project, className) =>
    project.media?.logo
      ? `<img class="${className}" src="${escape(project.media.logo)}" alt="${escape(project[language].title)}" loading="lazy" width="125" height="60">`
      : `<span class="project-mark" aria-hidden="true">${escape(project.mark)}</span>`;

  function renderProjects() {
    const query = normalize(search.value.trim());
    const matches = projects.filter(
      (p) =>
        (filter === "all" || p.category === filter) &&
        normalize(
          [
            p[language].title,
            p[language].description,
            ...p.tags.map(translateTag),
          ].join(" "),
        ).includes(query),
    );
    const visible = matches.slice(0, limit);
    grid.innerHTML = visible
      .map(
        (p) =>
          `<article class="project-card">${p.media?.image ? `<div class="project-card-thumbnail"><img src="${escape(p.media.image)}" alt="${escape(mediaCaption(p))}" width="640" height="360" loading="lazy" decoding="async">${projectImages(p).length > 1 ? `<span class="media-count">${escape(t("imageCount").replace("{count}", projectImages(p).length))}</span>` : ""}</div>` : ""}<div class="project-card-top">${projectLogo(p, "project-logo")}<span class="meta">${escape(t("category_" + p.category))}</span></div><h3>${escape(p[language].title)}</h3><p>${escape(excerpt(p[language].description))}</p><button class="text-link" data-project="${escape(p.id)}" aria-label="${escape(t("caseDetails") + ": " + p[language].title)}">${escape(t("caseDetails"))}</button></article>`,
      )
      .join("");
    $("#project-count").textContent = t("count")
      .replace("{shown}", visible.length)
      .replace("{total}", matches.length);
    $("#empty-state").hidden = matches.length !== 0;
    $("#show-more").hidden = visible.length >= matches.length;
    document.querySelectorAll("[data-filter]").forEach((button) => {
      const selected = button.dataset.filter === filter;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function renderDialog(project) {
    const content = project[language];
    const media = projectImages(project)
      .map(
        (item) =>
          `<figure class="dialog-media"><img src="${escape(item.image)}" alt="${escape(imageCaption(project, item))}" loading="lazy"><figcaption>${escape(imageCaption(project, item))}</figcaption><a class="original-image" href="${escape(item.image)}" target="_blank" rel="noopener noreferrer">${escape(t("fullImage"))}</a></figure>`,
      )
      .join("");
    $("#dialog-content").innerHTML =
      `${project.media?.logo ? projectLogo(project, "dialog-project-logo") : ""}<p class="dialog-kicker">${escape(t("category_" + project.category))}</p><h2 id="dialog-title">${escape(content.title)}</h2>${media}<p>${escape(content.description)}</p><h3>${escape(t("roleTitle"))}</h3><p>${escape(content.role)}</p><div class="dialog-tags">${project.tags.map((tag) => `<span class="pill">${escape(translateTag(tag))}</span>`).join("")}</div>${project.links.length ? `${project.demo ? `<p class="demo-note">${escape(t("demoNotice"))}</p>` : ""}<div class="dialog-links">${project.links.map((link) => `<a class="button ${link.url.includes("github.com/") ? "button-outline" : "button-primary"}" href="${escape(link.url)}" target="_blank" rel="noopener noreferrer">${escape(linkLabel(link))}</a>`).join("")}</div>` : `<p class="dialog-private">${escape(t("privateCode"))}</p>`}`;
  }
  function openProject(id, trigger) {
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    activeProject = project;
    lastTrigger = trigger;
    renderDialog(project);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add("dialog-open");
    $("#dialog-close").focus();
  }
  function closeMenu() {
    $("#mobile-nav").hidden = true;
    $(".menu-toggle").setAttribute("aria-expanded", "false");
  }
  function setLanguage(value) {
    language = translations[value] ? value : "pt";
    document.documentElement.lang = { pt: "pt-BR", en: "en", es: "es" }[
      language
    ];
    $("#language-current").textContent = language.toUpperCase();
    $("#language-toggle").setAttribute(
      "aria-label",
      `${t("language")}: ${language.toUpperCase()}`,
    );
    $("#language-menu").setAttribute("aria-label", t("language"));
    document
      .querySelectorAll("[data-language]")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.language === language),
        ),
      );
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18n);
    });
    search.placeholder = t("searchPlaceholder");
    $("#dialog-close").setAttribute("aria-label", t("close"));
    document.title =
      language === "pt"
        ? "Washington Lourenço — CEO, Founder & Tecnologia"
        : language === "es"
          ? "Washington Lourenço — CEO, Founder y Tecnología"
          : "Washington Lourenço — CEO, Founder & Technology";
    renderProjects();
    if (activeProject && dialog.open) renderDialog(activeProject);
    try {
      localStorage.setItem("wl-language", language);
    } catch {
      /* Optional preference only. */
    }
  }
  const languageControl = $(".language-control"),
    languageToggle = $("#language-toggle"),
    languageMenu = $("#language-menu");
  const languageOptions = [...languageMenu.querySelectorAll("[data-language]")];
  function closeLanguages(restoreFocus = false) {
    languageMenu.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) languageToggle.focus();
  }
  function openLanguages(focusOption = false) {
    languageMenu.hidden = false;
    languageToggle.setAttribute("aria-expanded", "true");
    if (focusOption)
      languageOptions
        .find((button) => button.dataset.language === language)
        ?.focus();
  }
  languageToggle.addEventListener("click", () =>
    languageMenu.hidden ? openLanguages() : closeLanguages(),
  );
  languageToggle.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      openLanguages(true);
    }
  });
  languageMenu.addEventListener("click", (event) => {
    const option = event.target.closest("[data-language]");
    if (option) {
      setLanguage(option.dataset.language);
      closeLanguages(true);
    }
  });
  languageControl.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !languageMenu.hidden) {
      event.preventDefault();
      closeLanguages(true);
    }
    if (event.target === languageToggle || languageMenu.hidden) return;
    const index = languageOptions.indexOf(document.activeElement);
    const next = {
      ArrowDown: (index + 1) % 3,
      ArrowUp: (index + 2) % 3,
      Home: 0,
      End: 2,
    }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      languageOptions[next].focus();
    }
  });
  languageControl.addEventListener("focusout", (event) => {
    if (!languageControl.contains(event.relatedTarget)) closeLanguages();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!languageControl.contains(event.target)) closeLanguages();
  });
  $("#project-filters").addEventListener("click", (e) => {
    const button = e.target.closest("[data-filter]");
    if (!button) return;
    filter = button.dataset.filter;
    limit = 6;
    renderProjects();
  });
  search.addEventListener("input", () => {
    limit = 6;
    renderProjects();
  });
  $("#show-more").addEventListener("click", () => {
    const firstNew = grid.children.length;
    limit += 6;
    renderProjects();
    grid.children[firstNew]
      ?.querySelector("button")
      ?.focus({ preventScroll: true });
  });
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-project]");
    if (trigger) openProject(trigger.dataset.project, trigger);
  });
  $("#dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    activeProject = null;
    if (lastTrigger?.isConnected) lastTrigger.focus({ preventScroll: true });
  });
  $(".menu-toggle").addEventListener("click", () => {
    const open = $(".menu-toggle").getAttribute("aria-expanded") !== "true";
    $(".menu-toggle").setAttribute("aria-expanded", String(open));
    $("#mobile-nav").hidden = !open;
  });
  $("#mobile-nav").addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("#mobile-nav").hidden) {
      closeMenu();
      $(".menu-toggle").focus();
    }
  });
  const desktop = matchMedia("(min-width:801px)");
  desktop.addEventListener("change", (e) => {
    if (e.matches) closeMenu();
  });
  $("#copy-email").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("devlourenco2006@gmail.com");
      $("#copy-feedback").textContent = t("copied");
      $("#copy-email").textContent = t("copied");
    } catch {
      $("#copy-feedback").textContent = t("copyFailed");
      $("#copy-email").textContent = t("copyFailed");
    }
  });
  $("#year").textContent = new Date().getFullYear();
  setLanguage(language);
})();
