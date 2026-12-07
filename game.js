/* =========================================================================
   QUIZ COMPETITION 2027 — COMPLETE GAME, ARCADE & DEVELOPER STUDIO ENGINE
   Developers: Rudra Kumar & Kumar Prakriti
   ========================================================================= */

const DEFAULT_DEV_PASSWORD = "2717130627";

const FALLBACK_APP_SETTINGS = {
  easyReward: "MUNCH",
  normalReward: "Milkybar",
  hardReward: "Silk",
  questionsPerRound: 5,
  timerSeconds: 10,
  devNames: "Rudra Kumar & Kumar Prakriti",
  easyPts: 100,
  normalPts: 150,
  hardPts: 200,
  streakBonus: 25,
  speedBonus: 10,
  arcadeMult: 1,
  strictAllCorrect: true,
  shuffleQuestions: true,
  shuffleOptions: true,
  enableFifty: true,
  enablePlus10: true,
  devPassHash: ""
};

const gameState = {
  selectedClass: 1,
  selectedSubject: null,
  selectedSubjectLabel: "General Knowledge",
  selectedLevel: "easy",
  quizScore: 0,
  arcadeBonus: 0,
  questions: [],
  qIndex: 0,
  correctCount: 0,
  streak: 0,
  timerLeft: 10,
  timerInterval: null,
  used5050: false,
  usedPlus10: false,
  soundEnabled: true,
  isAnswering: false
};

const studioState = {
  cls: 1,
  subject: "maths",
  level: "easy",
  editingIndex: null,
  unlocked: false,
  searchQuery: ""
};

let activeMiniGameCleanup = null;
let pongSyncBonusUi = null;
let audioCtx = null;
let localCustomQuestions = {};
let localCustomWords = [];
let localSettings = { ...FALLBACK_APP_SETTINGS };
let recentRoundsLog = [];
let studioLiveLogs = [];

function appendStudioLog(type, msg) {
  const timeStr = new Date().toLocaleTimeString([], { hour12: false });
  studioLiveLogs.unshift(`[${timeStr}] [${String(type || "info").toUpperCase()}] ${msg}`);
  if (studioLiveLogs.length > 80) studioLiveLogs.length = 80;
  const logOut = document.getElementById("devLogOut");
  if (logOut) {
    logOut.textContent = studioLiveLogs.join("\n") || "(no events yet)";
  }
}

function safeGetSettings() {
  if (typeof getAppSettings === "function") {
    return { ...FALLBACK_APP_SETTINGS, ...getAppSettings() };
  }
  return localSettings;
}

function safeSaveSettings(partial) {
  if (typeof saveAppSettings === "function") {
    return { ...FALLBACK_APP_SETTINGS, ...saveAppSettings(partial) };
  }
  localSettings = { ...localSettings, ...partial };
  return localSettings;
}

function safeResetSettings() {
  if (typeof resetAppSettings === "function") {
    resetAppSettings();
  } else {
    localSettings = { ...FALLBACK_APP_SETTINGS };
  }
}

function slotKey(cls, subject, level) {
  return `${cls}_${subject}_${level}`;
}

function safeGetSlotQuestions(cls, subject, level) {
  if (typeof getSlotQuestionsEditable === "function") {
    return getSlotQuestionsEditable(cls, subject, level);
  }
  const k = slotKey(cls, subject, level);
  if (!Array.isArray(localCustomQuestions[k])) {
    localCustomQuestions[k] = [];
  }
  return localCustomQuestions[k];
}

function safeSaveSlotQuestions(cls, subject, level, list) {
  if (typeof saveSlotQuestionsEditable === "function") {
    saveSlotQuestionsEditable(cls, subject, level, list);
  } else {
    localCustomQuestions[slotKey(cls, subject, level)] = list;
  }
}

function safeResetSlot(cls, subject, level) {
  if (typeof resetSlotToDefault === "function") {
    resetSlotToDefault(cls, subject, level);
  } else {
    localCustomQuestions[slotKey(cls, subject, level)] = [];
  }
}

function safeResetAllQuestions() {
  if (typeof resetAllCustomQuestions === "function") {
    resetAllCustomQuestions();
  } else {
    localCustomQuestions = {};
  }
}

function safeGetCustomWords() {
  if (typeof getCustomUnscrambleWords === "function") {
    return getCustomUnscrambleWords();
  }
  return localCustomWords;
}

function safeSaveCustomWords(list) {
  if (typeof saveCustomUnscrambleWords === "function") {
    saveCustomUnscrambleWords(list);
  } else {
    localCustomWords = list;
  }
}

function safeResetCustomWords() {
  if (typeof resetCustomUnscrambleWords === "function") {
    resetCustomUnscrambleWords();
  } else {
    localCustomWords = [];
  }
}

function safeExportJson() {
  if (typeof exportAllCustomDataJson === "function") {
    return exportAllCustomDataJson();
  }
  return JSON.stringify({
    settings: localSettings,
    questions: localCustomQuestions,
    words: localCustomWords
  }, null, 2);
}

function safeImportJson(raw) {
  if (typeof importAllCustomDataJson === "function") {
    importAllCustomDataJson(raw);
    return;
  }
  const parsed = JSON.parse(String(raw || "{}"));
  if (parsed.settings && typeof parsed.settings === "object") {
    localSettings = { ...FALLBACK_APP_SETTINGS, ...parsed.settings };
  }
  if (parsed.questions && typeof parsed.questions === "object") {
    localCustomQuestions = parsed.questions;
  }
  if (Array.isArray(parsed.words)) {
    localCustomWords = parsed.words;
  }
}

function awardArcadePoints(basePts) {
  const settings = safeGetSettings();
  const earned = Math.max(0, Math.round(basePts * (settings.arcadeMult || 1)));
  gameState.arcadeBonus += earned;
  updateBonusHeader();
  return earned;
}

/* =========================================================================
   UNIFIED AUDIO BRIDGE (AudioManager + Web Audio Fallback)
   ========================================================================= */

function playTone(freq = 540, duration = 0.12, type = "sine", gainPeak = 0.08) {
  if (!gameState.soundEnabled) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainPeak, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}

function playClickSound() {
  playTone(560, 0.07, "sine", 0.05);
}

function playCorrectSound() {
  if (typeof AudioManager !== "undefined") {
    const played = AudioManager.playEvent(gameState.streak >= 3 ? "streak" : "correct");
    if (played) return;
  }
  playTone(760, 0.14, "triangle", 0.08);
}

function playWrongSound() {
  if (typeof AudioManager !== "undefined") {
    const played = AudioManager.playEvent("wrong");
    if (played) return;
  }
  playTone(220, 0.18, "sawtooth", 0.07);
}

function playRewardSound() {
  if (typeof AudioManager !== "undefined") {
    const played = AudioManager.playEvent("perfect");
    if (played) return;
  }
  playTone(880, 0.2, "triangle", 0.08);
}

function syncSoundMasterState() {
  if (typeof AudioManager !== "undefined") {
    AudioManager.setMaster(gameState.soundEnabled);
  }
}

/* =========================================================================
   AMBIENT STARFIELD CANVAS (#bgCanvas)
   ========================================================================= */

