// Trợ lý Raccoon Jimmy — nhắc nhở học tập, thông báo từ giáo viên, khen ngợi / nghiêm khắc theo tiến độ.
// Cô muốn đăng thông báo chung cho cả lớp khi đưa web lên online: đổi enabled -> true và sửa title/message dưới đây.
window.JIMMY_ANNOUNCEMENT = {
  enabled: false,
  title: "Thông báo từ Miss Nguyet",
  message: "Cả lớp nhớ hoàn thành tối thiểu 1 bộ (20 câu) mỗi ngày để giữ chuỗi chăm chỉ nhé!"
};

(function () {
  const META_KEY = "toeic_grammar_jimmy_v1";
  const NOTICE_KEY = "toeic_grammar_jimmy_notice_v1";
  const DAILY_GOAL = 20;

  let deps = {
    getSummary: () => ({ answered: 0, correct: 0, wrong: 0, total: 0, accuracy: 0, firstUnfinished: null }),
    getStudentName: () => "",
    onQuickAction: () => {}
  };

  let correctStreak = 0;
  let wrongStreak = 0;
  let isOpen = false;
  let currentMsg = null;

  function todayStr() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }

  function daysBetween(isoA, isoB) {
    if (!isoA || !isoB) return 0;
    const a = new Date(isoA + "T00:00:00");
    const b = new Date(isoB + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }

  function loadMeta() {
    try {
      const raw = localStorage.getItem(META_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { lastVisit: null, lastStudy: null, streakDays: 0, daily: {} };
  }

  function saveMeta(m) {
    try {
      localStorage.setItem(META_KEY, JSON.stringify(m));
    } catch {}
  }

  function loadTeacherNotice() {
    try {
      const raw = localStorage.getItem(NOTICE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.message && parsed.message.trim()) return parsed;
      }
    } catch {}
    if (window.JIMMY_ANNOUNCEMENT && window.JIMMY_ANNOUNCEMENT.enabled && window.JIMMY_ANNOUNCEMENT.message) {
      return {
        title: window.JIMMY_ANNOUNCEMENT.title || "Thông báo từ Miss Nguyet",
        message: window.JIMMY_ANNOUNCEMENT.message
      };
    }
    return null;
  }

  function saveTeacherNotice(title, message) {
    try {
      if (!message || !message.trim()) {
        localStorage.removeItem(NOTICE_KEY);
      } else {
        localStorage.setItem(
          NOTICE_KEY,
          JSON.stringify({
            title: (title || "Thông báo từ Miss Nguyet").trim(),
            message: message.trim()
          })
        );
      }
    } catch {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  const JIMMY_IMG = "images/jimmy.gif";

  function jimmyImg(mood, cls) {
    const alt =
      mood === "strict"
        ? "Trợ lý Jimmy đang nghiêm khắc nhắc bài"
        : mood === "praise"
          ? "Trợ lý Jimmy đang vui mừng khen ngợi"
          : "Trợ lý Jimmy đang làm việc và nhắc bài";
    return `<img src="${JIMMY_IMG}" alt="${alt}" class="${cls || ""}" loading="lazy">`;
  }

  function buildGreeting() {
    const today = todayStr();
    const meta = loadMeta();
    const s = deps.getSummary();
    const todayCount = (meta.daily && meta.daily[today]) || 0;
    const notice = loadTeacherNotice();
    const gap = meta.lastStudy ? daysBetween(meta.lastStudy, today) : null;

    if (notice) {
      return {
        mood: "notice",
        label: notice.title || "THÔNG BÁO MỚI",
        text: notice.message,
        actionLabel: "Vào luyện tập ngay →",
        actionType: "practice"
      };
    }

    // Strict mode: inactive 2+ days or opened before with 0 progress
    if (gap !== null && gap >= 2) {
      return {
        mood: "strict",
        label: "JIMMY NGHIÊM KHẮC",
        text: `Này nhé! Đã ${gap} ngày bạn chưa làm câu nào rồi đấy! Jimmy giữ bảng điểm đây, hôm nay làm bù ít nhất ${DAILY_GOAL} câu mới được đi chơi nha!`,
        actionLabel: "Làm bù ngay 20 câu →",
        actionType: "practice"
      };
    }

    if (s.answered === 0 && meta.lastVisit && meta.lastVisit !== today) {
      return {
        mood: "strict",
        label: "JIMMY GIÁO HUẤN",
        text: "Vào web hôm trước rồi mà vẫn 0 câu à? Học tiếng Anh không tự chui vào đầu đâu nha! Mở Bộ 01 làm liền với Jimmy đi nào!",
        actionLabel: "Bắt đầu Bộ 01 →",
        actionType: "practice"
      };
    }

    // Praise mode: very active today or high accuracy
    if (todayCount >= DAILY_GOAL) {
      return {
        mood: "praise",
        label: "JIMMY KHEN NGỢI",
        text: `Đỉnh quá đi! Hôm nay bạn đã làm tận ${todayCount} câu và giữ chuỗi ${meta.streakDays || 1} ngày chăm chỉ! Jimmy thưởng một tràng pháo tay nè!`,
        actionLabel: "Cày tiếp bộ nữa →",
        actionType: "practice"
      };
    }

    if (s.answered >= 20 && s.accuracy >= 80) {
      return {
        mood: "praise",
        label: "JIMMY KHEN NGỢI",
        text: `Phong độ xuất sắc luôn! Bạn đã làm ${s.answered} câu với tỷ lệ đúng ${s.accuracy}% (${s.correct} dấu chân mèo). Tiếp tục giữ vững nhé!`,
        actionLabel: "Luyện tiếp thôi →",
        actionType: "practice"
      };
    }

    if (s.wrong >= 10 && s.accuracy < 60 && s.answered >= 15) {
      return {
        mood: "strict",
        label: "JIMMY NHẮC NHỞ NGHIÊM",
        text: `Khoan làm câu mới vội! Đang sai ${s.wrong} câu (${s.accuracy}% đúng) rồi nè — quay lại đọc kỹ giải thích và ôn hết câu sai với Jimmy đi nào!`,
        actionLabel: `Ôn lại ${s.wrong} câu sai →`,
        actionType: "wrong"
      };
    }

    // Gentle reminder
    const remain = Math.max(0, DAILY_GOAL - todayCount);
    const studentName = String(deps.getStudentName ? deps.getStudentName() : "").trim();
    const who = studentName || "bạn";
    const intro =
      todayCount > 0
        ? `Hôm nay ${who} đã làm ${todayCount} câu, chỉ còn ${remain} câu nữa là đủ mục tiêu ${DAILY_GOAL} câu/ngày thôi!`
        : s.answered > 0
          ? `Chào mừng ${who} quay lại! Bạn đã làm ${s.answered}/${s.total} câu (${s.correct} dấu chân mèo). Hôm nay làm ${DAILY_GOAL} câu cùng Jimmy nhé!`
          : `Chào ${who}, mình là trợ lý Jimmy! Hôm nay bắt đầu nhẹ nhàng với 1 bộ 20 câu cùng Jimmy để lấy dấu chân mèo đầu tiên nhé!`;

    return {
      mood: "remind",
      label: "",
      text: intro,
      actionLabel: "Vào làm bài ngay →",
      actionType: "practice"
    };
  }

  function ensureDom() {
    if (document.getElementById("jimmyRoot")) return;
    const root = document.createElement("div");
    root.id = "jimmyRoot";
    root.className = "jimmy-root";
    document.body.appendChild(root);
  }

  function renderWidget() {
    ensureDom();
    const root = document.getElementById("jimmyRoot");
    const msg = currentMsg || buildGreeting();
    const notice = loadTeacherNotice();
    const hasBadge = msg.mood === "strict" || !!notice;
    const savedTitle = notice ? notice.title : window.JIMMY_ANNOUNCEMENT.title || "Thông báo từ Miss Nguyet";
    const savedMessage = notice ? notice.message : "";

    root.innerHTML = `
      ${
        isOpen
          ? `
        <div class="jimmy-dialog jimmy-mood-${msg.mood}" role="dialog" aria-label="Trợ lý Jimmy">
          <div class="jimmy-cutout-stage">
            ${jimmyImg(msg.mood, "jimmy-cutout-img")}
          </div>

          <div class="jimmy-bubble">
            <button type="button" class="jimmy-close" id="jimmyCloseBtn" aria-label="Đóng Jimmy">
              <i class="fa-solid fa-xmark"></i>
            </button>
            <div class="jimmy-bubble-head">
              ${msg.label ? `<span class="jimmy-tag">${esc(msg.label)}</span>` : ""}
              <span class="jimmy-name">Trợ lý Jimmy</span>
            </div>

            <p class="jimmy-text">${esc(msg.text)}</p>

            <div class="jimmy-actions">
              ${
                msg.actionLabel
                  ? `<button type="button" class="btn-primary jimmy-cta" id="jimmyActionBtn">${esc(msg.actionLabel)}</button>`
                  : ""
              }
              <button type="button" class="btn-secondary jimmy-dismiss" id="jimmyLaterBtn">Ẩn</button>
            </div>

            <details class="jimmy-admin">
              <summary><i class="fa-solid fa-bullhorn"></i> Thông báo của cô giáo</summary>
              <div class="jimmy-admin-body">
                <input type="text" id="jimmyNoticeTitle" class="jimmy-input" placeholder="Tiêu đề thông báo..." value="${esc(savedTitle)}">
                <textarea id="jimmyNoticeMsg" class="jimmy-input jimmy-textarea" rows="2" placeholder="Nhập thông báo muốn Jimmy nhắc học viên...">${esc(savedMessage)}</textarea>
                <div class="jimmy-admin-btns">
                  <button type="button" class="btn-secondary" id="jimmySaveNoticeBtn">Lưu thông báo</button>
                  <button type="button" class="btn-secondary" id="jimmyClearNoticeBtn" ${notice ? "" : "disabled"}>Xóa</button>
                </div>
                <div class="jimmy-admin-note">Lưu trên máy hiện tại. Muốn gửi chung cả lớp online, sửa <code>JIMMY_ANNOUNCEMENT</code> trong <code>js/jimmy.js</code>.</div>
              </div>
            </details>
          </div>
        </div>
      `
          : ""
      }
      <button type="button" class="jimmy-fab jimmy-mood-${msg.mood}" id="jimmyFabBtn" title="Mở trợ lý Jimmy">
        ${jimmyImg(msg.mood, "jimmy-fab-cutout")}
        <span class="jimmy-fab-label">Jimmy</span>
        ${hasBadge && !isOpen ? `<span class="jimmy-dot"></span>` : ""}
      </button>
    `;

    document.getElementById("jimmyFabBtn").addEventListener("click", () => {
      isOpen = !isOpen;
      if (isOpen) currentMsg = buildGreeting();
      renderWidget();
    });

    if (isOpen) {
      document.getElementById("jimmyCloseBtn").addEventListener("click", () => {
        isOpen = false;
        renderWidget();
      });
      document.getElementById("jimmyLaterBtn").addEventListener("click", () => {
        isOpen = false;
        renderWidget();
      });
      const actBtn = document.getElementById("jimmyActionBtn");
      if (actBtn) {
        actBtn.addEventListener("click", () => {
          isOpen = false;
          renderWidget();
          deps.onQuickAction(msg.actionType || "practice");
        });
      }
      document.getElementById("jimmySaveNoticeBtn").addEventListener("click", () => {
        const t = document.getElementById("jimmyNoticeTitle").value;
        const m = document.getElementById("jimmyNoticeMsg").value;
        saveTeacherNotice(t, m);
        currentMsg = buildGreeting();
        renderWidget();
      });
      const clearBtn = document.getElementById("jimmyClearNoticeBtn");
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          saveTeacherNotice("", "");
          currentMsg = buildGreeting();
          renderWidget();
        });
      }
    }
  }

  function showReaction(mood, label, text, actionLabel, actionType) {
    currentMsg = { mood, label, text, actionLabel: actionLabel || null, actionType: actionType || "practice" };
    isOpen = true;
    renderWidget();
  }

  window.JimmyAssistant = {
    init(options) {
      deps = { ...deps, ...(options || {}) };
      const today = todayStr();
      const meta = loadMeta();
      currentMsg = buildGreeting();
      meta.lastVisit = today;
      saveMeta(meta);
      // Greet automatically on every page open / login.
      isOpen = true;
      renderWidget();
    },

    onAnswer(isCorrect, sessionStats) {
      const today = todayStr();
      const meta = loadMeta();
      if (!meta.daily) meta.daily = {};
      meta.daily[today] = (meta.daily[today] || 0) + 1;

      if (meta.lastStudy !== today) {
        const gap = meta.lastStudy ? daysBetween(meta.lastStudy, today) : null;
        meta.streakDays = gap === 1 ? (meta.streakDays || 0) + 1 : 1;
        meta.lastStudy = today;
      }
      saveMeta(meta);

      if (isCorrect) {
        correctStreak++;
        wrongStreak = 0;
      } else {
        wrongStreak++;
        correctStreak = 0;
      }

      // Check set completion first
      if (sessionStats && sessionStats.total > 0 && sessionStats.answered === sessionStats.total) {
        if (sessionStats.accuracy >= 80) {
          showReaction(
            "praise",
            "JIMMY TUNG HOA",
            pick([
              `Hoàn thành ${sessionStats.total}/${sessionStats.total} câu với ${sessionStats.accuracy}% chính xác! Xuất sắc quá trời luôn, Jimmy tự hào về bạn lắm!`,
              `Tuyệt vời! ${sessionStats.correct} dấu chân mèo bỏ túi rồi! Giữ nhiệt thế này thì điểm TOEIC vèo vèo nhé!`
            ]),
            sessionStats.wrong ? `Ôn lại ${sessionStats.wrong} câu sai →` : "Chọn bộ tiếp theo →",
            sessionStats.wrong ? "wrong" : "practice"
          );
        } else {
          showReaction(
            "strict",
            "JIMMY GIÁO HUẤN",
            `Xong bộ rồi nhưng mới đạt ${sessionStats.accuracy}% (${sessionStats.wrong} câu sai) thôi nha! Không được lướt qua đâu — bấm ôn lại các câu sai ngay cho Jimmy!`,
            `Ôn lại ${sessionStats.wrong} câu sai →`,
            "wrong"
          );
        }
        return;
      }

      // Celebrate 5 correct in a row
      if (correctStreak > 0 && correctStreak % 5 === 0) {
        showReaction(
          "praise",
          "CHUỖI ĐÚNG x" + correctStreak,
          pick([
            `Ối giời ơi, ${correctStreak} câu đúng liên tiếp! Học viên chăm ngoan số 1 của Miss Nguyet đây rồi!`,
            `Bắt được ${correctStreak} dấu chân mèo liền tay! Không thể cản nổi bạn hôm nay!`
          ]),
          null
        );
        return;
      }

      // Strict nudge on 3 wrong in a row
      if (wrongStreak === 3) {
        showReaction(
          "strict",
          "JIMMY TUÝT CÒI",
          "Khoan khoan! Sai 3 câu liên tiếp rồi đó! Dừng 5 giây, đọc kỹ giải thích và tự phân tích lại vị trí chỗ trống trước khi bấm tiếp nha!",
          null
        );
        wrongStreak = 0;
        return;
      }

      // Celebrate hitting daily goal
      if (meta.daily[today] === DAILY_GOAL) {
        showReaction(
          "praise",
          "ĐẠT MỤC TIÊU NGÀY",
          `Chúc mừng! Hôm nay bạn đã hoàn thành đủ mục tiêu ${DAILY_GOAL} câu! Chuỗi chăm chỉ: ${meta.streakDays} ngày!`,
          null
        );
        return;
      }

      // Keep button badge/tooltip quietly fresh
      if (!isOpen) renderWidget();
    },

    refresh() {
      currentMsg = buildGreeting();
      renderWidget();
    }
  };
})();
