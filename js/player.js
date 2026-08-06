let slides = [];
let current = 0;

function loadSlide() {
  const container = document.querySelector(".slide");

  container.classList.remove("show");

  setTimeout(() => {
    const slide = slides[current];

    document.getElementById("title").textContent = slide.title;

    document.getElementById("subtitle").textContent = slide.subtitle;

    document.getElementById("description").innerHTML = slide.content;

    document.getElementById("slideCounter").textContent =
      `Slide ${current + 1} of ${slides.length}`;

    document.querySelector(".progress-fill").style.width =
      `${((current + 1) / slides.length) * 100}%`;

    document.getElementById("prevBtn").textContent =
      current === 0 ? "← Back To Lessons" : "← Previous";

    document.getElementById("nextBtn").textContent =
      current === slides.length - 1 ? "Finish" : "Next →";

    container.classList.add("show");
  }, 200);
}

document.addEventListener("click", (e) => {
  if (!e.target.classList.contains("option")) return;

  const feedback = document.getElementById("quizFeedback");

  const answer = e.target.dataset.answer;

  document.querySelectorAll(".option").forEach((btn) => {
    btn.style.background = "white";
    btn.style.color = "#1e293b";
  });

  if (answer === "correct") {
    e.target.style.background = "#22c55e";
    e.target.style.color = "white";

    feedback.innerHTML =
      `${icon("check-circle", { size: 18 })} Correct! Always verify AI-generated information before sharing or using it.`;

    feedback.className = "feedback success";
  } else {
    e.target.style.background = "#ef4444";
    e.target.style.color = "white";

    feedback.innerHTML =
      `${icon("x-circle", { size: 18 })} Not the safest choice. AI can provide inaccurate information, so always review and validate the output.`;

    feedback.className = "feedback error";
  }
});

document.getElementById("nextBtn").onclick = () => {
  if (current < slides.length - 1) {
    current++;
    loadSlide();
  } else {
    showCompletion();
  }
};

document.getElementById("prevBtn").onclick = () => {
  if (current > 0) {
    current--;
    loadSlide();
  } else {
    window.location.href = "index.html";
  }
};

function showCompletion() {
  localStorage.setItem(selectedModule, "completed");

  document.querySelector(".slide").style.display = "none";

  document.querySelector(".navigation").style.display = "none";

  document.getElementById("completionScreen").style.display = "flex";
}

function goHome() {
  document.querySelector(".course-player").classList.add("exit");

  setTimeout(() => {
    window.location.href = "index.html";
  }, 500);
}

function openExitConfirm() {
  document.getElementById("exitConfirm").classList.add("open");
}

function closeExitConfirm() {
  document.getElementById("exitConfirm").classList.remove("open");
}

document.getElementById("homeBtn").onclick = goHome;
document.getElementById("exitBtn").onclick = openExitConfirm;
document.getElementById("exitCancelBtn").onclick = closeExitConfirm;
document.getElementById("exitConfirmBtn").onclick = goHome;

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeExitConfirm();
});

const params = new URLSearchParams(window.location.search);

const selectedModule = params.get("module");

const modules = {
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9,
  module10,
  module11,
  module12,
  module13,
  module14,
  module15,
  module16,
};

slides = modules[selectedModule] || [];

loadSlide();
