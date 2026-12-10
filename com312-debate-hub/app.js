(() => {
  const DATA = window.DEBATE_DATA;
  const STORAGE_KEY = "com312_debate_state_v1";

  const state = {
    side: "aff", // "aff" | "neg"
    roundIndex: 0,
    remainingSec: DATA.rounds[0].duration,
    running: false,
    soundOn: true,
    cardFilter: "mine", // "mine" | "opp" | "all"
    cardSearch: "",
    usedCards: [],
    loggedClaims: [], // { id, text, time, countered, doorOpened }
    queue: [], // { id, title, detail, cards: [] }
    notes: [] // { id, text, from, senderId, time }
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
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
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
      // Ignore autoplay blocks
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
          notes: state.notes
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
          notes: state.notes
        }
      });
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.side === "aff" || parsed.side === "neg") state.side = parsed.side;
      if (typeof parsed.roundIndex === "number" && DATA.rounds[parsed.roundIndex]) {
        state.roundIndex = parsed.roundIndex;
        state.remainingSec = DATA.rounds[state.roundIndex].duration;
      }
      if (Array.isArray(parsed.usedCards)) state.usedCards = parsed.usedCards;
      if (Array.isArray(parsed.loggedClaims)) state.loggedClaims = parsed.loggedClaims;
      if (Array.isArray(parsed.queue)) state.queue = parsed.queue;
      if (Array.isArray(parsed.notes)) state.notes = parsed.notes;
    } catch {
      // Ignore corrupt storage
    }
  }

  function setSide(side) {
    state.side = side;
    document.body.classList.toggle("side-aff", side === "aff");
    document.body.classList.toggle("side-neg", side === "neg");
    $("btnSideAff").classList.toggle("active", side === "aff");
    $("btnSideNeg").classList.toggle("active", side === "neg");

    renderRoundPills();
    renderQuickClaims();
    renderPlanCard();
    renderCards();
    renderCrossEx();
    analyzeOpponentInput();
    saveState(false);
  }

  function selectRound(idx) {
    pauseTimer();
    state.roundIndex = idx;
    state.remainingSec = DATA.rounds[idx].duration;
    renderRoundPills();
    renderTimerUI();
    analyzeOpponentInput();
    saveState(false);
  }

  function startTimer() {
    if (state.running) return;
    if (state.remainingSec <= 0) {
      state.remainingSec = DATA.rounds[state.roundIndex].duration;
    }
    state.running = true;
    lastTickTs = Date.now();
    $("btnTimerToggle").textContent = "⏸ Pause";
    $("btnMiniToggle").textContent = "⏸ Pause";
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
    $("btnMiniToggle").textContent = "▶ Start";
  }

  function renderRoundPills() {
    const container = $("roundPills");
    container.innerHTML = DATA.rounds
      .map((r, i) => {
        const isActive = i === state.roundIndex;
        const isMine = r.side === state.side || r.side === "both";
        return `<button class="round-pill ${isActive ? "active" : ""} ${isMine ? "my-turn" : ""}" data-round="${i}">
          ${escapeHtml(r.shortName)} (${r.duration >= 60 ? `${r.duration / 60}m` : `${r.duration}s`})
        </button>`;
      })
      .join("");

    container.querySelectorAll(".round-pill").forEach((btn) => {
      btn.addEventListener("click", () => selectRound(Number(btn.dataset.round)));
    });
  }

  function renderTimerUI() {
    const r = DATA.rounds[state.roundIndex];
    const elapsed = Math.max(0, r.duration - state.remainingSec);
    const pct = Math.min(100, (elapsed / r.duration) * 100);

    $("currentRoundBadge").textContent = r.name;
    $("timerDisplay").textContent = formatTime(state.remainingSec);
    $("miniRoundName").textContent = r.shortName;
    $("miniTimerDisplay").textContent = formatTime(state.remainingSec);
    $("timerProgress").style.width = `${pct}%`;
    $("elapsedLabel").textContent = `${formatTime(elapsed)} elapsed`;

    const isWarn = state.remainingSec <= 30 && state.remainingSec > 10;
    const isCrit = state.remainingSec <= 10;
    $("timerDisplay").classList.toggle("warning", isWarn);
    $("timerDisplay").classList.toggle("critical", isCrit);
    $("miniTimerDisplay").classList.toggle("warning", isWarn);
    $("miniTimerDisplay").classList.toggle("critical", isCrit);

    const xexBadge = $("crossExBadge");
    xexBadge.textContent = r.allowCrossEx ? "Cross-Ex: Allowed" : "Cross-Ex: Locked";
    xexBadge.className = `rule-pill ${r.allowCrossEx ? "ok" : "locked"}`;

    const argsBadge = $("newArgsBadge");
    argsBadge.textContent = r.allowNewArgs ? "New Args: Allowed" : "New Args: NO (Unless Door Opened)";
    argsBadge.className = `rule-pill ${r.allowNewArgs ? "ok" : "locked"}`;

    $("ruleAlertText").textContent = r.ruleAlert;
    $("rebuttalGuardrail").classList.toggle("hidden", r.allowNewArgs);

    const specialBanner = $("specialAlertBanner");
    if (r.specialWindow && elapsed >= r.specialWindow.start && elapsed <= r.specialWindow.end) {
      specialBanner.textContent = `⚡ ${r.specialWindow.message}`;
      specialBanner.classList.remove("hidden");
    } else {
      specialBanner.classList.add("hidden");
    }

    const cue = r.cues.find((c) => elapsed >= c.start && elapsed <= c.end) || r.cues[r.cues.length - 1];
    if (cue) {
      $("activeCueLabel").textContent = cue.label;
      $("activeCueText").textContent = cue.text;
    }
  }

  function renderQuickClaims() {
    const playbooks = DATA.playbooks.filter((p) => p.forSide === state.side).slice(0, 6);
    const wrap = $("quickClaimChips");
    wrap.innerHTML = playbooks
      .map(
        (p) =>
          `<button class="chip" data-claim="${escapeHtml(p.opponentClaim)}">${escapeHtml(
            p.opponentClaim.length > 40 ? p.opponentClaim.slice(0, 38) + "…" : p.opponentClaim
          )}</button>`
      )
      .join("");

    wrap.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $("opponentInput").value = chip.dataset.claim;
        analyzeOpponentInput();
      });
    });
  }

  function matchPlaybooks(text) {
    const q = text.toLowerCase().trim();
    if (!q) return [];
    const tokens = q.split(/\W+/).filter((t) => t.length > 2);
    const sidePlaybooks = DATA.playbooks.filter((p) => p.forSide === state.side);

    return sidePlaybooks
      .map((pb) => {
        let score = 0;
        const claimLower = pb.opponentClaim.toLowerCase();
        if (claimLower.includes(q) || q.includes(claimLower)) score += 10;
        pb.keywords.forEach((kw) => {
          if (q.includes(kw.toLowerCase())) score += 4;
        });
        tokens.forEach((tok) => {
          if (claimLower.includes(tok) || pb.counterArgument.toLowerCase().includes(tok)) {
            score += 1;
          }
        });
        return { pb, score };
      })
      .filter((s) => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((s) => s.pb);
  }

  function matchCardsFallback(text) {
    const q = text.toLowerCase().trim();
    if (!q) return [];
    const tokens = q.split(/\W+/).filter((t) => t.length > 2);
    return DATA.cards
      .filter((c) => c.side === state.side || c.id === "N5")
      .map((c) => {
        let score = 0;
        const hay = `${c.title} ${c.quote} ${c.usage} ${c.tags.join(" ")}`.toLowerCase();
        tokens.forEach((t) => {
          if (hay.includes(t)) score += 1;
        });
        return { c, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map((x) => x.c);
  }

  function analyzeOpponentInput() {
    const text = $("opponentInput").value.trim();
    const area = $("matchedCountersArea");
    const r = DATA.rounds[state.roundIndex];
    const doorOpened = $("doorOpenedCheck").checked;

    if (!text) {
      area.innerHTML = `<div class="empty-state">Type or click a common claim above to see your best counter-argument, 3×5 card, and Cross-Ex trap question.</div>`;
      return;
    }

    const matches = matchPlaybooks(text);
    const rebuttalNote =
      !r.allowNewArgs && !doorOpened
        ? `<div class="pill-tag" style="align-self:flex-start;">⚠️ Rebuttal Check: Only use if responding to an earlier clash</div>`
        : !r.allowNewArgs && doorOpened
        ? `<div class="rule-pill ok" style="align-self:flex-start;">✓ Door Opened in Cross-Ex — Allowed in Rebuttal</div>`
        : "";

    if (matches.length === 0) {
      const cardFallbacks = matchCardsFallback(text);
      if (cardFallbacks.length === 0) {
        area.innerHTML = `<div class="empty-state">No direct match for "${escapeHtml(text)}". Check the <strong>3×5 Evidence Cards</strong> tab or save it to your round log.</div>`;
        return;
      }
      area.innerHTML = cardFallbacks
        .map(
          (c) => `
        <div class="match-card">
          ${rebuttalNote}
          <div class="match-title">Card ${c.id}: ${escapeHtml(c.title)}</div>
          <p class="match-body">${escapeHtml(c.usage)}</p>
          <div class="match-actions">
            <button class="ghost-btn small" onclick="window._app.focusCard('${c.id}')">👁️ Read Card ${c.id}</button>
            <button class="primary-btn small" onclick="window._app.pinCard('${c.id}')">+ Pin to Top 2</button>
          </div>
        </div>`
        )
        .join("");
      return;
    }

    area.innerHTML = matches
      .map((pb) => {
        const cardBtns = pb.recommendedCards
          .map((cid) => `<button class="ghost-btn small" onclick="window._app.focusCard('${cid}')">📄 Card ${cid}</button>`)
          .join("");
        return `
        <div class="match-card">
          ${rebuttalNote}
          <div class="match-title">Counter to: ${escapeHtml(pb.opponentClaim)}</div>
          <p class="match-body">${escapeHtml(pb.counterArgument)}</p>
          <div class="match-xex"><strong>⚡ Ask in Cross-Ex:</strong> "${escapeHtml(pb.crossExQuestion)}"</div>
          <div class="match-actions">
            ${cardBtns}
            <button class="primary-btn small" data-pin-pb="${pb.id}">+ Pin to Top 2</button>
          </div>
        </div>`;
      })
      .join("");

    area.querySelectorAll("[data-pin-pb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pb = DATA.playbooks.find((p) => p.id === btn.dataset.pinPb);
        if (pb) {
          pinItem(`Counter: ${pb.opponentClaim}`, pb.counterArgument, pb.recommendedCards);
        }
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
    renderLoggedClaims();
    saveState(true);
  }

  function renderLoggedClaims() {
    const wrap = $("loggedClaimsWrap");
    $("loggedCount").textContent = state.loggedClaims.length;
    wrap.classList.toggle("hidden", state.loggedClaims.length === 0);

    $("loggedClaimsList").innerHTML = state.loggedClaims
      .map(
        (c) => `
      <div class="logged-item ${c.countered ? "countered" : ""}">
        <div class="item-top">
          <span><strong>[${c.time}]</strong> ${escapeHtml(c.text)} ${c.doorOpened ? "<em>(Door Opened)</em>" : ""}</span>
        </div>
        <div class="item-actions">
          <button class="ghost-btn small" onclick="window._app.loadClaimToAnalyzer('${c.id}')">🔍 View Counter</button>
          <button class="ghost-btn small" onclick="window._app.toggleClaimCountered('${c.id}')">${c.countered ? "↩ Reopen" : "✓ Done"}</button>
          <button class="text-btn" onclick="window._app.deleteClaim('${c.id}')">Remove</button>
        </div>
      </div>`
      )
      .join("");
  }

  function pinItem(title, detail, cards = []) {
    state.queue.push({
      id: "q_" + Date.now() + Math.random().toString(16).slice(2, 6),
      title,
      detail,
      cards
    });
    renderQueue();
    saveState(true);
  }

  function renderQueue() {
    const list = $("queueList");
    if (state.queue.length === 0) {
      list.innerHTML = `<div class="empty-state small">Nothing pinned yet. Click <strong>+ Pin</strong> on any counter or 3×5 card.</div>`;
      return;
    }
    list.innerHTML = state.queue
      .map(
        (item, idx) => `
      <div class="queue-item">
        <div class="item-top">
          <strong>#${idx + 1} · ${escapeHtml(item.title)}</strong>
          <button class="text-btn" onclick="window._app.removeQueue('${item.id}')">✕</button>
        </div>
        <p>${escapeHtml(item.detail)}</p>
        ${
          item.cards && item.cards.length
            ? `<div class="item-actions">${item.cards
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
      feed.innerHTML = `<div class="micro-label" style="text-align:center; padding: 24px 8px;">No silent notes yet. Pass notes here so you don't distract class judges.</div>`;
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

  function renderPlanCard() {
    $("officialPlanQuote").textContent = `“${DATA.officialPlan.statement}”`;
    $("planWho").textContent = DATA.officialPlan.who;
    $("planMoney").textContent = DATA.officialPlan.money;
    $("closerLabel").textContent =
      state.side === "aff" ? "🏁 Affirmative Final Closing Statement" : "🏁 Negative Final Closing Statement";
    $("closerText").textContent = DATA.closers[state.side];
  }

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
      grid.innerHTML = `<div class="empty-state small">No 3×5 cards match "${escapeHtml(q)}".</div>`;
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

  function renderCrossEx() {
    $("crossExSideLabel").textContent = state.side === "aff" ? "Affirmative" : "Negative";
    $("crossExQuestionsList").innerHTML = DATA.crossEx[state.side]
      .map(
        (item, i) => `
      <div class="qa-item">
        <strong>Q${i + 1}:</strong> “${escapeHtml(item.q)}”
        <div style="margin-top:6px;">
          <button class="ghost-btn small" onclick="window._app.focusCard('${item.card}')">📄 Card ${item.card}</button>
        </div>
      </div>`
      )
      .join("");

    $("readyAnswersList").innerHTML = DATA.readyAnswers
      .map(
        (item) => `
      <div class="qa-item">
        <div><strong>If they ask:</strong> “${escapeHtml(item.q)}”</div>
        <div style="margin-top:5px; color:#6ee7b7;"><strong>Answer:</strong> ${escapeHtml(item.a)}</div>
      </div>`
      )
      .join("");
  }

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
        renderLoggedClaims();
        renderQueue();
        renderNotes();
        renderCards();
        saveState(false);
      }
    });
    conn.on("close", () => setSyncStatus("offline", "Partner disconnected (saved locally)."));
  }

  function hostRoom() {
    if (typeof window.Peer === "undefined") {
      setSyncStatus("offline", "PeerJS unavailable offline. Use Copy/Paste Snapshot.");
      return;
    }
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
  }

  function joinRoom() {
    if (typeof window.Peer === "undefined") {
      setSyncStatus("offline", "PeerJS unavailable offline. Use Copy/Paste Snapshot.");
      return;
    }
    const code = $("joinRoomInput").value.trim().toUpperCase();
    if (!code) return;
    isHost = false;
    setSyncStatus("connecting", `Joining room ${code}…`);
    if (peer) peer.destroy();
    peer = new window.Peer();
    peer.on("open", () => wireConnection(peer.connect(`COM312-${code}`)));
    peer.on("error", (err) => setSyncStatus("offline", `Could not join ${code} (${err.type}).`));
  }

  window._app = {
    focusCard,
    toggleUsedCard,
    pinCard,
    pinItem,
    loadClaimToAnalyzer: (id) => {
      const c = state.loggedClaims.find((x) => x.id === id);
      if (!c) return;
      $("opponentInput").value = c.text;
      $("doorOpenedCheck").checked = !!c.doorOpened;
      analyzeOpponentInput();
    },
    toggleClaimCountered: (id) => {
      const c = state.loggedClaims.find((x) => x.id === id);
      if (c) c.countered = !c.countered;
      renderLoggedClaims();
      saveState(true);
    },
    deleteClaim: (id) => {
      state.loggedClaims = state.loggedClaims.filter((x) => x.id !== id);
      renderLoggedClaims();
      saveState(true);
    },
    removeQueue: (id) => {
      state.queue = state.queue.filter((x) => x.id !== id);
      renderQueue();
      saveState(true);
    }
  };

  function init() {
    loadState();
    setSide(state.side);
    renderRoundPills();
    renderTimerUI();
    renderLoggedClaims();
    renderQueue();
    renderNotes();
    renderRulesModal();

    $("btnSideAff").addEventListener("click", () => setSide("aff"));
    $("btnSideNeg").addEventListener("click", () => setSide("neg"));

    $("btnTimerToggle").addEventListener("click", () => (state.running ? pauseTimer() : startTimer()));
    $("btnMiniToggle").addEventListener("click", () => (state.running ? pauseTimer() : startTimer()));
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
    $("btnMiniNext").addEventListener("click", () => selectRound((state.roundIndex + 1) % DATA.rounds.length));

    $("btnSoundToggle").addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      $("btnSoundToggle").textContent = state.soundOn ? "🔔" : "🔕";
    });

    // Menu Navigation
    document.querySelectorAll(".menu-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".menu-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
        btn.classList.add("active");
        $(btn.dataset.view).classList.add("active");
      });
    });

    $("opponentInput").addEventListener("input", analyzeOpponentInput);
    $("doorOpenedCheck").addEventListener("change", analyzeOpponentInput);
    $("btnLogClaim").addEventListener("click", () => {
      analyzeOpponentInput();
      logOpponentClaim();
    });
    $("btnClearClaims").addEventListener("click", () => {
      state.loggedClaims = [];
      renderLoggedClaims();
      saveState(true);
    });
    $("btnClearQueue").addEventListener("click", () => {
      state.queue = [];
      renderQueue();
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
        renderLoggedClaims();
        renderQueue();
        renderNotes();
        renderCards();
        saveState(false);
        $("syncStatusText").textContent = "Snapshot imported!";
      } catch {
        alert("Invalid snapshot JSON.");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