(function initBackgroundCanvas() {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = Array.from({ length: 50 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: 1.2 + Math.random() * 2.1,
    hue: Math.random() < 0.5 ? "34, 211, 238" : "168, 85, 247"
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, 0.38)`;
      ctx.fill();
    }
    for (let i = confetti.length - 1; i >= 0; i--) {
      const c = confetti[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.14;
      c.life -= 1;
      ctx.fillStyle = c.color;
      ctx.fillRect(c.x, c.y, c.size, c.size * 0.6);
      if (c.life <= 0 || c.y > height + 20) confetti.splice(i, 1);
    }
    requestAnimationFrame(renderFrame);
  }

  const confetti = [];
  window.launchConfetti = function (count = 85) {
    const colors = ["#22d3ee", "#a855f7", "#ec4899", "#10b981", "#fbbf24"];
    for (let i = 0; i < count; i++) {
      confetti.push({
        x: width * (0.2 + Math.random() * 0.6),
        y: height * 0.25,
        vx: (Math.random() - 0.5) * 9,
        vy: -3 - Math.random() * 7,
        size: 5 + Math.random() * 5,
        color: colors[i % colors.length],
        life: 90 + Math.floor(Math.random() * 50)
      });
    }
  };

  requestAnimationFrame(renderFrame);
})();

/* =========================================================================
   SCREEN NAVIGATION, CLEANUP & BRANDING SYNC
   ========================================================================= */

function cleanupAllActiveLoops() {
  if (typeof activeMiniGameCleanup === "function") {
    activeMiniGameCleanup();
    activeMiniGameCleanup = null;
  }
  if (gameState.timerInterval !== null) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }
  if (typeof AudioManager !== "undefined") {
    AudioManager.stopTick();
  }
}

function showScreen(screenId) {
  cleanupAllActiveLoops();
  document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

function updateBonusHeader() {
  const bonusEl = document.getElementById("headerBonusPts");
  if (bonusEl) {
    bonusEl.textContent = String(gameState.arcadeBonus);
  }
}

const LEADERBOARD_KEY = "qc2027_leaderboard_v1";
const PLAYER_NAME_KEY = "qc2027_player_name_v1";

function getPlayerName() {
  const inp = document.getElementById("playerNameInput");
  const val = inp ? inp.value.trim() : "";
  if (val) return val;
  try {
    return localStorage.getItem(PLAYER_NAME_KEY) || "Challenger";
  } catch (_) {
    return "Challenger";
  }
}

function loadLeaderboard() {
  try {
    const raw = JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch (_) {
    return [];
  }
}

function recordLeaderboardEntry(entry) {
  const list = loadLeaderboard();
  list.push(entry);
  list.sort((a, b) => b.score - a.score);
  const top = list.slice(0, 5);
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top));
  } catch (_) {}
  renderLeaderboard();
}

function renderLeaderboard() {
  const box = document.getElementById("leaderboardBox");
  const bestBadge = document.getElementById("playerBestBadge");
  const list = loadLeaderboard();
  if (bestBadge) {
    bestBadge.textContent = `Best: ${list.length ? list[0].score : 0} pts`;
  }
  if (!box) return;
  if (!list.length) {
    box.innerHTML = `<div class="leaderboard-head"><h3>🏆 Hall of Fame (Top 5)</h3><span class="lb-meta">Complete a quiz round to set the first record!</span></div>`;
    return;
  }
  const rows = list
    .map(
      (item, idx) => `
      <div class="lb-row">
        <span class="lb-rank">#${idx + 1}</span>
        <span class="lb-name">${item.name}</span>
        <span class="lb-meta">Class ${item.cls} • ${item.subject} (${item.level})</span>
        <span class="lb-pts">${item.score} pts</span>
      </div>`
    )
    .join("");
  box.innerHTML = `
    <div class="leaderboard-head">
      <h3>🏆 Hall of Fame (Top 5)</h3>
      <span class="lb-meta">Saved on this browser</span>
    </div>
    <div class="leaderboard-list">${rows}</div>
  `;
}

function applyBrandingFromSettings() {
  const settings = safeGetSettings();
  const headerDev = document.querySelector(".top-bar .dev-credit");
  if (headerDev) {
    headerDev.textContent = `• Dev: ${settings.devNames}`;
  }
  const footerDev = document.getElementById("footerDevNames");
  if (footerDev) {
    footerDev.textContent = `Developers: ${settings.devNames}`;
  }
  const classSub = document.getElementById("classRewardSubtitle");
  if (classSub) {
    classSub.textContent = `All 100% correct in Easy = ${settings.easyReward}, Medium/Normal = ${settings.normalReward}, Hard = ${settings.hardReward}!`;
  }
  const lvlSub = document.getElementById("levelRewardSubtitle");
  if (lvlSub) {
    lvlSub.textContent = `100% all correct unlocks ${settings.easyReward} (Easy), ${settings.normalReward} (Medium), or ${settings.hardReward} (Hard)!`;
  }
}

function resetAllArcadeBonusPoints() {
  gameState.arcadeBonus = 0;
  updateBonusHeader();
  if (typeof pongSyncBonusUi === "function") {
    pongSyncBonusUi();
  }
  playClickSound();
}

/* =========================================================================
   CLASS GRID (1-10) & SUBJECT STAGES
   ========================================================================= */

const SUBJECT_CATALOG = typeof SUBJECT_LIST !== "undefined" ? SUBJECT_LIST : [
  { id: "maths", label: "Mathematics", icon: "📐" },
  { id: "science", label: "Science", icon: "🔬" },
  { id: "sst", label: "Social Science", icon: "🌍" },
  { id: "english", label: "English", icon: "📚" },
  { id: "computer", label: "Computer", icon: "💻" },
  { id: "gk", label: "General Knowledge", icon: "🧠" }
];

function getBandForClass(cls) {
  if (cls <= 5) return "junior";
  if (cls <= 8) return "middle";
  return "senior";
}

function getBandTagText(band) {
  if (band === "junior") return "Junior (1–5)";
  if (band === "middle") return "Middle (6–8)";
  return "Senior (9–10)";
}

function getSubjectScreenId(cls) {
  if (cls <= 5) return "subjectScreen1to5";
  if (cls <= 8) return "subjectScreen6to8";
  return "subjectScreen9to10";
}

function getSubjectContainerId(cls) {
  if (cls <= 5) return "subjects1to5";
  if (cls <= 8) return "subjects6to8";
  return "subjects9to10";
}

function renderClassGrid() {
  const grid = document.getElementById("classGrid");
  if (!grid) return;
  grid.innerHTML = "";

  for (let cls = 1; cls <= 10; cls++) {
    const band = getBandForClass(cls);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "class-card";
    btn.dataset.band = band;
    btn.innerHTML = `
      <span class="class-num">Class ${cls}</span>
      <span class="class-tag">${getBandTagText(band)}</span>
    `;
    btn.addEventListener("click", () => {
      gameState.selectedClass = cls;
      playClickSound();
      renderSubjectsForClass(cls);
      showScreen(getSubjectScreenId(cls));
    });
    grid.appendChild(btn);
  }
}

function renderSubjectsForClass(cls) {
  const container = document.getElementById(getSubjectContainerId(cls));
  if (!container) return;
  container.innerHTML = "";

  const list = cls >= 9
    ? SUBJECT_CATALOG.map((s) =>
        s.id === "science" ? { ...s, label: "Physics & Science" } : s
      )
    : SUBJECT_CATALOG;

  list.forEach((subj) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "subject-card";
    btn.innerHTML = `
      <span class="subject-icon" aria-hidden="true">${subj.icon}</span>
      <span class="subject-name">${subj.label}</span>
    `;
    btn.addEventListener("click", () => {
      gameState.selectedSubject = subj.id;
      gameState.selectedSubjectLabel = subj.label;
      playClickSound();
      const tagEl = document.getElementById("levelContextTag");
      if (tagEl) {
        tagEl.textContent = `CLASS ${cls} • ${subj.label.toUpperCase()}`;
      }
      showScreen("levelScreen");
    });
    container.appendChild(btn);
  });
}

/* =========================================================================
   QUESTION SELECTION & FALLBACK BANK
   ========================================================================= */

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildFallbackPool(cls, subjectId, level) {
  const mult = level === "hard" ? 4 : level === "normal" ? 2 : 1;
  const subj = (subjectId || "gk").toUpperCase();
  const templates = [
    {
      q: `[Class ${cls} • ${subj}] Complete the sequence: ${3 * mult}, ${6 * mult}, ${9 * mult}, ___`,
      opts: [`${10 * mult}`, `${12 * mult}`, `${15 * mult}`, `${18 * mult}`],
      ans: 1
    },
    {
      q: `[Class ${cls} • ${subj}] Which reward unlocks for 100% all-correct answers in Medium/Normal?`,
      opts: ["Milkybar", "Plain Water", "Empty Box", "Old Chalk"],
      ans: 0
    },
    {
      q: `[Class ${cls} • ${subj}] Which reward unlocks for 100% all-correct answers in Hard?`,
      opts: ["Silk", "Stone", "Eraser", "Paper Clip"],
      ans: 0
    },
    {
      q: `[Class ${cls} • ${subj}] Which reward unlocks for 100% all-correct answers in Easy?`,
      opts: ["MUNCH", "Sand", "Dry Leaf", "Ruler"],
      ans: 0
    },
    {
      q: `[Class ${cls} • ${subj}] What is ${12 * mult} + ${8 * mult}?`,
      opts: [`${18 * mult}`, `${20 * mult}`, `${22 * mult}`, `${24 * mult}`],
      ans: 1
    }
  ];

  return templates.map((item) => {
    const correctText = item.opts[item.ans];
    const shuffledOpts = shuffleArray(item.opts);
    return {
      q: item.q,
      opts: shuffledOpts,
      ans: shuffledOpts.indexOf(correctText)
    };
  });
}

function loadRoundQuestions(cls, subjectId, level) {
  const settings = safeGetSettings();
  const count = settings.questionsPerRound || 5;

  if (typeof getQuestionsFor === "function") {
    const picked = getQuestionsFor(subjectId, level, cls, count);
    if (Array.isArray(picked) && picked.length > 0) {
      return picked.slice(0, count);
    }
  }
  return buildFallbackPool(cls, subjectId, level).slice(0, count);
}

/* =========================================================================
   QUIZ ROUND ENGINE
   ========================================================================= */

function getBasePointsForLevel(level) {
  const settings = safeGetSettings();
  if (level === "hard") return settings.hardPts ?? 200;
  if (level === "normal") return settings.normalPts ?? 150;
  return settings.easyPts ?? 100;
}

function syncLifelineAvailability() {
  const settings = safeGetSettings();
  const fiftyBtn = document.getElementById("fiftyBtn");
  const timeBtn = document.getElementById("timeBtn");
  if (fiftyBtn) {
    fiftyBtn.style.display = settings.enableFifty === false ? "none" : "";
    fiftyBtn.disabled = gameState.used5050;
  }
  if (timeBtn) {
    timeBtn.style.display = settings.enablePlus10 === false ? "none" : "";
    timeBtn.disabled = gameState.usedPlus10;
  }
}

function startQuizRound(level) {
  const settings = safeGetSettings();
  gameState.selectedLevel = level || "easy";
  gameState.quizScore = 0;
  gameState.qIndex = 0;
  gameState.correctCount = 0;
  gameState.streak = 0;
  gameState.used5050 = false;
  gameState.usedPlus10 = false;
  gameState.isAnswering = false;
  gameState.questions = loadRoundQuestions(
    gameState.selectedClass,
    gameState.selectedSubject,
    gameState.selectedLevel
  );

  appendStudioLog(
    "quiz",
    `Started Class ${gameState.selectedClass} • ${gameState.selectedSubjectLabel} • ${gameState.selectedLevel}`
  );
  syncLifelineAvailability();
  showScreen("quizScreen");
  renderCurrentQuestion(settings.timerSeconds || 10);
}

function renderCurrentQuestion(secondsForQ) {
  const qObj = gameState.questions[gameState.qIndex];
  if (!qObj) {
    finishQuizRound();
    return;
  }

  gameState.isAnswering = false;
  const settings = safeGetSettings();
  gameState.timerLeft = Number(secondsForQ) || settings.timerSeconds || 10;

  const levelLabel =
    gameState.selectedLevel === "normal"
      ? "MEDIUM / NORMAL"
      : gameState.selectedLevel.toUpperCase();

  const ctxPill = document.getElementById("contextPill");
  const progressText = document.getElementById("progressText");
  const scoreText = document.getElementById("scoreText");
  const streakBadge = document.getElementById("streakBadge");
  const questionText = document.getElementById("questionText");
  const optionsGrid = document.getElementById("optionsGrid");

  if (ctxPill) {
    ctxPill.textContent = `Class ${gameState.selectedClass} • ${gameState.selectedSubjectLabel} • ${levelLabel}`;
  }
  if (progressText) {
    progressText.textContent = `${gameState.qIndex + 1} / ${gameState.questions.length}`;
  }
  if (scoreText) {
    scoreText.textContent = String(gameState.quizScore);
  }
  if (streakBadge) {
    streakBadge.textContent = gameState.streak >= 2 ? `🔥 ${gameState.streak}x` : "";
  }
  if (questionText) {
    questionText.textContent = qObj.q;
  }

  const showCheat = Boolean(studioState.unlocked && document.getElementById("devShowAnswer")?.checked);

  const letters = ["A", "B", "C", "D"];
  if (optionsGrid) {
    optionsGrid.innerHTML = "";
    qObj.opts.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.idx = String(idx);
      const keyBadge = document.createElement("span");
      keyBadge.className = "opt-key";
      keyBadge.textContent = letters[idx] || String(idx + 1);
      const lbl = document.createElement("span");
      lbl.className = "opt-label";
      lbl.textContent = optText;
      btn.appendChild(keyBadge);
      btn.appendChild(lbl);
      if (showCheat && idx === qObj.ans) {
        btn.classList.add("is-correct");
      }
      btn.addEventListener("click", () => handleAnswerSelection(idx));
      optionsGrid.appendChild(btn);
    });
  }

  startQuestionTimer(Number(secondsForQ) || settings.timerSeconds || 10);
}

function startQuestionTimer(maxSec = 10) {
  if (gameState.timerInterval !== null) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }

  const timerText = document.getElementById("timerText");
  const timerBox = document.querySelector(".timer-box");
  const timerBarFill = document.getElementById("timerBarFill");
  const totalSec = Math.max(1, Number(maxSec) || gameState.timerLeft || 10);

  function syncTimerUi() {
    if (timerText) timerText.textContent = String(gameState.timerLeft);
    if (timerBox) {
      timerBox.classList.toggle("is-urgent", gameState.timerLeft <= 3);
    }
    if (timerBarFill) {
      const pct = Math.max(0, Math.min(100, (gameState.timerLeft / totalSec) * 100));
      timerBarFill.style.width = `${pct}%`;
      timerBarFill.classList.toggle("is-urgent", gameState.timerLeft <= 3);
      timerBarFill.classList.toggle("is-warn", gameState.timerLeft > 3 && gameState.timerLeft <= 5);
    }
    if (typeof AudioManager !== "undefined") {
      AudioManager.tickForTime(gameState.timerLeft);
    }
  }

  syncTimerUi();

  gameState.timerInterval = setInterval(() => {
    const frozen = Boolean(studioState.unlocked && document.getElementById("devFreezeTimer")?.checked);
    if (gameState.isAnswering || frozen) return;

    gameState.timerLeft -= 1;
    syncTimerUi();

    if (gameState.timerLeft <= 0) {
      clearInterval(gameState.timerInterval);
      gameState.timerInterval = null;
      if (typeof AudioManager !== "undefined") {
        AudioManager.stopTick();
        AudioManager.playEvent("timeout");
      }
      handleAnswerSelection(-1);
    }
  }, 1000);
}

function handleAnswerSelection(chosenIdx) {
  if (gameState.isAnswering) return;
  gameState.isAnswering = true;

  if (gameState.timerInterval !== null) {
    clearInterval(gameState.timerInterval);
    gameState.timerInterval = null;
  }
  if (typeof AudioManager !== "undefined") {
    AudioManager.stopTick();
  }

  const settings = safeGetSettings();
  const qObj = gameState.questions[gameState.qIndex];
  const optionButtons = Array.from(document.querySelectorAll("#optionsGrid .option-btn"));
  optionButtons.forEach((btn) => {
    btn.disabled = true;
    const idx = Number(btn.dataset.idx);
    if (idx === qObj.ans) {
      btn.classList.add("is-correct");
    } else if (idx === chosenIdx) {
      btn.classList.add("is-wrong");
    }
  });

  if (chosenIdx === qObj.ans) {
    gameState.correctCount += 1;
    gameState.streak += 1;
    const basePts = getBasePointsForLevel(gameState.selectedLevel);
    const streakStep = settings.streakBonus ?? 25;
    const speedStep = settings.speedBonus ?? 10;
    const streakBonus = gameState.streak >= 2 ? (gameState.streak - 1) * streakStep : 0;
    const speedBonus = Math.max(0, gameState.timerLeft) * speedStep;
    gameState.quizScore += basePts + streakBonus + speedBonus;
    playCorrectSound();
  } else {
    gameState.streak = 0;
    if (chosenIdx !== -1) {
      playWrongSound();
    }
  }

  const scoreText = document.getElementById("scoreText");
  const streakBadge = document.getElementById("streakBadge");
  if (scoreText) scoreText.textContent = String(gameState.quizScore);
  if (streakBadge) {
    streakBadge.textContent = gameState.streak >= 2 ? `🔥 ${gameState.streak}x` : "";
  }

  setTimeout(() => {
    gameState.qIndex += 1;
    if (gameState.qIndex < gameState.questions.length) {
      renderCurrentQuestion();
    } else {
      finishQuizRound();
    }
  }, 950);
}

function setupLifelines() {
  const fiftyBtn = document.getElementById("fiftyBtn");
  const timeBtn = document.getElementById("timeBtn");

  if (fiftyBtn) {
    fiftyBtn.addEventListener("click", () => {
      const settings = safeGetSettings();
      if (settings.enableFifty === false || gameState.used5050 || gameState.isAnswering) return;
      const qObj = gameState.questions[gameState.qIndex];
      if (!qObj) return;

      const wrongBtns = Array.from(document.querySelectorAll("#optionsGrid .option-btn")).filter(
        (btn) => Number(btn.dataset.idx) !== qObj.ans && !btn.classList.contains("is-eliminated")
      );
      shuffleArray(wrongBtns)
        .slice(0, 2)
        .forEach((btn) => {
          btn.disabled = true;
          btn.classList.add("is-eliminated");
        });

      gameState.used5050 = true;
      fiftyBtn.disabled = true;
      playClickSound();
    });
  }

  if (timeBtn) {
    timeBtn.addEventListener("click", () => {
      const settings = safeGetSettings();
      if (settings.enablePlus10 === false || gameState.usedPlus10 || gameState.isAnswering) return;
      gameState.timerLeft += 10;
      gameState.usedPlus10 = true;
      timeBtn.disabled = true;
      const timerText = document.getElementById("timerText");
      if (timerText) timerText.textContent = String(gameState.timerLeft);
      playClickSound();
    });
  }
}

/* =========================================================================
   RESULTS & REWARD UNLOCK
   ========================================================================= */

function finishQuizRound() {
  const settings = safeGetSettings();
  const totalQ = Math.max(1, gameState.questions.length);
  const accuracy = Math.round((gameState.correctCount / totalQ) * 100);
  const allCorrect = gameState.correctCount === totalQ;
  const grandTotal = gameState.quizScore + gameState.arcadeBonus;

  let rank = "B";
  if (accuracy === 100) rank = "S";
  else if (accuracy >= 80) rank = "A";
  else if (accuracy >= 60) rank = "B";
  else rank = "C";

  let rewardTitle = "⭐ Good Effort Badge";
  let rewardSub = `Score ${accuracy}% (${gameState.correctCount}/${totalQ}) — Get 100% all-correct for ${settings.easyReward} (Easy), ${settings.normalReward} (Medium), or ${settings.hardReward} (Hard)!`;

  const qualifiesForTier = settings.strictAllCorrect ? allCorrect : accuracy >= 80;

  if (qualifiesForTier) {
    if (gameState.selectedLevel === "easy") {
      rewardTitle = settings.easyReward;
      rewardSub = `All ${totalQ}/${totalQ} correct in Easy — ${settings.easyReward} unlocked!`;
    } else if (gameState.selectedLevel === "normal") {
      rewardTitle = settings.normalReward;
      rewardSub = `All ${totalQ}/${totalQ} correct in Medium/Normal — ${settings.normalReward} unlocked!`;
    } else if (gameState.selectedLevel === "hard") {
      rewardTitle = settings.hardReward;
      rewardSub = `All ${totalQ}/${totalQ} correct in Hard — ${settings.hardReward} unlocked!`;
    }
  } else if (gameState.selectedLevel === "hard" && accuracy >= 80) {
    rewardTitle = `🥈 Silver Star (${settings.normalReward} Runner-Up)`;
    rewardSub = `Almost there! Get all ${totalQ}/${totalQ} right in Hard to unlock ${settings.hardReward}.`;
  } else if (gameState.selectedLevel === "normal" && accuracy >= 80) {
    rewardTitle = `🥉 Bronze Star (${settings.easyReward} Runner-Up)`;
    rewardSub = `Nice run! Get all ${totalQ}/${totalQ} right in Medium to unlock ${settings.normalReward}.`;
  }

  recentRoundsLog.unshift({
    cls: gameState.selectedClass,
    subject: gameState.selectedSubjectLabel,
    level: gameState.selectedLevel,
    correct: gameState.correctCount,
    total: totalQ,
    accuracy,
    quizScore: gameState.quizScore,
    arcadeBonus: gameState.arcadeBonus,
    grandTotal,
    reward: rewardTitle
  });
  if (recentRoundsLog.length > 15) recentRoundsLog.length = 15;
  appendStudioLog(
    "result",
    `Class ${gameState.selectedClass} ${gameState.selectedSubjectLabel} (${gameState.selectedLevel}): ${gameState.correctCount}/${totalQ}, Total=${grandTotal}, Reward=${rewardTitle}`
  );

  const rankBadge = document.getElementById("rankBadge");
  const resultMeta = document.getElementById("resultMeta");
  const quizOnlyScore = document.getElementById("quizOnlyScore");
  const arcadeBonusScore = document.getElementById("arcadeBonusScore");
  const finalScore = document.getElementById("finalScore");
  const accuracyText = document.getElementById("accuracyText");
  const rewardName = document.getElementById("rewardName");
  const rewardTier = document.getElementById("rewardTier");

  const lvlTag =
    gameState.selectedLevel === "normal"
      ? "MEDIUM / NORMAL"
      : gameState.selectedLevel.toUpperCase();

  if (rankBadge) rankBadge.textContent = rank;
  if (resultMeta) {
    resultMeta.textContent = `CLASS ${gameState.selectedClass} • ${gameState.selectedSubjectLabel.toUpperCase()} • ${lvlTag}`;
  }
  if (quizOnlyScore) quizOnlyScore.textContent = String(gameState.quizScore);
  if (arcadeBonusScore) arcadeBonusScore.textContent = String(gameState.arcadeBonus);
  if (finalScore) finalScore.textContent = String(grandTotal);
  if (accuracyText) {
    accuracyText.textContent = `Answered ${gameState.correctCount} out of ${totalQ} correctly (${accuracy}% accuracy).`;
  }
  if (rewardName) rewardName.textContent = rewardTitle;
  if (rewardTier) rewardTier.textContent = rewardSub;

  recordLeaderboardEntry({
    name: getPlayerName(),
    cls: gameState.selectedClass,
    subject: gameState.selectedSubjectLabel,
    level: lvlTag,
    score: grandTotal
  });

  showScreen("resultScreen");

  if (qualifiesForTier && typeof window.launchConfetti === "function") {
    window.launchConfetti(110);
  }

  if (typeof AudioManager !== "undefined") {
    if (accuracy === 100) AudioManager.playEvent("perfect");
    else if (accuracy >= 60) AudioManager.playEvent("good");
    else AudioManager.playEvent("low");
  } else if (qualifiesForTier) {
    playRewardSound();
  } else {
    playCorrectSound();
  }
}

/* =========================================================================
   MINI-GAME 1: METEOR STAR
   ========================================================================= */

function startMeteorGame() {
  showScreen("meteorScreen");
  const canvas = document.getElementById("meteorCanvas");
  const scoreEl = document.getElementById("meteorScore");
  const livesEl = document.getElementById("meteorLives");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let localBonus = 0;
  let shields = 3;
  let combo = 0;
  let meteors = [];
  let sparks = [];
  let spawnTimer = 0;
  let animId = null;
  let stopped = false;

  function syncHud() {
    if (scoreEl) scoreEl.textContent = combo >= 3 ? `${localBonus} (🔥${Math.min(3, 1 + Math.floor(combo / 3))}x)` : String(localBonus);
    if (livesEl) livesEl.textContent = String(shields);
  }

  function resetRound() {
    localBonus = 0;
    shields = 3;
    combo = 0;
    meteors = [];
    sparks = [];
    spawnTimer = 0;
    syncHud();
  }

  function spawnMeteor() {
    const isStar = Math.random() < 0.35;
    const r = isStar ? 22 : 25;
    meteors.push({
      x: r + 16 + Math.random() * (canvas.width - (r + 16) * 2),
      y: -r,
      r,
      vy: 1.6 + Math.random() * 1.9,
      isStar
    });
  }

  function getCanvasCoords(ev) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (ev.clientX - rect.left) * scaleX,
      y: (ev.clientY - rect.top) * scaleY
    };
  }

  function onPointerDown(ev) {
    if (shields <= 0) return;
    const pt = getCanvasCoords(ev);
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      const dx = pt.x - m.x;
      const dy = pt.y - m.y;
      if (Math.hypot(dx, dy) <= m.r + 12) {
        combo += 1;
        const mult = Math.min(3, 1 + Math.floor(combo / 3));
        const earned = awardArcadePoints((m.isStar ? 45 : 15) * mult);
        localBonus += earned;
        for (let k = 0; k < 12; k++) {
          const ang = (Math.PI * 2 * k) / 12;
          sparks.push({
            x: m.x,
            y: m.y,
            vx: Math.cos(ang) * (2 + Math.random() * 2.5),
            vy: Math.sin(ang) * (2 + Math.random() * 2.5),
            color: m.isStar ? "#fbbf24" : "#22d3ee",
            life: 22
          });
        }
        syncHud();
        if (m.isStar) playRewardSound();
        else playCorrectSound();
        meteors.splice(i, 1);
        return;
      }
    }
  }

  function loop() {
    if (stopped) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(8, 15, 32, 0.9)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (shields > 0) {
      spawnTimer += 1;
      if (spawnTimer >= 36) {
        spawnTimer = 0;
        spawnMeteor();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.y += m.vy;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.isStar ? "#fbbf24" : "#f43f5e";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();

        ctx.fillStyle = "#090d16";
        ctx.font = "bold 14px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(m.isStar ? "★" : "☄", m.x, m.y + 1);

        if (m.y - m.r > canvas.height) {
          meteors.splice(i, 1);
          combo = 0;
          shields = Math.max(0, shields - 1);
          syncHud();
          playWrongSound();
          if (shields === 0) break;
        }
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 1;
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x - 2, s.y - 2, 4, 4);
      if (s.life <= 0) sparks.splice(i, 1);
    }

    if (shields <= 0) {
      ctx.fillStyle = "rgba(7, 11, 20, 0.72)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 28px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Shields Depleted!", canvas.width / 2, canvas.height / 2 - 14);
      ctx.font = "17px sans-serif";
      ctx.fillStyle = "#67e8f9";
      ctx.fillText(
        `Earned +${localBonus} bonus pts • Tap "Play Again" or Save & Exit`,
        canvas.width / 2,
        canvas.height / 2 + 20
      );
    }

    const gpM = getActiveGamepad();
    if (gpM) {
      gamepadRuntime.meteorAimX = Math.max(20, Math.min(canvas.width - 20, gamepadRuntime.meteorAimX + gpAxis(gpM, 0) * 7.5));
      gamepadRuntime.meteorAimY = Math.max(20, Math.min(canvas.height - 20, gamepadRuntime.meteorAimY + gpAxis(gpM, 1) * 7.5));
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(gamepadRuntime.meteorAimX, gamepadRuntime.meteorAimY, 18, 0, Math.PI * 2);
      ctx.moveTo(gamepadRuntime.meteorAimX - 24, gamepadRuntime.meteorAimY);
      ctx.lineTo(gamepadRuntime.meteorAimX + 24, gamepadRuntime.meteorAimY);
      ctx.moveTo(gamepadRuntime.meteorAimX, gamepadRuntime.meteorAimY - 24);
      ctx.lineTo(gamepadRuntime.meteorAimX, gamepadRuntime.meteorAimY + 24);
      ctx.stroke();
      if (gpJustPressed(gpM, 0) && shields > 0) {
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          if (Math.hypot(gamepadRuntime.meteorAimX - m.x, gamepadRuntime.meteorAimY - m.y) <= m.r + 18) {
            combo += 1;
            const mult = Math.min(3, 1 + Math.floor(combo / 3));
            localBonus += awardArcadePoints((m.isStar ? 45 : 15) * mult);
            syncHud();
            triggerGamepadRumble(90, 0.35, 0.35);
            if (m.isStar) playRewardSound();
            else playCorrectSound();
            meteors.splice(i, 1);
            break;
          }
        }
      }
    }

    animId = requestAnimationFrame(loop);
  }

  const restartBtn = document.getElementById("restartMeteorBtn");
  const exitBtn = document.getElementById("saveMeteorExitBtn");

  canvas.addEventListener("pointerdown", onPointerDown);
  if (restartBtn) restartBtn.addEventListener("click", resetRound);
  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      updateBonusHeader();
      showScreen("classScreen");
    });
  }

  resetRound();
  animId = requestAnimationFrame(loop);

  activeMiniGameCleanup = () => {
    stopped = true;
    if (animId) cancelAnimationFrame(animId);
    canvas.removeEventListener("pointerdown", onPointerDown);
    if (restartBtn) restartBtn.removeEventListener("click", resetRound);
  };
}

/* =========================================================================
   MINI-GAME 2: SEQUENCE LOCK (3x3 MEMORY PATTERN)
   ========================================================================= */

function startSequenceGame() {
  showScreen("sequenceScreen");
  const gridEl = document.getElementById("sequenceGrid");
  const waveEl = document.getElementById("sequenceWave");
  const scoreEl = document.getElementById("sequenceScore");
  const statusEl = document.getElementById("sequenceStatus");
  if (!gridEl) return;

  let wave = 1;
  let localBonus = 0;
  let pattern = [];
  let playerStep = 0;
  let acceptingInput = false;
  let timers = [];
  let stopped = false;

  gridEl.innerHTML = "";
  const tiles = [];

  function clearAllTimers() {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
  }

  function syncHud() {
    if (waveEl) waveEl.textContent = String(wave);
    if (scoreEl) scoreEl.textContent = String(localBonus);
  }

  const SEQ_NOTES = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99];
  function lightTile(idx, ms = 340) {
    const tile = tiles[idx];
    if (!tile) return;
    tile.classList.add("is-lit");
    playTone(SEQ_NOTES[idx % SEQ_NOTES.length], 0.16, "triangle", 0.08);
    const t = setTimeout(() => {
      tile.classList.remove("is-lit");
    }, ms);
    timers.push(t);
  }

  function playPatternForWave() {
    clearAllTimers();
    acceptingInput = false;
    playerStep = 0;
    if (statusEl) statusEl.textContent = `Wave ${wave}: Watch the pattern...`;
    syncHud();

    pattern.forEach((tileIdx, stepIdx) => {
      const startDelay = 450 + stepIdx * 560;
      const t = setTimeout(() => {
        if (!stopped) lightTile(tileIdx, 340);
      }, startDelay);
      timers.push(t);
    });

    const readyDelay = 450 + pattern.length * 560 + 180;
    const readyTimer = setTimeout(() => {
      if (!stopped) {
        acceptingInput = true;
        if (statusEl) statusEl.textContent = "Your turn! Repeat the sequence.";
      }
    }, readyDelay);
    timers.push(readyTimer);
  }

  function beginWave(nextWaveNum) {
    wave = nextWaveNum;
    pattern = Array.from({ length: wave + 2 }, () => Math.floor(Math.random() * 9));
    playPatternForWave();
  }

  function resetGame() {
    localBonus = 0;
    beginWave(1);
  }

  for (let i = 0; i < 9; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seq-tile";
    btn.textContent = String(i + 1);
    btn.addEventListener("click", () => {
      if (!acceptingInput || stopped) return;
      lightTile(i, 200);
      if (i === pattern[playerStep]) {
        playerStep += 1;
        if (playerStep >= pattern.length) {
          acceptingInput = false;
          const earned = awardArcadePoints(60);
          localBonus += earned;
          syncHud();
          playCorrectSound();
          if (statusEl) statusEl.textContent = `Wave clear! +${earned} bonus pts!`;
          const nextT = setTimeout(() => {
            if (!stopped) beginWave(wave + 1);
          }, 700);
          timers.push(nextT);
        }
      } else {
        acceptingInput = false;
        playWrongSound();
        if (statusEl) statusEl.textContent = "Wrong tile! Tap 'Play Again' to retry.";
      }
    });
    gridEl.appendChild(btn);
    tiles.push(btn);
  }

  const restartBtn = document.getElementById("restartSequenceBtn");
  const exitBtn = document.getElementById("saveSequenceExitBtn");
  if (restartBtn) restartBtn.addEventListener("click", resetGame);
  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      updateBonusHeader();
      showScreen("classScreen");
    });
  }

  resetGame();

  activeMiniGameCleanup = () => {
    stopped = true;
    clearAllTimers();
    if (restartBtn) restartBtn.removeEventListener("click", resetGame);
  };
}

/* =========================================================================
   MINI-GAME 3: FREQUENCY LOCK (TIMING BAR)
   ========================================================================= */

function startFrequencyGame() {
  showScreen("frequencyScreen");
  const canvas = document.getElementById("frequencyCanvas");
  const streakEl = document.getElementById("frequencyStreak");
  const scoreEl = document.getElementById("frequencyScore");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let locks = 0;
  let localBonus = 0;
  let markerX = 60;
  let dir = 1;
  let speed = 5.2;
  let zoneStart = 320;
  let zoneWidth = 110;
  let flashMsg = "";
  let flashTimer = 0;
  let animId = null;
  let stopped = false;

  function syncHud() {
    if (streakEl) streakEl.textContent = String(locks);
    if (scoreEl) scoreEl.textContent = String(localBonus);
  }

  function randomizeZone() {
    zoneWidth = Math.max(76, 118 - locks * 3);
    zoneStart = 90 + Math.random() * (canvas.width - 180 - zoneWidth);
    speed = Math.min(11.5, 5.2 + locks * 0.45);
  }

  function resetRound() {
    locks = 0;
    localBonus = 0;
    markerX = 60;
    dir = 1;
    flashMsg = "";
    flashTimer = 0;
    randomizeZone();
    syncHud();
  }

  function attemptLock() {
    const hit = markerX >= zoneStart && markerX <= zoneStart + zoneWidth;
    const center = zoneStart + zoneWidth / 2;
    const bullseye = Math.abs(markerX - center) <= Math.max(10, zoneWidth * 0.18);
    if (hit) {
      locks += 1;
      const earned = awardArcadePoints(bullseye ? 85 : 50);
      localBonus += earned;
      syncHud();
      flashMsg = bullseye ? `PERFECT BULLSEYE! +${earned} pts` : `LOCKED! +${earned} pts`;
      flashTimer = 40;
      if (bullseye) playRewardSound();
      else playCorrectSound();
      randomizeZone();
    } else {
      flashMsg = "MISSED! Try again";
      flashTimer = 36;
      playWrongSound();
    }
  }

  function onKeyDown(e) {
    if (e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      attemptLock();
    }
  }

  function loop() {
    if (stopped) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#080f20";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const trackY = canvas.height / 2 - 26;
    const trackH = 52;

    ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
    ctx.fillRect(50, trackY, canvas.width - 100, trackH);

    ctx.fillStyle = "rgba(34, 211, 238, 0.32)";
    ctx.fillRect(zoneStart, trackY, zoneWidth, trackH);
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2;
    ctx.strokeRect(zoneStart, trackY, zoneWidth, trackH);

    const bullW = Math.max(16, zoneWidth * 0.32);
    ctx.fillStyle = "rgba(251, 191, 36, 0.48)";
    ctx.fillRect(zoneStart + (zoneWidth - bullW) / 2, trackY, bullW, trackH);

    markerX += dir * speed;
    if (markerX <= 54) {
      markerX = 54;
      dir = 1;
    } else if (markerX >= canvas.width - 54) {
      markerX = canvas.width - 54;
      dir = -1;
    }

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(markerX - 4, trackY - 10, 8, trackH + 20);

    if (flashTimer > 0) {
      flashTimer -= 1;
      ctx.fillStyle = flashMsg.startsWith("LOCKED") ? "#6ee7b7" : "#fda4af";
      ctx.font = "bold 20px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(flashMsg, canvas.width / 2, trackY - 34);
    }

    animId = requestAnimationFrame(loop);
  }

  const restartBtn = document.getElementById("restartFrequencyBtn");
  const exitBtn = document.getElementById("saveFrequencyExitBtn");

  canvas.addEventListener("pointerdown", attemptLock);
  window.addEventListener("keydown", onKeyDown);
  if (restartBtn) restartBtn.addEventListener("click", resetRound);
  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      updateBonusHeader();
      showScreen("classScreen");
    });
  }

  gamepadRuntime.activeHook = (gp) => {
    if (gpJustPressed(gp, 0) || gpJustPressed(gp, 7)) attemptLock();
  };
  resetRound();
  animId = requestAnimationFrame(loop);

  activeMiniGameCleanup = () => {
    stopped = true;
    gamepadRuntime.activeHook = null;
    if (animId) cancelAnimationFrame(animId);
    canvas.removeEventListener("pointerdown", attemptLock);
    window.removeEventListener("keydown", onKeyDown);
    if (restartBtn) restartBtn.removeEventListener("click", resetRound);
  };
}

/* =========================================================================
   MINI-GAME 4: TECH UNSCRAMBLE
   ========================================================================= */

const UNSCRAMBLE_WORDS = [
  { word: "PYTHON", hint: "Popular coding language" },
  { word: "GRAVITY", hint: "Force pulling objects toward Earth" },
  { word: "ELECTRON", hint: "Negatively charged particle" },
  { word: "CHLOROPHYLL", hint: "Green pigment in plant leaves" },
  { word: "MONITOR", hint: "Display screen output device" },
  { word: "EQUATOR", hint: "0° latitude line around Earth" },
  { word: "FRICTION", hint: "Force opposing sliding motion" },
  { word: "ALGORITHM", hint: "Step-by-step problem recipe" },
  { word: "OSMOSIS", hint: "Water movement across a semipermeable membrane" },
  { word: "GALAXY", hint: "Huge system of billions of stars and gas" },
  { word: "COMPILER", hint: "Translates full program code into machine code" },
  { word: "NEUTRON", hint: "Neutral particle inside an atomic nucleus" },
  { word: "DATABASE", hint: "Organized collection of structured data" },
  { word: "SPECTRUM", hint: "Band of colors produced by splitting light" },
  { word: "PHOTOSYNTHESIS", hint: "How green plants make food using sunlight" },
  { word: "VOLCANO", hint: "Mountain opening where molten magma erupts" },
  { word: "ROUTER", hint: "Device directing data packets across networks" },
  { word: "MOMENTUM", hint: "Product of an object's mass and velocity" }
];

function getCombinedUnscramblePool() {
  const custom = safeGetCustomWords();
  return [...UNSCRAMBLE_WORDS, ...(Array.isArray(custom) ? custom : [])];
}

function startUnscrambleGame() {
  showScreen("unscrambleScreen");
  const hintEl = document.getElementById("unscrambleHint");
  const lettersEl = document.getElementById("unscrambleLetters");
  const choicesEl = document.getElementById("unscrambleChoices");
  const feedbackEl = document.getElementById("unscrambleFeedback");
  const solvedEl = document.getElementById("unscrambleSolved");
  const scoreEl = document.getElementById("unscrambleScore");
  if (!lettersEl || !choicesEl) return;

  const pool = getCombinedUnscramblePool();
  let solved = 0;
  let localBonus = 0;
  let deck = [];
  let currentItem = null;
  let locked = false;

  function syncHud() {
    if (solvedEl) solvedEl.textContent = String(solved);
    if (scoreEl) scoreEl.textContent = String(localBonus);
  }

  function scrambleText(word) {
    const arr = word.split("");
    for (let i = 0; i < 8; i++) {
      const shuf = shuffleArray(arr);
      if (shuf.join("") !== word) return shuf.join(" ");
    }
    return arr.reverse().join(" ");
  }

  function nextPuzzle() {
    locked = false;
    if (feedbackEl) feedbackEl.textContent = "";
    if (deck.length === 0) {
      deck = shuffleArray(pool);
    }
    currentItem = deck.pop();
    if (hintEl) hintEl.textContent = `Hint: ${currentItem.hint}`;
    lettersEl.textContent = scrambleText(currentItem.word);

    const distractors = shuffleArray(
      pool.map((x) => x.word).filter((w) => w !== currentItem.word)
    ).slice(0, 3);
    const choices = shuffleArray([currentItem.word, ...distractors]);

    choicesEl.innerHTML = "";
    choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = choice;
      btn.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        if (choice === currentItem.word) {
          solved += 1;
          const earned = awardArcadePoints(55);
          localBonus += earned;
          syncHud();
          btn.classList.add("is-correct");
          if (feedbackEl) feedbackEl.textContent = `Correct! +${earned} bonus pts`;
          playCorrectSound();
          setTimeout(nextPuzzle, 750);
        } else {
          btn.classList.add("is-wrong");
          if (feedbackEl) feedbackEl.textContent = `Answer was ${currentItem.word}`;
          playWrongSound();
          setTimeout(nextPuzzle, 1000);
        }
      });
      choicesEl.appendChild(btn);
    });
  }

  function resetGame() {
    solved = 0;
    localBonus = 0;
    deck = shuffleArray(pool);
    syncHud();
    nextPuzzle();
  }

  const restartBtn = document.getElementById("restartUnscrambleBtn");
  const exitBtn = document.getElementById("saveUnscrambleExitBtn");
  if (restartBtn) restartBtn.addEventListener("click", resetGame);
  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      updateBonusHeader();
      showScreen("classScreen");
    });
  }

  resetGame();

  activeMiniGameCleanup = () => {
    locked = true;
    if (restartBtn) restartBtn.removeEventListener("click", resetGame);
  };
}

/* =========================================================================
   MINI-GAME 5: PING PONG VS AI
   ========================================================================= */

function startPongGame() {
  showScreen("pongScreen");
  const canvas = document.getElementById("pongCanvas");
  const playerPtsEl = document.getElementById("pongPlayerPts");
  const aiPtsEl = document.getElementById("pongAiPts");
  const bonusEl = document.getElementById("pongBonus");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const paddleW = 12;
  const paddleH = 82;
  const playerX = 24;
  const aiX = canvas.width - 24 - paddleW;

  let playerY = canvas.height / 2 - paddleH / 2;
  let aiY = canvas.height / 2 - paddleH / 2;
  let playerPts = 0;
  let aiPts = 0;

  let rally = 0;
  const trail = [];
  let ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    vx: 4.8,
    vy: 3.1,
    r: 9
  };

  const keys = { up: false, down: false };
  let animId = null;
  let stopped = false;

  function syncPongHud() {
    if (playerPtsEl) playerPtsEl.textContent = String(playerPts);
    if (aiPtsEl) aiPtsEl.textContent = String(aiPts);
    if (bonusEl) bonusEl.textContent = String(gameState.arcadeBonus);
    updateBonusHeader();
  }

  pongSyncBonusUi = syncPongHud;

  function serveBall(direction = 1) {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.vx = direction * (4.6 + Math.random() * 1.1);
    ball.vy = (Math.random() * 2 - 1) * 3.6;
  }

  function resetMatch() {
    playerY = canvas.height / 2 - paddleH / 2;
    aiY = canvas.height / 2 - paddleH / 2;
    playerPts = 0;
    aiPts = 0;
    serveBall(Math.random() < 0.5 ? 1 : -1);
    syncPongHud();
  }

  function onKeyDown(e) {
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      keys.up = true;
    } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
      keys.down = true;
    }
  }

  function onKeyUp(e) {
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
      keys.up = false;
    } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
      keys.down = false;
    }
  }

  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleY = canvas.height / rect.height;
    const pointerY = (e.clientY - rect.top) * scaleY;
    playerY = Math.max(0, Math.min(canvas.height - paddleH, pointerY - paddleH / 2));
  }

  function loop() {
    if (stopped) return;

    const gpPong = getActiveGamepad();
    if (gpPong) {
      const gy = gpAxis(gpPong, 1);
      if (gy !== 0) playerY += gy * 7.5;
      else if (gpPressed(gpPong, 12)) playerY -= 6.5;
      else if (gpPressed(gpPong, 13)) playerY += 6.5;
    }
    if (keys.up) playerY -= 6.5;
    if (keys.down) playerY += 6.5;
    playerY = Math.max(0, Math.min(canvas.height - paddleH, playerY));

    const aiCenter = aiY + paddleH / 2;
    if (aiCenter < ball.y - 8) aiY += 4.2;
    else if (aiCenter > ball.y + 8) aiY -= 4.2;
    aiY = Math.max(0, Math.min(canvas.height - paddleH, aiY));

    ball.x += ball.vx;
    ball.y += ball.vy;

    if (ball.y - ball.r <= 0) {
      ball.y = ball.r;
      ball.vy = Math.abs(ball.vy);
    } else if (ball.y + ball.r >= canvas.height) {
      ball.y = canvas.height - ball.r;
      ball.vy = -Math.abs(ball.vy);
    }

    if (
      ball.vx < 0 &&
      ball.x - ball.r <= playerX + paddleW &&
      ball.x + ball.r >= playerX &&
      ball.y + ball.r >= playerY &&
      ball.y - ball.r <= playerY + paddleH
    ) {
      const hitOffset = (ball.y - (playerY + paddleH / 2)) / (paddleH / 2);
      rally += 1;
      ball.vx = Math.min(10.5, Math.abs(ball.vx) * 1.06);
      ball.vy = hitOffset * 5.2;
      if (rally % 5 === 0) awardArcadePoints(10);
      playClickSound();
    }

    if (
      ball.vx > 0 &&
      ball.x + ball.r >= aiX &&
      ball.x - ball.r <= aiX + paddleW &&
      ball.y + ball.r >= aiY &&
      ball.y - ball.r <= aiY + paddleH
    ) {
      const hitOffset = (ball.y - (aiY + paddleH / 2)) / (paddleH / 2);
      ball.vx = -Math.min(9.5, Math.abs(ball.vx) * 1.04);
      ball.vy = hitOffset * 4.8;
      playTone(440, 0.06, "sine", 0.06);
    }

    if (ball.x + ball.r < 0) {
      aiPts += 1;
      rally = 0;
      trail.length = 0;
      syncPongHud();
      playWrongSound();
      serveBall(1);
    } else if (ball.x - ball.r > canvas.width) {
      playerPts += 1;
      awardArcadePoints(35 + Math.min(30, rally * 2));
      rally = 0;
      trail.length = 0;
      syncPongHud();
      playCorrectSound();
      serveBall(-1);
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#080f20";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 12);
    ctx.lineTo(canvas.width / 2, canvas.height - 12);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#22d3ee";
    ctx.fillRect(playerX, playerY, paddleW, paddleH);

    ctx.fillStyle = "#a855f7";
    ctx.fillRect(aiX, aiY, paddleW, paddleH);

    trail.push({ x: ball.x, y: ball.y });
    if (trail.length > 8) trail.shift();
    trail.forEach((pt, idx) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, ball.r * ((idx + 1) / trail.length) * 0.85, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(34, 211, 238, ${((idx + 1) / trail.length) * 0.35})`;
      ctx.fill();
    });

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fillStyle = rally >= 6 ? "#fbbf24" : "#f8fafc";
    ctx.fill();

    animId = requestAnimationFrame(loop);
  }

  const resetArcadeBtn = document.getElementById("resetArcadePtsBtn");
  const restartPongBtn = document.getElementById("restartPongBtn");
  const saveExitBtn = document.getElementById("savePongExitBtn");

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerdown", onPointerMove);
  if (resetArcadeBtn) resetArcadeBtn.addEventListener("click", resetAllArcadeBonusPoints);
  if (restartPongBtn) restartPongBtn.addEventListener("click", resetMatch);
  if (saveExitBtn) {
    saveExitBtn.addEventListener("click", () => {
      updateBonusHeader();
      showScreen("classScreen");
    });
  }

  resetMatch();
  animId = requestAnimationFrame(loop);

  activeMiniGameCleanup = () => {
    stopped = true;
    pongSyncBonusUi = null;
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerdown", onPointerMove);
    if (resetArcadeBtn) resetArcadeBtn.removeEventListener("click", resetAllArcadeBonusPoints);
    if (restartPongBtn) restartPongBtn.removeEventListener("click", resetMatch);
  };
}

