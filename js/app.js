// DevOps Mastery 12-Week Hub — Main Interactive Application
(function () {
  const STORAGE_KEY = "devops_hub_state_v1";
  const D = window.DEVOPS_DATA;

  const defaultState = {
    theme: "dark",
    profile: {
      name: "Allauddin Raza",
      domain: "allauddinraza.qzz.io",
      cloud: "Azure",
      dailyHours: "2-3 hrs",
      geminiKey: "",
      geminiModel: "gemini-3.8-flash",
      liveOsUrl: ""
    },
    completedDays: [],
    completedMissions: [],
    completedConfigs: [],
    completedProjects: [],
    tutorialSeen: false,
    azureResources: [
      { id: "az-init-1", type: "Resource Group", name: "rg-devops-eu", region: "West Europe", sku: "Governance", status: "Active", cmd: "az group create -n rg-devops-eu -l westeurope" }
    ],
    certChecked: [],
    week1JobsChecked: [],
    missionProgress: {}, // { missionId: [stepId, ...] }
    notes: {},           // { day: "text" }
    quizAnswers: {},     // { quizId: selectedIdx }
    mockRatings: {},     // { mockId: "confident" | "practice" }
    langLearned: [],     // [sentenceId, ...]
    subTopicsDone: [],   // ["day-idx", ...]
    incidentProgress: {},// { incId: { stepIdx, done } }
    cvChecked: [],
    freelanceLeads: [
      { id: "fl-1", client: "Sample SaaS Startup (EU)", service: "GitHub Actions CI/CD", price: "€350", status: "Lead" }
    ],
    jobs: [
      { id: "sample-1", company: "Sample Lisbon Tech Co", role: "Junior DevOps Engineer", location: "Lisbon (Hybrid)", visa: "Yes (Tech Visa)", status: "Wishlist", url: "" }
    ],
    bonusXP: 0,
    lastActiveDate: null,
    streak: 0,
    chat: [
      {
        role: "bot",
        title: "Assalam-o-Alaikum! Main hoon aapka Roman Urdu DevOps Mentor 🚀",
        text: "Aapko kahin aur jaane ki zaroorat nahi! Mujhe DevOps, Linux, Docker, Kubernetes, Terraform, CI/CD, DNS/FreeDomain, ya Portugal/EU job & visa ke baray mein koi bhi sawal poocho — seedha Roman Urdu mein jawab dunga!",
        code: "Try: \"CrashLoopBackOff kaise fix karein?\"  |  \"Portugal visa aur EU CV\"",
        tip: "Offline mode 100% free & instant hai. Settings mein optional Gemini API Key lagao to custom open-ended sawalon ka live AI jawab bhi milega!"
      }
    ]
  };

  let state = loadState();
  let currentView = "dashboard";
  let roadmapFilter = { month: "all", status: "all", search: "" };
  let labsTab = "terminal";
  let missionTierFilter = "all";
  let studioTab = "gha";
  let projFilter = { week: "all", diff: "all", status: "all" };
  let portugalTab = "jobs";
  let activePipePreset = "ci-azure";
  let pipeState = { running: false, steps: [], logs: ["Ready to run GitHub Actions workflow on ubuntu-latest runner..."] };
  let activeMissionId = D.terminalMissions[0].id;
  let activeConfigId = D.configChallenges[0].id;
  let configDrafts = {};
  let arenaTab = "quiz";
  let quizFilter = "all";
  let activeIncidentId = D.incidents[0].id;
  let mockIdx = 0;
  let mockRevealed = false;
  let mockRemaining = 90;
  let mockInterval = null;
  let activeDeliveryTpl = "sow";
  let tourIdx = 0;
  let activeSysNode = "cloudflare";
  let finopsState = { nodes: 2, tier: "b1s", storageGb: 50, db: false, env: "dev" };
  let dualClockHandle = null;
  let langFilter = { cat: "all", search: "", page: 1, rate: 0.92, status: "all" };
  let langAutoPlaying = false;
  let langAutoTimer = null;
  let termHistory = [];
  let termHistIdx = -1;
  let terminalLines = [
    { text: "Welcome to DevOps Mastery Interactive Terminal v2.0", cls: "t-ok" },
    { text: "Select a mission on the right, type commands below, or type `help`.", cls: "t-dim" }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        profile: { ...defaultState.profile, ...(parsed.profile || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      toast("Storage full — JSON backup export kar lein!");
    }
    updateSidebarStats();
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRichText(text) {
    let html = esc(text);
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/`([^`]+)`/g, "<code style=\"background:rgba(56,189,248,0.14);padding:1px 5px;border-radius:4px;font-size:12px;\">$1</code>");
    html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return html;
  }

  function toast(msg) {
    const wrap = document.getElementById("toastWrap");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function copyText(text, label = "Copied!") {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast(label)).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    toast(label);
  }

  function touchStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastActiveDate === today) return;
    if (state.lastActiveDate) {
      const prev = new Date(state.lastActiveDate);
      const diffDays = Math.round((new Date(today) - prev) / 86400000);
      state.streak = diffDays === 1 ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastActiveDate = today;
  }

  function calcXP() {
    const dayXP = D.curriculum
      .filter((d) => state.completedDays.includes(d.day))
      .reduce((s, d) => s + d.xp, 0);
    const missionXP = D.terminalMissions
      .filter((m) => state.completedMissions.includes(m.id))
      .reduce((s, m) => s + m.xp, 0);
    const cfgXP = D.configChallenges
      .filter((c) => state.completedConfigs.includes(c.id))
      .reduce((s, c) => s + c.xp, 0);
    const quizXP = D.quizzes
      .filter((q) => state.quizAnswers[q.id] === q.answer)
      .length * 25;
    const projXP = (D.projects || [])
      .filter((p) => (state.completedProjects || []).includes(p.day))
      .reduce((s, p) => s + p.xp, 0);
    return dayXP + missionXP + cfgXP + quizXP + projXP + (state.bonusXP || 0);
  }

  function getLevelInfo(xp) {
    const levels = [
      { lvl: 1, name: "Rookie", min: 0, max: 500 },
      { lvl: 2, name: "Linux Operator", min: 500, max: 1300 },
      { lvl: 3, name: "Docker Builder", min: 1300, max: 2400 },
      { lvl: 4, name: "CI/CD Automator", min: 2400, max: 3800 },
      { lvl: 5, name: "Cloud Engineer", min: 3800, max: 5400 },
      { lvl: 6, name: "K8s & GitOps Pro", min: 5400, max: 7200 },
      { lvl: 7, name: "EU-Ready SRE", min: 7200, max: 10000 }
    ];
    let cur = levels[0];
    for (const l of levels) if (xp >= l.min) cur = l;
    const pct = Math.min(100, Math.round(((xp - cur.min) / (cur.max - cur.min)) * 100));
    return { ...cur, pct };
  }

  function updateSidebarStats() {
    const xp = calcXP();
    const lvl = getLevelInfo(xp);
    const done = state.completedDays.length;
    document.getElementById("brandNameDisplay").textContent = state.profile.name || "DevOpsHub";
    document.getElementById("navRoadmapCount").textContent = `${done}/84`;
    const np = document.getElementById("navProjCount");
    if (np) np.textContent = `${(state.completedProjects || []).length}/${(D.projects || []).length}`;
    document.getElementById("sidebarLevel").textContent = `Lvl ${lvl.lvl} • ${lvl.name}`;
    document.getElementById("sidebarXP").textContent = `${xp} XP`;
    document.getElementById("sidebarXpBar").style.width = `${lvl.pct}%`;
    document.getElementById("sidebarStreak").textContent = `🔥 ${state.streak} day streak`;
    document.getElementById("sidebarDomain").textContent = state.profile.domain || "yourname.qzz.io";

    const modeBadge = document.getElementById("drawerModeBadge");
    if (modeBadge) {
      modeBadge.textContent = state.profile.geminiKey
        ? `Live AI (${state.profile.geminiModel}) + Offline KB`
        : "Offline Instant KB Active";
    }
  }

  const pageMeta = {
    dashboard: ["Dashboard", "Aapka all-in-one 12-week DevOps command center — koi aur site kholne ki zaroorat nahi."],
    roadmap: ["12-Week Roadmap (84 Days)", "Har roz ka Roman Urdu lesson, hands-on lab, command reference, interview Q&A aur LinkedIn post."],
    labs: ["Interactive Practice Lab", "Browser ke andar hi Linux, Git, DNS, Docker, Terraform, Kubernetes & Config Fixing practice karo!"],
    ubuntu: ["My Online Ubuntu OS", "Real cloud Ubuntu VMs (free!), WebVM x86 browser Linux, Codespaces devcontainer, aur full-screen Ubuntu Desktop Mode!"],
    studio: ["Cloud & CI/CD Studio", "GitHub Actions Live Runner, Azure Portal (West Europe), aur Ubuntu 24.04 — bilkul real platform jaisa experience!"],
    projects: ["56 Daily DevOps Projects (Week 5–12)", "2nd month se roz 1 real project — Ubuntu, GitHub Actions, Azure, Terraform, K8s, ArgoCD & Portugal Capstone!"],
    certs: ["Certifications & Job Launch", "AZ-900, Terraform Associate, AZ-104, CKA, AZ-400 prep tracker + Week-1 job launch checklist."],
    arena: ["Quiz & Production Incident Arena", "MCQs aur real SEV-1/SEV-2 incidents solve karo instant Roman Urdu explanation ke sath."],
    mentor: ["Roman Urdu DevOps Mentor", "Apna koi bhi sawal poocho — Linux se Portugal Visa tak har cheez ka clear Roman Urdu jawab."],
    languages: ["English & European Portuguese (2,000 Sentences)", "Portugal daily life, DevOps office, AIMA/NIF, interviews & freelance calls — Roman Urdu translation + live audio!"],
    portugal: ["Portugal Jobs & Global Freelance", "Portugal/EU job & visa hub + duniya bhar ki companies ko part-time DevOps services dene ka complete kit!"],
    domain: ["DigitalPlat FreeDomain Setup", "Free .qzz.io / .dpdns.org domain ko Cloudflare aur $0 hosting se connect karo."],
    settings: ["Settings & JSON Backup", "Apna naam, free domain, cloud track, optional Gemini API key aur progress backup manage karo."]
  };

  function switchView(view) {
    currentView = view;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById(`view-${view}`).classList.add("active");
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    document.getElementById("pageTitle").textContent = pageMeta[view][0];
    document.getElementById("pageSub").textContent = pageMeta[view][1];
    document.getElementById("sidebar").classList.remove("open");
    if (view !== "arena" && mockInterval) { clearInterval(mockInterval); mockInterval = null; }
    if (view !== "arena" && window.speechSynthesis) { window.speechSynthesis.cancel(); }
    if (view !== "languages") stopLangAutoPlay();
    if (view !== "dashboard" && dualClockHandle) { clearInterval(dualClockHandle); dualClockHandle = null; }
    window.scrollTo({ top: 0, behavior: "instant" });
    renderView(view);
  }

  function renderView(view) {
    if (view === "dashboard") renderDashboard();
    else if (view === "roadmap") renderRoadmap();
    else if (view === "labs") renderLabs();
    else if (view === "ubuntu") renderUbuntuOS();
    else if (view === "studio") renderStudio();
    else if (view === "projects") renderProjects();
    else if (view === "certs") renderCerts();
    else if (view === "arena") renderArena();
    else if (view === "mentor") renderMentor();
    else if (view === "languages") renderLanguages();
    else if (view === "portugal") renderPortugal();
    else if (view === "domain") renderDomain();
    else if (view === "settings") renderSettings();
  }

  // ---------- DASHBOARD ----------
  function renderDashboard() {
    const done = state.completedDays.length;
    const pct = Math.round((done / 84) * 100);
    const xp = calcXP();
    const lvl = getLevelInfo(xp);
    const nextDay = D.curriculum.find((d) => !state.completedDays.includes(d.day)) || D.curriculum[83];
    const correctQuiz = D.quizzes.filter((q) => state.quizAnswers[q.id] === q.answer).length;
    const dom = state.profile.domain || "yourname.qzz.io";

    const heatWeeks = D.weeks.map((w) => {
      const days = D.curriculum.filter((d) => d.week === w.week);
      return `
        <div class="heat-week">
          <div class="heat-wk-label">W${w.week}</div>
          ${days.map((d) => {
            const isDone = state.completedDays.includes(d.day);
            const isNext = !isDone && d.day === nextDay.day;
            return `<button class="heat-cell ${isDone ? "done" : ""} ${isNext ? "next" : ""}" data-open-day="${d.day}" title="Day ${d.day}: ${esc(d.title)}">${d.day}</button>`;
          }).join("")}
        </div>`;
    }).join("");

    document.getElementById("view-dashboard").innerHTML = `
      <div class="stack">
        <div class="hero-card">
          <div>
            <div class="hero-eyebrow">🎯 12-Week DevOps Expert Mode • ${esc(state.profile.cloud)} Track</div>
            <h2 class="hero-title">Next Mission: Day ${nextDay.day} — ${esc(nextDay.title)}</h2>
            <p class="hero-desc">${formatRichText(nextDay.lesson)}</p>
            <div class="hero-actions">
              <button class="btn primary" data-open-day="${nextDay.day}">Open Day ${nextDay.day} Lesson</button>
              <button class="btn ghost" data-goto="labs">$_ Open Practice Terminal</button>
              <button class="btn" id="dashTutorialBtn">? Start Tutorial</button>
              <a class="btn" href="portfolio.html" target="_blank" rel="noopener">↗ Public Portfolio</a>
              <button class="btn" id="dashAskBtn">✦ Ask Roman Urdu Mentor</button>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;font-size:12px;font-family:var(--font-mono);">
              <span class="badge amber">⏳ ${84 - done} Days Left to Portugal-Ready</span>
              <span class="badge" id="dualClockLisbon">🇵🇹 Lisbon: --:--</span>
              <span class="badge green" id="dualClockPkt">🇵🇰 Pakistan: --:--</span>
            </div>
          </div>
          <div class="progress-ring" style="--pct:${pct}%">
            <div class="progress-ring-inner">
              <div class="ring-pct">${pct}%</div>
              <div class="ring-lbl">${done}/84 days</div>
            </div>
          </div>
        </div>

        <div class="grid-4">
          <div class="stat-card">
            <div class="stat-label">Completed Days</div>
            <div class="stat-value" style="color:var(--green)">${done}/84</div>
            <div class="stat-note">Week ${nextDay.week} • ${nextDay.topic}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Rank &amp; XP</div>
            <div class="stat-value" style="color:var(--cyan)">${xp}</div>
            <div class="stat-note">Lvl ${lvl.lvl} — ${lvl.name}</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Hands-On Labs</div>
            <div class="stat-value" style="color:var(--violet)">${state.completedMissions.length + state.completedConfigs.length}/${D.terminalMissions.length + D.configChallenges.length}</div>
            <div class="stat-note">${correctQuiz}/${D.quizzes.length} quizzes correct</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Portugal / EU Jobs</div>
            <div class="stat-value" style="color:var(--amber)">${state.jobs.length}</div>
            <div class="stat-note">${state.cvChecked.length}/${D.portugalGuide.cvChecklist.length} CV checks done</div>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">84-Day Mastery Heatmap <span class="badge green">Click any day</span></h3>
          <p class="card-sub">Month 1 (W1–W4): Core &amp; CI/CD • Month 2 (W5–W8): Cloud, Terraform, K8s &amp; GitOps • Month 3 (W9–W12): SRE, Capstone &amp; Portugal Launch</p>
          <div class="heatmap-grid">${heatWeeks}</div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 class="card-title">⚡ Instant Roman Urdu Sawal Pocho</h3>
            <p class="card-sub">Kisi bhi concept, error, ya Portugal visa ka sawal seedha yahan type karo:</p>
            <form id="dashQuickAskForm" style="display:flex;gap:8px;margin-bottom:10px;">
              <input type="text" id="dashQuickAskInput" placeholder="e.g. Kubernetes CrashLoopBackOff kaise fix karein?" style="flex:1" />
              <button class="btn primary sm" type="submit">Pocho</button>
            </form>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${["Docker kya hota hai?", "502 bad gateway", "Terraform state lock", "Portugal visa aur CV"].map(q => `<button class="chip dash-chip" data-q="${esc(q)}">${esc(q)}</button>`).join("")}
            </div>
          </div>

          <div class="card">
            <h3 class="card-title">◎ Aapka FreeDomain Subdomain Map</h3>
            <p class="card-sub">Ek hi DigitalPlat FreeDomain se poore 12 weeks ke live demos:</p>
            <div class="code-box">${esc(dom)}           → Main Academy &amp; Portfolio
docs.${esc(dom)}      → Daily Runbooks &amp; Notes
api.${esc(dom)}       → Docker / K8s API Demo
grafana.${esc(dom)}   → Prometheus + Grafana
status.${esc(dom)}    → Uptime Monitor
cv.${esc(dom)}        → EU/Portugal Resume Link</div>
            <button class="btn sm ghost" style="margin-top:10px" data-goto="domain">Open FreeDomain Setup Wizard →</button>
          </div>
        </div>

        ${(() => {
          const wrongQ = D.quizzes.filter((q) => state.quizAnswers[q.id] !== undefined && state.quizAnswers[q.id] !== q.answer);
          const practiceMock = (D.mockInterviews || []).filter((m) => state.mockRatings?.[m.id] === "practice");
          const totalWeak = wrongQ.length + practiceMock.length;
          return `
            <div class="card" style="border-color:${totalWeak ? "rgba(251,191,36,0.45)" : "rgba(52,211,153,0.35)"};">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                <div>
                  <h3 class="card-title" style="margin:0;">🔁 5-Minute Weak-Area Revision Queue ${totalWeak ? `<span class="badge amber">${totalWeak} to review</span>` : `<span class="badge green">All Clear!</span>`}</h3>
                  <p class="card-sub" style="margin:4px 0 0;">${totalWeak ? `${wrongQ.length} wrong quiz question(s) aur ${practiceMock.length} mock interview prompt(s) revision queue mein hain — roz 5 min revise karo taake Week 12 tak kuch na bhoolo!` : "Koi weak item queue mein nahi! Quiz ya Timed English Mock Interview attempt karo to weak items yahan auto-track honge."}</p>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="btn sm primary" id="dashStartMockBtn">🎤 Timed Mock Interview</button>
                  <button class="btn sm ghost" id="dashOpenReadmeBtn">↓ GitHub README Gen</button>
                </div>
              </div>
            </div>`;
        })()}
      </div>`;

    document.getElementById("dashStartMockBtn").onclick = () => {
      arenaTab = "mock";
      switchView("arena");
    };
    document.getElementById("dashOpenReadmeBtn").onclick = () => switchView("settings");
    document.getElementById("dashTutorialBtn").onclick = () => startTour(0);
    document.getElementById("dashAskBtn").onclick = openDrawer;
    function updateDualClocks() {
      const now = new Date();
      const lEl = document.getElementById("dualClockLisbon");
      const pEl = document.getElementById("dualClockPkt");
      if (lEl) lEl.textContent = "🇵🇹 Lisbon: " + now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Lisbon" });
      if (pEl) pEl.textContent = "🇵🇰 PKT: " + now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Karachi" });
    }
    updateDualClocks();
    if (dualClockHandle) clearInterval(dualClockHandle);
    dualClockHandle = setInterval(updateDualClocks, 1000);
    document.getElementById("dashQuickAskForm").onsubmit = (e) => {
      e.preventDefault();
      const val = document.getElementById("dashQuickAskInput").value.trim();
      if (!val) return;
      openDrawer();
      sendMentorQuestion(val, true);
    };
    document.querySelectorAll(".dash-chip").forEach((b) => {
      b.onclick = () => {
        openDrawer();
        sendMentorQuestion(b.dataset.q, true);
      };
    });
  }

  // ---------- 12-WEEK ROADMAP ----------
  function renderRoadmap() {
    const months = ["all", "1", "2", "3"];
    const statuses = [["all", "All"], ["pending", "Pending"], ["done", "Completed"]];
    const search = roadmapFilter.search.toLowerCase();

    const weekBlocks = D.weeks
      .filter((w) => roadmapFilter.month === "all" || String(w.month) === roadmapFilter.month)
      .map((w) => {
        const days = D.curriculum.filter((d) => {
          if (d.week !== w.week) return false;
          const isDone = state.completedDays.includes(d.day);
          if (roadmapFilter.status === "done" && !isDone) return false;
          if (roadmapFilter.status === "pending" && isDone) return false;
          if (search && !(d.title + " " + d.topic + " " + d.lesson).toLowerCase().includes(search)) return false;
          return true;
        });
        if (!days.length) return "";
        const weekDone = D.curriculum.filter((d) => d.week === w.week && state.completedDays.includes(d.day)).length;
        return `
          <div class="week-card">
            <div class="week-head">
              <div>
                <span class="badge" style="margin-right:8px">Month ${w.month} • Week ${w.week}</span>
                <span class="week-title">${esc(w.title)}</span>
              </div>
              <span class="badge ${weekDone === 7 ? "green" : ""}">${weekDone}/7 Done</span>
            </div>
            <div class="day-list">
              ${days.map((d) => {
                const isDone = state.completedDays.includes(d.day);
                return `
                  <div class="day-row" data-open-day="${d.day}">
                    <div class="day-row-left">
                      <button class="day-check ${isDone ? "checked" : ""}" data-toggle-day="${d.day}" title="Mark complete">✓</button>
                      <span class="day-num">DAY ${d.day}</span>
                      <span class="day-title-txt">${formatRichText(d.title)}</span>
                    </div>
                    <div class="day-row-right">
                      <span class="badge">${esc(d.topic)}</span>
                      ${d.terminalId ? `<span class="badge green">Lab</span>` : ""}
                      ${d.configId ? `<span class="badge violet">Fixer</span>` : ""}
                      ${d.quizId ? `<span class="badge amber">Quiz</span>` : ""}
                    </div>
                  </div>`;
              }).join("")}
            </div>
          </div>`;
      }).join("");

    document.getElementById("view-roadmap").innerHTML = `
      <div class="filter-row">
        ${months.map((m) => `<button class="chip ${roadmapFilter.month === m ? "active" : ""}" data-rm-month="${m}">${m === "all" ? "All 3 Months" : `Month ${m}`}</button>`).join("")}
        ${statuses.map(([k, lbl]) => `<button class="chip ${roadmapFilter.status === k ? "active" : ""}" data-rm-status="${k}">${lbl}</button>`).join("")}
        <input type="text" id="rmSearch" placeholder="Search topic (docker, k8s, portugal...)" value="${esc(roadmapFilter.search)}" style="margin-left:auto;min-width:220px;" />
      </div>
      ${weekBlocks || `<div class="card">No matching days found — filter clear karein!</div>`}`;

    document.querySelectorAll("[data-rm-month]").forEach((b) => {
      b.onclick = () => { roadmapFilter.month = b.dataset.rmMonth; renderRoadmap(); };
    });
    document.querySelectorAll("[data-rm-status]").forEach((b) => {
      b.onclick = () => { roadmapFilter.status = b.dataset.rmStatus; renderRoadmap(); };
    });
    document.getElementById("rmSearch").oninput = (e) => {
      roadmapFilter.search = e.target.value;
      renderRoadmap();
      const inp = document.getElementById("rmSearch");
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    };
  }

  function toggleDayComplete(dayNum) {
    const idx = state.completedDays.indexOf(dayNum);
    if (idx === -1) {
      state.completedDays.push(dayNum);
      touchStreak();
      toast(`Day ${dayNum} complete! XP awarded 🎉`);
    } else {
      state.completedDays.splice(idx, 1);
      toast(`Day ${dayNum} unmarked`);
    }
    saveState();
    renderView(currentView);
  }

  function openDayModal(dayNum) {
    const d = D.curriculum.find((x) => x.day === Number(dayNum));
    if (!d) return;
    const isDone = state.completedDays.includes(d.day);
    const note = state.notes[d.day] || "";
    const modal = document.getElementById("dayModal");
    modal.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
        <div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <span class="badge">Week ${d.week} • Day ${d.day}</span>
            <span class="badge violet">${esc(d.topic)}</span>
            <span class="badge amber">${esc(d.duration)} • +${d.xp} XP</span>
          </div>
          <h2 style="margin:0;font-size:20px;font-weight:800;">${formatRichText(d.title)}</h2>
        </div>
        <button class="icon-btn" id="closeModalBtn">✕</button>
      </div>

      <div class="stack">
        <div class="card" style="padding:14px;">
          <div class="card-title" style="font-size:13.5px;">📘 Aaj Ka Concept (Roman Urdu)</div>
          <p style="margin:0;font-size:13.5px;line-height:1.6;">${formatRichText(d.lesson)}</p>
        </div>

        ${(() => {
          const subs = D.getSubTopics ? D.getSubTopics(d) : [];
          if (!subs.length) return "";
          const doneSubs = state.subTopicsDone || [];
          const subDoneCount = subs.filter((_, si) => doneSubs.includes(`${d.day}-${si}`)).length;
          return `
            <div class="card" style="padding:14px;border-color:rgba(167,139,250,0.38);">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
                <div class="card-title" style="font-size:13.5px;color:var(--violet);margin:0;">🧩 Step-by-Step Sub-Topics (Zero → Pro: Kya &amp; Kyun?)</div>
                <span class="badge violet">${subDoneCount}/${subs.length} Understood</span>
              </div>
              ${subs.map(([stTitle, stDesc], si) => {
                const key = `${d.day}-${si}`;
                const ck = doneSubs.includes(key);
                return `
                  <label class="check-item" style="margin-bottom:7px;padding:9px 11px;">
                    <input type="checkbox" data-sub-key="${key}" ${ck ? "checked" : ""} />
                    <span>
                      <strong style="display:block;font-size:12.8px;color:var(--text);margin-bottom:2px;">${formatRichText(stTitle)}</strong>
                      <span style="font-size:12.2px;color:var(--text-dim);line-height:1.5;">${formatRichText(stDesc)}</span>
                    </span>
                  </label>`;
              }).join("")}
            </div>`;
        })()}

        <div class="card" style="padding:14px;">
          <div class="card-title" style="font-size:13.5px;">🛠 Hands-On Practice Task</div>
          <p style="margin:0 0 10px;font-size:13px;color:var(--text-dim);">${formatRichText(d.practice)}</p>
          <div class="code-box">${esc(d.command)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
            <button class="btn sm" id="copyDayCmdBtn">Copy Command</button>
            ${d.terminalId ? `<button class="btn sm primary" id="launchTermBtn">$_ Open Terminal Mission</button>` : ""}
            ${d.configId ? `<button class="btn sm primary" id="launchCfgBtn">Open Config Fixer</button>` : ""}
            ${d.quizId ? `<button class="btn sm ghost" id="launchQuizBtn">Take Related Quiz</button>` : ""}
          </div>
        </div>

        <div class="card" style="padding:14px;border-color:rgba(52,211,153,0.35);">
          <div class="card-title" style="font-size:13.5px;color:var(--green);">🎯 Interview Q&amp;A (Roman Urdu)</div>
          <p style="margin:0;font-size:13px;line-height:1.55;">${formatRichText(d.interviewQA)}</p>
        </div>

        ${d.resources ? `
        <div class="card" style="padding:14px;border-color:rgba(56,189,248,0.35);">
          <div class="card-title" style="font-size:13.5px;color:var(--cyan);">🎥 Best 3 YouTube Links (Hindi/Urdu + Global) &amp; Official Guide</div>
          <div class="stack" style="gap:7px;margin-top:8px;">
            ${d.resources.map((r) => `
              <a href="${esc(r.url)}" target="_blank" rel="noopener" style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 11px;border-radius:9px;border:1px solid var(--border);background:var(--bg-input);color:var(--text);text-decoration:none;font-size:12.5px;">
                <span><span class="badge ${r.lang.includes("Global") ? "violet" : "amber"}" style="margin-right:7px;">${esc(r.lang)}</span><strong>${esc(r.channel)}</strong> — ${esc(r.label)}</span>
                <span style="color:var(--cyan);font-weight:700;white-space:nowrap;">Watch ↗</span>
              </a>`).join("")}
            ${d.officialDoc ? `
              <a href="${esc(d.officialDoc.url)}" target="_blank" rel="noopener" style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 11px;border-radius:9px;border:1px solid rgba(52,211,153,0.35);background:var(--green-soft);color:var(--text);text-decoration:none;font-size:12.5px;">
                <span><span class="badge green" style="margin-right:7px;">Official Docs</span><strong>${esc(d.officialDoc.label)}</strong></span>
                <span style="color:var(--green);font-weight:700;white-space:nowrap;">Read Guide ↗</span>
              </a>` : ""}
          </div>
          <div style="font-size:11px;color:var(--text-faint);margin-top:7px;">Direct topic-matched YouTube searches (zero dead links!) + official vendor documentation.</div>
        </div>` : ""}

        <div class="card" style="padding:14px;">
          <div class="card-title" style="font-size:13.5px;">📝 Personal Notes (Auto-Saved)</div>
          <textarea id="dayNoteInput" rows="3" placeholder="Aaj kya seekha ya kya doubt aaya..." style="width:100%;">${esc(note)}</textarea>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;justify-content:space-between;align-items:center;">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn sm" id="copyLinkedInBtn">Copy LinkedIn Post</button>
              <button class="btn sm ghost" id="askAboutDayBtn">✦ Ask Mentor About Day ${d.day}</button>
            </div>
            <button class="btn sm ${isDone ? "success" : "primary"}" id="modalToggleDoneBtn">${isDone ? "✓ Completed (Undo)" : "Mark Day Complete"}</button>
          </div>
        </div>
      </div>`;

    document.getElementById("dayModalBackdrop").classList.remove("hidden");
    document.getElementById("closeModalBtn").onclick = closeDayModal;
    document.getElementById("copyDayCmdBtn").onclick = () => copyText(d.command, "Command copied!");
    document.getElementById("copyLinkedInBtn").onclick = () => copyText(d.linkedinPost, "LinkedIn post copied!");
    document.querySelectorAll("[data-sub-key]").forEach((cb) => {
      cb.onchange = () => {
        const key = cb.dataset.subKey;
        state.subTopicsDone = state.subTopicsDone || [];
        if (cb.checked && !state.subTopicsDone.includes(key)) {
          state.subTopicsDone.push(key);
          touchStreak();
        } else if (!cb.checked) {
          state.subTopicsDone = state.subTopicsDone.filter((x) => x !== key);
        }
        saveState();
        openDayModal(d.day);
      };
    });
    document.getElementById("dayNoteInput").oninput = (e) => {
      state.notes[d.day] = e.target.value;
      saveState();
    };
    document.getElementById("modalToggleDoneBtn").onclick = () => {
      toggleDayComplete(d.day);
      openDayModal(d.day);
    };
    document.getElementById("askAboutDayBtn").onclick = () => {
      closeDayModal();
      openDrawer();
      sendMentorQuestion(`${d.topic} - ${d.title} samjhao roman urdu mein`, true);
    };
    if (d.terminalId) {
      document.getElementById("launchTermBtn").onclick = () => {
        activeMissionId = d.terminalId;
        labsTab = "terminal";
        closeDayModal();
        switchView("labs");
      };
    }
    if (d.configId) {
      document.getElementById("launchCfgBtn").onclick = () => {
        activeConfigId = d.configId;
        labsTab = "config";
        closeDayModal();
        switchView("labs");
      };
    }
    if (d.quizId) {
      document.getElementById("launchQuizBtn").onclick = () => {
        arenaTab = "quiz";
        quizFilter = "all";
        closeDayModal();
        switchView("arena");
      };
    }
  }

  function closeDayModal() {
    document.getElementById("dayModalBackdrop").classList.add("hidden");
  }

  // ---------- PRACTICE LAB (LIVE LINUX TERMINAL + CONFIG FIXER + CLI CHEAT SHEET) ----------
  function renderLabs() {
    const el = document.getElementById("view-labs");
    el.innerHTML = `
      <div class="tab-bar">
        <button class="tab-btn ${labsTab === "terminal" ? "active" : ""}" data-lab-tab="terminal">$_ Live Linux &amp; CLI Lab (${state.completedMissions.length}/${D.terminalMissions.length})</button>
        <button class="tab-btn ${labsTab === "config" ? "active" : ""}" data-lab-tab="config">🧩 Config Fixer Lab (${state.completedConfigs.length}/${D.configChallenges.length})</button>
        <button class="tab-btn ${labsTab === "cheatsheet" ? "active" : ""}" data-lab-tab="cheatsheet">📖 CLI Mastery Cheat Sheet (${D.cliCheatSheet.length})</button>
      </div>
      <div id="labsBody"></div>`;

    el.querySelectorAll("[data-lab-tab]").forEach((b) => {
      b.onclick = () => { labsTab = b.dataset.labTab; renderLabs(); };
    });

    if (labsTab === "terminal") renderTerminalLab();
    else if (labsTab === "config") renderConfigFixer();
    else renderCliCheatSheet();
  }

  function renderCliCheatSheet() {
    const tiers = ["Basic", "Advanced", "Pro", "Experienced"];
    document.getElementById("labsBody").innerHTML = `
      <div class="stack">
        <div class="card" style="border-color:rgba(56,189,248,0.35);">
          <h3 class="card-title">📖 Basic → Advanced → Pro → Experienced CLI Reference</h3>
          <p class="card-sub" style="margin:0;">Kisi bhi command par <strong>Run Live</strong> click karo — seedha Live Linux Sandbox mein execute hogi! (Real Linux kernel practice ke liye Windows pe <code>wsl --install -d Ubuntu</code> ya free <strong>GitHub Codespaces</strong> bhi use kar sakte ho.)</p>
        </div>
        ${tiers.map((t) => {
          const rows = D.cliCheatSheet.filter((x) => x.tier === t);
          return `
            <div class="card">
              <h3 class="card-title"><span class="badge ${t === "Basic" ? "" : t === "Advanced" ? "violet" : t === "Pro" ? "amber" : "green"}">${t}</span> Tier Commands</h3>
              <div class="table-wrap">
                <table>
                  <thead><tr><th>Command</th><th>Roman Urdu Use</th><th style="width:120px;">Action</th></tr></thead>
                  <tbody>
                    ${rows.map((r, i) => `
                      <tr>
                        <td><code style="color:var(--cyan);font-size:12px;">${esc(r.cmd)}</code></td>
                        <td>${formatRichText(r.use)}</td>
                        <td><button class="btn sm ghost run-cheat-btn" data-cmd="${esc(r.cmd)}">$_ Run Live</button></td>
                      </tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>`;
        }).join("")}
      </div>`;

    document.querySelectorAll(".run-cheat-btn").forEach((b) => {
      b.onclick = () => {
        const cmd = b.dataset.cmd;
        labsTab = "terminal";
        const cwd = window.DevOpsTerminal.getCwdShort();
        terminalLines.push({ text: `devops@hub:${cwd}$ ${cmd}`, cls: "t-cmd" });
        const res = window.DevOpsTerminal.runCommand(cmd);
        res.forEach((r) => terminalLines.push(r));
        renderLabs();
        window.scrollTo({ top: 0, behavior: "instant" });
        toast(`Executed: ${cmd}`);
      };
    });
  }

  function renderTerminalLab() {
    const tiers = ["all", "Basic", "Advanced", "Pro", "Experienced"];
    const visibleMissions = D.terminalMissions.filter((m) => missionTierFilter === "all" || m.tier === missionTierFilter);
    let mission = visibleMissions.find((m) => m.id === activeMissionId) || visibleMissions[0] || D.terminalMissions[0];
    activeMissionId = mission.id;
    const doneSteps = state.missionProgress[mission.id] || [];
    const missionDone = state.completedMissions.includes(mission.id);
    const cwdShort = window.DevOpsTerminal.getCwdShort();

    document.getElementById("labsBody").innerHTML = `
      <div class="filter-row" style="margin-bottom:10px;">
        ${tiers.map((t) => {
          const total = t === "all" ? D.terminalMissions.length : D.terminalMissions.filter((m) => m.tier === t).length;
          const done = t === "all" ? state.completedMissions.length : D.terminalMissions.filter((m) => m.tier === t && state.completedMissions.includes(m.id)).length;
          return `<button class="chip ${missionTierFilter === t ? "active" : ""}" data-tier="${t}">${t === "all" ? "All Tiers" : t} (${done}/${total})</button>`;
        }).join("")}
        <button class="btn sm danger" id="resetSandboxBtn" style="margin-left:auto;">↺ Reset Linux FS</button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:14px;">
        ${visibleMissions.map((m) => {
          const ok = state.completedMissions.includes(m.id);
          return `<button class="chip ${m.id === mission.id ? "active" : ""}" data-mission="${m.id}">${ok ? "✓ " : ""}[${esc(m.tier)}] ${esc(m.title)}</button>`;
        }).join("")}
      </div>

      <div class="grid-2" style="grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);">
        <div class="terminal-shell">
          <div class="terminal-bar">
            <div class="dots"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span style="margin-left:8px;">Live Linux Sandbox • ${esc(state.profile.domain)}</span></div>
            <div style="display:flex;gap:6px;">
              <button class="btn sm" id="termHelpBtn" style="padding:3px 8px;font-size:11px;">help</button>
              <button class="btn sm" id="termHintBtn" style="padding:3px 8px;font-size:11px;">Hint</button>
              <button class="btn sm" id="termClearBtn" style="padding:3px 8px;font-size:11px;">Clear</button>
            </div>
          </div>
          <div class="terminal-out" id="termOutput"></div>
          <form class="terminal-in-row" id="termForm">
            <span class="t-prompt" id="termPrompt">devops@hub:${esc(cwdShort)}$</span>
            <input type="text" id="termInput" placeholder="Linux cmd, pipe (|), redirect (>), ya Tab..." autocomplete="off" spellcheck="false" />
          </form>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:6px;flex-wrap:wrap;">
            <span class="badge ${missionDone ? "green" : "amber"}">${missionDone ? "✓ Mission Complete" : `+${mission.xp} XP`}</span>
            <span class="badge ${mission.tier === "Experienced" ? "green" : mission.tier === "Pro" ? "amber" : mission.tier === "Advanced" ? "violet" : ""}">${esc(mission.tier)} • W${mission.week}</span>
          </div>
          <h3 class="card-title">${esc(mission.title)}</h3>
          <p class="card-sub">${formatRichText(mission.goal)}</p>
          <div>
            ${mission.steps.map((s) => {
              const ok = doneSteps.includes(s.id);
              return `<div class="mission-step ${ok ? "done" : ""}"><span>${ok ? "✓" : "○"}</span><span>${formatRichText(s.label)}</span></div>`;
            }).join("")}
          </div>
          <div class="code-box" style="margin-top:12px;font-size:11.5px;">💡 Hint: ${esc(mission.hint)}</div>
          <div style="margin-top:10px;font-size:11.5px;color:var(--text-dim);">
            <strong>Pro Tip:</strong> Filesystem persistent hai! <code>mkdir</code>, <code>echo &gt;</code>, <code>rm</code>, <code>cp</code>, <code>grep | awk | sort | uniq -c</code> aur <code>Tab</code> autocomplete asli Linux ki tarah kaam karte hain.
          </div>
        </div>
      </div>`;

    const out = document.getElementById("termOutput");
    function paintTerm() {
      out.innerHTML = terminalLines.map((l) => `<div class="${l.cls || ""}">${esc(l.text)}</div>`).join("");
      out.scrollTop = out.scrollHeight;
      const pEl = document.getElementById("termPrompt");
      if (pEl) pEl.textContent = `devops@hub:${window.DevOpsTerminal.getCwdShort()}$`;
    }
    paintTerm();

    document.querySelectorAll("[data-tier]").forEach((b) => {
      b.onclick = () => { missionTierFilter = b.dataset.tier; renderTerminalLab(); };
    });
    document.querySelectorAll("[data-mission]").forEach((b) => {
      b.onclick = () => { activeMissionId = b.dataset.mission; renderTerminalLab(); };
    });
    document.getElementById("resetSandboxBtn").onclick = () => {
      window.DevOpsTerminal.reset();
      terminalLines = [{ text: "Linux sandbox reset to fresh production state (disk 92%, api failed, pod CrashLoopBackOff).", cls: "t-warn" }];
      paintTerm();
      toast("Linux Sandbox Reset!");
    };
    document.getElementById("termHelpBtn").onclick = () => {
      terminalLines.push({ text: `devops@hub:${window.DevOpsTerminal.getCwdShort()}$ help`, cls: "t-cmd" });
      window.DevOpsTerminal.runCommand("help").forEach((r) => terminalLines.push(r));
      paintTerm();
    };
    document.getElementById("termClearBtn").onclick = () => { terminalLines = []; paintTerm(); };
    document.getElementById("termHintBtn").onclick = () => {
      terminalLines.push({ text: `HINT: ${mission.hint}`, cls: "t-warn" });
      paintTerm();
    };

    const inp = document.getElementById("termInput");
    inp.focus();
    inp.onkeydown = (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        inp.value = window.DevOpsTerminal.autocomplete(inp.value);
      } else if (e.key === "ArrowUp" && termHistory.length) {
        e.preventDefault();
        termHistIdx = Math.min(termHistIdx + 1, termHistory.length - 1);
        inp.value = termHistory[termHistIdx];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        termHistIdx = Math.max(termHistIdx - 1, -1);
        inp.value = termHistIdx >= 0 ? termHistory[termHistIdx] : "";
      }
    };

    document.getElementById("termForm").onsubmit = (e) => {
      e.preventDefault();
      const cmd = inp.value.trim();
      inp.value = "";
      if (!cmd) return;
      const beforeCwd = window.DevOpsTerminal.getCwdShort();
      termHistory.unshift(cmd);
      termHistIdx = -1;
      terminalLines.push({ text: `devops@hub:${beforeCwd}$ ${cmd}`, cls: "t-cmd" });
      const res = window.DevOpsTerminal.runCommand(cmd);
      if (res.length === 1 && res[0].clear) {
        terminalLines = [];
      } else {
        res.forEach((r) => terminalLines.push(r));
      }

      // Check mission steps
      const prog = state.missionProgress[mission.id] || [];
      let changed = false;
      for (const s of mission.steps) {
        if (!prog.includes(s.id) && s.check(cmd)) {
          prog.push(s.id);
          changed = true;
          terminalLines.push({ text: `✔ STEP VERIFIED: ${s.label.replace(/`/g, "")}`, cls: "t-ok" });
        }
      }
      if (changed) {
        state.missionProgress[mission.id] = prog;
        if (prog.length === mission.steps.length && !state.completedMissions.includes(mission.id)) {
          state.completedMissions.push(mission.id);
          touchStreak();
          terminalLines.push({ text: `🎉 MISSION COMPLETE: ${mission.title} (+${mission.xp} XP)!`, cls: "t-ok" });
          toast(`Mission Complete! +${mission.xp} XP`);
        }
        saveState();
        renderTerminalLab();
        return;
      }
      paintTerm();
    };
  }

  function renderConfigFixer() {
    const ch = D.configChallenges.find((c) => c.id === activeConfigId) || D.configChallenges[0];
    const val = configDrafts[ch.id] !== undefined ? configDrafts[ch.id] : ch.starter;
    const isDone = state.completedConfigs.includes(ch.id);

    document.getElementById("labsBody").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:14px;">
        ${D.configChallenges.map((c) => {
          const ok = state.completedConfigs.includes(c.id);
          return `<button class="chip ${c.id === ch.id ? "active" : ""}" data-cfg="${c.id}">${ok ? "✓ " : ""}${esc(c.title)}</button>`;
        }).join("")}
      </div>

      <div class="grid-2" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="badge violet">${esc(ch.badge)}</span>
            <span class="badge ${isDone ? "green" : "amber"}">${isDone ? "✓ Passed" : `+${ch.xp} XP`}</span>
          </div>
          <h3 class="card-title">${esc(ch.title)}</h3>
          <p class="card-sub">${formatRichText(ch.scenario)}</p>
          <textarea class="code-editor" id="cfgEditor" spellcheck="false">${esc(val)}</textarea>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
            <button class="btn primary" id="cfgCheckBtn">Check My Config</button>
            <button class="btn" id="cfgHintBtn">Show Hint</button>
            <button class="btn ghost" id="cfgSolveBtn">Show Sample Solution</button>
            <button class="btn danger sm" id="cfgResetBtn">Reset</button>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">Validation Checks (Roman Urdu)</h3>
          <p class="card-sub">Edit karke "Check My Config" dabao — har rule live check hoga!</p>
          <div id="cfgResults"></div>
          <div id="cfgHintBox" class="hidden code-box" style="margin-top:12px;font-size:12px;">💡 ${esc(ch.solutionHint)}</div>
        </div>
      </div>`;

    document.querySelectorAll("[data-cfg]").forEach((b) => {
      b.onclick = () => { activeConfigId = b.dataset.cfg; renderConfigFixer(); };
    });

    const editor = document.getElementById("cfgEditor");
    editor.oninput = () => { configDrafts[ch.id] = editor.value; };

    function evaluate(showToast) {
      const code = editor.value;
      configDrafts[ch.id] = code;
      const results = ch.checks.map((ck) => ({ label: ck.label, pass: ck.test(code) }));
      const passed = results.filter((r) => r.pass).length;
      document.getElementById("cfgResults").innerHTML = results.map((r) => `
        <div class="mission-step ${r.pass ? "done" : ""}">
          <span>${r.pass ? "✓" : "✕"}</span>
          <span>${formatRichText(r.label)}</span>
        </div>`).join("") + `
        <div style="margin-top:12px;font-weight:700;color:${passed === results.length ? "var(--green)" : "var(--amber)"}">
          Score: ${passed}/${results.length} rules passed
        </div>`;

      if (passed === results.length && !state.completedConfigs.includes(ch.id)) {
        state.completedConfigs.push(ch.id);
        touchStreak();
        saveState();
        toast(`Config Challenge Passed! +${ch.xp} XP 🎉`);
      } else if (showToast && passed < results.length) {
        toast(`${passed}/${results.length} passed — baaki red items fix karo!`);
      }
    }

    evaluate(false);
    document.getElementById("cfgCheckBtn").onclick = () => evaluate(true);
    document.getElementById("cfgHintBtn").onclick = () => document.getElementById("cfgHintBox").classList.toggle("hidden");
    document.getElementById("cfgSolveBtn").onclick = () => {
      editor.value = ch.sampleSolution;
      configDrafts[ch.id] = ch.sampleSolution;
      evaluate(true);
    };
    document.getElementById("cfgResetBtn").onclick = () => {
      editor.value = ch.starter;
      configDrafts[ch.id] = ch.starter;
      evaluate(false);
    };
  }

  // ---------- ONLINE UBUNTU OS + FULL-SCREEN DESKTOP MODE ----------
  let ubDeskApp = "terminal";
  let ubClockHandle = null;

  function renderUbuntuOS() {
    document.getElementById("view-ubuntu").innerHTML = `
      <div class="stack">
        <div class="card" style="background:linear-gradient(135deg,rgba(233,84,32,0.22),rgba(119,33,111,0.22),var(--bg-card));border-color:rgba(233,84,32,0.55);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
            <div>
              <span class="badge amber" style="margin-bottom:8px;">Honest Architecture Note</span>
              <h2 class="card-title" style="font-size:20px;margin:0 0 6px;">🐧 Apna Asli Online Ubuntu OS Chalao!</h2>
              <p class="card-sub" style="margin:0;max-width:680px;">Plain HTML/JS website akele asli Linux kernel boot nahi kar sakti — lekin neeche <strong>3 real solutions</strong> hain: (1) <strong>Full-Screen Ubuntu Desktop Mode</strong> isi website mein, (2) <strong>Real x86 Browser Linux (WebVM)</strong>, aur (3) <strong>100% Free Real Persistent Cloud Ubuntu OS</strong> (<code>GitHub Codespaces</code> + pre-configured <code>.devcontainer</code> jo humne is repo mein add kar diya hai!).</p>
            </div>
            <button class="btn primary" id="launchUbDesktopBtn" style="background:linear-gradient(135deg,#e95420,#77216f);">🖥 Launch Ubuntu Desktop Mode</button>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="badge green">#1 Best Persistent OS (Free Quota)</span>
              <span class="badge">Ubuntu 24.04</span>
            </div>
            <h3 class="card-title">GitHub Codespaces (Aapka Apna Online Ubuntu!)</h3>
            <p class="card-sub">Is repo mein real <code>.devcontainer/devcontainer.json</code> add ho chuka hai! GitHub pe push kar ke <strong>Code → Codespaces → Create codespace</strong> click karte hi aapko <strong>real Ubuntu 24.04 kernel + Docker + Azure CLI + Terraform + kubectl + Helm</strong> online browser mein mil jayega!</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="btn sm primary" href="https://github.com/features/codespaces" target="_blank" rel="noopener">Open GitHub Codespaces ↗</a>
              <button class="btn sm ghost" id="copyDevcontainerBtn">Copy Setup Info</button>
            </div>
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="badge amber">#2 Zero-Login Instant Ubuntu</span>
              <span class="badge">Real VM</span>
            </div>
            <h3 class="card-title">Killercoda Ubuntu Playground</h3>
            <p class="card-sub">Bina credit card, bina install, 10 second mein <strong>asli Ubuntu Linux VM</strong> aur <strong>real Kubernetes cluster</strong> browser mein chalu karo!</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="btn sm primary" href="https://killercoda.com/playgrounds/scenario/ubuntu" target="_blank" rel="noopener">Launch Real Ubuntu VM ↗</a>
              <a class="btn sm ghost" href="https://killercoda.com/playgrounds/scenario/kubernetes" target="_blank" rel="noopener">Real K8s Cluster ↗</a>
            </div>
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="badge violet">#3 Pure Browser x86 Linux</span>
              <span class="badge">WebAssembly</span>
            </div>
            <h3 class="card-title">WebVM (Debian / Alpine Xorg Desktop in Browser!)</h3>
            <p class="card-sub">CheerpX WebAssembly se real x86 Linux seedha browser RAM mein chalta hai! <em>(Note: <code>webvm.io</code> iframe embed ke liye COOP/COEP headers chahiye — direct full tab mein 100% instantly chalta hai, aur self-host helper <code>scripts/serve-coop.py</code> repo mein ready hai!)</em></p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="btn sm primary" href="https://webvm.io/" target="_blank" rel="noopener">Open WebVM Terminal ↗</a>
              <a class="btn sm ghost" href="https://webvm.io/alpine.html" target="_blank" rel="noopener">Open WebVM GUI Desktop ↗</a>
            </div>
          </div>

          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="badge">#4 24/7 Own Cloud Server</span>
              <span class="badge">Persistent $HOME</span>
            </div>
            <h3 class="card-title">Google Cloud Shell / Always-Free Ubuntu VPS</h3>
            <p class="card-sub">Persistent 5GB Linux shell (Docker, Terraform, <code>kubectl</code> pre-installed) ya apna 24/7 Ubuntu VPS apne DigitalPlat FreeDomain (<code>${esc(state.profile.domain)}</code>) se SSH link karo!</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="btn sm primary" href="https://shell.cloud.google.com/" target="_blank" rel="noopener">Open Cloud Shell ↗</a>
              <button class="btn sm ghost" id="copyBootstrapBtn">Copy setup-online-ubuntu.sh</button>
            </div>
          </div>
        </div>

        <div class="card" style="border-color:rgba(52,211,153,0.45);background:linear-gradient(135deg,rgba(16,185,129,0.12),rgba(14,165,233,0.08),var(--bg-card));">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <span class="badge green" style="margin-bottom:6px;">NEW • Full Real Ubuntu XFCE Image Ready!</span>
              <h3 class="card-title" style="margin:0 0 5px;">📦 Custom Full OS Image (<code>ubuntu-os/Dockerfile</code>)</h3>
              <p class="card-sub" style="margin:0;">Asli <strong><code>lscr.io/linuxserver/webtop:ubuntu-xfce</code></strong> image preloaded with <strong>Docker, Terraform, kubectl, Helm, Azure CLI, Trivy, Python3, Git, SSH &amp; DNS tools</strong>! GitHub Actions workflow (<code>build-ubuntu-os.yml</code>) aapke local Docker ke bina online image build karke GHCR pe push kar deta hai.</p>
            </div>
            <button class="btn primary sm" id="connectLiveOsQuickBtn">🖥 Connect My Live OS URL</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
            <input type="url" id="liveOsUrlInput" placeholder="https://ubuntu.allauddinraza.qzz.io  (ya Codespaces :3000 URL)" value="${esc(state.profile.liveOsUrl || "")}" style="flex:1;min-width:240px;" />
            <button class="btn sm ghost" id="saveLiveOsUrlBtn">Save &amp; Embed Inside Desktop</button>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">1-Command Real Ubuntu Bootstrap Script (<code>scripts/setup-online-ubuntu.sh</code>)</h3>
          <p class="card-sub">Kisi bhi real online Ubuntu (Codespaces, Killercoda, WSL2, VPS) mein yeh ek command paste karke apna workspace instant ready karo:</p>
          <div class="code-box">sudo apt-get update -y && sudo apt-get install -y curl wget git jq tree htop net-tools dnsutils openssl && mkdir -p ~/devops-lab/{projects,scripts,k8s,terraform,backups}</div>
          <button class="btn sm ghost" style="margin-top:10px;" id="copyOneLinerBtn">Copy 1-Line Bootstrap Command</button>
        </div>
      </div>`;

    document.getElementById("launchUbDesktopBtn").onclick = openUbuntuDesktop;
    document.getElementById("connectLiveOsQuickBtn").onclick = () => {
      ubDeskApp = "liveos";
      document.getElementById("ubuntuDesktop").classList.remove("hidden");
      renderUbuntuDesktop();
    };
    document.getElementById("saveLiveOsUrlBtn").onclick = () => {
      const raw = document.getElementById("liveOsUrlInput").value.trim();
      if (raw && !/^https?:\/\//i.test(raw)) {
        toast("URL http:// ya https:// se start honi chahiye!");
        return;
      }
      state.profile.liveOsUrl = raw;
      saveState();
      toast(raw ? "Live OS URL saved! Opening Desktop..." : "Live OS URL cleared");
      if (raw) {
        ubDeskApp = "liveos";
        document.getElementById("ubuntuDesktop").classList.remove("hidden");
        renderUbuntuDesktop();
      }
    };
    document.getElementById("copyDevcontainerBtn").onclick = () => copyText("Repo contains .devcontainer/devcontainer.json (Ubuntu 24.04 + Docker + Azure CLI + Terraform + kubectl + Helm). Push to GitHub -> Code -> Codespaces -> Create!", "Copied Codespaces setup!");
    document.getElementById("copyBootstrapBtn").onclick = () => copyText("bash scripts/setup-online-ubuntu.sh", "Copied bootstrap command!");
    document.getElementById("copyOneLinerBtn").onclick = () => copyText("sudo apt-get update -y && sudo apt-get install -y curl wget git jq tree htop net-tools dnsutils openssl && mkdir -p ~/devops-lab/{projects,scripts,k8s,terraform,backups}", "Copied 1-line Ubuntu setup!");
  }

  function openUbuntuDesktop() {
    ubDeskApp = "terminal";
    document.getElementById("ubuntuDesktop").classList.remove("hidden");
    renderUbuntuDesktop();
  }

  function closeUbuntuDesktop() {
    document.getElementById("ubuntuDesktop").classList.add("hidden");
    if (ubClockHandle) { clearInterval(ubClockHandle); ubClockHandle = null; }
  }

  function renderUbuntuDesktop() {
    const desk = document.getElementById("ubuntuDesktop");
    const cwd = window.DevOpsTerminal.getCwdShort();
    desk.innerHTML = `
      <div class="ub-topbar">
        <div>Activities &nbsp;•&nbsp; Ubuntu 24.04 LTS (DevOpsHub WebOS)</div>
        <div id="ubClock">--:-- UTC</div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span>● Wired EU</span>
          <button class="btn sm danger" id="ubExitBtn" style="padding:2px 9px;font-size:11px;">Exit OS ✕</button>
        </div>
      </div>
      <div class="ub-workspace">
        <div class="ub-dock">
          <button class="ub-dock-btn ${ubDeskApp === "terminal" ? "active" : ""}" data-ub-app="terminal" title="Terminal (Ubuntu Shell)">$_</button>
          <button class="ub-dock-btn ${ubDeskApp === "files" ? "active" : ""}" data-ub-app="files" title="Files Explorer">📁</button>
          <button class="ub-dock-btn ${ubDeskApp === "liveos" ? "active" : ""}" data-ub-app="liveos" title="Full Real Ubuntu OS Image (Webtop)">🖥</button>
          <button class="ub-dock-btn ${ubDeskApp === "online" ? "active" : ""}" data-ub-app="online" title="Real Online Ubuntu VMs">🌐</button>
          <button class="ub-dock-btn" id="ubMentorShortcut" title="Ask Roman Urdu Mentor">✦</button>
        </div>
        <div class="ub-stage">
          <div class="ub-window" id="ubWin"></div>
        </div>
      </div>`;

    function updateClock() {
      const el = document.getElementById("ubClock");
      if (el) el.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Lisbon" }) + " Lisbon (WET)";
    }
    updateClock();
    if (ubClockHandle) clearInterval(ubClockHandle);
    ubClockHandle = setInterval(updateClock, 15000);

    document.getElementById("ubExitBtn").onclick = closeUbuntuDesktop;
    document.getElementById("ubMentorShortcut").onclick = () => { closeUbuntuDesktop(); openDrawer(); };
    desk.querySelectorAll("[data-ub-app]").forEach((b) => {
      b.onclick = () => { ubDeskApp = b.dataset.ubApp; renderUbuntuDesktop(); };
    });

    const win = document.getElementById("ubWin");
    if (ubDeskApp === "terminal") {
      win.innerHTML = `
        <div class="ub-win-bar">
          <div class="dots"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span style="margin-left:8px;">devops@ubuntu-24.04: ${esc(cwd)}</span></div>
          <button class="btn sm" id="ubTermClear" style="padding:2px 8px;font-size:11px;">Clear</button>
        </div>
        <div class="ub-win-body" style="background:#300a24;">
          <div class="terminal-out" id="ubTermOut" style="font-size:13px;"></div>
          <form class="terminal-in-row" id="ubTermForm" style="background:#210618;">
            <span class="t-prompt" style="color:#8ae234;" id="ubTermPrompt">devops@ubuntu:${esc(cwd)}$</span>
            <input type="text" id="ubTermIn" placeholder="Real stateful shell (apt, ls, mkdir, echo >, grep | awk, az, docker, kubectl, Tab)..." autocomplete="off" spellcheck="false" />
          </form>
        </div>`;
      const out = document.getElementById("ubTermOut");
      const paint = () => {
        out.innerHTML = terminalLines.map((l) => `<div class="${l.cls || ""}">${esc(l.text)}</div>`).join("");
        out.scrollTop = out.scrollHeight;
        const p = document.getElementById("ubTermPrompt");
        if (p) p.textContent = `devops@ubuntu:${window.DevOpsTerminal.getCwdShort()}$`;
      };
      paint();
      document.getElementById("ubTermClear").onclick = () => { terminalLines = []; paint(); };
      const inp = document.getElementById("ubTermIn");
      inp.focus();
      inp.onkeydown = (e) => {
        if (e.key === "Tab") { e.preventDefault(); inp.value = window.DevOpsTerminal.autocomplete(inp.value); }
        else if (e.key === "ArrowUp" && termHistory.length) { e.preventDefault(); termHistIdx = Math.min(termHistIdx + 1, termHistory.length - 1); inp.value = termHistory[termHistIdx]; }
        else if (e.key === "ArrowDown") { e.preventDefault(); termHistIdx = Math.max(termHistIdx - 1, -1); inp.value = termHistIdx >= 0 ? termHistory[termHistIdx] : ""; }
      };
      document.getElementById("ubTermForm").onsubmit = (e) => {
        e.preventDefault();
        const cmd = inp.value.trim();
        inp.value = "";
        if (!cmd) return;
        termHistory.unshift(cmd);
        termHistIdx = -1;
        terminalLines.push({ text: `devops@ubuntu:${window.DevOpsTerminal.getCwdShort()}$ ${cmd}`, cls: "t-cmd" });
        const res = window.DevOpsTerminal.runCommand(cmd);
        if (res.length === 1 && res[0].clear) terminalLines = [];
        else res.forEach((r) => terminalLines.push(r));
        paint();
      };
    } else if (ubDeskApp === "files") {
      const treeLines = window.DevOpsTerminal.runCommand("tree").map((l) => l.text).join("\n");
      win.innerHTML = `
        <div class="ub-win-bar"><span>📁 Files — ${esc(cwd)}</span><span class="badge green">Synced with Terminal</span></div>
        <div class="ub-win-body" style="padding:18px;background:#161622;">
          <p style="margin:0 0 12px;font-size:13px;color:var(--text-dim);">Live filesystem view (jo files aapne <code>mkdir</code>, <code>touch</code>, ya <code>echo &gt;</code> se banayi hain wo sab yahan real dikhti hain):</p>
          <div class="code-box" style="flex:1;font-size:13px;">${esc(treeLines)}</div>
        </div>`;
    } else if (ubDeskApp === "liveos") {
      const osUrl = (state.profile.liveOsUrl || "").trim();
      const safeUrl = /^https?:\/\//i.test(osUrl) ? osUrl : "";
      win.style.width = safeUrl ? "min(1240px, 100%)" : "min(960px, 100%)";
      win.innerHTML = `
        <div class="ub-win-bar">
          <span>🖥 Full Real Ubuntu XFCE OS Image (KasmVNC / Webtop)</span>
          <div style="display:flex;gap:6px;align-items:center;">
            ${safeUrl ? `<a class="btn sm ghost" href="${esc(safeUrl)}" target="_blank" rel="noopener" style="padding:2px 8px;font-size:11px;">Open Tab ↗</a>` : ""}
            ${safeUrl ? `<button class="btn sm danger" id="ubDisconnectOsBtn" style="padding:2px 8px;font-size:11px;">Change URL</button>` : ""}
          </div>
        </div>
        <div class="ub-win-body" style="background:#12101a;">
          ${safeUrl
            ? `<iframe src="${esc(safeUrl)}" title="Full Ubuntu DevOps OS" style="width:100%;height:100%;border:none;flex:1;" allow="fullscreen; clipboard-read; clipboard-write"></iframe>`
            : `<div style="padding:26px;display:flex;flex-direction:column;gap:14px;">
                <h3 style="margin:0;font-size:18px;color:#fff;">Apna Real Full Ubuntu Desktop Image Yahan Embed Karein!</h3>
                <p style="margin:0;font-size:13px;color:#cbd5e1;line-height:1.6;">Is repo ke <code>ubuntu-os/</code> folder mein poora <strong>real Ubuntu XFCE Desktop Docker image</strong> (Docker, Terraform, kubectl, Helm, Azure CLI, Trivy, Python3, Git ke sath) ready hai! Cloud VPS ya GitHub Codespaces pe chalao aur neeche URL paste karo:</p>
                <form id="ubOsConnectForm" style="display:flex;gap:8px;flex-wrap:wrap;">
                  <input type="url" id="ubOsUrlField" placeholder="https://ubuntu.allauddinraza.qzz.io  OR  http://localhost:3000" required style="flex:1;min-width:260px;" />
                  <button class="btn primary sm" type="submit">Connect Live OS →</button>
                </form>
                <div class="code-box" style="font-size:12px;"># On any cloud Ubuntu VPS with Docker:
cd ubuntu-os && cp .env.example .env && nano .env
docker compose up -d --build
# Open via Cloudflare Tunnel -> https://ubuntu.allauddinraza.qzz.io</div>
                <div style="font-size:12px;color:#94a3b8;">Ya agar abhi VPS nahi hai, to left dock ka <strong>🌐</strong> icon click karke <strong>Killercoda Real Ubuntu</strong> / <strong>WebVM GUI Desktop</strong> 1 click mein chalao!</div>
              </div>`}
        </div>`;
      const disc = document.getElementById("ubDisconnectOsBtn");
      if (disc) disc.onclick = () => { state.profile.liveOsUrl = ""; saveState(); renderUbuntuDesktop(); };
      const form = document.getElementById("ubOsConnectForm");
      if (form) form.onsubmit = (e) => {
        e.preventDefault();
        const u = document.getElementById("ubOsUrlField").value.trim();
        if (!/^https?:\/\//i.test(u)) { toast("Valid http:// or https:// URL enter karein!"); return; }
        state.profile.liveOsUrl = u;
        saveState();
        renderUbuntuDesktop();
      };
    } else {
      win.innerHTML = `
        <div class="ub-win-bar"><span>🌐 Launch Real Online Linux Kernel (100% Free Options)</span></div>
        <div class="ub-win-body" style="padding:20px;background:#161622;gap:12px;">
          <p style="margin:0;font-size:13px;color:var(--text-dim);">Real Ubuntu kernel + systemd + real Docker chahiye? Inmein se koi bhi 1 click mein naye tab mein boot karo:</p>
          <div class="grid-2">
            <a class="azure-btn" href="https://killercoda.com/playgrounds/scenario/ubuntu" target="_blank" rel="noopener"><strong style="color:#e95420;">🐧 Killercoda Real Ubuntu VM ↗</strong><span style="font-size:12px;color:var(--text-dim);">Zero login/card • Real Ubuntu in 10s</span></a>
            <a class="azure-btn" href="https://webvm.io/" target="_blank" rel="noopener"><strong style="color:var(--cyan);">⚡ WebVM (Real x86 Linux in Browser) ↗</strong><span style="font-size:12px;color:var(--text-dim);">Runs via WebAssembly (CheerpX)</span></a>
            <a class="azure-btn" href="https://webvm.io/alpine.html" target="_blank" rel="noopener"><strong style="color:var(--violet);">🖥 WebVM Graphical Desktop ↗</strong><span style="font-size:12px;color:var(--text-dim);">Alpine Xorg/i3 GUI right in browser</span></a>
            <a class="azure-btn" href="https://github.com/features/codespaces" target="_blank" rel="noopener"><strong style="color:var(--green);">☁ GitHub Codespaces (Ubuntu 24.04) ↗</strong><span style="font-size:12px;color:var(--text-dim);">Persistent online OS with our .devcontainer!</span></a>
          </div>
        </div>`;
    }
  }

  // ---------- CLOUD & CI/CD STUDIO (GITHUB ACTIONS + AZURE PORTAL + UBUNTU) ----------
  const pipePresets = {
    "ci-azure": {
      name: "CI/CD: Test → Trivy → Build → Deploy Azure",
      file: ".github/workflows/azure-deploy.yml",
      steps: [
        { name: "actions/checkout@v4", log: "Cloning repo devops-portfolio (branch: main, sha: a4f91c2)..." },
        { name: "Run Unit Tests & Lint", log: "Running pytest / html validation... 16/16 checks passed!" },
        { name: "Build Multi-Stage Docker Image", log: "docker build -t acrdevopseu01.azurecr.io/app:a4f91c2 . (82.4 MB, non-root)" },
        { name: "Trivy Security Scan", log: "Scanning image... CRITICAL: 0, HIGH: 0 (PASS)" },
        { name: "Azure OIDC Login (Zero Secrets)", log: "Federated token verified for westeurope / rg-devops-eu!" },
        { name: "Push ACR & Deploy Live Domain", log: "Image pushed & rolled out -> https://" + "devops.qzz.io" + " (200 OK)" }
      ]
    },
    "tf-plan": {
      name: "IaC: Terraform Fmt → Validate → Plan → Apply",
      file: ".github/workflows/terraform.yml",
      steps: [
        { name: "Checkout & Setup Terraform 1.9", log: "Installed hashicorp/terraform v1.9.8 on ubuntu-latest." },
        { name: "terraform fmt -check && validate", log: "Configuration valid! Zero formatting drift." },
        { name: "terraform plan (West Europe)", log: "Plan: 2 to add, 1 to change, 0 to destroy." },
        { name: "Manual Approval Gate (prod)", log: "Approved by reviewer (EU production safety rule)." },
        { name: "terraform apply tfplan", log: "Apply complete! Resources provisioned with remote state lock." }
      ]
    },
    "fail-debug": {
      name: "Debug Drill: Broken Pipeline (Trivy CVE Block!)",
      file: ".github/workflows/broken-ci.yml",
      failAt: 3,
      steps: [
        { name: "actions/checkout@v4", log: "Checked out feat/legacy-base." },
        { name: "Run Unit Tests", log: "Tests passed." },
        { name: "Build Docker Image (node:latest!)", log: "WARNING: Unpinned :latest tag detected (1.1 GB image!)." },
        { name: "Trivy Security Gate (--exit-code 1)", log: "ERROR: 3 CRITICAL CVEs found in node:latest! Pipeline BLOCKED deploy! FIX: Switch to node:20-alpine + multi-stage build." }
      ]
    }
  };

  function renderStudio() {
    document.getElementById("view-studio").innerHTML = `
      <div class="tab-bar">
        <button class="tab-btn ${studioTab === "gha" ? "active" : ""}" data-st-tab="gha">▶ GitHub Actions Live Runner</button>
        <button class="tab-btn ${studioTab === "azure" ? "active" : ""}" data-st-tab="azure">☁ Azure Portal Simulator (${(state.azureResources || []).length})</button>
        <button class="tab-btn ${studioTab === "ubuntu" ? "active" : ""}" data-st-tab="ubuntu">🐧 Ubuntu 24.04 Live Setup</button>
        <button class="tab-btn ${studioTab === "sysdesign" ? "active" : ""}" data-st-tab="sysdesign">🏗 System Design Flow</button>
        <button class="tab-btn ${studioTab === "finops" ? "active" : ""}" data-st-tab="finops">💰 FinOps Cost Calc</button>
      </div>
      <div id="studioBody"></div>`;

    document.querySelectorAll("[data-st-tab]").forEach((b) => {
      b.onclick = () => { studioTab = b.dataset.stTab; renderStudio(); };
    });

    if (studioTab === "gha") renderGhaRunner();
    else if (studioTab === "azure") renderAzurePortal();
    else if (studioTab === "ubuntu") renderUbuntuPanel();
    else if (studioTab === "sysdesign") renderSystemDesign();
    else renderFinOpsCalc();
  }

  function renderSystemDesign() {
    const nodes = [
      { id: "user", label: "Users (EU)", role: "Browsers/mobile apps sending HTTPS requests across Portugal & Europe.", fails: "Slow TLS handshake, bad DNS cache, ISP timeouts.", cmd: "dig devops.qzz.io" },
      { id: "cloudflare", label: "Cloudflare Edge", role: "Anycast DNS, Universal SSL/TLS, CDN caching, DDoS & WAF protection.", fails: "Wrong NS delegation, expired SSL mode mismatch (525/526).", cmd: "dig ns devops.qzz.io" },
      { id: "ingress", label: "Nginx / Ingress", role: "Reverse proxy & TLS termination routing hostnames to backend Services.", fails: "502 Bad Gateway (upstream down/wrong port), 504 Timeout.", cmd: "systemctl status nginx" },
      { id: "k8s", label: "K8s API Pods", role: "Stateless replicas (2+ HA) with readiness/liveness probes & HPA autoscaling.", fails: "CrashLoopBackOff, OOMKilled (Exit 137), missing Secret.", cmd: "kubectl get pods" },
      { id: "db", label: "Managed DB + Redis", role: "Private-subnet PostgreSQL (backups + read replica) + Redis hot cache.", fails: "Connection pool exhausted, disk 92%+ full, wrong firewall SG/NSG.", cmd: "df -h" },
      { id: "obs", label: "Prom + Grafana + Loki", role: "Metrics, dashboards, centralized GDPR-safe JSON logs, SLO alerts.", fails: "Alert fatigue, scrape target down, missing runbook links.", cmd: "cat logs/access.log | grep 502 | awk '{print $1}' | sort | uniq -c | sort -rn" }
    ];
    const cur = nodes.find((n) => n.id === activeSysNode) || nodes[0];
    document.getElementById("studioBody").innerHTML = `
      <div class="stack">
        <div class="card" style="border-color:var(--border-strong);">
          <h3 class="card-title">🏗 Interactive EU Production Request Flow</h3>
          <p class="card-sub">Kisi bhi box pe click karo — us layer ka role, common production outage, aur exact debug command foran dekho!</p>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:16px;border-radius:12px;background:#070b14;border:1px solid var(--border);">
            ${nodes.map((n, i) => `
              <button class="btn sm ${n.id === cur.id ? "primary" : "ghost"}" data-sys-node="${n.id}">${esc(n.label)}</button>
              ${i < nodes.length - 1 ? `<span style="color:var(--green);font-weight:800;">→</span>` : ""}`).join("")}
          </div>
        </div>
        <div class="card">
          <span class="badge green" style="margin-bottom:8px;">Selected Layer</span>
          <h3 class="card-title" style="font-size:19px;">${esc(cur.label)}</h3>
          <p style="font-size:13.5px;line-height:1.6;margin:6px 0 12px;"><strong>Role:</strong> ${esc(cur.role)}</p>
          <div style="padding:11px 13px;border-radius:9px;background:var(--red-soft);color:var(--red);font-size:13px;margin-bottom:12px;">
            <strong>Common Outages:</strong> ${esc(cur.fails)}
          </div>
          <div class="code-box" style="margin-bottom:10px;">${esc(cur.cmd)}</div>
          <button class="btn sm primary" id="sysRunCmdBtn">$_ Run Debug Command in Terminal</button>
        </div>
      </div>`;
    document.querySelectorAll("[data-sys-node]").forEach((b) => {
      b.onclick = () => { activeSysNode = b.dataset.sysNode; renderSystemDesign(); };
    });
    document.getElementById("sysRunCmdBtn").onclick = () => {
      labsTab = "terminal";
      terminalLines.push({ text: `devops@hub:${window.DevOpsTerminal.getCwdShort()}$ ${cur.cmd}`, cls: "t-cmd" });
      window.DevOpsTerminal.runCommand(cur.cmd).forEach((r) => terminalLines.push(r));
      switchView("labs");
    };
  }

  function renderFinOpsCalc() {
    const tierRates = { b1s: { label: "Free / B1s (1 vCPU, 1GB)", eur: 9 }, small: { label: "Small (2 vCPU, 4GB)", eur: 32 }, med: { label: "Medium (4 vCPU, 8GB)", eur: 68 } };
    const f = finopsState;
    const compute = f.nodes * tierRates[f.tier].eur;
    const storage = Math.round(f.storageGb * 0.09);
    const dbCost = f.db ? (f.env === "prod" ? 55 : 18) : 0;
    const lbCost = f.env === "prod" ? 18 : 0;
    const total = compute + storage + dbCost + lbCost;
    const savedAuto = f.env === "dev" ? Math.round(compute * 0.55) : Math.round(total * 0.25);

    document.getElementById("studioBody").innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">💰 EU Cloud FinOps Estimator (West Europe)</h3>
          <p class="card-sub">Rough monthly EUR tier estimates for interviews &amp; freelance quotes (verify exact live pricing on Azure/AWS calculators!).</p>
          <div class="stack" style="gap:12px;">
            <div>
              <label style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;"><span>VM / K8s Node Count</span><strong>${f.nodes}</strong></label>
              <input type="range" id="foNodes" min="1" max="8" value="${f.nodes}" style="width:100%;" />
            </div>
            <div>
              <label style="display:block;font-size:12.5px;margin-bottom:4px;">Instance Tier</label>
              <select id="foTier" style="width:100%;">
                ${Object.entries(tierRates).map(([k, v]) => `<option value="${k}" ${f.tier === k ? "selected" : ""}>${v.label} (~€${v.eur}/mo)</option>`).join("")}
              </select>
            </div>
            <div>
              <label style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;"><span>Storage (GB)</span><strong>${f.storageGb} GB</strong></label>
              <input type="range" id="foStorage" min="10" max="500" step="10" value="${f.storageGb}" style="width:100%;" />
            </div>
            <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px;">
              <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="foDb" ${f.db ? "checked" : ""} /> Managed Postgres DB</label>
              <select id="foEnv">
                <option value="dev" ${f.env === "dev" ? "selected" : ""}>Dev / Staging</option>
                <option value="prod" ${f.env === "prod" ? "selected" : ""}>Prod (Multi-AZ LB)</option>
              </select>
            </div>
          </div>
        </div>
        <div class="card">
          <h3 class="card-title">Estimated Monthly Breakdown</h3>
          <div style="font-size:38px;font-weight:800;font-family:var(--font-mono);color:var(--cyan);margin:6px 0;">~€${total}<span style="font-size:14px;color:var(--text-dim);"> / month</span></div>
          <div style="font-size:12.5px;color:var(--green);margin-bottom:14px;">💡 Optimization potential: save ~€${savedAuto}/mo!</div>
          <div class="mission-step"><span>•</span><span>Compute (${f.nodes}x): <strong>€${compute}</strong></span></div>
          <div class="mission-step"><span>•</span><span>Storage (${f.storageGb}GB): <strong>€${storage}</strong></span></div>
          <div class="mission-step"><span>•</span><span>Managed DB: <strong>€${dbCost}</strong> | LB/HA: <strong>€${lbCost}</strong></span></div>
          <div class="msg-tip" style="margin-top:12px;">
            <strong>4 EU Cost-Cutting Answers for Interviews:</strong><br/>
            1) Auto-stop dev VMs nights/weekends (~55% saved)<br/>
            2) Right-size pods using actual CPU/RAM metrics<br/>
            3) Reserved/Savings Plans for steady prod<br/>
            4) Lifecycle policies to move old logs to Archive/Cool tier
          </div>
        </div>
      </div>`;
    document.getElementById("foNodes").oninput = (e) => { f.nodes = Number(e.target.value); renderFinOpsCalc(); };
    document.getElementById("foTier").onchange = (e) => { f.tier = e.target.value; renderFinOpsCalc(); };
    document.getElementById("foStorage").oninput = (e) => { f.storageGb = Number(e.target.value); renderFinOpsCalc(); };
    document.getElementById("foDb").onchange = (e) => { f.db = e.target.checked; renderFinOpsCalc(); };
    document.getElementById("foEnv").onchange = (e) => { f.env = e.target.value; renderFinOpsCalc(); };
  }

  function renderGhaRunner() {
    const preset = pipePresets[activePipePreset];
    if (!pipeState.steps.length) {
      pipeState.steps = preset.steps.map((s) => ({ ...s, status: "idle", time: "--" }));
    }

    document.getElementById("studioBody").innerHTML = `
      <div class="filter-row">
        ${Object.entries(pipePresets).map(([k, p]) => `<button class="chip ${activePipePreset === k ? "active" : ""}" data-pipe="${k}">${esc(p.name)}</button>`).join("")}
      </div>
      <div class="grid-2">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 class="card-title" style="margin:0;">${esc(preset.name)}</h3>
              <div style="font-size:11.5px;color:var(--text-dim);font-family:var(--font-mono);">${esc(preset.file)} • runner: ubuntu-latest</div>
            </div>
            <button class="btn primary sm" id="runPipeBtn" ${pipeState.running ? "disabled" : ""}>${pipeState.running ? "Running..." : "▶ Run Workflow"}</button>
          </div>
          <div id="pipeStepsWrap">
            ${pipeState.steps.map((s, i) => `
              <div class="pipe-step ${s.status}">
                <span><strong>${s.status === "pass" ? "✓" : s.status === "fail" ? "✕" : s.status === "running" ? "◔" : "○"}</strong> ${i + 1}. ${esc(s.name)}</span>
                <span style="font-family:var(--font-mono);font-size:11.5px;">${esc(s.time)}</span>
              </div>`).join("")}
          </div>
        </div>
        <div class="card" style="display:flex;flex-direction:column;">
          <h3 class="card-title">Live Runner Console Logs</h3>
          <div class="code-box" id="pipeLogBox" style="flex:1;min-height:290px;max-height:360px;overflow-y:auto;">${esc(pipeState.logs.join("\n"))}</div>
          <div style="margin-top:10px;font-size:12px;color:var(--text-dim);">
            💡 Debug drill try karo: <strong>Break &amp; Debug Failure</strong> run karke dekho ke Trivy vulnerable image ko production mein jaane se kaise rokta hai!
          </div>
        </div>
      </div>`;

    document.querySelectorAll("[data-pipe]").forEach((b) => {
      b.onclick = () => {
        if (pipeState.running) return;
        activePipePreset = b.dataset.pipe;
        pipeState = { running: false, steps: [], logs: [`Loaded ${pipePresets[activePipePreset].file} — click '▶ Run Workflow'!`] };
        renderGhaRunner();
      };
    });

    document.getElementById("runPipeBtn").onclick = () => {
      if (pipeState.running) return;
      const p = pipePresets[activePipePreset];
      pipeState = {
        running: true,
        steps: p.steps.map((s) => ({ ...s, status: "idle", time: "--" })),
        logs: [`[runner] Starting job on ubuntu-latest (${p.file})...`]
      };
      renderGhaRunner();

      let i = 0;
      const tick = () => {
        if (i >= p.steps.length) {
          pipeState.running = false;
          pipeState.logs.push("[runner] 🎉 Workflow SUCCEEDED! Artifact deployed cleanly.");
          state.bonusXP = (state.bonusXP || 0) + 20;
          saveState();
          toast("Workflow Passed! +20 XP");
          if (currentView === "studio" && studioTab === "gha") renderGhaRunner();
          return;
        }
        pipeState.steps[i].status = "running";
        pipeState.steps[i].time = "...";
        if (currentView === "studio" && studioTab === "gha") renderGhaRunner();
        setTimeout(() => {
          const isFail = p.failAt !== undefined && i === p.failAt;
          pipeState.steps[i].status = isFail ? "fail" : "pass";
          pipeState.steps[i].time = `${(0.8 + Math.random() * 2.4).toFixed(1)}s`;
          pipeState.logs.push(`[step ${i + 1}] ${p.steps[i].log}`);
          if (isFail) {
            pipeState.running = false;
            pipeState.logs.push("[runner] ✕ Workflow FAILED (exit code 1). Production protected!");
            toast("Pipeline blocked by security gate — inspect log!");
            if (currentView === "studio" && studioTab === "gha") renderGhaRunner();
            return;
          }
          i++;
          tick();
        }, 650);
      };
      tick();
    };
  }

  function renderAzurePortal() {
    const templates = [
      { type: "Ubuntu 24.04 VM", name: "vm-web-01", sku: "Standard_B1s (Free Tier)", cmd: "az vm create -g rg-devops-eu -n vm-web-01 --image Ubuntu2404 --admin-username devops --generate-ssh-keys" },
      { type: "VNet + NSG", name: "vnet-prod-eu", sku: "10.0.0.0/16 (443 Only)", cmd: "az network vnet create -g rg-devops-eu -n vnet-prod-eu --address-prefix 10.0.0.0/16" },
      { type: "Storage Account", name: "stdevopseu01", sku: "Standard_LRS (Encrypted)", cmd: "az storage account create -g rg-devops-eu -n stdevopseu01 -l westeurope --sku Standard_LRS" },
      { type: "Key Vault", name: "kv-devops-eu", sku: "Standard (RBAC)", cmd: "az keyvault create -g rg-devops-eu -n kv-devops-eu -l westeurope" },
      { type: "Container Registry", name: "acrdevopseu01", sku: "Basic Private ACR", cmd: "az acr create -g rg-devops-eu -n acrdevopseu01 --sku Basic" },
      { type: "AKS Cluster", name: "aks-prod-eu", sku: "2 Nodes • West Europe", cmd: "az aks get-credentials -g rg-devops-eu -n aks-prod-eu" },
      { type: "Budget Alert", name: "budget-5eur", sku: "$5/mo Cost Guardrail", cmd: "az account show" }
    ];
    const resources = state.azureResources || [];

    document.getElementById("studioBody").innerHTML = `
      <div class="stack">
        <div class="card" style="border-color:rgba(56,189,248,0.35);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <h3 class="card-title" style="margin:0;">☁ Microsoft Azure Portal Simulator — Region: <span class="badge">West Europe (EU)</span></h3>
              <p class="card-sub" style="margin:4px 0 0;">Resource create karne par asli synced <strong>Azure CLI (<code>az</code>)</strong> command bhi execute/copy kar sakte ho!</p>
            </div>
            <span class="badge green">${resources.length} Active Resources</span>
          </div>
          <div class="grid-4" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));">
            ${templates.map((t, i) => `
              <button class="azure-btn" data-az-add="${i}">
                <strong style="color:var(--cyan);font-size:13px;">+ ${esc(t.type)}</strong>
                <span style="font-size:11.5px;color:var(--text-dim);">${esc(t.name)} • ${esc(t.sku)}</span>
              </button>`).join("")}
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">Active Subscription Resources (rg-devops-eu)</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Resource</th><th>Type</th><th>Region</th><th>SKU / Spec</th><th>Synced Azure CLI</th><th></th></tr></thead>
              <tbody>
                ${resources.map((r) => `
                  <tr>
                    <td><strong>${esc(r.name)}</strong></td>
                    <td><span class="badge">${esc(r.type)}</span></td>
                    <td>${esc(r.region)}</td>
                    <td style="font-size:12px;color:var(--text-dim);">${esc(r.sku)}</td>
                    <td><button class="btn sm ghost az-run-cli" data-cmd="${esc(r.cmd)}">$_ Run az CLI</button></td>
                    <td><button class="btn sm danger az-del-res" data-id="${esc(r.id)}">✕</button></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    document.querySelectorAll("[data-az-add]").forEach((b) => {
      b.onclick = () => {
        const t = templates[Number(b.dataset.azAdd)];
        state.azureResources = state.azureResources || [];
        state.azureResources.push({
          id: "az-" + Date.now(),
          type: t.type,
          name: t.name + "-" + (state.azureResources.length + 1),
          region: "West Europe",
          sku: t.sku,
          status: "Active",
          cmd: t.cmd
        });
        saveState();
        toast(`Provisioned ${t.type} in West Europe!`);
        renderStudio();
      };
    });
    document.querySelectorAll(".az-run-cli").forEach((b) => {
      b.onclick = () => {
        const cmd = b.dataset.cmd;
        labsTab = "terminal";
        terminalLines.push({ text: `devops@hub:${window.DevOpsTerminal.getCwdShort()}$ ${cmd}`, cls: "t-cmd" });
        window.DevOpsTerminal.runCommand(cmd).forEach((r) => terminalLines.push(r));
        switchView("labs");
        toast(`Ran Azure CLI: ${cmd.slice(0, 32)}...`);
      };
    });
    document.querySelectorAll(".az-del-res").forEach((b) => {
      b.onclick = () => {
        state.azureResources = (state.azureResources || []).filter((x) => x.id !== b.dataset.id);
        saveState();
        renderStudio();
      };
    });
  }

  function renderUbuntuPanel() {
    const quick = [
      ["apt update", "Ubuntu 24.04 package index refresh karo"],
      ["apt install -y nginx docker.io", "Nginx aur Docker install karo"],
      ["systemctl status nginx", "Service running verify karo"],
      ["ufw allow 443/tcp", "HTTPS firewall rule add karo"],
      ["df -h && free -h", "Disk aur RAM check karo"],
      ["az login", "Azure CLI sandbox session connect karo"]
    ];
    document.getElementById("studioBody").innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">🐧 Ubuntu 24.04 Live CLI Quick Actions</h3>
          <p class="card-sub">Click karo aur seedha Live Linux Sandbox mein execute karo:</p>
          <div class="stack" style="gap:8px;">
            ${quick.map(([cmd, desc]) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:9px;border:1px solid var(--border);background:var(--bg-input);">
                <div>
                  <code style="color:var(--cyan);font-size:12px;">${esc(cmd)}</code>
                  <div style="font-size:11.5px;color:var(--text-dim);margin-top:2px;">${esc(desc)}</div>
                </div>
                <button class="btn sm ghost ub-run-btn" data-cmd="${esc(cmd)}">$_ Run</button>
              </div>`).join("")}
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">Real Linux Kernel Companion (Optional Free Setup)</h3>
          <p class="card-sub">Ye web sandbox daily commands, pipes, permissions, <code>apt</code>, aur <code>az</code> practice ke liye zero-setup best hai. Jab real kernel pe real Docker containers bhi chalane hon:</p>
          <div class="code-box"># Windows 10/11 — Real Ubuntu 24.04 in 1 command:
wsl --install -d Ubuntu

# OR Zero-Install Cloud Ubuntu (Free Hours):
GitHub Repo -> Code -> Codespaces -> New Codespace</div>
          <p style="font-size:12.5px;color:var(--text-dim);margin-top:10px;">Dono options bilkul free hain aur Portugal/EU interviews ke real production workflows se 100% match karte hain.</p>
        </div>
      </div>`;

    document.querySelectorAll(".ub-run-btn").forEach((b) => {
      b.onclick = () => {
        const cmd = b.dataset.cmd;
        labsTab = "terminal";
        terminalLines.push({ text: `devops@hub:${window.DevOpsTerminal.getCwdShort()}$ ${cmd}`, cls: "t-cmd" });
        window.DevOpsTerminal.runCommand(cmd).forEach((r) => terminalLines.push(r));
        switchView("labs");
      };
    });
  }

  // ---------- 56 DAILY PROJECTS (WEEK 5 - WEEK 12) ----------
  function renderProjects() {
    const all = D.projects || [];
    const doneIds = state.completedProjects || [];
    const filtered = all.filter((p) => {
      if (projFilter.week !== "all" && String(p.week) !== projFilter.week) return false;
      if (projFilter.diff !== "all" && p.difficulty !== projFilter.diff) return false;
      const isDone = doneIds.includes(p.day);
      if (projFilter.status === "done" && !isDone) return false;
      if (projFilter.status === "pending" && isDone) return false;
      return true;
    });

    document.getElementById("view-projects").innerHTML = `
      <div class="stack">
        <div class="card" style="background:linear-gradient(135deg,rgba(14,165,233,0.12),rgba(16,185,129,0.08),var(--bg-card));border-color:var(--border-strong);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <h3 class="card-title" style="font-size:18px;">Month 2 (Week 5) → Month 3 (Week 12): Daily 1 Real Project!</h3>
              <p class="card-sub" style="margin:4px 0 0;">56 progressive DevOps projects — har project ke sath live command, XP, aur <strong>Portugal CV-ready bullet</strong>!</p>
            </div>
            <span class="badge green" style="font-size:13px;padding:6px 12px;">${doneIds.length}/${all.length} Completed</span>
          </div>
        </div>

        <div class="filter-row">
          <button class="chip ${projFilter.week === "all" ? "active" : ""}" data-pw="all">All Weeks</button>
          ${[5,6,7,8,9,10,11,12].map((w) => `<button class="chip ${projFilter.week === String(w) ? "active" : ""}" data-pw="${w}">W${w}</button>`).join("")}
          <span style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap;">
            ${["all","Basic","Intermediate","Pro","Enterprise"].map((d) => `<button class="chip ${projFilter.diff === d ? "active" : ""}" data-pd="${d}">${d === "all" ? "All Levels" : d}</button>`).join("")}
          </span>
        </div>

        <div class="grid-2">
          ${filtered.map((p) => {
            const ok = doneIds.includes(p.day);
            const badgeCls = p.difficulty === "Enterprise" ? "green" : p.difficulty === "Pro" ? "amber" : p.difficulty === "Intermediate" ? "violet" : "";
            return `
              <div class="card" style="${ok ? "border-color:rgba(52,211,153,0.45);" : ""}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
                  <span class="badge">W${p.week} • Day ${p.day}</span>
                  <div style="display:flex;gap:6px;">
                    <span class="badge ${badgeCls}">${esc(p.difficulty)}</span>
                    <span class="badge amber">+${p.xp} XP</span>
                  </div>
                </div>
                <h3 class="card-title" style="font-size:15px;">${esc(p.title)}</h3>
                <div style="font-size:11.5px;color:var(--cyan);font-weight:600;margin-bottom:6px;">${esc(p.stack)}</div>
                <p style="font-size:13px;color:var(--text-dim);margin:0 0 10px;line-height:1.5;">${formatRichText(p.goal)}</p>
                <div class="code-box" style="font-size:11.5px;margin-bottom:10px;">${esc(p.cmd)}</div>
                <div style="font-size:11.5px;color:var(--green);background:var(--green-soft);padding:8px 10px;border-radius:8px;margin-bottom:10px;">
                  <strong>CV Bullet:</strong> ${esc(p.cvBullet)}
                </div>
                <div style="display:flex;gap:7px;flex-wrap:wrap;justify-content:space-between;">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <button class="btn sm ghost proj-run-btn" data-cmd="${esc(p.cmd.split('\n')[0])}">$_ Run Cmd</button>
                    <button class="btn sm proj-cv-btn" data-cv="${esc(p.cvBullet)}">Copy CV Bullet</button>
                  </div>
                  <button class="btn sm ${ok ? "success" : "primary"} proj-toggle-btn" data-day="${p.day}">${ok ? "✓ Done" : "Mark Complete"}</button>
                </div>
              </div>`;
          }).join("")}
        </div>
      </div>`;

    document.querySelectorAll("[data-pw]").forEach((b) => { b.onclick = () => { projFilter.week = b.dataset.pw; renderProjects(); }; });
    document.querySelectorAll("[data-pd]").forEach((b) => { b.onclick = () => { projFilter.diff = b.dataset.pd; renderProjects(); }; });
    document.querySelectorAll(".proj-cv-btn").forEach((b) => { b.onclick = () => copyText(b.dataset.cv, "CV bullet copied!"); });
    document.querySelectorAll(".proj-run-btn").forEach((b) => {
      b.onclick = () => {
        const cmd = b.dataset.cmd;
        labsTab = "terminal";
        terminalLines.push({ text: `devops@hub:${window.DevOpsTerminal.getCwdShort()}$ ${cmd}`, cls: "t-cmd" });
        window.DevOpsTerminal.runCommand(cmd).forEach((r) => terminalLines.push(r));
        switchView("labs");
      };
    });
    document.querySelectorAll(".proj-toggle-btn").forEach((b) => {
      b.onclick = () => {
        const day = Number(b.dataset.day);
        state.completedProjects = state.completedProjects || [];
        if (state.completedProjects.includes(day)) {
          state.completedProjects = state.completedProjects.filter((x) => x !== day);
        } else {
          state.completedProjects.push(day);
          touchStreak();
          toast(`Project Day ${day} completed! XP awarded 🚀`);
        }
        saveState();
        renderProjects();
      };
    });
  }

  // ---------- CERTIFICATIONS & WEEK-1 JOB LAUNCH ----------
  function renderCerts() {
    const certs = D.certifications || [];
    const checked = state.certChecked || [];
    const w1Checked = state.week1JobsChecked || [];
    const xp = calcXP();
    const doneDays = state.completedDays.length;
    const doneProjs = (state.completedProjects || []).length;

    document.getElementById("view-certs").innerHTML = `
      <div class="stack">
        <div class="card" style="border-color:rgba(251,191,36,0.45);background:var(--amber-soft);">
          <strong style="color:var(--amber);">Honest Certification Reality Check:</strong>
          <div style="font-size:13px;color:var(--text);margin-top:4px;line-height:1.5;">
            Official vendor certificates (<strong>Microsoft AZ-900/AZ-104/AZ-400</strong>, <strong>HashiCorp Terraform</strong>, <strong>CNCF CKA</strong>) sirf official proctored exam pass karne se milte hain — koi private website unka asli certificate issue nahi kar sakti. Ye tracker aapko <strong>100% exam-ready</strong> banata hai, aur Portugal jaane se pehle <strong>AZ-900 + Terraform Associate</strong> (aur bonus <strong>AZ-104 / CKA</strong>) sabse zyada ROI dete hain!
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 class="card-title">🚀 Week-1 Job-Launch Checklist (${w1Checked.length}/${D.week1JobChecklist.length})</h3>
            <p class="card-sub">Job guarantee koi website nahi de sakti, lekin Week 1 se hi yeh habits aapki visibility aur interview speed 5x barha dengi!</p>
            ${D.week1JobChecklist.map((item) => `
              <label class="check-item">
                <input type="checkbox" data-w1j="${item.id}" ${w1Checked.includes(item.id) ? "checked" : ""} />
                <span>${formatRichText(item.text)}</span>
              </label>`).join("")}
          </div>

          <div class="milestone-cert">
            <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:var(--amber);font-weight:700;margin-bottom:8px;">Self-Tracked Training Milestone Card</div>
            <div style="font-size:24px;font-weight:800;margin-bottom:4px;">${esc(state.profile.name || "DevOps Engineer")}</div>
            <div style="font-size:12.5px;color:var(--cyan);font-family:var(--font-mono);margin-bottom:14px;">${esc(state.profile.domain || "yourname.qzz.io")}</div>
            <div style="display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-bottom:14px;">
              <div><div style="font-size:20px;font-weight:800;color:var(--green);">${doneDays}/84</div><div style="font-size:11px;color:var(--text-dim);">Roadmap Days</div></div>
              <div><div style="font-size:20px;font-weight:800;color:var(--cyan);">${doneProjs}/56</div><div style="font-size:11px;color:var(--text-dim);">Daily Projects</div></div>
              <div><div style="font-size:20px;font-weight:800;color:var(--violet);">${xp}</div><div style="font-size:11px;color:var(--text-dim);">Practice XP</div></div>
            </div>
            <div style="font-size:11px;color:var(--text-faint);margin-bottom:12px;">Not an accredited vendor certificate — personal 12-week progress showcase.</div>
            <button class="btn sm ghost" id="printMilestoneBtn">Print / Save Milestone Card</button>
          </div>
        </div>

        <div class="grid-2">
          ${certs.map((c) => {
            const doneCount = c.topics.filter((t) => checked.includes(t.id)).length;
            const pct = Math.round((doneCount / c.topics.length) * 100);
            return `
              <div class="card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                  <span class="badge">${esc(c.code)} • ${esc(c.provider)}</span>
                  <span class="badge green">${pct}% Ready</span>
                </div>
                <h3 class="card-title">${esc(c.name)}</h3>
                <div style="font-size:12px;color:var(--amber);font-weight:600;margin-bottom:4px;">${esc(c.priority)}</div>
                <div style="font-size:12px;color:var(--text-dim);margin-bottom:10px;">Portugal/EU Demand: ${esc(c.euDemand)}</div>
                <div class="progress-track" style="margin-bottom:12px;"><div class="progress-fill" style="width:${pct}%"></div></div>
                ${c.topics.map((t) => `
                  <label class="check-item" style="padding:8px 10px;">
                    <input type="checkbox" data-cert-t="${t.id}" ${checked.includes(t.id) ? "checked" : ""} />
                    <span style="font-size:12.5px;">${esc(t.text)}</span>
                  </label>`).join("")}
                <a class="btn sm ghost" href="${esc(c.url)}" target="_blank" rel="noopener" style="margin-top:8px;">Official Exam Guide ↗</a>
              </div>`;
          }).join("")}
        </div>
      </div>`;

    document.getElementById("printMilestoneBtn").onclick = () => window.print();
    document.querySelectorAll("[data-w1j]").forEach((cb) => {
      cb.onchange = () => {
        state.week1JobsChecked = state.week1JobsChecked || [];
        if (cb.checked && !state.week1JobsChecked.includes(cb.dataset.w1j)) state.week1JobsChecked.push(cb.dataset.w1j);
        else state.week1JobsChecked = state.week1JobsChecked.filter((x) => x !== cb.dataset.w1j);
        saveState();
        renderCerts();
      };
    });
    document.querySelectorAll("[data-cert-t]").forEach((cb) => {
      cb.onchange = () => {
        state.certChecked = state.certChecked || [];
        if (cb.checked && !state.certChecked.includes(cb.dataset.certT)) state.certChecked.push(cb.dataset.certT);
        else state.certChecked = state.certChecked.filter((x) => x !== cb.dataset.certT);
        saveState();
        renderCerts();
      };
    });
  }

  // ---------- QUIZ, INCIDENT ARENA & TIMED MOCK INTERVIEW ----------
  function renderArena() {
    const mockList = D.mockInterviews || [];
    const confCount = mockList.filter((m) => state.mockRatings?.[m.id] === "confident").length;
    document.getElementById("view-arena").innerHTML = `
      <div class="tab-bar">
        <button class="tab-btn ${arenaTab === "quiz" ? "active" : ""}" data-arena-tab="quiz">DevOps Quiz Bank (${Object.keys(state.quizAnswers).length}/${D.quizzes.length})</button>
        <button class="tab-btn ${arenaTab === "incidents" ? "active" : ""}" data-arena-tab="incidents">🔥 Production Incident Drills (${D.incidents.length})</button>
        <button class="tab-btn ${arenaTab === "mock" ? "active" : ""}" data-arena-tab="mock">🎤 Mock Interview Timer (${confCount}/${mockList.length})</button>
      </div>
      <div id="arenaBody"></div>`;

    document.querySelectorAll("[data-arena-tab]").forEach((b) => {
      b.onclick = () => {
        if (mockInterval) { clearInterval(mockInterval); mockInterval = null; }
        arenaTab = b.dataset.arenaTab;
        renderArena();
      };
    });

    if (arenaTab === "quiz") renderQuizBank();
    else if (arenaTab === "incidents") renderIncidents();
    else renderMockInterview();
  }

  function renderMockInterview() {
    const list = D.mockInterviews || [];
    if (!list.length) return;
    if (mockIdx >= list.length) mockIdx = 0;
    const m = list[mockIdx];
    const rating = state.mockRatings?.[m.id];
    const mm = String(Math.floor(mockRemaining / 60)).padStart(2, "0");
    const ss = String(mockRemaining % 60).padStart(2, "0");
    const practiceQueue = list.filter((x) => state.mockRatings?.[x.id] === "practice");

    document.getElementById("arenaBody").innerHTML = `
      <div class="stack">
        <div style="display:flex;flex-wrap:wrap;gap:7px;">
          ${list.map((item, i) => {
            const rt = state.mockRatings?.[item.id];
            const icon = rt === "confident" ? "✓ " : rt === "practice" ? "↻ " : "";
            return `<button class="chip ${i === mockIdx ? "active" : ""}" data-mi="${i}">${icon}${esc(item.topic)}</button>`;
          }).join("")}
        </div>

        <div class="card" style="border-color:var(--border-strong);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <span class="badge">Question ${mockIdx + 1}/${list.length}</span>
              <span class="badge violet">${esc(m.topic)}</span>
              ${rating === "confident" ? `<span class="badge green">✓ Confident</span>` : rating === "practice" ? `<span class="badge amber">↻ Needs Practice</span>` : ""}
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span id="mockTimerDisplay" style="font-family:var(--font-mono);font-size:20px;font-weight:800;color:${mockRemaining <= 15 ? "var(--red)" : "var(--cyan)"};">${mm}:${ss}</span>
              <button class="btn sm primary" id="mockStartBtn">${mockInterval ? "Pause" : "Start Timer"}</button>
              <button class="btn sm" id="mockResetBtn">Reset (${m.timeSec}s)</button>
            </div>
          </div>

          <h3 class="card-title" style="font-size:19px;display:block;line-height:1.45;margin-bottom:12px;">"${esc(m.question)}"</h3>
          <p class="card-sub">🎤 <strong>Instructions:</strong> Timer start karo aur <strong>aawaz nikal kar English mein</strong> answer bolo — bilkul real Lisbon/Porto interview ki tarah! Phir model answer reveal karo.</p>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn ghost" id="mockRevealBtn">${mockRevealed ? "Hide Model Answer" : "Reveal Model Answer"}</button>
            <button class="btn sm" id="mockSpeakBtn">🔊 Listen (English)</button>
            <button class="btn sm success" id="mockConfidentBtn">✓ Confident (+15 XP)</button>
            <button class="btn sm danger" id="mockPracticeBtn">↻ Needs Practice</button>
            <button class="btn sm" id="mockPrevBtn" style="margin-left:auto;">← Prev</button>
            <button class="btn sm" id="mockNextBtn">Next →</button>
          </div>

          ${mockRevealed ? `
            <div class="stack" style="gap:10px;">
              <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:var(--bg-input);">
                <div style="font-size:11.5px;color:var(--cyan);font-weight:700;margin-bottom:5px;text-transform:uppercase;">Senior-Level English Model Answer</div>
                <div style="font-size:13.5px;line-height:1.6;">${formatRichText(m.englishAnswer)}</div>
              </div>
              <div class="msg-tip"><strong>Roman Urdu Breakdown:</strong> ${formatRichText(m.romanTip)}</div>
            </div>` : ""}
        </div>

        ${practiceQueue.length ? `
          <div class="card">
            <h3 class="card-title">↻ Revision Queue (${practiceQueue.length} Interview Questions)</h3>
            <div style="display:flex;flex-wrap:wrap;gap:7px;">
              ${practiceQueue.map((p) => `<button class="chip" data-mi="${list.findIndex((x) => x.id === p.id)}">↻ ${esc(p.topic)}: ${esc(p.question.slice(0, 42))}...</button>`).join("")}
            </div>
          </div>` : ""}
      </div>`;

    document.querySelectorAll("[data-mi]").forEach((b) => {
      b.onclick = () => {
        if (mockInterval) { clearInterval(mockInterval); mockInterval = null; }
        mockIdx = Number(b.dataset.mi);
        mockRevealed = false;
        mockRemaining = list[mockIdx].timeSec;
        renderMockInterview();
      };
    });
    document.getElementById("mockStartBtn").onclick = () => {
      if (mockInterval) {
        clearInterval(mockInterval);
        mockInterval = null;
        renderMockInterview();
        return;
      }
      mockInterval = setInterval(() => {
        mockRemaining = Math.max(0, mockRemaining - 1);
        const d = document.getElementById("mockTimerDisplay");
        if (d) {
          d.textContent = `${String(Math.floor(mockRemaining / 60)).padStart(2, "0")}:${String(mockRemaining % 60).padStart(2, "0")}`;
          d.style.color = mockRemaining <= 15 ? "var(--red)" : "var(--cyan)";
        }
        if (mockRemaining === 0) {
          clearInterval(mockInterval);
          mockInterval = null;
          toast("Time up! Ab Model Answer reveal karke compare karo.");
          renderMockInterview();
        }
      }, 1000);
      renderMockInterview();
    };
    document.getElementById("mockResetBtn").onclick = () => {
      if (mockInterval) { clearInterval(mockInterval); mockInterval = null; }
      mockRemaining = m.timeSec;
      renderMockInterview();
    };
    document.getElementById("mockRevealBtn").onclick = () => { mockRevealed = !mockRevealed; renderMockInterview(); };
    document.getElementById("mockSpeakBtn").onclick = () => {
      if (!("speechSynthesis" in window)) { toast("Browser speech not supported."); return; }
      window.speechSynthesis.cancel();
      const text = mockRevealed ? m.englishAnswer : m.question;
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 0.96;
      window.speechSynthesis.speak(utter);
      toast(mockRevealed ? "Reading English model answer..." : "Reading interview question...");
    };
    document.getElementById("mockConfidentBtn").onclick = () => {
      state.mockRatings = state.mockRatings || {};
      const wasNew = state.mockRatings[m.id] !== "confident";
      state.mockRatings[m.id] = "confident";
      if (wasNew) { state.bonusXP = (state.bonusXP || 0) + 15; touchStreak(); toast("Marked Confident! +15 XP 🎉"); }
      saveState();
      renderMockInterview();
    };
    document.getElementById("mockPracticeBtn").onclick = () => {
      state.mockRatings = state.mockRatings || {};
      state.mockRatings[m.id] = "practice";
      saveState();
      toast("Added to 5-Min Revision Queue ↻");
      renderMockInterview();
    };
    document.getElementById("mockPrevBtn").onclick = () => {
      if (mockInterval) { clearInterval(mockInterval); mockInterval = null; }
      mockIdx = (mockIdx - 1 + list.length) % list.length;
      mockRevealed = false;
      mockRemaining = list[mockIdx].timeSec;
      renderMockInterview();
    };
    document.getElementById("mockNextBtn").onclick = () => {
      if (mockInterval) { clearInterval(mockInterval); mockInterval = null; }
      mockIdx = (mockIdx + 1) % list.length;
      mockRevealed = false;
      mockRemaining = list[mockIdx].timeSec;
      renderMockInterview();
    };
  }

  function renderQuizBank() {
    const topics = ["all", ...new Set(D.quizzes.map((q) => q.topic))];
    const list = D.quizzes.filter((q) => quizFilter === "all" || q.topic === quizFilter);
    const correctCount = D.quizzes.filter((q) => state.quizAnswers[q.id] === q.answer).length;

    document.getElementById("arenaBody").innerHTML = `
      <div class="filter-row">
        ${topics.map((t) => `<button class="chip ${quizFilter === t ? "active" : ""}" data-qt="${esc(t)}">${t === "all" ? "All Topics" : esc(t)}</button>`).join("")}
        <span class="badge green" style="margin-left:auto">Correct: ${correctCount}/${D.quizzes.length} (+${correctCount * 25} XP)</span>
      </div>
      <div class="stack">
        ${list.map((q, idx) => {
          const picked = state.quizAnswers[q.id];
          const answered = picked !== undefined;
          return `
            <div class="card">
              <div style="display:flex;gap:8px;margin-bottom:8px;">
                <span class="badge">${esc(q.topic)}</span>
                <span class="badge amber">${esc(q.difficulty)}</span>
              </div>
              <h3 class="card-title" style="display:block;margin-bottom:12px;line-height:1.45;">Q${idx + 1}. ${formatRichText(q.question)}</h3>
              ${q.options.map((opt, oi) => {
                let cls = "";
                if (answered) {
                  if (oi === q.answer) cls = "correct";
                  else if (oi === picked) cls = "wrong";
                }
                return `<button class="quiz-opt ${cls}" data-qid="${q.id}" data-oi="${oi}">${formatRichText(opt)}</button>`;
              }).join("")}
              ${answered ? `<div class="msg-tip"><strong>Roman Urdu Explanation:</strong> ${formatRichText(q.explanation)}</div>` : ""}
            </div>`;
        }).join("")}
      </div>`;

    document.querySelectorAll("[data-qt]").forEach((b) => {
      b.onclick = () => { quizFilter = b.dataset.qt; renderQuizBank(); };
    });
    document.querySelectorAll(".quiz-opt").forEach((b) => {
      b.onclick = () => {
        const q = D.quizzes.find((x) => x.id === b.dataset.qid);
        const oi = Number(b.dataset.oi);
        const firstTime = state.quizAnswers[q.id] === undefined;
        state.quizAnswers[q.id] = oi;
        if (oi === q.answer) {
          touchStreak();
          if (firstTime) toast("Sahi jawab! +25 XP 🎉");
        } else {
          toast("Galat — Roman Urdu explanation zaroor padho!");
        }
        saveState();
        renderQuizBank();
      };
    });
  }

  function renderIncidents() {
    const inc = D.incidents.find((i) => i.id === activeIncidentId) || D.incidents[0];
    const prog = state.incidentProgress[inc.id] || { stepIdx: 0, chosen: {} };

    document.getElementById("arenaBody").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        ${D.incidents.map((i) => {
          const isDone = (state.incidentProgress[i.id]?.done);
          return `<button class="chip ${i.id === inc.id ? "active" : ""}" data-inc="${i.id}">${isDone ? "✓ " : ""}${esc(i.severity)}: ${esc(i.title.slice(0, 32))}...</button>`;
        }).join("")}
      </div>

      <div class="card">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
          <span class="badge red">${esc(inc.severity)}</span>
          ${prog.done ? `<span class="badge green">✓ Incident Resolved!</span>` : ""}
        </div>
        <h3 class="card-title" style="font-size:18px;">${esc(inc.title)}</h3>
        <p class="card-sub">${formatRichText(inc.context)}</p>
        <div class="stack">
          ${inc.steps.map((st, si) => {
            if (si > prog.stepIdx && !prog.done) return "";
            const picked = prog.chosen[si];
            return `
              <div style="padding:14px;border-radius:10px;border:1px solid var(--border);background:rgba(148,163,184,0.04);">
                <div style="font-weight:700;font-size:13.5px;margin-bottom:10px;">${formatRichText(st.prompt)}</div>
                ${st.choices.map((ch, ci) => {
                  let cls = "";
                  if (picked !== undefined) {
                    if (ci === st.correct) cls = "correct";
                    else if (ci === picked) cls = "wrong";
                  }
                  return `<button class="quiz-opt ${cls}" data-si="${si}" data-ci="${ci}">${formatRichText(ch)}</button>`;
                }).join("")}
                ${picked !== undefined ? `<div class="msg-tip">${formatRichText(st.note)}</div>` : ""}
              </div>`;
          }).join("")}
        </div>
      </div>`;

    document.querySelectorAll("[data-inc]").forEach((b) => {
      b.onclick = () => { activeIncidentId = b.dataset.inc; renderIncidents(); };
    });
    document.querySelectorAll("[data-si]").forEach((b) => {
      b.onclick = () => {
        const si = Number(b.dataset.si);
        const ci = Number(b.dataset.ci);
        prog.chosen[si] = ci;
        if (ci === inc.steps[si].correct) {
          if (si === inc.steps.length - 1) {
            if (!prog.done) {
              prog.done = true;
              state.bonusXP = (state.bonusXP || 0) + 100;
              touchStreak();
              toast("Incident Resolved! +100 Bonus XP 🔥");
            }
          } else {
            prog.stepIdx = Math.max(prog.stepIdx, si + 1);
          }
        }
        state.incidentProgress[inc.id] = prog;
        saveState();
        renderIncidents();
      };
    });
  }

  // ---------- ENGLISH + EUROPEAN PORTUGUESE (2,000 SENTENCES + AUDIO) ----------
  function speakText(text, langCode, rate = 0.92) {
    if (!("speechSynthesis" in window)) {
      toast("Aapka browser audio speech support nahi karta.");
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices() || [];
      const exact = voices.find((v) => v.lang.toLowerCase() === langCode.toLowerCase());
      const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(langCode.slice(0, 2).toLowerCase()));
      if (exact) u.voice = exact;
      else if (prefix) u.voice = prefix;
      u.lang = langCode;
      u.rate = rate;
      u.onend = () => resolve();
      u.onerror = () => resolve();
      window.speechSynthesis.speak(u);
    });
  }

  function stopLangAutoPlay() {
    langAutoPlaying = false;
    if (langAutoTimer) { clearTimeout(langAutoTimer); langAutoTimer = null; }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function renderLanguages() {
    const all = D.languages || [];
    const learned = state.langLearned || [];
    const cats = ["all", ...new Set(all.map((s) => s.cat))];
    const q = langFilter.search.toLowerCase().trim();
    const filtered = all.filter((s) => {
      if (langFilter.cat !== "all" && s.cat !== langFilter.cat) return false;
      const isDone = learned.includes(s.id);
      if (langFilter.status === "learned" && !isDone) return false;
      if (langFilter.status === "pending" && isDone) return false;
      if (q && !(s.pt + " " + s.en + " " + s.ru + " " + s.cat).toLowerCase().includes(q)) return false;
      return true;
    });

    const perPage = 25;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (langFilter.page > totalPages) langFilter.page = totalPages;
    const start = (langFilter.page - 1) * perPage;
    const slice = filtered.slice(start, start + perPage);

    document.getElementById("view-languages").innerHTML = `
      <div class="stack">
        <div class="card" style="background:linear-gradient(135deg,rgba(16,185,129,0.14),rgba(239,68,68,0.08),var(--bg-card));border-color:var(--border-strong);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <h3 class="card-title" style="font-size:18px;margin:0 0 4px;">🇵🇹 Portugal (pt-PT) + English Daily Practice — ${all.length} Sentences!</h3>
              <p class="card-sub" style="margin:0;">Har sentence pe <strong>🔊 EN</strong> aur <strong>🔊 PT</strong> audio + Roman Urdu meaning! <em>(Tip: OS settings mein Portuguese-Portugal voice install karne se aur natural accent milega.)</em></p>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <span class="badge green">${learned.length}/${all.length} Learned</span>
              <button class="btn sm ${langFilter.rate < 0.85 ? "primary" : ""}" id="langSlowBtn">${langFilter.rate < 0.85 ? "🐢 0.72x Slow" : "⚡ 0.92x Normal"}</button>
              <button class="btn sm ${langAutoPlaying ? "danger" : "primary"}" id="langAutoBtn">${langAutoPlaying ? "■ Stop Auto-Play" : "▶ Shadow 10 (EN→PT)"}</button>
            </div>
          </div>
        </div>

        <div class="filter-row">
          ${cats.map((c) => `<button class="chip ${langFilter.cat === c ? "active" : ""}" data-lcat="${esc(c)}">${c === "all" ? `All (${all.length})` : esc(c)}</button>`).join("")}
        </div>

        <div class="filter-row">
          <button class="chip ${langFilter.status === "all" ? "active" : ""}" data-lstat="all">All</button>
          <button class="chip ${langFilter.status === "pending" ? "active" : ""}" data-lstat="pending">To Learn</button>
          <button class="chip ${langFilter.status === "learned" ? "active" : ""}" data-lstat="learned">Learned (${learned.length})</button>
          <input type="text" id="langSearchInput" placeholder="Search Portuguese, English, ya Roman Urdu..." value="${esc(langFilter.search)}" style="margin-left:auto;min-width:240px;" />
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;font-size:12.5px;color:var(--text-dim);">
            <span>Showing ${filtered.length ? start + 1 : 0}–${Math.min(start + perPage, filtered.length)} of <strong>${filtered.length}</strong> sentences</span>
            <div style="display:flex;gap:6px;align-items:center;">
              <button class="btn sm" id="langPrevBtn" ${langFilter.page <= 1 ? "disabled" : ""}>← Prev</button>
              <span style="font-family:var(--font-mono);">Page ${langFilter.page}/${totalPages}</span>
              <button class="btn sm" id="langNextBtn" ${langFilter.page >= totalPages ? "disabled" : ""}>Next →</button>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th style="width:42px;">Done</th><th>🇵🇹 Portuguese (Portugal)</th><th>🇬🇧 English</th><th>Roman Urdu</th><th style="width:155px;">Audio</th></tr></thead>
              <tbody>
                ${slice.map((s) => {
                  const ok = learned.includes(s.id);
                  return `
                    <tr id="lang-row-${s.id}" style="${ok ? "background:rgba(52,211,153,0.06);" : ""}">
                      <td><input type="checkbox" data-lang-done="${s.id}" ${ok ? "checked" : ""} style="width:16px;height:16px;accent-color:var(--green);cursor:pointer;" /></td>
                      <td>
                        <div style="font-weight:700;font-size:13.5px;color:var(--cyan);">${esc(s.pt)}</div>
                        <span class="badge" style="margin-top:4px;font-size:10px;">${esc(s.cat)}</span>
                      </td>
                      <td style="font-size:13px;">${esc(s.en)}</td>
                      <td style="font-size:12.5px;color:var(--text-dim);">${esc(s.ru)}</td>
                      <td>
                        <div style="display:flex;gap:5px;flex-wrap:wrap;">
                          <button class="btn sm ghost lang-speak-en" data-txt="${esc(s.en)}">🔊 EN</button>
                          <button class="btn sm primary lang-speak-pt" data-txt="${esc(s.pt)}">🔊 PT</button>
                        </div>
                      </td>
                    </tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    document.querySelectorAll("[data-lcat]").forEach((b) => {
      b.onclick = () => { stopLangAutoPlay(); langFilter.cat = b.dataset.lcat; langFilter.page = 1; renderLanguages(); };
    });
    document.querySelectorAll("[data-lstat]").forEach((b) => {
      b.onclick = () => { stopLangAutoPlay(); langFilter.status = b.dataset.lstat; langFilter.page = 1; renderLanguages(); };
    });
    document.getElementById("langSearchInput").oninput = (e) => {
      stopLangAutoPlay();
      langFilter.search = e.target.value;
      langFilter.page = 1;
      renderLanguages();
      const inp = document.getElementById("langSearchInput");
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    };
    document.getElementById("langSlowBtn").onclick = () => {
      langFilter.rate = langFilter.rate < 0.85 ? 0.92 : 0.72;
      renderLanguages();
    };
    document.getElementById("langPrevBtn").onclick = () => { stopLangAutoPlay(); langFilter.page = Math.max(1, langFilter.page - 1); renderLanguages(); window.scrollTo({ top: 0 }); };
    document.getElementById("langNextBtn").onclick = () => { stopLangAutoPlay(); langFilter.page = Math.min(totalPages, langFilter.page + 1); renderLanguages(); window.scrollTo({ top: 0 }); };
    document.querySelectorAll(".lang-speak-en").forEach((b) => {
      b.onclick = () => { stopLangAutoPlay(); speakText(b.dataset.txt, "en-US", langFilter.rate); };
    });
    document.querySelectorAll(".lang-speak-pt").forEach((b) => {
      b.onclick = () => { stopLangAutoPlay(); speakText(b.dataset.txt, "pt-PT", langFilter.rate); };
    });
    document.querySelectorAll("[data-lang-done]").forEach((cb) => {
      cb.onchange = () => {
        const id = Number(cb.dataset.langDone);
        state.langLearned = state.langLearned || [];
        if (cb.checked && !state.langLearned.includes(id)) {
          state.langLearned.push(id);
          touchStreak();
        } else if (!cb.checked) {
          state.langLearned = state.langLearned.filter((x) => x !== id);
        }
        saveState();
        renderLanguages();
      };
    });
    document.getElementById("langAutoBtn").onclick = async () => {
      if (langAutoPlaying) { stopLangAutoPlay(); renderLanguages(); return; }
      const batch = slice.slice(0, 10);
      if (!batch.length) return;
      langAutoPlaying = true;
      renderLanguages();
      for (const s of batch) {
        if (!langAutoPlaying) break;
        const row = document.getElementById(`lang-row-${s.id}`);
        if (row) { row.style.outline = "2px solid var(--amber)"; row.scrollIntoView({ behavior: "smooth", block: "center" }); }
        await speakText(s.en, "en-US", langFilter.rate);
        if (!langAutoPlaying) break;
        await speakText(s.pt, "pt-PT", langFilter.rate);
        if (!langAutoPlaying) break;
        await speakText(s.pt, "pt-PT", Math.max(0.7, langFilter.rate - 0.1));
        if (row) row.style.outline = "none";
      }
      langAutoPlaying = false;
      if (currentView === "languages") renderLanguages();
    };
  }

  // ---------- ROMAN URDU MENTOR (FULL + DRAWER) ----------
  function renderChatMessages(containerId) {
    const box = document.getElementById(containerId);
    if (!box) return;
    box.innerHTML = state.chat.map((m) => {
      if (m.role === "user") {
        return `<div class="msg user">${esc(m.text)}</div>`;
      }
      return `
        <div class="msg bot">
          ${m.title ? `<div class="msg-title">${esc(m.title)}</div>` : ""}
          <div>${formatRichText(m.text)}</div>
          ${m.code ? `<div class="code-box">${esc(m.code)}</div>` : ""}
          ${m.tip ? `<div class="msg-tip">💡 ${formatRichText(m.tip)}</div>` : ""}
        </div>`;
    }).join("");
    box.scrollTop = box.scrollHeight;
  }

  async function sendMentorQuestion(raw, renderDrawerAlso = false) {
    const q = (raw || "").trim();
    if (!q) return;
    state.chat.push({ role: "user", text: q });
    saveState();
    renderChatMessages("mentorChatMessages");
    renderChatMessages("drawerMessages");

    if (state.profile.geminiKey) {
      const thinkingMsg = { role: "bot", title: `Live AI (${state.profile.geminiModel})...`, text: "Soch raha hoon — Roman Urdu mein jawab aa raha hai..." };
      state.chat.push(thinkingMsg);
      renderChatMessages("mentorChatMessages");
      renderChatMessages("drawerMessages");
      try {
        const model = state.profile.geminiModel || "gemini-3.8-flash";
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": state.profile.geminiKey
          },
          body: JSON.stringify({
            system_instruction: {
              parts: [{ text: "You are a senior DevOps/SRE mentor helping a learner prepare for international and Portugal DevOps jobs in 12 weeks. ALWAYS answer clearly in Roman Urdu (English technical terms allowed). Include practical commands/YAML when relevant, keep answers concise, accurate, and encouraging." }]
            },
            contents: [{ role: "user", parts: [{ text: q }] }]
          })
        });
        const data = await resp.json();
        const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        state.chat.pop();
        if (aiText) {
          state.chat.push({ role: "bot", title: `✦ Live AI Mentor (${model})`, text: aiText });
        } else {
          const fallback = D.askOfflineMentor(q);
          state.chat.push({ role: "bot", title: fallback.title + " (Offline Fallback)", text: fallback.answer, code: fallback.code, tip: "API error/quota hit — offline Roman Urdu KB ne jawab diya." });
        }
      } catch {
        state.chat.pop();
        const fallback = D.askOfflineMentor(q);
        state.chat.push({ role: "bot", title: fallback.title + " (Offline Fallback)", text: fallback.answer, code: fallback.code, tip: "Network/API issue — Settings mein apni Gemini key check karein." });
      }
    } else {
      const reply = D.askOfflineMentor(q);
      state.chat.push({ role: "bot", title: reply.title, text: reply.answer, code: reply.code, tip: reply.tip });
    }

    if (state.chat.length > 60) state.chat = state.chat.slice(-60);
    saveState();
    renderChatMessages("mentorChatMessages");
    if (renderDrawerAlso || !document.getElementById("mentorDrawer").classList.contains("hidden")) {
      renderChatMessages("drawerMessages");
    }
  }

  function renderMentor() {
    const quick = [
      "DevOps kya hota hai?", "Linux permissions chmod 755", "502 Bad Gateway fix", "Docker multi-stage build",
      "GitHub Actions CI/CD secrets", "Terraform state lock error", "CrashLoopBackOff kaise fix karein?",
      "ArgoCD GitOps kya hai?", "Prometheus SLI SLO", "DigitalPlat FreeDomain setup", "Portugal visa aur EU CV"
    ];
    document.getElementById("view-mentor").innerHTML = `
      <div class="grid-2" style="grid-template-columns:minmax(0,1.6fr) minmax(0,0.9fr);">
        <div class="chat-box">
          <div style="padding:12px 16px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;background:var(--bg-elev);">
            <div>
              <div style="font-weight:800;font-size:14.5px;">✦ Roman Urdu DevOps Mentor</div>
              <div style="font-size:11.5px;color:var(--green);">${state.profile.geminiKey ? `Live Gemini (${esc(state.profile.geminiModel)}) + Offline Fallback` : "Instant Offline KB Active (100% Free, No API Key Needed)"}</div>
            </div>
            <button class="btn sm danger" id="clearChatBtn">Clear</button>
          </div>
          <div class="chat-messages" id="mentorChatMessages"></div>
          <form class="chat-form" id="mentorForm">
            <input type="text" id="mentorInput" placeholder="Apna sawal Roman Urdu ya English mein likho..." autocomplete="off" />
            <button class="btn primary" type="submit">Pocho</button>
          </form>
        </div>

        <div class="stack">
          <div class="card">
            <h3 class="card-title">Quick Questions</h3>
            <p class="card-sub">1-click se koi bhi topic Roman Urdu mein samjho:</p>
            <div style="display:flex;flex-wrap:wrap;gap:7px;">
              ${quick.map((q) => `<button class="chip mentor-q-chip" data-q="${esc(q)}">${esc(q)}</button>`).join("")}
            </div>
          </div>

          <div class="card">
            <h3 class="card-title">Want Unlimited Live AI?</h3>
            <p class="card-sub">Abhi 18+ core DevOps topics <strong>offline</strong> instantly jawab dete hain. Agar aap kisi bhi custom error ya code ka live AI Roman Urdu explanation chahein, to <strong>Settings</strong> mein apni free Gemini API key paste karein (sirf aapke browser mein save hoti hai).</p>
            <button class="btn sm ghost" data-goto="settings">Configure Optional AI Key →</button>
          </div>
        </div>
      </div>`;

    renderChatMessages("mentorChatMessages");
    document.getElementById("mentorForm").onsubmit = (e) => {
      e.preventDefault();
      const inp = document.getElementById("mentorInput");
      const val = inp.value;
      inp.value = "";
      sendMentorQuestion(val);
    };
    document.querySelectorAll(".mentor-q-chip").forEach((b) => {
      b.onclick = () => sendMentorQuestion(b.dataset.q);
    });
    document.getElementById("clearChatBtn").onclick = () => {
      state.chat = [defaultState.chat[0]];
      saveState();
      renderChatMessages("mentorChatMessages");
    };
  }

  function openDrawer() {
    document.getElementById("mentorDrawer").classList.remove("hidden");
    document.getElementById("mentorDrawerBackdrop").classList.remove("hidden");
    renderChatMessages("drawerMessages");
    document.getElementById("drawerInput").focus();
  }

  function closeDrawer() {
    document.getElementById("mentorDrawer").classList.add("hidden");
    document.getElementById("mentorDrawerBackdrop").classList.add("hidden");
  }

  // ---------- PORTUGAL & EU CAREER HUB + GLOBAL PART-TIME FREELANCE ----------
  function renderPortugal() {
    document.getElementById("view-portugal").innerHTML = `
      <div class="tab-bar">
        <button class="tab-btn ${portugalTab === "jobs" ? "active" : ""}" data-pt-tab="jobs">✈ Portugal &amp; EU Jobs / Visa</button>
        <button class="tab-btn ${portugalTab === "freelance" ? "active" : ""}" data-pt-tab="freelance">🌍 Global Part-Time Services</button>
      </div>
      <div id="portugalBody"></div>`;

    document.querySelectorAll("[data-pt-tab]").forEach((b) => {
      b.onclick = () => { portugalTab = b.dataset.ptTab; renderPortugal(); };
    });

    if (portugalTab === "jobs") renderPortugalJobsTab();
    else renderFreelanceTab();
  }

  function renderFreelanceTab() {
    const pg = D.portugalGuide;
    const leads = state.freelanceLeads || [];
    const dom = state.profile.domain || "yourdomain.qzz.io";

    document.getElementById("portugalBody").innerHTML = `
      <div class="stack">
        <div class="card" style="background:linear-gradient(135deg,rgba(16,185,129,0.12),rgba(14,165,233,0.08),var(--bg-card));border-color:var(--border-strong);">
          <h3 class="card-title" style="font-size:18px;">🌍 Offer Part-Time DevOps Services Worldwide (EUR / USD)</h3>
          <p class="card-sub" style="margin:0;">Portugal jaane ka wait mat karo! Week 3–4 ke baad hi chhotay fixed-price Docker, Cloudflare aur CI/CD projects se global income start kar sakte ho (5–10 hrs/week part-time). <em>(Rates reference ranges hain; actual earnings portfolio &amp; reviews pe depend karti hain.)</em></p>
        </div>

        <div class="grid-3">
          ${pg.freelanceServices.map((s) => `
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px;">
                <span class="badge green">Ready: ${esc(s.readyAt)}</span>
                <span class="badge amber">${esc(s.time)}</span>
              </div>
              <h3 class="card-title" style="font-size:14.5px;">${esc(s.pkg)}</h3>
              <div style="font-size:18px;font-weight:800;color:var(--cyan);font-family:var(--font-mono);margin-bottom:6px;">${esc(s.price)}</div>
              <p style="font-size:12.5px;color:var(--text-dim);margin:0 0 10px;line-height:1.5;">${esc(s.scope)}</p>
              <button class="btn sm ghost fl-copy-btn" data-txt="${esc(s.gigTitle)}">Copy Gig Title</button>
            </div>`).join("")}
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 class="card-title">📝 Ready Client Proposals (1-Click Copy)</h3>
            ${pg.freelanceProposals.map((p) => `
              <div style="padding:12px;border-radius:10px;border:1px solid var(--border);background:var(--bg-input);margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px;">
                  <strong style="font-size:13px;color:var(--cyan);">${esc(p.title)}</strong>
                  <button class="btn sm fl-copy-btn" data-txt="${esc(p.en.replace(/yourdomain\.qzz\.io/g, dom))}">Copy</button>
                </div>
                <div style="font-size:12.5px;line-height:1.5;margin-bottom:5px;">"${esc(p.en.replace(/yourdomain\.qzz\.io/g, dom))}"</div>
                <div style="font-size:11.5px;color:var(--green);">→ ${esc(p.ru)}</div>
              </div>`).join("")}
          </div>

          <div class="stack">
            <div class="card">
              <h3 class="card-title">🌐 Global Platforms &amp; Payments</h3>
              ${pg.freelancePlatforms.map((pl) => `
                <div class="mission-step"><span>•</span><span><strong>${esc(pl.name)}:</strong> ${formatRichText(pl.note)}</span></div>`).join("")}
            </div>
            <div class="card" style="border-color:rgba(251,191,36,0.4);">
              <h3 class="card-title">🛡 Client Security &amp; Safety Rules</h3>
              ${pg.freelanceSafety.map((sf) => `<div class="mission-step"><span>✓</span><span>${formatRichText(sf)}</span></div>`).join("")}
            </div>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">📦 Client Delivery Kit (Copy / Download .md)</h3>
          <p class="card-sub">Professional clients ke liye 3 ready-made documents (aapka naam aur FreeDomain auto-inserted!):</p>
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:10px;">
            ${(pg.deliveryTemplates || []).map((t) => `<button class="chip ${activeDeliveryTpl === t.id ? "active" : ""}" data-del-tpl="${t.id}">${esc(t.title)}</button>`).join("")}
          </div>
          ${(() => {
            const tpl = (pg.deliveryTemplates || []).find((t) => t.id === activeDeliveryTpl) || pg.deliveryTemplates[0];
            const content = tpl.build(dom, state.profile.name || "DevOps Engineer");
            return `
              <div class="code-box" style="max-height:280px;overflow-y:auto;font-size:12px;">${esc(content)}</div>
              <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
                <button class="btn sm ghost" id="copyDeliveryTplBtn">Copy Template</button>
                <button class="btn sm primary" id="dlDeliveryTplBtn">↓ Download ${esc(tpl.filename)}</button>
              </div>`;
          })()}
        </div>

        <div class="card">
          <h3 class="card-title">💼 Freelance Client &amp; Lead Tracker (${leads.length})</h3>
          <form id="addLeadForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:14px;">
            <input type="text" id="leadClient" placeholder="Client / Company (US/EU/UK)" required />
            <input type="text" id="leadService" placeholder="Service (e.g. Docker + CI/CD)" required />
            <input type="text" id="leadPrice" placeholder="Quote (e.g. €350)" />
            <select id="leadStatus"><option>Lead</option><option>Proposal Sent</option><option>Active</option><option>Delivered</option><option>Retainer</option></select>
            <button class="btn primary" type="submit">+ Add Lead</button>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Client</th><th>Service</th><th>Price</th><th>Status</th><th></th></tr></thead>
              <tbody>
                ${leads.map((l) => `
                  <tr>
                    <td><strong>${esc(l.client)}</strong></td>
                    <td>${esc(l.service)}</td>
                    <td style="font-family:var(--font-mono);color:var(--green);">${esc(l.price)}</td>
                    <td>
                      <select data-lead-status="${esc(l.id)}" style="padding:4px 8px;font-size:12px;">
                        ${["Lead", "Proposal Sent", "Active", "Delivered", "Retainer"].map((st) => `<option ${l.status === st ? "selected" : ""}>${st}</option>`).join("")}
                      </select>
                    </td>
                    <td><button class="btn sm danger" data-del-lead="${esc(l.id)}">✕</button></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    document.querySelectorAll("[data-del-tpl]").forEach((b) => {
      b.onclick = () => { activeDeliveryTpl = b.dataset.delTpl; renderFreelanceTab(); };
    });
    const curTpl = (pg.deliveryTemplates || []).find((t) => t.id === activeDeliveryTpl) || pg.deliveryTemplates[0];
    document.getElementById("copyDeliveryTplBtn").onclick = () => copyText(curTpl.build(dom, state.profile.name || "DevOps Engineer"), "Template copied!");
    document.getElementById("dlDeliveryTplBtn").onclick = () => {
      const txt = curTpl.build(dom, state.profile.name || "DevOps Engineer");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([txt], { type: "text/markdown" }));
      a.download = curTpl.filename;
      a.click();
      toast(`Downloaded ${curTpl.filename}`);
    };
    document.querySelectorAll(".fl-copy-btn").forEach((b) => {
      b.onclick = () => copyText(b.dataset.txt, "Copied! Ready to paste.");
    });
    document.getElementById("addLeadForm").onsubmit = (e) => {
      e.preventDefault();
      state.freelanceLeads = state.freelanceLeads || [];
      state.freelanceLeads.unshift({
        id: "fl-" + Date.now(),
        client: document.getElementById("leadClient").value.trim(),
        service: document.getElementById("leadService").value.trim(),
        price: document.getElementById("leadPrice").value.trim() || "TBD",
        status: document.getElementById("leadStatus").value
      });
      saveState();
      toast("Freelance lead added!");
      renderFreelanceTab();
    };
    document.querySelectorAll("[data-lead-status]").forEach((sel) => {
      sel.onchange = () => {
        const l = (state.freelanceLeads || []).find((x) => x.id === sel.dataset.leadStatus);
        if (l) { l.status = sel.value; saveState(); toast("Lead status updated"); }
      };
    });
    document.querySelectorAll("[data-del-lead]").forEach((btn) => {
      btn.onclick = () => {
        state.freelanceLeads = (state.freelanceLeads || []).filter((x) => x.id !== btn.dataset.delLead);
        saveState();
        renderFreelanceTab();
      };
    });
  }

  function renderPortugalJobsTab() {
    const pg = D.portugalGuide;
    document.getElementById("portugalBody").innerHTML = `
      <div class="stack">
        <div class="grid-3">
          ${pg.hubs.map((h) => `
            <div class="card">
              <span class="badge green" style="margin-bottom:8px;">Portugal Hub</span>
              <h3 class="card-title">${esc(h.city)}</h3>
              <p style="margin:0;font-size:13px;color:var(--text-dim);line-height:1.5;">${esc(h.role)}</p>
            </div>`).join("")}
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 class="card-title">✅ EU / Portugal ATS CV Checklist (${state.cvChecked.length}/${pg.cvChecklist.length})</h3>
            ${pg.cvChecklist.map((c) => {
              const checked = state.cvChecked.includes(c.id);
              return `<label class="check-item"><input type="checkbox" data-cv="${c.id}" ${checked ? "checked" : ""} /><span>${formatRichText(c.text)}</span></label>`;
            }).join("")}
          </div>

          <div class="card">
            <h3 class="card-title">🛂 Portugal Visa &amp; Relocation Checklist</h3>
            <p class="card-sub">Hamesha official Portuguese government / AIMA portals se latest rules verify karein:</p>
            ${pg.visaChecklist.map((v) => `<div class="mission-step"><span>•</span><span>${formatRichText(v)}</span></div>`).join("")}
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 class="card-title">Weak vs Strong Recruiter Bullets</h3>
            ${pg.bulletExamples.map((b) => `
              <div style="margin-bottom:12px;padding:12px;border-radius:10px;border:1px solid var(--border);background:rgba(148,163,184,0.04);">
                <div style="font-size:12px;color:var(--red);margin-bottom:5px;">✕ Weak: ${esc(b.weak)}</div>
                <div style="font-size:12.5px;color:var(--green);font-weight:600;">✓ Strong: ${esc(b.strong)}</div>
              </div>`).join("")}
          </div>

          <div class="card">
            <h3 class="card-title">🗣 English Interview Phrases (Roman Urdu Meaning)</h3>
            ${pg.interviewPhrases.map((p) => `
              <div style="margin-bottom:10px;padding:11px;border-radius:10px;border:1px solid var(--border);">
                <div style="font-size:13px;font-weight:600;margin-bottom:4px;">"${formatRichText(p.en)}"</div>
                <div style="font-size:12px;color:var(--text-dim);">→ ${formatRichText(p.ru)}</div>
              </div>`).join("")}
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">📋 Portugal &amp; International Job Application Tracker</h3>
          <form id="addJobForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:14px;">
            <input type="text" id="jobCompany" placeholder="Company name" required />
            <input type="text" id="jobRole" placeholder="Role (e.g. DevOps Engineer)" required />
            <input type="text" id="jobLoc" placeholder="Lisbon / Remote EU" />
            <select id="jobVisa"><option>Yes (Tech Visa)</option><option>Check / Unknown</option><option>Remote Only</option></select>
            <select id="jobStatus"><option>Wishlist</option><option>Applied</option><option>Interview</option><option>Offer</option><option>Rejected</option></select>
            <button class="btn primary" type="submit">+ Add Job</button>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Company</th><th>Role</th><th>Location</th><th>Visa</th><th>Status</th><th></th></tr></thead>
              <tbody>
                ${state.jobs.map((j) => `
                  <tr>
                    <td><strong>${esc(j.company)}</strong></td>
                    <td>${esc(j.role)}</td>
                    <td>${esc(j.location)}</td>
                    <td><span class="badge">${esc(j.visa)}</span></td>
                    <td>
                      <select data-job-status="${j.id}" style="padding:4px 8px;font-size:12px;">
                        ${["Wishlist", "Applied", "Interview", "Offer", "Rejected"].map((st) => `<option ${j.status === st ? "selected" : ""}>${st}</option>`).join("")}
                      </select>
                    </td>
                    <td><button class="btn sm danger" data-del-job="${j.id}">✕</button></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    document.querySelectorAll("[data-cv]").forEach((cb) => {
      cb.onchange = () => {
        const id = cb.dataset.cv;
        if (cb.checked && !state.cvChecked.includes(id)) state.cvChecked.push(id);
        else if (!cb.checked) state.cvChecked = state.cvChecked.filter((x) => x !== id);
        saveState();
        renderPortugal();
      };
    });

    document.getElementById("addJobForm").onsubmit = (e) => {
      e.preventDefault();
      state.jobs.unshift({
        id: "j-" + Date.now(),
        company: document.getElementById("jobCompany").value.trim(),
        role: document.getElementById("jobRole").value.trim(),
        location: document.getElementById("jobLoc").value.trim() || "Portugal / EU",
        visa: document.getElementById("jobVisa").value,
        status: document.getElementById("jobStatus").value
      });
      saveState();
      toast("Job added to tracker!");
      renderPortugal();
    };

    document.querySelectorAll("[data-job-status]").forEach((sel) => {
      sel.onchange = () => {
        const job = state.jobs.find((x) => x.id === sel.dataset.jobStatus);
        if (job) { job.status = sel.value; saveState(); toast("Status updated"); }
      };
    });

    document.querySelectorAll("[data-del-job]").forEach((btn) => {
      btn.onclick = () => {
        state.jobs = state.jobs.filter((x) => x.id !== btn.dataset.delJob);
        saveState();
        renderPortugal();
      };
    });
  }

  // ---------- FREEDOMAIN SETUP WIZARD ----------
  function renderDomain() {
    const dom = state.profile.domain || "yourname.qzz.io";
    document.getElementById("view-domain").innerHTML = `
      <div class="stack">
        <div class="card">
          <h3 class="card-title">◎ Preview Your DigitalPlat FreeDomain Suggestions</h3>
          <p class="card-sub">Apna naam enter karo aur clean EU/Portugal-ready free domain name copy karo:</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
            <input type="text" id="namePreviewInput" placeholder="e.g. alihassan" value="${esc(dom.split('.')[0].replace(/-devops$/, ''))}" style="min-width:220px;" />
            <button class="btn primary sm" id="genDomainsBtn">Generate Names</button>
          </div>
          <div id="domainSuggestions" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
        </div>

        <div>
          ${D.portugalGuide.domainWizard.map((w) => `
            <div class="wizard-step">
              <div class="step-num">${w.step}</div>
              <div style="flex:1;min-width:0;">
                <div style="font-weight:700;font-size:15px;margin-bottom:5px;">${esc(w.title)}</div>
                <div style="font-size:13px;color:var(--text-dim);line-height:1.55;margin-bottom:9px;">${formatRichText(w.details)}</div>
                <div class="code-box" style="font-size:12px;">${esc(w.command.replace(/yourdomain\.qzz\.io/g, dom))}</div>
              </div>
            </div>`).join("")}
        </div>
      </div>`;

    function buildSuggestions() {
      const clean = (document.getElementById("namePreviewInput").value || "yourname")
        .toLowerCase().replace(/[^a-z0-9]/g, "") || "yourname";
      const list = [
        `${clean}.qzz.io`,
        `${clean}ops.qzz.io`,
        `${clean}-devops.dpdns.org`,
        `${clean}-cloud.dpdns.org`,
        `${clean}.dpdns.org`,
        `${clean}lab.qzz.io`
      ];
      document.getElementById("domainSuggestions").innerHTML = list.map((d) => `
        <button class="btn sm ghost" data-use-dom="${d}">${d} — Use &amp; Copy</button>`).join("");
      document.querySelectorAll("[data-use-dom]").forEach((b) => {
        b.onclick = () => {
          state.profile.domain = b.dataset.useDom;
          saveState();
          copyText(b.dataset.useDom, `Saved & copied: ${b.dataset.useDom}`);
          renderDomain();
        };
      });
    }
    buildSuggestions();
    document.getElementById("genDomainsBtn").onclick = buildSuggestions;
  }

  // ---------- SETTINGS & BACKUP ----------
  function renderSettings() {
    const p = state.profile;
    document.getElementById("view-settings").innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title">Profile &amp; Branding</h3>
          <form id="profileForm" class="stack" style="gap:12px;">
            <div>
              <label style="display:block;font-size:12px;color:var(--text-dim);margin-bottom:4px;">Your Name / Brand</label>
              <input type="text" id="setName" value="${esc(p.name)}" style="width:100%" />
            </div>
            <div>
              <label style="display:block;font-size:12px;color:var(--text-dim);margin-bottom:4px;">DigitalPlat FreeDomain</label>
              <input type="text" id="setDomain" value="${esc(p.domain)}" placeholder="yourname.qzz.io" style="width:100%" />
            </div>
            <div class="grid-2">
              <div>
                <label style="display:block;font-size:12px;color:var(--text-dim);margin-bottom:4px;">Primary Cloud</label>
                <select id="setCloud" style="width:100%">
                  ${["AWS", "Azure", "GCP"].map((c) => `<option ${p.cloud === c ? "selected" : ""}>${c}</option>`).join("")}
                </select>
              </div>
              <div>
                <label style="display:block;font-size:12px;color:var(--text-dim);margin-bottom:4px;">Daily Study Time</label>
                <select id="setHours" style="width:100%">
                  ${["1-2 hrs", "2-3 hrs", "4+ hrs (Full-Time)"].map((h) => `<option ${p.dailyHours === h ? "selected" : ""}>${h}</option>`).join("")}
                </select>
              </div>
            </div>
            <hr style="border:none;border-top:1px solid var(--border);margin:4px 0;" />
            <div>
              <label style="display:block;font-size:12px;color:var(--green);font-weight:700;margin-bottom:4px;">Optional: Live Gemini API Key (BYOK — saved ONLY in your browser)</label>
              <input type="password" id="setGeminiKey" value="${esc(p.geminiKey)}" placeholder="Leave empty for 100% Free Offline Roman Urdu Mentor" style="width:100%" />
            </div>
            <div>
              <label style="display:block;font-size:12px;color:var(--text-dim);margin-bottom:4px;">Gemini Model ID</label>
              <input type="text" id="setGeminiModel" value="${esc(p.geminiModel)}" style="width:100%" />
            </div>
            <button class="btn primary" type="submit">Save Settings</button>
          </form>
        </div>

        <div class="stack">
          <div class="card">
            <h3 class="card-title">Backup &amp; Restore Progress</h3>
            <p class="card-sub">Saari progress aapke browser ke <code>localStorage</code> mein hai. Device change karne se pehle JSON backup export kar lein.</p>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <button class="btn ghost" id="exportBtn">↓ Export JSON Backup</button>
              <label class="btn" style="cursor:pointer;">↑ Import JSON Backup<input type="file" id="importInput" accept=".json" hidden /></label>
            </div>
          </div>

          <div class="card" style="border-color:rgba(248,113,113,0.35);">
            <h3 class="card-title" style="color:var(--red);">Danger Zone</h3>
            <p class="card-sub">Saari completed days, quizzes, labs, notes aur jobs reset kar dega.</p>
            <button class="btn danger" id="resetAllBtn">Reset All Progress</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:16px;border-color:var(--border-strong);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
          <div>
            <h3 class="card-title" style="margin:0;">🚀 Public GitHub Profile README.md Generator</h3>
            <p class="card-sub" style="margin:3px 0 0;">Recruiters aapka <code>localStorage</code> nahi dekhte — is auto-generated README ko apne GitHub profile pe paste karo!</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn sm ghost" id="copyGhReadmeBtn">Copy README.md</button>
            <button class="btn sm primary" id="dlGhReadmeBtn">↓ Download README.md</button>
          </div>
        </div>
        <div class="code-box" id="ghReadmePreview" style="max-height:280px;overflow-y:auto;font-size:12px;"></div>
      </div>`;

    const ghReadmeText = `# Hi, I'm ${p.name || "DevOps Engineer"} 👋

**DevOps / Cloud Engineer** | Ubuntu • Docker • GitHub Actions • ${p.cloud} • Terraform • Kubernetes • ArgoCD
🌍 **Open to:** Portugal (Lisbon / Porto / Braga), Remote EU & Part-Time Freelance Services
🔗 **Live DevOps Portfolio:** https://${p.domain || "yourname.qzz.io"}

## 📊 12-Week DevOps Execution Progress
- ✅ **Roadmap Days Completed:** ${state.completedDays.length} / 84
- 🚀 **Daily Hands-On Projects:** ${(state.completedProjects || []).length} / 56
- 🧪 **Terminal Labs & Config Fixes:** ${state.completedMissions.length + state.completedConfigs.length} / ${D.terminalMissions.length + D.configChallenges.length}
- 🎯 **Target Certifications:** AZ-900 • Terraform Associate • AZ-104 • CKA

## 🛠 Core Stack
\`Linux (Ubuntu)\` \`Bash\` \`Git\` \`Docker\` \`GitHub Actions\` \`${p.cloud}\` \`Terraform\` \`Kubernetes\` \`Helm\` \`ArgoCD\` \`Trivy\` \`Prometheus\` \`Grafana\`

## 💼 Part-Time DevOps Services
- Custom Domain + Cloudflare DNS / SSL / WAF Setup
- Dockerizing & Hardening Apps (Multi-Stage + Non-Root)
- Secure GitHub Actions CI/CD + Auto-Deploy Pipelines
- ${p.cloud} Infrastructure as Code (Terraform) & Kubernetes Troubleshooting
`;
    document.getElementById("ghReadmePreview").textContent = ghReadmeText;
    document.getElementById("copyGhReadmeBtn").onclick = () => copyText(ghReadmeText, "GitHub Profile README.md copied!");
    document.getElementById("dlGhReadmeBtn").onclick = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ghReadmeText], { type: "text/markdown" }));
      a.download = "README.md";
      a.click();
      toast("README.md downloaded!");
    };

    document.getElementById("profileForm").onsubmit = (e) => {
      e.preventDefault();
      state.profile.name = document.getElementById("setName").value.trim() || "DevOpsHub";
      state.profile.domain = document.getElementById("setDomain").value.trim() || "yourname.qzz.io";
      state.profile.cloud = document.getElementById("setCloud").value;
      state.profile.dailyHours = document.getElementById("setHours").value;
      state.profile.geminiKey = document.getElementById("setGeminiKey").value.trim();
      state.profile.geminiModel = document.getElementById("setGeminiModel").value.trim() || "gemini-3.8-flash";
      saveState();
      toast("Settings saved! 🚀");
    };

    document.getElementById("exportBtn").onclick = () => {
      const safeClone = structuredClone(state);
      safeClone.profile.geminiKey = ""; // Never export API keys into JSON backups
      const blob = new Blob([JSON.stringify(safeClone, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `devops-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      toast("JSON backup downloaded (API key excluded for safety)");
    };

    document.getElementById("importInput").onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          const keepKey = state.profile.geminiKey;
          state = { ...structuredClone(defaultState), ...imported, profile: { ...defaultState.profile, ...(imported.profile || {}), geminiKey: keepKey } };
          saveState();
          toast("Backup restored!");
          renderSettings();
        } catch {
          toast("Invalid JSON file!");
        }
      };
      reader.readAsText(file);
    };

    document.getElementById("resetAllBtn").onclick = () => {
      if (confirm("Pakka sab progress reset karni hai?")) {
        state = structuredClone(defaultState);
        window.DevOpsTerminal.reset();
        saveState();
        toast("Progress reset ho gayi");
        switchView("dashboard");
      }
    };
  }

  // ---------- GLOBAL EVENT DELEGATION ----------
  document.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-day]");
    if (toggleBtn) {
      e.stopPropagation();
      toggleDayComplete(Number(toggleBtn.dataset.toggleDay));
      return;
    }
    const openDay = e.target.closest("[data-open-day]");
    if (openDay) {
      openDayModal(Number(openDay.dataset.openDay));
      return;
    }
    const go = e.target.closest("[data-goto]");
    if (go) {
      switchView(go.dataset.goto);
      return;
    }
    const nav = e.target.closest(".nav-item[data-view]");
    if (nav) {
      switchView(nav.dataset.view);
    }
  });

  // ---------- INTERACTIVE 10-STEP TUTORIAL TOUR ----------
  const tourSteps = [
    {
      view: "dashboard",
      title: "1. Welcome! Kahaan Se Start Karein? 🚀",
      desc: "Ye aapka **All-in-One 12-Week DevOps Hub** hai. Topbar mein `? Tutorial` button hamesha available hai. **Roz ka winning formula:** 10 min Lesson → 20 min Live Linux/Lab → 10 min Quiz/Mock → 5 min Revision!",
      action: "Start Order: Pehle Settings save karo → phir Day 1 kholo!"
    },
    {
      view: "settings",
      title: "2. Settings, FreeDomain & README Gen ⚙",
      desc: "Sabse pehle yahan apna **asli Name**, **DigitalPlat FreeDomain** (`yourname.qzz.io`), aur **Primary Cloud** (`Azure` / `AWS` / `GCP`) save karo. Neeche **GitHub Profile `README.md` Generator** aapke live stats se profile auto-banta hai!",
      action: "Optional: Unlimited live AI jawab ke liye apni free Gemini API key bhi yahan lagti hai."
    },
    {
      view: "roadmap",
      title: "3. 12-Week Roadmap (84 Days) ☰",
      desc: "Month 1 (Core & CI/CD) → Month 2 (Azure, Terraform, K8s, GitOps) → Month 3 (SRE, Capstone & Portugal). Kisi bhi **Day row** pe click karo: Roman Urdu lesson, command, interview Q&A, notes, aur LinkedIn post ready milega!",
      action: "Checkbox tick karte hi XP + Streak auto-update hota hai."
    },
    {
      view: "labs",
      title: "4. Live Linux & CLI Sandbox $_",
      desc: "Browser ke andar **real stateful Linux shell**! `mkdir`, `echo >`, `cp`, `rm`, pipes (`grep | awk | sort | uniq -c`), `chmod`, `apt`, `az`, `docker`, `terraform`, `kubectl` — **`Tab` autocomplete** aur **`↺ Reset Linux FS`** ke sath!",
      action: "16 missions Basic → Advanced → Pro → Experienced + 24-command Cheat Sheet (`$_ Run Live`)!"
    },
    {
      view: "studio",
      title: "5. Cloud & CI/CD Studio (Live Sim) ☁",
      desc: "Asli platform jaisa feel! **GitHub Actions Runner** mein `▶ Run Workflow` dabao (Trivy failure drill bhi try karo!). **Azure Portal Simulator** (`West Europe`) mein VMs/ACR/AKS add karke synced `az` CLI run karo!",
      action: "Real Linux kernel ke liye Ubuntu tab mein WSL2 & Codespaces commands diye hain."
    },
    {
      view: "projects",
      title: "6. 56 Daily Projects (Week 5–12) ▤",
      desc: "2nd month (**Week 5 Day 29**) se **roz 1 real project**! Har card mein exact goal, copyable command, **`$_ Run Cmd`**, aur **Portugal CV-ready bullet** milta hai.",
      action: "Filter pills (W5–W12 & Basic→Enterprise) se daily focus easy rehta hai."
    },
    {
      view: "certs",
      title: "7. Certifications & Week-1 Job Launch ★",
      desc: "Portugal/EU top certs: **AZ-900 → Terraform Associate → AZ-104 → CKA → AZ-400**. Official exams vendor portals se dene hote hain — yahan aapka **100% syllabus tracker**, **Week-1 Job Checklist**, aur printable Milestone Card hai!",
      action: "Start with Week-1 checklist Day 1 se hi!"
    },
    {
      view: "arena",
      title: "8. Quiz, Incidents & Mock Interview ⚡",
      desc: "3 powerful tabs: **16 DevOps MCQs**, **3 SEV-1/SEV-2 Production Incidents**, aur **9 Timed English Mock Interviews** (`90s`/`120s` countdown + Model Answer + `Confident / Needs Practice` rating!).",
      action: "Galat quiz ya `Needs Practice` sawal automatically Dashboard ke 5-Min Revision Queue mein jaate hain."
    },
    {
      view: "mentor",
      title: "9. Roman Urdu DevOps Mentor ✦",
      desc: "Kisi bhi page par upar **`✦ Ask Roman Urdu`** button dabao — bina page chhode quick drawer khul jayega! Offline mode 100% free hai; optional Gemini key se har custom sawal ka live AI jawab bhi milta hai.",
      action: "Try asking: \"CrashLoopBackOff kaise fix karein?\" ya \"Portugal visa aur CV\""
    },
    {
      view: "portugal",
      title: "10. Career, Visa & Global Freelance ✈",
      desc: "2 tabs: **Portugal & EU Jobs / Visa** (CV checker, D3/Tech Visa, Job Tracker) aur **Global Part-Time Services** (6 EUR packages, Client Proposals, **Client Delivery Kit `.md`**, aur Lead Tracker!).",
      action: "READY? Neeche 'Open Day 1 Now!' dabao aur apni 12-week journey start karo! 🎉"
    }
  ];

  function clearTourHighlights() {
    document.querySelectorAll(".nav-item.tour-highlight").forEach((el) => el.classList.remove("tour-highlight"));
  }

  function renderTour() {
    const card = document.getElementById("tourCard");
    if (!card) return;
    const step = tourSteps[tourIdx];
    clearTourHighlights();
    switchView(step.view);
    const activeNav = document.querySelector(`.nav-item[data-view="${step.view}"]`);
    if (activeNav) activeNav.classList.add("tour-highlight");

    card.classList.remove("hidden");
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
        <span class="badge amber">Tutorial • Step ${tourIdx + 1}/${tourSteps.length}</span>
        <button class="icon-btn" id="tourCloseBtn" style="width:28px;height:28px;font-size:13px;" title="Close Tutorial">✕</button>
      </div>
      <div class="tour-dots">
        ${tourSteps.map((_, i) => `<button class="tour-dot ${i === tourIdx ? "active" : i < tourIdx ? "seen" : ""}" data-tour-go="${i}">${i + 1}</button>`).join("")}
      </div>
      <h3 style="margin:0 0 7px;font-size:16px;font-weight:800;">${esc(step.title)}</h3>
      <p style="margin:0;font-size:13px;line-height:1.55;color:var(--text-dim);">${formatRichText(step.desc)}</p>
      <div class="tour-tip">💡 ${formatRichText(step.action)}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <button class="btn sm" id="tourSkipBtn">Skip</button>
        <div style="display:flex;gap:7px;">
          ${tourIdx > 0 ? `<button class="btn sm" id="tourPrevBtn">← Back</button>` : ""}
          ${tourIdx < tourSteps.length - 1
            ? `<button class="btn sm primary" id="tourNextBtn">Next →</button>`
            : `<button class="btn sm primary" id="tourFinishBtn">🚀 Open Day 1 Now!</button>`}
        </div>
      </div>`;

    document.getElementById("tourCloseBtn").onclick = closeTour;
    document.getElementById("tourSkipBtn").onclick = closeTour;
    document.querySelectorAll("[data-tour-go]").forEach((b) => {
      b.onclick = () => { tourIdx = Number(b.dataset.tourGo); renderTour(); };
    });
    const prevBtn = document.getElementById("tourPrevBtn");
    if (prevBtn) prevBtn.onclick = () => { tourIdx = Math.max(0, tourIdx - 1); renderTour(); };
    const nextBtn = document.getElementById("tourNextBtn");
    if (nextBtn) nextBtn.onclick = () => { tourIdx = Math.min(tourSteps.length - 1, tourIdx + 1); renderTour(); };
    const finBtn = document.getElementById("tourFinishBtn");
    if (finBtn) finBtn.onclick = () => { closeTour(); switchView("roadmap"); openDayModal(1); };
  }

  function startTour(fromStep = 0) {
    tourIdx = fromStep;
    renderTour();
  }

  function closeTour() {
    const card = document.getElementById("tourCard");
    if (card) card.classList.add("hidden");
    clearTourHighlights();
    state.tutorialSeen = true;
    saveState();
  }

  document.getElementById("dayModalBackdrop").onclick = (e) => {
    if (e.target.id === "dayModalBackdrop") closeDayModal();
  };
  document.getElementById("startTutorialBtn").onclick = () => startTour(0);
  document.getElementById("quickMentorBtn").onclick = openDrawer;
  document.getElementById("closeDrawerBtn").onclick = closeDrawer;
  document.getElementById("mentorDrawerBackdrop").onclick = closeDrawer;
  document.getElementById("menuToggle").onclick = () => document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("drawerQuickChips").querySelectorAll(".chip").forEach((c) => {
    c.onclick = () => sendMentorQuestion(c.dataset.q, true);
  });
  document.getElementById("drawerForm").onsubmit = (e) => {
    e.preventDefault();
    const inp = document.getElementById("drawerInput");
    const val = inp.value;
    inp.value = "";
    sendMentorQuestion(val, true);
  };

  document.getElementById("themeToggle").onclick = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    saveState();
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDayModal();
      closeDrawer();
      closeUbuntuDesktop();
      const tc = document.getElementById("tourCard");
      if (tc && !tc.classList.contains("hidden")) closeTour();
    }
  });

  // ---------- CLIENT-SIDE LOGIN GATE (SHA-256) ----------
  const AUTH_KEY = "devops_hub_auth_v1";
  const AUTH_USER = "allauddin raza";
  const AUTH_PASS_SHA256 = "7df82b37de020eeadaafe229e4e220f1ec2dd21e2da0b72fa227ba4abbb80593";

  async function sha256Hex(str) {
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    return ""; // fallback handled below for non-secure contexts
  }

  function isAuthenticated() {
    return localStorage.getItem(AUTH_KEY) === "1" || sessionStorage.getItem(AUTH_KEY) === "1";
  }

  let appInitialized = false;
  function unlockApp() {
    document.getElementById("loginGate").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");
    if (!appInitialized) {
      appInitialized = true;
      updateSidebarStats();
      renderDashboard();
      if (!state.tutorialSeen) {
        setTimeout(() => {
          if (currentView === "dashboard" && document.getElementById("tourCard").classList.contains("hidden")) {
            startTour(0);
          }
        }, 500);
      }
    }
  }

  function lockApp() {
    localStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(AUTH_KEY);
    closeDayModal();
    closeDrawer();
    closeUbuntuDesktop();
    document.getElementById("appShell").classList.add("hidden");
    document.getElementById("loginGate").classList.remove("hidden");
    document.getElementById("loginPass").value = "";
    document.getElementById("loginError").classList.add("hidden");
  }

  document.getElementById("togglePassVis").onclick = () => {
    const inp = document.getElementById("loginPass");
    inp.type = inp.type === "password" ? "text" : "password";
  };
  document.getElementById("logoutBtn").onclick = lockApp;
  document.getElementById("loginForm").onsubmit = async (e) => {
    e.preventDefault();
    const u = document.getElementById("loginUser").value.trim().toLowerCase().replace(/\s+/g, " ");
    const p = document.getElementById("loginPass").value;
    const errEl = document.getElementById("loginError");
    const hash = await sha256Hex(p);

    if (u === AUTH_USER && hash === AUTH_PASS_SHA256) {
      if (document.getElementById("loginRemember").checked) localStorage.setItem(AUTH_KEY, "1");
      else sessionStorage.setItem(AUTH_KEY, "1");
      errEl.classList.add("hidden");
      unlockApp();
    } else if (!hash) {
      errEl.textContent = "Please open via http://127.0.0.1:8000 or HTTPS (Web Crypto required).";
      errEl.classList.remove("hidden");
    } else {
      errEl.textContent = "Galat Username ya Password! Dobara try karein.";
      errEl.classList.remove("hidden");
    }
  };

  // Init
  document.documentElement.setAttribute("data-theme", state.theme || "dark");
  if (isAuthenticated()) unlockApp();
})();
