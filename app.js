const b2Words = Array.isArray(window.b2Words) ? window.b2Words : [];

const state = {
  activeWords: [...b2Words],
  current: null,
  shown: 0,
  learned: 0
};

const ui = {
  shown: document.querySelector("#shown"),
  learned: document.querySelector("#learned"),
  active: document.querySelector("#active"),
  total: document.querySelector("#total"),
  card: document.querySelector("#card"),
  frontWord: document.querySelector("#frontWord"),
  backWord: document.querySelector("#backWord"),
  feedback: document.querySelector("#feedback"),
  learnedBtn: document.querySelector("#learnedBtn"),
  keepBtn: document.querySelector("#keepBtn")
};

function randomIndex(length) {
  return Math.floor(Math.random() * length);
}

function updateStats() {
  ui.shown.textContent = String(state.shown);
  ui.learned.textContent = String(state.learned);
  ui.active.textContent = String(state.activeWords.length);
  ui.total.textContent = String(b2Words.length);
}

function setFeedback(text) {
  ui.feedback.textContent = text;
  ui.feedback.className = "feedback";
}

function pickNextWord() {
  if (state.activeWords.length === 0) {
    state.current = null;
    ui.frontWord.textContent = "Все слова выучены";
    ui.backWord.textContent = "Отличный результат";
    ui.card.classList.remove("flipped");
    setFeedback("Список пуст. Можно перезапустить страницу для нового круга.");
    updateStats();
    return;
  }

  const nextIndex = randomIndex(state.activeWords.length);
  state.current = state.activeWords[nextIndex];
  state.shown += 1;

  ui.frontWord.textContent = state.current.en;
  ui.backWord.textContent = state.current.ru;
  ui.card.classList.remove("flipped");
  setFeedback("Нажми на карточку, чтобы увидеть перевод.");
  updateStats();
}

function removeCurrentWord() {
  if (!state.current) {
    return;
  }

  state.activeWords = state.activeWords.filter((word) => word.en !== state.current.en);
  state.learned += 1;
  setFeedback(`Слово "${state.current.en}" убрано из списка.`);
}

function keepLearning() {
  if (!state.current) {
    return;
  }

  setFeedback(`Слово "${state.current.en}" останется в тренировке.`);
  updateStats();
}

ui.card.addEventListener("click", () => {
  if (!state.current) {
    return;
  }

  ui.card.classList.toggle("flipped");
});

ui.learnedBtn.addEventListener("click", () => {
  removeCurrentWord();
  pickNextWord();
});

ui.keepBtn.addEventListener("click", () => {
  keepLearning();
  pickNextWord();
});

pickNextWord();