/* =========================================================================
   DEVELOPER STUDIO, PASSWORD GATE, DASHBOARD, HEALTH CHECK & DEV TOOLS
   ========================================================================= */

async function sha256Hex(plainText) {
  const enc = new TextEncoder().encode(String(plainText));
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function verifyDeveloperPassword(enteredPlain) {
  const trimmed = String(enteredPlain || "").trim();
  const settings = safeGetSettings();
  if (settings.devPassHash) {
    const enteredHash = await sha256Hex(trimmed);
    return enteredHash === settings.devPassHash;
  }
  return trimmed === DEFAULT_DEV_PASSWORD;
}

function ensureStudioGateDom() {
  const studioCard = document.querySelector("#devStudioScreen .studio-card");
  if (!studioCard) return;

  if (!document.getElementById("studioLockBox")) {
    const lockBox = document.createElement("div");
    lockBox.id = "studioLockBox";
    lockBox.className = "studio-editor-box";
    lockBox.style.maxWidth = "460px";
    lockBox.style.margin = "16px auto";
    lockBox.innerHTML = `
      <div class="studio-box-header">
        <h3>🔐 Developer Password Required</h3>
      </div>
      <p class="subtitle" style="margin-bottom: 12px; font-size: 0.9rem;">
        Enter the developer password (<strong>Rudra Kumar</strong>) to unlock Question Manager, Settings, Audio Studio, Dashboard, and Dev Tools.
      </p>
      <div class="gate-input-row" style="display: flex; gap: 8px; margin-bottom: 10px;">
        <input id="studioPassInput" type="password" autocomplete="off" placeholder="Enter password..." style="flex: 1;" />
        <button id="studioPassEyeBtn" class="icon-btn" type="button" title="Show/Hide password">👁️</button>
      </div>
      <p id="studioLockMsg" class="studio-status" aria-live="polite"></p>
      <div class="studio-form-actions" style="margin-top: 10px;">
        <button id="studioUnlockBtn" class="primary-btn" type="button">🔓 Unlock Studio</button>
      </div>
    `;
    studioCard.insertBefore(lockBox, studioCard.firstChild);
  }

  let unlockedBody = document.getElementById("studioUnlockedBody");
  if (!unlockedBody) {
    unlockedBody = document.createElement("div");
    unlockedBody.id = "studioUnlockedBody";
    const childrenToMove = Array.from(studioCard.children).filter(
      (el) => el.id !== "studioLockBox"
    );
    childrenToMove.forEach((el) => unlockedBody.appendChild(el));
    studioCard.appendChild(unlockedBody);
  }

  const eyeBtn = document.getElementById("studioPassEyeBtn");
  const passInp = document.getElementById("studioPassInput");
  if (eyeBtn && passInp && !eyeBtn.dataset.bound) {
    eyeBtn.dataset.bound = "1";
    eyeBtn.addEventListener("click", () => {
      passInp.type = passInp.type === "password" ? "text" : "password";
    });
  }
}

function syncStudioLockView() {
  ensureStudioGateDom();
  const lockBox = document.getElementById("studioLockBox");
  const unlockedBody = document.getElementById("studioUnlockedBody");
  if (lockBox) lockBox.style.display = studioState.unlocked ? "none" : "block";
  if (unlockedBody) unlockedBody.style.display = studioState.unlocked ? "block" : "none";
}

function populateStudioSelects() {
  const clsSel = document.getElementById("studioClassSelect");
  if (clsSel && clsSel.options.length === 0) {
    for (let c = 1; c <= 10; c++) {
      const opt = document.createElement("option");
      opt.value = String(c);
      opt.textContent = `Class ${c}`;
      clsSel.appendChild(opt);
    }
  }
  updateBulkTargetLabel();
}

function updateBulkTargetLabel() {
  const bulkTarget = document.getElementById("bulkTarget");
  if (bulkTarget) {
    bulkTarget.textContent = `Class ${studioState.cls} • ${studioState.subject.toUpperCase()} • ${studioState.level.toUpperCase()}`;
  }
}

function setStudioStatus(msg, isError = false) {
  const el = document.getElementById("studioStatusMsg");
  if (!el) return;
  el.textContent = msg;
  el.style.color = isError ? "#fda4af" : "#6ee7b7";
}

function clearStudioEditorForm() {
  studioState.editingIndex = null;
  const titleEl = document.getElementById("studioFormTitle");
  const cancelBtn = document.getElementById("studioCancelEditBtn");
  if (titleEl) titleEl.textContent = "➕ Add New Question";
  if (cancelBtn) cancelBtn.style.display = "none";

  const qInput = document.getElementById("studioQInput");
  if (qInput) qInput.value = "";
  for (let i = 0; i < 4; i++) {
    const inp = document.getElementById(`studioOpt${i}`);
    if (inp) inp.value = "";
  }
  const ansSel = document.getElementById("studioCorrectSelect");
  if (ansSel) ansSel.value = "0";
}

function loadQuestionIntoEditor(index) {
  const list = safeGetSlotQuestions(studioState.cls, studioState.subject, studioState.level);
  const item = list[index];
  if (!item) return;

  studioState.editingIndex = index;
  const titleEl = document.getElementById("studioFormTitle");
  const cancelBtn = document.getElementById("studioCancelEditBtn");
  if (titleEl) titleEl.textContent = `✏️ Editing Question #${index + 1}`;
  if (cancelBtn) cancelBtn.style.display = "inline-block";

  const qInput = document.getElementById("studioQInput");
  if (qInput) qInput.value = item.q || "";
  for (let i = 0; i < 4; i++) {
    const inp = document.getElementById(`studioOpt${i}`);
    if (inp) inp.value = (item.opts && item.opts[i]) || "";
  }
  const ansSel = document.getElementById("studioCorrectSelect");
  if (ansSel) ansSel.value = String(item.ans || 0);

  setStudioStatus("Loaded into editor. Modify and click 'Save Question'.");
}

function renderStudioQuestionList() {
  const listEl = document.getElementById("studioQuestionList");
  const countEl = document.getElementById("studioCountBadge");
  if (!listEl) return;

  const list = safeGetSlotQuestions(studioState.cls, studioState.subject, studioState.level);
  if (countEl) countEl.textContent = String(list.length);

  const query = (studioState.searchQuery || "").trim().toLowerCase();
  const indexed = list
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => {
      if (!query) return true;
      const qMatch = String(item.q || "").toLowerCase().includes(query);
      const optMatch = Array.isArray(item.opts) && item.opts.some((o) => String(o).toLowerCase().includes(query));
      return qMatch || optMatch;
    });

  listEl.innerHTML = "";
  if (indexed.length === 0) {
    listEl.innerHTML = `<p class="subtitle" style="text-align:center; padding:12px;">${
      query ? "No matching questions found." : "No questions in this slot yet. Add one above!"
    }</p>`;
    return;
  }

  indexed.forEach(({ item, idx }) => {
    const row = document.createElement("div");
    row.className = "studio-q-item";

    const correctText = (item.opts && item.opts[item.ans]) || "";
    row.innerHTML = `
      <div class="studio-q-meta">
        <div class="studio-q-title">${idx + 1}. ${item.q}</div>
        <div class="studio-q-ans">✔ Correct: ${correctText}</div>
      </div>
      <div class="studio-q-btns">
        <button type="button" class="studio-mini-btn edit-q-btn">✏️ Edit</button>
        <button type="button" class="studio-mini-btn danger del-q-btn">🗑️ Delete</button>
      </div>
    `;

    row.querySelector(".edit-q-btn").addEventListener("click", () => {
      loadQuestionIntoEditor(idx);
    });

    row.querySelector(".del-q-btn").addEventListener("click", () => {
      const updated = list.filter((_, i) => i !== idx);
      safeSaveSlotQuestions(studioState.cls, studioState.subject, studioState.level, updated);
      if (studioState.editingIndex === idx) {
        clearStudioEditorForm();
      }
      renderStudioQuestionList();
      setStudioStatus("Question deleted and saved.");
    });

    listEl.appendChild(row);
  });
}

