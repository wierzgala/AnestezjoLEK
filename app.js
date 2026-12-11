(function () {
  "use strict";

  const LETTERS = ["A", "B", "C", "D", "E"];
  const STORAGE_KEY = "anestezjolek_progress_v1";
  const THEME_KEY = "anestezjolek_theme";
  const LEK_PASS_THRESHOLD = 56; // %

  const QUESTIONS = window.QUIZ_QUESTIONS || [];
  const CATEGORIES = window.QUIZ_CATEGORIES || [];

  // ==================== STAN ZAPISANY ====================
  let savedProgress = loadProgress();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          results: parsed.results || {}, // { [id]: 'correct' | 'wrong' }
          flagged: parsed.flagged || {}  // { [id]: true }
        };
      }
    } catch (e) {
      // ignore storage errors
    }
    return { results: {}, flagged: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProgress));
    } catch (e) {
      // ignore storage errors
    }
  }

  // ==================== STAN KONFIGURACJI I SESJI ====================
  let selectedCategories = new Set(CATEGORIES.map((c) => c.id));
  let selectedPoolFilter = "all"; // 'all' | 'unanswered' | 'wrong' | 'flagged'
  let currentReviewFilter = "all";

  let session = null;
  /*
    session = {
      mode: 'study' | 'exam',
      items: [{ q, optionOrder, correctDisplayIdx, selectedDisplayIdx, eliminated: Set }],
      currentIndex: 0,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      timerInterval: null,
      remainingSeconds: 0,
      finished: false
    }
  */

  // ==================== ELEMENTY DOM ====================
  const el = {
    screenStart: document.getElementById("screenStart"),
    screenQuiz: document.getElementById("screenQuiz"),
    screenResults: document.getElementById("screenResults"),

    btnHomeBrand: document.getElementById("btnHomeBrand"),
    btnThemeToggle: document.getElementById("btnThemeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    btnOpenShare: document.getElementById("btnOpenShare"),
    shareModal: document.getElementById("shareModal"),
    btnCloseShare: document.getElementById("btnCloseShare"),
    shareUrlInput: document.getElementById("shareUrlInput"),
    btnCopyLink: document.getElementById("btnCopyLink"),
    copyLinkFeedback: document.getElementById("copyLinkFeedback"),

    // Start
    statMasteredCount: document.getElementById("statMasteredCount"),
    statCorrectRate: document.getElementById("statCorrectRate"),
    statWrongCount: document.getElementById("statWrongCount"),
    statFlaggedCount: document.getElementById("statFlaggedCount"),
    modeCardStudy: document.getElementById("modeCardStudy"),
    modeCardExam: document.getElementById("modeCardExam"),
    poolFilterGroup: document.getElementById("poolFilterGroup"),
    chkShuffleQuestions: document.getElementById("chkShuffleQuestions"),
    chkShuffleOptions: document.getElementById("chkShuffleOptions"),
    categoriesContainer: document.getElementById("categoriesContainer"),
    btnSelectAllCats: document.getElementById("btnSelectAllCats"),
    btnDeselectAllCats: document.getElementById("btnDeselectAllCats"),
    btnResetStats: document.getElementById("btnResetStats"),
    selectedCountLabel: document.getElementById("selectedCountLabel"),
    btnStartQuiz: document.getElementById("btnStartQuiz"),
    startValidationMsg: document.getElementById("startValidationMsg"),

    // Quiz
    btnExitQuiz: document.getElementById("btnExitQuiz"),
    quizProgressText: document.getElementById("quizProgressText"),
    quizProgressBar: document.getElementById("quizProgressBar"),
    examTimerBadge: document.getElementById("examTimerBadge"),
    examTimerText: document.getElementById("examTimerText"),
    btnToggleMap: document.getElementById("btnToggleMap"),
    quizLayout: document.querySelector(".quiz-layout"),
    qCategoryBadge: document.getElementById("qCategoryBadge"),
    qOriginalIdLabel: document.getElementById("qOriginalIdLabel"),
    btnFlagQuestion: document.getElementById("btnFlagQuestion"),
    flagBtnText: document.getElementById("flagBtnText"),
    questionStem: document.getElementById("questionStem"),
    optionsContainer: document.getElementById("optionsContainer"),
    explanationBox: document.getElementById("explanationBox"),
    explanationStatusIcon: document.getElementById("explanationStatusIcon"),
    explanationTitle: document.getElementById("explanationTitle"),
    explanationText: document.getElementById("explanationText"),
    btnPrevQuestion: document.getElementById("btnPrevQuestion"),
    btnNextQuestion: document.getElementById("btnNextQuestion"),
    btnFinishQuiz: document.getElementById("btnFinishQuiz"),
    questionMapGrid: document.getElementById("questionMapGrid"),
    mapAnsweredCount: document.getElementById("mapAnsweredCount"),
    mapLegendStudy: document.getElementById("mapLegendStudy"),
    btnFinishFromSidebar: document.getElementById("btnFinishFromSidebar"),

    // Results
    resultsScoreCircle: document.getElementById("resultsScoreCircle"),
    resultsPercent: document.getElementById("resultsPercent"),
    resultsFraction: document.getElementById("resultsFraction"),
    resultsPassBadge: document.getElementById("resultsPassBadge"),
    resultsHeadline: document.getElementById("resultsHeadline"),
    resultsSubtext: document.getElementById("resultsSubtext"),
    resCorrectNum: document.getElementById("resCorrectNum"),
    resWrongNum: document.getElementById("resWrongNum"),
    resSkippedNum: document.getElementById("resSkippedNum"),
    resTimeTaken: document.getElementById("resTimeTaken"),
    btnRetryWrong: document.getElementById("btnRetryWrong"),
    btnCopyScore: document.getElementById("btnCopyScore"),
    copyScoreFeedback: document.getElementById("copyScoreFeedback"),
    btnBackToStart: document.getElementById("btnBackToStart"),
    resultsCategoryBreakdown: document.getElementById("resultsCategoryBreakdown"),
    reviewFilterGroup: document.getElementById("reviewFilterGroup"),
    reviewListContainer: document.getElementById("reviewListContainer")
  };

  // ==================== MOTYW JASNY / CIEMNY ====================
  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {}
    if (!saved) {
      saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    el.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  // ==================== POMOCNICZE ====================
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return String(m).padStart(2, "0") + ":" + String(rem).padStart(2, "0");
  }

  function getCategoryById(catId) {
    return CATEGORIES.find((c) => c.id === catId) || { id: catId, name: "Dział " + catId, shortName: "Dział " + catId };
  }

  function pluralizePytania(n) {
    if (n === 1) return "1 pytanie";
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
      return n + " pytania";
    }
    return n + " pytań";
  }

  function switchScreen(target) {
    [el.screenStart, el.screenQuiz, el.screenResults].forEach((sc) => sc.classList.remove("active"));
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== EKRAN STARTOWY ====================
  function getFilteredQuestionsForSetup() {
    return QUESTIONS.filter((q) => {
      if (!selectedCategories.has(q.category)) return false;
      if (selectedPoolFilter === "unanswered") {
        return !savedProgress.results[q.id];
      }
      if (selectedPoolFilter === "wrong") {
        return savedProgress.results[q.id] === "wrong";
      }
      if (selectedPoolFilter === "flagged") {
        return Boolean(savedProgress.flagged[q.id]);
      }
      return true;
    });
  }

  function renderStartScreen() {
    // Ogólne statystyki
    const total = QUESTIONS.length;
    const answeredIds = Object.keys(savedProgress.results);
    const answeredCount = answeredIds.length;
    const correctCount = answeredIds.filter((id) => savedProgress.results[id] === "correct").length;
    const wrongCount = answeredIds.filter((id) => savedProgress.results[id] === "wrong").length;
    const flaggedCount = Object.keys(savedProgress.flagged).filter((id) => savedProgress.flagged[id]).length;

    el.statMasteredCount.textContent = answeredCount + " / " + total;
    el.statCorrectRate.textContent =
      answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) + "% (" + correctCount + ")" : "—";
    el.statWrongCount.textContent = String(wrongCount);
    el.statFlaggedCount.textContent = String(flaggedCount);

    // Lista działów
    el.categoriesContainer.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const catQuestions = QUESTIONS.filter((q) => q.category === cat.id);
      const catCorrect = catQuestions.filter((q) => savedProgress.results[q.id] === "correct").length;
      const pct = catQuestions.length > 0 ? Math.round((catCorrect / catQuestions.length) * 100) : 0;

      const label = document.createElement("label");
      label.className = "cat-item";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = selectedCategories.has(cat.id);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          selectedCategories.add(cat.id);
        } else {
          selectedCategories.delete(cat.id);
        }
        updateSelectedCounter();
      });

      const info = document.createElement("div");
      info.className = "cat-info";
      info.innerHTML =
        '<div class="cat-name-row">' +
        "<span>" + escapeHtml(cat.name) + "</span>" +
        '<span class="cat-count">' + catCorrect + "/" + catQuestions.length + " opanowane</span>" +
        "</div>" +
        '<div class="cat-mini-bar"><div class="cat-mini-fill" style="width: ' + pct + '%"></div></div>';

      label.appendChild(checkbox);
      label.appendChild(info);
      el.categoriesContainer.appendChild(label);
    });

    updateSelectedCounter();
  }

  function updateSelectedCounter() {
    const matching = getFilteredQuestionsForSetup();
    el.selectedCountLabel.textContent = pluralizePytania(matching.length);
    el.startValidationMsg.classList.add("hidden");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== START SESJI QUIZU ====================
  function startQuizWithQuestions(questionList, forcedMode) {
    stopExamTimer();

    const modeInput = document.querySelector('input[name="quizMode"]:checked');
    const mode = forcedMode || (modeInput ? modeInput.value : "study");
    const doShuffleQ = el.chkShuffleQuestions.checked;
    const doShuffleOpt = el.chkShuffleOptions.checked;

    const orderedQuestions = doShuffleQ ? shuffleArray(questionList) : questionList.slice();

    const items = orderedQuestions.map((q) => {
      const optionOrder = doShuffleOpt ? shuffleArray([0, 1, 2, 3, 4]) : [0, 1, 2, 3, 4];
      const correctDisplayIdx = optionOrder.indexOf(q.correct);
      return {
        q: q,
        optionOrder: optionOrder,
        correctDisplayIdx: correctDisplayIdx,
        selectedDisplayIdx: null,
        eliminated: new Set()
      };
    });

    const examSeconds = Math.ceil(items.length * 72); // 1,2 min / pytanie (60 min dla 50 pytań)

    session = {
      mode: mode,
      items: items,
      currentIndex: 0,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      timerInterval: null,
      remainingSeconds: examSeconds,
      finished: false
    };

    if (mode === "exam") {
      el.examTimerBadge.classList.remove("hidden", "urgent");
      el.examTimerText.textContent = formatSeconds(session.remainingSeconds);
      el.mapLegendStudy.innerHTML =
        '<span><i class="dot" style="background:var(--primary)"></i> Zaznaczona</span>' +
        '<span><i class="dot dot-flag"></i> Flaga</span>';
      startExamTimer();
    } else {
      el.examTimerBadge.classList.add("hidden");
      el.mapLegendStudy.innerHTML =
        '<span><i class="dot dot-correct"></i> Poprawna</span>' +
        '<span><i class="dot dot-wrong"></i> Błędna</span>' +
        '<span><i class="dot dot-flag"></i> Flaga</span>';
    }

    switchScreen(el.screenQuiz);
    renderCurrentQuestion();
    renderQuestionMap();
  }

  function startExamTimer() {
    stopExamTimer();
    session.timerInterval = setInterval(() => {
      if (!session || session.finished) return;
      session.remainingSeconds -= 1;
      if (session.remainingSeconds <= 300) {
        el.examTimerBadge.classList.add("urgent");
      }
      el.examTimerText.textContent = formatSeconds(session.remainingSeconds);
      if (session.remainingSeconds <= 0) {
        stopExamTimer();
        finishQuiz(true);
      }
    }, 1000);
  }

  function stopExamTimer() {
    if (session && session.timerInterval) {
      clearInterval(session.timerInterval);
      session.timerInterval = null;
    }
  }

  // ==================== RENDEROWANIE PYTANIA ====================
  function renderCurrentQuestion() {
    if (!session) return;
    const idx = session.currentIndex;
    const total = session.items.length;
    const item = session.items[idx];
    const q = item.q;
    const cat = getCategoryById(q.category);

    el.quizProgressText.textContent = "Pytanie " + (idx + 1) + " z " + total;
    el.quizProgressBar.style.width = Math.round(((idx + 1) / total) * 100) + "%";

    el.qCategoryBadge.textContent = cat.name;
    el.qOriginalIdLabel.textContent = "Pytanie #" + q.id;
    el.questionStem.textContent = q.question;

    // Flaga
    const isFlagged = Boolean(savedProgress.flagged[q.id]);
    el.btnFlagQuestion.classList.toggle("flagged", isFlagged);
    el.flagBtnText.textContent = isFlagged ? "Oznaczono" : "Do powtórki";

    // Opcje A-E
    el.optionsContainer.innerHTML = "";
    const isStudyAnswered = session.mode === "study" && item.selectedDisplayIdx !== null;

    item.optionOrder.forEach((origOptIdx, dispIdx) => {
      const row = document.createElement("div");
      row.className = "option-row";
      if (item.eliminated.has(dispIdx)) {
        row.classList.add("eliminated");
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (session.mode === "exam" && item.selectedDisplayIdx === dispIdx) {
        btn.classList.add("selected-exam");
      }

      if (isStudyAnswered) {
        btn.disabled = true;
        if (dispIdx === item.correctDisplayIdx) {
          btn.classList.add("is-correct");
        } else if (dispIdx === item.selectedDisplayIdx) {
          btn.classList.add("is-wrong");
        }
      }

      btn.innerHTML =
        '<span class="option-letter">' + LETTERS[dispIdx] + "</span>" +
        '<span class="option-text">' + escapeHtml(q.options[origOptIdx]) + "</span>";

      btn.addEventListener("click", () => handleSelectOption(dispIdx));
      btn.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        toggleEliminateOption(dispIdx);
      });

      const strikeBtn = document.createElement("button");
      strikeBtn.type = "button";
      strikeBtn.className = "strike-btn";
      strikeBtn.title = "Wykreśl / przywróć ten dystraktor (prawy przycisk myszy)";
      strikeBtn.textContent = "✕";
      strikeBtn.addEventListener("click", () => toggleEliminateOption(dispIdx));

      row.appendChild(btn);
      row.appendChild(strikeBtn);
      el.optionsContainer.appendChild(row);
    });

    // Wyjaśnienie w trybie nauki
    if (isStudyAnswered) {
      const wasRight = item.selectedDisplayIdx === item.correctDisplayIdx;
      el.explanationBox.classList.remove("hidden", "exp-correct", "exp-wrong");
      el.explanationBox.classList.add(wasRight ? "exp-correct" : "exp-wrong");
      el.explanationStatusIcon.textContent = wasRight ? "✅" : "❌";
      el.explanationTitle.textContent = wasRight
        ? "Poprawna odpowiedź (" + LETTERS[item.correctDisplayIdx] + ")!"
        : "Niepoprawna odpowiedź. Prawidłowa to " + LETTERS[item.correctDisplayIdx] + ".";
      el.explanationText.textContent = q.explanation;
    } else {
      el.explanationBox.classList.add("hidden");
    }

    // Przyciski nawigacji
    el.btnPrevQuestion.disabled = idx === 0;
    const isLast = idx === total - 1;
    el.btnNextQuestion.classList.toggle("hidden", isLast);
    el.btnFinishQuiz.classList.toggle("hidden", !isLast);

    updateQuestionMapState();
  }

  function handleSelectOption(dispIdx) {
    if (!session || session.finished) return;
    const item = session.items[session.currentIndex];

    if (session.mode === "study") {
      if (item.selectedDisplayIdx !== null) return; // już odpowiedziano
      item.selectedDisplayIdx = dispIdx;
      item.eliminated.delete(dispIdx);

      const isCorrect = dispIdx === item.correctDisplayIdx;
      savedProgress.results[item.q.id] = isCorrect ? "correct" : "wrong";
      saveProgress();
      renderCurrentQuestion();
    } else {
      // Tryb egzaminu LEK - można zmieniać odpowiedź przed zakończeniem
      item.selectedDisplayIdx = dispIdx;
      item.eliminated.delete(dispIdx);
      renderCurrentQuestion();
    }
  }

  function toggleEliminateOption(dispIdx) {
    if (!session || session.finished) return;
    const item = session.items[session.currentIndex];
    if (session.mode === "study" && item.selectedDisplayIdx !== null) return;

    if (item.eliminated.has(dispIdx)) {
      item.eliminated.delete(dispIdx);
    } else {
      item.eliminated.add(dispIdx);
    }
    renderCurrentQuestion();
  }

  function toggleFlagCurrentQuestion() {
    if (!session) return;
    const qId = session.items[session.currentIndex].q.id;
    if (savedProgress.flagged[qId]) {
      delete savedProgress.flagged[qId];
    } else {
      savedProgress.flagged[qId] = true;
    }
    saveProgress();
    renderCurrentQuestion();
  }

  // ==================== MAPA PYTAŃ ====================
  function renderQuestionMap() {
    if (!session) return;
    el.questionMapGrid.innerHTML = "";
    session.items.forEach((_, idx) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "map-tile";
      tile.textContent = String(idx + 1);
      tile.addEventListener("click", () => {
        session.currentIndex = idx;
        renderCurrentQuestion();
      });
      el.questionMapGrid.appendChild(tile);
    });
    updateQuestionMapState();
  }

  function updateQuestionMapState() {
    if (!session) return;
    const tiles = el.questionMapGrid.children;
    let answeredCount = 0;

    session.items.forEach((item, idx) => {
      const tile = tiles[idx];
      if (!tile) return;
      tile.className = "map-tile";

      if (idx === session.currentIndex) {
        tile.classList.add("current");
      }
      if (savedProgress.flagged[item.q.id]) {
        tile.classList.add("is-flagged");
      }

      if (item.selectedDisplayIdx !== null) {
        answeredCount += 1;
        if (session.mode === "exam") {
          tile.classList.add("answered-exam");
        } else if (item.selectedDisplayIdx === item.correctDisplayIdx) {
          tile.classList.add("answered-correct");
        } else {
          tile.classList.add("answered-wrong");
        }
      }
    });

    el.mapAnsweredCount.textContent = answeredCount + " / " + session.items.length;
  }

  // ==================== ZAKOŃCZENIE I WYNIKI ====================
  function requestFinishQuiz() {
    if (!session) return;
    const unanswered = session.items.filter((it) => it.selectedDisplayIdx === null).length;
    if (unanswered > 0) {
      const confirmEnd = window.confirm(
        "Masz jeszcze " +
          pluralizePytania(unanswered) +
          " bez zaznaczonej odpowiedzi. Czy na pewno chcesz zakończyć i przejść do podsumowania?"
      );
      if (!confirmEnd) return;
    }
    finishQuiz(false);
  }

  function finishQuiz(timeExpired) {
    if (!session || session.finished) return;
    stopExamTimer();
    session.finished = true;
    session.elapsedSeconds = Math.max(1, Math.round((Date.now() - session.startedAt) / 1000));

    // W trybie egzaminu zapisz wyniki do localStorage po oddaniu arkusza
    if (session.mode === "exam") {
      session.items.forEach((item) => {
        if (item.selectedDisplayIdx !== null) {
          const isRight = item.selectedDisplayIdx === item.correctDisplayIdx;
          savedProgress.results[item.q.id] = isRight ? "correct" : "wrong";
        }
      });
      saveProgress();
    }

    renderResultsScreen(timeExpired);
    switchScreen(el.screenResults);
  }

  function renderResultsScreen(timeExpired) {
    const total = session.items.length;
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    session.items.forEach((it) => {
      if (it.selectedDisplayIdx === null) {
        skipped += 1;
      } else if (it.selectedDisplayIdx === it.correctDisplayIdx) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });

    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const passed = pct >= LEK_PASS_THRESHOLD;

    el.resultsPercent.textContent = pct + "%";
    el.resultsFraction.textContent = correct + " / " + total;
    el.resultsScoreCircle.classList.remove("pass", "fail");
    el.resultsScoreCircle.classList.add(passed ? "pass" : "fail");

    el.resultsPassBadge.className = "badge " + (passed ? "badge-pass" : "badge-fail");
    el.resultsPassBadge.textContent = passed
      ? "Próg LEK osiągnięty (≥ 56%)"
      : "Poniżej progu LEK (56%)";

    if (timeExpired) {
      el.resultsHeadline.textContent = "Czas egzaminu dobiegł końca!";
    } else if (pct >= 85) {
      el.resultsHeadline.textContent = "Rewelacyjny wynik! Egzamin w kieszeni.";
    } else if (passed) {
      el.resultsHeadline.textContent = "Dobra robota – egzamin zaliczony!";
    } else {
      el.resultsHeadline.textContent = "Warto powtórzyć błędne zagadnienia!";
    }

    el.resultsSubtext.textContent =
      session.mode === "exam"
        ? "Tryb Symulacji Egzaminu LEK • Próg zdawalności wynosi 56%."
        : "Tryb Nauki • Poniżej znajdziesz analizę działów oraz pełne wyjaśnienia.";

    el.resCorrectNum.textContent = String(correct);
    el.resWrongNum.textContent = String(wrong);
    el.resSkippedNum.textContent = String(skipped);
    el.resTimeTaken.textContent = formatSeconds(session.elapsedSeconds);

    el.btnRetryWrong.disabled = wrong + skipped === 0;
    el.copyScoreFeedback.classList.add("hidden");

    // Skuteczność per dział
    el.resultsCategoryBreakdown.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const catItems = session.items.filter((it) => it.q.category === cat.id);
      if (catItems.length === 0) return;
      const catCorr = catItems.filter((it) => it.selectedDisplayIdx === it.correctDisplayIdx).length;
      const catPct = Math.round((catCorr / catItems.length) * 100);

      const div = document.createElement("div");
      div.className = "breakdown-item";
      div.innerHTML =
        '<div class="breakdown-top">' +
        "<span>" + escapeHtml(cat.name) + "</span>" +
        "<span>" + catCorr + "/" + catItems.length + " (" + catPct + "%)</span>" +
        "</div>" +
        '<div class="cat-mini-bar"><div class="cat-mini-fill" style="width:' +
        catPct +
        "%; background:" +
        (catPct >= LEK_PASS_THRESHOLD ? "var(--good)" : "var(--bad)") +
        '"></div></div>';
      el.resultsCategoryBreakdown.appendChild(div);
    });

    currentReviewFilter = "all";
    Array.from(el.reviewFilterGroup.querySelectorAll(".filter-pill")).forEach((b) => {
      b.classList.toggle("active", b.dataset.rfilter === "all");
    });
    renderReviewList();
  }

  function renderReviewList() {
    if (!session) return;
    el.reviewListContainer.innerHTML = "";

    const filtered = session.items.filter((it) => {
      if (currentReviewFilter === "wrong") {
        return it.selectedDisplayIdx !== it.correctDisplayIdx;
      }
      if (currentReviewFilter === "flagged") {
        return Boolean(savedProgress.flagged[it.q.id]);
      }
      return true;
    });

    if (filtered.length === 0) {
      el.reviewListContainer.innerHTML =
        '<p style="color:var(--text-muted); margin:0;">Brak pytań spełniających wybrane kryterium filtrowania.</p>';
      return;
    }

    filtered.forEach((item) => {
      const q = item.q;
      const cat = getCategoryById(q.category);
      const isSkipped = item.selectedDisplayIdx === null;
      const isRight = item.selectedDisplayIdx === item.correctDisplayIdx;

      let statusBadge = "";
      if (isSkipped) {
        statusBadge = '<span class="badge badge-fail">Pominięte</span>';
      } else if (isRight) {
        statusBadge = '<span class="badge badge-pass">✓ Poprawnie</span>';
      } else {
        statusBadge = '<span class="badge badge-fail">✕ Błąd</span>';
      }

      let optsHtml = "";
      item.optionOrder.forEach((origIdx, dispIdx) => {
        let cls = "review-opt";
        let suffix = "";
        if (dispIdx === item.correctDisplayIdx) {
          cls += " r-correct";
          suffix = " ✓ (Poprawna)";
        } else if (dispIdx === item.selectedDisplayIdx) {
          cls += " r-user-wrong";
          suffix = " ✕ (Twój wybór)";
        }
        optsHtml +=
          '<div class="' +
          cls +
          '"><strong>' +
          LETTERS[dispIdx] +
          ".</strong> " +
          escapeHtml(q.options[origIdx]) +
          suffix +
          "</div>";
      });

      const card = document.createElement("div");
      card.className = "review-item";
      card.innerHTML =
        '<div class="review-item-head">' +
        '<span class="badge badge-category">' +
        escapeHtml(cat.shortName) +
        " • #" +
        q.id +
        "</span>" +
        statusBadge +
        "</div>" +
        '<p class="review-q-title">' +
        escapeHtml(q.question) +
        "</p>" +
        '<div class="review-options">' +
        optsHtml +
        "</div>" +
        '<p class="review-exp"><strong>Wyjaśnienie:</strong> ' +
        escapeHtml(q.explanation) +
        "</p>";

      el.reviewListContainer.appendChild(card);
    });
  }

  // ==================== ZDARZENIA ====================
  function bindEvents() {
    el.btnThemeToggle.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme");
      applyTheme(curr === "dark" ? "light" : "dark");
    });

    el.btnHomeBrand.addEventListener("click", () => {
      if (session && !session.finished && el.screenQuiz.classList.contains("active")) {
        if (!window.confirm("Przerwać bieżącą sesję i wrócić do ekranu głównego?")) return;
      }
      stopExamTimer();
      renderStartScreen();
      switchScreen(el.screenStart);
    });

    // Wybór trybu
    document.querySelectorAll('input[name="quizMode"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        el.modeCardStudy.classList.toggle("selected", radio.value === "study" && radio.checked);
        el.modeCardExam.classList.toggle("selected", radio.value === "exam" && radio.checked);
      });
    });

    // Filtry puli
    el.poolFilterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      selectedPoolFilter = btn.dataset.filter;
      Array.from(el.poolFilterGroup.querySelectorAll(".filter-pill")).forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      updateSelectedCounter();
    });

    // Zaznacz / Odznacz wszystkie działy
    el.btnSelectAllCats.addEventListener("click", () => {
      selectedCategories = new Set(CATEGORIES.map((c) => c.id));
      renderStartScreen();
    });

    el.btnDeselectAllCats.addEventListener("click", () => {
      selectedCategories.clear();
      renderStartScreen();
    });

    // Reset postępów
    el.btnResetStats.addEventListener("click", () => {
      if (window.confirm("Czy na pewno chcesz wyczyścić wszystkie zapisane wyniki i flagi powtórek?")) {
        savedProgress = { results: {}, flagged: {} };
        saveProgress();
        renderStartScreen();
      }
    });

    // Start quizu
    el.btnStartQuiz.addEventListener("click", () => {
      const pool = getFilteredQuestionsForSetup();
      if (pool.length === 0) {
        el.startValidationMsg.textContent =
          "Brak pytań dla wybranych filtrów (np. nie masz jeszcze błędnych lub oznaczonych flagą pytań w zaznaczonych działach).";
        el.startValidationMsg.classList.remove("hidden");
        return;
      }
      startQuizWithQuestions(pool);
    });

    // Nawigacja w quizie
    el.btnExitQuiz.addEventListener("click", () => {
      if (window.confirm("Zakończyć bieżącą sesję i wrócić do menu głównego?")) {
        stopExamTimer();
        renderStartScreen();
        switchScreen(el.screenStart);
      }
    });

    el.btnToggleMap.addEventListener("click", () => {
      el.quizLayout.classList.toggle("map-collapsed");
    });

    el.btnFlagQuestion.addEventListener("click", toggleFlagCurrentQuestion);

    el.btnPrevQuestion.addEventListener("click", () => {
      if (session && session.currentIndex > 0) {
        session.currentIndex -= 1;
        renderCurrentQuestion();
      }
    });

    el.btnNextQuestion.addEventListener("click", () => {
      if (session && session.currentIndex < session.items.length - 1) {
        session.currentIndex += 1;
        renderCurrentQuestion();
      }
    });

    el.btnFinishQuiz.addEventListener("click", requestFinishQuiz);
    el.btnFinishFromSidebar.addEventListener("click", requestFinishQuiz);

    // Wyniki
    el.btnRetryWrong.addEventListener("click", () => {
      if (!session) return;
      const missedQuestions = session.items
        .filter((it) => it.selectedDisplayIdx !== it.correctDisplayIdx)
        .map((it) => it.q);
      if (missedQuestions.length > 0) {
        startQuizWithQuestions(missedQuestions, "study");
      }
    });

    el.btnCopyScore.addEventListener("click", () => {
      if (!session) return;
      const total = session.items.length;
      const corr = session.items.filter((it) => it.selectedDisplayIdx === it.correctDisplayIdx).length;
      const pct = Math.round((corr / total) * 100);
      const modeName = session.mode === "exam" ? "Symulacja LEK" : "Tryb Nauki";
      const text =
        "🩺 AnestezjoLEK (" +
        modeName +
        "): " +
        corr +
        "/" +
        total +
        " (" +
        pct +
        "%) w czasie " +
        formatSeconds(session.elapsedSeconds) +
        "! Sprawdź się z anestezjologii i intensywnej terapii.";
      copyTextToClipboard(text, el.copyScoreFeedback);
    });

    el.btnBackToStart.addEventListener("click", () => {
      renderStartScreen();
      switchScreen(el.screenStart);
    });

    el.reviewFilterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      currentReviewFilter = btn.dataset.rfilter;
      Array.from(el.reviewFilterGroup.querySelectorAll(".filter-pill")).forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      renderReviewList();
    });

    // Modal udostępniania
    el.btnOpenShare.addEventListener("click", () => {
      el.shareUrlInput.value = window.location.href;
      el.copyLinkFeedback.classList.add("hidden");
      el.shareModal.classList.remove("hidden");
    });

    el.btnCloseShare.addEventListener("click", () => {
      el.shareModal.classList.add("hidden");
    });

    el.shareModal.addEventListener("click", (e) => {
      if (e.target === el.shareModal) {
        el.shareModal.classList.add("hidden");
      }
    });

    el.btnCopyLink.addEventListener("click", () => {
      copyTextToClipboard(el.shareUrlInput.value, el.copyLinkFeedback);
    });

    // Skróty klawiszowe
    document.addEventListener("keydown", (e) => {
      if (!el.shareModal.classList.contains("hidden")) {
        if (e.key === "Escape") el.shareModal.classList.add("hidden");
        return;
      }
      if (!el.screenQuiz.classList.contains("active") || !session || session.finished) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

      const key = e.key.toUpperCase();
      const letterIdx = LETTERS.indexOf(key);
      if (letterIdx !== -1) {
        e.preventDefault();
        handleSelectOption(letterIdx);
        return;
      }
      if (e.key >= "1" && e.key <= "5") {
        e.preventDefault();
        handleSelectOption(Number(e.key) - 1);
        return;
      }
      if (e.key === "ArrowLeft" && session.currentIndex > 0) {
        e.preventDefault();
        session.currentIndex -= 1;
        renderCurrentQuestion();
      } else if (e.key === "ArrowRight" && session.currentIndex < session.items.length - 1) {
        e.preventDefault();
        session.currentIndex += 1;
        renderCurrentQuestion();
      } else if (key === "F") {
        e.preventDefault();
        toggleFlagCurrentQuestion();
      }
    });
  }

  function copyTextToClipboard(text, feedbackEl) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        feedbackEl.classList.remove("hidden");
      });
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      feedbackEl.classList.remove("hidden");
    }
  }

  // ==================== INICJALIZACJA ====================
  initTheme();
  bindEvents();
  renderStartScreen();
})();
