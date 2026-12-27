/* ==========================================================================
   Horizon Institute of Technology, Pune — Office of the Principal
   Standalone Vanilla JavaScript (Zero Dependencies)
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const header = document.querySelector(".site-header");
  const backToTopBtn = document.querySelector(".back-to-top");

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", y > 320);
    }
    updateTimelineProgress();
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     2. Smooth Back to Top Button
     ------------------------------------------------------------------------ */
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Navigation Highlighting
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll(".nav__link");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  /* ------------------------------------------------------------------------
     4. Responsive Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav");
  const navBackdrop = document.querySelector(".nav-backdrop");

  function setMenuOpen(open) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    navMenu.classList.toggle("is-open", open);
    if (navBackdrop) navBackdrop.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isExpanded);
    });

    if (navBackdrop) {
      navBackdrop.addEventListener("click", () => setMenuOpen(false));
    }

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Smooth Internal Page Transitions
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion) {
    document.querySelectorAll('a[href$=".html"]').forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          anchor.target === "_blank"
        ) {
          return;
        }
        const targetHref = anchor.getAttribute("href");
        if (!targetHref || targetHref.startsWith("http") || targetHref === currentPage) return;

        event.preventDefault();
        document.body.classList.add("page-leaving");
        window.setTimeout(() => {
          window.location.href = targetHref;
        }, 180);
      });
    });

    window.addEventListener("pageshow", () => {
      document.body.classList.remove("page-leaving");
    });
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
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
        { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     7. Animated Statistics Counters
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll("[data-counter]");

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute("data-counter"));
    const suffix = el.getAttribute("data-suffix") || "";
    const prefix = el.getAttribute("data-prefix") || "";
    const decimals = (el.getAttribute("data-counter").split(".")[1] || "").length;
    const duration = 1450;

    if (prefersReducedMotion) {
      el.textContent = prefix + formatNumber(target, decimals) + suffix;
      return;
    }

    const startTime = performance.now();
    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = prefix + formatNumber(value, decimals) + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = prefix + formatNumber(target, decimals) + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  function formatNumber(num, decimals) {
    if (decimals > 0) return num.toFixed(decimals);
    return Math.round(num).toLocaleString("en-IN");
  }

  if (counters.length > 0) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
    } else {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach((el) => counterObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     8. Animated Vertical Timeline Progress Line (About Page)
     ------------------------------------------------------------------------ */
  function updateTimelineProgress() {
    const timeline = document.querySelector(".timeline");
    const bar = document.querySelector(".timeline__progress");
    if (!timeline || !bar) return;

    const rect = timeline.getBoundingClientRect();
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    const triggerPoint = viewHeight * 0.65;
    const total = rect.height;
    const elapsed = Math.min(Math.max(triggerPoint - rect.top, 0), total);
    const pct = total > 0 ? (elapsed / total) * 100 : 0;
    bar.style.height = pct.toFixed(1) + "%";
  }

  /* ------------------------------------------------------------------------
     9. Achievements Category Filter
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const awardCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && awardCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        awardCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const match = selected === "all" || cat === selected;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Initiatives Interactive Tabs
     ------------------------------------------------------------------------ */
  const tabButtons = document.querySelectorAll(".tab-btn[data-tab]");
  const tabPanels = document.querySelectorAll(".tab-panel[data-panel]");

  if (tabButtons.length > 0 && tabPanels.length > 0) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        tabButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        tabPanels.forEach((panel) => {
          const active = panel.getAttribute("data-panel") === target;
          panel.classList.toggle("is-active", active);
          panel.hidden = !active;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Contact Page Accordion
     ------------------------------------------------------------------------ */
  const accordionTriggers = document.querySelectorAll(".accordion-trigger");
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      accordionTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute("aria-expanded", "false");
          const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          if (otherPanel) otherPanel.classList.remove("is-open");
        }
      });

      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.classList.toggle("is-open", !expanded);
    });
  });

  /* ------------------------------------------------------------------------
     12. Contact Form Front-End Validation
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("principalContactForm");
  if (contactForm) {
    const fields = {
      fullName: document.getElementById("fullName"),
      email: document.getElementById("email"),
      phone: document.getElementById("phone"),
      category: document.getElementById("category"),
      subject: document.getElementById("subject"),
      message: document.getElementById("message"),
    };
    const feedback = document.getElementById("formFeedback");
    const refCodeEl = document.getElementById("formRefCode");
    const charCountEl = document.getElementById("messageCount");

    function setFieldError(input, message) {
      if (!input) return;
      const errEl = document.getElementById(input.id + "Error");
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (errEl) errEl.textContent = message;
      } else {
        input.removeAttribute("aria-invalid");
        if (errEl) errEl.textContent = "";
      }
    }

    function validateField(name) {
      const input = fields[name];
      if (!input) return true;
      const value = input.value.trim();

      switch (name) {
        case "fullName":
          if (!value) return setFieldError(input, "Please enter your full name."), false;
          if (value.length < 3) return setFieldError(input, "Name must be at least 3 characters."), false;
          setFieldError(input, "");
          return true;

        case "email": {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!value) return setFieldError(input, "Please enter your email address."), false;
          if (!emailPattern.test(value)) return setFieldError(input, "Please enter a valid email address."), false;
          setFieldError(input, "");
          return true;
        }

        case "phone": {
          if (!value) return setFieldError(input, ""), true; // Optional
          const digits = value.replace(/\D/g, "");
          if (digits.length < 10 || digits.length > 13) {
            return setFieldError(input, "Enter a valid 10–13 digit contact number."), false;
          }
          setFieldError(input, "");
          return true;
        }

        case "category":
          if (!value) return setFieldError(input, "Please select an inquiry category."), false;
          setFieldError(input, "");
          return true;

        case "subject":
          if (!value) return setFieldError(input, "Please provide a brief subject."), false;
          if (value.length < 5) return setFieldError(input, "Subject should be at least 5 characters."), false;
          setFieldError(input, "");
          return true;

        case "message":
          if (!value) return setFieldError(input, "Please enter your message."), false;
          if (value.length < 20) return setFieldError(input, "Please write at least 20 characters so the office can assist you."), false;
          setFieldError(input, "");
          return true;

        default:
          return true;
      }
    }

    Object.keys(fields).forEach((key) => {
      const el = fields[key];
      if (!el) return;
      el.addEventListener("blur", () => validateField(key));
      el.addEventListener("input", () => {
        if (el.getAttribute("aria-invalid") === "true") {
          validateField(key);
        }
        if (key === "message" && charCountEl) {
          charCountEl.textContent = el.value.length + " / 1000";
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;
      let isValid = true;

      Object.keys(fields).forEach((key) => {
        const ok = validateField(key);
        if (!ok) {
          isValid = false;
          if (!firstInvalid) firstInvalid = fields[key];
        }
      });

      if (!isValid) {
        if (feedback) feedback.classList.remove("is-visible");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const refNum = "HIT-PO-" + String(Math.floor(100000 + Math.random() * 900000));
      if (refCodeEl) refCodeEl.textContent = refNum;
      if (feedback) {
        feedback.classList.add("is-visible");
        feedback.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
      }
      contactForm.reset();
      if (charCountEl) charCountEl.textContent = "0 / 1000";
    });
  }
})();
