const testConfig = window.TEST2_PAGE === "reading" ? window.TEST2_DATA.reading : window.TEST2_DATA.listening;
const letters = ["A", "B", "C", "D"];
const storageKey = `toeic-test2-${testConfig.mode}-session-v1`;
const overrideKey = `toeic-test2-${testConfig.mode}-overrides-v1`;
const baseQuestions = testConfig.questions;

let session = loadJson(storageKey, {});
let overrides = loadJson(overrideKey, {});
let index = 0;
let selected = null;
let submitted = false;
let filter = "all";
let partFilter = "all";

const el = {
  title: document.getElementById("pageTitle"),
  audioDock: document.getElementById("audioDock"),
  audioPlayer: document.getElementById("audioPlayer"),
  doneCount: document.getElementById("doneCount"),
  scoreCount: document.getElementById("scoreCount"),
  accuracy: document.getElementById("accuracy"),
  filter: document.getElementById("filter"),
  partFilter: document.getElementById("partFilter"),
  questionMap: document.getElementById("questionMap"),
  jumpInput: document.getElementById("jumpInput"),
  prevQuestion: document.getElementById("prevQuestion"),
  nextQuestion: document.getElementById("nextQuestion"),
  partLabel: document.getElementById("partLabel"),
  statusLabel: document.getElementById("statusLabel"),
  pageImage: document.getElementById("pageImage"),
  questionTitle: document.getElementById("questionTitle"),
  questionPrompt: document.getElementById("questionPrompt"),
  choices: document.getElementById("choices"),
  flagButton: document.getElementById("flagButton"),
  submitAnswer: document.getElementById("submitAnswer"),
  showAnswer: document.getElementById("showAnswer"),
  nextAfterSubmit: document.getElementById("nextAfterSubmit"),
  resultBox: document.getElementById("resultBox"),
  resetSession: document.getElementById("resetSession"),
  togglePanel: document.getElementById("togglePanel"),
  editorPanel: document.getElementById("editorPanel"),
  answerEdit: document.getElementById("answerEdit"),
  explanationEdit: document.getElementById("explanationEdit"),
  saveExplanation: document.getElementById("saveExplanation"),
  bulkJson: document.getElementById("bulkJson"),
  importJson: document.getElementById("importJson"),
  exportJson: document.getElementById("exportJson")
};

document.title = testConfig.title;
el.title.textContent = testConfig.title;
if (testConfig.audio) {
  el.audioPlayer.src = testConfig.audio;
} else {
  el.audioDock.hidden = true;
}

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function saveSession() {
  localStorage.setItem(storageKey, JSON.stringify(session));
}

function saveOverrides() {
  localStorage.setItem(overrideKey, JSON.stringify(overrides));
}

function getQuestion(i = index) {
  const question = baseQuestions[i];
  const official = window.TEST2_OFFICIAL_EXPLANATIONS?.[testConfig.mode]?.[question.number] || {};
  const override = overrides[question.number] || {};
  return { ...question, ...official, ...override };
}

function filteredIndexes() {
  return baseQuestions
    .map((question, i) => ({ question, i, state: session[question.number] || {} }))
    .filter(({ question, state }) => {
      if (partFilter !== "all" && question.part !== partFilter) return false;
      if (filter === "todo") return !state.answer;
      if (filter === "wrong") return state.answer && state.correct === false;
      if (filter === "flagged") return state.flagged;
      return true;
    })
    .map(({ i }) => i);
}

function renderStats() {
  const states = baseQuestions.map((question) => session[question.number]).filter(Boolean);
  const done = states.filter((state) => state.answer).length;
  const correct = states.filter((state) => state.correct).length;
  el.doneCount.textContent = done;
  el.scoreCount.textContent = correct;
  el.accuracy.textContent = done ? `${Math.round((correct / done) * 100)}%` : "0%";
}

