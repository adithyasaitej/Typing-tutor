const lessons = {
  beginner: {
    easy: ["asdf jkl;", "aaa sss ddd fff jjj kkk lll ;;;", "as sad lad fall"],
    medium: ["asdf jkl; asdf jkl;", "fall ask dad salad flask", "jazz salad; dad asks"],
    hard: ["a sad lad asks; a fast dad falls.", "ask; fall; flask; salad; jazz."]
  },
  words: {
    easy: [
      "apple river school pencil window",
      "garden yellow mobile planet teacher",
      "coffee music cricket bicycle notebook"
    ],
    medium: [
      "coding browser function student practice speed",
      "rocket silver camera forest button laptop",
      "design upload system memory screen pointer",
      "future typing lesson success habit focus"
    ],
    hard: [
      "variable object method string number console",
      "algorithm database component terminal exception",
      "precision discipline curiosity confidence consistency"
    ]
  },
  sentences: {
    easy: [
      "Every correct word is a small victory.",
      "The keyboard becomes friendly with practice.",
      "Fast typing grows from calm accuracy."
    ],
    medium: [
      "Good typing starts with accuracy and grows into speed.",
      "Keep your eyes on the text and let your fingers learn the keys.",
      "A clean desk, a calm mind, and a steady rhythm help typing.",
      "The student opened the laptop and finished the project before dinner."
    ],
    hard: [
      "If you make a mistake, breathe once and continue from the next letter.",
      "Strong skills grow slowly, like a plant getting sunlight every morning.",
      "Code looks better when names are clear, spacing is neat, and logic is simple."
    ]
  },
  stories: {
    easy: [
      "Aarav found an old keyboard in the lab. The teacher smiled and said, \"Try it.\"",
      "Mina typed for ten minutes every morning. Soon, her speed improved."
    ],
    medium: [
      "At 7:30 p.m., Riya opened her notebook, wrote three goals, and started coding. First, she fixed a button; next, she tested the page; finally, she smiled and saved everything.",
      "During the typing contest, Sam missed a comma, paused for a second, and continued. Speed helped him, accuracy saved him, and practice made him confident.",
      "The message on the screen said, \"Error: missing semicolon.\" Kiran laughed, fixed it, and ran the program again. This time, the output was perfect!"
    ],
    hard: [
      "Before the exam, the teacher said, \"Explain your logic clearly.\" So Neha wrote short code, used simple names, and practiced until every line made sense.",
      "A small team built a weather app: one person designed the screen, one wrote JavaScript, and one checked the data. Together, they turned a simple idea into a working project.",
      "The school library was quiet, but one corner was full of ideas: maps, notes, cables, and a tiny sign that said, \"Build something useful today.\""
    ]
  },
  daily: {
    easy: ["Daily goal: type slowly, stay accurate, and finish with focus."],
    medium: ["Daily challenge: accuracy first, speed second, confidence always."],
    hard: ["Daily challenge: \"Small progress,\" the teacher said, \"becomes a strong skill when repeated daily.\""]
  },
  numbers: {
    easy: ["12 45 78 90 23 56", "101 202 303 404 505"],
    medium: ["5 + 7 = 12 and 20 - 8 = 12", "Room 204 has 32 chairs, 16 desks, and 4 fans."],
    hard: ["Login code: 4829, roll number: 23, marks: 91", "The bill is 499 + 99 + 50 = 648 rupees."]
  },
  punctuation: {
    easy: ["Hello, student! Are you ready to type?", "Wait... did you save the file?"],
    medium: ["She said, \"Practice daily, but do not rush.\"", "Items needed: pen, paper, charger, laptop, and water."],
    hard: ["Email: learner@example.com; Password: Skill@123", "C++ uses {braces}, (parentheses), and semicolons;"]
  }
};

const gameWords = [
  "code", "skill", "speed", "focus", "logic", "class", "array", "loop",
  "debug", "script", "object", "server", "client", "design", "button", "timer",
  "score", "typing", "syntax", "method", "string", "number", "style", "layout"
];
const letters = "asdfjkl;qweruiopzxcvbnm";
const keyboardRows = ["1234567890", "qwertyuiop", "asdfghjkl;", "zxcvbnm", " "];

