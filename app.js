(() => {
  const STORE_KEY = "maglingo_v1";
  const $ = (id) => document.getElementById(id);

  // Tiny Web Audio API SFX synthesizer (works 100% offline)
  let audioCtx = null;
  function tone(freq, dur = 0.12, type = "sine", delay = 0, vol = 0.12) {
    if (!state.sfx) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch (_) {}
  }
  const sfx = {
    tap: () => tone(520, 0.055, "triangle", 0, 0.07),
    learn: () => { tone(523.25, 0.1, "sine", 0, 0.09); tone(659.25, 0.14, "sine", 0.07, 0.09); },
    correct: () => {
      tone(523.25, 0.11, "triangle", 0, 0.12);
      tone(659.25, 0.11, "triangle", 0.08, 0.12);
      tone(783.99, 0.2, "triangle", 0.16, 0.12);
    },
    wrong: () => {
      tone(220, 0.16, "sawtooth", 0, 0.06);
      tone(174.6, 0.22, "sawtooth", 0.11, 0.06);
    },
    win: () => {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        tone(f, i === 3 ? 0.35 : 0.13, "triangle", i * 0.09, 0.12)
      );
    }
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved && Array.isArray(saved.done)) return saved;
    } catch (_) {}
    return { done: [], xp: 0, streak: 0, hearts: 5, sfx: true };
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  let state = loadState();
  let session = null;
  let pendingSkipId = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function shuffleOptions(step) {
    const tagged = step.options.map((text, idx) => ({ text, correct: idx === step.answer }));
    const mixed = shuffle(tagged);
    return {
      ...step,
      options: mixed.map((o) => o.text),
      answer: mixed.findIndex((o) => o.correct)
    };
  }

  function updateHeader() {
    $("streakVal").textContent = state.streak;
    $("xpVal").textContent = state.xp;
    $("heartsVal").textContent = state.hearts;
    $("quizHeartsVal").textContent = state.hearts;
    $("sfxBtn").textContent = state.sfx ? "🔊" : "🔇";
    const pct = Math.round((state.done.length / LESSONS.length) * 100);
    $("unitPct").textContent = `${pct}%`;
    $("unitFill").style.width = `${pct}%`;
  }

  function showView(name) {
    ["pathView", "quizView", "resultView"].forEach((id) =>
      $(id).classList.toggle("hidden", id !== name)
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function nextUnlockedIndex() {
    for (let i = 0; i < LESSONS.length; i++) {
      if (!state.done.includes(LESSONS[i].id)) return i;
    }
    return LESSONS.length - 1;
  }

  function renderPath() {
    updateHeader();
    $("heroMascot").innerHTML = SVG.mascot("happy");
    const container = $("lessonPath");
    container.innerHTML = "";
    const activeIdx = nextUnlockedIndex();
    const offsets = [0, -56, 0, 56];
    let lastUnit = null;

    LESSONS.forEach((item, idx) => {
      if (item.unit !== lastUnit && item.type !== "boss") {
        lastUnit = item.unit;
        const u = UNITS.find((x) => x.id === item.unit);
        const banner = document.createElement("div");
        banner.className = "unit-banner";
        banner.style.background = u.color;
        banner.innerHTML = `<h2>${u.title}</h2><span>PDF ${u.ref}</span>`;
        container.appendChild(banner);
      }

      const isDone = state.done.includes(item.id);
      const isUnlocked = idx <= activeIdx || isDone;
      const isCurrent = idx === activeIdx && !isDone;
      const row = document.createElement("div");
      row.className = "path-node-row";
      row.style.transform = item.type === "boss" ? "none" : `translateX(${offsets[idx % offsets.length]}px)`;

      const btn = document.createElement("button");
      btn.className = `node-btn ${item.type} ${isDone ? "done" : ""} ${!isUnlocked ? "locked" : ""} ${isCurrent ? "current" : ""}`;
      btn.textContent = isDone ? "✓" : isUnlocked ? item.icon : "🔒";
      btn.title = isUnlocked ? item.title : `${item.title} (skip ahead)`;
      btn.addEventListener("click", () => {
        sfx.tap();
        if (isUnlocked) {
          startLesson(item.id);
        } else {
          pendingSkipId = item.id;
          $("skipText").textContent = `Are you sure you want to jump to "${item.title}"? You may not be ready yet.`;
          $("skipModal").classList.remove("hidden");
        }
      });

      const label = document.createElement("div");
      label.className = "node-label";
      label.textContent = item.title;
      const sub = document.createElement("div");
      sub.className = "node-sub";
      sub.textContent = item.type === "checkpoint"
        ? `Test · ${item.ref}`
        : item.type === "boss"
        ? `Final Big Test · ${item.count} Qs`
        : `PDF ${item.ref} · Learn & Quiz`;

      row.append(btn, label, sub);
      if (isDone) {
        const stars = document.createElement("div");
        stars.className = "node-stars";
        stars.textContent = "⭐⭐⭐";
        row.appendChild(stars);
      }
      container.appendChild(row);
    });

    const next = LESSONS[activeIdx];
    $("continueBtn").textContent = state.done.includes(next.id)
      ? "Replay Final Boss 👑"
      : `Start: ${next.title}`;
    showView("pathView");
  }

  function buildQueue(lesson) {
    if (lesson.type === "lesson") {
      return lesson.steps.map((s) => (s.kind === "quiz" ? shuffleOptions(s) : s));
    }
    const pool = [];
    lesson.pool.forEach((pid) => {
      const l = LESSONS.find((x) => x.id === pid);
      l.steps.filter((s) => s.kind === "quiz").forEach((q) => pool.push(q));
    });
    const extra = lesson.extra || [];
    const picked = [...extra, ...shuffle(pool)].slice(0, lesson.count);
    return shuffle(picked).map(shuffleOptions);
  }

  function startLesson(id) {
    const lesson = LESSONS.find((x) => x.id === id);
    if (!lesson) return;
    if (state.hearts <= 0) state.hearts = 5;
    session = {
      lesson,
      queue: buildQueue(lesson),
      totalInitial: 0,
      doneCount: 0,
      correctFirst: 0,
      mistakes: 0,
      selected: null,
      checked: false
    };
    session.totalInitial = session.queue.length;
    showView("quizView");
    renderStep();
  }

  function renderStep() {
    updateHeader();
    const pct = Math.min(100, Math.round((session.doneCount / session.totalInitial) * 100));
    $("quizFill").style.width = `${pct}%`;

    const step = session.queue[0];
    session.selected = null;
    session.checked = false;

    const footer = $("quizFooter");
    footer.className = "quiz-footer";
    $("feedbackWrap").innerHTML = "";
    const btn = $("checkBtn");

    if (step.kind === "learn") {
      sfx.learn();
      $("quizStage").innerHTML = `
        <div class="stage-card">
          <span class="step-badge badge-learn">✨ New Concept</span>
          <span class="step-badge badge-src">PDF ${step.src}</span>
          <h2 class="stage-title">${step.title}</h2>
          ${step.diagram ? `<div class="diagram-box">${step.diagram}</div>` : ""}
          <p class="stage-body">${step.body}</p>
          ${step.tip ? `<div class="learn-tip">💡 ${step.tip}</div>` : ""}
        </div>`;
      btn.textContent = "Got it! Continue";
      btn.className = "btn btn-blue";
      btn.disabled = false;
      return;
    }

    const colClass = step.cols === 3 ? "cols-3" : step.options.some((o) => o.length > 34) ? "cols-1" : "";
    const optsHtml = step.options
      .map(
        (opt, i) =>
          `<button class="opt-btn ${step.cols === 3 ? "center" : ""}" data-idx="${i}">${opt}</button>`
      )
      .join("");

    $("quizStage").innerHTML = `
      <div class="stage-card">
        <span class="step-badge badge-quiz">🎯 Quick Check</span>
        <span class="step-badge badge-src">PDF ${step.src}</span>
        <h2 class="stage-title">${step.prompt}</h2>
        ${step.diagram ? `<div class="diagram-box">${step.diagram}</div>` : ""}
        <div class="options-grid ${colClass}">${optsHtml}</div>
      </div>`;

    document.querySelectorAll(".opt-btn").forEach((el) => {
      el.addEventListener("click", () => {
        if (session.checked) return;
        sfx.tap();
        document.querySelectorAll(".opt-btn").forEach((b) => b.classList.remove("selected"));
        el.classList.add("selected");
        session.selected = Number(el.dataset.idx);
        btn.disabled = false;
      });
    });

    btn.textContent = "Check";
    btn.className = "btn btn-green";
    btn.disabled = true;
  }

  function onCheckClick() {
    if (!session) return;
    const step = session.queue[0];

    // Advance learn card
    if (step.kind === "learn") {
      sfx.tap();
      session.queue.shift();
      session.doneCount++;
      nextOrFinish();
      return;
    }

    // Advance after checking quiz answer
    if (session.checked) {
      sfx.tap();
      session.queue.shift();
      nextOrFinish();
      return;
    }

    // Check answer
    if (session.selected === null) return;
    session.checked = true;
    const isRight = session.selected === step.answer;
    const btns = document.querySelectorAll(".opt-btn");
    btns.forEach((b, i) => {
      b.disabled = true;
      if (i === step.answer) b.classList.add("correct");
      else if (i === session.selected && !isRight) b.classList.add("wrong");
    });

    const footer = $("quizFooter");
    const checkBtn = $("checkBtn");
    if (isRight) {
      sfx.correct();
      session.doneCount++;
      if (!step._retried) session.correctFirst++;
      footer.className = "quiz-footer good";
      $("feedbackWrap").innerHTML = `<strong>Nicely done! ✨</strong>${step.explain}`;
      checkBtn.className = "btn btn-green";
    } else {
      sfx.wrong();
      session.mistakes++;
      state.hearts = Math.max(0, state.hearts - 1);
      saveState();
      updateHeader();
      // Gentle Duolingo-style retry at the end of the queue
      session.queue.push({ ...step, _retried: true });
      footer.className = "quiz-footer bad";
      $("feedbackWrap").innerHTML = `<strong>Oops — we'll retry that one!</strong>${step.explain}`;
      checkBtn.className = "btn btn-red";
    }
    checkBtn.textContent = "Continue";
    checkBtn.disabled = false;
  }

  function nextOrFinish() {
    if (session.queue.length === 0) {
      finishLesson();
    } else {
      renderStep();
    }
  }

  function finishLesson() {
    sfx.win();
    const { lesson, mistakes } = session;
    const bonus = lesson.type === "boss" ? 60 : lesson.type === "checkpoint" ? 30 : 15;
    const alreadyDone = state.done.includes(lesson.id);
    if (!alreadyDone) {
      state.done.push(lesson.id);
      state.streak++;
    }
    state.xp += alreadyDone ? Math.round(bonus / 2) : bonus;
    // Refill hearts as a reward after finishing a lesson or test!
    state.hearts = 5;
    saveState();
    updateHeader();

    const earned = alreadyDone ? Math.round(bonus / 2) : bonus;
    $("resultCard").innerHTML = `
      <div>${SVG.mascot(mistakes === 0 ? "cheer" : "happy")}</div>
      <h1>${lesson.type === "boss" ? "Electromagnetism Master! 👑" : lesson.type === "checkpoint" ? "Checkpoint Cleared! ⭐" : "Lesson Complete! 🎉"}</h1>
      <p>${mistakes === 0 ? "Flawless run! Your brain is basically a superconducting coil." : `You conquered it and reviewed ${mistakes} tricky card${mistakes > 1 ? "s" : ""}. Hearts refilled!`}</p>
      <div class="result-stats">
        <div class="result-pill">💎 +${earned} XP</div>
        <div class="result-pill">🔥 ${state.streak} streak</div>
        <div class="result-pill">💖 5/5 refilled</div>
      </div>
      <div class="hero-actions" style="justify-content:center">
        <button class="btn btn-green" id="backPathBtn">Continue Path</button>
        <button class="btn btn-ghost" id="retryBtn">Play Again</button>
      </div>`;
    $("backPathBtn").addEventListener("click", () => { sfx.tap(); renderPath(); });
    $("retryBtn").addEventListener("click", () => { sfx.tap(); startLesson(lesson.id); });
    session = null;
    showView("resultView");
  }

  // Global wiring
  $("homeBtn").addEventListener("click", () => { sfx.tap(); session = null; renderPath(); });
  $("continueBtn").addEventListener("click", () => {
    sfx.tap();
    startLesson(LESSONS[nextUnlockedIndex()].id);
  });
  $("resetBtn").addEventListener("click", () => {
    if (!confirm("Reset all MagLingo progress, XP, and streaks?")) return;
    state = { done: [], xp: 0, streak: 0, hearts: 5, sfx: state.sfx };
    saveState();
    renderPath();
  });
  $("exitQuizBtn").addEventListener("click", () => { sfx.tap(); session = null; renderPath(); });
  $("checkBtn").addEventListener("click", onCheckClick);
  $("sfxBtn").addEventListener("click", () => {
    state.sfx = !state.sfx;
    saveState();
    updateHeader();
    if (state.sfx) sfx.tap();
  });
  $("rhrBtn").addEventListener("click", () => { sfx.tap(); $("rhrModal").classList.remove("hidden"); });
  $("closeRhrBtn").addEventListener("click", () => { sfx.tap(); $("rhrModal").classList.add("hidden"); });
  $("rhrModal").addEventListener("click", (e) => {
    if (e.target === $("rhrModal")) $("rhrModal").classList.add("hidden");
  });
  $("cancelSkipBtn").addEventListener("click", () => {
    sfx.tap();
    pendingSkipId = null;
    $("skipModal").classList.add("hidden");
  });
  $("confirmSkipBtn").addEventListener("click", () => {
    sfx.tap();
    const id = pendingSkipId;
    pendingSkipId = null;
    $("skipModal").classList.add("hidden");
    if (id) startLesson(id);
  });
  $("skipModal").addEventListener("click", (e) => {
    if (e.target === $("skipModal")) {
      pendingSkipId = null;
      $("skipModal").classList.add("hidden");
    }
  });

  // Keyboard shortcuts: Enter to continue/check, 1-6 to pick an option
  document.addEventListener("keydown", (e) => {
    if ($("quizView").classList.contains("hidden")) return;
    if (e.key === "Enter" && !$("checkBtn").disabled) onCheckClick();
    const num = Number(e.key);
    if (num >= 1 && num <= 6 && session && !session.checked) {
      const btn = document.querySelector(`.opt-btn[data-idx="${num - 1}"]`);
      if (btn) btn.click();
    }
  });

  renderPath();
})();