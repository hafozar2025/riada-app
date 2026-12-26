// =========================================================================
// APP.JS — Contrôleur SPA interactif (Français 6e AP · Palier 3 · Semaine 1)
// =========================================================================

(function () {
  const D = window.COURSE_DATA;
  const U = window.AppUtils;
  const mainView = document.getElementById("mainView");

  // Global navigation state
  let currentRoute = "home";
  let currentSubTab = {};
  let activeRec = null;

  // Helpers
  function stopActiveAudio() {
    U.stopSpeaking();
    if (activeRec) {
      try { activeRec.abort(); } catch {}
      activeRec = null;
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2500);
  }

  function updateChrome() {
    const st = U.getState();
    document.getElementById("starsCount").textContent = st.stars;
    document.getElementById("iconSound").textContent = st.soundEnabled ? "🔊" : "🔇";
    document.getElementById("labelArabicToggle").innerHTML = st.showArabic
      ? `FR · <span class="ar" dir="rtl">عربي</span>`
      : "FR seul";
    document.body.classList.toggle("hide-arabic", !st.showArabic);

    document.querySelectorAll("[data-route]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.route === currentRoute);
    });
  }

  function award(pts, key, msg) {
    const isNew = U.addStars(pts, key);
    updateChrome();
    if (isNew) {
      showToast(msg || `Bravo ! +${pts} ⭐`);
    }
  }

  function navigate(route, sub = null) {
    stopActiveAudio();
    hideGlossary();
    currentRoute = route;
    if (sub) currentSubTab[route] = sub;
    updateChrome();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getProgressStats() {
    const keys = [
      "vocab_quiz", "vocab_sentences", "vocab_scene", "vocab_games",
      "oral_dialogue", "oral_speech", "oral_rapid",
      "lecture_l1", "lecture_l2", "lecture_l3", "lecture_l4", "lecture_story",
      "langue_aimer", "langue_parceque", "langue_maths",
      "ecrit_order", "ecrit_dictation", "ecrit_paragraph"
    ];
    const done = keys.filter(k => U.getState().completed[k]).length;
    return { done, total: keys.length, pct: Math.round((done / keys.length) * 100) };
  }

  function render() {
    mainView.innerHTML = "";
    const wrap = document.createElement("div");
    wrap.className = "view-fade";
    mainView.appendChild(wrap);

    if (currentRoute === "home") renderHome(wrap);
    else if (currentRoute === "vocab") renderVocab(wrap);
    else if (currentRoute === "oral") renderOral(wrap);
    else if (currentRoute === "lecture") renderLecture(wrap);
    else if (currentRoute === "langue") renderLangue(wrap);
    else if (currentRoute === "ecrit") renderEcrit(wrap);
  }

  // =========================================================================
  // HOME DASHBOARD
  // =========================================================================
  function renderHome(root) {
    const prog = getProgressStats();
    const st = U.getState();

    root.innerHTML = `
      <section class="hero">
        <div>
          <span class="hero-tag">📚 ${D.meta.levelFr} · ${D.meta.unitFr}</span>
          <h1>${D.meta.themeFr}</h1>
          <p class="hero-ar ar ar-hint">${D.meta.themeAr} — ${D.meta.levelAr}</p>
          <p>
            Apprends le français en jouant ! Découvre les 12 mots clés, dialogue à voix haute avec <strong>Nada &amp; Majd</strong>, lis avec dictionnaire arabe-français, maîtrise les règles et corrige tes paragraphes.
          </p>
          <div class="hero-actions">
            <button class="btn btn-amber btn-lg" id="heroStartVocab">🚀 Commencer le cours</button>
            <button class="btn btn-soft btn-lg" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.35)" id="heroStartDialogue">🗣️ Faire le dialogue</button>
          </div>
        </div>
        <div class="hero-art">
          <img src="assets/images/cover-banner.jpg" alt="Couverture Français 6e année primaire" />
          <div class="hero-progress-strip">
            <span>Progression</span>
            <div class="prog-bar"><div class="prog-fill" style="width:${prog.pct}%"></div></div>
            <span>${prog.pct}% (${prog.done}/${prog.total})</span>
          </div>
        </div>
      </section>

      <section class="modules-grid">
        <button class="module-card mc-amber" data-go="vocab">
          <div class="mc-top">
            <div class="mc-emoji">📚</div>
            <span class="badge amber">Séances 1 &amp; 6</span>
          </div>
          <h3>1. Vocabulaire interactif</h3>
          <p class="mc-ar ar ar-hint">المفردات والأنشطة التفاعلية</p>
          <p>12 cartes illustrées parlantes, quiz visuel « ardoise », phrases à compléter, scène Karim &amp; Salma et jeux de mémoire.</p>
          <div class="mc-foot"><span>Ouvrir les activités</span><span>→</span></div>
        </button>

        <button class="module-card mc-coral" data-go="oral">
          <div class="mc-top">
            <div class="mc-emoji">🗣️</div>
            <span class="badge coral">Séances 2 à 6</span>
          </div>
          <h3>2. Activités orales &amp; Dialogue</h3>
          <p class="mc-ar ar ar-hint">التعبير الشفهي والحوار التفاعلي</p>
          <p>Dialogue réel avec <strong>Nada &amp; Majd</strong> au micro, dialogue libre dans le quartier, actes de parole, prise de parole et questions en rafale.</p>
          <div class="mc-foot"><span>Parler maintenant</span><span>→</span></div>
        </button>

        <button class="module-card mc-emerald" data-go="lecture">
          <div class="mc-top">
            <div class="mc-emoji">📖</div>
            <span class="badge emerald">Séances 2, 3, 4 &amp; 6</span>
          </div>
          <h3>3. Lecture &amp; Compréhension</h3>
          <p class="mc-ar ar-hint">القراءة وفهم المقروء (من السهل إلى المركّب)</p>
          <p>Texte audio avec dictionnaire cliquable FR↔AR, 4 niveaux progressifs d'exercices et histoire illustrée « Firasse le fantôme ».</p>
          <div class="mc-foot"><span>Lire le texte</span><span>→</span></div>
        </button>

        <button class="module-card mc-indigo" data-go="langue">
          <div class="mc-top">
            <div class="mc-emoji">⚙️</div>
            <span class="badge indigo">Séances 2, 3 &amp; 4</span>
          </div>
          <h3>4. Outils de langue &amp; Schémas</h3>
          <p class="mc-ar ar-hint">الظواهر اللغوية مع شروحات وخطاطات</p>
          <p>Verbe <strong>aimer</strong> au présent, la cause avec <strong>parce que</strong> (schéma + machine à relier) et <strong>Français pour les sciences</strong>.</p>
          <div class="mc-foot"><span>Explorer les règles</span><span>→</span></div>
        </button>

        <button class="module-card mc-purple" data-go="ecrit">
          <div class="mc-top">
            <div class="mc-emoji">✍️</div>
            <span class="badge purple">Séances 5 &amp; 6</span>
          </div>
          <h3>5. Activités écrites &amp; Correction</h3>
          <p class="mc-ar ar-hint">الأنشطة الكتابية وترتيب الجمل والإنتاج الكتابي</p>
          <p>Remettre les mots en ordre, dictée audio officielle avec correction mot par mot et production de paragraphe avec correcteur intelligent.</p>
          <div class="mc-foot"><span>Écrire &amp; corriger</span><span>→</span></div>
        </button>

        <button class="module-card mc-teal" data-go="lecture" data-sub="histoire">
          <div class="mc-top">
            <div class="mc-emoji">👻</div>
            <span class="badge ok">Bonus · Séance 6</span>
          </div>
          <h3>Lecture offerte : Firasse le fantôme</h3>
          <p class="mc-ar ar-hint">قصة مشوّقة: فراس الشبح</p>
          <p>Découvre l'épisode 1 de l'histoire illustrée de Samir et du fantôme Firasse avec lecture audio et quiz de compréhension.</p>
          <div class="mc-foot"><span>Lire l'histoire</span><span>→</span></div>
        </button>
      </section>

      <section class="card">
        <div class="row-between mb-2">
          <div>
            <h2 style="margin:0;font-size:1.25rem;">📅 Organisation de la semaine (6 séances PPTX)</h2>
            <p class="ar ar-hint text-muted" style="margin:2px 0 0;font-size:0.9rem;">برنامج الأسبوع الكامل المستخرج من الدروس الستة</p>
          </div>
          ${st.stars > 0 ? `<button class="btn btn-soft btn-sm" id="btnResetProg">↺ Réinitialiser la progression</button>` : ""}
        </div>
        <div class="sessions-strip">
          ${D.sessions.map(s => `
            <div class="session-tile" data-go="${s.target}" ${s.sub ? `data-sub="${s.sub}"` : ""}>
              <span class="session-num">Séance ${s.num}</span>
              <strong>${s.titleFr}</strong>
              <small>${s.descFr}</small>
              <small class="ar ar-hint" style="color:#0F766E;margin-top:3px;">${s.descAr}</small>
            </div>
          `).join("")}
        </div>
      </section>
    `;

    root.querySelector("#heroStartVocab").onclick = () => { U.playClick(); navigate("vocab"); };
    root.querySelector("#heroStartDialogue").onclick = () => { U.playClick(); navigate("oral", "dialogue"); };
    root.querySelectorAll("[data-go]").forEach(el => {
      el.onclick = () => { U.playClick(); navigate(el.dataset.go, el.dataset.sub || null); };
    });
    const resetBtn = root.querySelector("#btnResetProg");
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (confirm("Veux-tu remettre les étoiles et exercices à zéro ?")) {
          U.resetProgress();
          updateChrome();
          render();
        }
      };
    }
  }

  // =========================================================================
  // MODULE 1 : VOCABULAIRE INTERACTIF
  // =========================================================================
  function renderVocab(root) {
    const tab = currentSubTab.vocab || "cards";
    root.innerHTML = `
      <div class="module-header theme-amber">
        <div class="mh-left">
          <div class="mh-icon">📚</div>
          <div>
            <h1>Vocabulaire interactif</h1>
            <p class="mh-sub">Séances 1 &amp; 6 · 12 mots essentiels, phrases, scène et jeux</p>
            <p class="mh-ar ar ar-hint">تعلّم المفردات الأساسية بالصور والصوت والجمل التفاعلية</p>
          </div>
        </div>
        <button class="audio-btn" id="vocabPlayAll">🔊 Écouter les 12 mots</button>
      </div>

      <div class="subtabs">
        <button class="subtab t-amber ${tab === "cards" ? "active" : ""}" data-tab="cards">🃏 Cartes parlantes</button>
        <button class="subtab t-amber ${tab === "quiz" ? "active" : ""}" data-tab="quiz">🎯 Ardoise &amp; Quiz visuel</button>
        <button class="subtab t-amber ${tab === "sentences" ? "active" : ""}" data-tab="sentences">📝 Phrases à compléter</button>
        <button class="subtab t-amber ${tab === "scene" ? "active" : ""}" data-tab="scene">🖼️ Scène : Karim &amp; Salma</button>
        <button class="subtab t-amber ${tab === "games" ? "active" : ""}" data-tab="games">🎮 Jeux de révision</button>
      </div>

      <div id="vocabBody"></div>
    `;

    root.querySelector("#vocabPlayAll").onclick = () => {
      const list = D.vocabWords.map(w => w.word).join(". ");
      U.speakFR(list, { rate: 0.86 });
    };
    root.querySelectorAll("[data-tab]").forEach(b => {
      b.onclick = () => { U.playClick(); currentSubTab.vocab = b.dataset.tab; renderVocab(root); };
    });

    const body = root.querySelector("#vocabBody");
    if (tab === "cards") renderVocabCards(body);
    else if (tab === "quiz") renderVocabQuiz(body);
    else if (tab === "sentences") renderVocabSentences(body);
    else if (tab === "scene") renderVocabScene(body);
    else if (tab === "games") renderVocabGames(body);
  }

  function renderVocabCards(container) {
    let filter = 0;
    const draw = () => {
      const words = filter === 0 ? D.vocabWords : D.vocabWords.filter(w => w.group === filter);
      container.innerHTML = `
        <div class="row-between mb-2">
          <div class="flex-wrap">
            <button class="btn btn-sm ${filter === 0 ? "btn-amber" : "btn-soft"}" data-f="0">Tous (12)</button>
            <button class="btn btn-sm ${filter === 1 ? "btn-amber" : "btn-soft"}" data-f="1">Groupe 1 (6)</button>
            <button class="btn btn-sm ${filter === 2 ? "btn-amber" : "btn-soft"}" data-f="2">Groupe 2 (6)</button>
          </div>
          <span class="badge amber">Clique sur une carte pour la retourner !</span>
        </div>

        <div class="card mb-2" style="padding:12px 16px;background:var(--amber-bg);border-color:var(--amber-border);">
          <div class="flex-wrap" style="justify-content:center;">
            <strong>📌 Contraire important :</strong>
            <span class="badge ok" style="font-size:0.9rem;padding:5px 12px;">Bon (جيّد)</span>
            <strong style="font-size:1.25rem;color:var(--coral);">≠</strong>
            <span class="badge coral" style="font-size:0.9rem;padding:5px 12px;">Mauvais (سيّئ)</span>
          </div>
        </div>

        <div class="vocab-grid">
          ${words.map(w => `
            <div class="flip-card" data-id="${w.id}">
              <div class="flip-inner">
                <div class="flip-face flip-front">
                  <div class="row-between" style="width:100%;">
                    <span class="badge">${w.typeFr}</span>
                    <button class="audio-btn" style="padding:3px 9px;font-size:0.78rem;" data-say="${U.escapeHtml(w.word)}" title="Écouter">🔊</button>
                  </div>
                  <img src="${w.img}" alt="${U.escapeHtml(w.word)}" />
                  <div class="flip-word">${w.word}</div>
                  <div class="flip-hint">↻ Cliquer : traduction &amp; phrase</div>
                </div>
                <div class="flip-face flip-back">
                  <div class="ar-word ar">${w.ar}</div>
                  <div class="badge amber">${w.typeAr}</div>
                  <div class="ex-fr">
                    <div>${w.exampleFr}</div>
                    <div class="ar ar-hint" style="color:#0F766E;font-size:0.86rem;margin-top:3px;">${w.exampleAr}</div>
                  </div>
                  <div class="flex-wrap" style="justify-content:center;">
                    <button class="audio-btn" style="padding:4px 10px;" data-say="${U.escapeHtml(w.exampleFr)}">🔊 Phrase</button>
                    <button class="audio-btn slow" style="padding:4px 10px;" data-say-slow="${U.escapeHtml(w.exampleFr)}">🐢 Lent</button>
                  </div>
                  <div class="ex-tip ar ar-hint">${w.tipAr}</div>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      `;

      container.querySelectorAll("[data-f]").forEach(btn => {
        btn.onclick = () => { U.playClick(); filter = Number(btn.dataset.f); draw(); };
      });
      container.querySelectorAll(".flip-card").forEach(card => {
        card.onclick = (e) => {
          if (e.target.closest("[data-say]") || e.target.closest("[data-say-slow]")) return;
          U.playFlip();
          card.classList.toggle("flipped");
        };
      });
      container.querySelectorAll("[data-say]").forEach(btn => {
        btn.onclick = (e) => { e.stopPropagation(); U.speakFR(btn.dataset.say, { rate: 0.92 }); };
      });
      container.querySelectorAll("[data-say-slow]").forEach(btn => {
        btn.onclick = (e) => { e.stopPropagation(); U.speakFR(btn.dataset.saySlow, { rate: 0.68 }); };
      });
    };
    draw();
  }

  function renderVocabQuiz(container) {
    const questions = U.shuffle(D.vocabWords).slice(0, 8);
    let idx = 0;
    let score = 0;
    let answered = false;

    const draw = () => {
      if (idx >= questions.length) {
        U.playCelebration();
        award(15, "vocab_quiz", "Quiz vocabulaire terminé ! +15 ⭐");
        container.innerHTML = `
          <div class="card" style="text-align:center;padding:34px;">
            <div style="font-size:3.2rem;">🏆</div>
            <h2>Bravo ! Score : ${score} / ${questions.length}</h2>
            <p class="ar ar-hint" style="color:#0F766E;font-size:1.1rem;">أحسنت! لقد أنهيت اختبار المفردات بنجاح.</p>
            <button class="btn btn-amber btn-lg mt-2" id="retryQuiz">↺ Rejouer</button>
          </div>
        `;
        container.querySelector("#retryQuiz").onclick = () => renderVocabQuiz(container);
        return;
      }

      const target = questions[idx];
      const distractors = U.shuffle(D.vocabWords.filter(w => w.id !== target.id)).slice(0, 3);
      const opts = U.shuffle([target, ...distractors]);
      answered = false;

      container.innerHTML = `
        <div class="card">
          <div class="row-between mb-1">
            <span class="badge amber">Question ${idx + 1} / ${questions.length}</span>
            <span class="badge ok">Score : ${score}</span>
          </div>
          <h2 style="margin:6px 0 4px;">Quel numéro correspond au mot : <span style="color:var(--amber);">« ${target.word} »</span> ?</h2>
          <p class="ar ar-hint" style="color:#0F766E;margin:0 0 10px;">اختر الصورة الموافقة لكلمة: « ${target.ar} »</p>
          <div class="flex-wrap">
            <button class="audio-btn" id="qSayWord">🔊 Écouter le mot</button>
            <button class="audio-btn slow" id="qSaySent">🐢 Indice phrase</button>
          </div>
          <div class="quiz-img-options">
            ${opts.map((o, i) => `
              <button class="img-option" data-oid="${o.id}">
                <span class="num-chip">${i + 1}</span>
                <img src="${o.img}" alt="Option ${i + 1}" />
              </button>
            `).join("")}
          </div>
          <div id="quizFb"></div>
          <div class="mt-2 hidden" id="nextWrap">
            <button class="btn btn-amber" id="btnNextQ">${idx + 1 === questions.length ? "Voir mon score 🏆" : "Question suivante →"}</button>
          </div>
        </div>
      `;

      container.querySelector("#qSayWord").onclick = () => U.speakFR(target.word, { rate: 0.88 });
      container.querySelector("#qSaySent").onclick = () => U.speakFR(target.exampleFr, { rate: 0.78 });
      setTimeout(() => U.speakFR(target.word, { rate: 0.88 }), 180);

      container.querySelectorAll(".img-option").forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const ok = btn.dataset.oid === target.id;
          const fb = container.querySelector("#quizFb");
          if (ok) {
            score++;
            btn.classList.add("correct");
            U.playCorrect();
            fb.innerHTML = `<div class="feedback-box ok">✅ Exact ! « ${target.word} » : ${target.exampleFr}<span class="ar ar-hint">${target.ar} — ${target.exampleAr}</span></div>`;
          } else {
            btn.classList.add("wrong");
            container.querySelector(`[data-oid="${target.id}"]`).classList.add("correct");
            U.playWrong();
            fb.innerHTML = `<div class="feedback-box err">❌ Pas tout à fait ! La bonne image est pour « ${target.word} ».<span class="ar ar-hint">${target.ar}</span></div>`;
          }
          container.querySelector("#nextWrap").classList.remove("hidden");
        };
      });

      container.querySelector("#btnNextQ").onclick = () => { idx++; draw(); };
    };
    draw();
  }

  function renderVocabSentences(container) {
    let doneCount = 0;
    const solved = new Set();

    container.innerHTML = `
      <div class="card">
        <div class="row-between mb-2">
          <div>
            <h2 style="margin:0;">Phrases à compléter avec le vocabulaire</h2>
            <p class="ar ar-hint text-muted" style="margin:2px 0 0;">أكمل الجمل بالكلمة المناسبة (اضغط على الخيار الصحيح)</p>
          </div>
          <span class="badge ok" id="sentScore">0 / ${D.vocabSentences.length}</span>
        </div>
        ${D.vocabSentences.map((s, i) => `
          <div class="q-card" data-sidx="${i}">
            <div class="row-between">
              <p class="q-fr" style="font-size:1.06rem;">${i + 1}. ${s.before} <span class="blank-slot" id="slot-${i}">______</span> ${s.after}</p>
              <button class="audio-btn" style="padding:3px 9px;" data-splay="${i}">🔊</button>
            </div>
            <p class="q-ar ar ar-hint">${s.ar}</p>
            <div class="option-pills">
              ${U.shuffle(s.options).map(opt => `
                <button class="option-pill" data-sidx="${i}" data-val="${U.escapeHtml(opt)}">${opt}</button>
              `).join("")}
            </div>
            <div id="sfb-${i}"></div>
          </div>
        `).join("")}
      </div>
    `;

    container.querySelectorAll("[data-splay]").forEach(btn => {
      btn.onclick = () => {
        const s = D.vocabSentences[Number(btn.dataset.splay)];
        U.speakFR(`${s.before} ${s.answer} ${s.after}`, { rate: 0.88 });
      };
    });

    container.querySelectorAll(".option-pill").forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.sidx);
        if (solved.has(i)) return;
        const s = D.vocabSentences[i];
        const ok = btn.dataset.val === s.answer;
        const fb = container.querySelector(`#sfb-${i}`);
        if (ok) {
          solved.add(i);
          doneCount++;
          btn.classList.add("correct");
          container.querySelector(`#slot-${i}`).textContent = s.answer;
          container.querySelector(`#slot-${i}`).style.color = "#166534";
          container.querySelector(`#slot-${i}`).style.borderColor = "#10B981";
          U.playCorrect();
          U.speakFR(`${s.before} ${s.answer} ${s.after}`, { rate: 0.92 });
          fb.innerHTML = `<div class="feedback-box ok">✅ Bravo ! Phrase complète et correcte.</div>`;
          container.querySelector("#sentScore").textContent = `${doneCount} / ${D.vocabSentences.length}`;
          if (doneCount === D.vocabSentences.length) {
            U.playCelebration();
            award(20, "vocab_sentences", "Toutes les phrases complétées ! +20 ⭐");
          }
        } else {
          btn.classList.add("wrong");
          U.playWrong();
          fb.innerHTML = `<div class="feedback-box err">Essaie encore ! Lis la traduction arabe pour t'aider.</div>`;
        }
      };
    });
  }

  function renderVocabScene(container) {
    const sc = D.sceneKarimSalma;
    container.innerHTML = `
      <div class="card">
        <h2 style="margin:0 0 4px;">${sc.titleFr}</h2>
        <p class="ar ar-hint" style="color:#0F766E;margin:0 0 14px;">${sc.titleAr} — اضغط على النقاط الحمراء داخل الصورة لاكتشاف التفاصيل</p>
        <div class="scene-layout">
          <div>
            <div class="scene-stage">
              <img src="${sc.img}" alt="Karim et Salma" />
              ${sc.hotspots.map((h, i) => `
                <button class="hotspot" style="left:${h.x}%;top:${h.y}%;" data-hs="${i}" title="Observer">${i + 1}</button>
              `).join("")}
            </div>
            <div id="hotspotInfo" class="hotspot-popup mt-1">👆 Clique sur les numéros 1, 2, 3 dans l'image pour observer la scène !</div>
          </div>
          <div>
            ${sc.questions.map((q, i) => `
              <div class="q-card">
                <div class="row-between">
                  <p class="q-fr">${i + 1}. ${q.qFr}</p>
                  <button class="audio-btn" style="padding:3px 9px;" data-scsay="${U.escapeHtml(q.qFr)}">🔊</button>
                </div>
                <p class="q-ar ar ar-hint">${q.qAr}</p>
                <div class="flex-wrap">
                  <input type="text" class="inline-input" style="flex:1;text-align:left;" id="sc-in-${i}" placeholder="Écris ta réponse..." />
                  <button class="btn btn-amber btn-sm" data-scchk="${i}">Vérifier</button>
                </div>
                <div id="sc-fb-${i}"></div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-hs]").forEach(btn => {
      btn.onclick = () => {
        const h = sc.hotspots[Number(btn.dataset.hs)];
        U.playClick();
        U.speakFR(h.labelFr, { rate: 0.9 });
        container.querySelector("#hotspotInfo").innerHTML = `<strong>${h.labelFr}</strong><div class="ar ar-hint" style="color:#991B1B;">${h.labelAr}</div>`;
      };
    });
    container.querySelectorAll("[data-scsay]").forEach(btn => {
      btn.onclick = () => U.speakFR(btn.dataset.scsay, { rate: 0.9 });
    });
    const checked = new Set();
    container.querySelectorAll("[data-scchk]").forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.scchk);
        const q = sc.questions[i];
        const val = U.normalizeFR(container.querySelector(`#sc-in-${i}`).value);
        const hit = q.keywords.some(k => val.includes(U.normalizeFR(k)));
        const fb = container.querySelector(`#sc-fb-${i}`);
        checked.add(i);
        if (hit) {
          U.playCorrect();
          fb.innerHTML = `<div class="feedback-box ok">✅ Très bien ! Exemple : ${q.aFr}<span class="ar ar-hint">${q.aAr}</span></div>`;
        } else {
          U.playClick();
          fb.innerHTML = `<div class="feedback-box info">💡 Réponse modèle : <strong>${q.aFr}</strong><span class="ar ar-hint">${q.aAr}</span></div>`;
        }
        U.speakFR(q.aFr, { rate: 0.9 });
        if (checked.size >= sc.questions.length) {
          award(10, "vocab_scene", "Scène Karim & Salma réussie ! +10 ⭐");
        }
      };
    });
  }

  function renderVocabGames(container) {
    let mode = "invisible";
    let phase = "memorize"; // memorize -> guess -> reveal
    let hiddenIds = [];
    let movedIds = [];
    let selected = [];
    let currentSet = [];

    const startGame = (m) => {
      mode = m;
      phase = "memorize";
      selected = [];
      currentSet = m === "invisible"
        ? D.vocabWords.filter(w => w.group === 1)
        : D.vocabWords.filter(w => w.group === 2);
      const picks = U.shuffle(currentSet).slice(0, 2).map(w => w.id);
      if (m === "invisible") hiddenIds = picks;
      else movedIds = picks;
      draw();
    };

    const triggerAction = () => {
      U.playFlip();
      if (mode === "invisible") {
        phase = "guess";
      } else {
        // Swap the two chosen items in currentSet
        const i1 = currentSet.findIndex(w => w.id === movedIds[0]);
        const i2 = currentSet.findIndex(w => w.id === movedIds[1]);
        currentSet = currentSet.slice();
        const tmp = currentSet[i1];
        currentSet[i1] = currentSet[i2];
        currentSet[i2] = tmp;
        phase = "guess";
      }
      draw();
    };

    const draw = () => {
      const isInv = mode === "invisible";
      container.innerHTML = `
        <div class="card">
          <div class="row-between mb-2">
            <div class="flex-wrap">
              <button class="btn btn-sm ${isInv ? "btn-amber" : "btn-soft"}" id="gmInv">🕵️ Jeu des mots invisibles</button>
              <button class="btn btn-sm ${!isInv ? "btn-amber" : "btn-soft"}" id="gmMove">🔀 Jeu des mots qui bougent</button>
            </div>
            <button class="btn btn-soft btn-sm" id="gmRestart">↺ Nouvelle manche</button>
          </div>

          <p style="font-weight:700;margin:0 0 6px;">
            ${phase === "memorize"
              ? (isInv ? "1️⃣ Observe bien les 6 images et leur place, puis clique sur « Cacher 2 mots » !" : "1️⃣ Observe bien l'ordre des 6 images, puis clique sur « Faire bouger 2 images » !")
              : phase === "guess"
                ? (isInv ? "2️⃣ Quels sont les 2 mots qui ont disparu ? Sélectionne 2 réponses !" : "2️⃣ Quelles sont les 2 images qui ont changé de place ? Clique dessus !")
                : "🎉 Bravo ! Voici la correction :"}
          </p>
          <p class="ar ar-hint text-muted" style="margin:0 0 12px;">
            ${isInv ? "راقب الصور جيداً، ثم اكتشف الكلمتين المختفيتين!" : "راقب ترتيب الصور جيداً، ثم اكتشف الصورتين اللتين تغيّر مكانهما!"}
          </p>

          <div class="memory-grid">
            ${currentSet.map(w => {
              const isHidden = isInv && phase === "guess" && hiddenIds.includes(w.id);
              const isMovedReveal = !isInv && phase === "reveal" && movedIds.includes(w.id);
              const isSel = selected.includes(w.id);
              if (isHidden) {
                return `<div class="memory-tile hidden-word">?</div>`;
              }
              return `
                <div class="memory-tile ${isMovedReveal || isSel ? "moved-highlight" : ""}" data-gtile="${w.id}" style="${!isInv && phase === "guess" ? "cursor:pointer;" : ""}">
                  <img src="${w.img}" alt="${w.word}" />
                  <strong>${w.word}</strong>
                  <div class="ar ar-hint" style="font-size:0.8rem;color:#0F766E;">${w.ar}</div>
                </div>
              `;
            }).join("")}
          </div>

          ${phase === "memorize" ? `
            <div class="mt-2" style="text-align:center;">
              <button class="btn btn-amber btn-lg" id="gmGo">${isInv ? "🙈 Cacher 2 mots !" : "🔀 Faire bouger 2 images !"}</button>
            </div>
          ` : ""}

          ${isInv && phase === "guess" ? `
            <div class="mt-2">
              <div class="option-pills" style="justify-content:center;">
                ${D.vocabWords.filter(w => w.group === 1).map(w => `
                  <button class="option-pill ${selected.includes(w.id) ? "selected" : ""}" data-gpick="${w.id}">${w.word}</button>
                `).join("")}
              </div>
              <div style="text-align:center;" class="mt-2">
                <button class="btn btn-emerald" id="gmCheck" ${selected.length !== 2 ? "disabled" : ""}>Vérifier (${selected.length}/2)</button>
              </div>
            </div>
          ` : ""}

          ${!isInv && phase === "guess" ? `
            <div style="text-align:center;" class="mt-2">
              <button class="btn btn-emerald" id="gmCheck" ${selected.length !== 2 ? "disabled" : ""}>Vérifier (${selected.length}/2)</button>
            </div>
          ` : ""}

          <div id="gmFb"></div>
        </div>
      `;

      container.querySelector("#gmInv").onclick = () => startGame("invisible");
      container.querySelector("#gmMove").onclick = () => startGame("moving");
      container.querySelector("#gmRestart").onclick = () => startGame(mode);
      const goBtn = container.querySelector("#gmGo");
      if (goBtn) goBtn.onclick = triggerAction;

      if (isInv && phase === "guess") {
        container.querySelectorAll("[data-gpick]").forEach(btn => {
          btn.onclick = () => {
            const id = btn.dataset.gpick;
            if (selected.includes(id)) selected = selected.filter(x => x !== id);
            else if (selected.length < 2) selected.push(id);
            draw();
          };
        });
      }
      if (!isInv && phase === "guess") {
        container.querySelectorAll("[data-gtile]").forEach(tile => {
          tile.onclick = () => {
            const id = tile.dataset.gtile;
            if (selected.includes(id)) selected = selected.filter(x => x !== id);
            else if (selected.length < 2) selected.push(id);
            draw();
          };
        });
      }
      const chkBtn = container.querySelector("#gmCheck");
      if (chkBtn) {
        chkBtn.onclick = () => {
          const target = isInv ? hiddenIds : movedIds;
          const ok = target.every(id => selected.includes(id));
          phase = "reveal";
          draw();
          const names = target.map(id => D.vocabWords.find(w => w.id === id).word).join(" et ");
          const fb = container.querySelector("#gmFb");
          if (ok) {
            U.playCelebration();
            award(15, "vocab_games", "Excellente mémoire ! +15 ⭐");
            fb.innerHTML = `<div class="feedback-box ok">✅ Bravo ! Les 2 mots étaient bien : <strong>${names}</strong>.</div>`;
          } else {
            U.playWrong();
            fb.innerHTML = `<div class="feedback-box warn">💡 C'était : <strong>${names}</strong>. Essaie une nouvelle manche !</div>`;
          }
        };
      }
    };

    startGame("invisible");
  }

  // =========================================================================
  // MODULE 2 : ACTIVITÉS ORALES (DIALOGUE RÉEL & PRISE DE PAROLE)
  // =========================================================================
  function renderOral(root) {
    const tab = currentSubTab.oral || "dialogue";
    root.innerHTML = `
      <div class="module-header theme-coral">
        <div class="mh-left">
          <div class="mh-icon">🗣️</div>
          <div>
            <h1>Activités orales &amp; Dialogue</h1>
            <p class="mh-sub">Séances 2, 3, 4, 5 &amp; 6 · Parle comme une vraie personne avec Nada &amp; Majd</p>
            <p class="mh-ar ar ar-hint">تدرّب على الحوار والتحدّث بالفرنسية بصوتك الحقيقي مع ندى ومجد</p>
          </div>
        </div>
        <span class="badge ${U.supportsSpeechRecognition() ? "ok" : "amber"}">
          ${U.supportsSpeechRecognition() ? "🎤 Micro actif" : "💡 Mode clic & texte"}
        </span>
      </div>

      <div class="subtabs">
        <button class="subtab t-coral ${tab === "dialogue" ? "active" : ""}" data-tab="dialogue">💬 Dialogue interactif (Nada &amp; Majd)</button>
        <button class="subtab t-coral ${tab === "acts" ? "active" : ""}" data-tab="acts">❓ Actes de parole (S2–S3)</button>
        <button class="subtab t-coral ${tab === "speech" ? "active" : ""}" data-tab="speech">🎙️ Prise de parole (S5)</button>
        <button class="subtab t-coral ${tab === "rapid" ? "active" : ""}" data-tab="rapid">⚡ Questions en rafale (S6)</button>
      </div>

      <div id="oralBody"></div>
    `;

    root.querySelectorAll("[data-tab]").forEach(b => {
      b.onclick = () => { stopActiveAudio(); U.playClick(); currentSubTab.oral = b.dataset.tab; renderOral(root); };
    });

    const body = root.querySelector("#oralBody");
    if (tab === "dialogue") renderOralDialogue(body);
    else if (tab === "acts") renderOralActs(body);
    else if (tab === "speech") renderOralSpeech(body);
    else if (tab === "rapid") renderOralRapid(body);
  }

  function avatarFor(speaker) {
    return speaker === "nada" ? "assets/images/avatar-nada.png" : "assets/images/avatar-majd-head.png";
  }

  function renderOralDialogue(container) {
    let mode = "watch"; // "watch" | "nada" | "majd" | "free"
    let messages = [];
    let step = 0;
    let speakingWho = null;
    let autoPlaying = false;
    let lastFeedback = "";
    let freeState = { step: 0, pickedAct: D.oralActivities[0] };

    const addBubble = (speaker, text, ar = "") => {
      messages.push({ speaker, text, ar });
    };

    const appendChatUI = () => {
      const box = container.querySelector("#chatBox");
      if (!box) return;
      box.innerHTML = messages.length === 0
        ? `<div style="margin:auto;text-align:center;color:var(--text-soft);padding:24px;">
             <div style="font-size:2.4rem;">👋</div>
             <p style="font-weight:700;">Choisis un mode ci-dessus puis clique sur Démarrer !</p>
             <p class="ar ar-hint">اختر دوراً (ندى أو مجد) أو الحوار الحر لتتحدث وكأنك شخص حقيقي!</p>
           </div>`
        : messages.map((m, i) => `
          <div class="bubble-row ${m.speaker}">
            <div class="avatar-circle ${m.speaker} ${speakingWho === m.speaker && i === messages.length - 1 ? "speaking" : ""}">
              <img src="${avatarFor(m.speaker)}" alt="${m.speaker}" />
            </div>
            <div class="speech-bubble">
              <div class="b-meta">
                <span>${mode === "free" && m.speaker === "nada" ? "Toi (أنت)" : (m.speaker === "nada" ? "Nada" : "Majd")}</span>
                <button class="audio-btn" style="padding:1px 7px;font-size:0.72rem;" data-bsay="${i}">🔊</button>
              </div>
              <div>${m.text}</div>
              ${m.ar ? `<div class="b-ar ar ar-hint">${m.ar}</div>` : ""}
            </div>
          </div>
        `).join("");
      box.scrollTop = box.scrollHeight;
      box.querySelectorAll("[data-bsay]").forEach(btn => {
        btn.onclick = () => {
          const m = messages[Number(btn.dataset.bsay)];
          U.speakFR(m.text, { persona: m.speaker, pitch: m.speaker === "nada" ? 1.15 : 0.92, rate: 0.9 });
        };
      });
    };

    const partnerSpeak = (line, onDone) => {
      speakingWho = line.speaker;
      addBubble(line.speaker, line.text, line.ar);
      appendChatUI();
      U.speakFR(line.text, {
        persona: line.speaker,
        pitch: line.speaker === "nada" ? 1.15 : 0.92,
        rate: 0.9,
        onEnd: () => {
          speakingWho = null;
          appendChatUI();
          if (onDone) onDone();
        }
      });
    };

    const startMode = (m) => {
      stopActiveAudio();
      autoPlaying = false;
      mode = m;
      messages = [];
      step = 0;
      lastFeedback = "";
      freeState = { step: 0, pickedAct: D.oralActivities[0] };
      draw();

      if (m === "watch") {
        playWatchNext();
      } else if (m === "nada" || m === "majd") {
        advanceRoleplay();
      } else if (m === "free") {
        partnerSpeak({
          speaker: "majd",
          text: "Salut ! On se rencontre dans le quartier. Est-ce que tu aimes faire du sport ?",
          ar: "أهلاً! نلتقي في الحي. هل تحب ممارسة الرياضة؟"
        });
      }
    };

    const playWatchNext = () => {
      if (mode !== "watch" || step >= D.dialogueNadaMajd.length) {
        autoPlaying = false;
        return;
      }
      autoPlaying = true;
      const line = D.dialogueNadaMajd[step++];
      partnerSpeak(line, () => {
        if (autoPlaying && mode === "watch") {
          setTimeout(playWatchNext, 550);
        }
      });
    };

    const advanceRoleplay = () => {
      const userRole = mode;
      if (step >= D.dialogueNadaMajd.length) {
        U.playCelebration();
        award(20, "oral_dialogue", "Dialogue complet réussi ! +20 ⭐");
        lastFeedback = `<div class="feedback-box ok">🎉 Bravo ! Tu as joué tout le dialogue comme une vraie personne !<span class="ar ar-hint">أحسنت! لقد أتممت الحوار كاملاً!</span></div>`;
        drawDock();
        return;
      }
      const line = D.dialogueNadaMajd[step];
      if (line.speaker !== userRole) {
        step++;
        partnerSpeak(line, () => {
          advanceRoleplay();
        });
      } else {
        drawDock();
      }
    };

    const submitUserTurn = (spokenText, isVoice = false) => {
      if (mode === "free") {
        handleFreeTurn(spokenText);
        return;
      }
      const expected = D.dialogueNadaMajd[step];
      if (!expected) return;
      const match = U.speechMatchScore(spokenText, expected.text);
      addBubble(expected.speaker, isVoice ? spokenText : expected.text, expected.ar);
      if (isVoice) {
        if (match >= 60) {
          U.playCorrect();
          lastFeedback = `<div class="feedback-box ok">🎤 Super prononciation ! (${match}% de correspondance) — « ${expected.text} »</div>`;
        } else {
          U.playClick();
          lastFeedback = `<div class="feedback-box warn">🎤 Bien essayé (${match}%) ! Phrase modèle : « ${expected.text} ». On continue !</div>`;
        }
      } else {
        U.playCorrect();
        lastFeedback = "";
      }
      step++;
      appendChatUI();
      setTimeout(advanceRoleplay, 450);
    };

    const handleFreeTurn = (replyText) => {
      addBubble("nada", replyText, "");
      appendChatUI();
      U.playCorrect();
      const lower = U.normalizeFR(replyText);

      if (freeState.step === 0) {
        freeState.step = 1;
        const likes = lower.includes("oui") || (lower.includes("j'aime") && !lower.includes("n'aime pas"));
        partnerSpeak({
          speaker: "majd",
          text: likes ? "Ah super ! Pourquoi tu aimes faire du sport ?" : "D'accord ! Pourquoi tu n'aimes pas faire du sport ?",
          ar: likes ? "رائع! لماذا تحب ممارسة الرياضة؟" : "حسناً! لماذا لا تحب ممارسة الرياضة؟"
        }, () => drawDock());
      } else if (freeState.step === 1) {
        freeState.step = 2;
        const nextAct = freeState.pickedAct || D.oralActivities[2];
        partnerSpeak({
          speaker: "majd",
          text: `Je comprends ! Et maintenant, ${nextAct.questionFr}`,
          ar: `أفهم! والآن، هل تحب ${nextAct.labelAr}؟`
        }, () => drawDock());
      } else if (freeState.step === 2) {
        freeState.step = 3;
        const likes2 = lower.includes("oui") || (lower.includes("j'aime") && !lower.includes("n'aime pas"));
        const act = freeState.pickedAct || D.oralActivities[2];
        partnerSpeak({
          speaker: "majd",
          text: likes2
            ? `Pourquoi tu aimes ${act.labelFr} ?`
            : `Pourquoi tu n'aimes pas ${act.labelFr} ?`,
          ar: likes2 ? `لماذا تحب ${act.labelAr}؟` : `لماذا لا تحب ${act.labelAr}؟`
        }, () => drawDock());
      } else {
        freeState.step = 4;
        partnerSpeak({
          speaker: "majd",
          text: "Merci pour cette super discussion ! Tu parles très bien français. À bientôt !",
          ar: "شكراً على هذا الحوار الرائع! أنت تتحدث الفرنسية بشكل ممتاز. إلى اللقاء!"
        }, () => {
          U.playCelebration();
          award(20, "oral_dialogue", "Super dialogue libre ! +20 ⭐");
          drawDock();
        });
      }
      drawDock();
    };

    const drawDock = () => {
      const dock = container.querySelector("#speakerDock");
      if (!dock) return;

      if (mode === "watch") {
        dock.innerHTML = `
          <div class="row-between">
            <div>
              <strong>👀 Écoute &amp; Observe le dialogue officiel (Séance 4)</strong>
              <p class="text-muted" style="margin:2px 0 0;font-size:0.86rem;">Puis choisis « Je joue Nada » ou « Je joue Majd » pour parler à ton tour !</p>
            </div>
            <div class="flex-wrap">
              <button class="btn btn-coral btn-sm" id="btnReplayWatch">↺ Rejouer le dialogue</button>
            </div>
          </div>
        `;
        dock.querySelector("#btnReplayWatch").onclick = () => startMode("watch");
        return;
      }

      if (mode === "nada" || mode === "majd") {
        const expected = D.dialogueNadaMajd[step];
        if (!expected) {
          dock.innerHTML = `${lastFeedback}<div class="mt-2"><button class="btn btn-coral" id="btnAgainRole">↺ Rejouer le dialogue</button></div>`;
          dock.querySelector("#btnAgainRole").onclick = () => startMode(mode);
          return;
        }
        if (expected.speaker !== mode) {
          dock.innerHTML = `<div><em>${expected.speaker === "nada" ? "Nada" : "Majd"} est en train de te parler...</em> 🔊</div>`;
          return;
        }
        dock.innerHTML = `
          ${lastFeedback}
          <div class="dock-row mt-1">
            <button class="mic-btn" id="btnMicTurn" title="Parler au microphone">🎤</button>
            <div style="flex:1;">
              <div class="badge coral mb-1">À ton tour de parler (${mode === "nada" ? "Nada" : "Majd"}) !</div>
              <div style="font-size:1.12rem;font-weight:800;">« ${expected.text} »</div>
              <div class="ar ar-hint" style="color:#0F766E;font-size:0.9rem;">${expected.ar}</div>
              <div id="liveMicText" class="text-muted" style="font-size:0.85rem;margin-top:4px;"></div>
            </div>
          </div>
          <div class="flex-wrap mt-2">
            <button class="audio-btn" id="btnHearModel">🔊 Écouter un modèle</button>
            <button class="btn btn-coral btn-sm" id="btnSendQuick">✓ Dire cette réplique</button>
          </div>
        `;
        dock.querySelector("#btnHearModel").onclick = () => U.speakFR(expected.text, { persona: mode, rate: 0.86 });
        dock.querySelector("#btnSendQuick").onclick = () => submitUserTurn(expected.text, false);
        const micBtn = dock.querySelector("#btnMicTurn");
        micBtn.onclick = () => {
          if (!U.supportsSpeechRecognition()) {
            showToast("Micro non supporté ici : clique sur « Dire cette réplique ».");
            return;
          }
          if (activeRec) { activeRec.stop(); return; }
          micBtn.classList.add("recording");
          const live = dock.querySelector("#liveMicText");
          live.textContent = "🎙️ Je t'écoute... parle en français !";
          activeRec = U.listenFR({
            onResult: (txt) => { live.textContent = "Tu dis : " + txt; },
            onError: () => {
              micBtn.classList.remove("recording");
              live.textContent = "⚠️ Micro indisponible. Utilise le bouton « Dire cette réplique ».";
              activeRec = null;
            },
            onEnd: (finalTxt) => {
              micBtn.classList.remove("recording");
              activeRec = null;
              if (finalTxt) submitUserTurn(finalTxt, true);
              else live.textContent = "Je n'ai rien entendu. Réessaie ou clique sur « Dire cette réplique ».";
            }
          });
        };
        return;
      }

      // Free branching roleplay!
      if (freeState.step >= 4) {
        dock.innerHTML = `<div class="feedback-box ok">🎉 Discussion terminée ! Tu peux recommencer avec une autre activité.</div><button class="btn btn-coral mt-2" id="btnRestartFree">↺ Nouvelle conversation</button>`;
        dock.querySelector("#btnRestartFree").onclick = () => startMode("free");
        return;
      }
      const act = freeState.pickedAct;
      const quickOptions = freeState.step === 0
        ? [
            "Oui, j'aime faire du sport.",
            "Non, je n'aime pas faire du sport."
          ]
        : freeState.step === 1
          ? [
              "Parce que c'est bon pour la santé.",
              "Parce que c'est amusant avec mes amis.",
              "Parce que ça fatigue trop."
            ]
          : freeState.step === 2
            ? [
                `Oui, j'aime ${act.labelFr}.`,
                `Non, je n'aime pas ${act.labelFr}.`
              ]
            : [
                `Parce que ${act.whyPos}.`,
                `Parce que ${act.whyNeg}.`
              ];

      dock.innerHTML = `
        <div class="row-between mb-1">
          <span class="badge coral">Dialogue libre · Étape ${freeState.step + 1}/4</span>
          ${freeState.step <= 1 ? `
            <select class="gap-select" id="freeActSelect">
              ${D.oralActivities.map((a, i) => `<option value="${i}" ${a.id === act.id ? "selected" : ""}>Prochaine question : ${a.labelFr}</option>`).join("")}
            </select>` : ""}
        </div>
        <div class="dock-row">
          <button class="mic-btn" id="btnFreeMic" title="Répondre au micro">🎤</button>
          <div style="flex:1;">
            <strong style="font-size:0.95rem;">Réponds avec ta voix au micro OU choisis une réponse :</strong>
            <div class="option-pills mt-1">
              ${quickOptions.map(q => `<button class="option-pill" data-freepick="${U.escapeHtml(q)}">${q}</button>`).join("")}
            </div>
            <div class="flex-wrap mt-1">
              <input type="text" class="inline-input" style="flex:1;text-align:left;" id="freeInput" placeholder="Ou écris ta propre réponse..." />
              <button class="btn btn-coral btn-sm" id="btnFreeSend">Envoyer ➤</button>
            </div>
            <div id="freeLive" class="text-muted" style="font-size:0.84rem;margin-top:4px;"></div>
          </div>
        </div>
      `;
      const sel = dock.querySelector("#freeActSelect");
      if (sel) sel.onchange = () => { freeState.pickedAct = D.oralActivities[Number(sel.value)]; };
      dock.querySelectorAll("[data-freepick]").forEach(btn => {
        btn.onclick = () => submitUserTurn(btn.dataset.freepick, false);
      });
      dock.querySelector("#btnFreeSend").onclick = () => {
        const v = dock.querySelector("#freeInput").value.trim();
        if (v) submitUserTurn(v, false);
      };
      const fMic = dock.querySelector("#btnFreeMic");
      fMic.onclick = () => {
        if (!U.supportsSpeechRecognition()) {
          showToast("Micro non supporté sur ce navigateur. Choisis ou écris ta réponse !");
          return;
        }
        if (activeRec) { activeRec.stop(); return; }
        fMic.classList.add("recording");
        dock.querySelector("#freeLive").textContent = "🎙️ Je t'écoute...";
        activeRec = U.listenFR({
          onResult: (t) => { dock.querySelector("#freeLive").textContent = "Tu dis : " + t; },
          onError: () => { fMic.classList.remove("recording"); activeRec = null; },
          onEnd: (t) => { fMic.classList.remove("recording"); activeRec = null; if (t) submitUserTurn(t, true); }
        });
      };
    };

    const draw = () => {
      container.innerHTML = `
        <div class="flex-wrap mb-2">
          <button class="btn btn-sm ${mode === "watch" ? "btn-coral" : "btn-soft"}" data-m="watch">👀 Écouter Nada &amp; Majd</button>
          <button class="btn btn-sm ${mode === "nada" ? "btn-coral" : "btn-soft"}" data-m="nada">👧 Je joue Nada</button>
          <button class="btn btn-sm ${mode === "majd" ? "btn-coral" : "btn-soft"}" data-m="majd">👦 Je joue Majd</button>
          <button class="btn btn-sm ${mode === "free" ? "btn-coral" : "btn-soft"}" data-m="free">🌟 Dialogue libre dans le quartier</button>
        </div>

        <div class="dialogue-arena">
          <div>
            <div class="chat-box" id="chatBox"></div>
            <div class="speaker-dock" id="speakerDock"></div>
          </div>
          <aside class="partner-card">
            <img class="scene-duo" src="assets/images/duo-dialogue-stand.png" alt="Nada et Majd discutent" />
            <h3 style="margin:4px 0;">Nada &amp; Majd</h3>
            <p class="ar ar-hint" style="color:#0F766E;margin:0 0 8px;font-size:0.9rem;">اضغط على الميكروفون وتحدث كما لو كنت مع صديقك!</p>
            <div class="text-muted" style="font-size:0.84rem;text-align:left;background:var(--surface-2);padding:10px;border-radius:12px;">
              <strong>Expressions clés :</strong>
              <ul style="margin:6px 0 0;padding-left:18px;">
                <li>Est-ce que tu aimes ... ?</li>
                <li>Oui, j'aime ... / Non, je n'aime pas ...</li>
                <li>Pourquoi ... ?</li>
                <li>Parce que ...</li>
              </ul>
            </div>
          </aside>
        </div>
      `;
      container.querySelectorAll("[data-m]").forEach(btn => {
        btn.onclick = () => startMode(btn.dataset.m);
      });
      appendChatUI();
      drawDock();
    };

    draw();
  }

  function renderOralActs(container) {
    let selIdx = 0;
    const draw = () => {
      const a = D.oralActivities[selIdx];
      container.innerHTML = `
        <div class="card">
          <h2 style="margin:0 0 4px;">Actes de parole : Exprimer son opinion et expliquer un choix</h2>
          <p class="ar ar-hint text-muted" style="margin:0 0 14px;">اختر صورة للتدرّب على السؤال والجواب (المرحلة 2 و 3)</p>
          <div class="activity-grid">
            ${D.oralActivities.map((item, i) => `
              <div class="activity-card ${i === selIdx ? "active" : ""}" data-act="${i}">
                <img src="${item.img}" alt="${item.labelFr}" />
                <strong>${item.labelFr}</strong>
                <div class="ar ar-hint" style="font-size:0.8rem;color:#0F766E;">${item.labelAr}</div>
              </div>
            `).join("")}
          </div>

          <div class="machine-row mt-3">
            <div class="q-card" style="margin:0;border-color:var(--indigo-border);background:var(--indigo-bg);">
              <span class="badge indigo">Question 1 (Séance 2)</span>
              <p style="font-size:1.1rem;font-weight:800;margin:6px 0;">${a.questionFr}</p>
              <button class="audio-btn" data-actsay="${U.escapeHtml(a.questionFr)}">🔊 Écouter</button>
              <hr class="divider" />
              <span class="badge emerald">Question 2 (Séance 3)</span>
              <p style="font-size:1.05rem;font-weight:800;margin:6px 0;">Pourquoi tu aimes / n'aimes pas ${a.labelFr} ?</p>
              <button class="audio-btn" data-actsay="${U.escapeHtml("Pourquoi tu aimes " + a.labelFr + " ?")}">🔊 Écouter</button>
            </div>
            <div class="machine-connector">→</div>
            <div class="q-card" style="margin:0;border-color:var(--ok);background:#F0FDF4;">
              <span class="badge ok">👍 Réponse positive</span>
              <p style="font-weight:800;margin:6px 0 4px;">Oui, j'aime ${a.labelFr} <strong>parce que</strong> ${a.whyPos}.</p>
              <p class="ar ar-hint" style="color:#166534;font-size:0.86rem;margin:0 0 6px;">نعم، أحب ${a.labelAr} ${a.whyPosAr}.</p>
              <button class="audio-btn" data-actsay="${U.escapeHtml("Oui, j'aime " + a.labelFr + " parce que " + a.whyPos + ".")}">🔊</button>
              <hr class="divider" />
              <span class="badge coral">👎 Réponse négative</span>
              <p style="font-weight:800;margin:6px 0 4px;">Non, je n'aime pas ${a.labelFr} <strong>parce que</strong> ${a.whyNeg}.</p>
              <p class="ar ar-hint" style="color:#991B1B;font-size:0.86rem;margin:0 0 6px;">لا، لا أحب ${a.labelAr} ${a.whyNegAr}.</p>
              <button class="audio-btn" data-actsay="${U.escapeHtml("Non, je n'aime pas " + a.labelFr + " parce que " + a.whyNeg + ".")}">🔊</button>
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll("[data-act]").forEach(c => {
        c.onclick = () => { U.playClick(); selIdx = Number(c.dataset.act); draw(); };
      });
      container.querySelectorAll("[data-actsay]").forEach(b => {
        b.onclick = () => U.speakFR(b.dataset.actsay, { rate: 0.9 });
      });
    };
    draw();
  }

  function renderOralSpeech(container) {
    let transcript = "";
    container.innerHTML = `
      <div class="card">
        <div class="row-between mb-2">
          <div>
            <h2 style="margin:0;">🎙️ Studio de prise de parole (Séance 5)</h2>
            <p class="ar ar-hint text-muted" style="margin:2px 0 0;">تحدّث عمّا تحب وعمّا لا تحب بعد المدرسة مع ذكر السبب!</p>
          </div>
          <img src="assets/images/duo-dialogue-desk.png" alt="Élèves" style="width:110px;border-radius:14px;" />
        </div>

        <div class="q-card" style="background:var(--amber-bg);border-color:var(--amber-border);">
          <strong>Étape 1 · Situation :</strong> Parle de ce que tu aimes faire et de ce que tu n'aimes pas faire après l'école, et dis pourquoi.
          <div style="margin-top:8px;font-weight:800;">
            Modèle : <em>J'aime faire [activité] <u>parce que</u> [cause]. Je n'aime pas faire [activité] <u>parce que</u> [cause].</em>
          </div>
        </div>

        <div class="dock-row mt-2">
          <button class="mic-btn" id="spMic" title="Parler">🎤</button>
          <div style="flex:1;">
            <strong>Étape 2 &amp; 3 · Clique sur le micro et parle !</strong>
            <textarea class="writing-area mt-1" id="spText" style="min-height:95px;" placeholder="Ton discours apparaîtra ici (tu peux aussi écrire directement)..."></textarea>
          </div>
        </div>

        <div class="flex-wrap mt-2">
          <button class="btn btn-coral" id="spCheck">✓ Vérifier ma prise de parole</button>
          <button class="audio-btn" id="spListen">🔊 Réécouter mon texte</button>
        </div>
        <div id="spFb"></div>
      </div>
    `;

    const ta = container.querySelector("#spText");
    const mic = container.querySelector("#spMic");
    mic.onclick = () => {
      if (!U.supportsSpeechRecognition()) {
        showToast("Micro non supporté ici : écris ce que tu veux dire puis clique sur « Réécouter » !");
        return;
      }
      if (activeRec) { activeRec.stop(); return; }
      mic.classList.add("recording");
      activeRec = U.listenFR({
        onResult: (t) => { ta.value = (transcript ? transcript + " " : "") + t; },
        onError: () => { mic.classList.remove("recording"); activeRec = null; },
        onEnd: (t) => { mic.classList.remove("recording"); activeRec = null; if (t) transcript = ta.value; }
      });
    };
    container.querySelector("#spListen").onclick = () => {
      const v = ta.value.trim();
      if (v) U.speakFR(v, { rate: 0.9 });
    };
    container.querySelector("#spCheck").onclick = () => {
      const res = U.analyzeParagraph(ta.value, null);
      const fb = container.querySelector("#spFb");
      if (res.score >= 60) {
        U.playCelebration();
        award(15, "oral_speech", "Super prise de parole ! +15 ⭐");
      } else {
        U.playClick();
      }
      fb.innerHTML = `
        <div class="score-meter">
          <div class="score-circle">${res.score}%</div>
          <div>
            <strong>${res.score >= 75 ? "Bravo ! Ta prise de parole est très complète !" : "Bon début ! Ajoute les éléments manquants :"}</strong>
            <div class="checklist-grid">
              ${res.checks.map(c => `<div class="check-item ${c.ok ? "ok" : c.partial ? "partial" : ""}">${c.ok ? "✅" : "⬜"} ${c.label}</div>`).join("")}
            </div>
          </div>
        </div>
      `;
    };
  }

  function renderOralRapid(container) {
    let idx = 0;
    const draw = () => {
      const q = D.rapidQuestions[idx];
      container.innerHTML = `
        <div class="card" style="text-align:center;">
          <span class="badge coral">Question en rafale ${idx + 1} / ${D.rapidQuestions.length}</span>
          <h2 style="font-size:1.8rem;margin:14px 0 6px;">${q.qFr}</h2>
          <p class="ar ar-hint" style="color:#0F766E;font-size:1.1rem;margin:0 0 14px;">${q.qAr}</p>
          <div class="flex-wrap" style="justify-content:center;">
            <button class="audio-btn" id="rqPlay">🔊 Écouter la question</button>
            <button class="btn btn-coral btn-sm" id="rqMic">🎤 Répondre au micro</button>
            <button class="btn btn-soft btn-sm" id="rqHint">💡 Voir un exemple</button>
          </div>
          <div id="rqLive" class="mt-2" style="font-weight:700;color:var(--indigo);min-height:24px;"></div>
          <div id="rqSample"></div>
          <div class="flex-wrap mt-3" style="justify-content:center;">
            <button class="btn btn-soft" id="rqPrev" ${idx === 0 ? "disabled" : ""}>← Précédente</button>
            <button class="btn btn-coral" id="rqNext">${idx + 1 === D.rapidQuestions.length ? "Terminer 🎉" : "Suivante →"}</button>
          </div>
        </div>
      `;
      setTimeout(() => U.speakFR(q.qFr, { rate: 0.96 }), 150);
      container.querySelector("#rqPlay").onclick = () => U.speakFR(q.qFr, { rate: 0.95 });
      container.querySelector("#rqHint").onclick = () => {
        container.querySelector("#rqSample").innerHTML = `<div class="feedback-box info" style="max-width:540px;margin:12px auto 0;">Exemple : « ${q.sample} »</div>`;
        U.speakFR(q.sample, { rate: 0.9 });
      };
      container.querySelector("#rqMic").onclick = () => {
        if (!U.supportsSpeechRecognition()) { showToast("Micro non supporté ici."); return; }
        const live = container.querySelector("#rqLive");
        live.textContent = "🎙️ Parle maintenant...";
        activeRec = U.listenFR({
          onResult: (t) => { live.textContent = "Tu as dit : « " + t + " »"; },
          onError: () => { live.textContent = "Micro indisponible."; activeRec = null; },
          onEnd: () => { activeRec = null; U.playCorrect(); }
        });
      };
      container.querySelector("#rqPrev").onclick = () => { idx--; draw(); };
      container.querySelector("#rqNext").onclick = () => {
        if (idx + 1 < D.rapidQuestions.length) { idx++; draw(); }
        else {
          U.playCelebration();
          award(10, "oral_rapid", "Questions en rafale terminées ! +10 ⭐");
          showToast("Bravo ! Tu as répondu aux 6 questions !");
        }
      };
    };
    draw();
  }

  // =========================================================================
  // MODULE 3 : LECTURE & COMPRÉHENSION PROGRESSIVE
  // =========================================================================
  function decorateGlossary(text, clueToHighlight = "") {
    const keys = Object.keys(D.readingText.glossary).sort((a, b) => b.length - a.length);
    const escKey = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const masterRx = new RegExp(`(?<![A-Za-zÀ-ÖØ-öø-ÿ])(${keys.map(escKey).join("|")})(?![A-Za-zÀ-ÖØ-öø-ÿ])`, "gi");
    const seen = new Set();

    const wrapDict = (segment) =>
      segment.replace(masterRx, (match) => {
        const key = keys.find(k => k.toLowerCase() === match.toLowerCase());
        if (!key || seen.has(key)) return match;
        seen.add(key);
        return `<span class="dict-word" data-dict="${U.escapeHtml(key)}">${match}</span>`;
      });

    let safe = U.escapeHtml(text);
    if (clueToHighlight) {
      const escClue = U.escapeHtml(clueToHighlight);
      const parts = safe.split(escClue);
      if (parts.length > 1) {
        safe = parts.map((p, idx) =>
          idx < parts.length - 1
            ? wrapDict(p) + `<mark class="clue-highlight">${wrapDict(escClue)}</mark>`
            : wrapDict(p)
        ).join("");
        return safe.replace(/\n/g, "<br/>");
      }
    }
    return wrapDict(safe).replace(/\n/g, "<br/>");
  }

  function showGlossary(wordKey, anchorEl) {
    const entry = D.readingText.glossary[wordKey];
    if (!entry) return;
    const tip = document.getElementById("glossaryTooltip");
    document.getElementById("gtWord").textContent = wordKey;
    document.getElementById("gtFr").textContent = entry.fr;
    document.getElementById("gtAr").textContent = entry.ar;
    document.getElementById("gtSpeakBtn").onclick = () => U.speakFR(wordKey, { rate: 0.85 });
    tip.classList.remove("hidden");

    const r = anchorEl.getBoundingClientRect();
    const top = Math.min(window.innerHeight - 160, Math.max(12, r.bottom + 8));
    const left = Math.min(window.innerWidth - 310, Math.max(12, r.left));
    tip.style.top = top + "px";
    tip.style.left = left + "px";
    U.speakFR(wordKey, { rate: 0.86 });
  }

  function hideGlossary() {
    document.getElementById("glossaryTooltip").classList.add("hidden");
  }

  function renderLecture(root) {
    const tab = currentSubTab.lecture || "texte";
    root.innerHTML = `
      <div class="module-header theme-emerald">
        <div class="mh-left">
          <div class="mh-icon">📖</div>
          <div>
            <h1>Lecture &amp; Compréhension</h1>
            <p class="mh-sub">Séances 2, 3, 4 &amp; 6 · Du plus simple (★) au plus complexe (★★★★)</p>
            <p class="mh-ar ar ar-hint">القراءة مع قاموس فرنسي-عربي وتمارين متدرجة من السهل إلى المركّب</p>
          </div>
        </div>
        <span class="badge emerald">Clique sur les mots soulignés !</span>
      </div>

      <div class="subtabs">
        <button class="subtab t-emerald ${tab === "texte" ? "active" : ""}" data-tab="texte">📄 Des activités après l'école (4 niveaux)</button>
        <button class="subtab t-emerald ${tab === "yassine" ? "active" : ""}" data-tab="yassine">🌳 Révision : Yassine (S6)</button>
        <button class="subtab t-emerald ${tab === "histoire" ? "active" : ""}" data-tab="histoire">👻 Firasse le fantôme (S6)</button>
      </div>

      <div id="lectureBody"></div>
    `;
    root.querySelectorAll("[data-tab]").forEach(b => {
      b.onclick = () => { stopActiveAudio(); hideGlossary(); U.playClick(); currentSubTab.lecture = b.dataset.tab; renderLecture(root); };
    });

    const body = root.querySelector("#lectureBody");
    if (tab === "texte") renderLectureMain(body);
    else if (tab === "yassine") renderLectureYassine(body);
    else if (tab === "histoire") renderFirasseStory(body);
  }

  function renderLectureMain(container) {
    let level = 1;
    let clue = "";
    let activePart = 0;

    const drawTextColumn = () => {
      const col = container.querySelector("#readingTextCol");
      if (!col) return;
      col.innerHTML = `
        <div class="text-paper">
          <div class="row-between mb-1">
            <div>
              <h2 style="margin:0;color:#065F46;">${D.readingText.title}</h2>
              <p class="ar ar-hint" style="margin:0;color:#0F766E;font-size:0.9rem;">${D.readingText.titleAr}</p>
            </div>
            <div class="flex-wrap">
              <button class="audio-btn" id="rtReadAll">🔊 Tout lire</button>
              <button class="audio-btn slow" id="rtReadSlow">🐢 Lent</button>
            </div>
          </div>
          <p class="text-muted" style="font-size:0.8rem;margin:0 0 10px;">💡 Clique sur les <span class="dict-word" style="pointer-events:none;">mots verts</span> pour voir leur explication en français et en arabe.</p>
          ${D.readingText.parts.map(p => `
            <div class="text-part ${activePart === p.id ? "active-part" : ""}" id="part-${p.id}">
              <div class="text-part-label">
                <span class="badge emerald">${p.labelFr}</span>
                <button class="audio-btn" style="padding:2px 9px;font-size:0.76rem;" data-playpart="${p.id}">🔊 Écouter</button>
              </div>
              <div>${decorateGlossary(p.text, clue)}</div>
            </div>
          `).join("")}
        </div>
      `;
      col.querySelectorAll("[data-dict]").forEach(el => {
        el.onclick = (e) => { e.stopPropagation(); showGlossary(el.dataset.dict, el); };
      });
      col.querySelectorAll("[data-playpart]").forEach(btn => {
        btn.onclick = () => {
          const pid = Number(btn.dataset.playpart);
          activePart = pid;
          drawTextColumn();
          U.speakFR(D.readingText.parts.find(x => x.id === pid).text, { rate: 0.9, onEnd: () => { activePart = 0; drawTextColumn(); } });
        };
      });
      col.querySelector("#rtReadAll").onclick = () => U.speakFR(D.readingText.parts.map(p => p.text).join(" "), { rate: 0.9 });
      col.querySelector("#rtReadSlow").onclick = () => U.speakFR(D.readingText.parts.map(p => p.text).join(" "), { rate: 0.72 });
    };

    const drawQuizColumn = () => {
      const col = container.querySelector("#readingQuizCol");
      const lv = D.readingLevels.find(x => x.level === level);
      col.innerHTML = `
        <div class="card">
          <div class="level-tabs">
            ${D.readingLevels.map(x => `
              <button class="level-pill ${x.level === level ? "active" : ""}" data-lv="${x.level}">${x.stars} Niv. ${x.level}</button>
            `).join("")}
          </div>
          <h3 style="margin:0 0 2px;">${lv.stars} ${lv.titleFr}</h3>
          <p class="ar ar-hint" style="color:#0F766E;margin:0 0 12px;font-size:0.9rem;">${lv.titleAr}</p>
          <div id="lvContent"></div>
        </div>
      `;
      col.querySelectorAll("[data-lv]").forEach(btn => {
        btn.onclick = () => { U.playClick(); level = Number(btn.dataset.lv); clue = ""; drawTextColumn(); drawQuizColumn(); };
      });

      const content = col.querySelector("#lvContent");

      if (level === 1) {
        let done = new Set();
        content.innerHTML = lv.items.map((it, i) => `
          <div class="q-card">
            <p class="q-fr">${i + 1}. ${it.qFr}</p>
            <p class="q-ar ar ar-hint">${it.qAr}</p>
            <div class="flex-wrap">
              ${it.type === "tf"
                ? `<button class="option-pill" data-l1="${i}" data-v="true">✅ Vrai</button><button class="option-pill" data-l1="${i}" data-v="false">❌ Faux</button>`
                : it.options.map(o => `<button class="option-pill" data-l1="${i}" data-v="${o}">${o}</button>`).join("")}
              <button class="btn btn-soft btn-sm" data-clue="${U.escapeHtml(it.clue)}">🔍 Indice</button>
            </div>
            <div id="l1fb-${i}"></div>
          </div>
        `).join("");
        content.querySelectorAll("[data-l1]").forEach(b => {
          b.onclick = () => {
            const i = Number(b.dataset.l1);
            const it = lv.items[i];
            const ok = it.type === "tf" ? String(it.answer) === b.dataset.v : it.answer === b.dataset.v;
            const fb = content.querySelector(`#l1fb-${i}`);
            if (ok) {
              b.classList.add("correct"); U.playCorrect(); done.add(i);
              fb.innerHTML = `<div class="feedback-box ok">✅ Exact !</div>`;
              if (done.size === lv.items.length) { U.playCelebration(); award(10, "lecture_l1", "Niveau 1 validé ! +10 ⭐"); }
            } else {
              b.classList.add("wrong"); U.playWrong();
              fb.innerHTML = `<div class="feedback-box err">Pas tout à fait ! Clique sur « Indice » pour vérifier dans le texte.</div>`;
            }
          };
        });
      } else if (level === 2) {
        let done = new Set();
        content.innerHTML = lv.items.map((it, i) => `
          <div class="q-card">
            <p class="q-fr">${i + 1}. ${it.qFr}</p>
            <p class="q-ar ar ar-hint">${it.qAr}</p>
            <div style="display:flex;flex-direction:column;gap:7px;">
              ${it.options.map((o, oi) => `<button class="option-pill" style="text-align:left;border-radius:14px;" data-l2="${i}" data-oi="${oi}">${oi + 1}. ${o}</button>`).join("")}
            </div>
            <div class="mt-1"><button class="btn btn-soft btn-sm" data-clue="${U.escapeHtml(it.clue)}">🔍 Voir l'indice dans le texte</button></div>
            <div id="l2fb-${i}"></div>
          </div>
        `).join("");
        content.querySelectorAll("[data-l2]").forEach(b => {
          b.onclick = () => {
            const i = Number(b.dataset.l2);
            const oi = Number(b.dataset.oi);
            const it = lv.items[i];
            const fb = content.querySelector(`#l2fb-${i}`);
            if (oi === it.answer) {
              b.classList.add("correct"); U.playCorrect(); done.add(i);
              fb.innerHTML = `<div class="feedback-box ok">✅ Excellente réponse !</div>`;
              if (done.size === lv.items.length) { U.playCelebration(); award(15, "lecture_l2", "Niveau 2 validé ! +15 ⭐"); }
            } else {
              b.classList.add("wrong"); U.playWrong();
              fb.innerHTML = `<div class="feedback-box err">Essaie encore ! Utilise le bouton « Indice ».</div>`;
            }
          };
        });
      } else if (level === 3) {
        let done = new Set();
        content.innerHTML = lv.items.map((it, i) => `
          <div class="q-card">
            <p class="q-fr">${i + 1}. ${it.qFr}</p>
            <p class="q-ar ar ar-hint">${it.qAr}</p>
            <textarea class="writing-area" style="min-height:66px;font-size:0.95rem;" id="l3in-${i}" placeholder="Écris ta réponse en français..."></textarea>
            <div class="flex-wrap mt-1">
              <button class="btn btn-emerald btn-sm" data-l3chk="${i}">Vérifier</button>
              <button class="btn btn-soft btn-sm" data-clue="${U.escapeHtml(it.clue)}">🔍 Indice dans le texte</button>
              <button class="btn btn-soft btn-sm" data-l3sol="${i}">💡 Réponse modèle</button>
            </div>
            <div id="l3fb-${i}"></div>
          </div>
        `).join("");
        content.querySelectorAll("[data-l3chk]").forEach(b => {
          b.onclick = () => {
            const i = Number(b.dataset.l3chk);
            const it = lv.items[i];
            const val = U.normalizeFR(content.querySelector(`#l3in-${i}`).value);
            const hits = it.keywords.filter(k => val.includes(U.normalizeFR(k))).length;
            const fb = content.querySelector(`#l3fb-${i}`);
            if (hits >= 1) {
              U.playCorrect(); done.add(i);
              fb.innerHTML = `<div class="feedback-box ok">✅ Très bien ! Réponse modèle : <em>${it.model}</em></div>`;
              if (done.size >= 3) award(15, "lecture_l3", "Niveau 3 validé ! +15 ⭐");
            } else {
              U.playWrong();
              fb.innerHTML = `<div class="feedback-box warn">💡 Cherche les mots-clés dans le texte (clique sur « Indice »).</div>`;
            }
          };
        });
        content.querySelectorAll("[data-l3sol]").forEach(b => {
          b.onclick = () => {
            const i = Number(b.dataset.l3sol);
            const it = lv.items[i];
            content.querySelector(`#l3fb-${i}`).innerHTML = `<div class="feedback-box info"><strong>Réponse modèle :</strong> ${it.model}</div>`;
            U.speakFR(it.model, { rate: 0.9 });
          };
        });
      } else {
        const g = lv.summaryGaps;
        const tpl = g.template.replace(/\{(\d+)\}/g, (_, n) => `
          <select class="gap-select" id="sum-gap-${n}">
            <option value="">...</option>
            ${g.wordBank.map(w => `<option value="${w}">${w}</option>`).join("")}
          </select>
        `);
        content.innerHTML = `
          <div class="q-card">
            <span class="badge emerald">1. Complète le résumé du texte</span>
            <p style="line-height:2.1;font-weight:700;margin-top:8px;">${tpl}</p>
            <button class="btn btn-emerald btn-sm" id="btnCheckSummary">Vérifier le résumé</button>
            <div id="sumFb"></div>
          </div>
          <div class="q-card">
            <span class="badge purple">2. Donne ton opinion personnelle (Séance 4)</span>
            <p class="q-fr mt-1">${lv.personalPromptFr}</p>
            <p class="q-ar ar ar-hint">${lv.personalPromptAr}</p>
            <textarea class="writing-area" style="min-height:86px;" id="persText" placeholder="Oui, j'aime... parce que... / Non, je n'aime pas... parce que..."></textarea>
            <button class="btn btn-purple btn-sm mt-1" id="btnCheckPers">Corriger mon opinion</button>
            <div id="persFb"></div>
          </div>
        `;
        content.querySelector("#btnCheckSummary").onclick = () => {
          let okCount = 0;
          g.answers.forEach((ans, i) => {
            const sel = content.querySelector(`#sum-gap-${i}`);
            if (sel.value === ans) { okCount++; sel.style.borderColor = "#10B981"; sel.style.background = "#DCFCE7"; }
            else { sel.style.borderColor = "#EF4444"; sel.style.background = "#FEE2E2"; }
          });
          const fb = content.querySelector("#sumFb");
          if (okCount === g.answers.length) {
            U.playCelebration();
            award(20, "lecture_l4", "Bravo ! Niveau 4 réussi ! +20 ⭐");
            fb.innerHTML = `<div class="feedback-box ok">✅ Parfait (${okCount}/${g.answers.length}) ! Tu as très bien compris tout le texte.</div>`;
          } else {
            U.playWrong();
            fb.innerHTML = `<div class="feedback-box warn">${okCount} / ${g.answers.length} corrects. Corrige les cases en rouge !</div>`;
          }
        };
        content.querySelector("#btnCheckPers").onclick = () => {
          const val = content.querySelector("#persText").value.trim();
          const hasPQ = /parce\s+qu/i.test(val);
          const fb = content.querySelector("#persFb");
          if (val.length >= 12 && hasPQ) {
            U.playCorrect();
            fb.innerHTML = `<div class="feedback-box ok">✅ Super opinion ! Tu as bien justifié ton choix avec « parce que ».</div>`;
          } else {
            U.playClick();
            fb.innerHTML = `<div class="feedback-box info">💡 Pense à utiliser <strong>parce que</strong> pour expliquer ton avis !</div>`;
          }
        };
      }

      content.querySelectorAll("[data-clue]").forEach(btn => {
        btn.onclick = () => {
          clue = btn.dataset.clue;
          U.playClick();
          drawTextColumn();
          showToast("Indice surligné en jaune dans le texte !");
        };
      });
    };

    container.innerHTML = `<div class="reading-layout"><div id="readingTextCol"></div><div id="readingQuizCol"></div></div>`;
    drawTextColumn();
    drawQuizColumn();
  }

  function renderLectureYassine(container) {
    const yt = D.yassineText;
    container.innerHTML = `
      <div class="card">
        <div class="row-between mb-2">
          <h2 style="margin:0;">${yt.title}</h2>
          <button class="audio-btn" id="yPlay">🔊 Écouter</button>
        </div>
        <div class="text-paper" style="font-size:1.1rem;line-height:1.85;margin-bottom:16px;">${yt.text}</div>
        ${yt.questions.map((q, i) => `
          <div class="q-card">
            <p class="q-fr">${i + 1}. ${q.qFr}</p>
            <p class="q-ar ar ar-hint">${q.qAr}</p>
            <div class="option-pills">
              ${q.options.map((o, oi) => `<button class="option-pill" data-yq="${i}" data-oi="${oi}">${o}</button>`).join("")}
            </div>
            <div id="yfb-${i}"></div>
          </div>
        `).join("")}
      </div>
    `;
    container.querySelector("#yPlay").onclick = () => U.speakFR(yt.text, { rate: 0.9 });
    container.querySelectorAll("[data-yq]").forEach(b => {
      b.onclick = () => {
        const i = Number(b.dataset.yq);
        const oi = Number(b.dataset.oi);
        const q = yt.questions[i];
        const fb = container.querySelector(`#yfb-${i}`);
        if (oi === q.answer) {
          b.classList.add("correct"); U.playCorrect();
          fb.innerHTML = `<div class="feedback-box ok">✅ Exact ! ${q.model}</div>`;
        } else {
          b.classList.add("wrong"); U.playWrong();
          fb.innerHTML = `<div class="feedback-box err">Réessaie ! Relis la phrase dans le paragraphe.</div>`;
        }
      };
    });
  }

  function renderFirasseStory(container) {
    const st = D.firasseStory;
    let p = 0;
    let answeredRight = false;

    const draw = () => {
      const pg = st.pages[p];
      const imgSrc = (answeredRight && pg.question && pg.question.revealImg) ? pg.question.revealImg : pg.img;
      container.innerHTML = `
        <div class="card">
          <div class="row-between mb-2">
            <div>
              <h2 style="margin:0;">👻 ${st.title}</h2>
              <p class="ar ar-hint text-muted" style="margin:0;font-size:0.9rem;">${st.subtitleFr} · ${st.subtitleAr}</p>
            </div>
            <span class="badge amber">Page ${p + 1} / ${st.pages.length}</span>
          </div>
          <div class="story-frame">
            <div class="story-img-wrap">
              <img src="${imgSrc}" alt="Page ${p + 1} Firasse le fantôme" />
            </div>
            <div>
              <p style="font-size:1.15rem;font-weight:800;margin:0 0 6px;">${pg.captionFr}</p>
              <p class="ar ar-hint" style="color:#0F766E;margin:0 0 12px;">${pg.captionAr}</p>
              <button class="audio-btn mb-2" id="stSay">🔊 Écouter</button>

              ${pg.question ? `
                <div class="q-card">
                  <p class="q-fr">❓ ${pg.question.qFr}</p>
                  <p class="q-ar ar ar-hint">${pg.question.qAr}</p>
                  <div style="display:flex;flex-direction:column;gap:7px;">
                    ${pg.question.options.map((o, i) => `<button class="option-pill" style="text-align:left;border-radius:14px;" data-stopt="${i}">${o}</button>`).join("")}
                  </div>
                  <div id="stFb"></div>
                </div>
              ` : `
                <div class="feedback-box ok">🎉 Bravo ! Tu as terminé l'épisode 1 de Firasse le fantôme !</div>
              `}

              <div class="flex-wrap mt-2">
                <button class="btn btn-soft" id="stPrev" ${p === 0 ? "disabled" : ""}>← Page précédente</button>
                <button class="btn btn-emerald" id="stNext" ${p === st.pages.length - 1 ? "disabled" : ""}>Page suivante →</button>
              </div>
            </div>
          </div>
        </div>
      `;
      container.querySelector("#stSay").onclick = () => U.speakFR(pg.captionFr + (pg.question ? " " + pg.question.qFr : ""), { rate: 0.9 });
      container.querySelectorAll("[data-stopt]").forEach(btn => {
        btn.onclick = () => {
          const ok = Number(btn.dataset.stopt) === pg.question.answer;
          const fb = container.querySelector("#stFb");
          if (ok) {
            answeredRight = true;
            U.playCorrect();
            if (pg.question.revealImg) container.querySelector(".story-img-wrap img").src = pg.question.revealImg;
            btn.classList.add("correct");
            fb.innerHTML = `<div class="feedback-box ok">✅ Exact ! Regarde la page illustrée de l'histoire.</div>`;
            if (p === st.pages.length - 2) award(15, "lecture_story", "Histoire Firasse réussie ! +15 ⭐");
          } else {
            btn.classList.add("wrong"); U.playWrong();
            fb.innerHTML = `<div class="feedback-box err">Essaie une autre réponse !</div>`;
          }
        };
      });
      container.querySelector("#stPrev").onclick = () => { p--; answeredRight = false; draw(); };
      container.querySelector("#stNext").onclick = () => { p++; answeredRight = false; draw(); };
    };
    draw();
  }

  // =========================================================================
  // MODULE 4 : OUTILS DE LANGUE (RÈGLES, SCHÉMAS & FRANÇAIS POUR LES SCIENCES)
  // =========================================================================
  function renderLangue(root) {
    const tab = currentSubTab.langue || "aimer";
    root.innerHTML = `
      <div class="module-header theme-indigo">
        <div class="mh-left">
          <div class="mh-icon">⚙️</div>
          <div>
            <h1>Outils de langue &amp; Schémas</h1>
            <p class="mh-sub">Séances 2, 3 &amp; 4 · Règles claires, schémas visuels et exercices interactifs</p>
            <p class="mh-ar ar ar-hint">شرح واضح لكل قاعدة مع خطاطات، صور وأمثلة تفاعلية</p>
          </div>
        </div>
      </div>

      <div class="subtabs">
        <button class="subtab t-indigo ${tab === "aimer" ? "active" : ""}" data-tab="aimer">1️⃣ Verbe « aimer » au présent</button>
        <button class="subtab t-indigo ${tab === "parceque" ? "active" : ""}" data-tab="parceque">2️⃣ La cause : « parce que »</button>
        <button class="subtab t-indigo ${tab === "maths" ? "active" : ""}" data-tab="maths">🧮 Français pour les sciences (S4)</button>
      </div>

      <div id="langueBody"></div>
    `;
    root.querySelectorAll("[data-tab]").forEach(b => {
      b.onclick = () => { U.playClick(); currentSubTab.langue = b.dataset.tab; renderLangue(root); };
    });

    const body = root.querySelector("#langueBody");
    if (tab === "aimer") renderLangueAimer(body);
    else if (tab === "parceque") renderLangueParceQue(body);
    else if (tab === "maths") renderLangueMaths(body);
  }

  function renderLangueAimer(container) {
    let sel = 0;
    const draw = () => {
      const c = D.conjugationAimer[sel];
      container.innerHTML = `
        <div class="rule-banner">
          <div class="row-between">
            <div>
              <span class="badge indigo">Règle · 1er groupe (Séance 2)</span>
              <h2 style="margin:6px 0 4px;">Le verbe <span style="color:var(--coral);">aimer</span> au présent</h2>
              <p style="margin:0;font-weight:700;">On garde le radical <strong style="color:#0284C7;">aim-</strong> et on ajoute les terminaisons : <strong style="color:var(--coral);">-e, -es, -e, -ons, -ez, -ent</strong>.</p>
              <p class="ar ar-hint" style="margin:4px 0 0;color:#3730A3;">نحتفظ بالجذر <strong>aim-</strong> ونضيف نهايات الحاضر. انتبه! النهايات <strong>-e, -es, -ent</strong> صامتة لا تُنطق!</p>
            </div>
            <img src="assets/images/teacher-help.png" alt="Enseignante" style="width:115px;border-radius:16px;" />
          </div>

          <div class="schema-box" style="text-align:center;">
            <svg viewBox="0 0 640 105" style="max-width:640px;width:100%;height:auto;" aria-label="Schéma du verbe aimer">
              <rect x="10" y="20" width="150" height="62" rx="16" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>
              <text x="85" y="48" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" font-weight="700" fill="#0369A1">AIMER</text>
              <text x="85" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0C4A6E">infinitif (-er)</text>

              <text x="190" y="57" text-anchor="middle" font-size="26" font-weight="800" fill="#4F46E5">→</text>

              <rect x="220" y="20" width="145" height="62" rx="16" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5"/>
              <text x="292" y="48" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="22" font-weight="700" fill="#1E40AF">aim-</text>
              <text x="292" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1E3A8A">radical (ne change pas)</text>

              <text x="392" y="57" text-anchor="middle" font-size="26" font-weight="800" fill="#E04F3E">+</text>

              <rect x="420" y="10" width="210" height="82" rx="16" fill="#FFEAE6" stroke="#E04F3E" stroke-width="2.5"/>
              <text x="525" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#991B1B">TERMINAISONS</text>
              <text x="525" y="59" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" font-weight="700" fill="#DC2626">-e · -es · -e</text>
              <text x="525" y="80" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" font-weight="700" fill="#DC2626">-ons · -ez · -ent</text>
            </svg>
          </div>

          <p class="text-muted" style="font-size:0.86rem;margin:0 0 6px;">👆 Clique sur chaque pronom pour voir la règle, l'image et écouter la prononciation :</p>
          <div class="conj-grid">
            ${D.conjugationAimer.map((item, i) => `
              <div class="conj-tile ${i === sel ? "active" : ""}" data-ci="${i}">
                <div class="conj-pronoun">${item.displayPronoun}</div>
                <div class="conj-verb"><span class="stem">${item.stem}</span><span class="end">${item.ending}</span></div>
                <div class="silent-tag">${item.silentEnding ? "🔇 muet" : "🔊 sonore"}</div>
                <div class="ar ar-hint" style="font-size:0.82rem;color:#0F766E;">${item.ar}</div>
              </div>
            `).join("")}
          </div>

          <div class="conj-detail">
            <img src="${c.img}" alt="${c.example}" />
            <div>
              <span class="badge indigo">${c.displayPronoun.endsWith("’") ? c.displayPronoun + c.stem + c.ending : c.displayPronoun + " " + c.stem + c.ending} · ${c.ar}</span>
              <h3 style="margin:6px 0 4px;">${c.example}</h3>
              <p class="ar ar-hint" style="color:#0F766E;margin:0 0 8px;">${c.exampleAr}</p>
              <p style="margin:0 0 10px;font-size:0.9rem;background:#FEF3C7;padding:7px 11px;border-radius:10px;color:#92400E;">💡 <span class="ar">${c.note}</span></p>
              <button class="audio-btn" id="cdSay">🔊 Écouter l'exemple</button>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="row-between mb-2">
            <div>
              <h2 style="margin:0;">Exercices : Ardoises &amp; Livret (p. 38)</h2>
              <p class="ar ar-hint text-muted" style="margin:2px 0 0;">أكمل الجمل بتصريف فعل <strong>aimer</strong> في الحاضر</p>
            </div>
            <button class="btn btn-indigo" id="btnCheckAimer">✓ Tout corriger</button>
          </div>
          ${D.aimerExercises.map((ex, i) => `
            <div class="q-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <div style="flex:1;min-width:240px;">
                <span class="badge" style="margin-bottom:4px;">${ex.tag}</span>
                <div style="font-size:1.06rem;font-weight:800;">
                  ${ex.before} <input type="text" class="inline-input" id="aim-in-${i}" placeholder="aime..." autocomplete="off" /> ${ex.after}
                </div>
                <div class="ar ar-hint" style="font-size:0.84rem;color:#0F766E;">${ex.ar}</div>
              </div>
              <div id="aim-fb-${i}"></div>
            </div>
          `).join("")}
          <div id="aimSummary"></div>
        </div>
      `;

      container.querySelectorAll("[data-ci]").forEach(t => {
        t.onclick = () => {
          sel = Number(t.dataset.ci);
          U.playClick();
          draw();
          U.speakFR(D.conjugationAimer[sel].full, { rate: 0.85 });
        };
      });
      container.querySelector("#cdSay").onclick = () => U.speakFR(c.example, { rate: 0.9 });

      container.querySelector("#btnCheckAimer").onclick = () => {
        let okCount = 0;
        D.aimerExercises.forEach((ex, i) => {
          const inp = container.querySelector(`#aim-in-${i}`);
          const fb = container.querySelector(`#aim-fb-${i}`);
          const val = inp.value.trim().toLowerCase();
          inp.classList.remove("ok", "err");
          if (val === ex.answer) {
            okCount++;
            inp.classList.add("ok");
            fb.innerHTML = `<span class="badge ok">✅ Correct !</span>`;
          } else {
            inp.classList.add("err");
            fb.innerHTML = `<span class="badge coral">Correction : ${ex.answer}</span>`;
          }
        });
        const sum = container.querySelector("#aimSummary");
        if (okCount === D.aimerExercises.length) {
          U.playCelebration();
          award(20, "langue_aimer", "Bravo ! Verbe aimer maîtrisé ! +20 ⭐");
          sum.innerHTML = `<div class="feedback-box ok">🏆 Score parfait : ${okCount} / ${D.aimerExercises.length} !</div>`;
        } else {
          U.playClick();
          sum.innerHTML = `<div class="feedback-box info">Score : ${okCount} / ${D.aimerExercises.length}. Regarde les corrections puis réessaie !</div>`;
        }
      };
    };
    draw();
  }

  function renderLangueParceQue(container) {
    let mIdx = 0;
    const draw = () => {
      const p = D.parceQuePairs[mIdx];
      container.innerHTML = `
        <div class="rule-banner">
          <span class="badge coral">Règle · La cause (Séance 3)</span>
          <h2 style="margin:6px 0 4px;">Exprimer la cause avec <span style="color:var(--coral);">parce que</span></h2>
          <p style="margin:0;font-weight:700;">Pour relier deux phrases et répondre à la question <strong>« Pourquoi ? »</strong>, on utilise <strong>parce que</strong> (ou <strong>parce qu'</strong> devant une voyelle : il, elle, on...).</p>
          <p class="ar ar-hint" style="margin:4px 0 0;color:#3730A3;">لربط جملتين والإجابة عن سؤال <strong>«لماذا؟» (Pourquoi ?)</strong> نستعمل <strong>parce que</strong> وتعني <strong>«لأنّ»</strong>.</p>

          <div class="schema-box" style="text-align:center;">
            <svg viewBox="0 0 680 115" style="max-width:680px;width:100%;height:auto;" aria-label="Schéma cause avec parce que">
              <rect x="10" y="20" width="210" height="72" rx="18" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>
              <text x="115" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#0369A1">ACTION / OPINION</text>
              <text x="115" y="70" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="#0C4A6E">J'aime le sport</text>

              <text x="242" y="61" text-anchor="middle" font-size="22" font-weight="800" fill="#E04F3E">→</text>

              <rect x="262" y="24" width="156" height="64" rx="32" fill="#E04F3E"/>
              <text x="340" y="54" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="19" font-weight="700" fill="#FFFFFF">parce que</text>
              <text x="340" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#FFE4E1">لأنّ (Pourquoi ?)</text>

              <text x="438" y="61" text-anchor="middle" font-size="22" font-weight="800" fill="#0D9488">→</text>

              <rect x="458" y="20" width="212" height="72" rx="18" fill="#DCFCE7" stroke="#10B981" stroke-width="2.5"/>
              <text x="564" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">CAUSE / RAISON</text>
              <text x="564" y="70" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="#14532D">c'est bon pour la santé.</text>
            </svg>
          </div>

          <h3 style="margin:12px 0 8px;">🔧 Machine interactive à relier les phrases</h3>
          <div class="flex-wrap mb-1">
            ${D.parceQuePairs.map((item, i) => `
              <button class="btn btn-sm ${i === mIdx ? "btn-indigo" : "btn-soft"}" data-pq="${i}">${item.opinion.split(" ")[0]}</button>
            `).join("")}
          </div>
          <div class="machine-row">
            <div class="machine-slot">${p.opinion}</div>
            <div class="machine-connector">parce que</div>
            <div class="machine-slot">${p.cause}</div>
          </div>
          <div class="conj-detail" style="border-color:var(--ok);background:#F0FDF4;">
            <img src="${p.img}" alt="${p.joined}" />
            <div>
              <span class="badge ok">Phrase reliée</span>
              <h3 style="margin:6px 0 4px;">${p.joined}</h3>
              <p class="ar ar-hint" style="color:#166534;margin:0 0 8px;">${p.ar}</p>
              <button class="audio-btn" id="pqSay">🔊 Écouter la phrase</button>
            </div>
          </div>
        </div>

        <div class="card">
          <h2 style="margin:0 0 4px;">Exercice : Transforme les phrases (Séance 3 &amp; Livret p. 38)</h2>
          <p class="ar ar-hint text-muted" style="margin:0 0 14px;">اختر السبب المناسب لكل جملة لتكوين جملة صحيحة باستعمال <strong>parce que</strong></p>
          ${D.parceQuePairs.slice(1).map((item, i) => `
            <div class="q-card">
              <p class="q-fr">${i + 1}. ${item.opinion} + ${item.cause}</p>
              <div class="flex-wrap mt-1">
                <input type="text" class="inline-input" style="flex:1;min-width:260px;text-align:left;" id="pq-in-${i}" placeholder="Relie les 2 phrases avec « parce que »..." />
                <button class="btn btn-indigo btn-sm" data-pqchk="${i}">Vérifier</button>
                <button class="btn btn-soft btn-sm" data-pqsol="${i}">💡 Correction</button>
              </div>
              <div id="pq-fb-${i}"></div>
            </div>
          `).join("")}
        </div>
      `;

      container.querySelectorAll("[data-pq]").forEach(b => {
        b.onclick = () => { mIdx = Number(b.dataset.pq); U.playClick(); draw(); };
      });
      container.querySelector("#pqSay").onclick = () => U.speakFR(p.joined, { rate: 0.9 });

      const exList = D.parceQuePairs.slice(1);
      const solved = new Set();
      container.querySelectorAll("[data-pqchk]").forEach(b => {
        b.onclick = () => {
          const i = Number(b.dataset.pqchk);
          const item = exList[i];
          const val = U.normalizeFR(container.querySelector(`#pq-in-${i}`).value);
          const fb = container.querySelector(`#pq-fb-${i}`);
          if (val.includes("parce que") && val.includes(U.normalizeFR(item.cause.replace(".", "")))) {
            U.playCorrect(); solved.add(i);
            fb.innerHTML = `<div class="feedback-box ok">✅ Parfait ! ${item.joined}<span class="ar ar-hint">${item.ar}</span></div>`;
            if (solved.size >= 3) award(15, "langue_parceque", "Bravo ! « parce que » maîtrisé ! +15 ⭐");
          } else {
            U.playWrong();
            fb.innerHTML = `<div class="feedback-box warn">Pense à relier les 2 phrases avec <strong>parce que</strong> (sans majuscule à « c'est »).</div>`;
          }
        };
      });
      container.querySelectorAll("[data-pqsol]").forEach(b => {
        b.onclick = () => {
          const i = Number(b.dataset.pqsol);
          const item = exList[i];
          container.querySelector(`#pq-in-${i}`).value = item.joined;
          container.querySelector(`#pq-fb-${i}`).innerHTML = `<div class="feedback-box info">${item.joined}<span class="ar ar-hint">${item.ar}</span></div>`;
          U.speakFR(item.joined, { rate: 0.9 });
        };
      });
    };
    draw();
  }

  function renderLangueMaths(container) {
    const m = D.sciencesMaths;
    const fp = m.fruitsProblem;
    const jp = m.jouetsProblem;

    const renderBarModel = (prob) => `
      <div class="bar-model">
        ${prob.bars.map(b => `
          <div class="bar-row">
            <div class="bar-label">${b.label}</div>
            <div class="bar-blocks">
              ${Array.from({ length: b.count }).map(() => `<span class="bar-unit" style="background:${b.color};">${prob.unit}</span>`).join("")}
            </div>
            <strong style="min-width:52px;text-align:right;">= ${b.count * prob.unit}</strong>
          </div>
        `).join("")}
        <div class="row-between" style="border-top:2px dashed #7DD3FC;padding-top:8px;margin-top:4px;">
          <strong>${prob.equation}</strong>
          <span class="badge ok">${prob.equationWords}</span>
        </div>
      </div>
    `;

    container.innerHTML = `
      <div class="card mb-2">
        <div class="row-between mb-1">
          <div>
            <h2 style="margin:0;">🧮 Français pour les sciences · Problème mathématique (Séance 4)</h2>
            <p class="ar ar-hint text-muted" style="margin:2px 0 0;">فهم وحل مسألة رياضية بالفرنسية مع نموذج الأشرطة التفاعلي</p>
          </div>
          <audio controls preload="none" src="assets/audio/maths-s4.wav" style="height:36px;"></audio>
        </div>
        <h3 style="margin:12px 0 8px;">Lexique bilingue (FR ↔ AR)</h3>
        <div class="flex-wrap">
          ${m.vocab.map(v => `
            <span class="badge" style="font-size:0.86rem;padding:6px 12px;background:#F0F9FF;border:1px solid #BAE6FD;color:#0C4A6E;">
              <strong>${v.fr}</strong> = ${v.val} <span class="ar ar-hint" style="color:#0F766E;margin-right:3px;">(${v.ar})</span>
            </span>
          `).join("")}
        </div>
      </div>

      <div class="card mb-2">
        <h3 style="margin:0 0 6px;">Exemple 1 : Le marchand de fruits</h3>
        <p style="font-weight:700;background:#FFF7E0;padding:12px 14px;border-radius:14px;border-left:5px solid #F59E0B;">${fp.text}</p>
        <p class="ar ar-hint" style="color:#0F766E;margin:0 0 10px;">${fp.ar}</p>
        ${renderBarModel(fp)}
        <p style="font-weight:800;color:#166534;">→ ${fp.answerSentence}</p>
        <hr class="divider" />
        <h4 style="margin:0 0 8px;">Activité : Complète avec <em>deux</em>, <em>trois</em>, <em>dix-huit</em> :</h4>
        ${fp.gaps.map((g, i) => `
          <div class="mb-1" style="font-weight:700;">
            • ${g.before}
            <select class="gap-select" id="math-g-${i}">
              <option value="">...</option>
              ${g.options.map(o => `<option value="${o}">${o}</option>`).join("")}
            </select>
            ${g.after}
          </div>
        `).join("")}
        <button class="btn btn-indigo btn-sm mt-1" id="btnCheckMathGaps">Vérifier</button>
        <div id="mathFb"></div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 6px;">Activité 2 : Le magasin de jouets</h3>
        <p style="font-weight:700;background:#EFF6FF;padding:12px 14px;border-radius:14px;border-left:5px solid #3B82F6;">${jp.text}</p>
        <p class="ar ar-hint" style="color:#0F766E;margin:0 0 10px;">${jp.ar}</p>
        ${renderBarModel(jp)}
        <div class="feedback-box ok">✅ ${jp.answerSentence}</div>
      </div>
    `;

    container.querySelector("#btnCheckMathGaps").onclick = () => {
      let ok = 0;
      fp.gaps.forEach((g, i) => {
        const s = container.querySelector(`#math-g-${i}`);
        if (s.value === g.answer) { ok++; s.style.borderColor = "#10B981"; s.style.background = "#DCFCE7"; }
        else { s.style.borderColor = "#EF4444"; s.style.background = "#FEE2E2"; }
      });
      const fb = container.querySelector("#mathFb");
      if (ok === fp.gaps.length) {
        U.playCelebration();
        award(15, "langue_maths", "Problème mathématique réussi ! +15 ⭐");
        fb.innerHTML = `<div class="feedback-box ok">✅ Parfait (${ok}/3) ! 1 + 3 + 6 = 10 parts × 18 = 180 caisses !</div>`;
      } else {
        U.playWrong();
        fb.innerHTML = `<div class="feedback-box warn">${ok}/3 corrects. Relis l'énoncé !</div>`;
      }
    };
  }

  // =========================================================================
  // MODULE 5 : ACTIVITÉS ÉCRITES (ORDRE, DICTÉE, PARAGRAPHE + CORRECTION)
  // =========================================================================
  function renderEcrit(root) {
    const tab = currentSubTab.ecrit || "order";
    root.innerHTML = `
      <div class="module-header theme-purple">
        <div class="mh-left">
          <div class="mh-icon">✍️</div>
          <div>
            <h1>Activités écrites &amp; Correction</h1>
            <p class="mh-sub">Séances 5 &amp; 6 · Phrases en ordre, dictée audio officielle et production corrigée</p>
            <p class="mh-ar ar ar-hint">ترتيب الكلمات لتكوين جمل، إملاء صوتي، وكتابة فقرة مع تصحيح ذكي</p>
          </div>
        </div>
      </div>

      <div class="subtabs">
        <button class="subtab t-purple ${tab === "order" ? "active" : ""}" data-tab="order">🧩 Remettre les mots en ordre</button>
        <button class="subtab t-purple ${tab === "dictation" ? "active" : ""}" data-tab="dictation">🎧 Dictée audio (S5)</button>
        <button class="subtab t-purple ${tab === "paragraph" ? "active" : ""}" data-tab="paragraph">📝 Produire un paragraphe</button>
      </div>

      <div id="ecritBody"></div>
    `;
    root.querySelectorAll("[data-tab]").forEach(b => {
      b.onclick = () => { stopActiveAudio(); U.playClick(); currentSubTab.ecrit = b.dataset.tab; renderEcrit(root); };
    });

    const body = root.querySelector("#ecritBody");
    if (tab === "order") renderEcritOrder(body);
    else if (tab === "dictation") renderEcritDictation(body);
    else if (tab === "paragraph") renderEcritParagraph(body);
  }

  function renderEcritOrder(container) {
    let idx = 0;
    let pool = [];
    let placed = [];
    let solvedCount = 0;

    const loadItem = (i) => {
      idx = i;
      const words = D.unscrambleSentences[idx].words.map((w, wi) => ({ id: `${idx}-${wi}`, text: w }));
      pool = U.shuffle(words);
      // Guarantee it's shuffled
      if (pool.map(x => x.text).join(" ") === D.unscrambleSentences[idx].words.join(" ") && pool.length > 2) {
        [pool[0], pool[1]] = [pool[1], pool[0]];
      }
      placed = [];
      draw();
    };

    const draw = () => {
      const s = D.unscrambleSentences[idx];
      const lvLabel = s.level === 1 ? "★ Facile" : s.level === 2 ? "★★ Moyen" : "★★★ Avec « parce que »";
      container.innerHTML = `
        <div class="card">
          <div class="row-between mb-1">
            <div class="flex-wrap">
              <span class="badge purple">Phrase ${idx + 1} / ${D.unscrambleSentences.length}</span>
              <span class="badge amber">${lvLabel}</span>
            </div>
            <span class="badge ok">Réussies : ${solvedCount} / ${D.unscrambleSentences.length}</span>
          </div>

          <h3 style="margin:6px 0 4px;">Remets les mots dans le bon ordre pour former une phrase correcte :</h3>
          <p class="ar ar-hint" style="color:#0F766E;margin:0 0 10px;font-size:1.05rem;">المعنى : ${s.ar}</p>
          <p class="text-muted" style="font-size:0.84rem;margin:0;">💡 Indice : commence par la <strong>majuscule</strong> et termine par le <strong>point (.)</strong> ou le <strong>?</strong>.</p>

          <div class="chip-zone" id="placedZone">
            ${placed.length === 0
              ? `<span class="text-muted" style="font-weight:700;">👆 Clique sur les mots ci-dessous pour construire la phrase...</span>`
              : placed.map((w, i) => `<button class="word-chip placed" data-rem="${i}">${w.text}</button>`).join("")}
          </div>

          <div class="chip-pool" id="poolZone">
            ${pool.map((w, i) => `<button class="word-chip" data-add="${i}">${w.text}</button>`).join("")}
          </div>

          <div class="flex-wrap">
            <button class="btn btn-purple" id="btnCheckOrder" ${placed.length !== s.words.length ? "disabled" : ""}>✓ Vérifier la phrase</button>
            <button class="audio-btn" id="btnHearTarget">🔊 Indice audio</button>
            <button class="btn btn-soft btn-sm" id="btnClearOrder">↺ Effacer</button>
            <button class="btn btn-soft btn-sm" id="btnNextOrder" style="margin-left:auto;">Phrase suivante →</button>
          </div>
          <div id="orderFb"></div>
        </div>
      `;

      container.querySelectorAll("[data-add]").forEach(b => {
        b.onclick = () => {
          U.playClick();
          const i = Number(b.dataset.add);
          placed.push(pool.splice(i, 1)[0]);
          draw();
        };
      });
      container.querySelectorAll("[data-rem]").forEach(b => {
        b.onclick = () => {
          U.playClick();
          const i = Number(b.dataset.rem);
          pool.push(placed.splice(i, 1)[0]);
          draw();
        };
      });
      container.querySelector("#btnHearTarget").onclick = () => U.speakFR(s.words.join(" "), { rate: 0.85 });
      container.querySelector("#btnClearOrder").onclick = () => { pool = U.shuffle([...pool, ...placed]); placed = []; draw(); };
      container.querySelector("#btnNextOrder").onclick = () => loadItem((idx + 1) % D.unscrambleSentences.length);
      container.querySelector("#btnCheckOrder").onclick = () => {
        const built = placed.map(x => x.text).join(" ");
        const target = s.words.join(" ");
        const fb = container.querySelector("#orderFb");
        if (built === target) {
          solvedCount++;
          U.playCorrect();
          U.speakFR(target, { rate: 0.92 });
          fb.innerHTML = `<div class="feedback-box ok">✅ Bravo ! Phrase parfaite : « ${target} »</div>`;
          if (solvedCount >= 5) award(20, "ecrit_order", "Champion de l'ordre des mots ! +20 ⭐");
        } else {
          U.playWrong();
          fb.innerHTML = `<div class="feedback-box err">Pas encore ! Relis ta phrase (clique sur un mot violet pour le retirer) ou écoute l'indice audio.</div>`;
        }
      };
    };

    loadItem(0);
  }

  function renderEcritDictation(container) {
    const dic = D.dictation;
    container.innerHTML = `
      <div class="card">
        <div class="row-between mb-2">
          <div>
            <h2 style="margin:0;">🎧 Dictée officielle (Séance 5)</h2>
            <p class="ar ar-hint text-muted" style="margin:2px 0 0;">استمع جيداً إلى النص الصوتي ثم اكتب ما تسمعه بدقة واضغط على «تصحيح الإملاء»</p>
          </div>
          <span class="badge purple">Correction mot par mot</span>
        </div>

        <div class="q-card" style="background:var(--purple-bg);border-color:var(--purple-border);">
          <div class="flex-wrap" style="justify-content:space-between;">
            <audio controls preload="none" src="${dic.audio}" style="flex:1;min-width:240px;"></audio>
            <button class="audio-btn slow" id="dicSlow">🐢 Lecture lente</button>
            <button class="btn btn-soft btn-sm" id="dicShowHint">👁️ Indice arabe</button>
          </div>
          <p class="ar hidden mt-1" id="dicArHint" style="color:#6B21A8;margin-bottom:0;">${dic.ar}</p>
        </div>

        <textarea class="writing-area mt-2" id="dicInput" placeholder="Écris ici ce que tu entends..."></textarea>

        <div class="flex-wrap mt-2">
          <button class="btn btn-purple" id="btnCheckDic">✓ Corriger ma dictée</button>
          <button class="btn btn-soft" id="btnRevealDic">Voir le texte modèle</button>
        </div>
        <div id="dicResult"></div>
      </div>
    `;

    container.querySelector("#dicSlow").onclick = () => U.speakFR(dic.text, { rate: 0.68 });
    container.querySelector("#dicShowHint").onclick = () => container.querySelector("#dicArHint").classList.toggle("hidden");
    container.querySelector("#btnRevealDic").onclick = () => {
      container.querySelector("#dicResult").innerHTML = `<div class="feedback-box info"><strong>Texte modèle :</strong> ${dic.text}<span class="ar ar-hint">${dic.ar}</span></div>`;
    };
    container.querySelector("#btnCheckDic").onclick = () => {
      const userTxt = container.querySelector("#dicInput").value.trim();
      if (!userTxt) { showToast("Écris d'abord la dictée !"); return; }
      const d = U.diffDictation(userTxt, dic.text);
      if (d.score >= 80) { U.playCelebration(); award(20, "ecrit_dictation", "Excellente dictée ! +20 ⭐"); }
      else U.playClick();

      container.querySelector("#dicResult").innerHTML = `
        <div class="score-meter">
          <div class="score-circle">${d.score}%</div>
          <div>
            <strong>${d.exactCount} / ${d.total} mots exacts</strong>
            ${d.accentCount > 0 ? `<div class="text-muted" style="font-size:0.86rem;">(${d.accentCount} mot(s) avec petite erreur d'accent/majuscule)</div>` : ""}
            <div class="flex-wrap mt-1" style="font-size:0.78rem;">
              <span class="diff-word ok">Correct</span>
              <span class="diff-word accent">Accent</span>
              <span class="diff-word wrong">Erreur</span>
              <span class="diff-word missing">Manquant</span>
            </div>
          </div>
        </div>
        <div class="diff-output">
          ${d.results.map(r => `<span class="diff-word ${r.status}" title="Attendu : ${r.expected}">${r.status === "missing" ? "[" + r.expected + "]" : r.expected}</span>`).join("")}
        </div>
      `;
    };
  }

  function renderEcritParagraph(container) {
    let pIdx = 0;

    const draw = () => {
      const prompt = D.writingPrompts[pIdx];
      container.innerHTML = `
        <div class="card">
          <div class="flex-wrap mb-2">
            ${D.writingPrompts.map((pr, i) => `
              <button class="btn btn-sm ${i === pIdx ? "btn-purple" : "btn-soft"}" data-pr="${i}">${pr.titleFr.split("(")[0].trim()}</button>
            `).join("")}
          </div>

          <h2 style="margin:0 0 2px;">${prompt.titleFr}</h2>
          <p class="ar ar-hint" style="color:#0F766E;margin:0 0 12px;">${prompt.titleAr}</p>

          <div class="q-card" style="background:var(--amber-bg);border-color:var(--amber-border);">
            <strong>Les 4 questions pour construire ton paragraphe (Séance 5) :</strong>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:6px;margin-top:6px;font-size:0.9rem;font-weight:700;">
              <div>1. Qu'est-ce que j'aime faire après l'école ? <span class="ar ar-hint">(ماذا أحب؟)</span></div>
              <div>2. Pourquoi ? <span class="ar ar-hint">(لماذا؟)</span></div>
              <div>3. Qu'est-ce que je n'aime pas faire ? <span class="ar ar-hint">(ماذا لا أحب؟)</span></div>
              <div>4. Pourquoi ? <span class="ar ar-hint">(لماذا؟)</span></div>
            </div>
          </div>

          <div class="mt-2">
            <strong style="font-size:0.88rem;">Banque de mots (clique pour insérer dans ton texte) :</strong>
            <div class="word-bank">
              ${prompt.wordBank.map(w => `<button class="bank-chip" data-ins="${U.escapeHtml(w)}">+ ${w}</button>`).join("")}
            </div>
          </div>

          <textarea class="writing-area" id="paraInput" placeholder="Écris ton paragraphe ici... Ex: Après l'école, j'aime ... parce que ... Je n'aime pas ... parce que ..."></textarea>

          <div class="flex-wrap mt-2">
            <button class="btn btn-purple btn-lg" id="btnCorrectPara">✨ Corriger mon paragraphe</button>
            <button class="audio-btn" id="btnListenPara">🔊 Lire mon texte</button>
            <button class="btn btn-soft btn-sm" id="btnModelPara">💡 Voir un exemple corrigé</button>
          </div>

          <div id="paraResult"></div>
        </div>
      `;

      const ta = container.querySelector("#paraInput");
      container.querySelectorAll("[data-pr]").forEach(b => {
        b.onclick = () => { pIdx = Number(b.dataset.pr); U.playClick(); draw(); };
      });
      container.querySelectorAll("[data-ins]").forEach(b => {
        b.onclick = () => {
          U.playClick();
          const cur = ta.value;
          ta.value = cur + (cur && !cur.endsWith(" ") ? " " : "") + b.dataset.ins + " ";
          ta.focus();
        };
      });
      container.querySelector("#btnListenPara").onclick = () => {
        if (ta.value.trim()) U.speakFR(ta.value.trim(), { rate: 0.9 });
      };
      container.querySelector("#btnModelPara").onclick = () => {
        container.querySelector("#paraResult").innerHTML = `
          <div class="feedback-box info mt-2">
            <strong>Exemple corrigé :</strong>
            <span>${prompt.model}</span>
            <span class="ar ar-hint" style="margin-top:4px;">${prompt.modelAr}</span>
          </div>
        `;
        U.speakFR(prompt.model, { rate: 0.9 });
      };
      container.querySelector("#btnCorrectPara").onclick = () => {
        const res = U.analyzeParagraph(ta.value, prompt);
        if (res.score >= 80) {
          U.playCelebration();
          award(25, "ecrit_paragraph", "Magnifique paragraphe ! +25 ⭐");
        } else {
          U.playClick();
        }
        container.querySelector("#paraResult").innerHTML = `
          <div class="score-meter">
            <div class="score-circle">${res.score}%</div>
            <div style="flex:1;">
              <strong>${res.score >= 85 ? "Bravo ! Ton paragraphe est excellent !" : res.score >= 60 ? "Très bon travail ! Regarde les conseils pour atteindre 100%." : "Bon effort ! Suis les conseils ci-dessous pour améliorer ton texte."}</strong>
              ${res.vocabFound.length ? `<div class="mt-1" style="font-size:0.84rem;">Mots du cours utilisés : ${res.vocabFound.map(v => `<span class="badge ok">${v}</span>`).join(" ")}</div>` : ""}
            </div>
          </div>
          <div class="checklist-grid">
            ${res.checks.map(c => `
              <div class="check-item ${c.ok ? "ok" : c.partial ? "partial" : ""}">
                ${c.ok ? "✅" : c.partial ? "🟡" : "⬜"} ${c.label}
                <div class="ar ar-hint" style="font-size:0.76rem;opacity:0.85;">${c.ar}</div>
              </div>
            `).join("")}
          </div>
          ${res.feedback.length ? `
            <div class="mt-2">
              <strong style="font-size:0.9rem;">Remarques &amp; corrections :</strong>
              ${res.feedback.map(f => `
                <div class="feedback-box ${f.type === "fix" ? "err" : "warn"}">
                  <span>${f.type === "fix" ? "🛠️" : "💡"} ${f.msg}</span>
                  ${f.msgAr ? `<span class="ar ar-hint" style="font-size:0.85rem;">${f.msgAr}</span>` : ""}
                </div>
              `).join("")}
            </div>
          ` : `<div class="feedback-box ok">✅ Aucune erreur fréquente détectée !</div>`}
        `;
      };
    };
    draw();
  }

  // =========================================================================
  // GLOBAL EVENT BINDINGS & INIT
  // =========================================================================
  document.getElementById("btnHomeLogo").onclick = () => { U.playClick(); navigate("home"); };
  document.querySelectorAll("[data-route]").forEach(btn => {
    btn.onclick = () => { U.playClick(); navigate(btn.dataset.route); };
  });
  document.getElementById("btnToggleArabic").onclick = () => {
    U.playClick();
    U.setShowArabic(!U.getState().showArabic);
    updateChrome();
  };
  document.getElementById("btnToggleSound").onclick = () => {
    U.setSoundEnabled(!U.getState().soundEnabled);
    updateChrome();
    U.playClick();
  };
  document.getElementById("gtCloseBtn").onclick = hideGlossary;
  document.addEventListener("click", (e) => {
    const tip = document.getElementById("glossaryTooltip");
    if (!tip.classList.contains("hidden") && !e.target.closest("#glossaryTooltip") && !e.target.closest(".dict-word")) {
      hideGlossary();
    }
  });

  updateChrome();
  render();
})();
