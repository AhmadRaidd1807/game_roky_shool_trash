"use strict";

const SAVE_KEY = "roky-cleanup-save-v1";
const BASE = "assets/image/ASSET_GAMBAR_GAME_ROKY/";

const scenes = {
  prologue: {
    bgm: "Audio/sound menegangkan.mp3",
    steps: [
      ["Narator", "Sore hari setelah jam pelajaran selesai, Roky berjalan sendirian melewati lorong sekolah yang sepi.", "Sin 1/Gambar1.png"],
      ["Roky", "Huft... akhirnya pulang juga. Capek banget hari ini.", "Sin 1/Gambar1.png"],
      ["Narator", "Roky membuang bungkus makanan sembarangan ke lantai.", "Sin 1/Gambar2.png"],
      ["Roky", "Ah, nanti juga ada yang bersihin.", "Sin 1/Gambar2.png"],
      ["Narator", "Tiba-tiba terdengar suara misterius dari arah tong sampah.", "Sin 1/gambar_3.png"],
      ["Suara Misterius", "Rokyyy... Rokyyy...", "Sin 1/gambar_3.png", "Audio/auman_awal_0s_12s.mp3"],
      ["Roky", "Hah? Siapa itu?", "Sin 1/gambar_3.png"],
      ["Suara Misterius", "Rokyyy... kemarilah...", "Sin 1/gambar_3.png"],
      ["Narator", "Roky mendekati tong sampah dengan takut.", "Sin 1/gambar_3.png"],
      ["Roky", "Apa cuma perasaanku ya...?", "Sin 1/gambar_3.png"],
      ["Narator", "Tong sampah bergetar hebat. Asap hitam keluar dari dalamnya.", "Sin 1/gambar_3.png"],
      ["Roky", "Apa-apaan itu?!", "Sin 1/gambar_3.png"],
      ["Narator", "Korokos muncul dari dalam tong sampah.", "Sin 1/gambar4.png"],
      ["Korokos", "AKU KOROKOS! Monster yang lahir dari sampah dan lingkungan kotor!", "Sin 1/gambar4.png", "Audio/monster_roar_12s_28s.mp3"],
      ["Roky", "M-Monster?! Jangan dekat-dekat!", "Sin 1/gambar4.png"],
      ["Korokos", "Kau telah mengotori sekolah ini selama berhari-hari. Sekarang kau harus menerima akibatnya!", "Sin 1/gambar4.png"],
      ["Roky", "Tolong! Aku janji tidak akan mengulanginya lagi!", "Sin 1/gambar4.png"],
      ["Korokos", "Terlambat!", "Sin 1/gambar5.png"],
      ["Narator", "Korokos menangkap Roky dengan tangan sampahnya.", "Sin 1/gambar5.png"],
      ["Roky", "Aaaaaaa!! Tolooooong!", "Sin 1/gambar5.png"],
      ["Narator", "Pak Bima melihat Roky ditangkap dari kejauhan, tetapi ia tidak sempat menyelamatkannya.", "Sin 1/gambar6.png"],
      ["Narator", "Korokos dan Roky menghilang dalam asap hitam.", "Sin 1/gambar7.png"],
      ["Narator", "Roky dibawa ke tempat misterius oleh Korokos. Bisakah seseorang menyelamatkannya?", "Sin 1/gambar7.png"]
    ]
  },
  mission: {
    bgm: "Audio/sound utama 1.mp3",
    steps: [
      ["Narator", "Keesokan harinya, Levi datang ke sekolah seperti biasa. Namun suasana sekolah terasa berbeda. Banyak sampah berserakan dan Roky tidak terlihat di mana pun.", "Sin 2/ChatGPT Image 15 Jun 2026, 19.39.16.png"],
      ["Levi", "Hmm... aneh. Roky belum datang juga. Biasanya dia sudah ada di sini.", "Sin 2/ChatGPT Image 15 Jun 2026, 19.42.40.png"],
      ["Narator", "Pak Bima berjalan menghampiri Levi.", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Pak Bima", "Levi, sepertinya ada masalah besar.", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Levi", "Pak Bima? Memangnya ada apa?", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Pak Bima", "Kemarin sore di saat seluruh siswa sudah pulang, Korokos muncul lagi.", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Levi", "Korokos? Monster dari legenda sekolah itu?", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Pak Bima", "Benar. Dan dia telah membawa Roky karena tidak peduli terhadap kebersihan sekolah.", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Levi", "Apa? Kita harus menolongnya!", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Pak Bima", "Korokos hanya bisa dikalahkan jika lingkungan sekolah kembali bersih.", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Levi", "Lalu apa yang harus saya lakukan, Pak?", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Pak Bima", "Bersihkan setiap area sekolah. Kumpulkan koin yang kamu dapatkan dari setiap tugas.", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Levi", "Baik, Pak! Saya akan membersihkan semuanya.", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Pak Bima", "Semangat, Levi. Nasib Roky sekarang ada di tanganmu.", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Levi", "Saya tidak akan menyerah! Saya akan menyelamatkan Roky!", "Sin 2/ChatGPT Image 15 Jun 2026, 20.05.16.png"],
      ["Narator", "Perjalanan Levi dimulai. Bersihkan sekolah, kumpulkan koin, dan selamatkan Roky dari Korokos!", "Sin 2/ChatGPT Image 15 Jun 2026, 20.07.00.png"]
    ]
  },
  ending: {
    bgm: "Audio/sound utama 1.mp3",
    steps: [
      ["Narator", "Setelah berhasil membersihkan seluruh area sekolah dan mengumpulkan semua koin, Levi akhirnya mendapatkan kunci untuk menyelamatkan Roky.", "Sin 3/ChatGPT Image 15 Jun 2026, 20.21.55.png"],
      ["Levi", "Pak Bima, aku berhasil mengumpulkan semua koin dan mendapatkan kuncinya!", "Sin 3/ChatGPT Image 15 Jun 2026, 20.35.16.png"],
      ["Pak Bima", "Kerja bagus, Levi. Sekarang bebaskan Roky.", "Sin 3/ChatGPT Image 15 Jun 2026, 20.35.16.png"],
      ["Narator", "Levi memasukkan kunci dan membuka gembok kurungan.", "Sin 3/ChatGPT Image 15 Jun 2026, 20.19.15.png"],
      ["Narator", "Pintu kurungan terbuka dan Roky keluar.", "Sin 3/Roky_ngebebasin_16x9.png"],
      ["Roky", "Levi! Terima kasih sudah menyelamatkanku.", "Sin 3/Roky_rangkul_16x9_tanpa_blur.png"],
      ["Levi", "Jangan ulangi kesalahanmu lagi, Roky.", "Sin 3/Roky_rangkul_16x9_tanpa_blur.png"],
      ["Roky", "Aku janji. Mulai sekarang aku akan menjaga kebersihan sekolah dan mengajak teman-temanku melakukan hal yang sama.", "Sin 3/Roky_rangkul_16x9_tanpa_blur.png"],
      ["Pak Bima", "Itulah pelajaran yang paling penting. Sekolah yang bersih adalah tanggung jawab kita bersama.", "Sin 3/Roky_rangkul_16x9_tanpa_blur.png"],
      ["Narator", "Roky telah belajar dari kesalahannya. Sejak hari itu, ia menjadi siswa yang lebih peduli terhadap lingkungan dan kebersihan sekolah.", "Sin 3/Roky_rangkul_16x9_tanpa_blur.png"],
      ["Narator", "TAMAT", "Sin 3/Roky_rangkul_16x9_tanpa_blur.png"]
    ]
  }
};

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
  save = JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
  if (!save.fullscreen || document.fullscreenElement) return;
  document.documentElement.requestFullscreen?.().catch(() => {});
}

