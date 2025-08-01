const team1 = localStorage.getItem("team1") || "الفريق ١";
const team2 = localStorage.getItem("team2") || "الفريق ٢";
const instruction = document.getElementById("instruction");
let currentTurn = "team1";
document.getElementById("team1Box").textContent = team1;
document.getElementById("team2Box").textContent = team2;

const arabicLetters = [
  "أ",
  "ب",
  "ت",
  "ث",
  "ج",
  "ح",
  "خ",
  "د",
  "ذ",
  "ر",
  "ز",
  "س",
  "ش",
  "ص",
  "ض",
  "ط",
  "ظ",
  "ع",
  "غ",
  "ف",
  "ق",
  "ك",
  "ل",
  "م",
  "ن",
  "ه",
  "و",
  "ي",
];

function createLetters() {
  arabicLetters.forEach((letter) => {
    const letterDiv = document.createElement("div");
    letterDiv.textContent = letter;
    letterDiv.tabIndex = 0;
    letterDiv.addEventListener("click", () => {
      handleLetterClick(letterDiv);
    });
    lettersGrid.appendChild(letterDiv);
  });
}

function handleLetterClick(div) {
  if (div.classList.contains("clicked")) return;

  document.querySelectorAll(".letters-grid div.clicked").forEach((el) => {
    el.classList.remove("clicked");
    el.style.backgroundColor = "";
    el.style.color = "";
  });

  div.classList.add("clicked");
  div.style.backgroundColor = currentTurn === "team1" ? "#FFDD99" : "#99DDFF";
  div.style.color = "#000";

  if (currentTurn === "team1") {
    instruction.textContent = `🎯 ${team2} يختار حرف`;
    currentTurn = "team2";
  } else {
    instruction.textContent = `🎯 ${team1} يختار حرف`;
    currentTurn = "team1";
  }

  const letter = div.textContent;
  container.innerHTML = "";

  if (letterImagesMap[letter]) {
    letterImagesMap[letter].forEach((src) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = `صورة للحرف ${letter}`;
      img.style.width = "100px";
      img.style.borderRadius = "10px";
      img.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
      container.appendChild(img);
    });
  }
}

function startLettersGame() {
  const team1 = localStorage.getItem("team1");
  const team2 = localStorage.getItem("team2");
  if (!team1 || !team2 || team1.trim() === "" || team2.trim() === "") {
    alert("يرجى إدخال أسماء الفريقين أولاً في الصفحة الرئيسية.");
    window.location.href = "index.html";
    return;
  }
  window.location.href = "letters-game.html";
}

function startImagesGame() {
  window.location.href = "photo-challenge.html";
}

window.addEventListener("DOMContentLoaded", () => {
  createLetters();
  instruction.textContent = `🎯 ${team1} يختار حرف`;
});

function goBack() {
  window.location.href = "page2.html";
}
