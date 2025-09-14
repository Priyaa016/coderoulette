const API_URL = "/api";
const spinBtn = document.getElementById("spinBtn");

const segments = ["Round 1", "Round 2", "Try Again"];
const colors = ["#FF5733", "#33FF57", "#3357FF"];
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");

function drawWheel() {
  const arc = (2 * Math.PI) / segments.length;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < segments.length; i++) {
    ctx.beginPath();
    ctx.fillStyle = colors[i];
    ctx.moveTo(150, 150);
    ctx.arc(150, 150, 150, i * arc, (i + 1) * arc);
    ctx.fill();

    ctx.save();
    ctx.translate(150, 150);
    ctx.rotate(i * arc + arc / 2);
    ctx.fillStyle = "white";
    ctx.font = "14px sans-serif";
    ctx.fillText(segments[i], 50, 10);
    ctx.restore();
  }
}

drawWheel();

spinBtn.addEventListener("click", async () => {
  const choice = segments[Math.floor(Math.random() * segments.length)];
  const participantId = localStorage.getItem("participantId");
  if (!participantId) return alert("Please register first!");

  try {
    const res = await fetch(`${API_URL}/participants/spin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ participantId, result: choice })
    });

    const data = await res.json();
    if (!res.ok) {
      return alert("Failed to save spin: " + (data.error || "Unknown error"));
    }

    if (choice === "Round 1") {
      window.location.href = "round1.html";
    } else if (choice === "Round 2") {
      window.location.href = "round2.html";
    } else {
      alert("Try again!");
    }
  } catch (err) {
    console.error(err);
    alert("Error connecting to backend");
  }
});
