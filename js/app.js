(function () {
  const STORAGE_KEY = "toeic_grammar_progress_v1";
  const JIMMY_META_KEY = "toeic_grammar_jimmy_v1";
  const BACKUP_LAST_KEY = "toeic_grammar_last_saved_v1";
  const BACKUP_PREFIX = "TOEIC_GRAMMAR_BACKUP::";
  const SOUND_KEY = "toeic_grammar_sound_v1";
  const mainEl = document.getElementById("mainContent");
  const brandHomeBtn = document.getElementById("brandHomeBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const sidebarEl = document.getElementById("sidebar");
  const sidebarHomeBtn = document.getElementById("sidebarHomeBtn");
  const sidebarTopicsEl = document.getElementById("sidebarTopics");
  const sidebarToggleBtn = document.getElementById("sidebarToggleBtn");
  const sidebarBackdrop = document.getElementById("sidebarBackdrop");

  let audioCtx = null;
  let soundEnabled = loadSoundPref();

  function loadSoundPref() {
    try {
      return localStorage.getItem(SOUND_KEY) !== "off";
    } catch {
      return true;
    }
  }

  function updateSoundBtn() {
    if (!soundToggleBtn) return;
    soundToggleBtn.classList.toggle("is-muted", !soundEnabled);
    soundToggleBtn.title = soundEnabled ? "Tắt âm thanh mèo kêu" : "Bật âm thanh mèo kêu";
    soundToggleBtn.innerHTML = `<i class="fa-solid ${soundEnabled ? "fa-volume-high" : "fa-volume-xmark"}"></i>`;
  }

  // Synthesize a cheerful cat meow ("mew~") with a gentle sparkle tail (zero external audio files).
  function playHappyMeow() {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      const gain2 = audioCtx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(510, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.11);
      osc.frequency.exponentialRampToValueAtTime(910, now + 0.19);
      osc.frequency.exponentialRampToValueAtTime(630, now + 0.36);

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(1020, now);
      osc2.frequency.exponentialRampToValueAtTime(1720, now + 0.11);
      osc2.frequency.exponentialRampToValueAtTime(1820, now + 0.19);
      osc2.frequency.exponentialRampToValueAtTime(1260, now + 0.36);
      gain2.gain.setValueAtTime(0.28, now);

      filter.type = "bandpass";
      filter.Q.setValueAtTime(2.6, now);
      filter.frequency.setValueAtTime(850, now);
      filter.frequency.exponentialRampToValueAtTime(2150, now + 0.12);
      filter.frequency.exponentialRampToValueAtTime(1150, now + 0.35);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.28, now + 0.04);
      gain.gain.setValueAtTime(0.24, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

      osc.connect(filter);
      osc2.connect(gain2);
      gain2.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.4);
      osc2.stop(now + 0.4);

      [1046.5, 1318.5].forEach((freq, i) => {
        const chime = audioCtx.createOscillator();
        const cg = audioCtx.createGain();
        const t = now + 0.24 + i * 0.07;
        chime.type = "sine";
        chime.frequency.setValueAtTime(freq, t);
        cg.gain.setValueAtTime(0.001, t);
        cg.gain.exponentialRampToValueAtTime(0.08, t + 0.02);
        cg.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        chime.connect(cg);
        cg.connect(audioCtx.destination);
        chime.start(t);
        chime.stop(t + 0.2);
      });
    } catch {
      // Ignore audio errors on restricted environments.
    }
  }

  // Gentle descending "bonk / sad mew" sound for wrong answers (zero external files).
  function playWrongSound() {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      [
        { f0: 360, f1: 270, t: 0, dur: 0.17, vol: 0.18 },
        { f0: 255, f1: 185, t: 0.14, dur: 0.22, vol: 0.16 }
      ].forEach(({ f0, f1, t, dur, vol }) => {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f0, now + t);
        osc.frequency.exponentialRampToValueAtTime(f1, now + t + dur);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(900, now + t);
        gain.gain.setValueAtTime(0.001, now + t);
        gain.gain.exponentialRampToValueAtTime(vol, now + t + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, now + t + dur);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + t);
        osc.stop(now + t + dur + 0.02);
      });
    } catch {
      // Ignore audio errors on restricted environments.
    }
  }

  function closeSidebar() {
    sidebarEl.classList.remove("is-open");
    sidebarBackdrop.classList.remove("is-open");
  }

  function renderSidebar() {
    sidebarHomeBtn.classList.toggle("is-active", state.view === "home");
    sidebarTopicsEl.innerHTML = window.TOEIC_GRAMMAR_TOPICS.map((t) => {
      const bank = getBank(t.id);
      const ready = bank.length > 0;
      const isActive = ready && state.view !== "home" && state.topicId === t.id;
      const st = ready ? calcStats(t.id, bank) : null;
      return `
        <button type="button" class="sidebar-item ${ready ? "" : "is-locked"} ${isActive ? "is-active" : ""}" ${ready ? `data-sb-topic="${t.id}"` : "disabled"}>
          <span class="sb-num">${String(t.id).padStart(2, "0")}</span>
          <span class="sb-label">${esc(t.title)}</span>
          <span class="sb-meta">${ready ? `${st.answered}/${st.total}` : "Sắp có"}</span>
        </button>
      `;
    }).join("");
    sidebarTopicsEl.querySelectorAll("[data-sb-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeSidebar();
        openTopic(Number(btn.dataset.sbTopic));
      });
    });
  }

  const state = {
    view: "home", // home | topic | practice
    topicId: null,
    mode: "set", // set | all | wrong
    setId: null,
    items: [],
    currentIndex: 0,
    filter: "all", // all | unanswered | correct | wrong
    justStampedId: null,
    progress: loadProgress()
  };

  const PAW_SVG = `<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><ellipse cx="16.5" cy="25" rx="6.3" ry="8.5" transform="rotate(-18 16.5 25)"/><ellipse cx="27" cy="15.5" rx="5.8" ry="8" transform="rotate(-7 27 15.5)"/><ellipse cx="39.5" cy="15.8" rx="5.8" ry="8" transform="rotate(8 39.5 15.8)"/><ellipse cx="49" cy="26" rx="6.2" ry="8.2" transform="rotate(20 49 26)"/><path d="M32 29c-9.8 0-16.5 7-16.5 14.3 0 5.5 4.2 9.2 9.6 9.2 3 0 4.8-1.5 6.9-1.5s3.9 1.5 6.9 1.5c5.4 0 9.6-3.7 9.6-9.2C48.5 36 41.8 29 32 29z"/></svg>`;

  function pawPill(val) {
    return `<span class="paw-inline">${val} ${PAW_SVG}</span>`;
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
      localStorage.setItem(BACKUP_LAST_KEY, new Date().toISOString());
    } catch {
      // Ignore storage quota errors in restricted browsers.
    }
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolveTargetPos(q) {
    const st = String(q.subtopic || "");
    if (/đại từ chủ ngữ/i.test(st)) return { label: "đại từ chủ ngữ", cls: "hl-pos-noun" };
    if (/đại từ tân ngữ/i.test(st)) return { label: "đại từ tân ngữ", cls: "hl-pos-verb" };
    if (/tính từ sở hữu/i.test(st)) return { label: "tính từ sở hữu", cls: "hl-pos-adj" };
    if (/đại từ sở hữu/i.test(st)) return { label: "đại từ sở hữu", cls: "hl-pos-gerund" };
    if (/đại từ phản thân/i.test(st)) return { label: "đại từ phản thân", cls: "hl-pos-adv" };
    if (/đại từ chỉ định/i.test(st)) return { label: "đại từ chỉ định", cls: "hl-pos-noun" };
    if (/thì hiện tại hoàn thành tiếp diễn/i.test(st)) return { label: "thì hiện tại hoàn thành tiếp diễn", cls: "hl-pos-gerund" };
    if (/thì hiện tại hoàn thành/i.test(st)) return { label: "thì hiện tại hoàn thành", cls: "hl-pos-gerund" };
    if (/thì hiện tại tiếp diễn/i.test(st)) return { label: "thì hiện tại tiếp diễn", cls: "hl-pos-verb" };
    if (/thì hiện tại đơn/i.test(st)) return { label: "thì hiện tại đơn", cls: "hl-pos-noun" };
    if (/thì quá khứ hoàn thành/i.test(st)) return { label: "thì quá khứ hoàn thành", cls: "hl-pos-adj" };
    if (/thì quá khứ tiếp diễn/i.test(st)) return { label: "thì quá khứ tiếp diễn", cls: "hl-pos-adv" };
    if (/thì quá khứ đơn/i.test(st)) return { label: "thì quá khứ đơn", cls: "hl-pos-adv" };
    if (/thì tương lai hoàn thành/i.test(st)) return { label: "thì tương lai hoàn thành", cls: "hl-pos-verb" };
    if (/thì tương lai tiếp diễn/i.test(st)) return { label: "thì tương lai tiếp diễn", cls: "hl-pos-gerund" };
    if (/thì tương lai đơn/i.test(st)) return { label: "thì tương lai đơn", cls: "hl-pos-noun" };
    if (/mạo từ/i.test(st)) return { label: "mạo từ", cls: "hl-pos-gerund" };
    if (/từ chỉ số lượng/i.test(st)) return { label: "từ chỉ số lượng", cls: "hl-pos-adv" };
    if (/từ hạn định/i.test(st)) return { label: "từ hạn định", cls: "hl-pos-noun" };
    if (/đại từ bất định/i.test(st)) return { label: "đại từ bất định", cls: "hl-pos-verb" };
    if (/danh động từ/i.test(st)) return { label: "danh động từ", cls: "hl-pos-gerund" };
    if (/danh từ/i.test(st)) return { label: "danh từ", cls: "hl-pos-noun" };
    if (/tính từ/i.test(st)) return { label: "tính từ", cls: "hl-pos-adj" };
    if (/trạng từ/i.test(st)) return { label: "trạng từ", cls: "hl-pos-adv" };
    if (/động từ/i.test(st)) return { label: "động từ", cls: "hl-pos-verb" };
    // Fallback for mixed ("Tổng hợp từ loại") or S-V Agreement: infer exact target phrase from explanation.
    const plain = String(q.explanation || "").replace(/<[^>]+>/g, " ");
    const m = plain.match(/(?:chọn|cần(?:\s+điền)?(?:\s+một)?|điền(?:\s+một)?|chia)\s+(bị động(?: hiện tại đơn| quá khứ đơn| hiện tại tiếp diễn| quá khứ tiếp diễn| hiện tại hoàn thành| quá khứ hoàn thành| tương lai hoàn thành| với khuyết thiếu)?|chủ động|động từ số ít|động từ số nhiều|danh động từ|danh từ|tính từ|trạng từ|động từ)/i);
    if (!m) return null;
    const hit = m[1].toLowerCase();
    if (hit.startsWith("bị động")) return { label: hit, cls: "hl-pos-adj" };
    if (hit === "chủ động") return { label: "chủ động", cls: "hl-pos-gerund" };
    const map = {
      "động từ số ít": "hl-pos-noun",
      "động từ số nhiều": "hl-pos-adj",
      "danh động từ": "hl-pos-gerund",
      "danh từ": "hl-pos-noun",
      "tính từ": "hl-pos-adj",
      "trạng từ": "hl-pos-adv",
      "động từ": "hl-pos-verb"
    };
    return map[hit] ? { label: hit, cls: map[hit] } : null;
  }

  // Highlight only the target part of speech inside text nodes (never inside HTML tags).
  function highlightTargetPos(q) {
    const html = String(q.explanation || "");
    const pos = resolveTargetPos(q);
    if (!pos) return html;
    const escaped = pos.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    // Avoid matching shorter "tính từ" inside "tính từ sở hữu" only? No, keep "danh từ" safe from "danh động từ".
    const re =
      pos.label === "danh từ"
        ? /(?<!\p{L})(danh từ)(?!\p{L})/giu
        : pos.label === "động từ"
          ? /(?<!danh\s)(?<!\p{L})(động từ)(?!\p{L})/giu
          : new RegExp(`(?<!\\p{L})(${escaped})(?!\\p{L})`, "giu");
    return html
      .split(/(<[^>]+>)/g)
      .map((part) =>
        part.startsWith("<")
          ? part
          : part.replace(re, `<span class="hl-pos ${pos.cls}">$1</span>`)
      )
      .join("");
  }

  function extractCluePhrases(q) {
    const exp = String(q.explanation || "");
    const raw = [...exp.matchAll(/<code>([^<]+)<\/code>/gi)].map((m) =>
      m[1].replace(/\s*\.{3}.*$/, "").replace(/\s*….*$/, "").trim()
    );
    const ansWord = String(q.options?.[q.answer] || "").trim().toLowerCase();
    const optSet = new Set(Object.values(q.options || {}).map((v) => String(v || "").trim().toLowerCase()));
    const stop = new Set(["a", "an", "the", "of", "to", "in", "on", "at", "is", "are", "was", "were", "be", "s", "v", "n", "o", "adj", "adv"]);
    const qLower = String(q.question || "").toLowerCase();
    const seen = new Set();
    const phrases = [];
    for (const p of raw) {
      const low = p.toLowerCase();
      if (p.length < 2 || p.length > 42) continue;
      // Skip formulas, slashes, Vietnamese words, or the answer/option itself.
      if (/[+/<>₀₁₂]|[^\x00-\x7F]/.test(p)) continue;
      if (/\b(?:sb|sth|v0|v-ing|v-ed|vo|n\s*ít|n\s*nhiều|oneself)\b/i.test(p)) continue;
      if (stop.has(low) || low === ansWord || optSet.has(low)) continue;
      if (seen.has(low) || !qLower.includes(low)) continue;
      seen.add(low);
      phrases.push(p);
    }
    // Longest phrases first so multi-word clues highlight cleanly without nested overlaps.
    return phrases.sort((a, b) => b.length - a.length).slice(0, 4);
  }

  function highlightCluesInSegment(escapedText, phrases) {
    if (!phrases.length) return escapedText;
    const alt = phrases
      .map((p) => esc(p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
      .join("|");
    const re = new RegExp(`(?<![A-Za-z0-9])(${alt})(?![A-Za-z0-9])`, "gi");
    return escapedText.replace(re, `<mark class="clue-hl">$1</mark>`);
  }

  function renderStemHtml(q, picked, isCorrect) {
    const blankHtml = picked
      ? `<span class="blank-slot ${isCorrect ? "is-correct" : "is-wrong"}">${esc(q.options[q.answer])}</span>`
      : `<span class="blank-slot">&nbsp;</span>`;
    const parts = String(q.question || "").split(/_{2,}/g);
    const phrases = picked ? extractCluePhrases(q) : [];
    return parts.map((seg) => highlightCluesInSegment(esc(seg), phrases)).join(blankHtml);
  }

  function getBank(topicId) {
    return window.TOEIC_GRAMMAR_BANKS[topicId] || [];
  }

  function getTopic(topicId) {
    return window.TOEIC_GRAMMAR_TOPICS.find((t) => t.id === topicId);
  }

  function getTopicAnswers(topicId) {
    return state.progress[String(topicId)] || {};
  }

  function setAnswer(topicId, qId, choice) {
    const key = String(topicId);
    if (!state.progress[key]) state.progress[key] = {};
    state.progress[key][String(qId)] = choice;
    saveProgress();
  }

  function calcStats(topicId, list) {
    const ansMap = getTopicAnswers(topicId);
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    for (const q of list) {
      const pick = ansMap[String(q.id)];
      if (!pick) continue;
      answered++;
      if (pick === q.answer) correct++;
      else wrong++;
    }
    const accuracy = answered ? Math.round((correct / answered) * 100) : 0;
    return { total: list.length, answered, correct, wrong, accuracy };
  }

  function updateHeaderStats() {
    let readyTopics = 0;
    let totalQ = 0;
    let totalAns = 0;
    let totalCor = 0;
    for (const t of window.TOEIC_GRAMMAR_TOPICS) {
      const bank = getBank(t.id);
      if (bank.length > 0) {
        readyTopics++;
        const st = calcStats(t.id, bank);
        totalQ += st.total;
        totalAns += st.answered;
        totalCor += st.correct;
      }
    }
    document.getElementById("statReadyTopics").textContent = String(readyTopics);
    document.getElementById("statAnswered").textContent = String(totalAns);
    document.getElementById("statTotalQ").textContent = String(totalQ || 100);
    document.getElementById("statPaws").textContent = String(totalCor);
    document.getElementById("statAccuracy").textContent =
      totalAns ? Math.round((totalCor / totalAns) * 100) + "%" : "0%";
    const sbCount = document.getElementById("sidebarProgressCount");
    if (sbCount) sbCount.textContent = `${totalAns} câu`;
  }

  function goHome() {
    state.view = "home";
    state.topicId = null;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openTopic(topicId) {
    const bank = getBank(topicId);
    if (!bank.length) return;
    state.view = "topic";
    state.topicId = topicId;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startPractice(topicId, mode, setId) {
    const bank = getBank(topicId);
    if (!bank.length) return;
    const ansMap = getTopicAnswers(topicId);
    let items = bank.slice();
    if (mode === "set") {
      items = bank.filter((q) => q.set === setId);
    } else if (mode === "wrong") {
      items = bank.filter((q) => {
        const pick = ansMap[String(q.id)];
        return pick && pick !== q.answer;
      });
    }
    if (!items.length) return;
    state.view = "practice";
    state.topicId = topicId;
    state.mode = mode;
    state.setId = setId || null;
    state.items = items;
    state.filter = "all";
    // Start at first unanswered question if available.
    const firstOpen = items.findIndex((q) => !ansMap[String(q.id)]);
    state.currentIndex = firstOpen >= 0 ? firstOpen : 0;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetCurrentItems() {
    const topicId = state.topicId;
    const key = String(topicId);
    if (!state.progress[key]) return;
    const label =
      state.mode === "set"
        ? `bộ câu hỏi này (${state.items.length} câu)`
        : state.mode === "wrong"
          ? "các câu đang lọc"
          : `toàn bộ chủ điểm (${state.items.length} câu)`;
    if (!confirm(`Xóa kết quả đã làm của ${label} để luyện lại từ đầu?`)) return;
    for (const q of state.items) {
      delete state.progress[key][String(q.id)];
    }
    saveProgress();
    state.currentIndex = 0;
    state.filter = "all";
    render();
  }

  function resetTopic(topicId) {
    const t = getTopic(topicId);
    if (!t) return;
    if (!confirm(`Xóa toàn bộ tiến độ của chủ điểm "${t.title}"?`)) return;
    delete state.progress[String(topicId)];
    saveProgress();
    render();
  }

  function renderHome() {
    const firstReady = window.TOEIC_GRAMMAR_TOPICS.find((t) => getBank(t.id).length > 0);
    const stagesHtml = window.TOEIC_GRAMMAR_STAGES.map((stage) => {
      const topics = window.TOEIC_GRAMMAR_TOPICS.filter((t) => t.stage === stage.id);
      const cardsHtml = topics
        .map((t) => {
          const bank = getBank(t.id);
          const ready = bank.length > 0;
          const st = calcStats(t.id, bank);
          const pct = st.total ? Math.round((st.answered / st.total) * 100) : 0;
          return `
            <button type="button" class="topic-card ${ready ? "is-ready" : "is-locked"}" ${ready ? `data-open-topic="${t.id}"` : "disabled"}>
              <div class="topic-card-top">
                <span class="topic-num">Chủ điểm ${String(t.id).padStart(2, "0")}</span>
                <span class="topic-badge ${ready ? "topic-badge-ready" : "topic-badge-soon"}">
                  ${ready ? `<i class="fa-solid fa-check"></i> ${bank.length} câu` : "Sắp cập nhật"}
                </span>
              </div>
              <div>
                <div class="topic-card-title">${esc(t.title)}</div>
                <div class="topic-card-en">${esc(t.titleEn)}</div>
              </div>
              <div class="topic-card-desc">${esc(t.description)}</div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${ready ? pct : 0}%"></div>
              </div>
              <div class="topic-card-meta">
                <span>${ready ? `${st.answered}/${st.total} câu đã làm` : "Dự kiến 200 câu"}</span>
                <span>${ready ? `${pawPill(st.correct)} (${st.accuracy}%)` : "Đang biên soạn"}</span>
              </div>
            </button>
          `;
        })
        .join("");
      return `
        <section class="stage-block">
          <div class="stage-heading">
            <h2 class="stage-title"><i class="fa-solid fa-bookmark"></i> ${esc(stage.title)}</h2>
            ${stage.description ? `<span class="stage-desc">${esc(stage.description)}</span>` : ""}
          </div>
          <div class="topic-grid">${cardsHtml}</div>
        </section>
      `;
    }).join("");

    mainEl.innerHTML = `
      <section class="hero-banner">
        <div class="hero-copy">
          <h1>Lộ trình 14 chủ điểm ngữ pháp TOEIC</h1>
          <p>Mỗi chủ điểm gồm <strong>200 câu trắc nghiệm 4 đáp án</strong> chia thành <strong>10 bộ × 20 câu</strong>, có giải thích tiếng Việt và dịch nghĩa chi tiết. Mỗi câu làm đúng nhận ngay 1 dấu chân mèo ${pawPill("+1")}!</p>
        </div>
        ${
          firstReady
            ? `<button type="button" class="btn-primary" id="heroStartBtn">
                 BẮT ĐẦU: ${esc(firstReady.title.toUpperCase())} <i class="fa-solid fa-arrow-right"></i>
               </button>`
            : ""
        }
      </section>
      ${stagesHtml}
    `;

    const startBtn = document.getElementById("heroStartBtn");
    if (startBtn && firstReady) {
      startBtn.addEventListener("click", () => openTopic(firstReady.id));
    }
    mainEl.querySelectorAll("[data-open-topic]").forEach((btn) => {
      btn.addEventListener("click", () => openTopic(Number(btn.dataset.openTopic)));
    });
  }

  function renderTopic() {
    const t = getTopic(state.topicId);
    const bank = getBank(state.topicId);
    const st = calcStats(t.id, bank);
    const pct = st.total ? Math.round((st.answered / st.total) * 100) : 0;

    const setsHtml = (t.sets || [])
      .map((s) => {
        const list = bank.filter((q) => q.set === s.id);
        const ss = calcStats(t.id, list);
        const spct = ss.total ? Math.round((ss.answered / ss.total) * 100) : 0;
        return `
          <div class="set-card" data-start-set="${s.id}" role="button" tabindex="0">
            <span class="set-card-label">Bộ ${String(s.id).padStart(2, "0")} · ${list.length} câu</span>
            <span class="set-card-title">${esc(s.title)}</span>
            <span class="set-card-desc">${esc(s.desc)}</span>
            <div class="progress-track">
              <div class="progress-fill" style="width:${spct}%"></div>
            </div>
            <span class="set-card-foot">
              <span>${ss.answered}/${ss.total} câu</span>
              <span>${pawPill(ss.correct)}</span>
            </span>
            ${ss.answered === ss.total && ss.total > 0 ? `<button type="button" class="set-report-link" data-report-set="${s.id}"><i class="fa-solid fa-file-lines"></i> Xem báo cáo (${ss.accuracy}%)</button>` : ""}
          </div>
        `;
      })
      .join("");

    mainEl.innerHTML = `
      <div class="view-nav">
        <button type="button" class="btn-secondary" id="backHomeBtn">
          <i class="fa-solid fa-arrow-left"></i> Tất cả chủ điểm
        </button>
        <span class="breadcrumb-title">Chủ điểm ${String(t.id).padStart(2, "0")} · ${esc(t.titleEn)}</span>
      </div>

      <section class="topic-detail-card">
        <div class="topic-detail-header">
          <div>
            <span class="topic-num">Chủ điểm ${String(t.id).padStart(2, "0")} / 14</span>
            <h1>${esc(t.title)}</h1>
            <p>${esc(t.description)}</p>
          </div>
          <div class="topic-action-row">
            <button type="button" class="btn-primary" id="startAllBtn">
              LÀM CẢ ${bank.length} CÂU <i class="fa-solid fa-play"></i>
            </button>
            <button type="button" class="btn-secondary" id="retryWrongBtn" ${st.wrong ? "" : "disabled"}>
              <i class="fa-solid fa-rotate-right"></i> Làm lại câu sai (${st.wrong})
            </button>
            <button type="button" class="btn-secondary" id="resetTopicBtn" ${st.answered ? "" : "disabled"}>
              <i class="fa-solid fa-trash-can"></i> Đặt lại
            </button>
          </div>
        </div>

        <div class="progress-track" style="height:10px; margin-bottom:10px;">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="topic-card-meta" style="margin-bottom:6px;">
          <span>Tiến độ: <strong>${st.answered}/${st.total}</strong> câu (${pct}%) · Đúng <strong>${st.correct}</strong> · Sai <strong>${st.wrong}</strong> · Chính xác <strong>${st.accuracy}%</strong></span>
          <span>Bộ sưu tập: ${pawPill(st.correct)}</span>
        </div>

        ${t.tip ? `<div class="tip-box"><strong><i class="fa-solid fa-lightbulb"></i> Mẹo làm nhanh:</strong> ${t.tip}</div>` : ""}
      </section>

      <div class="stage-heading">
        <h2 class="stage-title"><i class="fa-solid fa-layer-group"></i> Chọn bộ luyện tập (20 câu / bộ)</h2>
      </div>
      <div class="sets-grid">${setsHtml}</div>
    `;

    document.getElementById("backHomeBtn").addEventListener("click", goHome);
    document.getElementById("startAllBtn").addEventListener("click", () => startPractice(t.id, "all"));
    document.getElementById("retryWrongBtn").addEventListener("click", () => startPractice(t.id, "wrong"));
    document.getElementById("resetTopicBtn").addEventListener("click", () => resetTopic(t.id));
    mainEl.querySelectorAll("[data-report-set]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const setId = Number(btn.dataset.reportSet);
        const setInfo = (t.sets || []).find((x) => x.id === setId);
        const list = bank.filter((q) => q.set === setId);
        openReportCard(t, setInfo ? `Bộ ${String(setId).padStart(2, "0")}: ${setInfo.title}` : `Bộ ${String(setId).padStart(2, "0")}`, list, setId);
      });
    });
    mainEl.querySelectorAll("[data-start-set]").forEach((btn) => {
      btn.addEventListener("click", () => startPractice(t.id, "set", Number(btn.dataset.startSet)));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          startPractice(t.id, "set", Number(btn.dataset.startSet));
        }
      });
    });
  }

  function getFilteredIndices() {
    const ansMap = getTopicAnswers(state.topicId);
    const indices = [];
    state.items.forEach((q, idx) => {
      const pick = ansMap[String(q.id)];
      if (state.filter === "unanswered" && pick) return;
      if (state.filter === "correct" && (!pick || pick !== q.answer)) return;
      if (state.filter === "wrong" && (!pick || pick === q.answer)) return;
      indices.push(idx);
    });
    return indices;
  }

  function renderPractice() {
    const t = getTopic(state.topicId);
    const ansMap = getTopicAnswers(state.topicId);
    const st = calcStats(t.id, state.items);
    const q = state.items[state.currentIndex];
    const picked = ansMap[String(q.id)] || null;
    const isCorrect = picked && picked === q.answer;
    const setObj = state.mode === "set" ? (t.sets || []).find((s) => s.id === state.setId) : null;
    const modeLabel =
      state.mode === "set" && setObj
        ? `Bộ ${String(setObj.id).padStart(2, "0")}: ${setObj.title}`
        : state.mode === "wrong"
          ? "Chế độ làm lại câu sai"
          : `Luyện tổng hợp ${state.items.length} câu`;

    // Render blank (plus clue highlights only after the student answers).
    const stemHtml = renderStemHtml(q, picked, isCorrect);

    const optionsHtml = ["A", "B", "C", "D"]
      .map((key) => {
        let cls = "option-btn";
        if (picked) {
          if (key === q.answer) cls += " is-correct";
          else if (key === picked) cls += " is-wrong";
          else cls += " is-dim";
        }
        return `
          <button type="button" class="${cls}" data-choose="${key}" ${picked ? "disabled" : ""}>
            <span class="opt-key">${key}</span>
            <span>${esc(q.options[key])}</span>
          </button>
        `;
      })
      .join("");

    const explanationHtml = picked
      ? `
        <div class="explanation-box ${isCorrect ? "is-correct" : "is-wrong"}">
          <div class="exp-status">
            <i class="fa-solid ${isCorrect ? "fa-circle-check" : "fa-circle-xmark"}"></i>
            <span>${isCorrect ? `Chính xác! ${pawPill("+1")}` : `Chưa đúng — Đáp án đúng là ${q.answer}. ${esc(q.options[q.answer])}`}</span>
          </div>
          <div class="exp-body">${highlightTargetPos(q)}</div>
        </div>
      `
      : "";

    const summaryHtml =
      st.answered === st.total && st.total > 0
        ? `
          <div class="summary-banner">
            <div>
              <strong><i class="fa-solid fa-trophy"></i> Bạn đã hoàn thành ${st.total}/${st.total} câu!</strong>
              <div style="font-size:0.86rem; color:var(--text-muted); margin-top:4px;">
                Nhận được ${pawPill(st.correct)} · Sai <b>${st.wrong}</b> · Tỷ lệ chính xác <b>${st.accuracy}%</b>
              </div>
            </div>
            <div class="topic-action-row">
              <button type="button" class="btn-primary" id="openReportBtn"><i class="fa-solid fa-file-lines"></i> Xem phiếu báo cáo</button>
              ${st.wrong ? `<button type="button" class="btn-secondary" id="summaryWrongBtn"><i class="fa-solid fa-rotate-right"></i> Làm lại ${st.wrong} câu sai</button>` : ""}
              <button type="button" class="btn-secondary" id="summaryBackBtn">Chọn bộ khác</button>
            </div>
          </div>
        `
        : "";

    const filteredIndices = getFilteredIndices();
    const numGridHtml = filteredIndices.length
      ? filteredIndices
          .map((idx) => {
            const item = state.items[idx];
            const pick = ansMap[String(item.id)];
            let cls = "num-btn";
            if (pick) cls += pick === item.answer ? " is-correct" : " is-wrong";
            if (idx === state.currentIndex) cls += " is-current";
            return `<button type="button" class="${cls}" data-jump="${idx}">${pick && pick === item.answer ? `<span>${idx + 1}</span>${PAW_SVG}` : idx + 1}</button>`;
          })
          .join("")
      : `<div class="empty-state" style="grid-column:1/-1;">Không có câu nào khớp bộ lọc.</div>`;

    mainEl.innerHTML = `
      <div class="view-nav">
        <button type="button" class="btn-secondary" id="backTopicBtn">
          <i class="fa-solid fa-arrow-left"></i> ${esc(t.title)}
        </button>
        <span class="breadcrumb-title">${esc(modeLabel)}</span>
        <button type="button" class="btn-secondary" id="resetSessionBtn" ${st.answered ? "" : "disabled"}>
          <i class="fa-solid fa-rotate"></i> Làm lại bộ này
        </button>
      </div>

      ${summaryHtml}

      <div class="practice-layout">
        <section class="question-card">
          ${
            isCorrect
              ? `<div class="paw-stamp-badge ${state.justStampedId === q.id ? "is-fresh" : ""}" title="Đã đóng dấu chân mèo!"><span>${state.currentIndex + 1}</span>${PAW_SVG}</div>`
              : ""
          }
          <div class="q-meta-bar">
            <div class="q-badges">
              <span class="q-pill">Câu ${state.currentIndex + 1} / ${state.items.length}</span>
              ${picked && q.subtopic ? `<span class="q-pill" style="background:var(--surface-soft); color:var(--text-muted);">${esc(q.subtopic)}</span>` : ""}
            </div>
          </div>

          ${
            q.context
              ? `<div class="q-context"><span class="q-context-label">Ngữ cảnh câu trước (Part 6)</span>${esc(q.context)}</div>`
              : ""
          }

          <div class="q-stem">${stemHtml}</div>

          <div class="options-grid">${optionsHtml}</div>

          ${explanationHtml}

          <div class="q-nav-bar">
            <button type="button" class="btn-secondary" id="prevQBtn" ${state.currentIndex === 0 ? "disabled" : ""}>
              <i class="fa-solid fa-chevron-left"></i> Câu trước
            </button>
            <span class="kbd-hint">Phím tắt: A–D hoặc 1–4 chọn · ← / → chuyển câu</span>
            <button type="button" class="${picked ? "btn-primary" : "btn-secondary"}" id="nextQBtn" ${state.currentIndex === state.items.length - 1 ? "disabled" : ""}>
              Câu tiếp <i class="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </section>

        <aside class="navigator-card">
          <div class="nav-card-head">
            <h3>Danh sách câu</h3>
            <span class="nav-score">${pawPill(`${st.correct}/${st.answered}`)}</span>
          </div>
          <div class="filter-pills">
            ${[
              ["all", `Tất cả (${st.total})`],
              ["unanswered", `Chưa làm (${st.total - st.answered})`],
              ["correct", `Đúng (${st.correct})`],
              ["wrong", `Sai (${st.wrong})`]
            ]
              .map(
                ([k, label]) =>
                  `<button type="button" class="filter-pill ${state.filter === k ? "is-active" : ""}" data-filter="${k}">${label}</button>`
              )
              .join("")}
          </div>
          <div class="num-grid">${numGridHtml}</div>
          <div class="nav-legend">
            <span>Đã làm: ${st.answered}/${st.total}</span>
            <span>Độ chính xác: ${st.accuracy}%</span>
          </div>
        </aside>
      </div>
    `;

    document.getElementById("backTopicBtn").addEventListener("click", () => openTopic(t.id));
    document.getElementById("resetSessionBtn").addEventListener("click", resetCurrentItems);
    const sReport = document.getElementById("openReportBtn");
    if (sReport) sReport.addEventListener("click", () => openReportCard(t, modeLabel, state.items, state.setId));
    const sWrong = document.getElementById("summaryWrongBtn");
    if (sWrong) sWrong.addEventListener("click", () => startPractice(t.id, "wrong"));
    const sBack = document.getElementById("summaryBackBtn");
    if (sBack) sBack.addEventListener("click", () => openTopic(t.id));

    document.getElementById("prevQBtn").addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex--;
        render();
      }
    });
    document.getElementById("nextQBtn").addEventListener("click", () => {
      if (state.currentIndex < state.items.length - 1) {
        state.currentIndex++;
        render();
      }
    });

    mainEl.querySelectorAll("[data-choose]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (picked) return;
        const choice = btn.dataset.choose;
        setAnswer(t.id, q.id, choice);
        state.justStampedId = choice === q.answer ? q.id : null;
        if (choice === q.answer) playHappyMeow();
        else playWrongSound();
        render();
        state.justStampedId = null;
        const afterStats = calcStats(t.id, state.items);
        if (window.JimmyAssistant) {
          window.JimmyAssistant.onAnswer(choice === q.answer, afterStats);
        }
        if (afterStats.total > 0 && afterStats.answered === afterStats.total) {
          openReportCard(t, modeLabel, state.items, state.setId);
        }
      });
    });

    mainEl.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentIndex = Number(btn.dataset.jump);
        render();
      });
    });

    mainEl.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        render();
      });
    });
  }

  function render() {
    updateHeaderStats();
    renderSidebar();
    if (state.view === "topic") renderTopic();
    else if (state.view === "practice") renderPractice();
    else renderHome();
  }

  brandHomeBtn.addEventListener("click", goHome);
  sidebarHomeBtn.addEventListener("click", () => {
    closeSidebar();
    goHome();
  });
  sidebarToggleBtn.addEventListener("click", () => {
    sidebarEl.classList.toggle("is-open");
    sidebarBackdrop.classList.toggle("is-open");
  });
  sidebarBackdrop.addEventListener("click", closeSidebar);

  const nameEntryOverlay = document.getElementById("nameEntryOverlay");
  const studentNameInput = document.getElementById("studentNameInput");
  const nameInputError = document.getElementById("nameInputError");
  const studentClassInput = document.getElementById("studentClassInput");
  const classInputError = document.getElementById("classInputError");
  const startLearningBtn = document.getElementById("startLearningBtn");
  const closeLoginBtn = document.getElementById("closeLoginBtn");
  const sidebarProfileBox = document.getElementById("sidebarProfileBox");
  const sidebarStudentRole = document.getElementById("sidebarStudentRole");
  const sidebarStudentName = document.getElementById("sidebarStudentName");
  const profileAvatar = document.getElementById("profileAvatar");
  const changeNameBtn = document.getElementById("changeNameBtn");

  // Shared class & teacher validation matching toeic_reading_web and toeic_writing_web.
  const ALLOWED_STUDENT_CLASSES = ["TOEIC", "TOEIC2026"];
  let jimmyStarted = false;
  let currentAuth = null;

  function normalizeVietnameseName(str) {
    if (!str) return "";
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function isTeacherAccountName(name) {
    const norm = normalizeVietnameseName(name);
    if (!norm) return false;
    return norm === "ptmn" ||
      norm === "gv" ||
      norm === "giao vien" ||
      norm === "teacher" ||
      norm === "co nguyet" ||
      norm === "miss nguyet" ||
      norm === "ms nguyet" ||
      norm === "nguyet pham" ||
      norm === "pham thi minh nguyet" ||
      norm === "pham minh nguyet" ||
      norm === "minh nguyet" ||
      norm === "missnguyet2026" ||
      norm === "ptmn2026" ||
      norm === "que anh" ||
      norm.includes("ptmn");
  }

  function validateClassCode(name, rawClass) {
    const cls = String(rawClass || "").replace(/\s+/g, "").trim().toUpperCase();
    if (!cls) return { ok: false, classCode: "", isTeacher: false, error: "Vui lòng nhập mã lớp học!" };
    const isTeacher = isTeacherAccountName(name);
    if (isTeacher && cls === "GV") return { ok: true, classCode: "GV", isTeacher: true, error: "" };
    if (!isTeacher && ALLOWED_STUDENT_CLASSES.includes(cls)) return { ok: true, classCode: cls, isTeacher: false, error: "" };
    return { ok: false, classCode: cls, isTeacher: false, error: "Mã lớp không đúng! Vui lòng kiểm tra và nhập đúng mã lớp Miss Nguyệt đã cấp." };
  }

  function readStoredAuth() {
    try {
      const name = (localStorage.getItem("studentName") || "").trim();
      const cls = (localStorage.getItem("studentClass") || "").trim();
      if (name) {
        const check = validateClassCode(name, cls);
        if (check.ok) return { name, ...check };
      }
      const sso = JSON.parse(localStorage.getItem("vstep_elearning_sso_v1") || "null");
      if (sso && sso.studentName) {
        const ssoName = String(sso.studentName).trim();
        const ssoCls = String(sso.isTeacher ? "GV" : (sso.classCode || "")).trim().toUpperCase();
        const check = validateClassCode(ssoName, ssoCls);
        if (check.ok) return { name: ssoName, ...check };
      }
    } catch {
      // Ignore storage errors.
    }
    return null;
  }

  function updateSidebarProfile(auth) {
    if (!sidebarProfileBox || !auth) return;
    sidebarProfileBox.style.display = "flex";
    if (sidebarStudentName) sidebarStudentName.textContent = auth.name;
    if (sidebarStudentRole) {
      sidebarStudentRole.textContent = auth.isTeacher ? "Giáo viên • GV" : `Học viên • ${auth.classCode}`;
    }
    if (profileAvatar) profileAvatar.innerHTML = '<i class="fa-solid fa-user-graduate" style="font-size: 0.95rem;"></i>';
  }

  function shakeInput(el) {
    if (!el) return;
    el.classList.remove("shake");
    void el.offsetWidth;
    el.classList.add("shake");
    setTimeout(() => el.classList.remove("shake"), 380);
    el.focus();
  }

  function openLoginModal(allowClose) {
    if (!nameEntryOverlay) return;
    if (studentNameInput) studentNameInput.value = currentAuth ? currentAuth.name : "";
    if (studentClassInput) studentClassInput.value = currentAuth ? currentAuth.classCode : "";
    if (nameInputError) nameInputError.style.display = "none";
    if (classInputError) classInputError.style.display = "none";
    if (closeLoginBtn) closeLoginBtn.style.display = allowClose ? "inline-flex" : "none";
    nameEntryOverlay.style.display = "flex";
    nameEntryOverlay.style.opacity = "1";
    setTimeout(() => {
      if (studentNameInput) studentNameInput.focus();
    }, 30);
  }

  function closeLoginModal() {
    if (!nameEntryOverlay) return;
    nameEntryOverlay.style.opacity = "0";
    setTimeout(() => {
      nameEntryOverlay.style.display = "none";
    }, 240);
  }

  function startJimmy() {
    if (jimmyStarted || !window.JimmyAssistant) return;
    jimmyStarted = true;
    window.JimmyAssistant.init({
      getStudentName() {
        return currentAuth ? currentAuth.name : "";
      },
      getSummary() {
        let total = 0, answered = 0, correct = 0, wrong = 0;
        let firstUnfinished = null;
        for (const t of window.TOEIC_GRAMMAR_TOPICS) {
          const bank = getBank(t.id);
          if (!bank.length) continue;
          const st = calcStats(t.id, bank);
          total += st.total;
          answered += st.answered;
          correct += st.correct;
          wrong += st.wrong;
          if (!firstUnfinished && st.answered < st.total) firstUnfinished = t.id;
        }
        return {
          total,
          answered,
          correct,
          wrong,
          accuracy: answered ? Math.round((correct / answered) * 100) : 0,
          firstUnfinished
        };
      },
      onQuickAction(type) {
        const readyTopics = window.TOEIC_GRAMMAR_TOPICS.filter((t) => getBank(t.id).length > 0);
        if (!readyTopics.length) return;
        if (type === "wrong") {
          const withWrong = readyTopics.find((t) => calcStats(t.id, getBank(t.id)).wrong > 0);
          if (withWrong) {
            startPractice(withWrong.id, "wrong");
            return;
          }
        }
        const target = readyTopics.find((t) => calcStats(t.id, getBank(t.id)).answered < getBank(t.id).length) || readyTopics[0];
        openTopic(target.id);
      }
    });
  }

  function submitLogin() {
    const name = studentNameInput ? studentNameInput.value.trim() : "";
    if (!name) {
      if (nameInputError) nameInputError.style.display = "block";
      shakeInput(studentNameInput);
      return;
    }
    if (nameInputError) nameInputError.style.display = "none";

    const check = validateClassCode(name, studentClassInput ? studentClassInput.value : "");
    if (!check.ok) {
      if (classInputError) {
        classInputError.textContent = check.error;
        classInputError.style.display = "block";
      }
      shakeInput(studentClassInput);
      return;
    }
    if (classInputError) classInputError.style.display = "none";

    currentAuth = { name, ...check };
    try {
      localStorage.setItem("studentName", name);
      localStorage.setItem("studentClass", check.classCode);
      sessionStorage.setItem("studentName", name);
      sessionStorage.setItem("studentClass", check.classCode);
    } catch {
      // Ignore storage errors.
    }
    if (window.VstepAccessTracker && typeof window.VstepAccessTracker.syncIdentity === "function") {
      window.VstepAccessTracker.syncIdentity();
    }
    state.progress = loadProgress();
    updateSidebarProfile(currentAuth);
    closeLoginModal();
    render();
    if (jimmyStarted && window.JimmyAssistant && typeof window.JimmyAssistant.refresh === "function") {
      window.JimmyAssistant.refresh();
    } else {
      startJimmy();
    }
  }

  if (startLearningBtn) startLearningBtn.addEventListener("click", submitLogin);
  if (closeLoginBtn) {
    closeLoginBtn.addEventListener("click", () => {
      if (currentAuth) closeLoginModal();
    });
  }
  if (changeNameBtn) {
    changeNameBtn.addEventListener("click", () => {
      closeSidebar();
      openLoginModal(!!currentAuth);
    });
  }
  if (studentNameInput) {
    studentNameInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        if (studentClassInput && !studentClassInput.value.trim()) studentClassInput.focus();
        else submitLogin();
      }
    });
    studentNameInput.addEventListener("input", () => {
      if (studentNameInput.value.trim() && nameInputError) nameInputError.style.display = "none";
    });
  }
  if (studentClassInput) {
    studentClassInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submitLogin();
    });
    studentClassInput.addEventListener("input", () => {
      if (classInputError) classInputError.style.display = "none";
    });
  }

  // --- Progress Backup & Restore Modal ---
  const sidebarBackupBtn = document.getElementById("sidebarBackupBtn");
  const backupOverlay = document.getElementById("progressBackupOverlay");
  const closeBackupBtn = document.getElementById("closeBackupBtn");
  const syncCloudNowBtn = document.getElementById("syncCloudNowBtn");
  const backupSyncStatus = document.getElementById("backupSyncStatus");
  const exportBackupJsonBtn = document.getElementById("exportBackupJsonBtn");
  const copyBackupCodeBtn = document.getElementById("copyBackupCodeBtn");
  const backupFileInput = document.getElementById("backupFileInput");
  const importBackupFileBtn = document.getElementById("importBackupFileBtn");
  const togglePasteBackupBtn = document.getElementById("togglePasteBackupBtn");
  const backupPastePanel = document.getElementById("backupPastePanel");
  const backupCodeTextarea = document.getElementById("backupCodeTextarea");
  const applyPasteBackupBtn = document.getElementById("applyPasteBackupBtn");
  const resetProgressBtn = document.getElementById("resetProgressBtn");

  function computeBackupSummary() {
    let topics = 0, answered = 0, correct = 0;
    for (const t of window.TOEIC_GRAMMAR_TOPICS) {
      const bank = getBank(t.id);
      if (!bank.length) continue;
      const st = calcStats(t.id, bank);
      if (st.answered > 0) topics++;
      answered += st.answered;
      correct += st.correct;
    }
    return { topics, answered, correct };
  }

  function buildBackupPayload() {
    let jimmy = null;
    try {
      const rawJ = localStorage.getItem(JIMMY_META_KEY);
      if (rawJ) jimmy = JSON.parse(rawJ);
    } catch {
      // Ignore parse errors.
    }
    return {
      app: "toeic_grammar_web",
      version: 1,
      exportedAt: new Date().toISOString(),
      studentName: currentAuth ? currentAuth.name : "",
      studentClass: currentAuth ? currentAuth.classCode : "",
      progress: state.progress,
      jimmy
    };
  }

  function encodeBackupCode(payload) {
    const json = JSON.stringify(payload);
    return BACKUP_PREFIX + btoa(unescape(encodeURIComponent(json)));
  }

  function decodeBackupInput(raw) {
    const text = String(raw || "").trim();
    const jsonStr = text.startsWith(BACKUP_PREFIX)
      ? decodeURIComponent(escape(atob(text.slice(BACKUP_PREFIX.length))))
      : text;
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== "object") throw new Error("invalid");
    const progress = parsed.progress && typeof parsed.progress === "object" ? parsed.progress : parsed;
    if (!progress || typeof progress !== "object" || Array.isArray(progress)) throw new Error("invalid");
    return { progress, jimmy: parsed.jimmy && typeof parsed.jimmy === "object" ? parsed.jimmy : null };
  }

  function applyRestoredBackup(raw) {
    const data = decodeBackupInput(raw);
    state.progress = data.progress;
    saveProgress();
    if (data.jimmy) {
      try {
        localStorage.setItem(JIMMY_META_KEY, JSON.stringify(data.jimmy));
      } catch {
        // Ignore storage errors.
      }
    }
    if (window.VstepAccessTracker && typeof window.VstepAccessTracker.flushProgress === "function") {
      window.VstepAccessTracker.flushProgress();
    }
    if (window.JimmyAssistant && typeof window.JimmyAssistant.refresh === "function") {
      window.JimmyAssistant.refresh();
    }
    render();
    refreshBackupModal();
  }

  function refreshBackupModal() {
    const sum = computeBackupSummary();
    const nameEl = document.getElementById("backupStudentName");
    if (nameEl) nameEl.textContent = currentAuth ? `${currentAuth.name} (${currentAuth.classCode})` : "Chưa đăng nhập";
    const topicsEl = document.getElementById("backupStatTopics");
    if (topicsEl) topicsEl.textContent = `${sum.topics}/${window.TOEIC_GRAMMAR_TOPICS.length}`;
    const ansEl = document.getElementById("backupStatAnswered");
    if (ansEl) ansEl.textContent = String(sum.answered);
    const pawEl = document.getElementById("backupStatPaws");
    if (pawEl) pawEl.textContent = String(sum.correct);
    const lastEl = document.getElementById("backupLastSaved");
    if (lastEl) {
      let label = "Chưa có";
      try {
        const iso = localStorage.getItem(BACKUP_LAST_KEY);
        if (iso) label = new Date(iso).toLocaleString("vi-VN");
      } catch {
        // Ignore storage errors.
      }
      lastEl.textContent = label;
    }
  }

  function openBackupModal() {
    if (!backupOverlay) return;
    if (backupSyncStatus) backupSyncStatus.textContent = "";
    refreshBackupModal();
    backupOverlay.style.display = "flex";
  }

  function closeBackupModal() {
    if (backupOverlay) backupOverlay.style.display = "none";
  }

  if (sidebarBackupBtn) sidebarBackupBtn.addEventListener("click", () => { closeSidebar(); openBackupModal(); });
  if (closeBackupBtn) closeBackupBtn.addEventListener("click", closeBackupModal);
  if (backupOverlay) {
    backupOverlay.addEventListener("click", (e) => {
      if (e.target === backupOverlay) closeBackupModal();
    });
  }
  if (syncCloudNowBtn) {
    syncCloudNowBtn.addEventListener("click", () => {
      if (window.VstepAccessTracker && typeof window.VstepAccessTracker.flushProgress === "function") {
        window.VstepAccessTracker.flushProgress();
        if (backupSyncStatus) backupSyncStatus.textContent = "Đã gửi đồng bộ cloud!";
      } else if (backupSyncStatus) {
        backupSyncStatus.textContent = "Đã lưu trên trình duyệt.";
      }
    });
  }
  if (exportBackupJsonBtn) {
    exportBackupJsonBtn.addEventListener("click", () => {
      const payload = buildBackupPayload();
      const slug = currentAuth ? normalizeVietnameseName(currentAuth.name).replace(/\s+/g, "_") : "backup";
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `toeic-grammar-${slug}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }
  if (copyBackupCodeBtn) {
    copyBackupCodeBtn.addEventListener("click", async () => {
      const code = encodeBackupCode(buildBackupPayload());
      try {
        await navigator.clipboard.writeText(code);
        if (backupSyncStatus) backupSyncStatus.textContent = "Đã copy mã sao lưu!";
      } catch {
        if (backupPastePanel) backupPastePanel.style.display = "flex";
        if (backupCodeTextarea) {
          backupCodeTextarea.value = code;
          backupCodeTextarea.select();
        }
        if (backupSyncStatus) backupSyncStatus.textContent = "Hãy copy mã trong ô bên dưới.";
      }
    });
  }
  if (importBackupFileBtn && backupFileInput) {
    importBackupFileBtn.addEventListener("click", () => backupFileInput.click());
    backupFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          applyRestoredBackup(ev.target.result);
          backupFileInput.value = "";
          if (backupSyncStatus) backupSyncStatus.textContent = "Đã phục hồi từ file JSON!";
        } catch {
          alert("File sao lưu không hợp lệ.");
        }
      };
      reader.readAsText(file);
    });
  }
  if (togglePasteBackupBtn && backupPastePanel) {
    togglePasteBackupBtn.addEventListener("click", () => {
      backupPastePanel.style.display = backupPastePanel.style.display === "none" ? "flex" : "none";
    });
  }
  if (applyPasteBackupBtn && backupCodeTextarea) {
    applyPasteBackupBtn.addEventListener("click", () => {
      const raw = backupCodeTextarea.value.trim();
      if (!raw) {
        alert("Vui lòng dán mã sao lưu trước khi khôi phục.");
        return;
      }
      try {
        applyRestoredBackup(raw);
        backupCodeTextarea.value = "";
        if (backupPastePanel) backupPastePanel.style.display = "none";
        if (backupSyncStatus) backupSyncStatus.textContent = "Đã phục hồi từ mã sao lưu!";
      } catch {
        alert("Mã sao lưu không hợp lệ.");
      }
    });
  }
  if (resetProgressBtn) {
    resetProgressBtn.addEventListener("click", () => {
      if (!confirm("Bạn có chắc muốn xóa toàn bộ tiến độ Ngữ pháp TOEIC của tài khoản hiện tại?")) return;
      if (!confirm("Xác nhận lần 2: Toàn bộ câu đã làm và dấu chân mèo sẽ về 0. Tiếp tục?")) return;
      state.progress = {};
      saveProgress();
      try {
        localStorage.removeItem(JIMMY_META_KEY);
      } catch {
        // Ignore storage errors.
      }
      if (window.VstepAccessTracker && typeof window.VstepAccessTracker.flushProgress === "function") {
        window.VstepAccessTracker.flushProgress();
      }
      if (window.JimmyAssistant && typeof window.JimmyAssistant.refresh === "function") {
        window.JimmyAssistant.refresh();
      }
      render();
      refreshBackupModal();
      if (backupSyncStatus) backupSyncStatus.textContent = "Đã đặt lại tiến độ về 0.";
    });
  }

  // --- Result Report Card Modal ---
  const reportOverlay = document.getElementById("reportCardOverlay");
  const closeReportBtn = document.getElementById("closeReportBtn");
  const copyReportBtn = document.getElementById("copyReportBtn");
  const printReportBtn = document.getElementById("printReportBtn");
  const reportRetryWrongBtn = document.getElementById("reportRetryWrongBtn");
  const reportCopyStatus = document.getElementById("reportCopyStatus");
  let activeReportCtx = null;

  function evaluateReportTier(accuracy) {
    if (accuracy >= 90) return { label: "XUẤT SẮC", cls: "report-tier-excellent" };
    if (accuracy >= 80) return { label: "TỐT", cls: "report-tier-good" };
    if (accuracy >= 65) return { label: "KHÁ", cls: "report-tier-fair" };
    return { label: "CẦN CỐ GẮNG", cls: "report-tier-need" };
  }

  function buildReportData(topic, label, items, setId) {
    const ansMap = getTopicAnswers(topic.id);
    const subMap = {};
    const wrongList = [];
    let answered = 0, correct = 0;

    items.forEach((q, idx) => {
      const pick = ansMap[String(q.id)];
      const stName = q.subtopic || "Tổng hợp";
      if (!subMap[stName]) subMap[stName] = { name: stName, total: 0, correct: 0 };
      subMap[stName].total++;
      if (pick) {
        answered++;
        if (pick === q.answer) {
          correct++;
          subMap[stName].correct++;
        } else {
          wrongList.push({ idx, num: idx + 1, q, pick });
        }
      }
    });

    const total = items.length;
    const wrong = wrongList.length;
    const accuracy = answered ? Math.round((correct / answered) * 100) : 0;
    const subtopics = Object.values(subMap).sort((a, b) => (a.correct / a.total) - (b.correct / b.total));
    return {
      topic,
      label,
      setId,
      total,
      answered,
      correct,
      wrong,
      accuracy,
      tier: evaluateReportTier(accuracy),
      subtopics,
      wrongList,
      studentName: currentAuth ? currentAuth.name : "Học viên",
      studentClass: currentAuth ? currentAuth.classCode : "—",
      finishedAt: new Date().toLocaleString("vi-VN")
    };
  }

  function formatReportText(data) {
    const weak = data.subtopics
      .filter((s) => s.correct < s.total)
      .slice(0, 4)
      .map((s) => `${s.name} (${s.correct}/${s.total})`)
      .join(", ");
    const wrongNums = data.wrongList.map((w) => `#${w.num} (${w.pick}→${w.q.answer})`).join(", ");
    return [
      "PHIẾU BÁO CÁO KẾT QUẢ — PHÒNG LUYỆN NGỮ PHÁP TOEIC",
      `Học viên: ${data.studentName} | Lớp: ${data.studentClass}`,
      `Bài luyện: ${data.topic.title} — ${data.label}`,
      `Kết quả: ${data.correct}/${data.total} câu đúng (${data.accuracy}%) — ${data.tier.label}`,
      `Dấu chân mèo: +${data.correct} | Câu sai: ${data.wrong}`,
      weak ? `Cần ôn kỹ: ${weak}` : "Cần ôn kỹ: Không có (làm đúng toàn bộ!)",
      wrongNums ? `Câu sai: ${wrongNums}` : "",
      `Thời gian: ${data.finishedAt}`
    ].filter(Boolean).join("\n");
  }

  function openReportCard(topic, label, items, setId) {
    if (!reportOverlay || !topic || !items || !items.length) return;
    const data = buildReportData(topic, label, items, setId);
    activeReportCtx = { data, topic, setId };
    if (reportCopyStatus) reportCopyStatus.textContent = "";

    document.getElementById("reportSubtitle").textContent = `${topic.title} · ${label}`;
    document.getElementById("reportMetaGrid").innerHTML = `
      <div class="report-meta-item"><span>Học viên</span><strong>${esc(data.studentName)}</strong></div>
      <div class="report-meta-item"><span>Mã lớp</span><strong>${esc(data.studentClass)}</strong></div>
      <div class="report-meta-item"><span>Thời gian</span><strong>${esc(data.finishedAt)}</strong></div>
      <div class="report-meta-item"><span>Xếp loại</span><span class="report-tier ${data.tier.cls}">${data.tier.label}</span></div>
    `;
    document.getElementById("reportKpiGrid").innerHTML = `
      <div class="report-kpi-card"><span class="report-kpi-label">ĐIỂM SỐ</span><strong class="report-kpi-val">${data.correct}/${data.total}</strong></div>
      <div class="report-kpi-card"><span class="report-kpi-label">CHÍNH XÁC</span><strong class="report-kpi-val">${data.accuracy}%</strong></div>
      <div class="report-kpi-card is-green"><span class="report-kpi-label">CHÂN MÈO</span><strong class="report-kpi-val">+${data.correct}</strong></div>
      <div class="report-kpi-card is-red"><span class="report-kpi-label">CÂU SAI</span><strong class="report-kpi-val">${data.wrong}</strong></div>
    `;
    document.getElementById("reportSubtopics").innerHTML = data.subtopics
      .map((s) => {
        const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
        const barCls = pct >= 80 ? "is-ok" : pct < 60 ? "is-low" : "";
        return `
          <div class="report-sub-row">
            <span class="report-sub-name" title="${esc(s.name)}">${esc(s.name)}</span>
            <div class="report-sub-bar"><div class="report-sub-fill ${barCls}" style="width:${pct}%"></div></div>
            <span class="report-sub-score">${s.correct}/${s.total}</span>
          </div>
        `;
      })
      .join("");

    const wrongEl = document.getElementById("reportWrongList");
    if (!data.wrongList.length) {
      wrongEl.innerHTML = `<div class="report-perfect"><i class="fa-solid fa-star"></i> Tuyệt vời! Bạn làm đúng trọn vẹn ${data.total}/${data.total} câu!</div>`;
    } else {
      wrongEl.innerHTML = data.wrongList
        .map((w) => {
          const stem = String(w.q.question || "").replace(/______/g, "___");
          return `
            <button type="button" class="report-wrong-item" data-report-jump="${w.idx}">
              <span class="report-wrong-stem"><strong>Câu ${w.num}:</strong> ${esc(stem)}</span>
              <span class="report-wrong-ans"><span class="w-bad">${w.pick}</span> → <span class="w-good">${w.q.answer}</span></span>
            </button>
          `;
        })
        .join("");
      wrongEl.querySelectorAll("[data-report-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const jumpIdx = Number(btn.dataset.reportJump);
          closeReportCard();
          if (state.view !== "practice" || state.topicId !== topic.id || (setId && state.setId !== setId)) {
            if (setId) startPractice(topic.id, "set", setId);
            else startPractice(topic.id, "all");
          }
          state.currentIndex = jumpIdx;
          state.filter = "all";
          render();
        });
      });
    }

    if (reportRetryWrongBtn) {
      reportRetryWrongBtn.style.display = data.wrong > 0 ? "inline-flex" : "none";
      reportRetryWrongBtn.textContent = `Làm lại ${data.wrong} câu sai`;
    }
    reportOverlay.style.display = "flex";
  }

  function closeReportCard() {
    if (reportOverlay) reportOverlay.style.display = "none";
  }

  if (closeReportBtn) closeReportBtn.addEventListener("click", closeReportCard);
  if (reportOverlay) {
    reportOverlay.addEventListener("click", (e) => {
      if (e.target === reportOverlay) closeReportCard();
    });
  }
  if (copyReportBtn) {
    copyReportBtn.addEventListener("click", async () => {
      if (!activeReportCtx) return;
      const text = formatReportText(activeReportCtx.data);
      try {
        await navigator.clipboard.writeText(text);
        if (reportCopyStatus) reportCopyStatus.textContent = "Đã copy phiếu báo cáo!";
      } catch {
        alert(text);
      }
    });
  }
  if (printReportBtn) {
    printReportBtn.addEventListener("click", () => window.print());
  }
  if (reportRetryWrongBtn) {
    reportRetryWrongBtn.addEventListener("click", () => {
      if (!activeReportCtx) return;
      const tid = activeReportCtx.topic.id;
      closeReportCard();
      startPractice(tid, "wrong");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (reportOverlay && reportOverlay.style.display === "flex") {
      if (e.key === "Escape") closeReportCard();
      return;
    }
    if (backupOverlay && backupOverlay.style.display === "flex") {
      if (e.key === "Escape") closeBackupModal();
      return;
    }
    if (nameEntryOverlay && nameEntryOverlay.style.display === "flex") {
      if (e.key === "Escape" && currentAuth) closeLoginModal();
      return;
    }
    if (state.view !== "practice") return;
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    const key = e.key.toUpperCase();
    const map = { "1": "A", "2": "B", "3": "C", "4": "D", A: "A", B: "B", C: "C", D: "D" };
    if (map[key]) {
      const q = state.items[state.currentIndex];
      const ansMap = getTopicAnswers(state.topicId);
      if (q && !ansMap[String(q.id)]) {
        setAnswer(state.topicId, q.id, map[key]);
        state.justStampedId = map[key] === q.answer ? q.id : null;
        if (map[key] === q.answer) playHappyMeow();
        else playWrongSound();
        render();
        state.justStampedId = null;
        const afterStats = calcStats(state.topicId, state.items);
        if (window.JimmyAssistant) {
          window.JimmyAssistant.onAnswer(map[key] === q.answer, afterStats);
        }
        if (afterStats.total > 0 && afterStats.answered === afterStats.total) {
          const t = getTopic(state.topicId);
          const setInfo = (t && t.sets || []).find((x) => x.id === state.setId);
          const lbl = state.mode === "set" && setInfo
            ? `Bộ ${String(state.setId).padStart(2, "0")}: ${setInfo.title}`
            : state.mode === "wrong" ? "Ôn câu sai" : `Tất cả ${state.items.length} câu`;
          openReportCard(t, lbl, state.items, state.setId);
        }
      }
      return;
    }
    if (e.key === "ArrowLeft" && state.currentIndex > 0) {
      state.currentIndex--;
      render();
    } else if (e.key === "ArrowRight" && state.currentIndex < state.items.length - 1) {
      state.currentIndex++;
      render();
    }
  });

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      try {
        localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off");
      } catch {
        // Ignore storage errors.
      }
      updateSoundBtn();
      if (soundEnabled) playHappyMeow();
    });
  }

  updateSoundBtn();
  render();

  currentAuth = readStoredAuth();
  if (currentAuth) {
    updateSidebarProfile(currentAuth);
    startJimmy();
  } else {
    openLoginModal(false);
  }
})();
