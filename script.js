const grid = document.querySelector(".letters-grid");
const arabicLetters = "أبتثجحخدذرزسشصضطظعغفقكلمنهوي";

for (let i = 0; i < arabicLetters.length; i++) {
  const letterDiv = document.createElement("div");
  letterDiv.textContent = arabicLetters[i];
  letterDiv.onclick = () => {
    window.location.href = `questions/${arabicLetters[i]}.html`;
  };
  grid.appendChild(letterDiv);
}

function goBack() {
  window.location.href = "page2.html";
}

function goToInteractive() {
  window.location.href = "interactive.html";
}