const params = new URLSearchParams(location.search);
const key = params.get("scene") || "prologue";
const scene = scenes[key] || scenes.prologue;
let index = 0;

const image = document.querySelector("#sceneImage");
const speaker = document.querySelector("#speaker");
const text = document.querySelector("#dialogueText");
const progress = document.querySelector("#progressText");
const next = document.querySelector("#nextButton");
const bgm = document.querySelector("#bgm");
const soundState = document.querySelector("#storySoundState");
const soundImage = document.querySelector("#soundImage");

bgm.volume = save.bgmVolume ?? 0.4;

function musicForStep() {
  if (key === "prologue") {
    return "Audio/sound menegangkan.mp3";
  }
  if (key === "ending") {
    return "Audio/sound menegangkan.mp3";
  }
  if (key === "mission") {
    return index >= 5 && index <= 9 ? "Audio/sound menegangkan.mp3" : "Audio/sound utama 1.mp3";
  }
  return scene.bgm;
}

function syncMusic() {
  const source = BASE + musicForStep();
  const current = decodeURI(bgm.currentSrc || bgm.src);
  if (!current.endsWith(musicForStep())) {
    bgm.src = source;
    bgm.load();
    if (!save.muted) bgm.play().catch(() => {});
  }
}

function showStep() {
  const step = scene.steps[index];
  speaker.textContent = step[0];
  text.textContent = step[1];
  image.style.backgroundImage = `url("${BASE + step[2]}")`;
  progress.textContent = `${index + 1} / ${scene.steps.length}`;
  next.textContent = index === scene.steps.length - 1
    ? (key === "ending" ? "SELESAI" : "MULAI ▶")
    : "LANJUT ▶";
  syncMusic();
}

function finishScene() {
  if (key === "prologue") {
    save.prologueSeen = true;
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    window.rokyMarkFullscreenNavigation?.();
    location.href = "menu_level.html";
  } else if (key === "mission") {
    save.missionSeen = true;
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    window.rokyMarkFullscreenNavigation?.();
    location.href = "levels/level1.html";
  } else {
    save.endingSeen = true;
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    window.rokyMarkFullscreenNavigation?.();
    location.href = "index.html";
  }
}

function advance() {
  if (index < scene.steps.length - 1) {
    index++;
    showStep();
  } else {
    finishScene();
  }
}

next.addEventListener("click", advance);
document.querySelector("#skipButton").addEventListener("click", finishScene);
document.querySelector("#soundButton").addEventListener("click", () => {
  save.muted = !save.muted;
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  soundState.textContent = save.muted ? "×" : "♪";
  document.querySelector("#soundButton").classList.toggle("muted", !!save.muted);
  soundImage.src = `${BASE}Asset Fitur/${save.muted ? "6" : "5"}-removebg-preview.png`;
  if (save.muted) {
    bgm.pause();
  } else {
    bgm.play().catch(() => {});
  }
});
document.addEventListener("keydown", event => {
  if (event.key === " " || event.key === "Enter") advance();
});
document.addEventListener("pointerdown", () => {
  ensureFullscreenFromSave();
  if (!save.muted) bgm.play().catch(() => {});
}, { once: true });
document.addEventListener("keydown", ensureFullscreenFromSave, { once: true });

soundState.textContent = save.muted ? "×" : "♪";
document.querySelector("#soundButton").classList.toggle("muted", !!save.muted);
soundImage.src = `${BASE}Asset Fitur/${save.muted ? "6" : "5"}-removebg-preview.png`;
showStep();
if (!save.muted) bgm.play().catch(() => {});
document.addEventListener("roky-settings-change", event => {
  save = event.detail;
  bgm.volume = save.bgmVolume ?? 0.4;
});