function loadSettingsForm() {
  const s = safeGetSettings();
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el && v !== undefined) el.value = String(v);
  };
  setVal("cfgEasyReward", s.easyReward);
  setVal("cfgNormalReward", s.normalReward);
  setVal("cfgHardReward", s.hardReward);
  setVal("cfgQuestionsPerRound", s.questionsPerRound);
  setVal("cfgTimerSeconds", s.timerSeconds);
  setVal("cfgDevNames", s.devNames);

  const setChk = (id, b) => {
    const el = document.getElementById(id);
    if (el) el.checked = Boolean(b);
  };
  setChk("cfgStrictAllCorrect", s.strictAllCorrect);
}

/* =========================================================================
   AUDIO STUDIO PANEL RENDERER
   ========================================================================= */

function renderAudioStudioPanel() {
  const nowEl = document.getElementById("audioNowPlaying");
  const trackListEl = document.getElementById("audioTrackList");
  const mapListEl = document.getElementById("audioMapList");
  const statusEl = document.getElementById("audioStatusMsg");

  if (typeof AudioManager === "undefined") {
    if (statusEl) statusEl.textContent = "AudioManager not available.";
    return;
  }

  const s = AudioManager.getSettings();
  const st = AudioManager.getState();

  const curMeta = typeof AUDIO_LIBRARY !== "undefined"
    ? AUDIO_LIBRARY.music.find((t) => t.id === st.currentId)
    : null;
  if (nowEl) {
    nowEl.textContent = curMeta ? `${curMeta.icon} ${curMeta.label}` : "Stopped / Ready";
  }

  const autoChk = document.getElementById("audAutoplay");
  const loopChk = document.getElementById("audLoop");
  const shufChk = document.getElementById("audShuffle");
  const mVol = document.getElementById("audMusicVol");
  const sVol = document.getElementById("audSfxVol");
  const mLbl = document.getElementById("audMusicVolLabel");
  const sLbl = document.getElementById("audSfxVolLabel");
  const tickInp = document.getElementById("audTickSeconds");

  if (autoChk) autoChk.checked = Boolean(s.autoplay);
  if (loopChk) loopChk.checked = Boolean(s.loop);
  if (shufChk) shufChk.checked = Boolean(s.shuffle);
  if (mVol) mVol.value = String(Math.round((s.musicVolume ?? 0.45) * 100));
  if (sVol) sVol.value = String(Math.round((s.sfxVolume ?? 0.85) * 100));
  if (mLbl) mLbl.textContent = `${Math.round((s.musicVolume ?? 0.45) * 100)}%`;
  if (sLbl) sLbl.textContent = `${Math.round((s.sfxVolume ?? 0.85) * 100)}%`;
  if (tickInp) tickInp.value = String(s.tickSeconds ?? 3);

  if (trackListEl && typeof AUDIO_LIBRARY !== "undefined") {
    trackListEl.innerHTML = "";
    s.order.forEach((id, idx) => {
      const meta = AUDIO_LIBRARY.music.find((t) => t.id === id);
      if (!meta) return;
      const tr = s.tracks[id] || { muted: false, volume: 1 };
      const avail = AudioManager.isTrackAvailable(id);

      const row = document.createElement("div");
      row.className = "studio-q-item";
      row.innerHTML = `
        <div class="studio-q-meta">
          <div class="studio-q-title">${meta.icon} ${meta.label} <small class="dim">(${meta.src}${avail ? "" : " — missing"})</small></div>
          <div class="studio-q-ans">${tr.muted ? "Muted" : "Active"} • Vol ${Math.round((tr.volume ?? 1) * 100)}%</div>
        </div>
        <div class="studio-q-btns">
          <button type="button" class="studio-mini-btn play-t-btn">▶ Play</button>
          <button type="button" class="studio-mini-btn mute-t-btn">${tr.muted ? "🔊 Unmute" : "🔇 Mute"}</button>
          <button type="button" class="studio-mini-btn up-t-btn" ${idx === 0 ? "disabled" : ""}>↑</button>
          <button type="button" class="studio-mini-btn dn-t-btn" ${idx === s.order.length - 1 ? "disabled" : ""}>↓</button>
        </div>
      `;
      row.querySelector(".play-t-btn").addEventListener("click", () => {
        AudioManager.playTrackNow(id);
        renderAudioStudioPanel();
      });
      row.querySelector(".mute-t-btn").addEventListener("click", () => {
        AudioManager.toggleMute(id);
        renderAudioStudioPanel();
      });
      row.querySelector(".up-t-btn").addEventListener("click", () => {
        AudioManager.moveTrack(id, -1);
        renderAudioStudioPanel();
      });
      row.querySelector(".dn-t-btn").addEventListener("click", () => {
        AudioManager.moveTrack(id, 1);
        renderAudioStudioPanel();
      });
      trackListEl.appendChild(row);
    });
  }

  if (mapListEl && typeof SFX_EVENTS !== "undefined" && typeof AUDIO_LIBRARY !== "undefined") {
    mapListEl.innerHTML = "";
    const sfxOptions = Object.entries(AUDIO_LIBRARY.sfx);

    SFX_EVENTS.forEach((ev) => {
      const currentVal = s.sfxMap[ev.id] || ev.def || "none";
      const row = document.createElement("div");
      row.className = "studio-q-item";

      const optsHtml = [
        `<option value="none" ${currentVal === "none" ? "selected" : ""}>None (Silent)</option>`,
        ...sfxOptions.map(
          ([k, info]) => `<option value="${k}" ${currentVal === k ? "selected" : ""}>${info.label}</option>`
        )
      ].join("");

      row.innerHTML = `
        <div class="studio-q-meta">
          <div class="studio-q-title">${ev.label}</div>
        </div>
        <div class="studio-q-btns">
          <select class="sfx-map-sel">${optsHtml}</select>
          <button type="button" class="studio-mini-btn test-sfx-btn">🔊 Test</button>
        </div>
      `;

      const sel = row.querySelector(".sfx-map-sel");
      sel.addEventListener("change", () => {
        AudioManager.setSfxMap(ev.id, sel.value);
        if (statusEl) statusEl.textContent = `Updated "${ev.label}" sound.`;
      });
      row.querySelector(".test-sfx-btn").addEventListener("click", () => {
        if (sel.value !== "none") AudioManager.testSfx(sel.value);
      });
      mapListEl.appendChild(row);
    });
  }
}

