"use strict";

const SAVE_KEY = "roky-cleanup-save-v1";
const BASE = "assets/image/ASSET_GAMBAR_GAME_ROKY/";
const levels = [
  { name: "Ruang Kelas", bg: "Button_Maps_Menu_Level/Level 1 (1).png" },
  { name: "Lab Komputer", bg: "Button_Maps_Menu_Level/Level 2 (1).png" },
  { name: "Perpustakaan", bg: "Button_Maps_Menu_Level/Level 3 (1).png" },
  { name: "Toilet", bg: "Button_Maps_Menu_Level/Level 4.png" },
  { name: "Kantin", bg: "Button_Maps_Menu_Level/Level 5.png" }
];

let save;
try {
  save = JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
} catch {
  save = {};
}

function ensureFullscreenFromSave() {
  if (window.rokyRequestSavedFullscreen) {
    window.rokyRequestSavedFullscreen();
    return;
  }
  if (!save.fullscreen || document.fullscreenElement) return;
  document.documentElement.requestFullscreen?.().catch(() => {});
}

save.completed = Array.isArray(save.completed) ? save.completed : [];
save.coins = +save.coins || 0;
save.unlocked = 1;
while (save.unlocked <= 4 && save.completed.includes(save.unlocked - 1)) save.unlocked++;

const nodes = document.querySelector("#levelNodes");
nodes.innerHTML = levels.map((item, index) => {
  const level = index + 1;
  const locked = level > save.unlocked;
  const done = save.completed.includes(index);
  return `
    <button class="level-node ${locked ? "locked" : ""} ${done ? "completed" : ""}"
      data-level="${level}" aria-label="Level ${level}: ${item.name}">
      <span class="level-picture" style="background-image:url('${BASE + item.bg}')">
        ${locked ? '<i class="lock">🔒</i>' : ""}
      </span>
      <span class="level-label">${done ? "✓ " : ""}LEVEL ${level}</span>
      <strong class="level-name">${item.name}</strong>
    </button>`;
}).join("");

nodes.insertAdjacentHTML("afterend", `
  <button class="carousel-arrow carousel-prev" aria-label="Level sebelumnya">‹</button>
  <button class="carousel-arrow carousel-next" aria-label="Level berikutnya">›</button>
  <div class="carousel-dots" aria-hidden="true">${levels.map(() => "<i></i>").join("")}</div>
`);

const cards = [...document.querySelectorAll(".level-node")];
const dots = [...document.querySelectorAll(".carousel-dots i")];
let active = Math.max(0, save.unlocked - 1);
let dragStart = null;

function renderCarousel() {
  const distance = innerWidth <= 850 ? 305 : 390;
  cards.forEach((card, index) => {
    const offset = index - active;
    card.style.setProperty("--offset", offset);
    card.style.setProperty("--shift", `${offset * distance}px`);
    card.style.setProperty("--angle", `${offset * -18}deg`);
    card.classList.toggle("active", offset === 0);
    card.classList.toggle("nearby", Math.abs(offset) === 1);
    card.setAttribute("tabindex", offset === 0 ? "0" : "-1");
  });
  dots.forEach((dot, index) => dot.classList.toggle("active", index === active));
  document.querySelector(".carousel-prev").disabled = active === 0;
  document.querySelector(".carousel-next").disabled = active === levels.length - 1;
}

function move(direction) {
  active = Math.max(0, Math.min(levels.length - 1, active + direction));
  renderCarousel();
}

cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    if (index !== active) {
      active = index;
      renderCarousel();
      return;
    }
    if (card.classList.contains("locked")) return;
    if (!save.muted) document.querySelector("#clickSfx").play().catch(() => {});
    const level = +card.dataset.level;
    window.rokyMarkFullscreenNavigation?.();
    location.href = level === 1 ? "story.html?scene=mission" : `levels/level${level}.html`;
  });
});

