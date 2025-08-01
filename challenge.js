const images = [
  {
    src: "images/1.jpg",
    answer: "بقالة",
    hint: "فكر في اللون أو الشكل الموجود بالصورة",
  },
  {
    src: "images/2.jpg",
    answer: "كل عام وانتم بخير ",
    hint: "انظر إلى الخلفية جيداً",
  },
  {
    src: "images/3.jpg",
    answer: "باشميل",
    hint: "الشخصية الرئيسية تحمل شيئاً مميزاً",
  },
  { src: "images/4.jpg", answer: "محاسب", hint: "الرقم الظاهر في الزاوية مهم" },
  { src: "images/5.jpg", answer: "صقر", hint: "يوجد حيوان صغير في الصورة" },
  {
    src: "images/6.jpg",
    answer: "فيس بوك",
    hint: "الألوان الدافئة هي المفتاح",
  },
  {
    src: "images/7.jpg",
    answer: "شوكلاته",
    hint: "انظر إلى الشجرة في الخلفية",
  },
  {
    src: "images/8.jpg",
    answer: "كلاش اوف كلانس",
    hint: "الحرف الأول من الكلمة",
  },
  { src: "images/9.jpg", answer: "والتر وايت", hint: "الشكل الهندسي مهم هنا" },
  { src: "images/10.jpg", answer: "ببسي", hint: "انظر إلى الظل تحت الجسم" },
  {
    src: "images/11.jpg",
    answer: "مناديل",
    hint: "الطائر في الصورة يعبر عن التلميح",
  },
  {
    src: "images/12.jpg",
    answer: "يوسف الجراح",
    hint: "الحجم النسبي للأشياء مهم",
  },
  {
    src: "images/13.jpg",
    answer: "جوني ديب",
    hint: "اللون البنفسجي يلمح إلى الإجابة",
  },
  {
    src: "images/14.jpg",
    answer: "جاكارو",
    hint: "انظر إلى العلامة الموجودة على الباب",
  },
  {
    src: "images/15.jpg",
    answer: "فورد",
    hint: "هناك كتابة صغيرة تحتاج لقراءتها",
  },
  {
    src: "images/16.jpg",
    answer: "تيك توك",
    hint: "المبنى في الخلفية يساعد على التخمين",
  },
  {
    src: "images/17.jpg",
    answer: "أوبلز",
    hint: "انظر إلى حركة الشخص في الصورة",
  },
  {
    src: "images/18.jpg",
    answer: "شارلوك هولمز",
    hint: "الأشياء المتساقطة تشير إلى الإجابة",
  },
  {
    src: "images/19.jpg",
    answer: "كيرم",
    hint: "انظر إلى الساعة الموجودة على الحائط",
  },
  {
    src: "images/20.jpg",
    answer: "البحرين",
    hint: "التفاصيل الصغيرة في الزاوية اليمنى مهمة",
  },
  {
    src: "images/21.jpg",
    answer: "أوبنهايمر",
    hint: "هناك لون أخضر يلمح إلى الإجابة",
  },
  { src: "images/22.jpg", answer: "شكسبير", hint: "الرقم 22 مخفي في الصورة" },
  { src: "images/23.jpg", answer: "كت كات", hint: "انظر إلى الطقس في الصورة" },
  {
    src: "images/24.jpg",
    answer: "حبل شوكي",
    hint: "المكان الموجود به الصورة يساعدك",
  },
  {
    src: "images/25.jpg",
    answer: "ريد كاربت",
    hint: "انظر إلى الألوان المتداخلة",
  },
  {
    src: "images/26.jpg",
    answer: "سمول كابتشينو",
    hint: "انظر إلى التعبير على وجه الشخصية",
  },
];

let currentIndex = 0;
const timerDuration = 60; // ثواني
let timeLeft = timerDuration;
let timer = null;

const imageElement = document.getElementById("challenge-image");
const timerElement = document.getElementById("timer");
const counterElement = document.getElementById("image-counter");
const resultElement = document.getElementById("result-message");
const answerInput = document.getElementById("user-answer");
const checkButton = document.getElementById("check-button");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");

function disableInput(disable) {
  answerInput.disabled = disable;
  checkButton.disabled = disable;
}

function startTimer() {
  clearInterval(timer);
  timeLeft = timerDuration;
  timerElement.textContent = `الوقت المتبقي: ${timeLeft} ثانية`;
  disableInput(false);
  resultElement.textContent = "";
  resultElement.style.color = "#4d4d4d";

  timer = setInterval(() => {
    timeLeft--;
    timerElement.textContent = `الوقت المتبقي: ${timeLeft} ثانية`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      timerElement.textContent = `انتهى الوقت!`;
      resultElement.style.color = "red";
      resultElement.textContent = "انتهى الوقت! حاول الصورة التالية.";
      disableInput(true);
    }
  }, 1000);
}

function loadImage(index) {
  if (index < 0) index = 0;
  if (index >= images.length) index = images.length - 1;
  currentIndex = index;

  imageElement.src = images[index].src;
  counterElement.textContent = `${index + 1} / ${images.length}`;
  answerInput.value = "";
  resultElement.textContent = "";
  resultElement.style.color = "#4d4d4d";

  disableInput(false);
  startTimer();
  updateButtons();
}

function checkAnswer() {
  if (answerInput.disabled) return;

  const userAnswer = answerInput.value.trim();
  if (!userAnswer) {
    alert("من فضلك اكتب إجابتك أولاً.");
    return;
  }

  const correctAnswer = images[currentIndex].answer.trim();
  const hint = images[currentIndex].hint || "";

  if (userAnswer === correctAnswer) {
    clearInterval(timer);
    resultElement.style.color = "green";
    resultElement.textContent = "إجابة صحيحة! أحسنت.";
    disableInput(true);
  } else {
    resultElement.style.color = "red";
    resultElement.innerHTML = `إجابة خاطئة، حاول مرة أخرى.<br><small style="color:#a67ad2;">تلميح: ${hint}</small>`;
  }
}

function nextImage() {
  clearInterval(timer);
  if (currentIndex < images.length - 1) {
    loadImage(currentIndex + 1);
  } else {
    alert("انتهت الصور! شكراً للعب.");
    loadImage(0);
  }
}

function prevImage() {
  clearInterval(timer);
  if (currentIndex > 0) {
    loadImage(currentIndex - 1);
  }
}

function updateButtons() {
  prevButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex === images.length - 1;
}

document.addEventListener("DOMContentLoaded", () => {
  loadImage(currentIndex);
});
