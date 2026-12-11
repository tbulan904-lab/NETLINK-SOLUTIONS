/* ==========================================================================
   NETLINK SOLUTIONS — Interactive Behavior, Settings Popover, Theme & i18n
   ========================================================================== */

(function () {
  const CONFIG = window.NETLINK_CONFIG || {};
  const DICT = window.NETLINK_I18N || {};

  const STORAGE_THEME_KEY = "netlink_theme";
  const STORAGE_LANG_KEY = "netlink_lang";

  let currentLang = getInitialLang();
  let currentThemeMode = getInitialThemeMode();

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "en" || saved === "id") return saved;
    } catch (e) { }
    return "id";
  }

  function getInitialThemeMode() {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") return saved;
    } catch (e) { }
    return "system";
  }

  function getNested(obj, path) {
    if (!obj || !path) return undefined;
    return path.split(".").reduce((acc, part) => {
      if (acc === null || acc === undefined) return undefined;
      return acc[part];
    }, obj);
  }

  function t(path) {
    const langObj = DICT[currentLang] || DICT.id || {};
    const val = getNested(langObj, path);
    if (val !== undefined) return val;
    const fallback = getNested(DICT.id || {}, path);
    return fallback !== undefined ? fallback : path;
  }

  function pickLangValue(obj) {
    if (obj === null || obj === undefined) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.id || obj.en || "";
  }

  function getWhatsAppNumber() {
    return (CONFIG.contact && CONFIG.contact.whatsappNumber) || "6287861454963";
  }

  function formatDisplayPhone(waNumber) {
    const local = waNumber.startsWith("62") ? `0${waNumber.slice(2)}` : waNumber;
    return local.replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");
  }

  function openWhatsApp(message) {
    const num = getWhatsAppNumber();
    const url = `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function createCheckIcon() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    polyline.setAttribute("points", "20 6 9 17 4 12");
    svg.appendChild(polyline);
    return svg;
  }

  function createArrowIcon() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("icon-arrow");

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", "5");
    line.setAttribute("y1", "12");
    line.setAttribute("x2", "19");
    line.setAttribute("y2", "12");

    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    poly.setAttribute("points", "12 5 19 12 12 19");

    svg.appendChild(line);
    svg.appendChild(poly);
    return svg;
  }

  /* ========================================================================
     Theme Manager (Light / Dark / System Default)
     ======================================================================== */
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function resolveTheme(mode) {
    if (mode === "system") {
      return systemDarkQuery.matches ? "dark" : "light";
    }
    return mode === "dark" ? "dark" : "light";
  }

  function applyTheme(mode, persist = true) {
    currentThemeMode = mode;
    const resolved = resolveTheme(mode);

    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.setAttribute("data-theme-mode", mode);

    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", resolved === "dark" ? "#242522" : "#F3F0E8");
    }

    document.querySelectorAll("[data-theme-option]").forEach((btn) => {
      const opt = btn.getAttribute("data-theme-option");
      const active = opt === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try {
        localStorage.setItem(STORAGE_THEME_KEY, mode);
      } catch (e) { }
    }
  }

  /* ========================================================================
     Dynamic Config Rendering (Contact Info, Service Pricing, Packages, Reviews)
     ======================================================================== */
  function syncContactConfig() {
    const contact = CONFIG.contact || {};
    const formattedPhone = formatDisplayPhone(getWhatsAppNumber());

    document.querySelectorAll(".js-wa-display").forEach((el) => {
      el.textContent = formattedPhone;
    });

    document.querySelectorAll(".js-config-address").forEach((el) => {
      el.textContent = pickLangValue(contact.address);
    });

    document.querySelectorAll(".js-config-area").forEach((el) => {
      el.textContent = pickLangValue(contact.serviceArea);
    });

    document.querySelectorAll(".js-config-hours").forEach((el) => {
      el.textContent = pickLangValue(contact.operatingHours);
    });

    document.querySelectorAll(".js-config-email").forEach((el) => {
      if (contact.email) {
        el.textContent = contact.email;
        el.setAttribute("href", `mailto:${contact.email}`);
      }
    });

    const socialLinks = Array.isArray(contact.socialLinks) ? contact.socialLinks.filter((s) => s && s.url) : [];
    ["contact-social-links", "footer-social-links"].forEach((slotId) => {
      const slot = document.getElementById(slotId);
      if (!slot) return;
      slot.innerHTML = "";
      if (socialLinks.length === 0) {
        slot.hidden = true;
        return;
      }
      slot.hidden = false;
      socialLinks.forEach((item) => {
        const a = document.createElement("a");
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "social-pill";
        a.textContent = item.label || item.name || "Social";
        slot.appendChild(a);
      });
    });
  }

  function renderServicePricing(immediateReveal = false) {
    const container = document.getElementById("service-pricing-list");
    if (!container) return;

    const services = Array.isArray(CONFIG.servicePricing) ? CONFIG.servicePricing : [];
    container.innerHTML = "";

    services.forEach((srv, idx) => {
      const card = document.createElement("article");
      card.className = immediateReveal
        ? "service-price-card reveal reveal--scale is-visible"
        : "service-price-card reveal reveal--scale";
      card.style.setProperty("--stagger", String(idx));

      const top = document.createElement("div");
      top.className = "service-price-card__top";

      const title = document.createElement("h4");
      title.className = "service-price-card__title";
      title.textContent = pickLangValue(srv.name);
      top.appendChild(title);

      if (!srv.isConfirmedPrice && srv.badge) {
        const badge = document.createElement("span");
        badge.className = "service-price-card__badge";
        badge.textContent = pickLangValue(srv.badge);
        top.appendChild(badge);
      }
      card.appendChild(top);

      const priceBox = document.createElement("div");
      priceBox.className = "service-price-card__price-box";

      const priceMain = document.createElement("span");
      priceMain.className = "service-price-card__price";
      priceMain.textContent = srv.priceAmount || "";
      priceBox.appendChild(priceMain);

      if (srv.priceUnit) {
        const priceUnit = document.createElement("span");
        priceUnit.className = "service-price-card__unit";
        priceUnit.textContent = pickLangValue(srv.priceUnit);
        priceBox.appendChild(priceUnit);
      }
      card.appendChild(priceBox);

      const desc = document.createElement("p");
      desc.className = "service-price-card__desc";
      desc.textContent = pickLangValue(srv.desc);
      card.appendChild(desc);

      if (srv.breakdown) {
        const bdData = srv.breakdown[currentLang] || srv.breakdown.id;
        if (bdData) {
          const bdBox = document.createElement("div");
          bdBox.className = "service-price-card__breakdown";

          const bdTitle = document.createElement("p");
          bdTitle.className = "service-price-card__breakdown-title";
          bdTitle.textContent = t("pricing.breakdownLabel");
          bdBox.appendChild(bdTitle);

          const bdList = document.createElement("ul");
          bdList.className = "service-price-card__breakdown-list";
          [bdData.installation, bdData.hardware, bdData.extra].forEach((line) => {
            if (!line) return;
            const li = document.createElement("li");
            li.textContent = line;
            bdList.appendChild(li);
          });
          bdBox.appendChild(bdList);
          card.appendChild(bdBox);
        }
      }

      const ul = document.createElement("ul");
      ul.className = "service-price-card__list";
      const facilities = (srv.facilities && (srv.facilities[currentLang] || srv.facilities.id)) || [];
      facilities.forEach((feat) => {
        const li = document.createElement("li");
        li.appendChild(createCheckIcon());
        const span = document.createElement("span");
        span.textContent = feat;
        li.appendChild(span);
        ul.appendChild(li);
      });
      card.appendChild(ul);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn--outline btn--full service-price-card__cta";
      const btnText = document.createElement("span");
      btnText.textContent = t("pricing.consultServiceBtn");
      btn.appendChild(btnText);
      btn.appendChild(createArrowIcon());

      btn.addEventListener("click", () => {
        const prefix = t("whatsappMessages.pricing_service_prefix");
        openWhatsApp(`${prefix}${pickLangValue(srv.name)} (${srv.priceAmount || ""}).`);
      });

      card.appendChild(btn);
      container.appendChild(card);
    });
  }

  function renderPackages(immediateReveal = false) {
    const container = document.getElementById("packages-list");
    if (!container) return;

    const packages = Array.isArray(CONFIG.packages) ? CONFIG.packages : [];
    container.innerHTML = "";

    packages.forEach((pkg, idx) => {
      const baseClass = pkg.featured ? "package-card package-card--featured" : "package-card";
      const card = document.createElement("article");
      card.className = immediateReveal
        ? `${baseClass} reveal reveal--up is-visible`
        : `${baseClass} reveal reveal--up`;
      card.style.setProperty("--stagger", String(idx));

      const meta = document.createElement("div");
      meta.className = "package-card__meta";

      const code = document.createElement("span");
      code.className = "package-card__code";
      code.textContent = pkg.tierCode || "PACKAGE";
      meta.appendChild(code);

      if (pkg.featured) {
        const pill = document.createElement("span");
        pill.className = "package-card__pill";
        pill.textContent = t("pricing.recommendedBadge");
        meta.appendChild(pill);
      }
      card.appendChild(meta);

      const name = document.createElement("h4");
      name.className = "package-card__name";
      name.textContent = pickLangValue(pkg.name);
      card.appendChild(name);

      const target = document.createElement("p");
      target.className = "package-card__target";
      target.textContent = pickLangValue(pkg.target);
      card.appendChild(target);

      const priceBlock = document.createElement("div");
      priceBlock.className = "package-card__price-block";

      if (!pkg.isConfirmedPrice && pkg.badge) {
        const badge = document.createElement("span");
        badge.className = "package-card__badge";
        badge.textContent = pickLangValue(pkg.badge);
        priceBlock.appendChild(badge);
      }

      const price = document.createElement("p");
      price.className = "package-card__price";
      price.textContent = pickLangValue(pkg.priceDisplay);
      priceBlock.appendChild(price);

      if (pkg.priceSub) {
        const sub = document.createElement("p");
        sub.className = "package-card__price-sub";
        sub.textContent = pickLangValue(pkg.priceSub);
        priceBlock.appendChild(sub);
      }
      card.appendChild(priceBlock);

      const note = document.createElement("p");
      note.className = "package-card__note";
      note.textContent = pickLangValue(pkg.note);
      card.appendChild(note);

      const ul = document.createElement("ul");
      ul.className = "package-card__features";
      const facilities = (pkg.facilities && (pkg.facilities[currentLang] || pkg.facilities.id)) || [];
      facilities.forEach((feat) => {
        const li = document.createElement("li");
        li.appendChild(createCheckIcon());
        const span = document.createElement("span");
        span.textContent = feat;
        li.appendChild(span);
        ul.appendChild(li);
      });
      card.appendChild(ul);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = pkg.featured
        ? "btn btn--terracotta btn--full package-card__cta"
        : "btn btn--primary btn--full package-card__cta";

      const btnLabel = document.createElement("span");
      btnLabel.textContent = pickLangValue(pkg.ctaLabel);
      btn.appendChild(btnLabel);
      btn.appendChild(createArrowIcon());

      btn.addEventListener("click", () => {
        const prefix = t("whatsappMessages.pricing_package_prefix");
        openWhatsApp(`${prefix}${pickLangValue(pkg.name)} (${pickLangValue(pkg.target)} — ${pickLangValue(pkg.priceDisplay)}).`);
      });

      card.appendChild(btn);
      container.appendChild(card);
    });
  }

  function createStarSvg(filled) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", filled ? "currentColor" : "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("testimonial-card__star");
    if (filled) svg.classList.add("is-filled");

    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    poly.setAttribute(
      "points",
      "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
    );
    svg.appendChild(poly);
    return svg;
  }

  function renderTestimonials() {
    const container = document.getElementById("testimonials-list");
    if (!container) return;

    const items = Array.isArray(CONFIG.testimonials) ? CONFIG.testimonials : [];
    container.innerHTML = "";

    items.forEach((item) => {
      const isSample = Boolean(item.isPlaceholder || item.isExample || !item.verified);
      const variantClass =
        item.variant === "featured-slot"
          ? "testimonial-card--featured-slot"
          : "testimonial-card--compact-slot";

      const card = document.createElement("article");
      card.className = `testimonial-card ${variantClass}`;

      const cardTop = document.createElement("div");

      // Header row: status badge (Contoh Ulasan vs Verified) & Rating
      const header = document.createElement("div");
      header.className = "testimonial-card__header";

      const statusBadge = document.createElement("span");
      if (item.verified && !item.isPlaceholder && !item.isExample) {
        statusBadge.className = "testimonial-card__status testimonial-card__status--verified";
        statusBadge.appendChild(createCheckIcon());
        const badgeText = document.createElement("span");
        badgeText.textContent = t("testimonials.verifiedBadge");
        statusBadge.appendChild(badgeText);
      } else {
        statusBadge.className = "testimonial-card__status testimonial-card__status--sample";
        statusBadge.textContent = t("testimonials.sampleBadge");
      }
      header.appendChild(statusBadge);

      if (!isSample && typeof item.rating === "number" && item.rating >= 1 && item.rating <= 5) {
        const starsWrap = document.createElement("div");
        starsWrap.className = "testimonial-card__stars";
        starsWrap.setAttribute("aria-label", `${item.rating} / 5`);
        for (let i = 1; i <= 5; i += 1) {
          starsWrap.appendChild(createStarSvg(i <= item.rating));
        }
        header.appendChild(starsWrap);
      } else {
        const pendingRating = document.createElement("span");
        pendingRating.className = "testimonial-card__rating-note";
        pendingRating.textContent = t("testimonials.ratingPending");
        header.appendChild(pendingRating);
      }

      cardTop.appendChild(header);

      if (item.focusTag) {
        const focusEl = document.createElement("span");
        focusEl.className = "testimonial-card__focus";
        focusEl.textContent = pickLangValue(item.focusTag);
        cardTop.appendChild(focusEl);
      }

      const quoteMark = document.createElement("div");
      quoteMark.className = "testimonial-card__quote-mark";
      quoteMark.setAttribute("aria-hidden", "true");
      quoteMark.textContent = "“";

      const text = document.createElement("p");
      text.className = "testimonial-card__text";
      text.textContent = pickLangValue(item.quote);

      cardTop.appendChild(quoteMark);
      cardTop.appendChild(text);
      card.appendChild(cardTop);

      const author = document.createElement("div");
      author.className = "testimonial-card__author";

      const avatar = document.createElement("span");
      avatar.className = "testimonial-card__avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.textContent = item.initials || "NL";

      const info = document.createElement("div");
      const name = document.createElement("p");
      name.className = "testimonial-card__name";
      name.textContent = pickLangValue(item.customerName);

      const service = document.createElement("p");
      service.className = "testimonial-card__service";
      service.textContent = pickLangValue(item.serviceType);

      info.appendChild(name);
      info.appendChild(service);

      if (item.reviewDate && !isSample) {
        const dateEl = document.createElement("p");
        dateEl.className = "testimonial-card__date";
        dateEl.textContent = pickLangValue(item.reviewDate);
        info.appendChild(dateEl);
      }

      author.appendChild(avatar);
      author.appendChild(info);
      card.appendChild(author);

      container.appendChild(card);
    });
  }

  /* ========================================================================
     Bilingual i18n Application
     ======================================================================== */
  function applyTranslations(lang, animate = false) {
    if (!DICT[lang]) lang = "id";
    currentLang = lang;

    const mainEl = document.getElementById("main-content");
    if (animate && mainEl) {
      mainEl.classList.add("is-lang-switching");
    }

    document.documentElement.setAttribute("lang", lang);
    document.title = t("meta.title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const translated = t(key);
      if (typeof translated === "string") {
        el.textContent = translated;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const translated = t(key);
      if (typeof translated === "string") {
        el.setAttribute("placeholder", translated);
      }
    });

    document.querySelectorAll("[data-i18n-list]").forEach((ul) => {
      const key = ul.getAttribute("data-i18n-list");
      const items = t(key);
      if (Array.isArray(items)) {
        ul.innerHTML = "";
        items.forEach((line) => {
          const li = document.createElement("li");
          li.textContent = line;
          ul.appendChild(li);
        });
      }
    });

    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      const opt = btn.getAttribute("data-lang-option");
      const active = opt === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const settingsBtn = document.getElementById("settings-menu-btn");
    if (settingsBtn) {
      settingsBtn.setAttribute("aria-label", t("nav.settingsBtn"));
    }

    const waFloat = document.querySelector(".wa-float");
    if (waFloat) {
      waFloat.setAttribute("aria-label", t("waFloat.aria"));
    }

    document.querySelectorAll(".js-lightbox-trigger").forEach((btn) => {
      btn.setAttribute("aria-label", t("projects.zoomAria"));
    });

    const lightboxClose = document.querySelector(".lightbox__close");
    if (lightboxClose) {
      lightboxClose.setAttribute("aria-label", t("projects.closeLightboxAria"));
    }

    const lightboxPrev = document.getElementById("lightbox-prev");
    if (lightboxPrev) {
      lightboxPrev.setAttribute("aria-label", t("projects.prevLightboxAria"));
    }

    const lightboxNext = document.getElementById("lightbox-next");
    if (lightboxNext) {
      lightboxNext.setAttribute("aria-label", t("projects.nextLightboxAria"));
    }

    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
      backToTopBtn.setAttribute("aria-label", t("nav.backToTop"));
      backToTopBtn.setAttribute("title", t("nav.backToTop"));
    }

    const testPrev = document.getElementById("testimonials-prev");
    if (testPrev) testPrev.setAttribute("aria-label", t("testimonials.prevAria"));
    const testNext = document.getElementById("testimonials-next");
    if (testNext) testNext.setAttribute("aria-label", t("testimonials.nextAria"));

    const reviewClose = document.querySelector(".review-modal__close");
    if (reviewClose) reviewClose.setAttribute("aria-label", t("testimonials.modalCloseAria"));

    document.querySelectorAll(".js-copy-btn").forEach((btn) => {
      btn.setAttribute("aria-label", t("contact.copyAria"));
    });

    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    if (hamburgerBtn && navMenu) {
      const isOpen = navMenu.classList.contains("is-open");
      hamburgerBtn.setAttribute("aria-label", isOpen ? t("nav.menuClose") : t("nav.menuOpen"));
    }

    syncContactConfig();
    renderServicePricing(animate);
    renderPackages(animate);
    renderTestimonials();

    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (e) { }

    window.dispatchEvent(new CustomEvent("netlink:langchange", { detail: { lang } }));

    if (animate && mainEl) {
      window.setTimeout(() => {
        mainEl.classList.remove("is-lang-switching");
      }, 150);
    }
  }

  /* ========================================================================
     DOM Ready Wiring
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Initialize Theme & Language
    applyTheme(currentThemeMode, false);
    applyTranslations(currentLang, false);

    if (systemDarkQuery.addEventListener) {
      systemDarkQuery.addEventListener("change", () => {
        if (currentThemeMode === "system") {
          applyTheme("system", false);
        }
      });
    }

    // 2. Three-Dots Settings Popover (⋮)
    const settingsMenu = document.getElementById("settings-menu");
    const settingsBtn = document.getElementById("settings-menu-btn");
    const settingsPopover = document.getElementById("settings-popover");
    let popoverCloseTimer = null;

    function clampPopoverToViewport() {
      if (!settingsPopover) return;
      settingsPopover.style.transform = "";
      settingsPopover.style.left = "";
      settingsPopover.style.right = "";

      const rect = settingsPopover.getBoundingClientRect();
      const margin = 12;
      if (rect.left < margin) {
        const shiftRight = margin - rect.left;
        settingsPopover.style.right = `${-shiftRight}px`;
      } else if (rect.right > window.innerWidth - margin) {
        const shiftLeft = rect.right - (window.innerWidth - margin);
        settingsPopover.style.right = `${shiftLeft}px`;
      }
    }

    function openSettingsPopover() {
      if (!settingsBtn || !settingsPopover) return;
      if (popoverCloseTimer) {
        window.clearTimeout(popoverCloseTimer);
        popoverCloseTimer = null;
      }
      // Close mobile nav drawer if open
      if (navMenu && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }

      settingsPopover.hidden = false;
      settingsBtn.setAttribute("aria-expanded", "true");
      clampPopoverToViewport();

      if (prefersReducedMotion) {
        settingsPopover.classList.add("is-open");
      } else {
        window.requestAnimationFrame(() => {
          settingsPopover.classList.add("is-open");
        });
      }
    }

    function closeSettingsPopover(restoreFocus = false) {
      if (!settingsBtn || !settingsPopover || settingsPopover.hidden) return;
      settingsPopover.classList.remove("is-open");
      settingsBtn.setAttribute("aria-expanded", "false");

      if (prefersReducedMotion) {
        settingsPopover.hidden = true;
      } else {
        popoverCloseTimer = window.setTimeout(() => {
          settingsPopover.hidden = true;
          popoverCloseTimer = null;
        }, 190);
      }

      if (restoreFocus) {
        settingsBtn.focus();
      }
    }

    if (settingsBtn && settingsPopover && settingsMenu) {
      settingsBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        if (settingsPopover.hidden || !settingsPopover.classList.contains("is-open")) {
          openSettingsPopover();
        } else {
          closeSettingsPopover(false);
        }
      });

      document.addEventListener("click", (event) => {
        if (!settingsPopover.hidden && !settingsMenu.contains(event.target)) {
          closeSettingsPopover(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !settingsPopover.hidden) {
          closeSettingsPopover(true);
        }
      });

      window.addEventListener(
        "resize",
        () => {
          if (!settingsPopover.hidden) {
            clampPopoverToViewport();
          }
        },
        { passive: true }
      );
    }

    document.querySelectorAll("[data-theme-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-theme-option");
        applyTheme(mode, true);
      });
    });

    document.querySelectorAll("[data-lang-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang-option");
        if (lang !== currentLang) {
          applyTranslations(lang, true);
          if (contactForm && contactForm.querySelector(".is-invalid")) {
            validateContactForm();
          }
        }
      });
    });

    // 3. Bind WhatsApp Buttons
    document.querySelectorAll(".js-whatsapp-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.getAttribute("data-wa-key") || "hero";
        const message = t(`whatsappMessages.${key}`);
        openWhatsApp(typeof message === "string" ? message : t("whatsappMessages.hero"));
      });
    });

    // 4. Smart Sticky Navbar, Back-to-Top & Active Section Indicator
    const navbar = document.getElementById("navbar");
    const navList = document.getElementById("nav-list");
    const navIndicator = document.getElementById("nav-indicator");
    const navLinks = document.querySelectorAll(".navbar__link");
    const sections = document.querySelectorAll("main section[id]");
    const backToTopBtn = document.getElementById("back-to-top");
    const heroGridBg = document.getElementById("hero-grid-bg");
    const heroVisual = document.getElementById("hero-visual");
    let currentActiveNavId = "home";
    let backToTopHideTimer = null;

    function mapSectionToNavId(sectionId) {
      if (sectionId === "providers") return "services";
      if (sectionId === "advantages") return "about";
      if (sectionId === "process" || sectionId === "testimonials") return "projects";
      return sectionId;
    }

    function updateNavIndicator() {
      if (!navIndicator || !navList) return;
      if (window.innerWidth < 1024) {
        navIndicator.style.opacity = "0";
        return;
      }
      const activeLink = navList.querySelector(".navbar__link.active");
      if (!activeLink) {
        navIndicator.style.opacity = "0";
        return;
      }
      const listRect = navList.getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      const left = linkRect.left - listRect.left;
      navIndicator.style.width = `${linkRect.width}px`;
      navIndicator.style.transform = `translate3d(${left}px, 0, 0)`;
      navIndicator.style.opacity = "1";
    }

    function setActiveNavId(navId) {
      if (!navId) return;
      currentActiveNavId = navId;
      navLinks.forEach((link) => {
        const target = link.getAttribute("href").replace("#", "");
        link.classList.toggle("active", target === navId);
      });
      updateNavIndicator();
    }

    function updateScrollEffects() {
      const scrollY = window.scrollY || window.pageYOffset;

      if (navbar) {
        navbar.classList.toggle("is-scrolled", scrollY > 16);
      }

      if (backToTopBtn) {
        const shouldShow = scrollY > 420;
        if (shouldShow) {
          if (backToTopHideTimer) {
            window.clearTimeout(backToTopHideTimer);
            backToTopHideTimer = null;
          }
          if (backToTopBtn.hidden) {
            backToTopBtn.hidden = false;
            window.requestAnimationFrame(() => {
              backToTopBtn.classList.add("is-visible");
            });
          } else {
            backToTopBtn.classList.add("is-visible");
          }
        } else if (!backToTopBtn.hidden && backToTopBtn.classList.contains("is-visible")) {
          backToTopBtn.classList.remove("is-visible");
          backToTopHideTimer = window.setTimeout(() => {
            backToTopBtn.hidden = true;
            backToTopHideTimer = null;
          }, 240);
        }
      }

      // Subtle desktop-only Hero parallax
      if (!prefersReducedMotion && window.innerWidth >= 1024) {
        const clampedY = Math.min(scrollY, 720);
        if (heroGridBg) {
          heroGridBg.style.transform = `translate3d(0, ${(clampedY * 0.14).toFixed(1)}px, 0)`;
        }
        if (heroVisual) {
          heroVisual.style.transform = `translate3d(0, ${(clampedY * 0.045).toFixed(1)}px, 0)`;
        }
      } else {
        if (heroGridBg) heroGridBg.style.transform = "";
        if (heroVisual) heroVisual.style.transform = "";
      }

      // Top/bottom edge overrides for active section
      if (scrollY < 70) {
        if (currentActiveNavId !== "home") setActiveNavId("home");
      } else if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        if (currentActiveNavId !== "contact") setActiveNavId("contact");
      }
    }

    function fallbackActiveNavByScroll() {
      const scrollPos = window.scrollY + 140;
      let activeId = "home";
      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          const mapped = mapSectionToNavId(section.getAttribute("id"));
          if (document.querySelector(`.navbar__link[href="#${mapped}"]`)) {
            activeId = mapped;
          }
        }
      });
      setActiveNavId(activeId);
    }

    if ("IntersectionObserver" in window && sections.length > 0) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            const rawId = visible[0].target.getAttribute("id");
            const mapped = mapSectionToNavId(rawId);
            if (document.querySelector(`.navbar__link[href="#${mapped}"]`)) {
              setActiveNavId(mapped);
            }
          }
        },
        {
          rootMargin: "-32% 0px -52% 0px",
          threshold: [0.05, 0.25, 0.5]
        }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    } else {
      window.addEventListener("scroll", fallbackActiveNavByScroll, { passive: true });
      fallbackActiveNavByScroll();
    }

    let scrollRafPending = false;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollRafPending) return;
        scrollRafPending = true;
        window.requestAnimationFrame(() => {
          updateScrollEffects();
          scrollRafPending = false;
        });
      },
      { passive: true }
    );

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }

    updateScrollEffects();
    window.requestAnimationFrame(updateNavIndicator);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateNavIndicator);
    }
    window.addEventListener("resize", updateNavIndicator, { passive: true });
    window.addEventListener("netlink:langchange", () => {
      window.requestAnimationFrame(updateNavIndicator);
    });

    // 5. Mobile Hamburger Menu (Overlay + Body Scroll Lock + Stagger)
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    const navBackdrop = document.getElementById("nav-backdrop");
    let backdropHideTimer = null;

    function setMenuOpen(isOpen) {
      if (!hamburgerBtn || !navMenu) return;
      if (isOpen) {
        closeSettingsPopover(false);
      }

      hamburgerBtn.classList.toggle("is-active", isOpen);
      navMenu.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("is-menu-open", isOpen);
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
      hamburgerBtn.setAttribute("aria-label", isOpen ? t("nav.menuClose") : t("nav.menuOpen"));

      if (navBackdrop) {
        if (backdropHideTimer) {
          window.clearTimeout(backdropHideTimer);
          backdropHideTimer = null;
        }
        if (isOpen) {
          navBackdrop.hidden = false;
          window.requestAnimationFrame(() => {
            navBackdrop.classList.add("is-open");
          });
        } else {
          navBackdrop.classList.remove("is-open");
          backdropHideTimer = window.setTimeout(() => {
            navBackdrop.hidden = true;
            backdropHideTimer = null;
          }, 260);
        }
      }
    }

    if (hamburgerBtn && navMenu) {
      hamburgerBtn.addEventListener("click", () => {
        setMenuOpen(!navMenu.classList.contains("is-open"));
      });

      navMenu.querySelectorAll("a, .js-whatsapp-btn").forEach((item) => {
        item.addEventListener("click", () => setMenuOpen(false));
      });

      if (navBackdrop) {
        navBackdrop.addEventListener("click", () => setMenuOpen(false));
      }

      window.addEventListener(
        "resize",
        () => {
          if (window.innerWidth >= 1024 && navMenu.classList.contains("is-open")) {
            setMenuOpen(false);
          }
        },
        { passive: true }
      );

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
          setMenuOpen(false);
          hamburgerBtn.focus();
        }
      });
    }

    // 6. Projects Category Filter
    const filterButtons = document.querySelectorAll(".filter-tab[data-filter]");
    const projectCards = document.querySelectorAll(".project-card[data-category]");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach((tab) => {
          const active = tab === btn;
          tab.classList.toggle("is-active", active);
          tab.setAttribute("aria-selected", String(active));
        });

        projectCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const shouldShow = selected === "all" || cat === selected;
          card.hidden = !shouldShow;
          if (shouldShow) {
            card.classList.add("is-visible");
          }
        });
      });
    });

    // 7. Project Lightbox Preview (Prev/Next + Click Image)
    const lightbox = document.getElementById("project-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCat = document.getElementById("lightbox-cat");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxDesc = document.getElementById("lightbox-desc");
    const lightboxCounter = document.getElementById("lightbox-counter");
    const lightboxPrev = document.getElementById("lightbox-prev");
    const lightboxNext = document.getElementById("lightbox-next");
    let lastLightboxTrigger = null;
    let currentLightboxIdx = 0;

    function getVisibleProjectCards() {
      return Array.from(projectCards).filter((card) => !card.hidden);
    }

    function showLightboxByIndex(idx) {
      const visibleCards = getVisibleProjectCards();
      if (visibleCards.length === 0) return;
      const safeIdx = ((idx % visibleCards.length) + visibleCards.length) % visibleCards.length;
      currentLightboxIdx = safeIdx;
      const card = visibleCards[safeIdx];

      const img = card.querySelector("img");
      const cat = card.querySelector(".project-card__cat");
      const title = card.querySelector(".project-card__title");
      const desc = card.querySelector(".project-card__desc");

      lightboxImg.src = img ? img.src : "";
      lightboxImg.alt = img ? img.alt : "";
      lightboxCat.textContent = cat ? cat.textContent : "";
      lightboxTitle.textContent = title ? title.textContent : "";
      lightboxDesc.textContent = desc ? desc.textContent : "";
      if (lightboxCounter) {
        lightboxCounter.textContent = `${safeIdx + 1} / ${visibleCards.length}`;
      }
      if (lightboxPrev && lightboxNext) {
        const multiple = visibleCards.length > 1;
        lightboxPrev.hidden = !multiple;
        lightboxNext.hidden = !multiple;
      }
    }

    function openLightboxForCard(card, triggerEl) {
      if (!card || !lightbox) return;
      const visibleCards = getVisibleProjectCards();
      const idx = Math.max(0, visibleCards.indexOf(card));
      lastLightboxTrigger = triggerEl || card.querySelector(".js-lightbox-trigger");

      showLightboxByIndex(idx);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      const closeBtn = lightbox.querySelector(".lightbox__close");
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastLightboxTrigger) {
        lastLightboxTrigger.focus();
        lastLightboxTrigger = null;
      }
    }

    document.querySelectorAll(".project-card__media").forEach((media) => {
      media.addEventListener("click", (event) => {
        const card = media.closest(".project-card");
        const trigger = event.target.closest(".js-lightbox-trigger") || media.querySelector(".js-lightbox-trigger");
        openLightboxForCard(card, trigger);
      });
    });

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", () => showLightboxByIndex(currentLightboxIdx - 1));
    }
    if (lightboxNext) {
      lightboxNext.addEventListener("click", () => showLightboxByIndex(currentLightboxIdx + 1));
    }

    if (lightbox) {
      lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
        el.addEventListener("click", closeLightbox);
      });
      document.addEventListener("keydown", (event) => {
        if (lightbox.hidden) return;
        if (event.key === "Escape") {
          closeLightbox();
        } else if (event.key === "ArrowLeft") {
          showLightboxByIndex(currentLightboxIdx - 1);
        } else if (event.key === "ArrowRight") {
          showLightboxByIndex(currentLightboxIdx + 1);
        }
      });
    }

    // 8. Interactive Working Process Step Highlight
    const processSteps = document.querySelectorAll(".process-step");
    processSteps.forEach((step) => {
      function activateStep() {
        processSteps.forEach((s) => s.classList.remove("is-active-step"));
        step.classList.add("is-active-step");
      }
      step.addEventListener("click", activateStep);
      step.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activateStep();
        }
      });
    });

    // 9. Testimonials Carousel (Responsive Track, Dots, Touch Swipe & Gentle Autoplay)
    const testViewport = document.getElementById("testimonials-viewport");
    const testTrack = document.getElementById("testimonials-list");
    const testPrevBtn = document.getElementById("testimonials-prev");
    const testNextBtn = document.getElementById("testimonials-next");
    const testDotsContainer = document.getElementById("testimonials-dots");
    let currentSlide = 0;
    let autoplayTimer = null;

    function getVisibleTestimonialsCount() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }

    function updateTestimonialsCarousel(resetSlide = false) {
      if (!testTrack) return;
      const cards = testTrack.querySelectorAll(".testimonial-card");
      const total = cards.length;
      const visible = getVisibleTestimonialsCount();
      const maxSlide = Math.max(0, total - visible);

      if (resetSlide) currentSlide = 0;
      if (currentSlide > maxSlide) currentSlide = maxSlide;
      if (currentSlide < 0) currentSlide = 0;

      if (cards.length > 0) {
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = 24;
        const offset = currentSlide * (cardWidth + gap);
        testTrack.style.transform = `translate3d(${-offset}px, 0, 0)`;
      } else {
        testTrack.style.transform = "translate3d(0, 0, 0)";
      }

      if (testPrevBtn && testNextBtn) {
        const noSlide = maxSlide === 0;
        testPrevBtn.disabled = noSlide || currentSlide === 0;
        testNextBtn.disabled = noSlide || currentSlide === maxSlide;
      }

      if (testDotsContainer) {
        const slideCount = maxSlide + 1;
        testDotsContainer.innerHTML = "";
        if (slideCount > 1) {
          for (let i = 0; i < slideCount; i += 1) {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = i === currentSlide ? "testimonials-dot is-active" : "testimonials-dot";
            dot.setAttribute("role", "tab");
            dot.setAttribute("aria-selected", String(i === currentSlide));
            dot.setAttribute("aria-label", `${t("testimonials.dotAria")}${i + 1}`);
            dot.addEventListener("click", () => {
              currentSlide = i;
              updateTestimonialsCarousel(false);
              restartAutoplay();
            });
            testDotsContainer.appendChild(dot);
          }
        }
      }
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function restartAutoplay() {
      stopAutoplay();
      if (prefersReducedMotion || !testTrack) return;
      const total = testTrack.querySelectorAll(".testimonial-card").length;
      const maxSlide = Math.max(0, total - getVisibleTestimonialsCount());
      if (maxSlide <= 0) return;

      autoplayTimer = window.setInterval(() => {
        const reviewModalEl = document.getElementById("review-modal");
        if (reviewModalEl && !reviewModalEl.hidden) return;
        const currentMax = Math.max(
          0,
          testTrack.querySelectorAll(".testimonial-card").length - getVisibleTestimonialsCount()
        );
        currentSlide = currentSlide >= currentMax ? 0 : currentSlide + 1;
        updateTestimonialsCarousel(false);
      }, 7500);
    }

    if (testPrevBtn) {
      testPrevBtn.addEventListener("click", () => {
        currentSlide = Math.max(0, currentSlide - 1);
        updateTestimonialsCarousel(false);
        restartAutoplay();
      });
    }

    if (testNextBtn) {
      testNextBtn.addEventListener("click", () => {
        const maxSlide = Math.max(
          0,
          (testTrack ? testTrack.querySelectorAll(".testimonial-card").length : 0) -
            getVisibleTestimonialsCount()
        );
        currentSlide = Math.min(maxSlide, currentSlide + 1);
        updateTestimonialsCarousel(false);
        restartAutoplay();
      });
    }

    if (testViewport) {
      let touchStartX = 0;
      let touchStartY = 0;

      testViewport.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].clientX;
          touchStartY = e.changedTouches[0].clientY;
          stopAutoplay();
        },
        { passive: true }
      );

      testViewport.addEventListener(
        "touchend",
        (e) => {
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            const maxSlide = Math.max(
              0,
              (testTrack ? testTrack.querySelectorAll(".testimonial-card").length : 0) -
                getVisibleTestimonialsCount()
            );
            if (dx < 0) {
              currentSlide = Math.min(maxSlide, currentSlide + 1);
            } else {
              currentSlide = Math.max(0, currentSlide - 1);
            }
            updateTestimonialsCarousel(false);
          }
          restartAutoplay();
        },
        { passive: true }
      );

      testViewport.addEventListener("mouseenter", stopAutoplay);
      testViewport.addEventListener("mouseleave", restartAutoplay);
      testViewport.addEventListener("focusin", stopAutoplay);
      testViewport.addEventListener("focusout", restartAutoplay);
    }

    updateTestimonialsCarousel(true);
    restartAutoplay();
    window.addEventListener("resize", () => updateTestimonialsCarousel(false), { passive: true });
    window.addEventListener("netlink:langchange", () => {
      window.requestAnimationFrame(() => updateTestimonialsCarousel(false));
    });

    // 10. Review Submission Modal (Honest Moderation Flow — No Unverified Public Injection)
    const reviewModal = document.getElementById("review-modal");
    const openReviewModalBtn = document.getElementById("open-review-modal-btn");
    const reviewForm = document.getElementById("review-form");
    const reviewNameInput = document.getElementById("review-name");
    const reviewServiceInput = document.getElementById("review-service");
    const reviewRatingInput = document.getElementById("review-rating");
    const reviewTextInput = document.getElementById("review-text");
    const reviewStatus = document.getElementById("review-form-status");
    const reviewSubmitBtn = document.getElementById("review-submit-btn");
    const reviewSendWaBtn = document.getElementById("review-send-wa-btn");
    const starBtns = document.querySelectorAll(".star-picker__btn[data-rating-val]");
    let selectedStarValue = 0;
    let lastValidReviewDraft = null;

    function paintStarPicker(hoverVal = 0) {
      const activeVal = hoverVal || selectedStarValue;
      starBtns.forEach((btn) => {
        const val = Number(btn.getAttribute("data-rating-val"));
        btn.classList.toggle("is-hovered", hoverVal > 0 && val <= hoverVal);
        btn.classList.toggle("is-selected", hoverVal === 0 && val <= selectedStarValue);
        btn.setAttribute("aria-checked", String(val === selectedStarValue));
      });
      if (reviewRatingInput) {
        reviewRatingInput.value = selectedStarValue > 0 ? String(selectedStarValue) : "";
      }
      const hint = document.getElementById("review-rating-hint");
      if (hint && activeVal > 0) {
        hint.textContent = `${activeVal} / 5`;
      } else if (hint) {
        hint.textContent = t("testimonials.ratingHint");
      }
    }

    starBtns.forEach((btn) => {
      const val = Number(btn.getAttribute("data-rating-val"));
      btn.addEventListener("mouseenter", () => paintStarPicker(val));
      btn.addEventListener("mouseleave", () => paintStarPicker(0));
      btn.addEventListener("click", () => {
        selectedStarValue = val;
        paintStarPicker(0);
        setFieldError(document.getElementById("review-star-picker"), "review-error-rating", "");
      });
      btn.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowUp") {
          event.preventDefault();
          selectedStarValue = Math.min(5, (selectedStarValue || 0) + 1);
          paintStarPicker(0);
        } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
          event.preventDefault();
          selectedStarValue = Math.max(1, (selectedStarValue || 2) - 1);
          paintStarPicker(0);
        }
      });
    });

    function openReviewModal() {
      if (!reviewModal) return;
      stopAutoplay();
      reviewModal.hidden = false;
      document.body.style.overflow = "hidden";
      if (reviewNameInput) reviewNameInput.focus();
    }

    function closeReviewModal() {
      if (!reviewModal || reviewModal.hidden) return;
      reviewModal.hidden = true;
      document.body.style.overflow = "";
      if (openReviewModalBtn) openReviewModalBtn.focus();
      restartAutoplay();
    }

    if (openReviewModalBtn) {
      openReviewModalBtn.addEventListener("click", openReviewModal);
    }

    if (reviewModal) {
      reviewModal.querySelectorAll("[data-review-close]").forEach((el) => {
        el.addEventListener("click", closeReviewModal);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !reviewModal.hidden) {
          closeReviewModal();
        }
      });
    }

    function validateReviewForm() {
      let valid = true;
      const nameVal = reviewNameInput ? reviewNameInput.value.trim() : "";
      const serviceVal = reviewServiceInput ? reviewServiceInput.value.trim() : "";
      const ratingVal = selectedStarValue;
      const textVal = reviewTextInput ? reviewTextInput.value.trim() : "";

      if (nameVal.length < 2) {
        setFieldError(reviewNameInput, "review-error-name", t("testimonials.errors.name"));
        valid = false;
      } else {
        setFieldError(reviewNameInput, "review-error-name", "");
      }

      if (!serviceVal) {
        setFieldError(reviewServiceInput, "review-error-service", t("testimonials.errors.service"));
        valid = false;
      } else {
        setFieldError(reviewServiceInput, "review-error-service", "");
      }

      const ratingErrEl = document.getElementById("review-error-rating");
      if (ratingVal < 1 || ratingVal > 5) {
        if (ratingErrEl) ratingErrEl.textContent = t("testimonials.errors.rating");
        valid = false;
      } else if (ratingErrEl) {
        ratingErrEl.textContent = "";
      }

      if (textVal.length < 15) {
        setFieldError(reviewTextInput, "review-error-text", t("testimonials.errors.review"));
        valid = false;
      } else {
        setFieldError(reviewTextInput, "review-error-text", "");
      }

      return valid;
    }

    if (reviewForm) {
      [reviewNameInput, reviewServiceInput, reviewTextInput].forEach((field) => {
        if (!field) return;
        const evt = field.tagName === "SELECT" ? "change" : "input";
        field.addEventListener(evt, () => {
          if (field.classList.contains("is-invalid")) {
            validateReviewForm();
          }
        });
      });

      reviewForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (reviewSendWaBtn) reviewSendWaBtn.hidden = true;

        if (!validateReviewForm()) {
          if (reviewStatus) {
            reviewStatus.textContent = t("testimonials.errors.summary");
            reviewStatus.className = "form-status is-error";
          }
          return;
        }

        const payload = {
          name: reviewNameInput.value.trim(),
          service: reviewServiceInput.value.trim(),
          rating: selectedStarValue,
          review: reviewTextInput.value.trim(),
          submittedAt: new Date().toISOString()
        };
        lastValidReviewDraft = payload;

        const endpoint = typeof CONFIG.reviewSubmissionEndpoint === "string"
          ? CONFIG.reviewSubmissionEndpoint.trim()
          : "";

        if (endpoint) {
          if (reviewSubmitBtn) {
            reviewSubmitBtn.disabled = true;
            const span = reviewSubmitBtn.querySelector("span");
            if (span) span.textContent = t("testimonials.submittingBtn");
          }
          try {
            const resp = await fetch(endpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            });
            if (!resp.ok) throw new Error("HTTP error");
            if (reviewStatus) {
              reviewStatus.textContent = t("testimonials.submittedServerOk");
              reviewStatus.className = "form-status is-success";
            }
            reviewForm.reset();
            selectedStarValue = 0;
            paintStarPicker(0);
          } catch (err) {
            if (reviewStatus) {
              reviewStatus.textContent = t("testimonials.pendingBackendInfo");
              reviewStatus.className = "form-status is-success";
            }
            if (reviewSendWaBtn) reviewSendWaBtn.hidden = false;
          } finally {
            if (reviewSubmitBtn) {
              reviewSubmitBtn.disabled = false;
              const span = reviewSubmitBtn.querySelector("span");
              if (span) span.textContent = t("testimonials.submitBtn");
            }
          }
          return;
        }

        // Honest feedback when no backend database is connected
        if (reviewStatus) {
          reviewStatus.textContent = t("testimonials.pendingBackendInfo");
          reviewStatus.className = "form-status is-success";
        }
        if (reviewSendWaBtn) {
          reviewSendWaBtn.hidden = false;
        }
      });
    }

    if (reviewSendWaBtn) {
      reviewSendWaBtn.addEventListener("click", () => {
        if (!lastValidReviewDraft) return;
        const isEn = currentLang === "en";
        const msg = [
          t("whatsappMessages.reviewHeader"),
          "",
          `${isEn ? "Name" : "Nama"}: ${lastValidReviewDraft.name}`,
          `${isEn ? "Service" : "Layanan"}: ${lastValidReviewDraft.service}`,
          `Rating: ${lastValidReviewDraft.rating} / 5`,
          `${isEn ? "Review" : "Ulasan"}: ${lastValidReviewDraft.review}`
        ].join("\n");
        openWhatsApp(msg);
      });
    }

    // 11. Contact Click-to-Copy Micro-interaction
    document.querySelectorAll(".js-copy-btn").forEach((btn) => {
      let copyTimer = null;
      btn.addEventListener("click", async () => {
        const targetType = btn.getAttribute("data-copy-target");
        const textToCopy =
          targetType === "email"
            ? (CONFIG.contact && CONFIG.contact.email) || "info@netlinksolutions.id"
            : formatDisplayPhone(getWhatsAppNumber());

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textToCopy);
          } else {
            const ta = document.createElement("textarea");
            ta.value = textToCopy;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
          }
          const label = btn.querySelector(".contact-copy-btn__label");
          btn.classList.add("is-copied");
          if (label) {
            label.textContent = t("contact.copiedText");
            label.hidden = false;
          }
          if (copyTimer) window.clearTimeout(copyTimer);
          copyTimer = window.setTimeout(() => {
            btn.classList.remove("is-copied");
            if (label) label.hidden = true;
          }, 2000);
        } catch (e) { }
      });
    });

    // 12. Scroll Reveal Animation (respects prefers-reduced-motion)
    const revealElements = document.querySelectorAll(".reveal");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -32px 0px"
        }
      );
      revealElements.forEach((el) => revealObserver.observe(el));
    }

    // 13. Contact Form Validation & WhatsApp Submit
    const contactForm = document.getElementById("contact-form");
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const phoneInput = document.getElementById("contact-phone");
    const serviceInput = document.getElementById("contact-service");
    const messageInput = document.getElementById("contact-message");
    const formStatus = document.getElementById("form-status");

    function setFieldError(input, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (!input || !errorEl) return;
      if (message) {
        input.classList.add("is-invalid");
        errorEl.textContent = message;
      } else {
        input.classList.remove("is-invalid");
        errorEl.textContent = "";
      }
    }

    function validateContactForm() {
      let isValid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const serviceVal = serviceInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (nameVal.length < 2) {
        setFieldError(nameInput, "error-name", t("contact.errors.name"));
        isValid = false;
      } else {
        setFieldError(nameInput, "error-name", "");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, "error-email", t("contact.errors.email"));
        isValid = false;
      } else {
        setFieldError(emailInput, "error-email", "");
      }

      const digitsOnly = phoneVal.replace(/\D/g, "");
      if (digitsOnly.length < 9 || digitsOnly.length > 15) {
        setFieldError(phoneInput, "error-phone", t("contact.errors.phone"));
        isValid = false;
      } else {
        setFieldError(phoneInput, "error-phone", "");
      }

      if (!serviceVal) {
        setFieldError(serviceInput, "error-service", t("contact.errors.service"));
        isValid = false;
      } else {
        setFieldError(serviceInput, "error-service", "");
      }

      if (messageVal.length < 5) {
        setFieldError(messageInput, "error-message", t("contact.errors.message"));
        isValid = false;
      } else {
        setFieldError(messageInput, "error-message", "");
      }

      return isValid;
    }

    if (contactForm) {
      [nameInput, emailInput, phoneInput, serviceInput, messageInput].forEach((field) => {
        if (!field) return;
        const eventName = field.tagName === "SELECT" ? "change" : "input";
        field.addEventListener(eventName, () => {
          if (field.classList.contains("is-invalid")) {
            validateContactForm();
          }
        });
      });

      contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!validateContactForm()) {
          formStatus.textContent = t("contact.errors.summary");
          formStatus.className = "form-status is-error";
          return;
        }

        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const phoneVal = phoneInput.value.trim();
        const serviceVal = serviceInput.value.trim();
        const messageVal = messageInput.value.trim();

        const isEn = currentLang === "en";
        const composedMessage = [
          t("whatsappMessages.formHeader"),
          "",
          `${isEn ? "Name" : "Nama"}: ${nameVal}`,
          `Email: ${emailVal}`,
          `${isEn ? "WhatsApp" : "Nomor WhatsApp"}: ${phoneVal}`,
          `${isEn ? "Service" : "Layanan"}: ${serviceVal}`,
          `${isEn ? "Message" : "Kebutuhan"}: ${messageVal}`
        ].join("\n");

        formStatus.textContent = t("contact.statusSuccess");
        formStatus.className = "form-status is-success";
        openWhatsApp(composedMessage);
      });
    }
  });
})();
