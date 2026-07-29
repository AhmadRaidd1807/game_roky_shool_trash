"use strict";

(() => {
  const SAVE_KEY = "roky-cleanup-save-v1";
  const button = document.querySelector("[data-settings-button]");
  if (!button) return;

  const readSave = () => {
    try {
      return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
    } catch {
      return {};
    }
  };

  const writeSave = save => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  };

  const overlay = document.createElement("div");
  overlay.className = "settings-overlay";
  overlay.innerHTML = `<section class="settings-card" role="dialog" aria-modal="true" aria-label="Pengaturan"><button class="settings-close" aria-label="Tutup">x</button><h2>Pengaturan</h2><label><span>BGM</span><input data-setting="bgmVolume" type="range" min="0" max="100"></label><label><span>SFX</span><input data-setting="sfxVolume" type="range" min="0" max="100"></label><button class="settings-fullscreen" type="button">Mode Full Screen</button></section>`;
  document.body.append(overlay);

  const bgm = overlay.querySelector('[data-setting="bgmVolume"]');
  const sfx = overlay.querySelector('[data-setting="sfxVolume"]');
  const fullscreenButton = overlay.querySelector(".settings-fullscreen");

  function syncFullscreenLabel() {
    const save = readSave();
    fullscreenButton.textContent = save.fullscreen ? "Matikan Full Screen" : "Mode Full Screen";
  }

  function open() {
    const save = readSave();
    bgm.value = (save.bgmVolume ?? 0.4) * 100;
    sfx.value = (save.sfxVolume ?? 0.75) * 100;
    syncFullscreenLabel();
    overlay.classList.add("open");
  }

  function close() {
    overlay.classList.remove("open");
  }

  function update(key, value) {
    const save = readSave();
    save[key] = value;
    writeSave(save);
    document.dispatchEvent(new CustomEvent("roky-settings-change", { detail: save }));
    document.querySelectorAll("audio").forEach(audio => {
      audio.volume = audio.id === "bgm" ? (save.bgmVolume ?? 0.4) : (save.sfxVolume ?? 0.75);
    });
  }

  function setFullscreenPreference(enabled) {
    const save = readSave();
    save.fullscreen = enabled;
    writeSave(save);
    syncFullscreenLabel();
    document.dispatchEvent(new CustomEvent("roky-settings-change", { detail: save }));
  }

  function ensureFullscreenFromSave() {
    if (window.rokyRequestSavedFullscreen) {
      window.rokyRequestSavedFullscreen();
      return;
    }
    const save = readSave();
    if (!save.fullscreen || document.fullscreenElement) return;
    document.documentElement.requestFullscreen?.().catch(() => {});
  }

  async function toggleFullscreen() {
    if (document.fullscreenElement) {
      await document.exitFullscreen?.().catch(() => {});
      setFullscreenPreference(false);
      return;
    }

    await document.documentElement.requestFullscreen?.().catch(() => {});
    setFullscreenPreference(!!document.fullscreenElement);
  }

  button.addEventListener("click", open);
  overlay.querySelector(".settings-close").addEventListener("click", close);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) close();
  });

  bgm.addEventListener("input", event => update("bgmVolume", +event.target.value / 100));
  sfx.addEventListener("input", event => update("sfxVolume", +event.target.value / 100));
  fullscreenButton.addEventListener("click", toggleFullscreen);

  document.addEventListener("fullscreenchange", () => {
    syncFullscreenLabel();
  });

  document.addEventListener("pointerdown", ensureFullscreenFromSave, { once: true });
  document.addEventListener("keydown", ensureFullscreenFromSave, { once: true });
})();