document.querySelector(".carousel-prev").onclick = () => move(-1);
document.querySelector(".carousel-next").onclick = () => move(1);
nodes.addEventListener("wheel", event => {
  event.preventDefault();
  move(event.deltaY > 0 || event.deltaX > 0 ? 1 : -1);
}, { passive: false });
nodes.addEventListener("pointerdown", event => { dragStart = event.clientX; });
nodes.addEventListener("pointerup", event => {
  if (dragStart === null) return;
  const delta = event.clientX - dragStart;
  if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
  dragStart = null;
});
document.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") move(-1);
  if (event.key === "ArrowRight") move(1);
});
addEventListener("resize", renderCarousel);

document.querySelector("#coinCount").textContent = save.coins;
document.querySelector("#progressNote").textContent = save.completed.length === 5
  ? "Semua ruangan bersih. Tukarkan 50 koin untuk kunci!"
  : `Progres misi: ${save.completed.length}/5 level selesai`;

const bgm = document.querySelector("#bgm");
const click = document.querySelector("#clickSfx");
bgm.volume = save.bgmVolume ?? .4;
click.volume = save.sfxVolume ?? .75;
document.querySelector("#soundIcon").textContent = save.muted ? "×" : "♪";
document.querySelector("#soundButton").classList.toggle("muted", !!save.muted);
document.querySelector("#soundImage").src = `${BASE}Asset Fitur/${save.muted ? "6" : "5"}-removebg-preview.png`;
document.querySelector("#soundButton").onclick = () => {
  save.muted = !save.muted;
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  document.querySelector("#soundIcon").textContent = save.muted ? "×" : "♪";
  document.querySelector("#soundButton").classList.toggle("muted", !!save.muted);
  document.querySelector("#soundImage").src = `${BASE}Asset Fitur/${save.muted ? "6" : "5"}-removebg-preview.png`;
  save.muted ? bgm.pause() : bgm.play().catch(() => {});
};
document.addEventListener("pointerdown", () => {
  ensureFullscreenFromSave();
  if (!save.muted) bgm.play().catch(() => {});
}, { once: true });
document.addEventListener("keydown", ensureFullscreenFromSave, { once: true });

const exchangeModal = document.querySelector("#exchangeMapModal");
const exchangeStatus = document.querySelector("#exchangeMapStatus");
const exchangeConfirm = document.querySelector("#exchangeMapConfirm");
function updateExchangeModal() {
  const complete = save.completed.length === 5;
  const ready = complete && save.coins >= 50 && !save.hasKey;
  exchangeConfirm.disabled = !ready;
  exchangeConfirm.textContent = save.hasKey ? "KUNCI SUDAH DIMILIKI" : "TUKAR 50 KOIN";
  exchangeStatus.textContent = save.hasKey ? "Kunci sudah didapatkan." :
    !complete ? `Selesaikan semua level dahulu (${save.completed.length}/5).` :
    save.coins < 50 ? `Koin belum cukup (${save.coins}/50).` : "Semua syarat terpenuhi!";
}
document.querySelector("#exchangeMapButton").onclick = () => {
  updateExchangeModal();
  exchangeModal.classList.add("open");
};
document.querySelector(".map-modal-close").onclick = () => exchangeModal.classList.remove("open");
exchangeModal.onclick = event => {
  if (event.target === exchangeModal) exchangeModal.classList.remove("open");
};
exchangeConfirm.onclick = () => {
  if (exchangeConfirm.disabled) return;
  save.coins -= 50;
  save.hasKey = true;
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  window.rokyMarkFullscreenNavigation?.();
  location.href = "story.html?scene=ending";
};
document.addEventListener("roky-settings-change", event => {
  save = event.detail;
  bgm.volume = save.bgmVolume ?? .4;
  click.volume = save.sfxVolume ?? .75;
});
if (new URLSearchParams(location.search).get("open") === "exchange") {
  updateExchangeModal();
  exchangeModal.classList.add("open");
}

renderCarousel();
