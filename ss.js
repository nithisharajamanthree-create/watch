function createTicks() {
  const ticks = document.getElementById("ticks");

  for (let i = 0; i < 60; i++) {
    const tick = document.createElement("span");
    tick.className = i % 5 === 0 ? "tick major" : "tick";
    tick.style.setProperty("--delay", `${(i % 5) * 0.2}s`);

    const angle = i * 6;
    tick.style.transform =
      `translate(-50%, -100%) rotate(${angle}deg) translateY(-104px)`;

    ticks.appendChild(tick);
  }
}

function updateWatch() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const milliseconds = now.getMilliseconds();

  document.getElementById("time").textContent =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");

  document.getElementById("date").textContent =
    now.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    });

  const secondAngle = (seconds + milliseconds / 1000) * 6;
  const minuteAngle = (minutes + seconds / 60) * 6;
  const hourAngle = ((hours % 12) + minutes / 60) * 30;

  document.getElementById("secondHand").style.transform =
    `rotate(${secondAngle}deg)`;
  document.getElementById("minuteHand").style.transform =
    `rotate(${minuteAngle}deg)`;
  document.getElementById("hourHand").style.transform =
    `rotate(${hourAngle}deg)`;

  requestAnimationFrame(updateWatch);
}

const themes = [
  { name: "Ocean", accent: "#00aaff", glow: "#0088ff", second: "#ff2d86", minute: "#00d9ff" },
  { name: "Purple", accent: "#a855f7", glow: "#9333ea", second: "#22d3ee", minute: "#c084fc" },
  { name: "Emerald", accent: "#00e5a8", glow: "#00a875", second: "#ffb703", minute: "#34d399" },
  { name: "Rose", accent: "#ff3d81", glow: "#db2777", second: "#00d9ff", minute: "#fb7185" },
  { name: "Gold", accent: "#ffb000", glow: "#f59e0b", second: "#a855f7", minute: "#fcd34d" },
  { name: "Ice", accent: "#67e8f9", glow: "#0891b2", second: "#818cf8", minute: "#a5f3fc" },
  { name: "Cyber", accent: "#39ff14", glow: "#16a34a", second: "#ff00aa", minute: "#84ff65" },
  { name: "Crimson", accent: "#ef4444", glow: "#b91c1c", second: "#facc15", minute: "#fb7185" },
  { name: "Sunset", accent: "#ff7a00", glow: "#ea580c", second: "#ec4899", minute: "#fdba74" },
  { name: "Aurora", accent: "#8b5cf6", glow: "#4f46e5", second: "#22c55e", minute: "#38bdf8" },
  { name: "Galaxy", accent: "#7c3aed", glow: "#5b21b6", second: "#f472b6", minute: "#c4b5fd" },
  { name: "Lime", accent: "#a3e635", glow: "#65a30d", second: "#14b8a6", minute: "#bef264" },
  { name: "Silver", accent: "#e2e8f0", glow: "#94a3b8", second: "#60a5fa", minute: "#f8fafc" },
  { name: "Plasma", accent: "#d946ef", glow: "#a21caf", second: "#06b6d4", minute: "#f0abfc" },
  { name: "Midnight", accent: "#2563eb", glow: "#1e40af", second: "#f43f5e", minute: "#60a5fa" }
];

let currentTheme = 0;
const dialStyles = ["dial-neon", "dial-holo", "dial-stealth", "dial-solar", "dial-classic"];
let currentDial = 0;

function applyDial(index) {
  currentDial = (index + dialStyles.length) % dialStyles.length;
  const watch = document.querySelector(".watch");
  dialStyles.forEach((style) => watch.classList.remove(style));
  watch.classList.add(dialStyles[currentDial]);
  document.getElementById("styleButton").textContent =
    dialStyles[currentDial].replace("dial-", "").toUpperCase();
  localStorage.setItem("nexora-dial", String(currentDial));
}

function applyTheme(index) {
  currentTheme = (index + themes.length) % themes.length;
  const theme = themes[currentTheme];
  const watch = document.querySelector(".watch");

  watch.style.borderColor = theme.accent;
  watch.style.boxShadow = `0 0 30px ${theme.glow}`;
  watch.style.setProperty("--accent", theme.accent);
  watch.style.setProperty("--glow", theme.glow);

  document.querySelector(".time").style.color = theme.accent;
  document.querySelector(".time").style.textShadow =
    `0 0 16px ${theme.accent}`;
  document.querySelector(".minute-hand").style.background = theme.minute;
  document.querySelector(".minute-hand").style.boxShadow =
    `0 0 8px ${theme.minute}`;
  document.querySelector(".major").style.background = theme.accent;
  document.querySelector(".second-hand").style.background = theme.second;
  document.querySelector(".second-hand").style.boxShadow =
    `0 0 8px ${theme.second}`;
  document.querySelector(".center-pin").style.background = theme.second;
  document.querySelector(".center-pin").style.boxShadow =
    `0 0 10px ${theme.second}`;
  document.querySelectorAll(".major").forEach((tick) => {
    tick.style.background = theme.accent;
    tick.style.boxShadow = `0 0 5px ${theme.accent}`;
  });

  const themeButton = document.getElementById("themeButton");
  themeButton.textContent = `${theme.name} Theme`;
  themeButton.dataset.theme = theme.name;
  localStorage.setItem("nexora-theme", String(currentTheme));

  watch.classList.remove("theme-flash");
  void watch.offsetWidth;
  watch.classList.add("theme-flash");
}

function changeColor() {
  applyTheme(currentTheme + 1);
}

createTicks();
updateWatch();
document.getElementById("themeButton").addEventListener("click", changeColor);
document.getElementById("styleButton").addEventListener("click", () => applyDial(currentDial + 1));

const savedTheme = Number(localStorage.getItem("nexora-theme"));
applyTheme(Number.isInteger(savedTheme) ? savedTheme : 0);
const savedDial = Number(localStorage.getItem("nexora-dial"));
applyDial(Number.isInteger(savedDial) ? savedDial : 0);