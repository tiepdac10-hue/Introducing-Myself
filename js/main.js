/**
 * ============================================================
 *  INTRODUCING MYSELF — INTERACTIONS & MOTION CONTROLLER
 * ============================================================
 *  Pure vanilla JS, GPU-friendly transforms, rAF throttled.
 */

(function () {
  "use strict";

  const data = window.PROFILE_DATA;
  const renderer = window.IMRenderer;

  if (!data || !renderer) {
    console.error("Missing PROFILE_DATA or IMRenderer.");
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* 1. Hydrate DOM from profile-data.js */
  renderer.renderAll(data);

  /* Toast helper */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  /* Clipboard helper with fallback */
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  /* ----------------------------------------------------------
     2. THEME POLARITY (Paper / Darkroom)
     ---------------------------------------------------------- */
  const themeBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-toggle-label");
  const themeMeta = document.getElementById("theme-color-meta");

  function applyTheme(mode, notify) {
    const valid = mode === "darkroom" ? "darkroom" : "paper";
    document.documentElement.setAttribute("data-theme", valid);
    if (themeLabel) themeLabel.textContent = valid === "darkroom" ? "Darkroom" : "Paper";
    if (themeBtn) themeBtn.setAttribute("aria-pressed", valid === "darkroom" ? "true" : "false");
    if (themeMeta) themeMeta.setAttribute("content", valid === "darkroom" ? "#111110" : "#F4F1EA");
    try {
      localStorage.setItem("im-theme", valid);
    } catch (e) {}
    if (notify) {
      showToast(valid === "darkroom" ? "Chế độ: Darkroom" : "Chế độ: Paper");
    }
  }

  applyTheme(document.documentElement.getAttribute("data-theme") || "paper", false);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "darkroom" ? "paper" : "darkroom", true);
    });
  }

  /* ----------------------------------------------------------
     3. FULL-SCREEN TYPOGRAPHIC INDEX OVERLAY
     ---------------------------------------------------------- */
  const indexOverlay = document.getElementById("index-overlay");
  const indexOpenBtn = document.getElementById("index-open-btn");
  const indexCloseBtn = document.getElementById("index-close-btn");
  let lastFocusedEl = null;

  function setIndexOpen(open) {
    if (!indexOverlay) return;
    indexOverlay.classList.toggle("is-open", open);
    indexOverlay.setAttribute("aria-hidden", open ? "false" : "true");
    if (indexOpenBtn) indexOpenBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";

    if (open) {
      lastFocusedEl = document.activeElement;
      setTimeout(() => {
        if (indexCloseBtn) indexCloseBtn.focus();
      }, 60);
    } else if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  if (indexOpenBtn) indexOpenBtn.addEventListener("click", () => setIndexOpen(true));
  if (indexCloseBtn) indexCloseBtn.addEventListener("click", () => setIndexOpen(false));
  if (indexOverlay) {
    indexOverlay.querySelectorAll("[data-close-index], [data-overlay-jump]").forEach((node) => {
      node.addEventListener("click", () => setIndexOpen(false));
    });
  }

  // Global keyboard shortcuts: / or Ctrl+K for Index, T for theme, Escape to close
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isTyping =
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable);

    if (event.key === "Escape" && indexOverlay && indexOverlay.classList.contains("is-open")) {
      setIndexOpen(false);
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      setIndexOpen(!indexOverlay.classList.contains("is-open"));
      return;
    }

    if (isTyping) return;

    if (event.key === "/") {
      event.preventDefault();
      setIndexOpen(true);
    } else if (event.key.toLowerCase() === "t" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "darkroom" ? "paper" : "darkroom", true);
    }
  });

  /* ----------------------------------------------------------
     4. LIVE LOCAL CLOCK (Vietnam GMT+7)
     ---------------------------------------------------------- */
  const clockEl = document.getElementById("live-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Ho_Chi_Minh"
      });
      clockEl.textContent = fmt.format(now);
    } catch (e) {
      clockEl.textContent = new Date().toTimeString().slice(0, 8);
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ----------------------------------------------------------
     5. SCROLL-LINKED TELEMETRY, TICKER & TIMELINE SPINE
     ---------------------------------------------------------- */
  const progressFill = document.getElementById("scroll-progress-fill");
  const progressText = document.getElementById("scroll-progress-text");
  const tickerEl = document.getElementById("scroll-ticker");
  const timelineRoot = document.getElementById("timeline-root");
  const timelineFill = document.getElementById("timeline-spine-fill");

  let scrollTicking = false;

  function updateScrollEffects() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (progressFill) {
      progressFill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    if (progressText) {
      progressText.textContent = String(Math.round(ratio * 100)).padStart(2, "0") + "%";
    }

    if (tickerEl && !prefersReducedMotion) {
      const shift = Math.min(320, scrollY * 0.24);
      tickerEl.style.transform = "translate3d(" + -shift.toFixed(1) + "px, 0, 0)";
    }

    if (timelineRoot && timelineFill) {
      const rect = timelineRoot.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.72;
      const filled = Math.min(1, Math.max(0, (viewportAnchor - rect.top) / Math.max(1, rect.height)));
      timelineFill.style.transform = "scaleY(" + filled.toFixed(4) + ")";
    }

    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateScrollEffects, { passive: true });
  updateScrollEffects();

  /* Active Section Tracking (Masthead code + nav + side rail) */
  const sectionCodeEl = document.getElementById("active-section-code");
  const sections = Array.from(document.querySelectorAll("section[data-section-code]"));
  const navLinks = Array.from(document.querySelectorAll(".masthead__link"));
  const railDots = Array.from(document.querySelectorAll(".rail-dot"));

  function setActiveSection(id, code) {
    if (sectionCodeEl && code) sectionCodeEl.textContent = code;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
    });
    railDots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.dataset.railTarget === id);
    });
  }

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id, entry.target.dataset.sectionCode);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* Reveal on Scroll */
  function observeReveals() {
    const reveals = document.querySelectorAll(".reveal");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-inview"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    reveals.forEach((el) => revealObserver.observe(el));
  }
  observeReveals();

  /* ----------------------------------------------------------
     6. CUSTOM POINTER, PORTRAIT TILT & MAGNETIC BUTTONS
     ---------------------------------------------------------- */
  if (isFinePointer && !prefersReducedMotion) {
    const cursor = document.getElementById("custom-cursor");
    const cursorLabel = document.getElementById("cursor-label");
    let cx = -100;
    let cy = -100;
    let tx = -100;
    let ty = -100;
    let rafId = null;

    function tickCursor() {
      cx += (tx - cx) * 0.24;
      cy += (ty - cy) * 0.24;
      if (cursor) {
        cursor.style.transform = "translate3d(" + cx.toFixed(1) + "px, " + cy.toFixed(1) + "px, 0)";
      }
      if (Math.abs(tx - cx) > 0.2 || Math.abs(ty - cy) > 0.2) {
        rafId = window.requestAnimationFrame(tickCursor);
      } else {
        rafId = null;
      }
    }

    document.addEventListener("pointermove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (cursor && !cursor.classList.contains("is-visible")) {
        cursor.classList.add("is-visible");
      }
      const labeledTarget = e.target.closest("[data-cursor]");
      if (cursor && cursorLabel) {
        if (labeledTarget) {
          cursorLabel.textContent = labeledTarget.getAttribute("data-cursor");
          cursor.classList.add("is-labeled");
        } else {
          cursor.classList.remove("is-labeled");
        }
      }
      if (!rafId) rafId = window.requestAnimationFrame(tickCursor);
    });

    document.addEventListener("pointerleave", () => {
      if (cursor) cursor.classList.remove("is-visible");
    });

    // Portrait subtle 3D tilt
    const portrait = document.getElementById("portrait-tilt");
    if (portrait) {
      portrait.addEventListener("pointermove", (e) => {
        const rect = portrait.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        portrait.style.transform =
          "rotate(" + (1.6 + px * 4).toFixed(2) + "deg) rotateX(" + (-py * 6).toFixed(2) + "deg) rotateY(" + (px * 6).toFixed(2) + "deg)";
      });
      portrait.addEventListener("pointerleave", () => {
        portrait.style.transform = "rotate(1.6deg)";
      });
    }

    // Gentle magnetic buttons
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ----------------------------------------------------------
     7. ABOUT — MANIFESTO PERSPECTIVE TABS
     ---------------------------------------------------------- */
  const manifestoTabs = document.getElementById("manifesto-tabs");
  const manifestoPanel = document.getElementById("manifesto-panel");
  const manifestoQuote = document.getElementById("manifesto-quote");
  const manifestoNote = document.getElementById("manifesto-note");

  if (manifestoTabs && manifestoPanel) {
    manifestoTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".manifesto-tab");
      if (!btn) return;
      const id = btn.dataset.perspectiveId;
      const found = data.about.perspectives.find((p) => p.id === id);
      if (!found) return;

      manifestoTabs.querySelectorAll(".manifesto-tab").forEach((t) => {
        const active = t === btn;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      manifestoPanel.classList.add("is-switching");
      setTimeout(() => {
        if (manifestoQuote) manifestoQuote.textContent = found.quote;
        if (manifestoNote) manifestoNote.textContent = found.note;
        manifestoPanel.classList.remove("is-switching");
      }, 150);
    });
  }

  /* ----------------------------------------------------------
     8. SKILLS — FILTERS, MATRIX & ORBITAL INTERACTION
     ---------------------------------------------------------- */
  let activeCategory = "all";
  let selectedSkillId = data.skills.items[0] ? data.skills.items[0].id : null;

  const filterGroup = document.getElementById("skills-filter-group");
  const matrixView = document.getElementById("skills-matrix-view");
  const orbitalView = document.getElementById("skills-orbital-view");
  const matrixGrid = document.getElementById("skills-matrix-grid");
  const orbitalSvg = document.getElementById("orbital-svg");
  const viewSwitchBtns = document.querySelectorAll("[data-skill-view]");

  function refreshSkills() {
    renderer.renderSkillsMatrix(data, activeCategory, selectedSkillId);
    renderer.renderOrbitalMap(data, activeCategory, selectedSkillId);
    const current = data.skills.items.find((s) => s.id === selectedSkillId);
    if (current) renderer.updateOrbitalInspector(data, current);
  }

  if (filterGroup) {
    filterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeCategory = btn.dataset.category || "all";
      filterGroup.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      refreshSkills();
    });
  }

  viewSwitchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.skillView;
      viewSwitchBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });

      const showMatrix = mode === "matrix";
      if (matrixView) {
        matrixView.hidden = !showMatrix;
        matrixView.classList.toggle("is-active", showMatrix);
      }
      if (orbitalView) {
        orbitalView.hidden = showMatrix;
        orbitalView.classList.toggle("is-active", !showMatrix);
      }
    });
  });

  if (matrixGrid) {
    matrixGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".skill-cell");
      if (!card) return;
      selectedSkillId = card.dataset.skillId;
      refreshSkills();
    });
  }

  if (orbitalSvg) {
    function handleOrbitalSelect(target) {
      const node = target.closest(".orbital-node");
      if (!node) return;
      const skillId = node.dataset.skillId;
      const item = data.skills.items.find((s) => s.id === skillId);
      if (!item) return;
      selectedSkillId = skillId;
      refreshSkills();
    }

    orbitalSvg.addEventListener("click", (e) => handleOrbitalSelect(e.target));
    orbitalSvg.addEventListener("pointerover", (e) => {
      const node = e.target.closest(".orbital-node");
      if (!node) return;
      const item = data.skills.items.find((s) => s.id === node.dataset.skillId);
      if (item) {
        renderer.updateOrbitalInspector(data, item);
        const rNum = String((data.skills.levels[item.level] || {}).ring);
        orbitalSvg.querySelectorAll(".orbital-ring").forEach((ring) => {
          ring.classList.toggle("is-highlighted", ring.dataset.ring === rNum);
        });
      }
    });
    orbitalSvg.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const node = e.target.closest(".orbital-node");
        if (node) {
          e.preventDefault();
          handleOrbitalSelect(node);
        }
      }
    });
  }

  /* ----------------------------------------------------------
     9. INTERESTS — GAMES & ANALOG VINYL DECK
     ---------------------------------------------------------- */
  const gameGenres = document.getElementById("game-genres");
  const gameDetailText = document.getElementById("game-detail-text");
  if (gameGenres && gameDetailText) {
    gameGenres.addEventListener("click", (e) => {
      const btn = e.target.closest(".game-genre-btn");
      if (!btn) return;
      const found = data.interests.games.genres.find((g) => g.id === btn.dataset.genreId);
      if (!found) return;
      gameGenres.querySelectorAll(".game-genre-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      gameDetailText.textContent = found.detail;
    });
  }

  const vinylDeck = document.getElementById("vinyl-deck");
  const vinylToggleBtn = document.getElementById("vinyl-toggle-btn");
  const vinylToggleLabel = document.getElementById("vinyl-toggle-label");
  const vinylDiscBtn = document.getElementById("vinyl-disc-btn");
  let isVinylPlaying = false;

  function setVinylState(playing) {
    isVinylPlaying = playing;
    if (vinylDeck) vinylDeck.classList.toggle("is-playing", playing);
    if (vinylToggleBtn) {
      vinylToggleBtn.classList.toggle("is-playing", playing);
      vinylToggleBtn.setAttribute("aria-pressed", playing ? "true" : "false");
    }
    if (vinylToggleLabel) vinylToggleLabel.textContent = playing ? "Tạm dừng" : "Xoay đĩa";
  }

  if (vinylToggleBtn) vinylToggleBtn.addEventListener("click", () => setVinylState(!isVinylPlaying));
  if (vinylDiscBtn) vinylDiscBtn.addEventListener("click", () => setVinylState(!isVinylPlaying));

  const trackSelector = document.getElementById("track-selector");
  if (trackSelector) {
    trackSelector.addEventListener("click", (e) => {
      const btn = e.target.closest(".track-btn");
      if (!btn) return;
      const idx = Number(btn.dataset.trackIndex);
      const track = data.interests.music.tracks[idx];
      if (!track) return;
      trackSelector.querySelectorAll(".track-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderer.renderActiveTrack(track);
      if (!prefersReducedMotion) setVinylState(true);
    });
  }

  /* ----------------------------------------------------------
     10. JOURNEY — TIMELINE ACCORDION DOSSIERS
     ---------------------------------------------------------- */
  const timelineItems = document.getElementById("timeline-items");
  if (timelineItems) {
    timelineItems.addEventListener("click", (e) => {
      const card = e.target.closest(".milestone__card");
      if (!card) return;
      const milestone = card.closest(".milestone");
      if (!milestone) return;
      const willOpen = !milestone.classList.contains("is-open");
      milestone.classList.toggle("is-open", willOpen);
      card.setAttribute("aria-expanded", willOpen ? "true" : "false");
      const toggleText = card.querySelector(".milestone__toggle span");
      if (toggleText) toggleText.textContent = willOpen ? "Thu gọn" : "Chi tiết";
      // Update timeline spine calculation smoothly after transition
      setTimeout(updateScrollEffects, 360);
    });
  }

  /* ----------------------------------------------------------
     11. CONTACT — COPY EMAIL, SOCIAL GUARD & FORM COMPOSER
     ---------------------------------------------------------- */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailText = document.getElementById("copy-email-text");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const ok = await copyText(data.contact.email);
      if (ok) {
        if (copyEmailText) copyEmailText.textContent = "Đã sao chép ✓";
        showToast("Đã sao chép email vào clipboard");
        setTimeout(() => {
          if (copyEmailText) copyEmailText.textContent = "Sao chép";
        }, 2000);
      } else {
        showToast("Không thể tự sao chép — hãy chọn và copy thủ công");
      }
    });
  }

  // Guard placeholder social links cleanly
  const socialIndex = document.getElementById("social-index");
  if (socialIndex) {
    socialIndex.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-placeholder-social]");
      if (!link) return;
      e.preventDefault();
      showToast("Cập nhật link " + link.dataset.placeholderSocial + " tại js/profile-data.js");
    });
  }

  // Topic chips
  const topicChipsWrap = document.getElementById("topic-chips");
  const topicInput = document.getElementById("sender-topic");
  if (topicChipsWrap && topicInput) {
    topicChipsWrap.addEventListener("click", (e) => {
      const chip = e.target.closest(".topic-chip");
      if (!chip) return;
      topicChipsWrap.querySelectorAll(".topic-chip").forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });
      topicInput.value = chip.dataset.topic || "";
    });
  }

  // Honest client-side form validation + mailto composer
  const form = document.getElementById("contact-form");
  const formResult = document.getElementById("form-result");
  const previewEl = document.getElementById("form-result-preview");
  const mailtoLaunch = document.getElementById("mailto-launch-link");
  const mailtoHint = document.getElementById("mailto-placeholder-hint");
  const copyDraftBtn = document.getElementById("copy-draft-btn");
  const formResetBtn = document.getElementById("form-reset-btn");
  let lastDraftText = "";

  function setFieldError(inputId, errId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (input) input.classList.toggle("has-error", Boolean(message));
    if (err) err.textContent = message || "";
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  if (form) {
    ["sender-name", "sender-email", "sender-message"].forEach((id) => {
      const input = document.getElementById(id);
      if (input) {
        input.addEventListener("input", () => {
          const map = {
            "sender-name": "err-name",
            "sender-email": "err-email",
            "sender-message": "err-message"
          };
          setFieldError(id, map[id], "");
        });
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = (document.getElementById("sender-name").value || "").trim();
      const emailVal = (document.getElementById("sender-email").value || "").trim();
      const messageVal = (document.getElementById("sender-message").value || "").trim();
      const topicVal = (topicInput && topicInput.value) || "Chào hỏi";

      let valid = true;
      if (nameVal.length < 2) {
        setFieldError("sender-name", "err-name", "Vui lòng nhập tên của bạn (ít nhất 2 ký tự).");
        valid = false;
      } else {
        setFieldError("sender-name", "err-name", "");
      }

      if (!isValidEmail(emailVal)) {
        setFieldError("sender-email", "err-email", "Email chưa đúng định dạng.");
        valid = false;
      } else {
        setFieldError("sender-email", "err-email", "");
      }

      if (messageVal.length < 10) {
        setFieldError("sender-message", "err-message", "Hãy viết lời nhắn ngắn (tối thiểu 10 ký tự).");
        valid = false;
      } else {
        setFieldError("sender-message", "err-message", "");
      }

      if (!valid) {
        showToast("Kiểm tra lại thông tin còn thiếu");
        return;
      }

      const rawTarget = (data.contact.email || "").trim();
      const isPlaceholderEmail = rawTarget.includes("[") || !isValidEmail(rawTarget);
      const subject = "[Introducing Myself] " + topicVal + " — từ " + nameVal;
      const body =
        "Xin chào,\n\n" +
        messageVal +
        "\n\n---\nNgười gửi: " +
        nameVal +
        "\nEmail phản hồi: " +
        emailVal +
        "\nChủ đề: " +
        topicVal;

      lastDraftText = "Tới: " + rawTarget + "\nTiêu đề: " + subject + "\n\n" + body;

      if (previewEl) previewEl.textContent = lastDraftText;
      if (mailtoLaunch) {
        const dest = isPlaceholderEmail ? "" : encodeURIComponent(rawTarget);
        mailtoLaunch.href =
          "mailto:" + dest + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      }
      if (mailtoHint) {
        mailtoHint.textContent = isPlaceholderEmail
          ? "Lưu ý: Email hiện đang là placeholder. Hãy thay email thật trong js/profile-data.js để nút mở Email trỏ đúng người nhận."
          : "Nhấn nút để mở trình gửi email mặc định trên thiết bị của bạn.";
      }

      form.hidden = true;
      if (formResult) formResult.hidden = false;
      showToast("Đã chuẩn bị bản nháp lời nhắn");
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener("click", async () => {
      const ok = await copyText(lastDraftText);
      showToast(ok ? "Đã sao chép nội dung thư" : "Không thể sao chép tự động");
    });
  }

  if (formResetBtn && form && formResult) {
    formResetBtn.addEventListener("click", () => {
      formResult.hidden = true;
      form.hidden = false;
      const firstInput = document.getElementById("sender-name");
      if (firstInput) firstInput.focus();
    });
  }

  /* Back to top */
  const backTopBtn = document.getElementById("back-top-btn");
  if (backTopBtn) {
    backTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();
