/**
 * ============================================================
 *  INTRODUCING MYSELF — SAFE DOM & SVG RENDERER
 * ============================================================
 *  Hydrates index.html from window.PROFILE_DATA cleanly.
 */

window.IMRenderer = (function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((key) => {
        node.setAttribute(key, String(attrs[key]));
      });
    }
    return node;
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node && value !== undefined && value !== null) {
      node.textContent = value;
    }
  }

  function buildPips(level, max) {
    const frag = document.createDocumentFragment();
    const total = max || 4;
    for (let i = 1; i <= total; i += 1) {
      const pip = el("span", "skill-pip" + (i <= level ? " is-filled" : ""));
      frag.appendChild(pip);
    }
    return frag;
  }

  function getCategoryLabel(data, catId) {
    const found = data.skills.categories.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  /* ----------------------------------------------------------
     00 / META & COVER
     ---------------------------------------------------------- */
  function renderMetaAndCover(data) {
    document.title = data.meta.siteTitle;
    setText("brand-mark-text", data.meta.brandMark);
    setText("cover-edition", data.meta.editionLabel);
    setText("cover-updated", data.meta.updatedAt);
    setText("cover-timezone", data.meta.timezoneLabel);
    setText("footer-copyright", data.meta.footerCopyright);

    setText("cover-eyebrow", data.hero.eyebrow);
    setText("cover-name", data.hero.name);
    setText("cover-tagline", data.hero.tagline);
    setText("cover-cta-label", data.hero.ctaLabel);

    const secondaryCta = document.getElementById("cover-secondary-cta");
    if (secondaryCta && data.hero.secondaryCta) {
      secondaryCta.setAttribute("href", data.hero.secondaryCta.href);
      const labelSpan = secondaryCta.querySelector("span");
      if (labelSpan) labelSpan.textContent = data.hero.secondaryCta.label;
    }

    // Hero statement with mixed upright grotesque & italic serif segments
    const stmt = document.getElementById("cover-statement");
    if (stmt) {
      stmt.innerHTML = "";
      data.hero.statementLines.forEach((lineSegments) => {
        const line = el("span", "stmt-line");
        lineSegments.forEach((seg) => {
          if (seg.highlight) {
            line.appendChild(el("em", "", seg.text));
          } else {
            line.appendChild(document.createTextNode(seg.text));
          }
        });
        stmt.appendChild(line);
      });
    }

    // Status chips
    const statusRow = document.getElementById("cover-status-row");
    if (statusRow) {
      statusRow.innerHTML = "";
      data.hero.statusChips.forEach((chip) => {
        const wrap = el("div", "status-chip");
        wrap.appendChild(el("span", "mono-label", chip.label));
        wrap.appendChild(el("span", "status-chip__val", chip.value));
        statusRow.appendChild(wrap);
      });
    }

    // Portrait specimen plate
    setText("portrait-caption-left", data.hero.portrait.captionLeft);
    setText("portrait-caption-right", data.hero.portrait.captionRight);
    const portraitWrap = document.getElementById("portrait-container");
    if (portraitWrap) {
      portraitWrap.innerHTML = "";
      const src = (data.hero.portrait.src || "").trim();
      if (src) {
        const img = el("img", "specimen-frame__img");
        img.src = src;
        img.alt = data.hero.portrait.alt || data.hero.name;
        img.loading = "eager";
        img.decoding = "async";
        img.addEventListener("error", () => {
          portraitWrap.innerHTML = "";
          portraitWrap.appendChild(buildPortraitPlaceholder(data.hero.portrait));
        });
        portraitWrap.appendChild(img);
      } else {
        portraitWrap.appendChild(buildPortraitPlaceholder(data.hero.portrait));
      }
    }
  }

  function buildPortraitPlaceholder(portrait) {
    const box = el("div", "specimen-placeholder");
    const top = el("div", "specimen-placeholder__top");
    top.appendChild(el("span", "", "NO PHOTO YET"));
    top.appendChild(el("span", "", "RATIO 4:5"));

    const center = el("div", "specimen-placeholder__center");
    const mono = el("div", "specimen-monogram");
    const chars = (portrait.monogram || "IM").slice(0, 3);
    mono.appendChild(document.createTextNode(chars));
    mono.appendChild(el("span", "", "."));
    center.appendChild(mono);
    center.appendChild(
      el(
        "p",
        "specimen-placeholder__hint",
        "Đặt ảnh vào assets/avatar.jpg rồi điền src trong js/profile-data.js"
      )
    );

    const bot = el("div", "specimen-placeholder__top");
    bot.appendChild(el("span", "", "FRAME / READY"));
    bot.appendChild(el("span", "", "+"));

    box.appendChild(top);
    box.appendChild(center);
    box.appendChild(bot);
    return box;
  }

  /* ----------------------------------------------------------
     01 / ABOUT ME
     ---------------------------------------------------------- */
  function renderAbout(data) {
    setText("about-kicker", data.about.index + " / " + data.about.label);
    setText("about-heading", data.about.heading);

    const specList = document.getElementById("about-spec-list");
    if (specList) {
      specList.innerHTML = "";
      data.about.specSheet.forEach((row) => {
        const wrap = el("div", "ledger-row");
        wrap.appendChild(el("dt", "", row.key));
        wrap.appendChild(el("dd", "", row.value));
        specList.appendChild(wrap);
      });
    }

    const bio = document.getElementById("about-bio-container");
    if (bio) {
      bio.innerHTML = "";
      data.about.bioParagraphs.forEach((paragraph) => {
        bio.appendChild(el("p", "", paragraph));
      });
    }

    setText("about-edu-title", data.about.educationNote.title);
    setText("about-edu-text", data.about.educationNote.text);

    // Manifesto tabs
    const tabsWrap = document.getElementById("manifesto-tabs");
    if (tabsWrap) {
      tabsWrap.innerHTML = "";
      data.about.perspectives.forEach((item, idx) => {
        const btn = el("button", "manifesto-tab" + (idx === 0 ? " is-active" : ""), item.tab);
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
        btn.dataset.perspectiveId = item.id;
        tabsWrap.appendChild(btn);
      });
    }

    if (data.about.perspectives.length > 0) {
      setText("manifesto-quote", data.about.perspectives[0].quote);
      setText("manifesto-note", data.about.perspectives[0].note);
    }
  }

  /* ----------------------------------------------------------
     02 / MY SKILLS (Filters, Matrix, Orbital SVG)
     ---------------------------------------------------------- */
  function renderSkillFilters(data, activeCat) {
    setText("skills-kicker", data.skills.index + " / " + data.skills.label);
    setText("skills-heading", data.skills.heading);
    setText("skills-intro", data.skills.intro);

    const group = document.getElementById("skills-filter-group");
    if (!group) return;
    group.innerHTML = "";
    data.skills.categories.forEach((cat) => {
      const btn = el("button", "filter-btn" + (cat.id === activeCat ? " is-active" : ""), cat.label);
      btn.type = "button";
      btn.dataset.category = cat.id;
      btn.setAttribute("aria-pressed", cat.id === activeCat ? "true" : "false");
      group.appendChild(btn);
    });
  }

  function renderSkillsMatrix(data, activeCat, selectedId) {
    const grid = document.getElementById("skills-matrix-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const items =
      activeCat === "all"
        ? data.skills.items
        : data.skills.items.filter((item) => item.category === activeCat);

    items.forEach((item) => {
      const levelMeta = data.skills.levels[item.level] || data.skills.levels[2];
      const card = el(
        "button",
        "skill-cell" + (item.id === selectedId ? " is-selected" : "")
      );
      card.type = "button";
      card.dataset.skillId = item.id;
      card.dataset.level = String(item.level);
      card.setAttribute("aria-pressed", item.id === selectedId ? "true" : "false");

      const topBlock = el("div", "");
      const metaRow = el("div", "skill-cell__top");
      metaRow.appendChild(el("span", "skill-cell__cat", getCategoryLabel(data, item.category)));
      metaRow.appendChild(el("span", "skill-cell__badge", levelMeta.short));
      topBlock.appendChild(metaRow);
      topBlock.appendChild(el("h3", "skill-cell__name", item.name));
      topBlock.appendChild(el("p", "skill-cell__note", item.statusNote));

      const bottomRow = el("div", "skill-cell__top");
      const pips = el("div", "skill-pips");
      pips.appendChild(buildPips(item.level, 4));
      pips.setAttribute("aria-label", "Mức độ " + item.level + " trên 4");
      bottomRow.appendChild(pips);
      bottomRow.appendChild(el("span", "mono-label", levelMeta.name));

      card.appendChild(topBlock);
      card.appendChild(bottomRow);
      grid.appendChild(card);
    });
  }

  function renderOrbitalMap(data, activeCat, selectedId) {
    const svg = document.getElementById("orbital-svg");
    if (!svg) return;
    svg.innerHTML = "";

    const cx = 380;
    const cy = 335;
    const rings = [
      { ring: 1, r: 108, label: "RING 01 · THỰC HÀNH", dashed: false },
      { ring: 2, r: 194, label: "RING 02 · LÀM QUEN", dashed: false },
      { ring: 3, r: 274, label: "RING 03 · ROADMAP", dashed: true }
    ];

    // Cross axes spanning full orbital field
    svg.appendChild(svgEl("line", { x1: 68, y1: cy, x2: 692, y2: cy, class: "orbital-axis" }));
    svg.appendChild(svgEl("line", { x1: cx, y1: 30, x2: cx, y2: 635, class: "orbital-axis" }));

    // Draw rings & centered top labels (clear of all node angles)
    const selectedItem = data.skills.items.find((s) => s.id === selectedId);
    const activeRingNum = selectedItem ? (data.skills.levels[selectedItem.level] || {}).ring : null;

    rings.forEach((cfg) => {
      const cls =
        "orbital-ring" +
        (cfg.dashed ? " orbital-ring--dashed" : "") +
        (activeRingNum === cfg.ring ? " is-highlighted" : "");
      const circle = svgEl("circle", { cx, cy, r: cfg.r, class: cls });
      circle.dataset.ring = String(cfg.ring);
      svg.appendChild(circle);

      const label = svgEl("text", {
        x: cx,
        y: cy - cfg.r - 10,
        "text-anchor": "middle",
        class: "orbital-ring-label"
      });
      label.textContent = cfg.label;
      svg.appendChild(label);
    });

    // Center hub
    const core = svgEl("circle", { cx, cy, r: 38, fill: "var(--accent)" });
    svg.appendChild(core);
    const coreText = svgEl("text", { x: cx, y: cy + 4, class: "orbital-center-text" });
    coreText.textContent = "NOW";
    svg.appendChild(coreText);

    // Group skills by ring to space them evenly around each orbit
    const byRing = { 1: [], 2: [], 3: [] };
    data.skills.items.forEach((item) => {
      const rNum = (data.skills.levels[item.level] || { ring: 2 }).ring;
      byRing[rNum].push(item);
    });

    const ringRadius = { 1: 108, 2: 194, 3: 274 };
    // Start angles in radians carefully chosen to leave the top label axis (-90°) open
    const deg = Math.PI / 180;
    const ringOffset = { 1: -30 * deg, 2: -54 * deg, 3: -18 * deg };

    [1, 2, 3].forEach((rNum) => {
      const list = byRing[rNum];
      if (!list.length) return;
      const radius = ringRadius[rNum];
      list.forEach((item, idx) => {
        const angle = ringOffset[rNum] + (idx * 2 * Math.PI) / list.length;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        const isDimmed = activeCat !== "all" && item.category !== activeCat;

        const g = svgEl("g", {
          class:
            "orbital-node" +
            (item.id === selectedId ? " is-active" : "") +
            (isDimmed ? " is-dimmed" : ""),
          tabindex: "0",
          role: "button",
          "aria-label": item.name + " — " + (data.skills.levels[item.level] || {}).name
        });
        g.dataset.skillId = item.id;
        g.dataset.level = String(item.level);
        g.dataset.ring = String(rNum);

        // Generous invisible hit target so clicking feels effortless
        g.appendChild(svgEl("circle", { cx: x, cy: y, r: 24, class: "orbital-hit" }));

        const dot = svgEl("circle", {
          cx: x,
          cy: y,
          r: item.id === selectedId ? 13 : 10,
          class: "orbital-dot"
        });
        g.appendChild(dot);

        // Smart label positioning: keep every label inside viewBox & clear of sibling rings
        const sinA = Math.sin(angle);
        const cosA = Math.cos(angle);
        let textAnchor = "middle";
        let tx = x;
        let ty = y + 26;

        if (rNum === 3) {
          // Outer ring: keep long labels neatly stacked above/inside frame
          textAnchor = "middle";
          tx = x;
          ty = y - 22;
        } else if (Math.abs(cosA) > 0.85 && rNum === 2) {
          // Far-left / far-right middle ring nodes (e.g. SQL, Python): place neatly below node
          textAnchor = "middle";
          tx = x;
          ty = y + 26;
        } else if (sinA > 0.82) {
          textAnchor = "middle";
          tx = x;
          ty = y + 26;
        } else if (cosA > 0.25) {
          textAnchor = "start";
          tx = x + 18;
          ty = y + 4;
        } else if (cosA < -0.25) {
          textAnchor = "end";
          tx = x - 18;
          ty = y + 4;
        }

        const txt = svgEl("text", { x: tx, y: ty, "text-anchor": textAnchor });
        const cleanName = item.name.replace(/^\[|\]$/g, "");
        if (cleanName.length > 18 && cleanName.includes(" ")) {
          // Wrap cleanly onto two short lines instead of ugly ellipsis clipping
          const words = cleanName.split(" ");
          const mid = Math.ceil(words.length / 2);
          const line1 = words.slice(0, mid).join(" ");
          const line2 = words.slice(mid).join(" ");
          const ts1 = svgEl("tspan", { x: tx, dy: "-0.75em" });
          ts1.textContent = line1;
          const ts2 = svgEl("tspan", { x: tx, dy: "1.2em" });
          ts2.textContent = line2;
          txt.appendChild(ts1);
          txt.appendChild(ts2);
        } else {
          txt.textContent = item.name;
        }
        g.appendChild(txt);

        svg.appendChild(g);
      });
    });
  }

  function updateOrbitalInspector(data, item) {
    if (!item) return;
    const levelMeta = data.skills.levels[item.level] || data.skills.levels[2];
    setText("inspector-stage", levelMeta.short);
    setText("inspector-title", item.name);
    setText("inspector-category", getCategoryLabel(data, item.category) + " · " + levelMeta.name);
    setText("inspector-desc", item.statusNote);
    setText("inspector-focus", item.focus);

    const pipsWrap = document.getElementById("inspector-pips");
    if (pipsWrap) {
      pipsWrap.innerHTML = "";
      pipsWrap.appendChild(buildPips(item.level, 4));
    }

    // Also update matrix detail bar to stay in sync
    setText("detail-bar-level", levelMeta.name + " · " + getCategoryLabel(data, item.category));
    setText("detail-bar-name", item.name);
    const focusEl = document.getElementById("detail-bar-focus");
    if (focusEl) focusEl.textContent = item.focus;
  }

  /* ----------------------------------------------------------
     03 / MY INTERESTS
     ---------------------------------------------------------- */
  function renderInterests(data) {
    setText("interests-kicker", data.interests.index + " / " + data.interests.label);
    setText("interests-heading", data.interests.heading);

    // Games
    setText("games-code", data.interests.games.code);
    setText("games-title", data.interests.games.title);
    setText("games-summary", data.interests.games.summary);
    setText("games-footnote", data.interests.games.footnote);

    const genresWrap = document.getElementById("game-genres");
    if (genresWrap) {
      genresWrap.innerHTML = "";
      data.interests.games.genres.forEach((g, idx) => {
        const btn = el("button", "game-genre-btn" + (idx === 0 ? " is-active" : ""), g.label);
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
        btn.dataset.genreId = g.id;
        genresWrap.appendChild(btn);
      });
    }
    if (data.interests.games.genres.length > 0) {
      setText("game-detail-text", data.interests.games.genres[0].detail);
    }

    // Music
    setText("music-code", data.interests.music.code);
    setText("music-title", data.interests.music.title);
    setText("music-summary", data.interests.music.summary);

    const trackSelector = document.getElementById("track-selector");
    if (trackSelector) {
      trackSelector.innerHTML = "";
      data.interests.music.tracks.forEach((t, idx) => {
        const btn = el("button", "track-btn" + (idx === 0 ? " is-active" : ""));
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
        btn.dataset.trackIndex = String(idx);
        btn.appendChild(el("span", "", t.code));
        btn.appendChild(el("strong", "", t.title));
        trackSelector.appendChild(btn);
      });
    }
    if (data.interests.music.tracks.length > 0) {
      renderActiveTrack(data.interests.music.tracks[0]);
    }

    // Tech
    setText("tech-code", data.interests.tech.code);
    setText("tech-title", data.interests.tech.title);
    setText("tech-summary", data.interests.tech.summary);
    const techWrap = document.getElementById("tech-topics");
    if (techWrap) {
      techWrap.innerHTML = "";
      data.interests.tech.topics.forEach((topic) => {
        const tile = el("div", "tech-tile");
        tile.appendChild(el("span", "tech-tile__tag", topic.tag));
        tile.appendChild(el("p", "", topic.text));
        techWrap.appendChild(tile);
      });
    }

    // Other
    setText("other-code", data.interests.other.code);
    setText("other-title", data.interests.other.title);
    setText("other-summary", data.interests.other.summary);
    const otherTags = document.getElementById("other-tags");
    if (otherTags) {
      otherTags.innerHTML = "";
      data.interests.other.tags.forEach((tag) => {
        otherTags.appendChild(el("span", "tag-chip", tag));
      });
    }
  }

  function renderActiveTrack(track) {
    if (!track) return;
    setText("vinyl-label-code", track.code.split("·")[0].trim());
    setText("track-mood", track.mood);
    setText("track-title", track.title);
    setText("track-artist", track.artist);
    setText("track-note", track.note);
  }

  /* ----------------------------------------------------------
     04 / MY JOURNEY
     ---------------------------------------------------------- */
  function renderJourney(data) {
    setText("journey-kicker", data.journey.index + " / " + data.journey.label);
    setText("journey-heading", data.journey.heading);
    setText("journey-intro", data.journey.intro);

    const list = document.getElementById("timeline-items");
    if (list) {
      list.innerHTML = "";
      data.journey.milestones.forEach((m, idx) => {
        const article = el("article", "milestone reveal" + (idx === 0 ? " is-open" : ""));
        const btn = el("button", "milestone__card");
        btn.type = "button";
        btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");

        const top = el("div", "milestone__top");
        top.appendChild(el("span", "mono-label milestone__period", m.period + " · " + m.tag));
        const toggle = el("span", "milestone__toggle");
        toggle.appendChild(el("span", "", idx === 0 ? "Thu gọn" : "Chi tiết"));
        toggle.appendChild(el("span", "milestone__plus", "+"));
        top.appendChild(toggle);

        btn.appendChild(top);
        btn.appendChild(el("h3", "milestone__title", m.title));
        btn.appendChild(el("p", "milestone__summary", m.summary));

        const drawer = el("div", "milestone__drawer");
        const inner = el("div", "milestone__drawer-inner");
        inner.appendChild(el("p", "milestone__details", m.details));
        if (m.tags && m.tags.length) {
          const tagsRow = el("div", "milestone__tags");
          m.tags.forEach((t) => tagsRow.appendChild(el("span", "milestone__tag", t)));
          inner.appendChild(tagsRow);
        }
        drawer.appendChild(inner);
        btn.appendChild(drawer);
        article.appendChild(btn);
        list.appendChild(article);
      });
    }

    setText("horizon-label", data.journey.futureHorizon.label);
    const horizonGrid = document.getElementById("horizon-grid");
    if (horizonGrid) {
      horizonGrid.innerHTML = "";
      data.journey.futureHorizon.items.forEach((item) => {
        const box = el("div", "horizon-item");
        box.appendChild(el("strong", "", item.horizon));
        box.appendChild(el("p", "", item.goal));
        horizonGrid.appendChild(box);
      });
    }
  }

  /* ----------------------------------------------------------
     05 / CONTACT
     ---------------------------------------------------------- */
  function renderContact(data) {
    setText("contact-kicker", data.contact.index + " / " + data.contact.label);

    const headline = document.getElementById("contact-heading");
    if (headline) {
      headline.innerHTML = "";
      data.contact.headingLines.forEach((seg) => {
        if (seg.highlight) {
          headline.appendChild(el("em", "", seg.text));
        } else {
          headline.appendChild(document.createTextNode(seg.text));
        }
      });
    }

    setText("contact-intro", data.contact.intro);
    setText("contact-email-display", data.contact.email);
    setText("contact-location-note", data.contact.locationNote);

    const socialsWrap = document.getElementById("social-index");
    if (socialsWrap) {
      socialsWrap.innerHTML = "";
      data.contact.socials.forEach((s) => {
        const a = el("a", "social-row");
        const isPlaceholder = !s.url || s.url === "#";
        a.href = isPlaceholder ? "#contact" : s.url;
        if (!isPlaceholder) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        } else {
          a.dataset.placeholderSocial = s.name;
        }
        a.dataset.cursor = "OPEN";

        a.appendChild(el("span", "social-row__num", s.index));
        const info = el("div", "social-row__info");
        info.appendChild(el("strong", "", s.name));
        info.appendChild(el("span", "", s.handle + " — " + s.note));
        a.appendChild(info);
        a.appendChild(el("span", "social-row__arrow", "↗"));

        socialsWrap.appendChild(a);
      });
    }

    const topicChips = document.getElementById("topic-chips");
    const topicInput = document.getElementById("sender-topic");
    if (topicChips && data.contact.topics.length) {
      topicChips.innerHTML = "";
      data.contact.topics.forEach((topic, idx) => {
        const btn = el("button", "topic-chip" + (idx === 0 ? " is-active" : ""), topic);
        btn.type = "button";
        btn.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
        btn.dataset.topic = topic;
        topicChips.appendChild(btn);
      });
      if (topicInput) topicInput.value = data.contact.topics[0];
    }
  }

  return {
    renderAll: function (data) {
      renderMetaAndCover(data);
      renderAbout(data);
      renderSkillFilters(data, "all");
      renderSkillsMatrix(data, "all", data.skills.items[0] ? data.skills.items[0].id : null);
      renderOrbitalMap(data, "all", data.skills.items[0] ? data.skills.items[0].id : null);
      if (data.skills.items[0]) {
        updateOrbitalInspector(data, data.skills.items[0]);
      }
      renderInterests(data);
      renderJourney(data);
      renderContact(data);
    },
    renderSkillFilters,
    renderSkillsMatrix,
    renderOrbitalMap,
    updateOrbitalInspector,
    renderActiveTrack
  };
})();
