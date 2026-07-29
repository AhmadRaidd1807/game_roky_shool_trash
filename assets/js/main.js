"use strict";

const SAVE_KEY = "roky-cleanup-save-v1";
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const defaultSave = {
  unlocked: 1,
  completed: [],
  coins: 0,
  hasKey: false,
  muted: false,
  bgmVolume: 0.4,
  sfxVolume: 0.75,
  prologueSeen: false,
  missionSeen: false,
  endingSeen: false,
  fullscreen: false
};

function readSave() {
  try {
    return { ...defaultSave, ...JSON.parse(localStorage.getItem(SAVE_KEY)) };
  } catch {
    return { ...defaultSave };
  }
}

function writeSave(save) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
}

let save = readSave();
const bgm = $("#bgm");
const clickSfx = $("#clickSfx");

function syncFullscreenLabel() {
  const button = $("#fullscreenButton");
  if (button) button.textContent = save.fullscreen ? "Matikan Full Screen" : "Mode Full Screen";
}

function ensureFullscreenFromSave() {
  if (window.rokyRequestSavedFullscreen) {
    window.rokyRequestSavedFullscreen();
    return;
  }
  save = readSave();
  if (!save.fullscreen || document.fullscreenElement) return;
  document.documentElement.requestFullscreen?.().catch(() => toast("Layar penuh tidak didukung."));
}

function sync() {
  save = readSave();
  $("#coinCount").textContent = save.coins;
  $("#soundState").textContent = save.muted ? "x" : "on";
  $("#soundToggle").classList.toggle("muted", save.muted);
  const soundImage = $("#soundImage");
  if (soundImage) {
    soundImage.src = `assets/image/ASSET_GAMBAR_GAME_ROKY/Asset Fitur/${save.muted ? "6" : "5"}-removebg-preview.png`;
  }
  bgm.volume = save.bgmVolume;
  clickSfx.volume = save.sfxVolume;
  if (save.muted) bgm.pause();
  syncFullscreenLabel();
}

function sound() {
  if (save.muted) return;
  clickSfx.currentTime = 0;
  clickSfx.play().catch(() => {});
}

function startMusic() {
  if (!save.muted) bgm.play().catch(() => {});
}

function openModal(id) {
  closeModal();
  $("#modalBackdrop").classList.add("open");
  $("#" + id).classList.add("open");
  if (id === "exchangeModal") updateExchange();
  sound();
}

function closeModal() {
  $("#modalBackdrop").classList.remove("open");
  $$(".modal").forEach(modal => modal.classList.remove("open"));
}

function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2000);
}

function updateExchange() {
  save = readSave();
  const ready = save.completed.length === 5 && save.coins >= 50 && !save.hasKey;
  $("#exchangeButton").disabled = !ready;
  $("#exchangeButton").textContent = save.hasKey ? "KUNCI SUDAH DIMILIKI" : "TUKAR 50 KOIN";
  $("#exchangeNote").textContent = save.hasKey
    ? "Roky telah diselamatkan."
    : save.completed.length < 5
      ? `Selesaikan semua level dahulu (${save.completed.length}/5).`
      : save.coins < 50
        ? `Koin belum cukup (${save.coins}/50).`
        : "Semua syarat terpenuhi. Saatnya membebaskan Roky!";
}

$("#playButton").onclick = () => {
  sound();
  window.rokyMarkFullscreenNavigation?.();
  location.href = save.prologueSeen ? "menu_level.html" : "story.html?scene=prologue";
};

$("#storyButton").onclick = () => {
  sound();
  window.rokyMarkFullscreenNavigation?.();
  location.href = "story.html?scene=prologue&replay=1";
};

$$("[data-modal]").forEach(button => {
  button.onclick = () => openModal(button.dataset.modal);
});

$$(".modal-close").forEach(button => {
  button.onclick = closeModal;
});

$("#modalBackdrop").onclick = event => {
  if (event.target === event.currentTarget) closeModal();
};

$("#soundToggle").onclick = () => {
  save.muted = !save.muted;
  writeSave(save);
  sync();
  if (!save.muted) startMusic();
};

$("#bgmVolume").value = save.bgmVolume * 100;
$("#sfxVolume").value = save.sfxVolume * 100;

$("#bgmVolume").oninput = event => {
  save.bgmVolume = +event.target.value / 100;
  writeSave(save);
  sync();
};

$("#sfxVolume").oninput = event => {
  save.sfxVolume = +event.target.value / 100;
  writeSave(save);
  sync();
};

$("#fullscreenButton").onclick = async () => {
  if (document.fullscreenElement) {
    await document.exitFullscreen?.().catch(() => toast("Layar penuh tidak didukung."));
    save.fullscreen = false;
  } else {
    await document.documentElement.requestFullscreen?.().catch(() => toast("Layar penuh tidak didukung."));
    save.fullscreen = !!document.fullscreenElement;
  }
  writeSave(save);
  syncFullscreenLabel();
};

$("#resetButton").onclick = () => {
  if (confirm("Hapus seluruh progres, koin, dan cerita?")) {
    localStorage.removeItem(SAVE_KEY);
    save = { ...defaultSave };
    sync();
    closeModal();
    toast("Progres berhasil dihapus.");
  }
};

$("#exchangeButton").onclick = () => {
  save = readSave();
  if (save.completed.length !== 5 || save.coins < 50 || save.hasKey) return;
  save.coins -= 50;
  save.hasKey = true;
  writeSave(save);
  sound();
  window.rokyMarkFullscreenNavigation?.();
  location.href = "story.html?scene=ending";
};

document.addEventListener("fullscreenchange", () => {
  syncFullscreenLabel();
});

document.addEventListener("pointerdown", () => {
  ensureFullscreenFromSave();
  startMusic();
}, { once: true });

document.addEventListener("keydown", ensureFullscreenFromSave, { once: true });

sync();

if (new URLSearchParams(location.search).get("open") === "exchange") {
  openModal("exchangeModal");
}
