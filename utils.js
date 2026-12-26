// =========================================================================
// UTILITAIRES : Audio TTS, Reconnaissance vocale, Sons UI, Progression,
// Confettis, et Correcteur intelligent de dictée / paragraphe.
// =========================================================================

window.AppUtils = (function () {
  const STORAGE_KEY = "cours6a_palier3_sem1_progress_v1";

  const defaultState = {
    stars: 0,
    completed: {}, // e.g., { "vocab_quiz": true, "langue_aimer": true }
    soundEnabled: true,
    showArabic: true,
    streak: 0
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed, completed: parsed.completed || {} };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  let state = loadState();

  function getState() { return state; }

  function setShowArabic(val) {
    state.showArabic = !!val;
    saveState(state);
    document.body.classList.toggle("hide-arabic", !state.showArabic);
  }

  function setSoundEnabled(val) {
    state.soundEnabled = !!val;
    saveState(state);
  }

  function addStars(amount, key) {
    if (key && state.completed[key]) return false;
    if (key) state.completed[key] = true;
    state.stars += amount;
    saveState(state);
    playStar();
    return true;
  }

  function resetProgress() {
    state = { ...defaultState, showArabic: state.showArabic, soundEnabled: state.soundEnabled, completed: {} };
    saveState(state);
  }

  // --- Web Audio API Sound Effects (pleasant & gentle) ---
  let audioCtx = null;
  function getCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freq, dur, type = "sine", vol = 0.09, delay = 0) {
    if (!state.soundEnabled) return;
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + dur + 0.02);
    } catch {}
  }

  function playClick() { tone(520, 0.06, "triangle", 0.05); }
  function playFlip() { tone(390, 0.09, "sine", 0.06); tone(540, 0.08, "sine", 0.05, 0.04); }
  function playCorrect() { tone(523.25, 0.14, "triangle", 0.09); tone(659.25, 0.18, "triangle", 0.09, 0.09); tone(783.99, 0.25, "triangle", 0.1, 0.18); }
  function playWrong() { tone(240, 0.16, "sawtooth", 0.04); tone(200, 0.22, "sawtooth", 0.04, 0.1); }
  function playStar() { tone(880, 0.12, "sine", 0.08); tone(1174.66, 0.22, "sine", 0.09, 0.08); }
  function playCelebration() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.28, "triangle", 0.09, i * 0.09));
    launchConfetti();
  }

  // --- Lightweight Canvas/DOM Confetti ---
  function launchConfetti() {
    const colors = ["#F59E0B", "#10B981", "#E85D4A", "#4F46E5", "#EC4899", "#06B6D4"];
    const box = document.createElement("div");
    box.className = "confetti-layer";
    document.body.appendChild(box);
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.35) + "s";
      piece.style.animationDuration = (1.1 + Math.random() * 0.9) + "s";
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(piece);
    }
    setTimeout(() => box.remove(), 2600);
  }

  // --- French Web Speech API (TTS) ---
  let cachedVoices = [];
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }
  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickFrenchVoice(preferFemale = true) {
    if (!cachedVoices.length) loadVoices();
    const frVoices = cachedVoices.filter(v => (v.lang || "").toLowerCase().startsWith("fr"));
    if (!frVoices.length) return null;
    const femaleHints = ["amelie", "amélie", "marie", "hortense", "julie", "audrey", "celine", "céline", "denise", "female", "google français"];
    const maleHints = ["thomas", "henri", "paul", "nicolas", "antoine", "mathieu", "male"];
    const hints = preferFemale ? femaleHints : maleHints;
    const match = frVoices.find(v => hints.some(h => v.name.toLowerCase().includes(h)));
    return match || frVoices[0];
  }

  function stopSpeaking() {
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch {}
  }

  function speakFR(text, options = {}) {
    if (!("speechSynthesis" in window)) {
      if (options.onEnd) setTimeout(options.onEnd, 350);
      return;
    }
    stopSpeaking();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "fr-FR";
    utter.rate = options.rate || 0.92;
    utter.pitch = options.pitch !== undefined ? options.pitch : 1.05;
    const voice = pickFrenchVoice(options.persona !== "majd");
    if (voice) utter.voice = voice;
    if (options.onStart) utter.onstart = options.onStart;
    if (options.onEnd) {
      utter.onend = options.onEnd;
      utter.onerror = options.onEnd;
    }
    window.speechSynthesis.speak(utter);
  }

  // --- Speech Recognition (STT) for Oral Dialogue & Speaking ---
  function getRecognitionConstructor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function supportsSpeechRecognition() {
    return !!getRecognitionConstructor();
  }

  function listenFR({ onResult, onError, onEnd, onStart }) {
    const SR = getRecognitionConstructor();
    if (!SR) {
      if (onError) onError("not-supported");
      return null;
    }
    const rec = new SR();
    rec.lang = "fr-FR";
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;

    let finalTranscript = "";
    rec.onstart = () => { if (onStart) onStart(); };
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalTranscript += t + " ";
        else interim += t;
      }
      if (onResult) onResult((finalTranscript + interim).trim(), !!finalTranscript.trim());
    };
    rec.onerror = (e) => { if (onError) onError(e.error || "error"); };
    rec.onend = () => { if (onEnd) onEnd(finalTranscript.trim()); };
    rec.start();
    return rec;
  }

  // --- Text normalization & similarity ---
  function normalizeFR(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’‘`]/g, "'")
      .replace(/[^a-z0-9'\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function speechMatchScore(spoken, target) {
    const a = normalizeFR(spoken).split(" ").filter(Boolean);
    const b = normalizeFR(target).split(" ").filter(Boolean);
    if (!a.length || !b.length) return 0;
    let hits = 0;
    const used = new Set();
    for (const w of b) {
      const idx = a.findIndex((sw, i) => !used.has(i) && (sw === w || sw.includes(w) || w.includes(sw) && sw.length >= 3));
      if (idx !== -1) {
        used.add(idx);
        hits++;
      }
    }
    return Math.round((hits / b.length) * 100);
  }

  // --- Dictation word-by-word diff (LCS alignment) ---
  function diffDictation(userText, expectedText) {
    const tokenize = (s) => (s || "").replace(/[’‘]/g, "'").match(/[A-Za-zÀ-ÖØ-öø-ÿ'-]+/g) || [];
    const expWords = tokenize(expectedText);
    const usrWords = tokenize(userText);
    const n = expWords.length;
    const m = usrWords.length;

    // DP LCS table on accent-insensitive normalized words
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      const en = normalizeFR(expWords[i]);
      for (let j = m - 1; j >= 0; j--) {
        if (en === normalizeFR(usrWords[j])) dp[i][j] = 1 + dp[i + 1][j + 1];
        else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const results = [];
    let i = 0, j = 0, exactCount = 0, accentCount = 0;
    while (i < n) {
      if (j < m && normalizeFR(expWords[i]) === normalizeFR(usrWords[j])) {
        if (expWords[i].toLowerCase() === usrWords[j].toLowerCase()) {
          results.push({ expected: expWords[i], typed: usrWords[j], status: "ok" });
          exactCount++;
        } else {
          results.push({ expected: expWords[i], typed: usrWords[j], status: "accent" });
          accentCount++;
        }
        i++; j++;
      } else if (j < m && dp[i][j + 1] > dp[i + 1][j]) {
        // extra/mistyped token before next match — consume silently or pair below
        j++;
      } else if (j < m && dp[i + 1][j] === dp[i][j + 1] && (i + 1 < n && j + 1 < m && normalizeFR(expWords[i + 1]) === normalizeFR(usrWords[j + 1]))) {
        results.push({ expected: expWords[i], typed: usrWords[j], status: "wrong" });
        i++; j++;
      } else {
        results.push({ expected: expWords[i], typed: "", status: "missing" });
        i++;
      }
    }

    const total = n || 1;
    const score = Math.round(((exactCount + accentCount * 0.7) / total) * 100);
    return { results, exactCount, accentCount, total, score };
  }

  // --- Smart Paragraph Auto-Corrector (tailored for Arabophone 6e AP) ---
  const COMMON_FIXES = [
    { rx: /\bje\s+aime\b/gi, msg: "« je aime » → <b>j'aime</b> (élision devant la voyelle « a »).", msgAr: "نحذف e ونضع فاصلة عليا: j'aime" },
    { rx: /\bjaime\b/gi, msg: "« jaime » → <b>j'aime</b> (n'oublie pas l'apostrophe).", msgAr: "لا تنسَ الفاصلة العليا: j'aime" },
    { rx: /\bcest\b/gi, msg: "« cest » → <b>c'est</b> (n'oublie pas l'apostrophe).", msgAr: "لا تنسَ الفاصلة العليا: c'est" },
    { rx: /\bnest\b/gi, msg: "« nest » → <b>n'est</b> (n'oublie pas l'apostrophe).", msgAr: "لا تنسَ الفاصلة العليا: n'est" },
    { rx: /\bj['’]aimes\b/gi, msg: "« j'aimes » → <b>j'aime</b> (avec « j' », la terminaison est <b>-e</b> sans « s »).", msgAr: "مع j' نكتب -e بدون s" },
    { rx: /\bparceque\b/gi, msg: "« parceque » → <b>parce que</b> (en 2 mots !).", msgAr: "تُكتب في كلمتين منفصلتين: parce que" },
    { rx: /\bpar\s+ce\s+que\b/gi, msg: "« par ce que » → <b>parce que</b> (pour donner la cause).", msgAr: "للتعبير عن السبب نكتب: parce que" },
    { rx: /\bparce\s+que\s+(il|elle|on|ils|elles)\b/gi, msg: "Devant « il / elle / on », écris <b>parce qu'il / parce qu'elle / parce qu'on</b>.", msgAr: "نستبدل e بفاصلة عليا أمام حرف متحرك" },
    { rx: /\bjeux?\s+videos\b/gi, msg: "« jeux videos » → <b>jeux vidéo</b> (accent aigu sur é, sans « s » à vidéo).", msgAr: "نكتب فيديو مع é وبدون s في الجمع" },
    { rx: /\bjeu\s+video\b/gi, msg: "« jeu video » → <b>jeu vidéo</b> (ou au pluriel : <b>jeux vidéo</b>).", msgAr: "لا تنسَ الحركات على é" },
    { rx: /\bsonte\b|\bsante\b/gi, msg: "Écris <b>santé</b> avec un <b>a</b> et un <b>é</b>.", msgAr: "الصحة تُكتب: santé" },
    { rx: /\bviolant(e?)\b/gi, msg: "« violant » → <b>violent$1</b> (avec <b>e</b>).", msgAr: "عنيف تُكتب بـ e: violent" },
    { rx: /\bmouvais(e?)\b/gi, msg: "« mouvais » → <b>mauvais$1</b> (avec <b>au</b>).", msgAr: "سيئ تُكتب بـ au: mauvais" },
    { rx: /\bamusent\b/gi, msg: "« amusent » (adjectif) → <b>amusant</b> (avec <b>ant</b>).", msgAr: "الصفة «ممتع» تُكتب: amusant" },
    { rx: /\butill\b|\butille\b/gi, msg: "Écris <b>utile</b> (un seul « l » et un « e »).", msgAr: "مفيد تُكتب بـ l واحد: utile" },
    { rx: /\bc['’]est\s+pas\b/gi, msg: "À l'écrit, préfère <b>ce n'est pas</b>.", msgAr: "في الكتابة نكتب: ce n'est pas" },
    { rx: /\bje\s+aime\s+pas\b/gi, msg: "Écris <b>je n'aime pas</b> (négation complète : ne ... pas).", msgAr: "النفي الصحيح هو: je n'aime pas" },
    { rx: /\bj['’]aime\s+pas\b/gi, msg: "À l'écrit, utilise la négation complète : <b>je n'aime pas</b>.", msgAr: "في الكتابة نُضيف n' للنفي: je n'aime pas" },
    { rx: /\bapre(s?)\s+l['’]?ecole\b/gi, msg: "Écris <b>après l'école</b> (avec les accents).", msgAr: "لا تنسَ الحركات: après l'école" }
  ];

  function analyzeParagraph(text, prompt) {
    const clean = (text || "").trim();
    const feedback = [];
    let score = 0;

    if (!clean) {
      return { score: 0, checks: [], feedback: [{ type: "warn", msg: "Écris d'abord ton paragraphe ci-dessus !", msgAr: "اكتب فقرتك أولاً ثم اضغط على التصحيح." }], vocabFound: [] };
    }

    const norm = normalizeFR(clean);
    const wordsCount = clean.split(/\s+/).filter(Boolean).length;

    // Checks (out of 100)
    const hasCap = /^[A-ZÀ-ÖØ-Þ]/.test(clean);
    const hasEndPunct = /[.!?]$/.test(clean);
    const hasJaime = /\bj['’]aime\b/i.test(clean);
    const hasJeNaimePas = /\bje\s+n['’]aime\s+pas\b/i.test(clean);
    const pqMatches = clean.match(/\bparce\s+qu['’]|\bparce\s+que\b/gi) || [];
    const hasTwoPQ = pqMatches.length >= 2;
    const hasOnePQ = pqMatches.length >= 1;

    const checks = [
      { ok: hasCap, label: "Majuscule au début", ar: "حرف كبير في البداية", pts: 10 },
      { ok: hasEndPunct, label: "Point final (.)", ar: "نقطة في النهاية", pts: 10 },
      { ok: hasJaime, label: "Expression « j'aime »", ar: "استعمال j'aime", pts: 20 },
      { ok: hasJeNaimePas, label: "Expression « je n'aime pas »", ar: "استعمال je n'aime pas", pts: 20 },
      { ok: hasTwoPQ, label: `« parce que » utilisé (${pqMatches.length}/2)`, ar: "تفسير السببين بـ parce que", pts: 25, partial: !hasTwoPQ && hasOnePQ },
      { ok: wordsCount >= 10, label: `Longueur suffisante (${wordsCount} mots)`, ar: "عدد كلمات مناسب", pts: 15 }
    ];

    checks.forEach(c => {
      if (c.ok) score += c.pts;
      else if (c.partial) score += Math.round(c.pts * 0.55);
    });

    // Common error detection
    COMMON_FIXES.forEach(rule => {
      if (rule.rx.test(clean)) {
        rule.rx.lastIndex = 0;
        const msg = rule.msg.replace(/\$1/g, "");
        feedback.push({ type: "fix", msg, msgAr: rule.msgAr });
        score = Math.max(20, score - 5);
      }
      rule.rx.lastIndex = 0;
    });

    // Check required prompt words
    const targetVocab = ["utile", "concentration", "bon", "mauvais", "violent", "trop", "en ligne", "fatigue", "fatiguer", "amusant", "developpe", "jeux video", "oublier", "sport", "football", "livres", "television", "sante", "yeux"];
    const vocabFound = targetVocab.filter(v => norm.includes(v));

    if (hasCap === false) feedback.push({ type: "tip", msg: "Commence ta première phrase par une <b>majuscule</b>.", msgAr: "ابدأ الجملة الأولى بحرف كبير." });
    if (hasEndPunct === false) feedback.push({ type: "tip", msg: "N'oublie pas le <b>point (.)</b> à la fin de ton paragraphe.", msgAr: "لا تنسَ وضع نقطة في آخر الفقرة." });
    if (!hasJaime) feedback.push({ type: "tip", msg: "Dis ce que tu aimes avec : <b>J'aime ...</b>", msgAr: "اذكر ما تحب باستعمال: J'aime ..." });
    if (!hasJeNaimePas) feedback.push({ type: "tip", msg: "Dis ce que tu n'aimes pas avec : <b>Je n'aime pas ...</b>", msgAr: "اذكر ما لا تحب باستعمال: Je n'aime pas ..." });
    if (!hasTwoPQ) feedback.push({ type: "tip", msg: "Explique chaque choix avec <b>parce que</b> (2 fois !).", msgAr: "اشرح كل اختيار باستعمال parce que (مرتين)." });

    if (prompt && prompt.id !== "libre") {
      const missingBank = prompt.wordBank.filter(w => {
        const wn = normalizeFR(w);
        return !norm.includes(wn);
      });
      if (missingBank.length > 0 && missingBank.length <= 4) {
        feedback.push({
          type: "tip",
          msg: `Essaie d'ajouter aussi : <b>${missingBank.join(", ")}</b>.`,
          msgAr: "حاول إضافة هذه الكلمات المقترحة أيضاً."
        });
      }
    }

    score = Math.min(100, Math.max(0, score));
    return { score, checks, feedback, vocabFound, wordsCount };
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));
  }

  return {
    getState, setShowArabic, setSoundEnabled, addStars, resetProgress,
    playClick, playFlip, playCorrect, playWrong, playStar, playCelebration, launchConfetti,
    speakFR, stopSpeaking, supportsSpeechRecognition, listenFR,
    normalizeFR, speechMatchScore, diffDictation, analyzeParagraph,
    shuffle, escapeHtml
  };
})();
