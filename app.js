const API = "https://digital-heros-backend-1.onrender.com";
let currentDraw = [];

// 🔹 Register
async function register() {
  const email = document.getElementById("email").value;

  if (!email) {
    alert("Enter email first");
    return;
  }

  await fetch(API + "/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  });

  alert("Registered!");
}

// 🔹 Select Charity
async function selectCharity() {
  const email = document.getElementById("email").value;
  const charity = document.getElementById("charity").value;

  if (!email) {
    alert("Register first");
    return;
  }

  await fetch(API + "/charity", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, charity })
  });

  document.getElementById("charityResult").innerHTML =
    `<b>Selected Charity:</b> ${charity}`;
}

// 🔹 Add Score
async function addScore() {
  const email = document.getElementById("email").value;
  const score = Number(document.getElementById("score").value);

  if (!email || !score) {
    alert("Enter email and score");
    return;
  }

  const res = await fetch(API + "/score", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, score })
  });

  const data = await res.json();

  document.getElementById("scores").innerHTML =
    "<b>Your Scores:</b><br>" +
    data.scores.map((s, i) => `#${i + 1}: ${s}`).join("<br>");
}

// 🔹 Run Draw
async function runDraw() {
  const res = await fetch(API + "/draw");
  const data = await res.json();

  currentDraw = data;

  document.getElementById("draw").innerHTML =
    "<b>Draw Numbers:</b><br>" + data.join(" , ");
}

// 🔹 Check Result
async function checkResult() {
  const email = document.getElementById("email").value;

  if (!email) {
    alert("Enter email");
    return;
  }

  const res1 = await fetch(API + "/scores/" + email);
  const userScores = await res1.json();

  const res2 = await fetch(API + "/check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userScores, draw: currentDraw })
  });

  const data = await res2.json();

  document.getElementById("result").innerHTML =
    `<b>Result:</b> ${data.result}`;
}