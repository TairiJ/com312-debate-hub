(() => {
  const DATA = window.DEBATE_DATA;
  const STORAGE_KEY = "com312_debate_state_v1";

  const state = {
    side: "aff", // "aff" | "neg"
    activePage: "page-c1",
    drawerOpen: false,
    roundIndex: 0,
    remainingSec: DATA.rounds[0].duration,
    running: false,
    soundOn: true,
    cardFilter: "mine",
    cardSearch: "",
    usedCards: [],
    loggedClaims: [],
    queue: [],
    notes: [],
    oppIntakeBySide: { aff: "", neg: "" }
  };

  let timerInterval = null;
  let lastTickTs = null;
  let audioCtx = null;
  let peer = null;
  let conn = null;
  let isHost = false;

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function nowClock() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function playChime(freq = 660, duration = 0.25) {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore autoplay restriction
    }
  }

  function saveState(broadcast = true) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          side: state.side,
          roundIndex: state.roundIndex,
          usedCards: state.usedCards,
          loggedClaims: state.loggedClaims,
          queue: state.queue,
          notes: state.notes,
          oppIntakeBySide: state.oppIntakeBySide
        })
      );
    } catch {
      // Ignore storage quota errors
    }
    if (broadcast && conn && conn.open) {
      conn.send({
        type: "SYNC_STATE",
        payload: {
          usedCards: state.usedCards,
          loggedClaims: state.loggedClaims,
          queue: state.queue,
          notes: state.notes,
          oppIntakeBySide: state.oppIntakeBySide
        }
      });
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p.side === "aff" || p.side === "neg") state.side = p.side;
      if (typeof p.roundIndex === "number" && DATA.rounds[p.roundIndex]) {
        state.roundIndex = p.roundIndex;
        state.remainingSec = DATA.rounds[state.roundIndex].duration;
      }
      if (Array.isArray(p.usedCards)) state.usedCards = p.usedCards;
      if (Array.isArray(p.loggedClaims)) state.loggedClaims = p.loggedClaims;
      if (Array.isArray(p.queue)) state.queue = p.queue;
      if (Array.isArray(p.notes)) state.notes = p.notes;
      if (p.oppIntakeBySide && typeof p.oppIntakeBySide === "object") {
        state.oppIntakeBySide = {
          aff: String(p.oppIntakeBySide.aff || ""),
          neg: String(p.oppIntakeBySide.neg || "")
        };
      }
    } catch {
      // Ignore corrupt storage
    }
  }

  // --- SIDE SWITCHING ---
  function setSide(side) {
    state.side = side;
    document.body.classList.toggle("side-aff", side === "aff");
    document.body.classList.toggle("side-neg", side === "neg");
    $("btnSideAff").classList.toggle("active", side === "aff");
    $("btnSideNeg").classList.toggle("active", side === "neg");

    renderConstructive1();
    renderConstructive2();
    renderCrossEx();
    renderRebuttalPage();
    renderCards();
    renderDrawer();
    saveState(false);
  }

  // --- PERSISTENT TIMER ---
  function populateRoundSelect() {
    $("roundSelect").innerHTML = DATA.rounds
      .map((r, i) => `<option value="${i}">${escapeHtml(r.shortName)} · ${r.duration >= 60 ? `${r.duration / 60}m` : `${r.duration}s`}</option>`)
      .join("");
    $("roundSelect").value = String(state.roundIndex);
  }

  function selectRound(idx) {
    pauseTimer();
    state.roundIndex = idx;
    state.remainingSec = DATA.rounds[idx].duration;
    $("roundSelect").value = String(idx);
    renderTimerUI();
    renderConstructive1();
    renderRebuttalPage();
    renderCrossEx();
    saveState(false);
  }

  function startTimer() {
    if (state.running) return;
    if (state.remainingSec <= 0) state.remainingSec = DATA.rounds[state.roundIndex].duration;
    state.running = true;
    lastTickTs = Date.now();
    $("btnTimerToggle").textContent = "⏸ Pause";
    timerInterval = setInterval(() => {
      const now = Date.now();
      const dt = (now - lastTickTs) / 1000;
      lastTickTs = now;
      const prevSec = Math.ceil(state.remainingSec);
      state.remainingSec = Math.max(0, state.remainingSec - dt);
      const currSec = Math.ceil(state.remainingSec);

      if (prevSec > 30 && currSec === 30) playChime(587, 0.2);
      if (prevSec > 0 && currSec === 0) {
        playChime(880, 0.5);
        pauseTimer();
      }
      renderTimerUI();
    }, 250);
  }

  function pauseTimer() {
    state.running = false;
    clearInterval(timerInterval);
    timerInterval = null;
    $("btnTimerToggle").textContent = "▶ Start";
  }

  function renderTimerUI() {
    const r = DATA.rounds[state.roundIndex];
    const elapsed = Math.max(0, r.duration - state.remainingSec);
    const pct = Math.min(100, (elapsed / r.duration) * 100);

    $("timerDisplay").textContent = formatTime(state.remainingSec);
    $("timerProgress").style.width = `${pct}%`;

    const digits = $("timerDisplay");
    digits.classList.toggle("warning", state.remainingSec <= 30 && state.remainingSec > 10);
    digits.classList.toggle("critical", state.remainingSec <= 10);

    // Highlight active cue on C1 or Rebuttal if matching round is active
    highlightLiveCues(r.id, elapsed);
  }

  function highlightLiveCues(roundId, elapsed) {
    document.querySelectorAll(".timeline-item[data-round]").forEach((el) => {
      const matchRound = el.dataset.round === roundId;
      const s = Number(el.dataset.start);
      const e = Number(el.dataset.end);
      const isLive = matchRound && elapsed >= s && elapsed <= e;
      el.classList.toggle("live-cue", isLive);
      if (isLive && state.running && el.tagName === "DETAILS") {
        el.open = true;
      }
    });
  }

  // --- PAGE ROUTING ---
  function switchPage(pageId) {
    state.activePage = pageId;
    document.querySelectorAll(".menu-item").forEach((b) => b.classList.toggle("active", b.dataset.page === pageId));
    document.querySelectorAll(".page").forEach((p) => p.classList.toggle("active", p.id === pageId));

    if (pageId === "page-cards" && state.drawerOpen) {
      setDrawerOpen(false);
    } else {
      renderDrawer();
    }
  }

  function setDrawerOpen(open) {
    state.drawerOpen = open;
    $("contextDrawer").classList.toggle("collapsed", !open);
    document.querySelectorAll("[data-toggle-drawer]").forEach((btn) => btn.classList.toggle("open", open));
    if (open) renderDrawer();
  }

  // --- OPPONENT SPEECH INTAKE (WORKS FOR BOTH AFF & NEG) ---
  function getIntakeAnalysis() {
    const raw = ((state.oppIntakeBySide && state.oppIntakeBySide[state.side]) || "").trim();
    if (!raw) return null;
    const playbooks = matchPlaybooksForSide(raw, state.side, 5);
    const cards = matchKnowledgeBaseCardsForSide(raw, state.side, 6);
    return { raw, playbooks, cards };
  }

  function renderIntakeChips() {
    const chips =
      state.side === "neg"
        ? [
            "Precautionary Principle",
            "FDA for AI Analogy",
            "Market Failure & Externalities",
            "Algorithmic Bias & Audits",
            "Mandatory Watermarks",
            "30-Day Pre-Release Testing",
            "$500M Threshold",
            "Subsidiary Loophole ($500M)",
            "Super PACs & Authority",
            "Open-Source Edge Case ($500M)",
            "Whistleblower Protections",
            "RUI / China 2030 Plan",
            "Copyright & Training Data",
            "Energy & Data Centers",
            "3-Day Incident Reporting"
          ]
        : [
            "Shell companies pretend under $500M",
            "How ensure safety if AI funds regulators?",
            "Where does $500M come from?",
            "RUI / China 2030 Plan",
            "Stops innovation / hurts startups",
            "Watermarks can be stripped",
            "30-day delay",
            "Whistleblowers already protected",
            "State laws instead of federal",
            "Voluntary rules are enough"
          ];

    const wrap = $("intakeChips");
    if (!wrap) return;
    wrap.innerHTML = chips
      .map((label) => `<button type="button" class="chip" data-add-intake="${escapeHtml(label)}">+ ${escapeHtml(label)}</button>`)
      .join("");
    wrap.querySelectorAll("[data-add-intake]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cur = $("oppIntakeInput").value.trim();
        $("oppIntakeInput").value = cur ? `${cur}, ${btn.dataset.addIntake}` : btn.dataset.addIntake;
      });
    });
  }

  function renderBlueprintTimeline(containerId, roundId, cues) {
    $(containerId).innerHTML = cues
      .map((c, idx) => {
        const cardObjs = (c.cards || [])
          .map((cid) => DATA.cards.find((x) => x.id === cid))
          .filter(Boolean);

        const cardsHtml =
          cardObjs.length > 0
            ? `<div class="cue-cards-sub">
                <div class="cue-cards-label">Referenced Evidence Cards (${cardObjs.length})</div>
                ${cardObjs
                  .map(
                    (card) => `
                  <div class="cue-card-mini">
                    <div class="cue-card-mini-head">
                      <div>
                        <span class="card-id-badge ${card.side}">Card ${card.id}</span>
                        <strong style="margin-left:6px;">${escapeHtml(card.title)}</strong>
                      </div>
                      <div class="match-actions">
                        <button type="button" class="ghost-btn small" onclick="window._app.focusCard('${card.id}')">👁️ Focus</button>
                        <button type="button" class="primary-btn small" onclick="window._app.pinCard('${card.id}')">+ Pin</button>
                      </div>
                    </div>
                    <div class="cue-card-mini-source">Source: ${escapeHtml(card.source)}</div>
                    <div class="cue-card-mini-quote">${escapeHtml(card.quote)}</div>
                  </div>`
                  )
                  .join("")}
              </div>`
            : "";

        return `
        <details class="timeline-item" data-round="${roundId}" data-start="${c.start}" data-end="${c.end}" ${idx === 0 ? "open" : ""}>
          <summary class="bubble-summary">
            <span class="timeline-time" style="margin-bottom:0;">${escapeHtml(c.label)}</span>
            <span class="summary-chevron">▾</span>
          </summary>
          <div class="bubble-body">
            <div class="timeline-text">${escapeHtml(c.text)}</div>
            ${cardsHtml}
          </div>
        </details>`;
      })
      .join("");
  }

  // --- PAGE 1: 1ST CONSTRUCTIVE ---
  function renderConstructive1() {
    const roundId = state.side === "aff" ? "1ac" : "1nc";
    const r = DATA.rounds.find((x) => x.id === roundId);
    $("c1Title").textContent = r.name;
    $("c1RuleBanner").innerHTML = escapeHtml(r.ruleAlert);
    $("c1RuleBanner").className = `rule-callout ${state.side === "neg" ? "warn" : ""}`;

    const isNeg = state.side === "neg";
    $("intakeTitle").textContent = isNeg
      ? "🎙️ What Did Affirmative Say in Their 1AC?"
      : "🎙️ What Did Negative Say? (Structure 2AC, Cross-Ex & Rebuttal)";
    $("intakeDesc").innerHTML = isNeg
      ? `Type or paste their 1st Affirmative Speech—your <strong>1NC Blueprint, Cross-Ex Questions, 2NC Counters, and Final Rebuttal</strong> will automatically restructure around it.`
      : `Type or paste what the Negative team attacked or counter-proposed—your <strong>2AC Counters, Cross-Ex Questions, and Final Rebuttal</strong> will automatically structure around it.`;
    $("oppIntakeInput").placeholder = isNeg
      ? "e.g., 'They proposed an FDA-style AI agency, mandatory watermarks, 30-day testing, and argued the Precautionary Principle...'"
      : "e.g., 'They asked where the $500M comes from, said regulation kills innovation, and said watermarks can be stripped...'";

    $("oppIntakeInput").value = (state.oppIntakeBySide && state.oppIntakeBySide[state.side]) || "";
    renderIntakeChips();

    $("c1PlanCard").classList.toggle("hidden", state.side !== "aff");
    $("officialPlanQuote").textContent = `“${DATA.officialPlan.statement}”`;
    $("planWhat").textContent = DATA.officialPlan.what;
    $("planWho").textContent = DATA.officialPlan.who;
    $("planMoney").textContent = DATA.officialPlan.money;

    $("c1NegPlanCard").classList.toggle("hidden", state.side !== "neg");
    $("negPlanQuote").textContent = `“${DATA.negativePlan.statement}”`;
    $("negPlanWhy").textContent = DATA.negativePlan.whyBetter;
    $("negPlanWho").textContent = DATA.negativePlan.enforcedBy;
    $("negPlanCost").textContent = DATA.negativePlan.costAdvantage;

    const analysis = getIntakeAnalysis();
    $("btnResetIntake").classList.toggle("hidden", !analysis);
    if (analysis) {
      $("intakeMatchSummary").textContent = `Matched ${analysis.playbooks.length} playbooks & ${analysis.cards.length} cards across your debate.`;
    } else {
      $("intakeMatchSummary").textContent = "";
    }

    let cues = r.cues;
    if (isNeg && analysis && analysis.playbooks.length > 0) {
      const p1 = analysis.playbooks[0];
      const p2 = analysis.playbooks[1] || null;
      const p3 = analysis.playbooks[2] || null;
      cues = [
        {
          start: 0,
          end: 60,
          label: `0:00–1:00 | Poke Holes in Their 1AC`,
          text: `Attack their lead claim ("${p1.opponentClaim}"): ${p1.counterArgument}`,
          cards: p1.recommendedCards
        },
        {
          start: 60,
          end: 150,
          label: `1:00–2:30 | Contention 1: Dismantle Their Core Framework`,
          text: p2
            ? `Refute "${p2.opponentClaim}": ${p2.counterArgument}`
            : `Press innovation & feasibility flaws in their plan.`,
          cards: p2 ? p2.recommendedCards : analysis.cards.slice(0, 2).map((c) => c.id)
        },
        {
          start: 150,
          end: 210,
          label: `2:30–3:30 | Contention 2: Additional Holes & Innovation Cost`,
          text: p3
            ? `Refute "${p3.opponentClaim}": ${p3.counterArgument}`
            : `Reinforce global competitiveness (Card N3) and existing legal tools (Card N6 / N11).`,
          cards: p3 ? p3.recommendedCards : ["N3", "N6"]
        },
        {
          start: 210,
          end: 300,
          label: `3:30–5:00 | Counter-Proposal (Say "We counter-propose")`,
          text: `Say exact words "We counter-propose": Regulate criminal conduct, not code (Card N7), paired with ex-post strict liability & regulatory sandboxes (Card N11) instead of their 1AC plan.`,
          cards: ["N7", "N11"]
        }
      ];
    }

    renderBlueprintTimeline("c1Blueprint", r.id, cues);
  }

  function renderPreparedList() {
    const preps = DATA.preparedReinforcements[state.side] || [];
    const q = ($("prepSearch")?.value || "").toLowerCase().trim();
    const filtered = q
      ? preps.filter((item) => `${item.title} ${item.text} ${item.cards.join(" ")}`.toLowerCase().includes(q))
      : preps;

    const list = $("preparedReinforcementsList");
    if (filtered.length === 0) {
      list.innerHTML = `<div class="empty-hint">No prepared points match "${escapeHtml(q)}".</div>`;
      return;
    }

    list.innerHTML = filtered
      .map(
        (item, idx) => `
      <details class="prep-item" ${idx === 0 || q ? "open" : ""}>
        <summary class="bubble-summary">
          <strong>${escapeHtml(item.title)}</strong>
          <span class="summary-chevron">▾</span>
        </summary>
        <div class="bubble-body">
          <div>${escapeHtml(item.text)}</div>
          <div class="match-actions">
            ${item.cards
              .map((cid) => `<button type="button" class="ghost-btn small" onclick="window._app.focusCard('${cid}')">📄 Card ${cid}</button>`)
              .join("")}
            <button type="button" class="primary-btn small" data-pin-prep="${escapeHtml(item.title)}">+ Pin to Top 2</button>
          </div>
        </div>
      </details>`
      )
      .join("");

    list.querySelectorAll("[data-pin-prep]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = preps.find((p) => p.title === btn.dataset.pinPrep);
        if (item) pinItem(item.title, item.text, item.cards);
      });
    });
  }

  // --- PAGE 2: 2ND CONSTRUCTIVE & COUNTER-PREP ---
  function renderConstructive2() {
    $("c2Title").textContent = state.side === "aff" ? "2nd Affirmative Constructive" : "2nd Negative Constructive";

    // Section A: Prepared Reinforcements (Collapsible & searchable)
    renderPreparedList();

    // Section B: Live Typed Chips (Expanded & working for both sides)
    const playbooks = DATA.playbooks.filter((p) => p.forSide === state.side);
    const wrap = $("quickClaimChips");
    wrap.innerHTML = playbooks
      .map(
        (p) =>
          `<button type="button" class="chip" data-claim="${escapeHtml(p.opponentClaim)}">${escapeHtml(
            p.opponentClaim.length > 36 ? p.opponentClaim.slice(0, 34) + "…" : p.opponentClaim
          )}</button>`
      )
      .join("");

    wrap.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $("opponentInput").value = chip.dataset.claim;
        analyzeOpponentInput();
      });
    });
    analyzeOpponentInput();
  }

  function matchPlaybooksForSide(text, side, limit = 3) {
    const q = text.toLowerCase().trim();
    if (!q) return [];
    const tokens = q.split(/\W+/).filter((t) => t.length > 2);
    return DATA.playbooks
      .filter((p) => p.forSide === side)
      .map((pb) => {
        let score = 0;
        const claimLower = pb.opponentClaim.toLowerCase();
        if (claimLower.includes(q) || q.includes(claimLower)) score += 10;
        pb.keywords.forEach((kw) => {
          if (q.includes(kw.toLowerCase())) score += 4;
        });
        tokens.forEach((tok) => {
          if (claimLower.includes(tok) || pb.counterArgument.toLowerCase().includes(tok)) score += 1;
        });
        return { pb, score };
      })
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((s) => s.pb);
  }

  function matchPlaybooks(text) {
    return matchPlaybooksForSide(text, state.side, 2);
  }

  function matchKnowledgeBaseCardsForSide(text, side, limit = 3) {
    const q = text.toLowerCase().trim();
    if (!q) return [];
    const tokens = q.split(/\W+/).filter((t) => t.length > 2);
    return DATA.cards
      .filter((c) => c.side === side)
      .map((c) => {
        let score = 0;
        const hay = `${c.title} ${c.quote} ${c.usage} ${c.source} ${c.tags.join(" ")}`.toLowerCase();
        c.tags.forEach((tag) => {
          if (q.includes(tag.toLowerCase())) score += 4;
        });
        tokens.forEach((tok) => {
          if (hay.includes(tok)) score += 1;
        });
        return { c, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.c);
  }

  function matchKnowledgeBaseCards(text) {
    return matchKnowledgeBaseCardsForSide(text, state.side, 3);
  }

  function analyzeOpponentInput() {
    const text = $("opponentInput").value.trim();
    const area = $("matchedCountersArea");
    if (!text) {
      area.innerHTML = `<div class="empty-hint">Type the full sentence or argument they just said—this matches the meaning of what they argued (use the Side Drawer or All 3×5 Cards for keyword search).</div>`;
      return;
    }

    const matches = matchPlaybooks(text);

    if (matches.length === 0) {
      area.innerHTML = `<div class="empty-hint">No exact argument match for "${escapeHtml(text)}". Try describing their full argument (e.g., <em>shell companies, regulatory capture, watermarks, 30-day delay, $500M, China 2030</em>), or use the <strong>🔍 Keyword Card Search</strong> in the Side Drawer.</div>`;
      return;
    }

    const html = matches
      .map((pb) => {
        const cardBtns = pb.recommendedCards
          .map((cid) => `<button type="button" class="ghost-btn small" onclick="window._app.focusCard('${cid}')">📄 Card ${cid}</button>`)
          .join("");
        return `
        <div class="match-card from-typed">
          <div class="row-between">
            <div class="match-title">🎯 ${state.side === "neg" ? "Poke Hole in" : "Counter to"}: ${escapeHtml(pb.opponentClaim)}</div>
            <span class="live-badge">FROM WHAT YOU TYPED</span>
          </div>
          <p class="match-body">${escapeHtml(pb.counterArgument)}</p>
          <div class="match-xex"><strong>⚡ Cross-Ex Trap:</strong> "${escapeHtml(pb.crossExQuestion)}"</div>
          <div class="match-actions">
            ${cardBtns}
            <button type="button" class="primary-btn small" data-pin-pb="${pb.id}">+ Pin to Top 2</button>
          </div>
        </div>`;
      })
      .join("");

    area.innerHTML = html;

    area.querySelectorAll("[data-pin-pb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pb = DATA.playbooks.find((p) => p.id === btn.dataset.pinPb);
        if (pb) pinItem(`Counter: ${pb.opponentClaim}`, pb.counterArgument, pb.recommendedCards);
      });
    });
  }

  function logOpponentClaim() {
    const text = $("opponentInput").value.trim();
    if (!text) return;
    state.loggedClaims.unshift({
      id: "cl_" + Date.now(),
      text,
      time: nowClock(),
      countered: false,
      doorOpened: $("doorOpenedCheck").checked
    });
    if (state.drawerOpen) renderDrawer();
    saveState(true);
  }

  // --- PAGE 3: CROSS-EX ---
  function renderCrossEx() {
    const r = DATA.rounds[state.roundIndex];
    const banner = $("xexStatusBanner");
    if (r.allowCrossEx) {
      banner.className = "rule-callout";
      banner.innerHTML = `<strong>Cross-Ex Allowed Now:</strong> Ask short, sharp questions that force a clear <strong>YES</strong> or <strong>NO</strong> answer.`;
    } else {
      banner.className = "rule-callout warn";
      banner.innerHTML = `<strong>Cross-Ex Locked (${escapeHtml(r.shortName)}):</strong> Questions are only allowed up until the final rebuttal.`;
    }

    $("crossExSideLabel").textContent = state.side === "aff" ? "Affirmative" : "Negative";
    const analysis = getIntakeAnalysis();
    let qs = DATA.crossEx[state.side];
    if (analysis && analysis.playbooks.length > 0) {
      const customQs = analysis.playbooks.map((pb) => ({
        q: pb.crossExQuestion,
        card: pb.recommendedCards[0] || (state.side === "aff" ? "A13" : "N7"),
        custom: true
      }));
      qs = [...customQs, ...qs];
    }

    $("crossExQuestionsList").innerHTML = qs
      .map(
        (item, i) => `
      <div class="qa-item" ${item.custom ? 'style="border-color: var(--accent);"' : ""}>
        <div><strong>${item.custom ? "🎯 Targeted Trap " : ""}Q${i + 1}:</strong> “${escapeHtml(item.q)}”</div>
        <div><button class="ghost-btn small" onclick="window._app.focusCard('${item.card}')">📄 Card ${item.card}</button></div>
      </div>`
      )
      .join("");

    $("readyAnswersList").innerHTML = DATA.readyAnswers
      .map(
        (item) => `
      <div class="qa-item">
        <div><strong>If they ask:</strong> “${escapeHtml(item.q)}”</div>
        <div style="color:#6ee7b7;"><strong>Answer:</strong> ${escapeHtml(item.a)}</div>
      </div>`
      )
      .join("");
  }

  // --- PAGE 4: HUDDLE & NOTES ---
  function pinItem(title, detail, cards = []) {
    state.queue.push({
      id: "q_" + Date.now() + Math.random().toString(16).slice(2, 6),
      title,
      detail,
      cards
    });
    renderQueue();
    if (state.drawerOpen) renderDrawer();
    saveState(true);
  }

  function renderQueue() {
    const list = $("queueList");
    if (state.queue.length === 0) {
      list.innerHTML = `<div class="empty-hint">Nothing pinned yet. Pin counters or 3×5 cards from any section.</div>`;
      return;
    }
    list.innerHTML = state.queue
      .map(
        (item, idx) => `
      <div class="queue-item">
        <div class="row-between">
          <strong>#${idx + 1} · ${escapeHtml(item.title)}</strong>
          <button class="text-btn" onclick="window._app.removeQueue('${item.id}')">✕</button>
        </div>
        <p>${escapeHtml(item.detail)}</p>
        ${
          item.cards && item.cards.length
            ? `<div class="match-actions">${item.cards
                .map((cid) => `<button class="ghost-btn small" onclick="window._app.focusCard('${cid}')">📄 Card ${cid}</button>`)
                .join("")}</div>`
            : ""
        }
      </div>`
      )
      .join("");
  }

  function renderNotes() {
    const feed = $("notesFeed");
    if (state.notes.length === 0) {
      feed.innerHTML = `<div class="empty-hint" style="border:none;">No silent notes yet. Pass notes here so you don't distract class judges.</div>`;
      return;
    }
    feed.innerHTML = state.notes
      .map(
        (n) => `
      <div class="note-msg ${n.from === "partner" ? "partner" : "me"}">
        <span><strong>${n.from === "partner" ? "Partner" : "You"}:</strong> ${escapeHtml(n.text)}</span>
        <span class="note-time">${n.time}</span>
      </div>`
      )
      .join("");
    feed.scrollTop = feed.scrollHeight;
  }

  // --- PAGE 5: FINAL REBUTTAL ---
  function renderRebuttalPage() {
    const roundId = state.side === "aff" ? "1ar" : "1nr";
    const r = DATA.rounds.find((x) => x.id === roundId);
    $("rebTitle").textContent = r.name;

    const analysis = getIntakeAnalysis();
    let cues = r.cues;
    if (analysis && analysis.playbooks.length > 0) {
      const topTwo = analysis.playbooks.slice(0, 2);
      const topCardIds = [...new Set(topTwo.flatMap((pb) => pb.recommendedCards))];
      cues = [
        r.cues[0],
        {
          start: 45,
          end: 135,
          label: "0:45–2:15 | Top Two Clashes (Tailored to Their Speech)",
          text: topTwo
            .map((pb, idx) => `Clash #${idx + 1} (${pb.opponentClaim}): ${pb.counterArgument}`)
            .join("  •  "),
          cards: topCardIds
        },
        r.cues[2]
      ];
    }

    renderBlueprintTimeline("rebBlueprint", r.id, cues);

    $("closerLabel").textContent =
      state.side === "aff" ? "Affirmative Final Closing Statement" : "Negative Final Closing Statement";
    $("closerText").textContent = DATA.closers[state.side];
  }

  // --- PAGE 6: ALL 3x5 CARDS ---
  function renderCards() {
    const q = state.cardSearch.toLowerCase().trim();
    const filtered = DATA.cards.filter((c) => {
      if (state.cardFilter === "mine" && c.side !== state.side) return false;
      if (state.cardFilter === "opp" && c.side === state.side) return false;
      if (!q) return true;
      const hay = `${c.id} ${c.title} ${c.source} ${c.quote} ${c.usage} ${c.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    const grid = $("cardsGrid");
    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-hint">No 3×5 cards match "${escapeHtml(q)}".</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((c) => {
        const used = state.usedCards.includes(c.id);
        return `
        <article class="ev-card ${used ? "used" : ""}">
          <div class="ev-card-top">
            <span class="card-id-badge ${c.side}">Card ${c.id}</span>
            <span class="ev-source">${used ? "✓ Used" : c.side === "aff" ? "Affirmative" : "Negative"}</span>
          </div>
          <div class="ev-title">${escapeHtml(c.title)}</div>
          <div class="ev-source">${escapeHtml(c.source)}</div>
          <div class="ev-quote">${escapeHtml(c.quote)}</div>
          <div class="ev-usage">💡 ${escapeHtml(c.usage)}</div>
          <div class="ev-actions">
            <button class="ghost-btn small" onclick="window._app.focusCard('${c.id}')">👁️ Focus</button>
            <button class="ghost-btn small" onclick="window._app.toggleUsedCard('${c.id}')">${used ? "↩ Unmark" : "✓ Used"}</button>
            <button class="primary-btn small" onclick="window._app.pinCard('${c.id}')">+ Pin</button>
          </div>
        </article>`;
      })
      .join("");
  }

  // --- CONTEXTUAL EXPANDABLE SIDE DRAWER ---
  function renderDrawerCardHtml(c) {
    const used = state.usedCards.includes(c.id);
    return `
      <div class="drawer-card" style="${used ? "opacity:0.55" : ""}">
        <div class="row-between">
          <span class="card-id-badge ${c.side}">Card ${c.id}</span>
          <span class="muted-sm">${used ? "✓ Used" : ""}</span>
        </div>
        <strong>${escapeHtml(c.title)}</strong>
        <div style="color:var(--muted);">${escapeHtml(c.quote)}</div>
        <div class="match-actions">
          <button class="ghost-btn small" onclick="window._app.focusCard('${c.id}')">👁️ Read</button>
          <button class="primary-btn small" onclick="window._app.pinCard('${c.id}')">+ Pin</button>
        </div>
      </div>`;
  }

  function renderDrawer() {
    const body = $("drawerBody");
    const searchQ = ($("drawerCardSearch")?.value || "").toLowerCase().trim();
    if (searchQ) {
      $("drawerTitle").textContent = "Keyword Card Search";
      $("drawerSubtitle").textContent = `Searching all ${DATA.cards.length} cards`;
      const tokens = searchQ.split(/\W+/).filter(Boolean);
      const hits = DATA.cards
        .filter((c) => {
          const hay = `${c.id} ${c.title} ${c.source} ${c.quote} ${c.usage} ${c.tags.join(" ")}`.toLowerCase();
          return tokens.every((t) => hay.includes(t));
        })
        .sort((a, b) => (a.side === state.side ? -1 : 1) - (b.side === state.side ? -1 : 1));
      body.innerHTML = hits.length
        ? hits.map(renderDrawerCardHtml).join("")
        : `<div class="empty-hint">No cards match "${escapeHtml(searchQ)}".</div>`;
      return;
    }

    const page = state.activePage;
    let cardIds = [];
    let html = "";

    if (page === "page-c1") {
      const analysis = getIntakeAnalysis();
      $("drawerTitle").textContent = analysis ? "Matched Strategy Cards" : "1st Constructive Cards";
      $("drawerSubtitle").textContent = analysis
        ? "Tailored to opponent's speech"
        : state.side === "aff"
        ? "Cited in 1AC blueprint"
        : "Cited in 1NC blueprint";
      cardIds = analysis && analysis.cards.length
        ? analysis.cards.map((c) => c.id)
        : state.side === "aff"
        ? ["A1", "A2", "A3", "A4", "A5", "A6", "A8", "A13"]
        : ["N1", "N2", "N3", "N5", "N6", "N7"];
    } else if (page === "page-c2") {
      $("drawerTitle").textContent = "Rebuttal Cards & Saved Claims";
      $("drawerSubtitle").textContent = "Your counter cards + round log";
      cardIds = state.side === "aff" ? ["A2", "A3", "A5", "A6", "A7", "A8"] : ["N1", "N2", "N3", "N4", "N5", "N6", "N7"];
      if (state.loggedClaims.length > 0) {
        html += `<div class="card-label">Saved Opponent Claims (${state.loggedClaims.length})</div>`;
        html += state.loggedClaims
          .map(
            (c) => `
          <div class="drawer-card" style="${c.countered ? "opacity:0.5" : ""}">
            <div><strong>[${c.time}]</strong> ${escapeHtml(c.text)}</div>
            <div class="match-actions">
              <button class="ghost-btn small" onclick="window._app.loadClaimToAnalyzer('${c.id}')">🔍 Match</button>
              <button class="ghost-btn small" onclick="window._app.toggleClaimCountered('${c.id}')">${c.countered ? "↩" : "✓"}</button>
              <button class="text-btn" onclick="window._app.deleteClaim('${c.id}')">✕</button>
            </div>
          </div>`
          )
          .join("");
        html += `<div class="card-label" style="margin-top:6px;">Counter Cards</div>`;
      }
    } else if (page === "page-xex") {
      $("drawerTitle").textContent = "Cross-Ex Backing Cards";
      $("drawerSubtitle").textContent = "Evidence behind your sharp questions";
      cardIds = state.side === "aff" ? ["A2", "A3", "A5", "A6"] : ["N1", "N2", "N3", "N6"];
    } else if (page === "page-huddle") {
      $("drawerTitle").textContent = "Your Evidence Deck";
      $("drawerSubtitle").textContent = "Quick-pin cards for Top 2";
      cardIds = DATA.cards.filter((c) => c.side === state.side).map((c) => c.id);
    } else if (page === "page-reb") {
      $("drawerTitle").textContent = "Top 2 Queue & Cards";
      $("drawerSubtitle").textContent = "Pinned clashes for Final Rebuttal";
      if (state.queue.length > 0) {
        html += `<div class="card-label">Pinned Top 2 (${state.queue.length})</div>`;
        html += state.queue
          .map(
            (q, i) => `
          <div class="drawer-card">
            <strong>#${i + 1} · ${escapeHtml(q.title)}</strong>
            <div>${escapeHtml(q.detail)}</div>
          </div>`
          )
          .join("");
      }
      cardIds = DATA.cards.filter((c) => c.side === state.side).map((c) => c.id);
    }

    const cards = cardIds.map((id) => DATA.cards.find((c) => c.id === id)).filter(Boolean);
    html += cards.map(renderDrawerCardHtml).join("");
    body.innerHTML = html || `<div class="empty-hint">No items for this section.</div>`;
  }

  // --- MODALS ---
  function focusCard(cardId) {
    const c = DATA.cards.find((x) => x.id === cardId);
    if (!c) return;
    $("modalCardId").textContent = `Card ${c.id} (${c.side === "aff" ? "Affirmative" : "Negative"})`;
    $("modalCardId").className = `card-id-badge ${c.side}`;
    $("modalCardTitle").textContent = c.title;
    $("modalCardSource").textContent = `Source: ${c.source}`;
    $("modalCardQuote").textContent = c.quote;
    $("modalCardUsage").textContent = `💡 ${c.usage}`;
    const used = state.usedCards.includes(c.id);
    $("modalMarkUsed").textContent = used ? "↩ Unmark Used" : "✓ Mark Used";
    $("modalMarkUsed").onclick = () => {
      toggleUsedCard(c.id);
      focusCard(c.id);
    };
    $("modalPinCard").onclick = () => {
      pinCard(c.id);
      $("cardModal").classList.add("hidden");
    };
    $("cardModal").classList.remove("hidden");
  }

  function toggleUsedCard(cardId) {
    if (state.usedCards.includes(cardId)) {
      state.usedCards = state.usedCards.filter((id) => id !== cardId);
    } else {
      state.usedCards.push(cardId);
    }
    renderCards();
    if (state.drawerOpen) renderDrawer();
    saveState(true);
  }

  function pinCard(cardId) {
    const c = DATA.cards.find((x) => x.id === cardId);
    if (!c) return;
    pinItem(`Card ${c.id}: ${c.title}`, `${c.quote} (${c.source})`, [c.id]);
  }

  function renderRulesModal() {
    $("rulesModalBody").innerHTML = DATA.rules
      .map(
        (r) => `
      <div class="rule-row">
        <strong>${escapeHtml(r.title)}</strong>
        <p style="font-size:0.86rem; margin-top:4px; color:var(--muted);">${escapeHtml(r.detail)}</p>
      </div>`
      )
      .join("");
  }

  // --- PARTNER SYNC ---
  function setSyncStatus(mode, text) {
    $("syncDot").className = `status-dot ${mode}`;
    $("syncLabel").textContent = mode === "online" ? "Synced" : mode === "connecting" ? "Connecting…" : "Solo";
    $("syncStatusText").textContent = text;
  }

  function getDeviceId() {
    let id = sessionStorage.getItem("com312_dev_id");
    if (!id) {
      id = Math.random().toString(36).slice(2, 8);
      sessionStorage.setItem("com312_dev_id", id);
    }
    return id;
  }

  function wireConnection(connection) {
    conn = connection;
    conn.on("open", () => {
      setSyncStatus("online", "Connected live with partner!");
      if (isHost) saveState(true);
    });
    conn.on("data", (msg) => {
      if (msg && msg.type === "SYNC_STATE" && msg.payload) {
        const p = msg.payload;
        if (Array.isArray(p.usedCards)) state.usedCards = p.usedCards;
        if (Array.isArray(p.loggedClaims)) state.loggedClaims = p.loggedClaims;
        if (Array.isArray(p.queue)) state.queue = p.queue;
        if (Array.isArray(p.notes)) {
          state.notes = p.notes.map((n) => ({
            ...n,
            from: n.senderId === getDeviceId() ? "me" : "partner"
          }));
        }
        if (p.oppIntakeBySide && typeof p.oppIntakeBySide === "object") {
          state.oppIntakeBySide = {
            aff: String(p.oppIntakeBySide.aff || ""),
            neg: String(p.oppIntakeBySide.neg || "")
          };
          renderConstructive1();
          renderCrossEx();
          renderRebuttalPage();
        }
        renderQueue();
        renderNotes();
        renderCards();
        if (state.drawerOpen) renderDrawer();
        saveState(false);
      }
    });
    conn.on("close", () => setSyncStatus("offline", "Partner disconnected (saved locally)."));
  }

  function ensurePeerJs(cb) {
    if (typeof window.Peer !== "undefined") {
      cb();
      return;
    }
    setSyncStatus("connecting", "Loading live sync library…");
    const s = document.createElement("script");
    s.src = "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";
    s.onload = cb;
    s.onerror = () => setSyncStatus("offline", "PeerJS unavailable offline. Use Copy/Paste Snapshot.");
    document.head.appendChild(s);
  }

  function hostRoom() {
    ensurePeerJs(() => {
      const code = Math.random().toString(36).substring(2, 6).toUpperCase();
      isHost = true;
      setSyncStatus("connecting", `Creating room ${code}…`);
      if (peer) peer.destroy();
      peer = new window.Peer(`COM312-${code}`);
      peer.on("open", () => {
        $("hostRoomCode").textContent = code;
        $("hostRoomStatus").classList.remove("hidden");
        setSyncStatus("connecting", `Room ${code} ready. Waiting for partner…`);
      });
      peer.on("connection", (c) => wireConnection(c));
      peer.on("error", (err) => setSyncStatus("offline", `Sync error (${err.type}).`));
    });
  }

  function joinRoom() {
    const code = $("joinRoomInput").value.trim().toUpperCase();
    if (!code) return;
    ensurePeerJs(() => {
      isHost = false;
      setSyncStatus("connecting", `Joining room ${code}…`);
      if (peer) peer.destroy();
      peer = new window.Peer();
      peer.on("open", () => wireConnection(peer.connect(`COM312-${code}`)));
      peer.on("error", (err) => setSyncStatus("offline", `Could not join ${code} (${err.type}).`));
    });
  }

  window._app = {
    focusCard,
    toggleUsedCard,
    pinCard,
    pinItem,
    loadClaimToAnalyzer: (id) => {
      const c = state.loggedClaims.find((x) => x.id === id);
      if (!c) return;
      switchPage("page-c2");
      $("opponentInput").value = c.text;
      analyzeOpponentInput();
    },
    toggleClaimCountered: (id) => {
      const c = state.loggedClaims.find((x) => x.id === id);
      if (c) c.countered = !c.countered;
      if (state.drawerOpen) renderDrawer();
      saveState(true);
    },
    deleteClaim: (id) => {
      state.loggedClaims = state.loggedClaims.filter((x) => x.id !== id);
      if (state.drawerOpen) renderDrawer();
      saveState(true);
    },
    removeQueue: (id) => {
      state.queue = state.queue.filter((x) => x.id !== id);
      renderQueue();
      if (state.drawerOpen) renderDrawer();
      saveState(true);
    }
  };

  function init() {
    loadState();
    populateRoundSelect();
    setSide(state.side);
    renderTimerUI();
    renderQueue();
    renderNotes();
    renderRulesModal();

    $("btnSideAff").addEventListener("click", () => setSide("aff"));
    $("btnSideNeg").addEventListener("click", () => setSide("neg"));

    $("roundSelect").addEventListener("change", (e) => selectRound(Number(e.target.value)));
    $("btnTimerToggle").addEventListener("click", () => (state.running ? pauseTimer() : startTimer()));
    $("btnTimerReset").addEventListener("click", () => {
      pauseTimer();
      state.remainingSec = DATA.rounds[state.roundIndex].duration;
      renderTimerUI();
    });
    $("btnTimerPlus30").addEventListener("click", () => {
      state.remainingSec += 30;
      renderTimerUI();
    });
    $("btnNextRound").addEventListener("click", () => selectRound((state.roundIndex + 1) % DATA.rounds.length));

    $("btnSoundToggle").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      $("btnSoundToggle").textContent = state.soundOn ? "🔔" : "🔕";
    });

    // Menu Navigation
    document.querySelectorAll(".menu-item").forEach((btn) => {
      btn.addEventListener("click", () => switchPage(btn.dataset.page));
    });

    // Contextual Side Drawer
    document.querySelectorAll("[data-toggle-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => setDrawerOpen(!state.drawerOpen));
    });
    $("btnCloseDrawer").addEventListener("click", () => setDrawerOpen(false));

    // Opponent Speech Intake -> Structure Debate (Works for BOTH Aff & Neg)
    $("btnBuildDebatePlan").addEventListener("click", () => {
      const val = $("oppIntakeInput").value.trim();
      if (!val) {
        $("oppIntakeInput").focus();
        $("intakeMatchSummary").textContent = "Type or tap a topic above first.";
        return;
      }
      state.oppIntakeBySide[state.side] = val;
      renderConstructive1();
      renderCrossEx();
      renderRebuttalPage();
      $("opponentInput").value = val;
      analyzeOpponentInput();
      setDrawerOpen(true);
      saveState(true);
      const btn = $("btnBuildDebatePlan");
      btn.textContent = "✓ Debate Structured!";
      setTimeout(() => (btn.textContent = "⚡ Structure Debate Around This"), 1500);
    });
    $("btnResetIntake").addEventListener("click", () => {
      state.oppIntakeBySide[state.side] = "";
      $("oppIntakeInput").value = "";
      renderConstructive1();
      renderCrossEx();
      renderRebuttalPage();
      if (state.drawerOpen) renderDrawer();
      saveState(true);
    });

    $("drawerCardSearch").addEventListener("input", () => {
      if (!state.drawerOpen) setDrawerOpen(true);
      else renderDrawer();
    });

    $("prepSearch").addEventListener("input", renderPreparedList);
    $("btnToggleAllPrep").addEventListener("click", () => {
      const items = [...$("preparedReinforcementsList").querySelectorAll("details.prep-item")];
      const anyClosed = items.some((d) => !d.open);
      items.forEach((d) => (d.open = anyClosed));
      $("btnToggleAllPrep").textContent = anyClosed ? "Collapse All" : "Expand All";
    });

    $("opponentInput").addEventListener("input", analyzeOpponentInput);
    $("btnLogClaim").addEventListener("click", () => {
      const val = $("opponentInput").value.trim();
      if (!val) {
        $("opponentInput").focus();
        return;
      }
      analyzeOpponentInput();
      logOpponentClaim();
      if (!state.drawerOpen) setDrawerOpen(true);
      const btn = $("btnLogClaim");
      btn.textContent = "✓ Saved!";
      setTimeout(() => (btn.textContent = "Save Claim"), 1200);
    });
    $("btnClearQueue").addEventListener("click", () => {
      state.queue = [];
      renderQueue();
      if (state.drawerOpen) renderDrawer();
      saveState(true);
    });

    $("noteForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const text = $("noteInput").value.trim();
      if (!text) return;
      state.notes.push({
        id: "n_" + Date.now(),
        text,
        from: "me",
        senderId: getDeviceId(),
        time: nowClock()
      });
      $("noteInput").value = "";
      renderNotes();
      saveState(true);
    });

    $("cardSearch").addEventListener("input", (e) => {
      state.cardSearch = e.target.value;
      renderCards();
    });
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.cardFilter = btn.dataset.filter;
        renderCards();
      });
    });

    $("btnRulesModal").addEventListener("click", () => $("rulesModal").classList.remove("hidden"));
    $("btnSyncModal").addEventListener("click", () => $("syncModal").classList.remove("hidden"));
    document.querySelectorAll("[data-close]").forEach((el) => {
      el.addEventListener("click", () => $(el.dataset.close).classList.add("hidden"));
    });

    $("btnHostRoom").addEventListener("click", hostRoom);
    $("btnJoinRoom").addEventListener("click", joinRoom);
    $("btnCopyRoom").addEventListener("click", () => {
      navigator.clipboard?.writeText($("hostRoomCode").textContent);
      $("btnCopyRoom").textContent = "Copied!";
      setTimeout(() => ($("btnCopyRoom").textContent = "Copy"), 1500);
    });

    $("btnExportState").addEventListener("click", () => {
      const snap = JSON.stringify({
        usedCards: state.usedCards,
        loggedClaims: state.loggedClaims,
        queue: state.queue,
        notes: state.notes
      });
      navigator.clipboard?.writeText(snap);
      $("syncStatusText").textContent = "Snapshot copied!";
    });

    $("btnImportState").addEventListener("click", () => {
      const raw = prompt("Paste the Session Snapshot JSON from your partner:");
      if (!raw) return;
      try {
        const p = JSON.parse(raw);
        if (Array.isArray(p.usedCards)) state.usedCards = p.usedCards;
        if (Array.isArray(p.loggedClaims)) state.loggedClaims = p.loggedClaims;
        if (Array.isArray(p.queue)) state.queue = p.queue;
        if (Array.isArray(p.notes)) state.notes = p.notes;
        renderQueue();
        renderNotes();
        renderCards();
        if (state.drawerOpen) renderDrawer();
        saveState(false);
        $("syncStatusText").textContent = "Snapshot imported!";
      } catch {
        alert("Invalid snapshot JSON.");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
