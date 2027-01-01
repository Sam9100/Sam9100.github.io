/**
 * Backend Architect Console — Application Logic
 * Modular vanilla JS rendering strictly from window.PORTFOLIO_DATA.
 * Zero build step, GitHub Pages ready, accessible DOM patterns.
 */
(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const MODE_STORAGE_KEY = "smz-portfolio-mode";
  const CV_CACHE_BUST = "20270101";
  const SVG_NS = "http://www.w3.org/2000/svg";

  function withCacheBust(url) {
    if (!url || /^https?:\/\//i.test(url) || url.includes("?v=")) return url;
    return `${url}${url.includes("?") ? "&" : "?"}v=${CV_CACHE_BUST}`;
  }
  const PLACEHOLDER_RE = /^\[.+\]$/;

  let toastTimer = null;
  let activeProjectCategory = "All";
  let activeStackGroup = "All";

  // --------------------------------------------------------------------------
  // 1. Safe DOM Helpers
  // --------------------------------------------------------------------------
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === null || value === undefined || value === false) continue;
      if (key === "text") {
        node.textContent = value;
      } else if (key === "className") {
        node.className = value;
      } else if (value === true) {
        node.setAttribute(key, "");
      } else {
        node.setAttribute(key, String(value));
      }
    }
    const list = Array.isArray(children) ? children : [children];
    for (const child of list) {
      if (child === null || child === undefined || child === false) continue;
      node.append(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  }

  function svgEl(tag, attrs = {}, children = []) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value !== null && value !== undefined) {
        node.setAttribute(key, String(value));
      }
    }
    for (const child of children) {
      if (child) node.append(child);
    }
    return node;
  }

  function isPlaceholder(value) {
    return typeof value === "string" && PLACEHOLDER_RE.test(value.trim());
  }

  function showToast(message) {
    const toast = document.getElementById("app-toast");
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3600);
  }

  function bindExternalLink(anchor, url, label) {
    if (isPlaceholder(url)) {
      anchor.setAttribute("href", "#contact");
      anchor.setAttribute("data-placeholder-field", label);
      anchor.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(`Placeholder ${label} (${url}) — update it in assets/js/data.js before publishing.`);
      });
    } else {
      anchor.setAttribute("href", url);
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    }
    return anchor;
  }

  function iconCopySvg(className) {
    return svgEl(
      "svg",
      {
        class: className,
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 2,
        "aria-hidden": "true",
      },
      [
        svgEl("rect", { x: 9, y: 9, width: 13, height: 13, rx: 2 }),
        svgEl("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" }),
      ]
    );
  }

  function iconCheckSvg(className) {
    return svgEl(
      "svg",
      {
        class: className,
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 2.5,
        "aria-hidden": "true",
      },
      [svgEl("path", { d: "M20 6 9 17l-5-5", "stroke-linecap": "round", "stroke-linejoin": "round" })]
    );
  }

  function iconExternalSvg() {
    return svgEl(
      "svg",
      {
        class: "icon-inline icon-external",
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.9,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
      },
      [
        svgEl("path", { d: "M7 17 17 7" }),
        svgEl("path", { d: "M7 7h10v10" }),
      ]
    );
  }

  function iconArrowRightSvg() {
    return svgEl(
      "svg",
      {
        class: "icon-inline icon-arrow-right",
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 2,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
      },
      [
        svgEl("path", { d: "M5 12h14" }),
        svgEl("path", { d: "m12 5 7 7-7 7" }),
      ]
    );
  }

  function iconDownloadSvg() {
    return svgEl(
      "svg",
      {
        class: "icon-inline",
        width: 14,
        height: 14,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 2,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "aria-hidden": "true",
      },
      [
        svgEl("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
        svgEl("polyline", { points: "7 10 12 15 17 10" }),
        svgEl("line", { x1: 12, y1: 15, x2: 12, y2: 3 }),
      ]
    );
  }

  // --------------------------------------------------------------------------
  // 2. Section Renderers
  // --------------------------------------------------------------------------
  function renderRecruiterHeader() {
    const container = document.getElementById("recruiter-header");
    if (!container) return;
    const { profile } = DATA;
    const { education, links } = profile;

    const metaItems = [
      `${profile.location}`,
      `${education.degree}, ${education.institution} (${education.period})`,
      `GPA: ${education.gpa} (${education.semester})`,
      `Email: ${links.email}`,
      ...(links.phone ? [`Phone: ${links.phone}`] : []),
      `GitHub: ${links.githubUrl}`,
      ...(links.linkedinUrl ? [`LinkedIn: ${links.linkedinUrl}`] : []),
    ];

    const cvUrl = withCacheBust(links.cvUrl || "assets/docs/CV%20Sam.pdf");
    const cvDownloadName = links.cvDownloadName || "CV-Muhammad-Haitsam-Izzuddin-Azman.pdf";

    const recruiterActions = el("div", { className: "recruiter-actions no-print" }, [
      el(
        "a",
        {
          href: cvUrl,
          download: cvDownloadName,
          className: "btn btn-primary btn-sm",
        },
        [iconDownloadSvg(), el("span", { text: "Download CV (PDF)" })]
      ),
      el(
        "a",
        {
          href: cvUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "btn btn-secondary btn-sm",
        },
        [el("span", { text: "Open PDF" }), iconExternalSvg()]
      ),
    ]);

    container.replaceChildren(
      el("h2", { className: "recruiter-name", text: `${profile.fullName} (${profile.handle})` }),
      el("p", { className: "recruiter-role", text: profile.role }),
      el(
        "div",
        { className: "recruiter-meta" },
        metaItems.map((item) => el("span", { text: item }))
      ),
      el("p", { className: "recruiter-pitch", text: profile.pitch }),
      recruiterActions
    );
  }

  function renderHero() {
    const container = document.getElementById("hero-profile");
    if (!container) return;
    const { profile } = DATA;

    const statusBadge = el("div", { className: "status-badge" }, [
      el("span", { className: "status-dot", "aria-hidden": "true" }),
      el("span", { text: profile.status }),
    ]);

    const heading = el("h1", { id: "hero-heading", className: "hero-title" }, [
      profile.fullName,
      el("span", { className: "hero-handle", text: `(${profile.handle})` }),
    ]);

    const locationLine = el("p", { className: "hero-location" }, [
      el("span", { text: profile.location }),
      el("span", { "aria-hidden": "true", text: "·" }),
      el("span", { text: `${profile.education.degree} @ ULBI` }),
    ]);

    const cvUrl = withCacheBust(profile.links.cvUrl || "assets/docs/CV%20Sam.pdf");
    const cvDownloadName = profile.links.cvDownloadName || "CV-Muhammad-Haitsam-Izzuddin-Azman.pdf";

    const downloadCvBtn = el(
      "a",
      {
        href: cvUrl,
        download: cvDownloadName,
        className: "btn btn-primary",
      },
      [iconDownloadSvg(), el("span", { text: "Download CV (PDF)" })]
    );

    const openPdfBtn = el(
      "a",
      {
        href: cvUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "btn btn-secondary",
      },
      [el("span", { text: "Open PDF" }), iconExternalSvg()]
    );

    const contactBtn = el("a", {
      href: "#contact",
      className: "btn btn-ghost",
      text: "Contact",
    });

    const githubBtn = bindExternalLink(
      el("a", { className: "btn btn-ghost" }, [el("span", { text: "GitHub" }), iconExternalSvg()]),
      profile.links.githubUrl,
      "GitHub URL"
    );

    container.replaceChildren(
      statusBadge,
      heading,
      el("p", { className: "hero-role", text: profile.role }),
      locationLine,
      el("p", { className: "hero-pitch", text: profile.pitch }),
      el("div", { className: "hero-actions no-print" }, [downloadCvBtn, openPdfBtn, contactBtn, githubBtn])
    );
  }

  function renderMetrics() {
    const container = document.getElementById("metrics-grid");
    if (!container) return;

    const cards = DATA.metrics.map((metric) =>
      el(
        "article",
        { className: "metric-card", "data-accent": metric.accent },
        [
          el("span", { className: "metric-key", text: metric.key }),
          el("strong", { className: "metric-value", text: metric.value }),
          el("span", { className: "metric-sub", text: metric.sub }),
        ]
      )
    );
    container.replaceChildren(...cards);
  }

  function renderExperience() {
    const timeline = document.getElementById("experience-timeline");
    const eduCard = document.getElementById("education-card");
    if (timeline) {
      const items = DATA.experience.map((exp, idx) => {
        const details = el("details", { className: "exp-details", open: idx === 0 }, [
          el("summary", { text: "Technical Highlights" }),
          el(
            "ul",
            { className: "highlight-list" },
            exp.highlights.map((item) => el("li", { text: item }))
          ),
        ]);

        const tags = el(
          "ul",
          { className: "tag-list", style: "margin-top: 0.875rem;" },
          exp.tags.map((tag) => el("li", { className: "tag-pill", text: tag }))
        );

        return el("article", { className: "timeline-item", "data-exp-type": exp.type }, [
          el("span", { className: "timeline-node", "aria-hidden": "true" }),
          el("div", { className: "timeline-head" }, [
            el("div", {}, [
              el("div", { className: "timeline-title-row" }, [
                el("h3", { className: "timeline-role", text: exp.role }),
                el("span", { className: "exp-type-badge", "data-type": exp.type, text: exp.type }),
              ]),
              el("p", { className: "timeline-org", text: `${exp.organization} · ${exp.location}` }),
            ]),
            el("span", { className: "timeline-period", text: exp.period }),
          ]),
          el("p", { className: "timeline-summary", text: exp.summary }),
          details,
          tags,
        ]);
      });

      timeline.replaceChildren(...items);
    }

    if (eduCard) {
      const { education } = DATA.profile;
      const courseworkBlock =
        Array.isArray(education.coursework) && education.coursework.length > 0
          ? el("div", { className: "edu-coursework" }, [
              el("span", { className: "edu-stat-label", text: "RELEVANT_COURSEWORK" }),
              el(
                "ul",
                { className: "tag-list", style: "margin-top: 0.5rem;" },
                education.coursework.map((course) => el("li", { className: "tag-pill", text: course }))
              ),
            ])
          : null;

      eduCard.replaceChildren(
        el("h3", { className: "edu-label", text: "Education" }),
        el("p", { className: "edu-degree", text: education.degree }),
        el("p", {
          className: "edu-school",
          text: `${education.institution} · ${education.location} (${education.period})`,
        }),
        el("div", { className: "edu-stats" }, [
          el("div", {}, [
            el("span", { className: "edu-stat-label", text: "ACADEMIC_TERM" }),
            el("span", { className: "edu-stat-value", text: education.semester }),
          ]),
          el("div", {}, [
            el("span", { className: "edu-stat-label", text: "CUMULATIVE_GPA" }),
            el("span", { className: "edu-stat-value", text: education.gpa }),
          ]),
        ]),
        courseworkBlock
      );
    }
  }

  function renderProjectFilters() {
    const bar = document.getElementById("project-filters");
    if (!bar) return;

    const buttons = DATA.projectCategories.map((category) => {
      const btn = el("button", {
        type: "button",
        className: "filter-btn",
        "aria-pressed": category === activeProjectCategory ? "true" : "false",
        text: category,
      });
      btn.addEventListener("click", () => {
        activeProjectCategory = category;
        for (const sibling of bar.querySelectorAll(".filter-btn")) {
          sibling.setAttribute("aria-pressed", sibling.textContent === category ? "true" : "false");
        }
        renderProjects(category);
        const status = document.getElementById("filter-sr-status");
        if (status) {
          const count =
            category === "All"
              ? DATA.projects.length
              : DATA.projects.filter((p) => p.categories.includes(category)).length;
          status.textContent = `Showing ${count} project${count === 1 ? "" : "s"} for ${category}.`;
        }
      });
      return btn;
    });

    bar.replaceChildren(...buttons);
  }

  function renderProjects(category) {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const filtered =
      category === "All"
        ? DATA.projects
        : DATA.projects.filter((proj) => proj.categories.includes(category));

    if (filtered.length === 0) {
      grid.replaceChildren(
        el("p", {
          role: "status",
          className: "section-subtitle",
          text: `No projects matched filter "${category}".`,
        })
      );
      return;
    }

    const cards = filtered.map((proj) => {
      const card = el(
        "button",
        {
          type: "button",
          className: "project-card",
          "data-project-id": proj.id,
          "aria-label": `Inspect architecture for ${proj.name}`,
        },
        [
          el("div", { className: "project-card-top" }, [
            el("span", { className: "project-badge", text: proj.badge }),
            el("span", { className: "project-year", text: proj.year }),
          ]),
          el("h3", { className: "project-title", text: proj.name }),
          proj.role ? el("p", { className: "project-role", text: proj.role }) : null,
          el("p", { className: "project-desc", text: proj.shortDescription }),
          el(
            "ul",
            { className: "tag-list" },
            proj.techStack.map((tech) => el("li", { className: "tag-pill", text: tech }))
          ),
          el("div", { className: "project-footer" }, [
            el("span", { text: "Inspect Architecture Flow" }),
            iconArrowRightSvg(),
          ]),
        ]
      );
      card.addEventListener("click", () => openProjectModal(proj.id));
      return card;
    });

    grid.replaceChildren(...cards);
  }

  function renderStackFilters() {
    const bar = document.getElementById("stack-filters");
    if (!bar) return;

    const groups = ["All", ...DATA.techStack.map((g) => g.group)];
    const buttons = groups.map((groupName) => {
      const btn = el("button", {
        type: "button",
        className: "filter-btn",
        "aria-pressed": groupName === activeStackGroup ? "true" : "false",
        text: groupName,
      });
      btn.addEventListener("click", () => {
        activeStackGroup = groupName;
        for (const sibling of bar.querySelectorAll(".filter-btn")) {
          sibling.setAttribute("aria-pressed", sibling.textContent === groupName ? "true" : "false");
        }
        renderStack(groupName);
        const status = document.getElementById("filter-sr-status");
        if (status) {
          const count =
            groupName === "All"
              ? DATA.techStack.length
              : DATA.techStack.filter((g) => g.group === groupName).length;
          status.textContent = `Showing ${count} tech stack group${count === 1 ? "" : "s"} for ${groupName}.`;
        }
      });
      return btn;
    });

    bar.replaceChildren(...buttons);
  }

  function renderStack(groupFilter) {
    const grid = document.getElementById("stack-grid");
    if (!grid) return;

    const filtered =
      groupFilter === "All"
        ? DATA.techStack
        : DATA.techStack.filter((entry) => entry.group === groupFilter);

    const cards = filtered.map((entry) =>
      el("article", { className: "stack-card" }, [
        el("div", { className: "stack-group-head" }, [
          el("h3", { className: "stack-group-title", text: entry.group }),
          el("span", { className: "stack-count", text: `${entry.items.length} tools` }),
        ]),
        el("p", { className: "stack-summary", text: entry.summary }),
        el(
          "ul",
          { className: "stack-items" },
          entry.items.map((item) => el("li", { className: "stack-item", text: item }))
        ),
      ])
    );

    grid.replaceChildren(...cards);
  }

  function renderPublications() {
    const grid = document.getElementById("publications-grid");
    if (!grid) return;

    const cards = DATA.publications.map((pub) =>
      el(
        "article",
        { className: "pub-card", "data-pub-type": pub.type },
        [
          el("div", { className: "pub-meta" }, [
            el("span", { className: "pub-type", text: pub.type }),
            el("span", { className: "pub-role", text: pub.role }),
          ]),
          el("h3", { className: "pub-title", text: pub.title }),
          el("p", { className: "pub-summary", text: pub.summary }),
          el("p", { className: "pub-venue", text: pub.identifier || `${pub.venue} · ${pub.year}` }),
        ]
      )
    );

    grid.replaceChildren(...cards);
  }

  function renderContact() {
    const container = document.getElementById("contact-content");
    if (!container) return;
    const { profile, meta } = DATA;

    const copyWrap = el("span", { className: "copy-wrap no-print" }, [
      el(
        "button",
        {
          type: "button",
          className: "copy-button",
          command: "--copy",
          commandfor: "contact-email-value",
          "aria-label": "Copy email address",
        },
        [iconCopySvg("icon-copy"), iconCheckSvg("icon-check"), el("span", { text: "Copy" })]
      ),
      el("span", { className: "copy-tip", role: "status" }),
    ]);

    const emailBox = el("div", { className: "contact-copy-box" }, [
      el("span", {
        id: "contact-email-value",
        className: "contact-email",
        text: profile.links.email,
      }),
      copyWrap,
    ]);

    const socialButtons = [
      bindExternalLink(
        el("a", { className: "btn btn-secondary btn-sm" }, [el("span", { text: "GitHub" }), iconExternalSvg()]),
        profile.links.githubUrl,
        "GitHub URL"
      ),
    ];

    if (profile.links.linkedinUrl) {
      socialButtons.push(
        bindExternalLink(
          el("a", { className: "btn btn-secondary btn-sm" }, [el("span", { text: "LinkedIn" }), iconExternalSvg()]),
          profile.links.linkedinUrl,
          "LinkedIn URL"
        )
      );
    }

    if (profile.links.phone) {
      const digits = profile.links.phone.replace(/\D/g, "");
      const waDigits = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
      const waHref = `https://wa.me/${waDigits}`;
      socialButtons.push(
        el(
          "a",
          {
            href: waHref,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "btn btn-secondary btn-sm",
            "aria-label": `Chat on WhatsApp (${profile.links.phone})`,
          },
          [el("span", { text: `WhatsApp · ${profile.links.phone}` }), iconExternalSvg()]
        )
      );
    }

    const panel = el("div", { className: "contact-panel" }, [
      el("div", {}, [
        el("h2", { className: "section-title", text: "Let's Build Reliable Systems" }),
        el("p", {
          className: "section-subtitle",
          style: "margin-top:0.375rem;",
          text: `${profile.status} · ${profile.location}`,
        }),
      ]),
      el("div", { className: "contact-actions" }, [
        emailBox,
        el("div", { className: "social-links no-print" }, socialButtons),
      ]),
    ]);

    const bottom = el("div", { className: "footer-bottom" }, [
      el("span", { text: `© 2026 ${profile.fullName} (${profile.handle})` }),
      el("span", { text: `Build ${meta.version} · Zero-bundler static site for GitHub Pages` }),
    ]);

    container.replaceChildren(panel, bottom);
  }

  // --------------------------------------------------------------------------
  // 3. Syntax-Highlighted JSON API Inspector (Safe DOM Nodes)
  // --------------------------------------------------------------------------
  function buildApiPayload() {
    const { profile, experience, projects, publications, techStack, meta } = DATA;
    return {
      status: "ok",
      version: meta.version,
      endpoint: "/api/v1/profile",
      profile: {
        name: profile.fullName,
        handle: profile.handle,
        role: profile.role,
        location: profile.location,
        status: profile.status,
        education: profile.education,
        links: profile.links,
      },
      experience: experience.map((item) => ({
        role: item.role,
        organization: item.organization,
        period: item.period,
        highlights_count: item.highlights.length,
      })),
      projects: projects.map((item) => ({
        id: item.id,
        name: item.name,
        categories: item.categories,
        stack: item.techStack,
      })),
      publications_count: publications.length,
      stack_groups: techStack.map((group) => group.group),
    };
  }

  function renderApiJson() {
    const codeEl = document.getElementById("api-json-code");
    if (!codeEl) return;

    const jsonText = JSON.stringify(buildApiPayload(), null, 2);
    const tokenRe =
      /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?|[{}[\],:]/g;

    const frag = document.createDocumentFragment();
    let lastIndex = 0;
    let match;

    while ((match = tokenRe.exec(jsonText)) !== null) {
      if (match.index > lastIndex) {
        frag.append(document.createTextNode(jsonText.slice(lastIndex, match.index)));
      }
      const [raw, strToken, colonSuffix, boolOrNull] = match;
      if (strToken && colonSuffix) {
        frag.append(el("span", { className: "tok-key", text: strToken }));
        frag.append(el("span", { className: "tok-punct", text: colonSuffix }));
      } else if (strToken) {
        frag.append(el("span", { className: "tok-string", text: strToken }));
      } else if (boolOrNull) {
        frag.append(el("span", { className: "tok-bool", text: boolOrNull }));
      } else if (/^-?\d/.test(raw)) {
        frag.append(el("span", { className: "tok-number", text: raw }));
      } else {
        frag.append(el("span", { className: "tok-punct", text: raw }));
      }
      lastIndex = tokenRe.lastIndex;
    }

    if (lastIndex < jsonText.length) {
      frag.append(document.createTextNode(jsonText.slice(lastIndex)));
    }

    codeEl.replaceChildren(frag);
  }

  // --------------------------------------------------------------------------
  // 4. Interactive CLI Terminal
  // --------------------------------------------------------------------------
  function initTerminal() {
    const output = document.getElementById("cli-output");
    const form = document.getElementById("cli-form");
    const input = document.getElementById("cli-input");
    if (!output || !form || !input) return;

    const history = [];
    let historyIdx = -1;
    let activeRunId = 0;
    let activeAbortController = null;
    const activeTimers = new Set();
    const spinnerFrames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
    const reduceMotionQuery = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };

    const commandNames = [
      "help",
      "whoami",
      "experience",
      "projects",
      "stack",
      "publications",
      "contact",
      "clear",
    ];

    function cancelActiveRun() {
      activeRunId += 1;
      if (activeAbortController) {
        activeAbortController.abort();
        activeAbortController = null;
      }
      for (const timerId of activeTimers) {
        clearTimeout(timerId);
      }
      activeTimers.clear();
      for (const node of output.querySelectorAll(".cli-spinner, .cli-stream-cursor")) {
        node.remove();
      }
    }

    function sleep(ms, runId) {
      return new Promise((resolve) => {
        if (runId !== activeRunId) {
          resolve(false);
          return;
        }
        const timerId = setTimeout(() => {
          activeTimers.delete(timerId);
          resolve(runId === activeRunId);
        }, ms);
        activeTimers.add(timerId);
      });
    }

    function appendEntry(cmdText, lines, isError = false) {
      const wrapper = el("div", { className: "cli-entry" });
      if (cmdText !== null) {
        wrapper.append(el("div", { className: "cli-entry-cmd", text: `$ ${cmdText}` }));
      }
      for (const line of lines) {
        if (typeof line === "string") {
          wrapper.append(
            el("div", {
              className: isError ? "cli-entry-err" : "cli-entry-muted",
              text: line,
            })
          );
        } else {
          wrapper.append(line);
        }
      }
      output.append(wrapper);
      output.scrollTop = output.scrollHeight;
    }

    function answerLocally(question) {
      const q = question.toLowerCase();
      const { profile, experience, projects, techStack, publications } = DATA;
      const booksText = publications
        .map((pub) => `"${pub.title}" (${pub.identifier || pub.venue})`)
        .join(" and ");

      if (/(buku|book|isbn|qrcbn|jago go|paseto|publikasi|tulisan|author)/.test(q)) {
        return [`SmZ authored ${publications.length} technical Go books: ${booksText}.`];
      }
      if (/(magang|intern|anak ceria|pkbm|webar|mindar|organisasi|ppi|bartin|turki|himatif|pengalaman|kerja|experience)/.test(q)) {
        return experience.map((item) => `[${item.type}] ${item.role} @ ${item.organization} (${item.period})`);
      }
      if (/(proyek|project|pt pos|pos indonesia|pdf|geofenc|sentimen|sentiment|sdlc|portofolio|portfolio|karya)/.test(q)) {
        return projects.map((p) => `${p.name} - ${p.role} (${p.badge})`);
      }
      if (/(kuliah|kampus|ulbi|ipk|gpa|pendidikan|semester|jurusan|education|study)/.test(q)) {
        return [
          `${profile.education.degree} at ${profile.education.institution} (${profile.education.period}).`,
          `Cumulative GPA: ${profile.education.gpa} (${profile.education.semester}).`,
        ];
      }
      if (/(kontak|contact|hubungi|email|whatsapp|\bwa\b|hp|telepon|nomor|phone|github|linkedin|\bcv\b|resume)/.test(q)) {
        const info = [`Email: ${profile.links.email}`, `GitHub: ${profile.links.githubUrl}`];
        if (profile.links.phone) info.push(`WhatsApp: ${profile.links.phone}`);
        if (profile.links.linkedinUrl) info.push(`LinkedIn: ${profile.links.linkedinUrl}`);
        if (profile.links.cvUrl) info.push(`CV PDF: ${decodeURIComponent(profile.links.cvUrl)}`);
        return info;
      }
      if (/(skill|stack|bahasa|teknologi|tech|golang|\bgo\b|python|flutter|react|katalon|gcp|mongodb|mysql|postgres)/.test(q)) {
        return techStack.map((g) => `${g.group}: ${g.items.join(", ")}`);
      }
      if (/(siapa|\bwho\b|profil|profile|tentang|about|haitsam|smz)/.test(q)) {
        return [
          `${profile.fullName} (${profile.handle}) - ${profile.role} in ${profile.location}.`,
          `${profile.education.degree} at ULBI (GPA ${profile.education.gpa}). Author of ${publications.length} Go books.`,
        ];
      }
      if (/(mau tanya|tanya|halo|hai|\bhi\b|hello|apa kabar|selamat|bisa bantu|ask)/.test(q)) {
        return [
          `Halo! Silakan tanya apa saja soal profil, pengalaman magang, proyek, tech stack, buku Go, atau kontak ${profile.handle}.`,
          "Contoh: \"proyek apa aja?\", \"buku golang\", \"pengalaman magang\", atau ketik 'help'.",
        ];
      }
      return [
        `Saya asisten portofolio ${profile.handle}. Anda bisa menanyakan pengalaman, proyek, skill, pendidikan/IPK, buku Go, atau kontak.`,
        "Ketik 'help' untuk melihat semua perintah terminal.",
      ];
    }

    async function askAiProxy(question, parentSignal) {
      const endpoint = DATA.meta && DATA.meta.aiEndpoint;
      if (!endpoint) return null;

      const timeoutCtrl = new AbortController();
      const timeoutId = setTimeout(() => timeoutCtrl.abort(), 12000);
      const onParentAbort = () => timeoutCtrl.abort();
      if (parentSignal) {
        parentSignal.addEventListener("abort", onParentAbort, { once: true });
      }

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: question.slice(0, 300) }),
          signal: timeoutCtrl.signal,
        });
        if (!res.ok) return null;
        const payload = await res.json();
        const reply = typeof payload?.reply === "string" ? payload.reply.trim() : "";
        return reply || null;
      } catch {
        return null;
      } finally {
        clearTimeout(timeoutId);
        if (parentSignal) {
          parentSignal.removeEventListener("abort", onParentAbort);
        }
      }
    }

    function getCommandOutput(cleaned) {
      const cmd = cleaned.toLowerCase();
      switch (cmd) {
        case "help":
          return {
            lines: [
              { text: "Available commands:" },
              { text: "  help          List available console commands" },
              { text: "  whoami        Profile, role, location & education" },
              { text: "  experience    Internship timeline & highlights" },
              { text: "  projects      Featured projects summary" },
              { text: "  stack         Tech stack grouped by layer" },
              { text: "  publications  Authored Go technical books" },
              { text: "  contact       Direct contact & profile links" },
              { text: "  clear         Clear terminal output" },
              { text: "Tip: Type any free-form question (ID/EN) to chat with SmZ AI." },
            ],
          };

        case "whoami":
          return {
            lines: [
              { label: "name", text: `${DATA.profile.fullName} (${DATA.profile.handle})` },
              { label: "role", text: DATA.profile.role },
              { label: "location", text: DATA.profile.location },
              {
                label: "education",
                text: `${DATA.profile.education.degree}, ULBI (${DATA.profile.education.semester}, GPA ${DATA.profile.education.gpa})`,
              },
              { label: "status", text: DATA.profile.status },
            ],
          };

        case "experience": {
          const lines = [];
          for (const exp of DATA.experience) {
            lines.push({
              label: `[${exp.type}] ${exp.period}`,
              text: `${exp.role} @ ${exp.organization}`,
            });
            for (const h of exp.highlights) {
              lines.push({ text: `  - ${h}` });
            }
          }
          return { lines };
        }

        case "projects":
          return {
            lines: DATA.projects.map((p, i) => ({
              label: `[0${i + 1}] ${p.name}`,
              text: `${p.badge} (${p.techStack.slice(0, 3).join(", ")})`,
            })),
          };

        case "stack":
          return {
            lines: DATA.techStack.map((g) => ({
              label: g.group,
              text: g.items.join(", "),
            })),
          };

        case "publications":
          return {
            lines: DATA.publications.map((pub) => ({
              label: `[${pub.type}]`,
              text: `${pub.title} (${pub.identifier || pub.venue})`,
            })),
          };

        case "contact": {
          const lines = [
            { label: "email", text: DATA.profile.links.email },
            { label: "github", text: DATA.profile.links.githubUrl },
          ];
          if (DATA.profile.links.phone) {
            lines.push({ label: "phone", text: DATA.profile.links.phone });
          }
          if (DATA.profile.links.linkedinUrl) {
            lines.push({ label: "linkedin", text: DATA.profile.links.linkedinUrl });
          }
          if (DATA.profile.links.cvUrl) {
            lines.push({ label: "cv", text: decodeURIComponent(DATA.profile.links.cvUrl) });
          }
          lines.push({ label: "location", text: DATA.profile.location });
          return { lines };
        }

        case "clear":
          return { clear: true, lines: [] };

        default:
          return { isAiQuery: true, lines: [] };
      }
    }

    async function streamLines(wrapper, lines, runId, shouldAnimate, lineClass = "cli-entry-muted") {
      for (const item of lines) {
        if (runId !== activeRunId) return;

        const row = el("div");
        if (item.label) {
          row.append(el("span", { className: "cli-entry-label", text: `${item.label}: ` }));
        }
        const textSpan = el("span", { className: lineClass });
        row.append(textSpan);
        wrapper.append(row);

        if (!shouldAnimate) {
          textSpan.textContent = item.text;
          output.scrollTop = output.scrollHeight;
          continue;
        }

        const cursor = el("span", { className: "cli-stream-cursor", "aria-hidden": "true" });
        row.append(cursor);

        const chunkSize = 3;
        for (let pos = chunkSize; pos < item.text.length + chunkSize; pos += chunkSize) {
          textSpan.textContent = item.text.slice(0, pos);
          output.scrollTop = output.scrollHeight;
          if (!(await sleep(12, runId))) return;
        }
        cursor.remove();
      }
      output.scrollTop = output.scrollHeight;
    }

    async function runCommand(rawInput, { typeIntoInput = false } = {}) {
      const cleaned = rawInput.trim();
      if (!cleaned) return;

      cancelActiveRun();
      const runId = activeRunId;
      const shouldAnimate = !reduceMotionQuery.matches;

      history.push(cleaned);
      historyIdx = history.length;

      // 1. Optional typewriter effect in the prompt input when clicking quick-command chips
      if (typeIntoInput && shouldAnimate) {
        input.value = "";
        for (let i = 1; i <= cleaned.length; i += 1) {
          input.value = cleaned.slice(0, i);
          if (!(await sleep(32, runId))) return;
        }
        if (!(await sleep(80, runId))) return;
        input.value = "";
      } else {
        input.value = "";
      }

      const result = getCommandOutput(cleaned);
      const wrapper = el("div", { className: "cli-entry" });
      wrapper.append(el("div", { className: "cli-entry-cmd", text: `$ ${cleaned}` }));
      output.append(wrapper);
      output.scrollTop = output.scrollHeight;

      // 2. Free-form question -> call Cloudflare Worker Gemini proxy with graceful local fallback
      if (result.isAiQuery) {
        const controller = new AbortController();
        activeAbortController = controller;

        let spinnerRow = null;
        let spinInterval = null;
        if (shouldAnimate) {
          let frame = 0;
          const glyph = el("span", { className: "cli-spinner-glyph", text: spinnerFrames[0] });
          const statusText = el("span", { text: "asking SmZ AI..." });
          spinnerRow = el("div", { className: "cli-spinner", "aria-hidden": "true" }, [
            glyph,
            statusText,
          ]);
          wrapper.append(spinnerRow);
          output.scrollTop = output.scrollHeight;
          spinInterval = setInterval(() => {
            frame = (frame + 1) % spinnerFrames.length;
            glyph.textContent = spinnerFrames[frame];
          }, 80);
        }

        const aiReply = await askAiProxy(cleaned, controller.signal);
        if (spinInterval) clearInterval(spinInterval);
        if (spinnerRow) spinnerRow.remove();
        if (activeAbortController === controller) activeAbortController = null;
        if (runId !== activeRunId) return;

        if (aiReply) {
          const replyLines = aiReply
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean)
            .map((text, idx) => (idx === 0 ? { label: "[SmZ AI]", text } : { text }));
          await streamLines(wrapper, replyLines, runId, shouldAnimate);
          announceCliStatus(`SmZ AI replied: ${replyLines.map((l) => l.text).join(" ").slice(0, 180)}`);
        } else {
          const fallbackLines = answerLocally(cleaned).map((text, idx) =>
            idx === 0 ? { label: "[Local Assistant]", text } : { text }
          );
          await streamLines(wrapper, fallbackLines, runId, shouldAnimate);
          announceCliStatus(`Local assistant replied: ${fallbackLines.map((l) => l.text).join(" ").slice(0, 180)}`);
        }
        return;
      }

      // 3. Built-in command spinner before streaming output or clearing buffer
      if (shouldAnimate) {
        const glyph = el("span", { className: "cli-spinner-glyph", text: spinnerFrames[0] });
        const statusText = el("span", {
          text: result.clear ? "clearing buffer..." : `executing ${cleaned.toLowerCase()}...`,
        });
        const spinnerRow = el("div", { className: "cli-spinner", "aria-hidden": "true" }, [
          glyph,
          statusText,
        ]);
        wrapper.append(spinnerRow);
        output.scrollTop = output.scrollHeight;

        for (let frame = 0; frame < 5; frame += 1) {
          glyph.textContent = spinnerFrames[frame % spinnerFrames.length];
          if (!(await sleep(55, runId))) return;
        }
        spinnerRow.remove();
      }

      if (result.clear) {
        output.replaceChildren();
        announceCliStatus("Terminal output cleared.");
        return;
      }

      await streamLines(wrapper, result.lines, runId, shouldAnimate);
      announceCliStatus(`Command ${cleaned} completed with ${result.lines.length} output lines.`);
    }

    function announceCliStatus(message) {
      const sr = document.getElementById("cli-sr-status");
      if (sr) sr.textContent = message;
    }

    // Boot greeting
    appendEntry(null, [
      el("div", {
        className: "cli-entry-label",
        text: `SmZ Backend Architect Console ${DATA.meta.version} · Powered by Gemini AI`,
      }),
      "Ask anything about SmZ in ID/EN via Gemini AI, type 'help', or click a chip below.",
    ]);

    output.addEventListener("click", () => {
      const selected = window.getSelection ? String(window.getSelection()) : "";
      if (!selected) input.focus({ preventScroll: true });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      runCommand(input.value, { typeIntoInput: false });
    });

    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowUp") {
        if (history.length === 0) return;
        event.preventDefault();
        historyIdx = Math.max(0, historyIdx - 1);
        input.value = history[historyIdx] || "";
      } else if (event.key === "ArrowDown") {
        if (history.length === 0) return;
        event.preventDefault();
        historyIdx = Math.min(history.length, historyIdx + 1);
        input.value = history[historyIdx] || "";
      } else if (event.key === "Tab") {
        const partial = input.value.trim().toLowerCase();
        if (!partial) return;
        const match = commandNames.find((name) => name.startsWith(partial));
        if (match) {
          event.preventDefault();
          input.value = match;
        }
      } else if (event.key === "Escape") {
        if (input.value) {
          input.value = "";
        } else {
          cancelActiveRun();
          announceCliStatus("Active console command cancelled.");
        }
      }
    });

    for (const chip of document.querySelectorAll(".cli-chip")) {
      chip.addEventListener("click", () => {
        const cmd = chip.getAttribute("data-cmd");
        if (cmd) runCommand(cmd, { typeIntoInput: true });
        input.focus({ preventScroll: true });
      });
    }

    // Global '/' shortcut to jump straight into the interactive terminal
    document.addEventListener("keydown", (event) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      if (document.documentElement.dataset.mode === "recruiter") return;
      const modal = document.getElementById("project-modal");
      if (modal && modal.open) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      event.preventDefault();
      const cliTab = document.getElementById("tab-cli");
      if (cliTab && cliTab.getAttribute("aria-selected") !== "true") {
        cliTab.click();
      }
      input.scrollIntoView({ behavior: reduceMotionQuery.matches ? "auto" : "smooth", block: "center" });
      input.focus({ preventScroll: true });
    });
  }

  // --------------------------------------------------------------------------
  // 5. Accessible Console Tabs (WAI-ARIA Tabs)
  // --------------------------------------------------------------------------
  function initConsoleTabs() {
    const tabs = Array.from(document.querySelectorAll('[role="tab"].console-tab'));
    if (tabs.length === 0) return;

    function activateTab(nextTab, moveFocus = false) {
      for (const tab of tabs) {
        const isActive = tab === nextTab;
        const panelId = tab.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        tab.setAttribute("aria-selected", isActive ? "true" : "false");
        tab.setAttribute("tabindex", isActive ? "0" : "-1");
        if (panel) panel.hidden = !isActive;
      }
      if (moveFocus) nextTab.focus();
    }

    for (const [index, tab] of tabs.entries()) {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (event) => {
        let targetIndex = -1;
        if (event.key === "ArrowRight") targetIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") targetIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") targetIndex = 0;
        else if (event.key === "End") targetIndex = tabs.length - 1;

        if (targetIndex !== -1) {
          event.preventDefault();
          activateTab(tabs[targetIndex], true);
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // 6. Native Project Modal & SVG System Architecture Flow
  // --------------------------------------------------------------------------
  function buildArchitectureSvg(nodes) {
    const count = nodes.length;
    const boxW = 148;
    const boxH = 68;
    const gap = 36;
    const padX = 16;
    const padY = 18;
    const width = padX * 2 + count * boxW + (count - 1) * gap;
    const height = boxH + padY * 2;

    const paletteMap = {
      client: { stroke: "var(--accent-cyan)", badge: "CLIENT" },
      backend: { stroke: "var(--accent-blue)", badge: "API / GCF" },
      service: { stroke: "var(--accent-cyan)", badge: "SERVICE / AI" },
      data: { stroke: "var(--accent-blue)", badge: "STORAGE" },
    };

    const defs = svgEl("defs", {}, [
      svgEl(
        "marker",
        {
          id: "arch-arrow",
          viewBox: "0 0 10 10",
          refX: 8,
          refY: 5,
          markerWidth: 6,
          markerHeight: 6,
          orient: "auto-start-reverse",
        },
        [svgEl("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: "var(--text-secondary)" })]
      ),
    ]);

    const svg = svgEl(
      "svg",
      {
        class: "arch-svg",
        viewBox: `0 0 ${width} ${height}`,
        role: "img",
        "aria-label": `System architecture flow: ${nodes.map((n) => n.title).join(" to ")}`,
      },
      [defs]
    );

    nodes.forEach((node, idx) => {
      const x = padX + idx * (boxW + gap);
      const y = padY;
      const meta = paletteMap[node.layer] || paletteMap.backend;

      svg.append(
        svgEl("g", {}, [
          svgEl("rect", {
            x,
            y,
            width: boxW,
            height: boxH,
            rx: 6,
            fill: "var(--bg-surface)",
            stroke: meta.stroke,
            "stroke-width": 1.5,
          }),
          svgEl("text", {
            x: x + boxW / 2,
            y: y + 18,
            "text-anchor": "middle",
            fill: meta.stroke,
            "font-family": "JetBrains Mono, monospace",
            "font-size": 9,
            "font-weight": 700,
          }, [document.createTextNode(meta.badge)]),
          svgEl("text", {
            x: x + boxW / 2,
            y: y + 38,
            "text-anchor": "middle",
            fill: "var(--text-primary)",
            "font-family": "Inter, system-ui, sans-serif",
            "font-size": 11.5,
            "font-weight": 600,
          }, [document.createTextNode(node.title)]),
          svgEl("text", {
            x: x + boxW / 2,
            y: y + 54,
            "text-anchor": "middle",
            fill: "var(--text-secondary)",
            "font-family": "JetBrains Mono, monospace",
            "font-size": 9,
          }, [document.createTextNode(node.sub)]),
        ])
      );

      if (idx < count - 1) {
        const startX = x + boxW + 4;
        const endX = x + boxW + gap - 4;
        const midY = y + boxH / 2;
        svg.append(
          svgEl("line", {
            x1: startX,
            y1: midY,
            x2: endX,
            y2: midY,
            stroke: "var(--text-secondary)",
            "stroke-width": 1.5,
            "marker-end": "url(#arch-arrow)",
          })
        );
      }
    });

    return svg;
  }

  let lastModalTrigger = null;

  function openProjectModal(projectId) {
    const modal = document.getElementById("project-modal");
    const project = DATA.projects.find((item) => item.id === projectId);
    if (!modal || !project) return;
    lastModalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    document.getElementById("modal-project-badge").textContent = project.role
      ? `${project.badge} · ${project.role}`
      : project.badge;
    document.getElementById("modal-project-title").textContent = project.name;
    document.getElementById("modal-problem-text").textContent = project.problem;
    document.getElementById("modal-solution-text").textContent = project.solution;
    document.getElementById("modal-arch-protocol").textContent = project.architecture.protocol;

    const diagramHost = document.getElementById("modal-arch-diagram");
    diagramHost.replaceChildren(buildArchitectureSvg(project.architecture.nodes));

    const highlightsList = document.getElementById("modal-arch-highlights");
    highlightsList.replaceChildren(
      ...project.architecture.highlights.map((line) => el("li", { text: line }))
    );

    const techList = document.getElementById("modal-tech-stack");
    techList.replaceChildren(
      ...project.techStack.map((tech) => el("li", { className: "tag-pill", text: tech }))
    );

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  }

  function initProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    // Reset returnValue and guarantee focus returns to the invoking project card
    modal.addEventListener("close", () => {
      modal.returnValue = "";
      if (lastModalTrigger && lastModalTrigger.isConnected && document.activeElement === document.body) {
        lastModalTrigger.focus({ preventScroll: true });
      }
      lastModalTrigger = null;
    });

    // Fallback for browsers without <dialog closedby="any"> (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (event) => {
        const rect = modal.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      modal.addEventListener("pointerdown", (event) => {
        pressedOutside = outside(event);
      });
      modal.addEventListener("pointerup", (event) => {
        if (pressedOutside && outside(event)) {
          modal.close();
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // 7. Copy Buttons (Invoker Commands + Single Fallback Path)
  // --------------------------------------------------------------------------
  function initCopyButtons() {
    const timers = new WeakMap();
    let lastMessage = "";

    function legacyCopy(text) {
      const previousFocus = document.activeElement;
      const field = Object.assign(document.createElement("textarea"), { value: text });
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
      document.body.append(field);
      field.select();
      try {
        return document.execCommand("copy");
      } finally {
        field.remove();
        previousFocus?.focus({ preventScroll: true });
      }
    }

    function report(button, ok) {
      const tip = button.nextElementSibling;
      clearTimeout(timers.get(button));
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");

      let message = ok ? "Copied" : "Copy failed";
      if (message === lastMessage) message += "\u00A0";
      lastMessage = message;

      if (tip) tip.textContent = "";
      void button.offsetWidth;
      button.setAttribute(ok ? "data-copied" : "data-failed", "");
      requestAnimationFrame(() => {
        if (tip) tip.textContent = message;
      });

      timers.set(
        button,
        setTimeout(() => {
          button.removeAttribute("data-copied");
          button.removeAttribute("data-failed");
          if (tip) tip.textContent = "";
        }, 2000)
      );
    }

    async function copyFromTarget(button, target) {
      const text = target.matches("input, textarea") ? target.value : target.innerText.trim();
      if (!text) return;
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          await navigator.clipboard.writeText(text);
        } else if (!legacyCopy(text)) {
          throw new Error("Copy failed");
        }
        report(button, true);
      } catch {
        if (legacyCopy(text)) {
          report(button, true);
        } else {
          report(button, false);
        }
      }
    }

    if ("CommandEvent" in window) {
      document.addEventListener(
        "command",
        (event) => {
          if (typeof event.command === "string" && event.command.startsWith("--copy")) {
            copyFromTarget(event.source, event.target);
          }
        },
        true
      );
    } else {
      document.addEventListener("click", (event) => {
        if (event.defaultPrevented) return;
        const button = event.target.closest('button[command^="--copy"]');
        if (!button) return;
        const target = document.getElementById(button.getAttribute("commandfor"));
        if (target) copyFromTarget(button, target);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 8. Recruiter / Print Mode Toggle & Print Hooks
  // --------------------------------------------------------------------------
  function initModeToggle() {
    const toggleBtn = document.getElementById("mode-toggle");
    const navCvLink = document.getElementById("nav-cv-link");
    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    if (navCvLink && DATA.profile.links.cvUrl) {
      navCvLink.setAttribute("href", withCacheBust(DATA.profile.links.cvUrl));
      if (DATA.profile.links.cvDownloadName) {
        navCvLink.setAttribute("download", DATA.profile.links.cvDownloadName);
      }
    }

    function applyMode(mode, persist = false) {
      const isRecruiter = mode === "recruiter";
      document.documentElement.dataset.mode = isRecruiter ? "recruiter" : "console";
      if (metaScheme) metaScheme.content = isRecruiter ? "light" : "dark";
      if (metaTheme) metaTheme.content = isRecruiter ? "#ffffff" : "#09090b";

      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", isRecruiter ? "true" : "false");
        const shortLabel = toggleBtn.querySelector(".toggle-label-short");
        const longLabel = toggleBtn.querySelector(".toggle-label-long");
        if (shortLabel) shortLabel.textContent = isRecruiter ? "Console" : "Light View";
        if (longLabel) longLabel.textContent = isRecruiter ? "Console Mode" : "Recruiter View";
      }

      if (persist) {
        try {
          if (isRecruiter) {
            localStorage.setItem(MODE_STORAGE_KEY, "recruiter");
          } else {
            localStorage.removeItem(MODE_STORAGE_KEY);
          }
        } catch {
          // Ignore storage quota or private browsing errors
        }
      }
    }

    const initialMode = document.documentElement.dataset.mode === "recruiter" ? "recruiter" : "console";
    applyMode(initialMode, false);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const nextMode = document.documentElement.dataset.mode === "recruiter" ? "console" : "recruiter";
        applyMode(nextMode, true);
      });
    }

    window.addEventListener("storage", (event) => {
      if (event.key === MODE_STORAGE_KEY) {
        applyMode(event.newValue === "recruiter" ? "recruiter" : "console", false);
      }
    });

    // Expand all experience details before printing ATS resume
    window.addEventListener("beforeprint", () => {
      for (const details of document.querySelectorAll(".exp-details")) {
        details.open = true;
      }
    });
  }

  // --------------------------------------------------------------------------
  // 9. Responsive Navbar (Popover Sync + Width Measurement)
  // --------------------------------------------------------------------------
  function initNavbar() {
    const header = document.querySelector(".site-header");
    const inner = header?.querySelector(".header-inner");
    const menu = document.getElementById("site-menu");
    const menuBtn = document.getElementById("menu-button");
    if (!header || !inner || !menu || !menuBtn) return;

    const hasPopover = Object.hasOwn(HTMLElement.prototype, "popover");
    let lastHeaderWidth = 0;

    function syncNavbar(force = false) {
      const currentWidth = header.clientWidth;
      if (!force && !header.classList.contains("is-wide") && currentWidth <= lastHeaderWidth) {
        return;
      }
      lastHeaderWidth = currentWidth;

      const wasOpen = hasPopover
        ? menu.matches(":popover-open")
        : menu.classList.contains("is-fallback-open");

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
      menu.classList.remove("is-fallback-open");

      const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

      if (fitsInline) {
        menuBtn.setAttribute("aria-expanded", "false");
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen) {
          if (hasPopover && typeof menu.showPopover === "function") {
            try {
              menu.showPopover();
            } catch {
              // Ignore if already open
            }
          } else {
            menu.classList.add("is-fallback-open");
          }
        }
      }

      requestAnimationFrame(() => header.classList.remove("is-measuring"));
    }

    if (hasPopover) {
      menu.addEventListener("toggle", () => {
        const isOpen = menu.matches(":popover-open");
        menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    } else {
      menuBtn.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-fallback-open");
        menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    for (const link of menu.querySelectorAll("a")) {
      link.addEventListener("click", () => {
        for (const item of menu.querySelectorAll("a")) {
          item.removeAttribute("aria-current");
        }
        link.setAttribute("aria-current", "page");

        if (!header.classList.contains("is-wide")) {
          if (hasPopover && typeof menu.hidePopover === "function") {
            try {
              menu.hidePopover();
            } catch {
              // Ignore if already hidden
            }
          } else {
            menu.classList.remove("is-fallback-open");
            menuBtn.setAttribute("aria-expanded", "false");
          }
        }
      });
    }

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(() => syncNavbar(false));
      observer.observe(header);
    } else {
      window.addEventListener("resize", () => syncNavbar(true));
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncNavbar(true));
    }

    syncNavbar(true);
  }

  // --------------------------------------------------------------------------
  // 10. Console Boot Loader Overlay
  // --------------------------------------------------------------------------
  function initBootLoader() {
    const loader = document.getElementById("boot-loader");
    const root = document.documentElement;
    if (!loader) {
      root.classList.remove("is-booting");
      return;
    }

    const skipBtn = document.getElementById("boot-skip-btn");
    const barFill = document.getElementById("boot-bar-fill");
    const lines = Array.from(loader.querySelectorAll(".boot-line"));
    const reduceMotion = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

    if (!root.classList.contains("is-booting") || reduceMotion) {
      root.classList.remove("is-booting");
      loader.hidden = true;
      loader.setAttribute("aria-hidden", "true");
      return;
    }

    let closed = false;
    const timers = [];

    function dismiss() {
      if (closed) return;
      closed = true;
      for (const id of timers) clearTimeout(id);
      loader.classList.add("is-done");
      loader.setAttribute("aria-hidden", "true");
      window.removeEventListener("keydown", onKeyDown);
      setTimeout(() => {
        root.classList.remove("is-booting");
        loader.classList.remove("is-done");
        loader.hidden = true;
      }, 320);
    }

    function onKeyDown(event) {
      if (event.key === "Escape") dismiss();
    }

    loader.hidden = false;
    loader.setAttribute("aria-hidden", "false");
    if (skipBtn) skipBtn.addEventListener("click", dismiss);
    window.addEventListener("keydown", onKeyDown);

    const schedule = [
      { delay: 40, step: 0, width: "32%" },
      { delay: 240, step: 1, width: "68%" },
      { delay: 460, step: 2, width: "100%" },
    ];

    for (const item of schedule) {
      timers.push(
        setTimeout(() => {
          if (lines[item.step]) lines[item.step].classList.add("is-visible");
          if (barFill) barFill.style.inlineSize = item.width;
        }, item.delay)
      );
    }

    timers.push(setTimeout(dismiss, 920));
  }

  // --------------------------------------------------------------------------
  // 11. Scroll Progress Bar (2px edge under sticky navbar)
  // --------------------------------------------------------------------------
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress-bar");
    if (!bar) return;

    let ticking = false;

    function updateProgress() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    updateProgress();
  }

  // --------------------------------------------------------------------------
  // 11b. Floating Back-to-Top Button
  // --------------------------------------------------------------------------
  function initBackToTop() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;

    const reduceMotion = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };

    let ticking = false;

    function updateVisibility() {
      ticking = false;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      const shouldShow = scrollTop > 200;
      btn.classList.toggle("is-visible", shouldShow);
      btn.setAttribute("tabindex", shouldShow ? "0" : "-1");
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateVisibility);
      }
    }

    btn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
    });

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    window.addEventListener("load", updateVisibility);
    window.addEventListener("pageshow", updateVisibility);
    updateVisibility();
  }

  // --------------------------------------------------------------------------
  // 12. Section Target Highlight & Scrollspy Navigation
  // --------------------------------------------------------------------------
  function initNavigationEnhancements() {
    const menuLinks = Array.from(document.querySelectorAll('#site-menu a[href^="#"]'));
    const highlightClearTimers = new WeakMap();
    let cancelPendingScrollWait = null;
    let ignoreScrollspyUntil = 0;
    const reduceMotion = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };

    function setActiveLink(id) {
      const navId = id === "recruiter-header" ? "overview" : id;
      for (const link of menuLinks) {
        if (link.getAttribute("href") === `#${navId}`) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    }

    function applyGlow(target) {
      if (!target) return;
      clearTimeout(highlightClearTimers.get(target));
      target.classList.remove("is-target-highlight");
      void target.offsetWidth;
      target.classList.add("is-target-highlight");
      highlightClearTimers.set(
        target,
        setTimeout(() => {
          target.classList.remove("is-target-highlight");
        }, 1400)
      );
    }

    // Wait until smooth scroll truly finishes before firing the section glow
    function scheduleHighlightAfterScroll(target) {
      if (!target) return;
      if (cancelPendingScrollWait) {
        cancelPendingScrollWait();
        cancelPendingScrollWait = null;
      }

      if (reduceMotion.matches) {
        applyGlow(target);
        return;
      }

      let finished = false;
      let sawScroll = false;
      let idleTimer = null;
      let noScrollTimer = null;
      let capTimer = null;
      const supportsScrollEnd = "onscrollend" in window;

      function cleanup() {
        window.removeEventListener("scroll", onScroll);
        if (supportsScrollEnd) window.removeEventListener("scrollend", done);
        clearTimeout(idleTimer);
        clearTimeout(noScrollTimer);
        clearTimeout(capTimer);
      }

      function done() {
        if (finished) return;
        finished = true;
        cleanup();
        if (cancelPendingScrollWait === cancel) cancelPendingScrollWait = null;
        ignoreScrollspyUntil = Date.now() + 180;
        applyGlow(target);
      }

      function cancel() {
        if (finished) return;
        finished = true;
        cleanup();
        if (cancelPendingScrollWait === cancel) cancelPendingScrollWait = null;
      }

      function onScroll() {
        sawScroll = true;
        clearTimeout(noScrollTimer);
        if (!supportsScrollEnd) {
          clearTimeout(idleTimer);
          idleTimer = setTimeout(done, 110);
        }
      }

      cancelPendingScrollWait = cancel;
      window.addEventListener("scroll", onScroll, { passive: true });
      if (supportsScrollEnd) {
        window.addEventListener("scrollend", done, { once: true });
      }
      // If user is already at the target position, no scroll event will fire
      noScrollTimer = setTimeout(() => {
        if (!sawScroll) done();
      }, 120);
      // Safety cap so highlight still fires on very long pages or interrupted scrolls
      capTimer = setTimeout(done, 1500);
    }

    // Trigger highlight after scroll completes and ensure #overview scrolls to #recruiter-header in Recruiter View
    for (const anchor of document.querySelectorAll('a[href^="#"]')) {
      const href = anchor.getAttribute("href");
      if (!href || href === "#" || href === "#main-content") continue;
      anchor.addEventListener("click", (event) => {
        const id = href.slice(1);
        const isRecruiter = document.documentElement.dataset.mode === "recruiter";

        if (id === "overview" && isRecruiter) {
          event.preventDefault();
          ignoreScrollspyUntil = Date.now() + 1500;
          setActiveLink("overview");
          scheduleHighlightAfterScroll(document.getElementById("recruiter-header"));
          window.scrollTo({
            top: 0,
            behavior: reduceMotion.matches ? "auto" : "smooth",
          });
          return;
        }

        const target = document.getElementById(id);
        if (!target) return;
        ignoreScrollspyUntil = Date.now() + 1500;
        setActiveLink(id);
        scheduleHighlightAfterScroll(target);
      });
    }

    // Scrollspy keeping navbar active link synchronized with visible section
    const sections = menuLinks
      .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean);
    const recruiterHeader = document.getElementById("recruiter-header");
    if (recruiterHeader) sections.push(recruiterHeader);

    if ("IntersectionObserver" in window && sections.length > 0) {
      const visibilityMap = new Map();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visibilityMap.set(entry.target.id, entry.intersectionRatio);
          }
          if (Date.now() < ignoreScrollspyUntil || window.scrollY <= 24) return;
          let bestId = "";
          let bestRatio = 0;
          for (const section of sections) {
            const r = visibilityMap.get(section.id) || 0;
            if (r > bestRatio) {
              bestRatio = r;
              bestId = section.id;
            }
          }
          if (bestId && bestRatio > 0) {
            setActiveLink(bestId);
          }
        },
        {
          rootMargin: "-18% 0px -48% 0px",
          threshold: [0, 0.15, 0.35, 0.6],
        }
      );

      for (const section of sections) {
        observer.observe(section);
      }

      window.addEventListener(
        "scroll",
        () => {
          if (Date.now() >= ignoreScrollspyUntil && window.scrollY <= 24) {
            setActiveLink("overview");
          }
        },
        { passive: true }
      );
    }
  }

  // --------------------------------------------------------------------------
  // Bootstrap
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    initBootLoader();
    renderRecruiterHeader();
    renderHero();
    renderMetrics();
    renderExperience();
    renderProjectFilters();
    renderProjects(activeProjectCategory);
    renderStackFilters();
    renderStack(activeStackGroup);
    renderPublications();
    renderContact();
    renderApiJson();

    initConsoleTabs();
    initTerminal();
    initProjectModal();
    initCopyButtons();
    initModeToggle();
    initNavbar();
    initScrollProgress();
    initBackToTop();
    initNavigationEnhancements();
  });
})();
