"use strict";

(() => {
  const SAVE_KEY = "roky-cleanup-save-v1";
  const NAV_KEY = "roky-fullscreen-nav";

  function readSave() {
    try {
      return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function wantsFullscreen() {
    const save = readSave();
    return !!save.fullscreen || sessionStorage.getItem(NAV_KEY) === "1";
  }

  function markNavigation() {
    if (readSave().fullscreen) sessionStorage.setItem(NAV_KEY, "1");
  }

  async function requestSavedFullscreen() {
    if (!wantsFullscreen() || document.fullscreenElement) return true;
    try {
      await document.documentElement.requestFullscreen?.();
    } catch {}
    const success = !!document.fullscreenElement;
    if (success) {
      sessionStorage.removeItem(NAV_KEY);
    }
    return success;
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (link && !link.target) markNavigation();
  }, true);

  window.addEventListener("beforeunload", () => {
    if (readSave().fullscreen) sessionStorage.setItem(NAV_KEY, "1");
  });

  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) {
      sessionStorage.removeItem(NAV_KEY);
    }
  });

  window.rokyMarkFullscreenNavigation = markNavigation;
  window.rokyRequestSavedFullscreen = requestSavedFullscreen;
})();