/* =========================================================================
   DASHBOARD & HEALTH CHECK ENGINE
   ========================================================================= */

function getStudioHealthReport() {
  const settings = safeGetSettings();
  const subjects = SUBJECT_CATALOG;
  const levels = ["easy", "normal", "hard"];
  const issues = [];
  let totalCustom = 0;
  let emptySlots = 0;

  for (let cls = 1; cls <= 10; cls++) {
    subjects.forEach((subj) => {
      levels.forEach((lvl) => {
        const list = safeGetSlotQuestions(cls, subj.id, lvl);
        totalCustom += list.length;
        if (list.length === 0) {
          emptySlots += 1;
        }
        list.forEach((item, idx) => {
          if (!item || !String(item.q || "").trim()) {
            issues.push(`Class ${cls} ${subj.label} (${lvl}) #${idx + 1}: missing question text`);
          }
          if (!Array.isArray(item?.opts) || item.opts.length !== 4 || item.opts.some((o) => !String(o || "").trim())) {
            issues.push(`Class ${cls} ${subj.label} (${lvl}) #${idx + 1}: needs 4 non-empty options`);
          }
          if (typeof item?.ans !== "number" || item.ans < 0 || item.ans > 3) {
            issues.push(`Class ${cls} ${subj.label} (${lvl}) #${idx + 1}: invalid correct answer index`);
          }
        });
      });
    });
  }

  if (typeof AudioManager === "undefined") {
    issues.push("AudioManager is not loaded (check audio.js)");
  }

  return {
    totalCustom,
    emptySlots,
    questionsPerRound: settings.questionsPerRound || 5,
    timerSeconds: settings.timerSeconds || 10,
    issues
  };
}