const quoteBox = document.getElementById("quote");
const input = document.getElementById("input");
const timeBox = document.getElementById("time");
const wpmBox = document.getElementById("wpm");
const accuracyBox = document.getElementById("accuracy");
const mistakesBox = document.getElementById("mistakes");
const scoreBox = document.getElementById("score");
const bestBox = document.getElementById("best");
const message = document.getElementById("message");
const result = document.getElementById("result");
const review = document.getElementById("review");
const progressBar = document.getElementById("progressBar");
const keyboard = document.getElementById("keyboard");
const restartBtn = document.getElementById("restartBtn");
const soundBtn = document.getElementById("soundBtn");
const themeBtn = document.getElementById("themeBtn");
const difficultyBox = document.getElementById("difficulty");
const modeButtons = document.querySelectorAll(".mode");

let text = "";
let mode = "words";
let timeLeft = 60;
let totalTime = 60;
let timer = null;
let started = false;
let finished = false;
let score = 0;
let soundOn = true;
let audioContext = null;
let mistakeMap = {};
let stats = JSON.parse(localStorage.getItem("typingStats")) || {
  bestWpm: 0,
  bestAccuracy: 0,
  bestScore: 0
};

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function dailyIndex(length) {
  const today = new Date();
  const value = today.getFullYear() + today.getMonth() + today.getDate();
  return value % length;
}

function chooseText() {
  const difficulty = difficultyBox.value;
  const list = lessons[mode][difficulty];

  if (mode === "daily") {
    return list[dailyIndex(list.length)];
  }

  return randomItem(list);
}

function newPractice() {
  clearInterval(timer);
  started = false;
  finished = false;
  mistakeMap = {};
  result.classList.add("hidden");
  review.classList.add("hidden");

  if (mode === "rush") {
    text = randomItem(gameWords);
    totalTime = 45;
    message.textContent = "Game: type each word correctly to get the next word.";
  } else if (mode === "letters") {
    text = makeLetters();
    totalTime = 45;
    message.textContent = "Game: type the full letter chain correctly.";
  } else {
    text = chooseText();
    totalTime = mode === "stories" ? 90 : 60;
    message.textContent = "Type the text exactly. Press Enter for a new practice.";
    score = 0;
  }

  timeLeft = totalTime;
  showText();
  resetTyping();
}

function makeLetters() {
  let output = "";
  const count = difficultyBox.value === "hard" ? 24 : difficultyBox.value === "medium" ? 18 : 12;

  for (let i = 0; i < count; i++) {
    output += randomItem(letters);
  }

  return output;
}

function showText() {
  quoteBox.innerHTML = "";

  for (let char of text) {
    const span = document.createElement("span");
    span.textContent = char;
    quoteBox.appendChild(span);
  }
}

function resetTyping() {
  input.value = "";
  input.disabled = false;
  timeBox.textContent = timeLeft;
  wpmBox.textContent = 0;
  accuracyBox.textContent = "100%";
  mistakesBox.textContent = 0;
  scoreBox.textContent = score;
  bestBox.textContent = stats.bestWpm;
  markCharacters();
  input.focus();
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timeBox.textContent = timeLeft;

    if (timeLeft === 0) {
      finishPractice("Time is up.");
    }
  }, 1000);
}

function markCharacters() {
  const typed = input.value;
  const spans = quoteBox.querySelectorAll("span");
  let mistakes = 0;
  let currentMistakes = {};

  spans.forEach((span, index) => {
    span.className = "";

    if (index < typed.length) {
      if (typed[index] === text[index]) {
        span.classList.add("correct");
      } else {
        span.classList.add("wrong");
        mistakes++;
        currentMistakes[text[index] || "extra"] = (currentMistakes[text[index] || "extra"] || 0) + 1;
      }
    } else if (index === typed.length) {
      span.classList.add("current");
    }
  });

  mistakeMap = currentMistakes;
  updateStats(typed.length, mistakes);
  updateProgress(typed.length);
  highlightKey(text[typed.length]);
}

function updateStats(typedCount, mistakes) {
  const correct = typedCount - mistakes;
  const minutes = (totalTime - timeLeft) / 60 || 1 / 60;
  const wpm = Math.round((correct / 5) / minutes);
  const accuracy = typedCount === 0 ? 100 : Math.round((correct / typedCount) * 100);

  wpmBox.textContent = Math.max(0, wpm);
  accuracyBox.textContent = accuracy + "%";
  mistakesBox.textContent = mistakes;
  scoreBox.textContent = score;
}

function updateProgress(typedCount) {
  const percent = Math.min(100, Math.round((typedCount / text.length) * 100));
  progressBar.style.width = percent + "%";
}

