const API_URL = "/api";
const quizContainer = document.getElementById("quizContainer");

function detectRound() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes("round1")) return 1;
  if (path.includes("round2")) return 2;
  return null;
}

let currentIndex = 0;
let questions = [];

async function loadQuiz() {
  try {
    const round = detectRound();
    const url = round ? `${API_URL}/quiz/${round}` : `${API_URL}/quiz`;

    const res = await fetch(url);
    questions = await res.json();

    quizContainer.innerHTML = "";

    if (!questions.length) {
      quizContainer.innerHTML = "<p>No questions available.</p>";
      return;
    }

    showQuestion();
  } catch (err) {
    console.error(err);
    quizContainer.innerHTML = "<p>Failed to load quiz.</p>";
  }
}

function showQuestion() {
  if (currentIndex >= questions.length) {
    // All questions done → redirect
    window.location.href = "thankyou.html";
    return;
  }

  const q = questions[currentIndex];
  quizContainer.innerHTML = `
    <div class="mb-4 p-4 bg-white rounded shadow">
      <p class="font-semibold mb-2">${currentIndex + 1}. ${q.question}</p>
      <div class="space-y-2">
        ${q.options.map(opt => `
          <button 
            class="block w-full px-3 py-2 border rounded hover:bg-blue-100 text-left"
            onclick="submitAnswer('${q._id}','${opt.replace(/'/g, "\\'")}')"
          >
            ${opt}
          </button>
        `).join("")}
      </div>
    </div>
  `;
}

async function submitAnswer(questionId, answer) {
  try {
    const participantId = localStorage.getItem("participantId");
    if (!participantId) return alert("Please register first!");

    const res = await fetch(`${API_URL}/quiz/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId, answer, participantId })
    });

    const data = await res.json();
    alert(data.message || (data.correct ? "Correct!" : "Incorrect!"));

    currentIndex++;
    showQuestion();
  } catch (err) {
    console.error(err);
    alert("Failed to submit answer");
  }
}

loadQuiz();
