(() => {
  const modeFromPath = location.pathname.includes("listening") ? "listening" : "reading";
  const namespace = window.TEST_NAMESPACE || (window.TEST_DATA ? "test3" : window.TEST2_DATA ? "test2" : "test1");
  const pageMode = window.TEST_PAGE || modeFromPath;

  function getConfig() {
    if (window.TEST_DATA) return window.TEST_DATA[pageMode];
    if (window.TEST2_DATA) return window.TEST2_DATA[pageMode];
    if (window.TEST3_DATA) return window.TEST3_DATA[pageMode];
    if (window.LISTENING_DATA) return { title: "Test 1 聽力練習", mode: "listening", audio: window.LISTENING_DATA.audio, questions: window.LISTENING_DATA.questions };
    return { title: "Test 1 閱讀練習", mode: "reading", questions: window.PRACTICE_DATA.questions, passages: window.PRACTICE_DATA.passages };
  }

  const config = getConfig();
  const questions = config.questions || [];
  const letters = ["A", "B", "C", "D"];
  const storageKey = `toeic-${namespace}-${config.mode}-session-v2`;
  const overrideKey = `toeic-${namespace}-${config.mode}-overrides-v2`;
  const $ = (id) => document.getElementById(id);
  const el = {
    title: $("pageTitle"), doneCount: $("doneCount"), scoreCount: $("scoreCount"), accuracy: $("accuracy"), filter: $("filter"), partFilter: $("partFilter"), prev: $("prevQuestion"), next: $("nextQuestion"), jump: $("jumpInput"), map: $("questionMap"), audioDock: $("audioDock"), audio: $("audioPlayer"), part: $("partLabel"), status: $("statusLabel"), passage: $("passageBox"), pageImage: $("pageImage"), titleQ: $("questionTitle"), flag: $("flagButton"), prompt: $("questionPrompt"), choices: $("choices"), submit: $("submitAnswer"), show: $("showAnswer"), nextAfter: $("nextAfterSubmit"), result: $("resultBox"), togglePanel: $("togglePanel"), panel: $("editorPanel"), answerEdit: $("answerEdit"), explanationEdit: $("explanationEdit"), saveExplanation: $("saveExplanation"), bulkJson: $("bulkJson"), importJson: $("importJson"), exportJson: $("exportJson"), reset: $("resetSession")
  };

  if (el.title) el.title.textContent = config.title;
  document.title = config.title;
  if (el.audioDock && config.audio) { el.audioDock.hidden = false; el.audio.src = config.audio; } else if (el.audioDock) { el.audioDock.hidden = true; }

  let index = 0;
  let session = load(storageKey, {});
  let overrides = load(overrideKey, {});

  function load(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } }
  function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function officialFor(number) {
    if (namespace === "test1" && config.mode === "listening") return window.LISTENING_OFFICIAL_EXPLANATIONS?.[number] || {};
    if (namespace === "test1") return window.OFFICIAL_EXPLANATIONS?.[number] || {};
    const set = window.TEST_OFFICIAL_EXPLANATIONS || window.TEST2_OFFICIAL_EXPLANATIONS || window.TEST3_OFFICIAL_EXPLANATIONS || {};
    return set[config.mode]?.[number] || set[number] || {};
  }
  function current(i = index) {
    const base = questions[i] || questions[0];
    return { ...base, ...officialFor(base.number), ...(overrides[base.number] || {}) };
  }
  function selected(number) { return session[number]?.answer; }
  function isCorrect(question) { return selected(question.number) && question.answer && selected(question.number) === question.answer; }

  function render() {
    const question = current();
    if (!question) return;
    if (el.part) el.part.textContent = question.part || "";
    if (el.status) el.status.textContent = selected(question.number) ? "已作答" : "未作答";
    if (el.titleQ) el.titleQ.textContent = `第 ${question.number} 題`;
    if (el.prompt) el.prompt.textContent = question.prompt || "請看題目截圖並選擇答案。";
    if (el.jump) { el.jump.value = question.number; el.jump.min = questions[0]?.number || 1; el.jump.max = questions.at(-1)?.number || 200; }

    if (el.pageImage) {
      const figure = el.pageImage.closest("figure");
      if (question.pageImage) { el.pageImage.src = question.pageImage; el.pageImage.alt = `第 ${question.number} 題題目截圖`; figure?.removeAttribute("hidden"); }
      else { el.pageImage.removeAttribute("src"); figure?.setAttribute("hidden", ""); }
    }
    if (el.passage) {
      const text = question.passageId && config.passages ? config.passages[question.passageId] : "";
      el.passage.hidden = !text;
      el.passage.textContent = text;
    }

    renderChoices(question);
    renderResult(question);
    renderStats();
    renderMap();
    renderEditor(question);
  }

  function renderChoices(question) {
    if (!el.choices) return;
    el.choices.innerHTML = "";
    (question.options || []).forEach((option, i) => {
      const choice = letters[i];
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice";
      button.dataset.choice = choice;
      button.innerHTML = `<span>${choice}</span><strong>${option}</strong>`;
      if (selected(question.number) === choice) button.classList.add("selected");
      button.addEventListener("click", () => {
        session[question.number] = { ...(session[question.number] || {}), answer: choice };
        save(storageKey, session);
        render();
      });
      el.choices.appendChild(button);
    });
  }

  function renderResult(question = current()) {
    if (!el.result) return;
    const answer = selected(question.number);
    el.result.hidden = !answer;
    el.result.className = "result";
    el.result.innerHTML = "";
    if (!answer) return;
    if (!question.answer) {
      el.result.classList.add("pending");
      el.result.innerHTML = `<strong>你的答案：${answer}</strong><br>這題尚未設定正確答案。`;
      return;
    }
    const correct = answer === question.answer;
    el.result.classList.add(correct ? "correct" : "wrong");
    const title = document.createElement("strong");
    title.textContent = correct ? "答對了" : "再檢查一次";
    const meta = document.createElement("p");
    meta.textContent = `你的答案：${answer}　正確答案：${question.answer}`;
    const exp = document.createElement("p");
    exp.textContent = question.explanation || "詳解、翻譯與辭彙請看下方截圖。";
    el.result.append(title, meta, exp);
    appendExplanationMedia(question);
  }

  function appendExplanationMedia(question) {
    const images = question.explanationImages || (question.explanationImage ? [question.explanationImage] : []);
    if (!images.length || !el.result) return;
    const media = document.createElement("div");
    media.className = "explanation-media";
    images.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `第 ${question.number} 題詳解截圖 ${i + 1}`;
      media.appendChild(img);
    });
    el.result.appendChild(media);
  }

  function renderStats() {
    const done = questions.filter((item) => selected(item.number));
    const correct = done.filter((item) => isCorrect(current(questions.indexOf(item))));
    if (el.doneCount) el.doneCount.textContent = done.length;
    if (el.scoreCount) el.scoreCount.textContent = correct.length;
    if (el.accuracy) el.accuracy.textContent = done.length ? `${Math.round((correct.length / done.length) * 100)}%` : "0%";
  }

  function renderMap() {
    if (!el.map) return;
    const activeFilter = el.filter?.value || "all";
    const activePart = el.partFilter?.value || "all";
    el.map.innerHTML = "";
    questions.forEach((base, i) => {
      const question = current(i);
      const answer = selected(question.number);
      if (activePart !== "all" && question.part !== activePart) return;
      if (activeFilter === "todo" && answer) return;
      if (activeFilter === "wrong" && (!answer || isCorrect(question))) return;
      if (activeFilter === "flagged" && !session[question.number]?.flagged) return;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = question.number;
      button.className = "map-dot";
      if (i === index) button.classList.add("active");
      if (answer) button.classList.add(isCorrect(question) ? "done" : "wrong");
      if (session[question.number]?.flagged) button.classList.add("flagged");
      button.addEventListener("click", () => { index = i; render(); });
      el.map.appendChild(button);
    });
  }

  function renderEditor(question) {
    if (el.answerEdit) el.answerEdit.value = overrides[question.number]?.answer || question.answer || "";
    if (el.explanationEdit) el.explanationEdit.value = overrides[question.number]?.explanation || question.explanation || "";
    if (el.flag) {
      const flagged = !!session[question.number]?.flagged;
      el.flag.setAttribute("aria-pressed", String(flagged));
      el.flag.textContent = flagged ? "已標記" : "標記";
    }
  }

  function move(step) { index = Math.max(0, Math.min(questions.length - 1, index + step)); render(); }
  el.prev?.addEventListener("click", () => move(-1));
  el.next?.addEventListener("click", () => move(1));
  el.nextAfter?.addEventListener("click", () => move(1));
  el.filter?.addEventListener("change", renderMap);
  el.partFilter?.addEventListener("change", renderMap);
  el.jump?.addEventListener("change", () => { const found = questions.findIndex((item) => item.number === Number(el.jump.value)); if (found >= 0) { index = found; render(); } });
  el.submit?.addEventListener("click", () => renderResult());
  el.show?.addEventListener("click", () => { const question = current(); session[question.number] = { ...(session[question.number] || {}), answer: question.answer || selected(question.number) || "" }; save(storageKey, session); render(); });
  el.flag?.addEventListener("click", () => { const question = current(); session[question.number] = { ...(session[question.number] || {}), flagged: !session[question.number]?.flagged }; save(storageKey, session); render(); });
  el.togglePanel?.addEventListener("click", () => { el.panel?.classList.toggle("open"); });
  el.saveExplanation?.addEventListener("click", () => { const question = current(); overrides[question.number] = { answer: el.answerEdit?.value || "", explanation: el.explanationEdit?.value || "" }; save(overrideKey, overrides); render(); });
  el.importJson?.addEventListener("click", () => { try { overrides = { ...overrides, ...JSON.parse(el.bulkJson.value || "{}") }; save(overrideKey, overrides); render(); } catch { alert("JSON 格式錯誤"); } });
  el.exportJson?.addEventListener("click", () => { if (el.bulkJson) el.bulkJson.value = JSON.stringify(overrides, null, 2); });
  el.reset?.addEventListener("click", () => { if (confirm("確定要清除本頁作答紀錄？")) { session = {}; save(storageKey, session); render(); } });

  render();
})();