function checkTyping() {
  if (finished) {
    return;
  }

  if (!started) {
    started = true;
    startTimer();
  }

  markCharacters();

  if (mode === "rush" && input.value.trim() === text) {
    checkGameAnswer(input.value.trim());
  } else if (mode === "letters" && input.value === text) {
    checkGameAnswer(input.value);
  } else if (input.value === text) {
    playSound(660);
    finishPractice("Excellent. Press Enter for the next practice.", false);
  } else if (input.value.length > 0 && input.value[input.value.length - 1] !== text[input.value.length - 1]) {
    playSound(180);
  } else {
    playSound(420);
  }
}

function checkGameAnswer(answer) {
  if (answer === text) {
    score++;
    stats.bestScore = Math.max(stats.bestScore, score);
    saveStats();
    playSound(700);
    text = mode === "rush" ? randomItem(gameWords) : makeLetters();
    showText();
  } else {
    playSound(170);
  }

  input.value = "";
  markCharacters();
}

function finishPractice(textMessage, disableInput = true) {
  finished = true;
  clearInterval(timer);
  input.disabled = disableInput;
  message.textContent = textMessage;
  saveBestResult();
  showResult();
  showMistakeReview();
}

function saveBestResult() {
  const wpm = Number(wpmBox.textContent);
  const accuracy = Number(accuracyBox.textContent.replace("%", ""));

  stats.bestWpm = Math.max(stats.bestWpm, wpm);
  stats.bestAccuracy = Math.max(stats.bestAccuracy, accuracy);
  stats.bestScore = Math.max(stats.bestScore, score);
  saveStats();
  bestBox.textContent = stats.bestWpm;
}

function saveStats() {
  localStorage.setItem("typingStats", JSON.stringify(stats));
}

function showResult() {
  const wpm = wpmBox.textContent;
  const accuracy = accuracyBox.textContent;
  const mistakes = mistakesBox.textContent;
  const grade = Number(accuracy.replace("%", "")) >= 95 ? "A" : Number(accuracy.replace("%", "")) >= 85 ? "B" : "C";

  result.innerHTML =
    "<strong>Result Card</strong><br>" +
    "WPM: " + wpm + " | Accuracy: " + accuracy + " | Mistakes: " + mistakes + " | Grade: " + grade + "<br>" +
    "Best WPM: " + stats.bestWpm + " | Best Accuracy: " + stats.bestAccuracy + "% | Best Game Score: " + stats.bestScore;
  result.classList.remove("hidden");
}

function showMistakeReview() {
  const entries = Object.entries(mistakeMap).sort((a, b) => b[1] - a[1]).slice(0, 5);

  if (entries.length === 0) {
    review.innerHTML = "<strong>Mistake Review</strong><br>No mistakes. Great accuracy.";
  } else {
    review.innerHTML = "<strong>Mistake Review</strong><br>Practice these characters: " +
      entries.map((item) => "'" + item[0] + "' (" + item[1] + ")").join(", ");
  }

  review.classList.remove("hidden");
}

function handleEnter(event) {
  if (event.key !== "Enter") {
    return;
  }

  event.preventDefault();

  if (mode === "rush") {
    checkGameAnswer(input.value.trim());
  } else if (mode === "letters") {
    checkGameAnswer(input.value);
  } else {
    newPractice();
  }
}

function buildKeyboard() {
  keyboard.innerHTML = "";

  keyboardRows.forEach((row) => {
    const rowBox = document.createElement("div");
    rowBox.className = "key-row";

    for (let char of row) {
      const key = document.createElement("div");
      key.className = char === " " ? "key space" : "key";
      key.dataset.key = char;
      key.textContent = char === " " ? "Space" : char;
      rowBox.appendChild(key);
    }

    keyboard.appendChild(rowBox);
  });
}

function highlightKey(char) {
  document.querySelectorAll(".key").forEach((key) => key.classList.remove("active"));

  if (!char) {
    return;
  }

  const next = char.toLowerCase() === " " ? " " : char.toLowerCase();
  const key = document.querySelector(".key[data-key='" + next + "']");

  if (key) {
    key.classList.add("active");
  }
}

function playSound(frequency) {
  if (!soundOn) {
    return;
  }

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) {
    return;
  }

  audioContext = audioContext || new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.frequency.value = frequency;
  gain.gain.value = 0.04;
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.05);
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modeButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    mode = button.dataset.mode;
    score = 0;
    newPractice();
  });
});

difficultyBox.addEventListener("change", newPractice);
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  soundBtn.textContent = soundOn ? "Sound On" : "Sound Off";
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});

input.addEventListener("input", checkTyping);
input.addEventListener("keydown", handleEnter);
restartBtn.addEventListener("click", newPractice);

buildKeyboard();
newPractice();
