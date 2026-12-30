(() => {
  const DATA = window.CNPM_DATA;
  if (!DATA || !Array.isArray(DATA.questions)) {
    document.body.innerHTML = "<p style='padding:24px'>Không tải được dữ liệu <code>data.js</code>.</p>";
    return;
  }

  const LS_KEY = "cnpm_comp269_state_v1";
  const defaultState = { theme: "light", bookmarks: [], wrongIds: [] };
  let saved = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(saved));
    } catch {
      // ignore storage quota errors
    }
    updateNotebookCount();
  }

  const bookmarkSet = new Set(saved.bookmarks);
  const wrongSet = new Set(saved.wrongIds);

  // Runtime state
  let mode = "study"; // "study" | "testing" | "exam"
  let showAllAnswers = false;
  let selections = {}; // qid -> "a"|"b"|"c"|"d"
  let revealed = new Set(); // qids with answer box visible
  let examQuestions = [];
  let examSubmitted = false;
  let examSeconds = 40 * 60;
  let examTimerId = null;
  let notebookFilter = "all"; // "all" | "star" | "wrong"

  // Elements
  const metaTotal = document.getElementById("metaTotal");
  const tabQuizCount = document.getElementById("tabQuizCount");
  const tabNotebookCount = document.getElementById("tabNotebookCount");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  const modeStudyBtn = document.getElementById("modeStudy");
  const modeTestingBtn = document.getElementById("modeTesting");
  const modeExamBtn = document.getElementById("modeExam");
  const studyFilters = document.getElementById("studyFilters");
  const sectionSelect = document.getElementById("sectionSelect");
  const searchInput = document.getElementById("searchInput");
  const toggleAllBtn = document.getElementById("toggleAllAnswers");
  const resetProgressBtn = document.getElementById("resetProgressBtn");

  const examBar = document.getElementById("examBar");
  const examAnswered = document.getElementById("examAnswered");
  const examTotal = document.getElementById("examTotal");
  const examTimer = document.getElementById("examTimer");
  const examSubmitBtn = document.getElementById("examSubmitBtn");
  const examExitBtn = document.getElementById("examExitBtn");
  const examResultBanner = document.getElementById("examResultBanner");

  const quizStatsLine = document.getElementById("quizStatsLine");
  const quizList = document.getElementById("quizList");
  const notebookList = document.getElementById("notebookList");

  // Init metadata
  metaTotal.textContent = DATA.questions.length;
  tabQuizCount.textContent = DATA.questions.length;

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    themeIcon.textContent = t === "dark" ? "☀️" : "🌙";
    themeLabel.textContent = t === "dark" ? "Sáng" : "Tối";
  }
  applyTheme(saved.theme);

  themeToggle.addEventListener("click", () => {
    saved.theme = saved.theme === "dark" ? "light" : "dark";
    applyTheme(saved.theme);
    saveState();
  });

  // Populate section dropdown
  function populateSections() {
    const frag = document.createDocumentFragment();
    const optAll = document.createElement("option");
    optAll.value = "__all__";
    optAll.textContent = `Tất cả ngân hàng (${DATA.questions.length} câu)`;
    frag.appendChild(optAll);

    const optTest = document.createElement("option");
    optTest.value = "__testing__";
    optTest.textContent = `⭐ Trọng tâm Kiểm thử phần mềm (${DATA.meta.testingFocusCount} câu)`;
    frag.appendChild(optTest);

    for (const s of DATA.sections) {
      const opt = document.createElement("option");
      opt.value = s.id;
      const prefix = s.isTestingFocus ? "⭐ " : "";
      opt.textContent = `${prefix}${s.title} (${s.count} câu)`;
      frag.appendChild(opt);
    }
    sectionSelect.appendChild(frag);
  }
  populateSections();

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      document.querySelectorAll(".tab-panel").forEach((p) => {
        p.classList.toggle("active", p.id === `tab-${target}`);
      });
      if (target === "notebook") renderNotebook();
    });
  });

  // Mode switching
  function stopExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function setMode(nextMode) {
    stopExamTimer();
    mode = nextMode;
    modeStudyBtn.classList.toggle("active", nextMode === "study");
    modeTestingBtn.classList.toggle("active", nextMode === "testing");
    modeExamBtn.classList.toggle("active", nextMode === "exam");

    examResultBanner.classList.add("hidden");
    examResultBanner.textContent = "";

    if (nextMode === "exam") {
      studyFilters.classList.add("hidden");
      examBar.classList.remove("hidden");
      startExam();
    } else {
      studyFilters.classList.remove("hidden");
      examBar.classList.add("hidden");
      if (nextMode === "testing") {
        sectionSelect.value = "__testing__";
      }
      renderQuiz();
    }
  }

  modeStudyBtn.addEventListener("click", () => {
    if (sectionSelect.value === "__testing__") sectionSelect.value = "__all__";
    setMode("study");
  });
  modeTestingBtn.addEventListener("click", () => setMode("testing"));
  modeExamBtn.addEventListener("click", () => setMode("exam"));
  examExitBtn.addEventListener("click", () => setMode("study"));

  function startExam() {
    selections = {};
    revealed.clear();
    examSubmitted = false;
    examSeconds = 40 * 60;
    const pool = [...DATA.questions];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    examQuestions = pool.slice(0, 40);
    examTotal.textContent = examQuestions.length;
    examAnswered.textContent = "0";
    examTimer.textContent = formatTime(examSeconds);
    examSubmitBtn.disabled = false;
    renderQuiz();

    examTimerId = setInterval(() => {
      if (examSubmitted) return;
      examSeconds--;
      examTimer.textContent = formatTime(Math.max(0, examSeconds));
      if (examSeconds <= 0) {
        submitExam(true);
      }
    }, 1000);
  }

  function submitExam(auto = false) {
    if (examSubmitted) return;
    examSubmitted = true;
    stopExamTimer();
    examSubmitBtn.disabled = true;

    let correct = 0;
    for (const q of examQuestions) {
      const picked = selections[q.id] || "";
      if (picked && picked === q.answerLetter) {
        correct++;
      } else {
        wrongSet.add(q.id);
      }
      revealed.add(q.id);
    }
    saved.wrongIds = Array.from(wrongSet);
    saveState();

    const score7 = ((correct / examQuestions.length) * 7).toFixed(2);
    const score10 = ((correct / examQuestions.length) * 10).toFixed(2);
    const prefix = auto ? "Hết giờ! Đã tự động chấm bài — " : "Kết quả thi thử: ";
    examResultBanner.textContent = `${prefix}${correct}/${examQuestions.length} câu đúng · Quy đổi: ${score7}/7.00 điểm phần trắc nghiệm (${score10}/10). Các câu sai đã được thêm vào Sổ tay.`;
    examResultBanner.classList.remove("hidden");
    renderQuiz();
  }

  examSubmitBtn.addEventListener("click", () => submitExam(false));

  // Filter / search events
  sectionSelect.addEventListener("change", () => {
    mode = sectionSelect.value === "__testing__" ? "testing" : "study";
    modeStudyBtn.classList.toggle("active", mode === "study");
    modeTestingBtn.classList.toggle("active", mode === "testing");
    renderQuiz();
  });

  searchInput.addEventListener("input", () => renderQuiz());

  toggleAllBtn.addEventListener("click", () => {
    showAllAnswers = !showAllAnswers;
    toggleAllBtn.textContent = showAllAnswers ? "Ẩn tất cả đáp án" : "Hiện tất cả đáp án";
    renderQuiz();
  });

  resetProgressBtn.addEventListener("click", () => {
    selections = {};
    revealed.clear();
    renderQuiz();
  });

  // Safe rich text helper for question stems (handles ```code``` blocks + inline `code`)
  function escapeHtml(s) {
    return (s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderStemHtml(text) {
    const parts = (text || "").split(/(```[\s\S]*?```)/g);
    return parts
      .map((part) => {
        if (part.startsWith("```") && part.endsWith("```")) {
          const inner = part.replace(/^```[^\n]*\n?/, "").replace(/```$/, "");
          return `<pre class="q-code">${escapeHtml(inner)}</pre>`;
        }
        return escapeHtml(part).replace(/`([^`]+)`/g, "<code>$1</code>");
      })
      .join("");
  }

  function renderInlineMd(s) {
    return escapeHtml(s)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function getOptionLetter(opt) {
    const m = (opt || "").match(/^([a-dA-D])\s*[\.\,\)]\s*/);
    return m ? m[1].toLowerCase() : "";
  }

  function getFilteredQuestions() {
    const secVal = sectionSelect.value;
    const kw = searchInput.value.trim().toLowerCase();
    return DATA.questions.filter((q) => {
      if (secVal === "__testing__" && !q.isTestingFocus) return false;
      if (secVal !== "__all__" && secVal !== "__testing__" && q.sectionId !== secVal) return false;
      if (!kw) return true;
      const hay = `${q.qtext} ${q.options.join(" ")} ${q.sectionTitle} ${q.explanation}`.toLowerCase();
      return hay.includes(kw);
    });
  }

  function buildQuestionCard(q, displayIndex, inExamMode) {
    const card = document.createElement("article");
    card.className = "q-card" + (q.isTestingFocus ? " is-testing" : "");

    const head = document.createElement("div");
    head.className = "q-head";

    const meta = document.createElement("div");
    meta.className = "q-meta";
    const numSpan = document.createElement("span");
    numSpan.className = "q-num";
    numSpan.textContent = inExamMode ? `Câu ${displayIndex}/40` : `Câu ${q.num}`;
    meta.appendChild(numSpan);

    if (q.isTestingFocus) {
      const tb = document.createElement("span");
      tb.className = "q-badge-test";
      tb.textContent = "Trọng tâm Kiểm thử";
      meta.appendChild(tb);
    }

    const secSpan = document.createElement("span");
    secSpan.textContent = q.sectionTitle.replace(/\s*\(Trích từ.*?\)/, "");
    meta.appendChild(secSpan);

    const starBtn = document.createElement("button");
    starBtn.type = "button";
    const isStar = bookmarkSet.has(q.id);
    starBtn.className = "star-btn" + (isStar ? " active" : "");
    starBtn.textContent = isStar ? "★ Đã lưu" : "☆ Lưu";
    starBtn.addEventListener("click", () => {
      if (bookmarkSet.has(q.id)) bookmarkSet.delete(q.id);
      else bookmarkSet.add(q.id);
      saved.bookmarks = Array.from(bookmarkSet);
      saveState();
      const nowStar = bookmarkSet.has(q.id);
      starBtn.classList.toggle("active", nowStar);
      starBtn.textContent = nowStar ? "★ Đã lưu" : "☆ Lưu";
      if (document.getElementById("tab-notebook").classList.contains("active")) renderNotebook();
    });

    head.appendChild(meta);
    head.appendChild(starBtn);
    card.appendChild(head);

    const stem = document.createElement("div");
    stem.className = "q-text";
    stem.innerHTML = renderStemHtml(q.qtext);
    card.appendChild(stem);

    const picked = selections[q.id] || "";
    const showAnswer = !inExamMode
      ? (showAllAnswers || revealed.has(q.id) || Boolean(picked))
      : examSubmitted;

    const optsDiv = document.createElement("div");
    optsDiv.className = "options";
    for (const opt of q.options) {
      const letter = getOptionLetter(opt);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt-btn";
      b.textContent = opt;

      if (showAnswer) {
        if (letter && letter === q.answerLetter) b.classList.add("correct");
        else if (picked && letter === picked && letter !== q.answerLetter) b.classList.add("wrong");
      } else if (picked && letter === picked) {
        b.classList.add("selected");
      }

      b.addEventListener("click", () => {
        if (inExamMode && examSubmitted) return;
        selections[q.id] = letter;
        if (!inExamMode) {
          revealed.add(q.id);
          if (letter && letter !== q.answerLetter) {
            wrongSet.add(q.id);
            saved.wrongIds = Array.from(wrongSet);
            saveState();
          } else if (letter && letter === q.answerLetter && wrongSet.has(q.id)) {
            wrongSet.delete(q.id);
            saved.wrongIds = Array.from(wrongSet);
            saveState();
          }
        } else {
          const answeredCount = examQuestions.filter((item) => selections[item.id]).length;
          examAnswered.textContent = answeredCount;
        }
        const replacement = buildQuestionCard(q, displayIndex, inExamMode);
        card.replaceWith(replacement);
      });
      optsDiv.appendChild(b);
    }
    card.appendChild(optsDiv);

    if (!inExamMode) {
      const foot = document.createElement("div");
      foot.className = "q-foot";
      const toggleAns = document.createElement("button");
      toggleAns.type = "button";
      toggleAns.className = "btn btn-ghost";
      toggleAns.textContent = showAnswer ? "Ẩn đáp án" : "Xem đáp án & giải thích";
      toggleAns.addEventListener("click", () => {
        if (revealed.has(q.id)) revealed.delete(q.id);
        else revealed.add(q.id);
        const replacement = buildQuestionCard(q, displayIndex, inExamMode);
        card.replaceWith(replacement);
      });
      foot.appendChild(toggleAns);
      card.appendChild(foot);
    }

    if (showAnswer) {
      const box = document.createElement("div");
      box.className = "ans-box";
      const noteHtml = q.answerNote ? `<span class="ans-note">(${escapeHtml(q.answerNote.replace(/^\(|\)$/g, ""))})</span>` : "";
      const expHtml = q.explanation ? `<div class="ans-exp"><strong>Giải thích:</strong> ${renderInlineMd(q.explanation)}</div>` : "";
      box.innerHTML = `<strong>Đáp án:</strong> <code>${escapeHtml(q.answerRaw)}</code>${noteHtml}${expHtml}`;
      card.appendChild(box);
    }

    return card;
  }

  function renderQuiz() {
    const inExam = mode === "exam";
    const list = inExam ? examQuestions : getFilteredQuestions();
    quizList.innerHTML = "";

    if (inExam) {
      quizStatsLine.textContent = examSubmitted
        ? "Đã nộp bài — xem lại đáp án đúng/sai và giải thích bên dưới."
        : "Chế độ thi thử: bấm chọn đáp án, hết giờ hoặc bấm Nộp bài để chấm điểm.";
    } else {
      const answered = list.filter((q) => selections[q.id]).length;
      const correct = list.filter((q) => selections[q.id] && selections[q.id] === q.answerLetter).length;
      quizStatsLine.textContent = `Hiển thị ${list.length} / ${DATA.questions.length} câu · Đã chọn: ${answered} · Đúng: ${correct}`;
    }

    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Không tìm thấy câu hỏi phù hợp. Hãy thử từ khóa khác.";
      quizList.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    list.forEach((q, idx) => frag.appendChild(buildQuestionCard(q, idx + 1, inExam)));
    quizList.appendChild(frag);
  }

  // Notebook tab
  function updateNotebookCount() {
    const union = new Set([...bookmarkSet, ...wrongSet]);
    tabNotebookCount.textContent = union.size;
  }

  const nbAll = document.getElementById("nbFilterAll");
  const nbStar = document.getElementById("nbFilterStar");
  const nbWrong = document.getElementById("nbFilterWrong");
  const nbClear = document.getElementById("nbClearBtn");

  function setNbFilter(f) {
    notebookFilter = f;
    nbAll.classList.toggle("active", f === "all");
    nbStar.classList.toggle("active", f === "star");
    nbWrong.classList.toggle("active", f === "wrong");
    renderNotebook();
  }
  nbAll.addEventListener("click", () => setNbFilter("all"));
  nbStar.addEventListener("click", () => setNbFilter("star"));
  nbWrong.addEventListener("click", () => setNbFilter("wrong"));
  nbClear.addEventListener("click", () => {
    bookmarkSet.clear();
    wrongSet.clear();
    saved.bookmarks = [];
    saved.wrongIds = [];
    saveState();
    renderNotebook();
  });

  function renderNotebook() {
    notebookList.innerHTML = "";
    let ids;
    if (notebookFilter === "star") ids = bookmarkSet;
    else if (notebookFilter === "wrong") ids = wrongSet;
    else ids = new Set([...bookmarkSet, ...wrongSet]);

    const items = DATA.questions.filter((q) => ids.has(q.id));
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Chưa có câu nào trong sổ tay. Hãy bấm ☆ Lưu hoặc làm thử trắc nghiệm ở tab đầu tiên!";
      notebookList.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    items.forEach((q, idx) => frag.appendChild(buildQuestionCard(q, idx + 1, false)));
    notebookList.appendChild(frag);
  }

  // Initial render
  updateNotebookCount();
  renderQuiz();
})();