function renderMap() {
  el.questionMap.innerHTML = "";
  filteredIndexes().forEach((i) => {
    const question = baseQuestions[i];
    const state = session[question.number] || {};
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "map-btn";
    btn.textContent = question.number;
    btn.title = `第 ${question.number} 題`;
    if (i === index) btn.classList.add("current");
    if (state.answer && state.correct) btn.classList.add("correct");
    if (state.answer && state.correct === false) btn.classList.add("wrong");
    if (state.flagged) btn.classList.add("flagged");
    btn.addEventListener("click", () => goTo(i));
    el.questionMap.appendChild(btn);
  });
}

function renderQuestion() {
  const question = getQuestion();
  const state = session[question.number] || {};
  selected = state.answer || null;
  submitted = Boolean(state.answer);

  el.partLabel.textContent = question.part;
  el.statusLabel.textContent = question.answer ? "答案已設定" : "尚未設定答案";
  el.questionTitle.textContent = `第 ${question.number} 題`;
  el.questionPrompt.textContent = question.prompt;
  el.jumpInput.value = question.number;
  el.flagButton.setAttribute("aria-pressed", state.flagged ? "true" : "false");
  el.flagButton.textContent = state.flagged ? "已標記" : "標記";
  el.pageImage.src = question.pageImage;
  el.pageImage.alt = `Test 2 題本頁面，第 ${question.number} 題所在截圖`;

  el.choices.innerHTML = "";
  question.options.forEach((text, optionIndex) => {
    const letter = letters[optionIndex];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", selected === letter ? "true" : "false");
    button.innerHTML = `<span class="choice-letter">${letter}</span><span>${escapeHtml(text)}</span>`;
    if (selected === letter) button.classList.add("selected");
    if (submitted && question.answer && letter === question.answer) button.classList.add("correct-choice");
    if (submitted && question.answer && selected === letter && selected !== question.answer) button.classList.add("wrong-choice");
    button.addEventListener("click", () => choose(letter));
    el.choices.appendChild(button);
  });

  el.answerEdit.value = question.answer || "";
  el.explanationEdit.value = question.explanation || "";
  el.submitAnswer.disabled = !selected || submitted;
  renderResult();
  renderStats();
  renderMap();
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function choose(letter) {
  if (submitted) return;
  selected = letter;
  el.submitAnswer.disabled = false;
  [...el.choices.children].forEach((button, i) => {
    const isSelected = letters[i] === letter;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-checked", isSelected ? "true" : "false");
  });
}

function submit() {
  const question = getQuestion();
  if (!selected) return;
  const correct = question.answer ? selected === question.answer : null;
  session[question.number] = {
    ...(session[question.number] || {}),
    answer: selected,
    correct
  };
  saveSession();
  renderQuestion();
  scrollResultIntoView();
}

function reveal() {
  const question = getQuestion();
  if (!question.answer) {
    showPending("這題還沒有標準答案。等你提供第二回答案表後，我可以一次補上。");
    return;
  }
  selected = question.answer;
  session[question.number] = {
    ...(session[question.number] || {}),
    answer: question.answer,
    correct: true
  };
  saveSession();
  renderQuestion();
  scrollResultIntoView();
}

function renderResult() {
  const question = getQuestion();
  const state = session[question.number] || {};
  el.resultBox.hidden = !state.answer;
  el.resultBox.className = "result";
  if (!state.answer) return;

  if (!question.answer) {
    el.resultBox.classList.add("pending");
    el.resultBox.innerHTML = `<strong>已選 ${state.answer}</strong><br>這題尚未設定標準答案。`;
    return;
  }

  const title = state.correct ? "答對了" : "還差一點";
  const klass = state.correct ? "correct" : "wrong";
  const explanation = question.explanation || "詳解尚未加入。你把第二回詳解給我後，我會補到這裡。";
  el.resultBox.classList.add(klass);
  el.resultBox.innerHTML = `
    <strong>${title}</strong><br>
    你的答案：${state.answer}　標準答案：${question.answer}
    <hr>
    <strong>詳解</strong><br>${escapeHtml(explanation).replace(/\n/g, "<br>")}
  `;
}

function showPending(message) {
  el.resultBox.hidden = false;
  el.resultBox.className = "result pending";
  el.resultBox.innerHTML = escapeHtml(message);
  scrollResultIntoView();
}

function scrollResultIntoView() {
  requestAnimationFrame(() => {
    el.resultBox.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

function goTo(i) {
  index = Math.max(0, Math.min(baseQuestions.length - 1, i));
  renderQuestion();
}

function move(step) {
  const visible = filteredIndexes();
  if (!visible.length) return;
  const position = visible.indexOf(index);
  const nextPosition = position === -1 ? 0 : Math.max(0, Math.min(visible.length - 1, position + step));
  goTo(visible[nextPosition]);
}

function saveCurrentOverride() {
  const question = getQuestion();
  const answer = el.answerEdit.value || null;
  const explanation = el.explanationEdit.value.trim();
  overrides[question.number] = {
    ...(overrides[question.number] || {}),
    answer,
    explanation
  };
  saveOverrides();

  const state = session[question.number];
  if (state?.answer) {
    state.correct = answer ? state.answer === answer : null;
    saveSession();
  }
  renderQuestion();
}

function importOverrides() {
  try {
    const incoming = JSON.parse(el.bulkJson.value);
    Object.entries(incoming).forEach(([number, value]) => {
      const key = Number(number);
      if (!baseQuestions.some((question) => question.number === key)) return;
      overrides[key] = {
        ...(overrides[key] || {}),
        answer: value.answer || overrides[key]?.answer || null,
        explanation: value.explanation || overrides[key]?.explanation || ""
      };
    });
    saveOverrides();
    renderQuestion();
  } catch {
    showPending("JSON 格式有誤，請檢查逗號、引號和大括號。");
  }
}

function exportOverrides() {
  const merged = {};
  baseQuestions.forEach((question, i) => {
    const full = getQuestion(i);
    merged[question.number] = {
      answer: full.answer || "",
      explanation: full.explanation || ""
    };
  });
  el.bulkJson.value = JSON.stringify(merged, null, 2);
}

function resetSession() {
  if (!confirm("確定要清除目前作答紀錄嗎？答案和詳解設定會保留。")) return;
  session = {};
  saveSession();
  renderQuestion();
}

el.submitAnswer.addEventListener("click", submit);
el.showAnswer.addEventListener("click", reveal);
el.nextAfterSubmit.addEventListener("click", () => move(1));
el.prevQuestion.addEventListener("click", () => move(-1));
el.nextQuestion.addEventListener("click", () => move(1));
el.resetSession.addEventListener("click", resetSession);
el.saveExplanation.addEventListener("click", saveCurrentOverride);
el.importJson.addEventListener("click", importOverrides);
el.exportJson.addEventListener("click", exportOverrides);
el.togglePanel.addEventListener("click", () => el.editorPanel.classList.toggle("open"));
el.filter.addEventListener("change", (event) => {
  filter = event.target.value;
  const visible = filteredIndexes();
  if (visible.length && !visible.includes(index)) index = visible[0];
  renderQuestion();
});
el.partFilter.addEventListener("change", (event) => {
  partFilter = event.target.value;
  const visible = filteredIndexes();
  if (visible.length && !visible.includes(index)) index = visible[0];
  renderQuestion();
});
el.jumpInput.addEventListener("change", () => {
  const wanted = Number(el.jumpInput.value);
  const nextIndex = baseQuestions.findIndex((question) => question.number === wanted);
  if (nextIndex !== -1) goTo(nextIndex);
});
el.flagButton.addEventListener("click", () => {
  const question = getQuestion();
  session[question.number] = {
    ...(session[question.number] || {}),
    flagged: !(session[question.number] || {}).flagged
  };
  saveSession();
  renderQuestion();
});

document.addEventListener("keydown", (event) => {
  if (event.target.matches("input, textarea, select")) return;
  const key = event.key.toUpperCase();
  if (letters.includes(key)) choose(key);
  if (event.key === "Enter" && selected && !submitted) submit();
  if (event.key === "ArrowRight") move(1);
  if (event.key === "ArrowLeft") move(-1);
});

renderQuestion();
