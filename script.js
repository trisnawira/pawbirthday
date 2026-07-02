/* =========================================================
   ⚙️  CONFIG — edit bagian ini sesuai kebutuhanmu
   ========================================================= */
const CONFIG = {
  pin: "0207",                 // PIN jawaban (misal DDMM tanggal lahir, cth "1508")
  clueText: "tanggal lahirmu (DDMM)",
  revealTitle: "today, this pretty girl turns 22!",
  photoCaption: "thank you for being part of my days and making them feel special sowwy pke foto ini ak liat keren soalnya kalceerr",
  doodleEmojis: ["💙", "⭐", "✨", "💫"],
  doodleCount: 22
};

/* =========================================================
   INIT
   ========================================================= */
document.getElementById("clueText").textContent = CONFIG.clueText;
document.getElementById("revealTitle").textContent = CONFIG.revealTitle;
document.getElementById("photoCaption").textContent = CONFIG.photoCaption;

/* ---------- Screen order + progress trail ---------- */
const screenOrder = [
  "screen-pin", "screen-ready", "screen-reveal", "screen-readslow",
  "screen-photo", "screen-song", "screen-spotify", "screen-letter"
];

const trailEl = document.getElementById("progressTrail");
screenOrder.forEach((id, i) => {
  if (id === "screen-pin") return; // pin screen isn't part of the "fun" trail
  const dot = document.createElement("span");
  dot.className = "dot";
  dot.dataset.for = id;
  trailEl.appendChild(dot);
});

function updateTrail(activeId) {
  const idx = screenOrder.indexOf(activeId);
  document.querySelectorAll(".progress-trail .dot").forEach(dot => {
    const dotIdx = screenOrder.indexOf(dot.dataset.for);
    dot.classList.toggle("done", dotIdx <= idx && dotIdx !== -1);
  });
}

function goTo(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  updateTrail(id);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Wire up every [data-next] button */
document.querySelectorAll("[data-next]").forEach(btn => {
  btn.addEventListener("click", () => goTo(btn.dataset.next));
});

/* "noo" button playfully dodges / then still lets them continue */
const noBtn = document.getElementById("noBtn");
let noClicks = 0;
noBtn.addEventListener("click", () => {
  noClicks++;
  if (noClicks < 3) {
    const dx = (Math.random() - 0.5) * 120;
    const dy = (Math.random() - 0.5) * 40;
    noBtn.style.transform = `translate(${dx}px, ${dy}px)`;
  } else {
    goTo("screen-reveal"); // give up dodging, let them in anyway
  }
});

/* Replay */
document.getElementById("replayBtn").addEventListener("click", () => {
  goTo("screen-pin");
  resetPin();
  noClicks = 0;
  noBtn.style.transform = "translate(0,0)";
});

/* =========================================================
   PIN KEYPAD
   ========================================================= */
const keypadEl = document.getElementById("keypad");
const pinDotsEl = document.getElementById("pinDots");
const pinError = document.getElementById("pinError");
let enteredPin = "";

// build dots to match pin length
CONFIG.pin.split("").forEach(() => {
  const d = document.createElement("span");
  d.className = "pd";
  pinDotsEl.appendChild(d);
});

const keyLayout = ["1","2","3","4","5","6","7","8","9","","0","del"];
keyLayout.forEach(k => {
  const b = document.createElement("button");
  if (k === "") {
    b.className = "key key-empty";
  } else if (k === "del") {
    b.className = "key key-del";
    b.textContent = "⌫";
    b.addEventListener("click", () => {
      enteredPin = enteredPin.slice(0, -1);
      renderPinDots();
    });
  } else {
    b.className = "key";
    b.textContent = k;
    b.addEventListener("click", () => {
      if (enteredPin.length >= CONFIG.pin.length) return;
      enteredPin += k;
      renderPinDots();
      if (enteredPin.length === CONFIG.pin.length) checkPin();
    });
  }
  keypadEl.appendChild(b);
});

function renderPinDots() {
  const dots = pinDotsEl.querySelectorAll(".pd");
  dots.forEach((d, i) => d.classList.toggle("filled", i < enteredPin.length));
}

function checkPin() {
  if (enteredPin === CONFIG.pin) {
    pinError.classList.remove("show");
    setTimeout(() => goTo("screen-ready"), 250);
  } else {
    pinError.classList.add("show");
    setTimeout(() => {
      enteredPin = "";
      renderPinDots();
      pinError.classList.remove("show");
    }, 700);
  }
}

function resetPin() {
  enteredPin = "";
  renderPinDots();
}

/* =========================================================
   FLOATING BACKGROUND DOODLES
   ========================================================= */
const bg = document.getElementById("bgDoodles");
for (let i = 0; i < CONFIG.doodleCount; i++) {
  const el = document.createElement("span");
  el.className = "doodle";
  el.textContent = CONFIG.doodleEmojis[Math.floor(Math.random() * CONFIG.doodleEmojis.length)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = 14 + Math.random() * 18 + "px";
  const duration = 9 + Math.random() * 10;
  el.style.animationDuration = duration + "s";
  el.style.animationDelay = -Math.random() * duration + "s";
  bg.appendChild(el);
}