function renderStudioDashboard() {
  const tilesEl = document.getElementById("dashTiles");
  const tableEl = document.getElementById("dashTable");
  const recentEl = document.getElementById("dashRecent");
  const report = getStudioHealthReport();

  if (tilesEl) {
    tilesEl.innerHTML = `
      <div class="dash-tile"><strong>${report.totalCustom}</strong><span>Custom Questions</span></div>
      <div class="dash-tile"><strong>${report.emptySlots}</strong><span>Empty Slots</span></div>
      <div class="dash-tile"><strong>${report.questionsPerRound}</strong><span>Questions / Round</span></div>
      <div class="dash-tile"><strong>${gameState.arcadeBonus}</strong><span>Arcade Bonus Pts</span></div>
    `;
  }

  if (tableEl) {
    let html = "<thead><tr><th>Class</th>";
    SUBJECT_CATALOG.forEach((s) => {
      html += `<th>${s.label}</th>`;
    });
    html += "</tr></thead><tbody>";

    for (let cls = 1; cls <= 10; cls++) {
      html += `<tr><td><strong>Class ${cls}</strong></td>`;
      SUBJECT_CATALOG.forEach((s) => {
        const e = safeGetSlotQuestions(cls, s.id, "easy").length;
        const n = safeGetSlotQuestions(cls, s.id, "normal").length;
        const h = safeGetSlotQuestions(cls, s.id, "hard").length;
        html += `<td data-cls="${cls}" data-subj="${s.id}">${e} · ${n} · ${h}</td>`;
      });
      html += "</tr>";
    }
    html += "</tbody>";
    tableEl.innerHTML = html;

    tableEl.querySelectorAll("td[data-cls]").forEach((cell) => {
      cell.style.cursor = "pointer";
      cell.addEventListener("click", () => {
        studioState.cls = Number(cell.dataset.cls) || 1;
        studioState.subject = cell.dataset.subj || "maths";
        const clsSel = document.getElementById("studioClassSelect");
        const subjSel = document.getElementById("studioSubjectSelect");
        if (clsSel) clsSel.value = String(studioState.cls);
        if (subjSel) subjSel.value = studioState.subject;
        updateBulkTargetLabel();
        renderStudioQuestionList();
        document.querySelectorAll(".studio-tab[data-panel]").forEach((b) => {
          b.classList.toggle("active", b.dataset.panel === "studioQuestionsPanel");
        });
        document.querySelectorAll(".studio-panel").forEach((p) => {
          p.classList.toggle("active", p.id === "studioQuestionsPanel");
        });
      });
    });
  }

  if (recentEl) {
    if (!recentRoundsLog.length) {
      recentEl.innerHTML = `<p class="subtitle">No completed quiz rounds yet in this session. Arcade bonus: <strong>${gameState.arcadeBonus}</strong> pts.</p>`;
    } else {
      recentEl.innerHTML = recentRoundsLog
        .map(
          (r) =>
            `<div class="studio-q-item"><div class="studio-q-meta"><div class="studio-q-title">Class ${r.cls} • ${r.subject} (${r.level.toUpperCase()})</div><div class="studio-q-ans">${r.correct}/${r.total} (${r.accuracy}%) • Total: ${r.grandTotal} pts • Reward: ${r.reward}</div></div></div>`
        )
        .join("");
    }
  }
}

function runStudioHealthCheck() {
  const outEl = document.getElementById("dashHealthOut");
  if (!outEl) return;
  const report = getStudioHealthReport();

  if (report.issues.length === 0) {
    outEl.innerHTML = `<p style="color:#6ee7b7; font-weight:700;">✔ Healthy: 0 errors found across custom questions and audio engine (${report.totalCustom} custom questions stored).</p>`;
  } else {
    outEl.innerHTML = `<p style="color:#fda4af; font-weight:700;">⚠ Found ${report.issues.length} issue(s):</p><ul>${report.issues
      .slice(0, 15)
      .map((i) => `<li>${i}</li>`)
      .join("")}</ul>`;
  }
  appendStudioLog("health", `Health check completed with ${report.issues.length} issue(s).`);
}

function parseBulkLines(rawText) {
  const lines = String(rawText || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const valid = [];
  const errors = [];

  lines.forEach((line, i) => {
    const parts = line.split("|").map((p) => p.trim());
    if (parts.length < 6) {
      errors.push(`Line ${i + 1}: expected 6 parts separated by |`);
      return;
    }
    const q = parts[0];
    const opts = [parts[1], parts[2], parts[3], parts[4]];
    const ansNum = Number(parts[5]) - 1;
    if (!q || opts.some((o) => !o)) {
      errors.push(`Line ${i + 1}: question and all 4 options must be non-empty`);
      return;
    }
    if (!Number.isInteger(ansNum) || ansNum < 0 || ansNum > 3) {
      errors.push(`Line ${i + 1}: correct option must be 1, 2, 3, or 4`);
      return;
    }
    valid.push({ q, opts, ans: ansNum });
  });

  return { valid, errors };
}

function openDeveloperStudio() {
  populateStudioSelects();
  const clsSel = document.getElementById("studioClassSelect");
  const subjSel = document.getElementById("studioSubjectSelect");
  const lvlSel = document.getElementById("studioLevelSelect");

  if (clsSel) clsSel.value = String(studioState.cls);
  if (subjSel) subjSel.value = studioState.subject;
  if (lvlSel) lvlSel.value = studioState.level;

  syncStudioLockView();

  const passInput = document.getElementById("studioPassInput");
  const lockMsg = document.getElementById("studioLockMsg");
  if (passInput) passInput.value = "";
  if (lockMsg) lockMsg.textContent = "";

  if (studioState.unlocked) {
    clearStudioEditorForm();
    renderStudioQuestionList();
    loadSettingsForm();
    renderAudioStudioPanel();
    renderStudioDashboard();
    runStudioHealthCheck();
    setStudioStatus("");
  }

  const settingsMsg = document.getElementById("studioSettingsMsg");
  if (settingsMsg) settingsMsg.textContent = "";

  showScreen("devStudioScreen");
}

function setupDeveloperStudioEvents() {
  ensureStudioGateDom();

  const openBtn = document.getElementById("openStudioBtn");
  const backBtn = document.getElementById("studioBackBtn");
  const lockBtn = document.getElementById("studioLockBtn");
  const footerLockBtn = document.getElementById("studioFooterLockBtn");
  const unlockBtn = document.getElementById("studioUnlockBtn");
  const passInput = document.getElementById("studioPassInput");
  const lockMsg = document.getElementById("studioLockMsg");

  const clsSel = document.getElementById("studioClassSelect");
  const subjSel = document.getElementById("studioSubjectSelect");
  const lvlSel = document.getElementById("studioLevelSelect");

  const newBtn = document.getElementById("studioNewBtn");
  const saveQBtn = document.getElementById("studioSaveQuestionBtn");
  const cancelEditBtn = document.getElementById("studioCancelEditBtn");
  const resetSlotBtn = document.getElementById("studioResetSlotBtn");

  const saveSettingsBtn = document.getElementById("studioSaveSettingsBtn");
  const resetAllBtn = document.getElementById("studioResetAllBtn");

  const dashBtn = document.getElementById("tabDashBtn");
  const audioTabBtn = document.getElementById("tabAudioBtn");
  const healthBtn = document.getElementById("dashHealthBtn");
  const clearStatsBtn = document.getElementById("dashClearStatsBtn");

  const devAddBonusBtn = document.getElementById("devAddBonusBtn");
  const devResetBonusBtn = document.getElementById("devResetBonusBtn");
  const devLockBtn = document.getElementById("devLockBtn");
  const devToolsMsg = document.getElementById("devToolsMsg");

  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const searchResults = document.getElementById("searchResults");

  const bulkInput = document.getElementById("bulkInput");
  const bulkPreviewBtn = document.getElementById("bulkPreviewBtn");
  const bulkImportBtn = document.getElementById("bulkImportBtn");
  const bulkMsg = document.getElementById("bulkMsg");

  const backupExportBtn = document.getElementById("backupExportBtn");
  const backupImportInput = document.getElementById("backupImportInput");
  const backupMsg = document.getElementById("backupMsg");
  const devLogClearBtn = document.getElementById("devLogClearBtn");

  if (openBtn) openBtn.addEventListener("click", openDeveloperStudio);
  if (backBtn) backBtn.addEventListener("click", () => showScreen("classScreen"));

  const doLock = () => {
    studioState.unlocked = false;
    syncStudioLockView();
    if (passInput) passInput.value = "";
    if (lockMsg) {
      lockMsg.textContent = "Studio locked.";
      lockMsg.style.color = "#6ee7b7";
    }
    appendStudioLog("studio", "Studio locked");
  };
  if (lockBtn) lockBtn.addEventListener("click", doLock);
  if (footerLockBtn) footerLockBtn.addEventListener("click", doLock);
  if (devLockBtn) devLockBtn.addEventListener("click", doLock);

  async function handleUnlockSubmit() {
    const candidate = passInput ? passInput.value : "";
    const ok = await verifyDeveloperPassword(candidate);
    if (!ok) {
      if (lockMsg) {
        lockMsg.textContent = "Incorrect password. Please try again.";
        lockMsg.style.color = "#fda4af";
      }
      playWrongSound();
      appendStudioLog("auth", "Failed password attempt");
      return;
    }
    studioState.unlocked = true;
    syncStudioLockView();
    clearStudioEditorForm();
    renderStudioQuestionList();
    loadSettingsForm();
    renderAudioStudioPanel();
    renderStudioDashboard();
    runStudioHealthCheck();
    setStudioStatus("");
    playCorrectSound();
    appendStudioLog("auth", "Developer Studio unlocked");
  }

  if (unlockBtn) unlockBtn.addEventListener("click", handleUnlockSubmit);
  if (passInput) {
    passInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleUnlockSubmit();
      }
    });
  }

  document.querySelectorAll(".studio-tab[data-panel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panelId = btn.dataset.panel;
      document.querySelectorAll(".studio-tab[data-panel]").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      document.querySelectorAll(".studio-panel").forEach((p) => {
        p.classList.toggle("active", p.id === panelId);
      });
      if (panelId === "studioDashPanel") {
        renderStudioDashboard();
        runStudioHealthCheck();
      } else if (panelId === "studioAudioPanel") {
        renderAudioStudioPanel();
      } else if (panelId === "studioToolsPanel") {
        updateBulkTargetLabel();
      }
    });
  });

  if (dashBtn) {
    dashBtn.addEventListener("click", () => {
      renderStudioDashboard();
      runStudioHealthCheck();
    });
  }
  if (audioTabBtn) {
    audioTabBtn.addEventListener("click", renderAudioStudioPanel);
  }
  if (healthBtn) {
    healthBtn.addEventListener("click", runStudioHealthCheck);
  }
  if (clearStatsBtn) {
    clearStatsBtn.addEventListener("click", () => {
      recentRoundsLog = [];
      gameState.quizScore = 0;
      gameState.arcadeBonus = 0;
      updateBonusHeader();
      renderStudioDashboard();
      appendStudioLog("dash", "Cleared session stats");
    });
  }

  // Audio Studio controls
  const autoChk = document.getElementById("audAutoplay");
  const loopChk = document.getElementById("audLoop");
  const shufChk = document.getElementById("audShuffle");
  const mVol = document.getElementById("audMusicVol");
  const sVol = document.getElementById("audSfxVol");
  const tickInp = document.getElementById("audTickSeconds");
  const audResetBtn = document.getElementById("audResetBtn");
  const audioStatusMsg = document.getElementById("audioStatusMsg");

  if (typeof AudioManager !== "undefined") {
    if (autoChk) autoChk.addEventListener("change", () => { AudioManager.setSetting("autoplay", autoChk.checked); });
    if (loopChk) loopChk.addEventListener("change", () => { AudioManager.setSetting("loop", loopChk.checked); });
    if (shufChk) shufChk.addEventListener("change", () => { AudioManager.setSetting("shuffle", shufChk.checked); });
    if (mVol) {
      mVol.addEventListener("input", () => {
        const val = Number(mVol.value) / 100;
        AudioManager.setSetting("musicVolume", val);
        const lbl = document.getElementById("audMusicVolLabel");
        if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
      });
    }
    if (sVol) {
      sVol.addEventListener("input", () => {
        const val = Number(sVol.value) / 100;
        AudioManager.setSetting("sfxVolume", val);
        const lbl = document.getElementById("audSfxVolLabel");
        if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
      });
    }
    if (tickInp) {
      tickInp.addEventListener("change", () => {
        AudioManager.setSetting("tickSeconds", Number(tickInp.value) || 3);
      });
    }
    if (audResetBtn) {
      audResetBtn.addEventListener("click", () => {
        AudioManager.resetSettings();
        renderAudioStudioPanel();
        if (audioStatusMsg) audioStatusMsg.textContent = "Audio settings reset to defaults.";
      });
    }
  }

  function onSlotFilterChange() {
    studioState.cls = Number(clsSel ? clsSel.value : 1) || 1;
    studioState.subject = subjSel ? subjSel.value : "maths";
    studioState.level = lvlSel ? lvlSel.value : "easy";
    updateBulkTargetLabel();
    clearStudioEditorForm();
    renderStudioQuestionList();
    setStudioStatus("");
  }

  if (clsSel) clsSel.addEventListener("change", onSlotFilterChange);
  if (subjSel) subjSel.addEventListener("change", onSlotFilterChange);
  if (lvlSel) lvlSel.addEventListener("change", onSlotFilterChange);

  if (newBtn) {
    newBtn.addEventListener("click", () => {
      clearStudioEditorForm();
      setStudioStatus("Ready to write a new question.");
    });
  }

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener("click", () => {
      clearStudioEditorForm();
      setStudioStatus("Edit cancelled.");
    });
  }

  if (saveQBtn) {
    saveQBtn.addEventListener("click", () => {
      const qText = (document.getElementById("studioQInput")?.value || "").trim();
      const opts = [0, 1, 2, 3].map((i) =>
        (document.getElementById(`studioOpt${i}`)?.value || "").trim()
      );
      const ans = Number(document.getElementById("studioCorrectSelect")?.value || 0);

      if (!qText || opts.some((o) => !o)) {
        setStudioStatus("Please enter the question and all 4 options.", true);
        return;
      }

      const list = safeGetSlotQuestions(studioState.cls, studioState.subject, studioState.level);
      const record = { q: qText, opts, ans };

      if (studioState.editingIndex !== null && studioState.editingIndex >= 0 && studioState.editingIndex < list.length) {
        list[studioState.editingIndex] = record;
        safeSaveSlotQuestions(studioState.cls, studioState.subject, studioState.level, list);
        setStudioStatus(`Updated Question #${studioState.editingIndex + 1}!`);
      } else {
        list.push(record);
        safeSaveSlotQuestions(studioState.cls, studioState.subject, studioState.level, list);
        setStudioStatus("New question added and saved!");
      }

      clearStudioEditorForm();
      renderStudioQuestionList();
      renderStudioDashboard();
      playTone(760, 0.1, "triangle", 0.08);
    });
  }

  if (resetSlotBtn) {
    resetSlotBtn.addEventListener("click", () => {
      safeResetSlot(studioState.cls, studioState.subject, studioState.level);
      clearStudioEditorForm();
      renderStudioQuestionList();
      renderStudioDashboard();
      setStudioStatus("Restored default questions for this slot.");
    });
  }

  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener("click", () => {
      const cur = safeGetSettings();
      const next = safeSaveSettings({
        easyReward: document.getElementById("cfgEasyReward")?.value || cur.easyReward,
        normalReward: document.getElementById("cfgNormalReward")?.value || cur.normalReward,
        hardReward: document.getElementById("cfgHardReward")?.value || cur.hardReward,
        questionsPerRound: Number(document.getElementById("cfgQuestionsPerRound")?.value) || 5,
        timerSeconds: Number(document.getElementById("cfgTimerSeconds")?.value) || 10,
        devNames: document.getElementById("cfgDevNames")?.value || cur.devNames,
        strictAllCorrect: Boolean(document.getElementById("cfgStrictAllCorrect")?.checked)
      });
      loadSettingsForm();
      applyBrandingFromSettings();
      renderStudioDashboard();
      const msgEl = document.getElementById("studioSettingsMsg");
      if (msgEl) {
        msgEl.textContent = `Saved! Easy=${next.easyReward}, Medium=${next.normalReward}, Hard=${next.hardReward}`;
        msgEl.style.color = "#6ee7b7";
      }
      playCorrectSound();
    });
  }

  if (resetAllBtn) {
    resetAllBtn.addEventListener("click", () => {
      safeResetAllQuestions();
      safeResetSettings();
      safeResetCustomWords();
      loadSettingsForm();
      applyBrandingFromSettings();
      renderStudioQuestionList();
      renderStudioDashboard();
      const msgEl = document.getElementById("studioSettingsMsg");
      if (msgEl) {
        msgEl.textContent = "All custom questions and settings reset to defaults.";
        msgEl.style.color = "#6ee7b7";
      }
    });
  }

  // Dev Tools: Bonus, Search, Bulk Add, Backup/Restore, Live Log
  if (devAddBonusBtn) {
    devAddBonusBtn.addEventListener("click", () => {
      if (!studioState.unlocked) return;
      gameState.arcadeBonus += 500;
      updateBonusHeader();
      renderStudioDashboard();
      if (devToolsMsg) devToolsMsg.textContent = "Added +500 Arcade Bonus points.";
      appendStudioLog("devtools", "+500 Arcade Bonus");
    });
  }

  if (devResetBonusBtn) {
    devResetBonusBtn.addEventListener("click", () => {
      if (!studioState.unlocked) return;
      gameState.arcadeBonus = 0;
      updateBonusHeader();
      renderStudioDashboard();
      if (devToolsMsg) devToolsMsg.textContent = "Reset Arcade Bonus points to 0.";
      appendStudioLog("devtools", "Reset Arcade Bonus to 0");
    });
  }

  function runGlobalQuestionSearch() {
    if (!searchResults) return;
    const term = String(searchInput?.value || "").trim().toLowerCase();
    searchResults.innerHTML = "";
    if (!term) {
      searchResults.innerHTML = `<p class="subtitle">Type a keyword and click Search.</p>`;
      return;
    }

    const matches = [];
    for (let cls = 1; cls <= 10; cls++) {
      SUBJECT_CATALOG.forEach((subj) => {
        ["easy", "normal", "hard"].forEach((lvl) => {
          const list = safeGetSlotQuestions(cls, subj.id, lvl);
          list.forEach((item, idx) => {
            const qHit = String(item.q || "").toLowerCase().includes(term);
            const oHit = Array.isArray(item.opts) && item.opts.some((o) => String(o).toLowerCase().includes(term));
            if (qHit || oHit) {
              matches.push({ cls, subj, lvl, idx, item });
            }
          });
        });
      });
    }

    if (!matches.length) {
      searchResults.innerHTML = `<p class="subtitle">No custom questions matched "${term}".</p>`;
      return;
    }

    matches.slice(0, 25).forEach((m) => {
      const row = document.createElement("div");
      row.className = "studio-q-item";
      row.innerHTML = `
        <div class="studio-q-meta">
          <div class="studio-q-title">Class ${m.cls} • ${m.subj.label} • ${m.lvl.toUpperCase()}</div>
          <div class="studio-q-ans">${m.item.q}</div>
        </div>
      `;
      searchResults.appendChild(row);
    });
  }

  if (searchBtn) searchBtn.addEventListener("click", runGlobalQuestionSearch);
  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runGlobalQuestionSearch();
      }
    });
  }

  if (bulkPreviewBtn) {
    bulkPreviewBtn.addEventListener("click", () => {
      const res = parseBulkLines(bulkInput?.value || "");
      if (bulkMsg) {
        if (res.errors.length) {
          bulkMsg.textContent = `Valid: ${res.valid.length} | Issues: ${res.errors[0]}`;
          bulkMsg.style.color = "#fda4af";
        } else {
          bulkMsg.textContent = `Ready to import ${res.valid.length} valid question(s).`;
          bulkMsg.style.color = "#6ee7b7";
        }
      }
    });
  }

  if (bulkImportBtn) {
    bulkImportBtn.addEventListener("click", () => {
      const res = parseBulkLines(bulkInput?.value || "");
      if (!res.valid.length) {
        if (bulkMsg) {
          bulkMsg.textContent = res.errors[0] || "No valid lines to add.";
          bulkMsg.style.color = "#fda4af";
        }
        return;
      }
      const list = safeGetSlotQuestions(studioState.cls, studioState.subject, studioState.level);
      safeSaveSlotQuestions(studioState.cls, studioState.subject, studioState.level, [...list, ...res.valid]);
      if (bulkInput) bulkInput.value = "";
      renderStudioQuestionList();
      renderStudioDashboard();
      if (bulkMsg) {
        bulkMsg.textContent = `Added ${res.valid.length} question(s) to ${studioState.subject.toUpperCase()} (${studioState.level}).`;
        bulkMsg.style.color = "#6ee7b7";
      }
      playCorrectSound();
    });
  }

  if (backupExportBtn) {
    backupExportBtn.addEventListener("click", () => {
      try {
        const jsonStr = safeExportJson();
        const blob = new Blob([jsonStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "quiz-competition-2027-backup.json";
        a.click();
        URL.revokeObjectURL(url);
        if (backupMsg) {
          backupMsg.textContent = "Backup JSON downloaded.";
          backupMsg.style.color = "#6ee7b7";
        }
      } catch (err) {
        if (backupMsg) {
          backupMsg.textContent = `Export error: ${err.message || err}`;
          backupMsg.style.color = "#fda4af";
        }
      }
    });
  }

  if (backupImportInput) {
    backupImportInput.addEventListener("change", (e) => {
      const file = e.target?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          safeImportJson(String(reader.result || ""));
          loadSettingsForm();
          applyBrandingFromSettings();
          renderStudioQuestionList();
          renderStudioDashboard();
          if (backupMsg) {
            backupMsg.textContent = "Backup imported successfully.";
            backupMsg.style.color = "#6ee7b7";
          }
          playCorrectSound();
        } catch (err) {
          if (backupMsg) {
            backupMsg.textContent = `Import error: ${err.message || err}`;
            backupMsg.style.color = "#fda4af";
          }
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
  }

  if (devLogClearBtn) {
    devLogClearBtn.addEventListener("click", () => {
      studioLiveLogs = [];
      const logOut = document.getElementById("devLogOut");
      if (logOut) logOut.textContent = "(no events yet)";
    });
  }
}

/* =========================================================================
   CONTROLLER & CONTROLS ENGINE (KEYBOARD + GAMEPAD API FOR EVERYONE)
   ========================================================================= */

const CONTROLS_STORAGE_KEY = "qc2027_controls_v1";
const DEFAULT_CONTROLS = {
  enabled: true,
  rumble: true,
  deadzone: 0.2,
  quizMode: "abxy"
};

function loadControlSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(CONTROLS_STORAGE_KEY) || "{}");
    return {
      enabled: typeof raw.enabled === "boolean" ? raw.enabled : DEFAULT_CONTROLS.enabled,
      rumble: typeof raw.rumble === "boolean" ? raw.rumble : DEFAULT_CONTROLS.rumble,
      deadzone: Math.max(0.1, Math.min(0.45, Number(raw.deadzone) || DEFAULT_CONTROLS.deadzone)),
      quizMode: raw.quizMode === "dpad" ? "dpad" : "abxy"
    };
  } catch (_) {
    return { ...DEFAULT_CONTROLS };
  }
}

