// TIME ZONES
function updateTime() {
  const now = new Date();

  const uk = new Date(now.toLocaleString("en-US", { timeZone: "Europe/London" }));
  const india = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));

  document.getElementById("ukTime").innerText =
    uk.toLocaleTimeString();

  document.getElementById("indiaTime").innerText =
    india.toLocaleTimeString();
}

setInterval(updateTime, 1000);
updateTime();


// DAILY LOVE MESSAGE
const messages = [
  "Even at 3 AM, you are my favorite thought.",
  "No distance can rewrite what my heart already knows.",
  "You feel like home, even from miles away.",
  "I love you in every version of reality.",
  "If love had a map, it would always lead to you."
];

document.getElementById("loveMessage").innerText =
  messages[Math.floor(Math.random() * messages.length)];


// MODAL
function openModal(text) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modalText").innerText = text;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}


// SECRET
function revealSecret() {
  alert("I would choose you again in every universe 💖");
}
