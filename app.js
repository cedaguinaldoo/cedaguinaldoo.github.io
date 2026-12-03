/* Portfolio rendering and interactions. Content lives in data.js. */
(function () {
  "use strict";

  const data = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);

  let lastFocused = null;

  /* ---------------------------- helpers ---------------------------- */

  function esc(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalizeUrl(url) {
    const trimmed = (url || "").trim();
    if (!trimmed) return "";
    return /^https?:\/\//i.test(trimmed) ? trimmed : "https://" + trimmed;
  }

  function imageSrc(dash) {
    return (dash.imageUrl || "").trim();
  }

  const BTN_BASE = "inline-flex items-center gap-2 rounded-xl font-semibold transition-all";
  const BTN_PRIMARY = BTN_BASE + " px-4 py-2.5 text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm";
  const BTN_SECONDARY =
    BTN_BASE +
    " px-4 py-2.5 text-xs sm:text-sm bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800";

  /* ---------------------------- rendering ---------------------------- */

  function renderIntro() {
    const i = data.intro;
    const initials = i.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();

    $("navMonogram").textContent = initials || "CS";
    $("navName").textContent = i.name;
    $("heroName").textContent = i.name;
    $("heroRole").textContent = i.role;
    $("heroBio").textContent = i.bio;
    $("footerName").textContent = "© " + new Date().getFullYear() + " " + i.name;

    if (i.location && i.location.trim()) {
      $("heroLocation").textContent = i.location;
    } else {
      $("heroLocationBadge").classList.add("hidden");
    }

    const photo = (i.photo || "").trim();
    if (photo) {
      const img = $("heroPhoto");
      img.alt = "Photo of " + i.name;
      img.addEventListener("load", () => $("heroPhotoWrap").classList.remove("hidden"));
      img.src = photo;
    }
    
    const linkedin = normalizeUrl(i.linkedin);
    $("heroLinks").innerHTML =
      '<a href="mailto:' + esc(i.email) + '" class="' + BTN_PRIMARY + '">' +
        icon("mail", "w-4 h-4") + "<span>" + esc(i.email) + "</span></a>" +
      '<button type="button" data-action="copy-email" class="' + BTN_SECONDARY + '">' +
        icon("copy", "w-4 h-4") + "<span>Copy Email</span></button>" +
      (linkedin
        ? '<a href="' + esc(linkedin) + '" target="_blank" rel="noopener noreferrer" class="' + BTN_SECONDARY + '">' +
            icon("linkedin", "w-4 h-4 text-cyan-500") + "<span>LinkedIn</span></a>"
                : "") +
      (i.resume
        ? '<a href="' + esc(i.resume) + '" target="_blank" rel="noopener noreferrer" class="' + BTN_SECONDARY + '">' +
            icon("external-link", "w-4 h-4") + "<span>View Resume</span></a>"
        : "");
  }

  function renderSkills() {
    $("skillsGrid").innerHTML = data.skills
      .map((group) => {
        const level = (group.level || "").toLowerCase();
        const foundational = level.includes("foundational") || level.includes("knowledgeable");
        const badge = foundational
          ? "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25"
          : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25";

        const items = (group.items || [])
          .map(
            (skill) =>
              '<li class="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80">' +
              esc(skill) + "</li>"
          )
          .join("");

        return (
          '<div class="p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-3">' +
            '<div class="space-y-1.5">' +
              '<h3 class="font-bold text-sm sm:text-base text-slate-900 dark:text-white">' + esc(group.category) + "</h3>" +
              (group.level
                ? '<span class="inline-block px-2 py-0.5 rounded-md text-[11px] font-mono font-medium border ' + badge + '">' + esc(group.level) + "</span>"
                : "") +
            "</div>" +
            '<ul class="flex flex-wrap gap-2">' + items + "</ul>" +
          "</div>"
        );
      })
      .join("");
  }

  function thumbnail(dash, idx) {
    const svg = window.buildDashboardSvgPreview(dash, idx, "card" + idx);
    const src = imageSrc(dash);
    if (src) {
      return (
        '<img src="' + esc(src) + '" alt="" loading="lazy" data-fallback class="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />' +
        '<div hidden class="w-full h-full items-center justify-center p-2">' + svg + "</div>"
      );
    }
    return '<div class="w-full h-full flex items-center justify-center p-2 group-hover:scale-[1.01] transition-transform duration-300">' + svg + "</div>";
  }

  function renderDashboards() {
    $("dashboardsGrid").innerHTML = data.dashboards
      .map((dash, idx) => {
        const live = normalizeUrl(dash.liveUrl);
        const tools = (dash.tools || [])
          .map(
            (t) =>
              '<li class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">' +
              esc(t) + "</li>"
          )
          .join("");

        return (
          '<article class="flex flex-col justify-between rounded-2xl overflow-hidden bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-sm hover:shadow-lg transition-all">' +
            "<div>" +
              '<button type="button" data-action="preview" data-index="' + idx + '" aria-label="Inspect ' + esc(dash.title) + '" ' +
                'class="group relative block w-full aspect-[16/10] bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 overflow-hidden cursor-zoom-in">' +
                thumbnail(dash, idx) +
                '<span class="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-end justify-end p-3 pointer-events-none">' +
                  '<span class="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/90 text-white text-[11px] font-mono shadow-lg border border-white/10">' +
                    icon("maximize-2", "w-3 h-3 text-emerald-400") + "<span>Click to Zoom</span>" +
                  "</span>" +
                "</span>" +
              "</button>" +
              '<div class="p-5 sm:p-6 space-y-3">' +
                '<h3 class="font-bold text-lg text-slate-900 dark:text-white">' + esc(dash.title) + "</h3>" +
                '<p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">' + esc(dash.description) + "</p>" +
              "</div>" +
            "</div>" +
            '<div class="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">' +
              '<ul class="flex flex-wrap gap-1.5">' + tools + "</ul>" +
              '<div class="flex items-center gap-2 ml-auto">' +
                '<button type="button" data-action="preview" data-index="' + idx + '" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors">' +
                  icon("maximize-2", "w-3.5 h-3.5") + "<span>Inspect</span></button>" +
                (live
                  ? '<a href="' + esc(live) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"><span>Live Link</span>' +
                    icon("external-link", "w-3.5 h-3.5") + "</a>"
                  : "") +
              "</div>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------------------------- lightbox ---------------------------- */

  function openPreview(index) {
    const dash = data.dashboards[index];
    if (!dash) return;

    $("previewTitle").textContent = dash.title;
    $("previewDesc").textContent = dash.description;

    const svg = window.buildDashboardSvgPreview(dash, index, "zoom");
    const src = imageSrc(dash);
    $("previewVisualContainer").innerHTML = src
      ? '<img src="' + esc(src) + '" alt="' + esc(dash.title) + '" data-fallback class="w-full max-h-[70vh] object-contain mx-auto" />' +
        '<div hidden class="w-full aspect-[16/10] max-h-[68vh] p-2 sm:p-4 items-center justify-center">' + svg + "</div>"
      : '<div class="w-full aspect-[16/10] max-h-[68vh] p-2 sm:p-4 flex items-center justify-center">' + svg + "</div>";

    $("previewTools").innerHTML = (dash.tools || [])
      .map(
        (t) =>
          '<li class="px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">' +
          esc(t) + "</li>"
      )
      .join("");

    const live = normalizeUrl(dash.liveUrl);
    const link = $("previewExternalLink");
    if (live) {
      link.href = live;
      link.classList.remove("hidden");
    } else {
      link.classList.add("hidden");
    }

    lastFocused = document.activeElement;
    const modal = $("previewModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
    $("previewCloseBtn").focus();
  }

  function closePreview() {
    const modal = $("previewModal");
    if (modal.classList.contains("hidden")) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  /* ---------------------------- misc UI ---------------------------- */

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className =
      "px-4 py-2.5 rounded-xl bg-slate-900 border border-emerald-500/50 text-emerald-300 shadow-xl text-xs font-medium";
    toast.textContent = message;
    $("toastBox").appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }

  function copyEmail() {
    const email = data.intro.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        () => showToast("Copied " + email),
        () => showToast(email)
      );
    } else {
      showToast(email);
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) {
      /* storage unavailable: theme still changes for this visit */
    }
  }

  /* ---------------------------- events ---------------------------- */

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target.closest("[data-action]");
      if (target) {
        switch (target.dataset.action) {
          case "preview":
            openPreview(Number(target.dataset.index));
            return;
          case "close-preview":
            closePreview();
            return;
          case "copy-email":
            copyEmail();
            return;
          case "toggle-theme":
            toggleTheme();
            return;
        }
      }
      if (event.target.id === "previewModal") closePreview();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closePreview();
    });

    // Fall back to the built-in mockup when a screenshot fails to load.
    document.addEventListener(
      "error",
      (event) => {
        const img = event.target;
        if (img && img.tagName === "IMG" && img.hasAttribute("data-fallback")) {
          img.hidden = true;
          const fallback = img.nextElementSibling;
          if (fallback) {
            fallback.hidden = false;
            fallback.classList.add("flex");
          }
        }
      },
      true
    );
  }

  /* ---------------------------- init ---------------------------- */

  renderIntro();
  renderSkills();
  renderDashboards();
  hydrateIcons(document);
  bindEvents();
})();
