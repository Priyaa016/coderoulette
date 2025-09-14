const API_URL = "/api";

async function loadLeaderboard() {
  try {
    const res = await fetch(`${API_URL}/leaderboard`);
    const data = await res.json();

    const tbody = document.getElementById("leaderboardTable");
    if (!tbody) return;

    tbody.innerHTML = "";

    data.forEach((p, i) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${i + 1}</td>
        <td>${p.name}</td>
        <td>${p.score || 0}</td>
      `;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    alert("Failed to load leaderboard");
  }
}

loadLeaderboard();