let controlSettings = loadControlSettings();

function saveControlSettings() {
  try {
    localStorage.setItem(CONTROLS_STORAGE_KEY, JSON.stringify(controlSettings));
  } catch (_) {}
}

function getActiveGamepad() {
  if (!controlSettings.enabled || !navigator.getGamepads) return null;
  const pads = navigator.getGamepads();
  for (let i = 0; i < pads.length; i++) {
    if (pads[i] && pads[i].connected) return pads[i];
  }
  return null;
}

function triggerGamepadRumble(durationMs = 120, strong = 0.45, weak = 0.45) {
  if (!controlSettings.enabled || !controlSettings.rumble) return;
  const gp = getActiveGamepad();
  if (gp && gp.vibrationActuator && typeof gp.vibrationActuator.playEffect === "function") {
    try {
      gp.vibrationActuator.playEffect("dual-rumble", {
        startDelay: 0,
        duration: durationMs,
        weakMagnitude: weak,
        strongMagnitude: strong
      }).catch(() => {});
    } catch (_) {}
  }
}

const gamepadRuntime = {
  prevButtons: [],
  quizFocusIdx: 0,
  meteorAimX: 380,
  meteorAimY: 215,
  activeHook: null
};

function gpPressed(gp, idx) {
  return Boolean(gp && gp.buttons && gp.buttons[idx] && gp.buttons[idx].pressed);
}

function gpJustPressed(gp, idx) {
  const now = gpPressed(gp, idx);
  const prev = Boolean(gamepadRuntime.prevButtons[idx]);
  return now && !prev;
}

function gpAxis(gp, idx) {
  if (!gp || !gp.axes || typeof gp.axes[idx] !== "number") return 0;
  const v = gp.axes[idx];
  return Math.abs(v) < controlSettings.deadzone ? 0 : v;
}

function syncControllerModalUi() {
  const gp = getActiveGamepad();
  const pill = document.getElementById("gpStatusPill");
  const live = document.getElementById("gpLiveTest");
  if (pill) {
    pill.classList.toggle("is-connected", Boolean(gp));
    pill.textContent = gp
      ? `🎮 Connected: ${gp.id.slice(0, 42)}`
      : "⌨️ Laptop Keyboard / Mouse Mode (Plug in or press any controller button)";
  }
  if (live) {
    if (!gp) {
      live.textContent = "Controller Input: waiting for USB / Bluetooth gamepad...";
    } else {
      const pressedNames = [];
      const names = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "Back", "Start", "L3", "R3", "Up", "Down", "Left", "Right"];
      gp.buttons.forEach((b, i) => {
        if (b && b.pressed) pressedNames.push(names[i] || `B${i}`);
      });
      const lx = gpAxis(gp, 0).toFixed(2);
      const ly = gpAxis(gp, 1).toFixed(2);
      live.textContent = `Stick: (${lx}, ${ly}) | Pressed: ${pressedNames.length ? pressedNames.join(", ") : "none"}`;
    }
  }
}

function setupControllerModal() {
  const openBtn = document.getElementById("openControllerBtn");
  const modal = document.getElementById("controllerModal");
  const closeBtn = document.getElementById("ctrlCloseBtn");
  const doneBtn = document.getElementById("ctrlDoneBtn");
  const resetBtn = document.getElementById("ctrlResetBtn");
  const enabledChk = document.getElementById("ctrlEnabledChk");
  const rumbleChk = document.getElementById("ctrlRumbleChk");
  const deadRange = document.getElementById("ctrlDeadzoneRange");
  const deadVal = document.getElementById("ctrlDeadzoneVal");
  const quizSel = document.getElementById("ctrlQuizModeSel");

  function loadForm() {
    if (enabledChk) enabledChk.checked = controlSettings.enabled;
    if (rumbleChk) rumbleChk.checked = controlSettings.rumble;
    if (deadRange) deadRange.value = String(Math.round(controlSettings.deadzone * 100));
    if (deadVal) deadVal.textContent = `${Math.round(controlSettings.deadzone * 100)}%`;
    if (quizSel) quizSel.value = controlSettings.quizMode;
    syncControllerModalUi();
  }

  function openModal() {
    loadForm();
    if (modal) modal.hidden = false;
    playClickSound();
  }

  function closeModal() {
    if (modal) modal.hidden = true;
    saveControlSettings();
    playClickSound();
  }

  if (openBtn) openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (doneBtn) doneBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (enabledChk) {
    enabledChk.addEventListener("change", () => {
      controlSettings.enabled = enabledChk.checked;
      saveControlSettings();
    });
  }
  if (rumbleChk) {
    rumbleChk.addEventListener("change", () => {
      controlSettings.rumble = rumbleChk.checked;
      saveControlSettings();
      if (controlSettings.rumble) triggerGamepadRumble(120, 0.35, 0.35);
    });
  }
  if (deadRange) {
    deadRange.addEventListener("input", () => {
      controlSettings.deadzone = Number(deadRange.value) / 100;
      if (deadVal) deadVal.textContent = `${deadRange.value}%`;
      saveControlSettings();
    });
  }
  if (quizSel) {
    quizSel.addEventListener("change", () => {
      controlSettings.quizMode = quizSel.value === "dpad" ? "dpad" : "abxy";
      saveControlSettings();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      controlSettings = { ...DEFAULT_CONTROLS };
      saveControlSettings();
      loadForm();
      playClickSound();
    });
  }

  window.addEventListener("gamepadconnected", () => {
    syncControllerModalUi();
    triggerGamepadRumble(160, 0.4, 0.4);
  });
  window.addEventListener("gamepaddisconnected", syncControllerModalUi);

  function pollGamepadLoop() {
    const gp = getActiveGamepad();
    if (modal && !modal.hidden) {
      syncControllerModalUi();
    }
    if (gp) {
      const quizActive = document.getElementById("quizScreen")?.classList.contains("active");
      if (quizActive && !gameState.isAnswering) {
        if (controlSettings.quizMode === "abxy") {
          // A=0, B=1, X=2, Y=3 -> Options 0, 1, 2, 3
          if (gpJustPressed(gp, 0)) handleAnswerSelection(0);
          else if (gpJustPressed(gp, 1)) handleAnswerSelection(1);
          else if (gpJustPressed(gp, 2)) handleAnswerSelection(2);
          else if (gpJustPressed(gp, 3)) handleAnswerSelection(3);
        } else {
          if (gpJustPressed(gp, 12) || gpJustPressed(gp, 14)) {
            gamepadRuntime.quizFocusIdx = (gamepadRuntime.quizFocusIdx + 3) % 4;
          } else if (gpJustPressed(gp, 13) || gpJustPressed(gp, 15)) {
            gamepadRuntime.quizFocusIdx = (gamepadRuntime.quizFocusIdx + 1) % 4;
          }
          document.querySelectorAll("#optionsGrid .option-btn").forEach((b, idx) => {
            b.style.outline = idx === gamepadRuntime.quizFocusIdx ? "2px solid #22d3ee" : "";
          });
          if (gpJustPressed(gp, 0)) {
            handleAnswerSelection(gamepadRuntime.quizFocusIdx);
          }
        }
      }

      if (typeof gamepadRuntime.activeHook === "function") {
        gamepadRuntime.activeHook(gp);
      }

      gamepadRuntime.prevButtons = gp.buttons.map((b) => Boolean(b && b.pressed));
    } else {
      gamepadRuntime.prevButtons = [];
    }
    requestAnimationFrame(pollGamepadLoop);
  }
  requestAnimationFrame(pollGamepadLoop);
}

/* =========================================================================
   MINI-GAME 6: NEON NITRO RUSH (ASPHALT-STYLE 3D HIGHWAY RACER)
   ========================================================================= */

