cat <<'EOF' > app/app.js
let count = 0;

const clockEl = document.getElementById("clock");
const counterEl = document.getElementById("counter");
const statusEl = document.getElementById("status-msg");
const incBtn = document.getElementById("increment-btn");
const resetBtn = document.getElementById("reset-btn");

function updateClock() {
  clockEl.textContent = new Date().toLocaleTimeString();
}

incBtn.addEventListener("click", () => {
  count += 1;
  counterEl.textContent = count;
  statusEl.textContent = `Last interaction recorded at ${new Date().toLocaleTimeString()}`;
});

resetBtn.addEventListener("click", () => {
  count = 0;
  counterEl.textContent = count;
  statusEl.textContent = "Counter reset — Cluster status: Online";
});

updateClock();
setInterval(updateClock, 1000);
EOF

