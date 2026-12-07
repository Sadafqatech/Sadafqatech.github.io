(function () {
  "use strict";

  var data = window.SRPortfolioData;
  if (!data) return;

  var metaScheme = document.querySelector('meta[name="color-scheme"]');
  var themeToggle = document.getElementById("theme-toggle");

  var suiteListEl = document.getElementById("suite-list");
  var runSmokeBtn = document.getElementById("run-smoke-btn");
  var pauseSmokeBtn = document.getElementById("pause-smoke-btn");
  var runnerBadgeEl = document.getElementById("runner-badge");
  var runnerMetaEl = document.getElementById("runner-meta");
  var runnerLogEl = document.getElementById("runner-log");

  var experienceGrid = document.getElementById("experience-grid");
  var otherExperienceGrid = document.getElementById("other-experience-grid");
  var skillsGrid = document.getElementById("skills-grid");
  var domainBtns = Array.prototype.slice.call(document.querySelectorAll(".filter-chip"));
  var filterBanner = document.getElementById("active-filter-banner");
  var filterText = document.getElementById("active-filter-text");
  var clearFilterBtn = document.getElementById("clear-filter-btn");

  var tabButtons = Array.prototype.slice.call(document.querySelectorAll('.inspector-tablist [role="tab"]'));
  var tabPanels = Array.prototype.slice.call(document.querySelectorAll('.inspector-panels [role="tabpanel"]'));

  var checklistUl = document.getElementById("checklist-list");
  var checklistCounter = document.getElementById("checklist-counter");
  var checklistProgress = document.getElementById("checklist-progress-bar");
  var resetChecklistBtn = document.getElementById("reset-checklist-btn");

  var apiButtons = Array.prototype.slice.call(document.querySelectorAll(".api-btn"));
  var apiStatusPill = document.getElementById("api-status-pill");
  var apiTimeEl = document.getElementById("api-time");
  var apiReqPre = document.getElementById("api-request-pre");
  var apiResPre = document.getElementById("api-response-pre");
  var apiAssertionsUl = document.getElementById("api-assertions");

  var seleniumCodeEl = document.getElementById("selenium-code");
  var copyBugBtn = document.getElementById("copy-bug-btn");
  var copySeleniumBtn = document.getElementById("copy-selenium-btn");
  var copyEmailBtn = document.getElementById("copy-email-btn");

  var certsGrid = document.getElementById("certs-grid");
  var certFilterBtns = Array.prototype.slice.call(document.querySelectorAll(".cert-filter-chip"));

  var caseDialog = document.getElementById("case-dialog");
  var dialogCloseBtn = document.getElementById("dialog-close-btn");
  var dialogCompany = document.getElementById("dialog-company");
  var dialogTitle = document.getElementById("case-dialog-title");
  var dialogContext = document.getElementById("dialog-context");
  var dialogApproach = document.getElementById("dialog-approach");
  var dialogTags = document.getElementById("dialog-tags");
  var toastEl = document.getElementById("toast");

  var state = {
    activeDomain: "all",
    activeSkill: null,
    activeCertCat: "all",
    smokeTimer: null,
    smokeRunning: false,
    toastTimer: null,
    checklistState: data.CHECKLIST_ITEMS.map(function (item) {
      return { id: item.id, text: item.text, done: item.done };
    })
  };

  /* ----------------------------------------------------------
     1. Dark mode toggle (modern-web-guidance: dark-mode-toggle)
     ---------------------------------------------------------- */
  function getSystemScheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getRenderedScheme() {
    var content = metaScheme ? metaScheme.content : "light dark";
    if (content === "dark" || content === "light") return content;
    return getSystemScheme();
  }

  function readSavedScheme() {
    try {
      var val = localStorage.getItem("sr-color-scheme");
      return val === "light" || val === "dark" ? val : null;
    } catch (e) {
      return null;
    }
  }

  function writeSavedScheme(val) {
    try {
      if (val === null) localStorage.removeItem("sr-color-scheme");
      else localStorage.setItem("sr-color-scheme", val);
    } catch (e) {}
  }

  if (themeToggle && metaScheme) {
    themeToggle.addEventListener("click", function () {
      var target = getRenderedScheme() === "dark" ? "light" : "dark";
      var system = getSystemScheme();
      if (target === system) {
        writeSavedScheme(null);
        metaScheme.content = "light dark";
      } else {
        writeSavedScheme(target);
        metaScheme.content = target;
      }
    });

    window.addEventListener("storage", function (event) {
      if (event.key === "sr-color-scheme") {
        var next = readSavedScheme();
        metaScheme.content = next || "light dark";
      }
    });
  }

  /* ----------------------------------------------------------
     2. Helper utilities
     ---------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(okMsg);
      }).catch(function () {
        fallbackCopy(text, okMsg);
      });
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg);
    } catch (e) {
      showToast("Не удалось скопировать");
    }
    document.body.removeChild(ta);
  }

  /* ----------------------------------------------------------
     3. Interactive Test Suite Runner (Hero)
     ---------------------------------------------------------- */
  function renderSuiteList() {
    if (!suiteListEl) return;
    suiteListEl.innerHTML = "";

    data.SUITE_RUNS.forEach(function (suite) {
      var li = document.createElement("li");
      li.className = "suite-item";
      li.dataset.suiteId = suite.id;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suite-trigger";
      btn.innerHTML =
        '<span class="suite-trigger-left">' +
        "<strong>" + suite.name + "</strong>" +
        "<small>" + suite.badge + " · " + suite.checks.length + " проверки</small>" +
        "</span>" +
        '<span class="suite-status">READY</span>';

      btn.addEventListener("click", function () {
        applyDomainFilter(suite.domain);
        var expSection = document.getElementById("experience");
        if (expSection) expSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });

      li.appendChild(btn);
      suiteListEl.appendChild(li);
    });

    if (runnerLogEl) {
      runnerLogEl.textContent = "> Ожидание запуска: выберите «Запустить Smoke Check» или кликните по сьюту.";
    }
  }

  function stopSmokeRun(paused) {
    clearTimeout(state.smokeTimer);
    state.smokeRunning = false;
    if (pauseSmokeBtn) pauseSmokeBtn.hidden = true;
    if (runSmokeBtn) runSmokeBtn.disabled = false;
    if (paused && runnerBadgeEl) {
      runnerBadgeEl.className = "pill pill-warn";
      runnerBadgeEl.textContent = "ПАУЗА";
    }
  }

  function runSmokeSequence() {
    if (state.smokeRunning) return;
    var items = Array.prototype.slice.call(suiteListEl.querySelectorAll(".suite-item"));
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    items.forEach(function (item) {
      item.classList.remove("is-passed", "is-running", "is-active");
      var st = item.querySelector(".suite-status");
      if (st) st.textContent = "QUEUED";
    });

    state.smokeRunning = true;
    if (runSmokeBtn) runSmokeBtn.disabled = true;
    if (pauseSmokeBtn) pauseSmokeBtn.hidden = false;
    if (runnerBadgeEl) {
      runnerBadgeEl.className = "pill pill-warn";
      runnerBadgeEl.textContent = "ВЫПОЛНЯЕТСЯ…";
    }

    var idx = 0;
    function step() {
      if (!state.smokeRunning) return;
      if (idx >= data.SUITE_RUNS.length) {
        state.smokeRunning = false;
        if (pauseSmokeBtn) pauseSmokeBtn.hidden = true;
        if (runSmokeBtn) runSmokeBtn.disabled = false;
        if (runnerBadgeEl) {
          runnerBadgeEl.className = "pill pill-passed";
          runnerBadgeEl.textContent = "ALL PASSED · 12 / 12";
        }
        if (runnerMetaEl) {
          runnerMetaEl.textContent = "Все 4 QA-направления подтверждены за 535 ms";
        }
        if (runnerLogEl) {
          runnerLogEl.textContent = "✓ Smoke Check завершён: 4/4 сьюта PASSED (0 критических блокеров).";
        }
        return;
      }

      var suite = data.SUITE_RUNS[idx];
      var itemEl = items[idx];
      var statusEl = itemEl.querySelector(".suite-status");
      itemEl.classList.add("is-running");
      if (statusEl) statusEl.textContent = "RUNNING";
      if (runnerLogEl) {
        runnerLogEl.textContent = "> [" + suite.badge + "] " + suite.checks[0];
      }

      var delay = reducedMotion ? 40 : 320;
      state.smokeTimer = setTimeout(function () {
        if (!state.smokeRunning) return;
        itemEl.classList.remove("is-running");
        itemEl.classList.add("is-passed");
        if (statusEl) statusEl.textContent = "PASSED (" + suite.durationMs + "ms)";
        idx += 1;
        step();
      }, delay);
    }

    step();
  }

  if (runSmokeBtn) runSmokeBtn.addEventListener("click", runSmokeSequence);
  if (pauseSmokeBtn) pauseSmokeBtn.addEventListener("click", function () { stopSmokeRun(true); });

  /* ----------------------------------------------------------
     4. Render Experience Cases, Skills & Filtering
     ---------------------------------------------------------- */
  function renderExperience() {
    if (!experienceGrid) return;
    experienceGrid.innerHTML = "";

    data.EXPERIENCE_CASES.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "case-card";
      card.dataset.caseId = item.id;

      var bulletsHtml = item.highlights.map(function (b) { return "<li>" + b + "</li>"; }).join("");
      var tagsHtml = item.skills.map(function (s) { return '<span class="mini-tag">' + s + "</span>"; }).join("");

      card.innerHTML =
        '<div class="case-meta-top">' +
        '<span class="pill pill-indigo">' + item.company + "</span>" +
        '<span class="case-period">' + item.period + "</span>" +
        "</div>" +
        "<h3>" + item.role + "</h3>" +
        '<p class="case-summary">' + item.summary + "</p>" +
        '<ul class="case-bullets">' + bulletsHtml + "</ul>" +
        '<div class="case-foot">' +
        '<div class="case-tags">' + tagsHtml + "</div>" +
        '<button type="button" class="btn btn-outline btn-xs open-case-btn" data-case-id="' + item.id + '">Подробнее</button>' +
        "</div>";

      card.querySelector(".open-case-btn").addEventListener("click", function () {
        openCaseDialog(item);
      });

      experienceGrid.appendChild(card);
    });

    if (otherExperienceGrid) {
      otherExperienceGrid.innerHTML = "";
      data.OTHER_EXPERIENCE.forEach(function (item) {
        var el = document.createElement("article");
        el.className = "timeline-card";
        el.innerHTML =
          '<span class="case-period">' + item.period + " · " + item.location + "</span>" +
          "<h4>" + item.role + "</h4>" +
          '<div class="timeline-org">' + item.org + "</div>" +
          "<p>" + item.description + "</p>";
        otherExperienceGrid.appendChild(el);
      });
    }
  }

  function renderSkills() {
    if (!skillsGrid) return;
    skillsGrid.innerHTML = "";

    data.SKILL_GROUPS.forEach(function (group) {
      var box = document.createElement("article");
      box.className = "skill-group-card";

      var buttonsHtml = group.skills.map(function (skill) {
        return '<button type="button" class="skill-pill" data-skill="' + skill + '" aria-pressed="false">' + skill + "</button>";
      }).join("");

      box.innerHTML =
        "<h3>" + group.title + "</h3>" +
        '<div class="skill-pills">' + buttonsHtml + "</div>";

      box.querySelectorAll(".skill-pill").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var clicked = btn.dataset.skill;
          if (state.activeSkill === clicked) {
            state.activeSkill = null;
          } else {
            state.activeSkill = clicked;
            state.activeDomain = "all";
          }
          syncFilters();
          var expEl = document.getElementById("experience");
          if (state.activeSkill && expEl) {
            expEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });

      skillsGrid.appendChild(box);
    });
  }

  function applyDomainFilter(domain) {
    state.activeDomain = domain;
    state.activeSkill = null;
    syncFilters();
  }

  function syncFilters() {
    domainBtns.forEach(function (btn) {
      var isActive = !state.activeSkill && btn.dataset.domain === state.activeDomain;
      btn.setAttribute("aria-pressed", String(isActive));
    });

    var skillBtns = Array.prototype.slice.call(document.querySelectorAll(".skill-pill"));
    skillBtns.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.skill === state.activeSkill));
    });

    var cards = Array.prototype.slice.call(experienceGrid.querySelectorAll(".case-card"));
    var shownCount = 0;

    cards.forEach(function (card) {
      var caseData = data.EXPERIENCE_CASES.find(function (c) { return c.id === card.dataset.caseId; });
      if (!caseData) return;

      var match = true;
      if (state.activeSkill) {
        match = caseData.skills.indexOf(state.activeSkill) !== -1;
      } else if (state.activeDomain !== "all") {
        match = caseData.domains.indexOf(state.activeDomain) !== -1;
      }

      card.hidden = !match;
      card.classList.toggle("is-highlighted", Boolean(state.activeSkill && match));
      if (match) shownCount += 1;
    });

    if (filterBanner && filterText) {
      if (state.activeSkill) {
        filterBanner.hidden = false;
        filterText.textContent = "Фильтр по навыку «" + state.activeSkill + "» · найдено кейсов: " + shownCount;
      } else if (state.activeDomain !== "all") {
        filterBanner.hidden = false;
        var activeBtn = domainBtns.find(function (b) { return b.dataset.domain === state.activeDomain; });
        var label = activeBtn ? activeBtn.textContent : state.activeDomain;
        filterText.textContent = "Фильтр по направлению: «" + label + "» · показано: " + shownCount;
      } else {
        filterBanner.hidden = true;
      }
    }
  }

  domainBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyDomainFilter(btn.dataset.domain);
    });
  });

  if (clearFilterBtn) {
    clearFilterBtn.addEventListener("click", function () {
      applyDomainFilter("all");
    });
  }

  /* ----------------------------------------------------------
     5. QA Artifacts Tabs (modern-web-guidance: tabs + hidden=until-found)
     ---------------------------------------------------------- */
  function selectTab(targetTab, moveFocus) {
    tabButtons.forEach(function (tab, i) {
      var selected = tab === targetTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;

      var panel = tabPanels[i];
      if (!panel) return;
      if (selected) {
        panel.removeAttribute("hidden");
        panel.tabIndex = 0;
      } else {
        panel.setAttribute("hidden", "until-found");
        panel.removeAttribute("tabindex");
      }
    });

    if (targetTab.scrollIntoView) {
      targetTab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    if (moveFocus) {
      targetTab.focus();
    }
  }

  tabButtons.forEach(function (tab, idx) {
    tab.addEventListener("click", function () {
      selectTab(tab, false);
    });

    tab.addEventListener("keydown", function (event) {
      var nextIdx = null;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabButtons.length;
      else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
      else if (event.key === "Home") nextIdx = 0;
      else if (event.key === "End") nextIdx = tabButtons.length - 1;

      if (nextIdx !== null) {
        event.preventDefault();
        selectTab(tabButtons[nextIdx], true);
      }
    });
  });

  tabPanels.forEach(function (panel, idx) {
    panel.addEventListener("beforematch", function () {
      if (tabButtons[idx]) selectTab(tabButtons[idx], false);
    });
  });

  /* ----------------------------------------------------------
     6. Checklist, Postman API Simulator, Selenium Snippet
     ---------------------------------------------------------- */
  function renderChecklist() {
    if (!checklistUl) return;
    checklistUl.innerHTML = "";
    var doneCount = 0;

    state.checklistState.forEach(function (item) {
      if (item.done) doneCount += 1;
      var li = document.createElement("li");
      li.className = "checklist-item" + (item.done ? " is-checked" : "");

      var label = document.createElement("label");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = item.done;
      cb.addEventListener("change", function () {
        item.done = cb.checked;
        renderChecklist();
      });

      var span = document.createElement("span");
      span.textContent = item.text;
      label.appendChild(cb);
      label.appendChild(span);
      li.appendChild(label);
      checklistUl.appendChild(li);
    });

    var total = state.checklistState.length;
    if (checklistCounter) {
      checklistCounter.textContent = doneCount + " / " + total + " PASSED";
      checklistCounter.className = "pill " + (doneCount === total ? "pill-passed" : "pill-indigo");
    }
    if (checklistProgress) {
      checklistProgress.style.width = Math.round((doneCount / total) * 100) + "%";
    }
  }

  if (resetChecklistBtn) {
    resetChecklistBtn.addEventListener("click", function () {
      state.checklistState = data.CHECKLIST_ITEMS.map(function (item) {
        return { id: item.id, text: item.text, done: item.done };
      });
      renderChecklist();
      showToast("Чек-лист возвращён к исходному состоянию");
    });
  }

  function renderPostmanScenario(code) {
    var scenario = data.POSTMAN_SCENARIOS[code] || data.POSTMAN_SCENARIOS["200"];
    apiButtons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.code === code));
    });

    if (apiStatusPill) {
      apiStatusPill.textContent = scenario.status;
      apiStatusPill.className = "pill pill-" + scenario.tone;
    }
    if (apiTimeEl) apiTimeEl.textContent = "Время ответа: " + scenario.time;
    if (apiReqPre) apiReqPre.textContent = scenario.request;
    if (apiResPre) apiResPre.textContent = scenario.response;
    if (apiAssertionsUl) {
      apiAssertionsUl.innerHTML = scenario.assertions.map(function (a) {
        return "<li>" + a + "</li>";
      }).join("");
    }
  }

  apiButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderPostmanScenario(btn.dataset.code);
    });
  });

  if (seleniumCodeEl) {
    seleniumCodeEl.textContent = data.SELENIUM_JAVA_SNIPPET;
  }

  if (copyBugBtn) {
    copyBugBtn.addEventListener("click", function () {
      copyText(data.BUG_REPORT_MARKDOWN, "Шаблон баг-репорта скопирован");
    });
  }

  if (copySeleniumBtn) {
    copySeleniumBtn.addEventListener("click", function () {
      copyText(data.SELENIUM_JAVA_SNIPPET, "Код автотеста скопирован");
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      copyText("rahmonqulovasadaf5@gmail.com", "Email скопирован в буфер обмена");
    });
  }

  /* ----------------------------------------------------------
     7. Certificates Grid & Filter
     ---------------------------------------------------------- */
  function renderCertificates() {
    if (!certsGrid) return;
    certsGrid.innerHTML = "";

    data.CERTIFICATES.forEach(function (cert) {
      var card = document.createElement("article");
      card.className = "cert-card";
      card.dataset.category = cert.category;
      card.innerHTML =
        '<div><span class="pill pill-indigo">' + cert.categoryLabel + "</span></div>" +
        "<h3>" + cert.title + "</h3>" +
        '<div class="cert-issuer">' + cert.issuer + "</div>" +
        '<div class="cert-period">' + cert.period + "</div>" +
        "<p>" + cert.details + "</p>";
      certsGrid.appendChild(card);
    });
  }

  certFilterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.activeCertCat = btn.dataset.cat;
      certFilterBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      Array.prototype.forEach.call(certsGrid.querySelectorAll(".cert-card"), function (card) {
        card.hidden = state.activeCertCat !== "all" && card.dataset.category !== state.activeCertCat;
      });
    });
  });

  /* ----------------------------------------------------------
     8. Native Modal Dialog + light-dismiss fallback
     ---------------------------------------------------------- */
  function openCaseDialog(item) {
    if (!caseDialog || !item.dialogDetails) return;
    dialogCompany.textContent = item.company + " · " + item.period;
    dialogTitle.textContent = item.role;
    dialogContext.textContent = item.dialogDetails.context;
    dialogApproach.innerHTML = item.dialogDetails.approach.map(function (a) {
      return "<li>" + a + "</li>";
    }).join("");
    dialogTags.innerHTML = item.dialogDetails.stack.map(function (t) {
      return '<span class="mini-tag">' + t + "</span>";
    }).join("");
    caseDialog.showModal();
  }

  if (caseDialog) {
    if (dialogCloseBtn) {
      dialogCloseBtn.addEventListener("click", function () {
        caseDialog.close("dismiss");
      });
    }

    caseDialog.addEventListener("close", function () {
      caseDialog.returnValue = "";
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      var isOutside = function (event, dialog) {
        var r = dialog.getBoundingClientRect();
        return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
      };
      var pressedOutside = false;
      caseDialog.addEventListener("pointerdown", function (e) {
        pressedOutside = isOutside(e, caseDialog);
      });
      caseDialog.addEventListener("pointerup", function (e) {
        if (pressedOutside && isOutside(e, caseDialog)) {
          caseDialog.close();
        }
      });
    }
  }

  /* ----------------------------------------------------------
     9. Initialize
     ---------------------------------------------------------- */
  renderSuiteList();
  renderExperience();
  renderSkills();
  renderChecklist();
  renderPostmanScenario("200");
  renderCertificates();
})();