function startRacingGame() {
  showScreen("racingScreen");
  const canvas = document.getElementById("racingCanvas");
  const speedEl = document.getElementById("raceSpeed");
  const nitroEl = document.getElementById("raceNitro");
  const shieldsEl = document.getElementById("raceShields");
  const scoreEl = document.getElementById("raceScore");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const horizonY = 148;

  let playerX = 0; // -1 (left) to +1 (right)
  let speed = 145;
  let nitro = 100;
  let shields = 3;
  let localBonus = 0;
  let roadScroll = 0;
  let curvePhase = 0;
  let distMeter = 0;
  let invulnFrames = 0;
  let items = [];
  let spawnTimer = 0;
  let animId = null;
  let stopped = false;

  const keys = { left: false, right: false, nitro: false };

  function syncHud() {
    if (speedEl) speedEl.textContent = String(Math.round(speed));
    if (nitroEl) nitroEl.textContent = String(Math.round(nitro));
    if (shieldsEl) shieldsEl.textContent = String(shields);
    if (scoreEl) scoreEl.textContent = String(localBonus);
  }

  function resetRace() {
    playerX = 0;
    speed = 145;
    nitro = 100;
    shields = 3;
    localBonus = 0;
    roadScroll = 0;
    curvePhase = 0;
    distMeter = 0;
    invulnFrames = 0;
    items = [];
    spawnTimer = 0;
    syncHud();
  }

  function spawnRoadEntity() {
    const lane = [-0.62, 0, 0.62][Math.floor(Math.random() * 3)];
    const roll = Math.random();
    let kind = "traffic";
    if (roll < 0.24) kind = "star";
    else if (roll < 0.42) kind = "nitro";
    items.push({
      lane,
      z: 0.02, // 0 = horizon, 1 = player
      kind,
      hue: kind === "traffic" ? (Math.random() < 0.5 ? "#f43f5e" : "#a855f7") : "#fbbf24"
    });
  }

  function onKeyDown(e) {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = true;
    else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = true;
    else if (e.code === "Space" || e.key === "w" || e.key === "W" || e.key === "ArrowUp") {
      if (e.code === "Space") e.preventDefault();
      keys.nitro = true;
    }
  }

  function onKeyUp(e) {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") keys.left = false;
    else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") keys.right = false;
    else if (e.code === "Space" || e.key === "w" || e.key === "W" || e.key === "ArrowUp") keys.nitro = false;
  }

  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    playerX = Math.max(-0.85, Math.min(0.85, relX * 1.1));
  }

  function project(lane, z, curveOffset) {
    const roadHalfAtPlayer = W * 0.41;
    const roadHalfAtHorizon = W * 0.06;
    const y = horizonY + Math.pow(z, 1.45) * (H - horizonY);
    const halfW = roadHalfAtHorizon + (roadHalfAtPlayer - roadHalfAtHorizon) * Math.pow(z, 1.35);
    const centerX = W / 2 + curveOffset * (1 - z) * 90;
    const x = centerX + lane * halfW;
    return { x, y, halfW, scale: 0.16 + z * 0.95 };
  }

  function loop() {
    if (stopped) return;

    const gp = getActiveGamepad();
    let steerInput = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    let nitroInput = keys.nitro;
    if (gp) {
      const gx = gpAxis(gp, 0);
      if (gx !== 0) steerInput = gx;
      else if (gpPressed(gp, 14)) steerInput = -1;
      else if (gpPressed(gp, 15)) steerInput = 1;
      if (gpPressed(gp, 0) || gpPressed(gp, 7)) nitroInput = true;
    }

    const boosting = shields > 0 && nitroInput && nitro > 1;
    if (shields > 0) {
      playerX = Math.max(-0.85, Math.min(0.85, playerX + steerInput * 0.036));
      if (boosting) {
        speed = Math.min(295, speed + 4.5);
        nitro = Math.max(0, nitro - 0.9);
      } else {
        speed += (155 - speed) * 0.05;
        nitro = Math.min(100, nitro + 0.18);
      }

      const zStep = speed / 8500;
      roadScroll = (roadScroll + zStep * 6) % 1;
      curvePhase += zStep * 1.4;
      distMeter += speed * 0.025;
      if (distMeter >= 120) {
        distMeter -= 120;
        localBonus += awardArcadePoints(10);
      }
      if (invulnFrames > 0) invulnFrames -= 1;

      spawnTimer += boosting ? 1.6 : 1;
      if (spawnTimer >= 34) {
        spawnTimer = 0;
        spawnRoadEntity();
      }
    }

    const curveOffset = Math.sin(curvePhase);

    // 1. Synthwave Sky & Neon Horizon
    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, "#050816");
    skyGrad.addColorStop(1, "#1e1b4b");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, horizonY);

    // Glowing sun on horizon
    ctx.beginPath();
    ctx.arc(W / 2 + curveOffset * 40, horizonY - 14, 46, Math.PI, 0);
    const sunGrad = ctx.createLinearGradient(0, horizonY - 60, 0, horizonY);
    sunGrad.addColorStop(0, "#fbbf24");
    sunGrad.addColorStop(1, "#ec4899");
    ctx.fillStyle = sunGrad;
    ctx.fill();

    // Ground
    ctx.fillStyle = "#070b18";
    ctx.fillRect(0, horizonY, W, H - horizonY);

    // 2. 3D-Perspective Highway Stripes
    const strips = 18;
    for (let i = 0; i < strips; i++) {
      const z1 = (i + roadScroll) / strips;
      const z2 = (i + 1 + roadScroll) / strips;
      if (z1 >= 1) continue;
      const p1 = project(0, z1, curveOffset);
      const p2 = project(0, Math.min(1, z2), curveOffset);

      const dark = i % 2 === 0;
      ctx.fillStyle = dark ? "#0f172a" : "#131f38";
      ctx.beginPath();
      ctx.moveTo(p1.x - p1.halfW, p1.y);
      ctx.lineTo(p1.x + p1.halfW, p1.y);
      ctx.lineTo(p2.x + p2.halfW, p2.y);
      ctx.lineTo(p2.x - p2.halfW, p2.y);
      ctx.closePath();
      ctx.fill();

      // Neon shoulder edges
      ctx.strokeStyle = boosting ? "#22d3ee" : "#a855f7";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(p1.x - p1.halfW, p1.y);
      ctx.lineTo(p2.x - p2.halfW, p2.y);
      ctx.moveTo(p1.x + p1.halfW, p1.y);
      ctx.lineTo(p2.x + p2.halfW, p2.y);
      ctx.stroke();

      // Dashed lane dividers
      if (!dark) {
        ctx.strokeStyle = "rgba(248, 250, 252, 0.38)";
        ctx.lineWidth = 2;
        [-0.33, 0.33].forEach((ln) => {
          const d1 = project(ln, z1, curveOffset);
          const d2 = project(ln, Math.min(1, z2), curveOffset);
          ctx.beginPath();
          ctx.moveTo(d1.x, d1.y);
          ctx.lineTo(d2.x, d2.y);
          ctx.stroke();
        });
      }
    }

    // 3. Update & Draw Traffic / Stars / Nitro Pickups
    if (shields > 0) {
      const zMove = speed / 6800;
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.z += it.kind === "traffic" ? zMove * 0.72 : zMove;
        const pos = project(it.lane, Math.min(1.05, it.z), curveOffset);

        if (it.kind === "traffic") {
          const cw = 48 * pos.scale;
          const ch = 28 * pos.scale;
          ctx.fillStyle = it.hue;
          ctx.fillRect(pos.x - cw / 2, pos.y - ch, cw, ch);
          ctx.fillStyle = "#090d16";
          ctx.fillRect(pos.x - cw * 0.34, pos.y - ch * 0.82, cw * 0.68, ch * 0.35);
          // Tail lights
          ctx.fillStyle = "#fef08a";
          ctx.fillRect(pos.x - cw * 0.42, pos.y - ch * 0.25, cw * 0.18, ch * 0.16);
          ctx.fillRect(pos.x + cw * 0.24, pos.y - ch * 0.25, cw * 0.18, ch * 0.16);
        } else {
          const rad = 15 * pos.scale;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y - rad, rad, 0, Math.PI * 2);
          ctx.fillStyle = it.kind === "nitro" ? "#22d3ee" : "#fbbf24";
          ctx.fill();
          ctx.fillStyle = "#090d16";
          ctx.font = `bold ${Math.max(10, Math.round(14 * pos.scale))}px sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(it.kind === "nitro" ? "⚡" : "★", pos.x, pos.y - rad);
        }

        // Collision check near player car
        if (it.z >= 0.88 && it.z <= 1.02) {
          if (Math.abs(it.lane - playerX) < 0.24) {
            if (it.kind === "star") {
              localBonus += awardArcadePoints(25);
              playRewardSound();
              items.splice(i, 1);
              continue;
            } else if (it.kind === "nitro") {
              nitro = Math.min(100, nitro + 40);
              localBonus += awardArcadePoints(15);
              playCorrectSound();
              items.splice(i, 1);
              continue;
            } else if (invulnFrames === 0) {
              shields = Math.max(0, shields - 1);
              speed = 110;
              invulnFrames = 45;
              playWrongSound();
              triggerGamepadRumble(220, 0.8, 0.6);
              items.splice(i, 1);
              continue;
            }
          }
        }
        if (it.z > 1.08) items.splice(i, 1);
      }
    }

    // 4. Player Supercar
    const carPos = project(playerX, 0.94, curveOffset);
    if (invulnFrames % 6 < 4) {
      const pw = 64;
      const ph = 34;
      ctx.fillStyle = boosting ? "#22d3ee" : "#38bdf8";
      ctx.fillRect(carPos.x - pw / 2, carPos.y - ph, pw, ph);
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(carPos.x - 22, carPos.y - ph + 5, 44, 12);
      // Nitro flames
      if (boosting) {
        ctx.fillStyle = "#fbbf24";
        ctx.fillRect(carPos.x - 20, carPos.y, 12, 10 + Math.random() * 10);
        ctx.fillRect(carPos.x + 8, carPos.y, 12, 10 + Math.random() * 10);
      }
    }

    if (shields <= 0) {
      ctx.fillStyle = "rgba(7, 11, 20, 0.78)";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 28px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Race Over!", W / 2, H / 2 - 14);
      ctx.font = "17px sans-serif";
      ctx.fillStyle = "#67e8f9";
      ctx.fillText(`Earned +${localBonus} bonus pts • Tap "Race Again" or Save & Exit`, W / 2, H / 2 + 20);
    }

    syncHud();
    animId = requestAnimationFrame(loop);
  }

  const restartBtn = document.getElementById("restartRacingBtn");
  const exitBtn = document.getElementById("saveRacingExitBtn");

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerdown", onPointerMove);
  if (restartBtn) restartBtn.addEventListener("click", resetRace);
  if (exitBtn) {
    exitBtn.addEventListener("click", () => {
      updateBonusHeader();
      showScreen("classScreen");
    });
  }

  resetRace();
  animId = requestAnimationFrame(loop);

  activeMiniGameCleanup = () => {
    stopped = true;
    if (animId) cancelAnimationFrame(animId);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerdown", onPointerMove);
    if (restartBtn) restartBtn.removeEventListener("click", resetRace);
  };
}

/* =========================================================================
   GLOBAL EVENT WIRING & BOOT
   ========================================================================= */

function wireNavigationAndControls() {
  const soundBtn = document.getElementById("soundToggle");
  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      gameState.soundEnabled = !gameState.soundEnabled;
      soundBtn.textContent = gameState.soundEnabled ? "🔊" : "🔇";
      syncSoundMasterState();
      if (gameState.soundEnabled) playClickSound();
    });
  }

  document.querySelectorAll(".back-btn[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.back;
      if (target) {
        playClickSound();
        showScreen(target);
      }
    });
  });

  const backToSubjectsBtn = document.getElementById("backToSubjectsBtn");
  if (backToSubjectsBtn) {
    backToSubjectsBtn.addEventListener("click", () => {
      playClickSound();
      showScreen(getSubjectScreenId(gameState.selectedClass));
    });
  }

  const quitQuizBtn = document.getElementById("quitQuizBtn");
  if (quitQuizBtn) {
    quitQuizBtn.addEventListener("click", () => {
      playClickSound();
      showScreen("levelScreen");
    });
  }

  document.querySelectorAll(".level-card[data-level]").forEach((card) => {
    card.addEventListener("click", () => {
      const lvl = card.dataset.level || "easy";
      playClickSound();
      startQuizRound(lvl);
    });
  });

  const restartBtn = document.getElementById("restartBtn");
  const homeBtn = document.getElementById("homeBtn");
  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      playClickSound();
      startQuizRound(gameState.selectedLevel);
    });
  }
  if (homeBtn) {
    homeBtn.addEventListener("click", () => {
      playClickSound();
      showScreen("classScreen");
    });
  }

  const openMeteorBtn = document.getElementById("openMeteorBtn");
  const openSequenceBtn = document.getElementById("openSequenceBtn");
  const openFrequencyBtn = document.getElementById("openFrequencyBtn");
  const openUnscrambleBtn = document.getElementById("openUnscrambleBtn");
  const openPongBtn = document.getElementById("openPongBtn");

  if (openMeteorBtn) openMeteorBtn.addEventListener("click", () => { playClickSound(); startMeteorGame(); });
  if (openSequenceBtn) openSequenceBtn.addEventListener("click", () => { playClickSound(); startSequenceGame(); });
  if (openFrequencyBtn) openFrequencyBtn.addEventListener("click", () => { playClickSound(); startFrequencyGame(); });
  if (openUnscrambleBtn) openUnscrambleBtn.addEventListener("click", () => { playClickSound(); startUnscrambleGame(); });
  if (openPongBtn) openPongBtn.addEventListener("click", () => { playClickSound(); startPongGame(); });
  const openRacingBtn = document.getElementById("openRacingBtn");
  if (openRacingBtn) openRacingBtn.addEventListener("click", () => { playClickSound(); startRacingGame(); });
}

document.addEventListener("DOMContentLoaded", () => {
  renderClassGrid();
  wireNavigationAndControls();
  setupLifelines();
  setupControllerModal();
  setupDeveloperStudioEvents();
  applyBrandingFromSettings();
  updateBonusHeader();
  renderLeaderboard();

  const pInp = document.getElementById("playerNameInput");
  if (pInp) {
    try {
      const saved = localStorage.getItem(PLAYER_NAME_KEY);
      if (saved) pInp.value = saved;
    } catch (_) {}
    pInp.addEventListener("input", () => {
      try {
        localStorage.setItem(PLAYER_NAME_KEY, pInp.value.trim());
      } catch (_) {}
    });
  }

  window.addEventListener("keydown", (e) => {
    const quizActive = document.getElementById("quizScreen")?.classList.contains("active");
    if (!quizActive || gameState.isAnswering) return;
    const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    const idx = keyMap[String(e.key || "").toLowerCase()];
    if (idx !== undefined) {
      handleAnswerSelection(idx);
    }
  });
});
