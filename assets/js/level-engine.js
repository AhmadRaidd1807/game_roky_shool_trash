"use strict";

const SAVE_KEY = "roky-cleanup-save-v1";
const ASSET = "../assets/image/ASSET_GAMBAR_GAME_ROKY/";
const CLEAN_TIME = 2000;
const FAIL_SCENE = `${ASSET}Ketika pemain gagal menyelesaikan level/ChatGPT Image 16 Jun 2026, 23.32.11.png`;
const TESTING_MODE = false;
const TESTING_SECONDS = 180;

const ORGANIC_TRASH = [
  "Asset Sampah/Sampah Organik/74052-removebg-preview.png",
  "Asset Sampah/Sampah Organik/IMG-20260615-WA0012(1)(1).png",
  "Asset Sampah/Sampah Organik/IMG-20260615-WA0012(1).png",
  "Asset Sampah/Sampah Organik/73987-removebg-preview.png",
  "Asset Sampah/Sampah Organik/73988-removebg-preview.png",
  "Asset Sampah/Sampah Organik/73979-removebg-preview.png"
];

const ANORGANIC_TRASH = [
  "Asset Sampah/Sampah Anorganik/74016-removebg-preview.png",
  "Asset Sampah/Sampah Anorganik/74008-removebg-preview.png",
  "Asset Sampah/Sampah Anorganik/74003-removebg-preview.png",
  "Asset Sampah/Sampah Anorganik/74014-removebg-preview.png",
  "Asset Sampah/Sampah Anorganik/WA_1781525181888.png",
  "Asset Sampah/Sampah Anorganik/74011-removebg-preview.png",
  "Asset Sampah/Sampah Anorganik/WA_1781525535279.png"
];

const SOLID_DIRT = [
  "Kotoran_padat/1.png",
  "Kotoran_padat/2.png",
  "Kotoran_padat/3.png",
  "Kotoran_padat/4.png",
  "Kotoran_padat/5.png",
  "Kotoran_padat/6.png",
  "Kotoran_padat/7.png",
  "Kotoran_padat/8.png",
  "Kotoran_padat/9.png",
  "Kotoran_padat/10.png"
];

const TOOL_IMAGES = {
  cloth: "Asset Alat Kebersihan/74146-removebg-preview.png",
  "screen-cloth": "Asset Alat Kebersihan/74146-removebg-preview.png",
  "large-cloth": "Asset Alat Kebersihan/74146-removebg-preview.png",
  broom: "Asset Alat Kebersihan/74156-removebg-preview.png",
  mop: "Asset Alat Kebersihan/74157-removebg-preview.png",
  brush: "Asset Alat Kebersihan/74158-removebg-preview.png",
  duster: "Asset Alat Kebersihan/74159-removebg-preview.png",
  vacuum: "Asset Alat Kebersihan/1.Penyedot Debu.png",
  cleaner: "Asset Alat Kebersihan/74158-removebg-preview.png",
  sponge: "Asset Alat Kebersihan/74146-removebg-preview.png",
  "broom-pan": "Asset Alat Kebersihan/74156-removebg-preview.png"
};

const LEVI = {
  base: "Karakter/Gerak_Karakter_Levi_Terbaru/",
  idle: "tegak_belakang-removebg-preview.png",
  idleByDirection: {
    down: "tegak_belakang-removebg-preview.png",
    left: "tegak_kiri-removebg-preview.png",
    up: "tegak_depan-removebg-preview.png",
    right: "tegak_kanan-removebg-preview.png"
  },
  down: [
    "7. Roky menghadap ke belakang ( tombol s ), kaki kanan di depan.png",
    "8. Roky menghadap ke belakang ( tombol s ) , kaki kiri di depan.png"
  ],
  left: [
    "3. Roky menghadap ke kiri ( tombol a ), kaki kanan di depan.png",
    "4. Roky menghadap ke kiri ( tombol a ), kaki kiri di depan.png"
  ],
  up: [
    "5. Roky menghadap ke depan ( tombol w ), kaki kanan di depan.png",
    "6. Roky menghadap ke depan ( tombol w ) , kaki kiri di depan.png"
  ],
  right: [
    "1. Roky menghadap ke kanan ( tombol d ), kaki kanan di depan.png",
    "2. Levi menghadap ke kanan ( tombol d ), kaki kiri di depan.png"
  ]
};

const BLOCKERS = {};

const LEVEL_CONFIG = {
  1: {
    room: "Ruang Kelas",
    seconds: 40,
    trash: 3,
    dirt: 2,
    tools: [["cloth", "Kain Lap"], ["broom", "Sapu"]],
    dirtTools: ["cloth", "broom"]
  },
  2: {
    room: "Lab Komputer",
    seconds: 60,
    trash: 5,
    dirt: 2,
    tools: [["screen-cloth", "Kain Lap Cairan Khusus"], ["vacuum", "Vakum"]],
    dirtTools: ["screen-cloth", "vacuum"]
  },
  3: {
    room: "Perpustakaan",
    seconds: 80,
    trash: 7,
    dirt: 2,
    tools: [["duster", "Kemoceng Bulu"], ["broom", "Sapu"]],
    dirtTools: ["duster", "broom"]
  },
  4: {
    room: "Toilet",
    seconds: 100,
    trash: 9,
    dirt: 3,
    tools: [["brush", "Sikat Kamar Mandi"], ["mop", "Alat Pel Lantai"]],
    dirtTools: ["brush", "mop"]
  },
  5: {
    room: "Kantin",
    seconds: 120,
    trash: 11,
    dirt: 3,
    tools: [["large-cloth", "Kain Lap Besar"], ["broom-pan", "Sapu"]],
    dirtTools: ["large-cloth", "broom-pan"]
  }
};

const level = Number(document.body.dataset.level);
const config = LEVEL_CONFIG[level];
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

if (TESTING_MODE) config.seconds = TESTING_SECONDS;

const tools = config.tools.map(([id, name]) => ({ id, name, image: TOOL_IMAGES[id] }));
const trashCount = TESTING_MODE ? Math.min(2, config.trash) : config.trash;
const dirtCount = TESTING_MODE ? 1 : config.dirt;
const organicCount = Math.ceil(trashCount / 2);
const anorganicCount = trashCount - organicCount;
const tasks = [
  { id: "organic", label: "Sampah organik ke tong hijau", count: organicCount },
  { id: "anorganic", label: "Sampah anorganik ke tong kuning", count: anorganicCount },
  { id: "dirt", label: "Membersihkan kotoran padat", count: dirtCount }
].filter(task => task.count > 0);

const state = {
  remaining: config.seconds,
  selectedTool: null,
  drag: null,
  timer: null,
  trashDrag: null,
  started: false,
  finished: false,
  total: tasks.reduce((sum, task) => sum + task.count, 0),
  done: Object.fromEntries(tasks.map(task => [task.id, 0])),
  player: { x: 50, y: 52 },
  keys: new Set(),
  stepFrame: 0,
  lastStepAt: 0,
  lastDirection: "down",
  focusObject: null
};

const audio = {
  bgm: new Audio(ASSET + "Audio/sound utama 1.mp3"),
  danger: new Audio(ASSET + "Audio/sound menegangkan.mp3"),
  click: new Audio(ASSET + "Audio/audio pop up klik button.mp3"),
  trash: new Audio(ASSET + "Audio/sound_meletakan_sampah_new.mp3"),
  trashFallback: new Audio(ASSET + "Audio/sound_meletakan_sampah.mp3"),
  wrongTrash: new Audio(ASSET + "Audio/Sound_Salah_taro_sampah.mp3"),
  wipe: new Audio(ASSET + "Audio/sound_kain_lap.mp3"),
  mop: new Audio(ASSET + "Audio/sound_megepel.mp3"),
  sweep: new Audio(ASSET + "Audio/Sound_menyapu_new.mp3"),
  scrub: new Audio(ASSET + "Audio/sound_menyikat.mp3"),
  vacuum: new Audio(ASSET + "Audio/sound_vakum.mp3"),
  lose: new Audio(ASSET + "Audio/sound_kalah.mp3"),
  win: new Audio(ASSET + "Audio/Sound Effect menang.mp3"),
  roar: new Audio(ASSET + "Audio/monster_roar_12s_28s.mp3")
};
audio.bgm.loop = true;
audio.danger.loop = true;

function readSave() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
  } catch {
    return {};
  }
}

function writeSave(save) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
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

function sequentialUnlock(completed) {
  let unlocked = 1;
  while (unlocked <= 4 && completed.includes(unlocked - 1)) unlocked++;
  return unlocked;
}

function time(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function play(name) {
  const save = readSave();
  if (save.muted) return;
  const item = audio[name];
  if (!item) return;
  item.volume = name === "bgm" || name === "danger" ? (save.bgmVolume ?? 0.4) : (save.sfxVolume ?? 0.75);
  item.currentTime = 0;
  item.play().catch(() => {
    if (name === "trash" && audio.trashFallback) {
      audio.trashFallback.volume = save.sfxVolume ?? 0.75;
      audio.trashFallback.currentTime = 0;
      audio.trashFallback.play().catch(() => {});
    }
  });
}

function toolSoundName(toolId) {
  if (toolId === "vacuum") return "vacuum";
  if (toolId === "mop") return "mop";
  if (["broom", "broom-pan"].includes(toolId)) return "sweep";
  if (["brush", "cleaner", "sponge"].includes(toolId)) return "scrub";
  if (["cloth", "screen-cloth", "large-cloth", "duster"].includes(toolId)) return "wipe";
  return null;
}

function startLoopingToolSound(toolId) {
  const save = readSave();
  if (save.muted) return;
  const name = toolSoundName(toolId);
  const item = name ? audio[name] : null;
  if (!item) return;
  item.loop = true;
  item.volume = save.sfxVolume ?? 0.75;
  item.currentTime = 0;
  item.play().catch(() => {});
}

function stopLoopingToolSound(toolId) {
  const name = toolSoundName(toolId);
  const item = name ? audio[name] : null;
  if (!item) return;
  item.loop = false;
  item.pause();
  item.currentTime = 0;
}

function render() {
  const save = readSave();
  $("#levelLabel").textContent = `LEVEL ${level}`;
  $("#roomLabel").textContent = config.room;
  $("#timerText").textContent = time(state.remaining);
  $("#coinText").textContent = Number(save.coins) || 0;
  $("#briefTitle").textContent = `Level ${level}: ${config.room}`;
  $("#briefTime").textContent = time(config.seconds);
  $("#briefTasks").innerHTML = tasks.map(task => `<li>${task.label}: <strong>${task.count}</strong></li>`).join("");
  $("#briefTools").textContent = `Alat tersedia: ${tools.map(tool => tool.name).join(", ")}`;
  $("#taskList").innerHTML = tasks.map(task => `<li data-row="${task.id}"><span>${task.label}</span><b><i data-count="${task.id}">0</i>/${task.count}</b></li>`).join("");
  $("#toolTray").innerHTML = tools.map(tool => `
    <button class="tool" data-tool="${tool.id}" type="button">
      <img src="${ASSET + tool.image}" alt="">
      <strong>${tool.name}</strong>
    </button>
  `).join("");
  renderFocusToolTray();
}

function toolForObject(index) {
  const allowed = config.dirtTools || tools.map(tool => tool.id);
  return allowed[index % allowed.length] || tools[0]?.id;
}

function renderFocusToolTray() {
  const focusTray = $("#focusToolTray");
  if (!focusTray) return;
  focusTray.innerHTML = tools.map(tool => `
    <button class="focus-tool" data-tool="${tool.id}" type="button">
      <img src="${ASSET + tool.image}" alt="${tool.name}">
    </button>
  `).join("");
}

function position(index, total) {
  const cols = Math.min(5, Math.max(3, Math.ceil(Math.sqrt(total * 1.25))));
  const row = Math.floor(index / cols);
  const col = index % cols;
  const rows = Math.ceil(total / cols);
  return {
    x: 20 + col * (58 / Math.max(cols - 1, 1)) + (row % 2 ? 3 : 0),
    y: 25 + row * (42 / Math.max(rows - 1, 1)) + ((index * 7) % 5)
  };
}

function makeObjects() {
  const list = [];
  for (let index = 0; index < organicCount; index++) {
    list.push({
      id: "organic",
      kind: "trash",
      category: "organic",
      label: "Sampah organik",
      image: ORGANIC_TRASH[index % ORGANIC_TRASH.length]
    });
  }
  for (let index = 0; index < anorganicCount; index++) {
    list.push({
      id: "anorganic",
      kind: "trash",
      category: "anorganic",
      label: "Sampah anorganik",
      image: ANORGANIC_TRASH[index % ANORGANIC_TRASH.length]
    });
  }
  for (let index = 0; index < dirtCount; index++) {
    list.push({
      id: "dirt",
      kind: "dirt",
      label: "Kotoran padat",
      tool: toolForObject(index),
      image: SOLID_DIRT[(index + level) % SOLID_DIRT.length]
    });
  }
  $("#objectsLayer").innerHTML = list.map((item, index) => {
    const pos = position(index, list.length);
    return `
      <button class="task-object ${item.kind === "trash" ? `trash-object ${item.category}` : "dirt-object"}"
        data-kind="${item.kind}" data-task="${item.id}" data-category="${item.category || ""}" data-tool="${item.tool || ""}" data-progress="0"
        style="left:${pos.x}%;top:${pos.y}%" title="${item.label}" type="button">
        <img class="object-img" src="${ASSET + item.image}" alt="${item.label}">
        <span class="clean-meter"><i></i></span>
      </button>
    `;
  }).join("");
}

function buildWorld() {
  makeObjects();
  $("#playArea").insertAdjacentHTML("beforeend", `
    <img class="player" id="player" src="${ASSET + LEVI.base + LEVI.idle}" data-sprite="${LEVI.idle}" alt="Levi" style="left:${state.player.x}%;top:${state.player.y}%">
    <div class="interaction-prompt" id="interactionPrompt">Klik benda, lalu gosok dengan alat selama 2 detik.</div>
    <div class="touch-controls">
      <button class="up" data-key="ArrowUp" type="button">UP</button>
      <button class="left" data-key="ArrowLeft" type="button">LEFT</button>
      <button class="down" data-key="ArrowDown" type="button">DOWN</button>
      <button class="right" data-key="ArrowRight" type="button">RIGHT</button>
    </div>
    <div class="trash-bins" id="trashBins">
      <div class="trash-bin organic-bin" data-bin="organic">
        <img src="${ASSET}Tong Sampah/Tong_organik.png" alt="Tong sampah organik">
      </div>
      <div class="trash-bin anorganic-bin" data-bin="anorganic">
        <img src="${ASSET}Tong Sampah/Tong_anorganik.png" alt="Tong sampah anorganik">
      </div>
    </div>
    <img class="korokos-arrival" src="${ASSET}Karakter/Korokos-removebg-preview.png" alt="">
    <div class="drag-tool" id="dragTool"><img alt=""></div>
    <div class="fail-scene" id="failScene"><img src="${FAIL_SCENE}" alt="Korokos menangkap Levi"></div>
    <div class="clean-focus" id="cleanFocus" aria-hidden="true">
      <button class="clean-close" id="cleanClose" type="button" aria-label="Tutup">x</button>
      <div class="clean-stage">
        <button class="focus-clean-object" id="focusCleanObject" type="button">
          <img id="focusCleanImage" alt="">
          <span class="clean-meter"><i></i></span>
        </button>
      </div>
      <div class="focus-tool-tray" id="focusToolTray"></div>
    </div>
  `);

  renderFocusToolTray();

  $$(".tool, .focus-tool").forEach(button => {
    button.addEventListener("click", () => selectTool(button.dataset.tool));
    button.addEventListener("pointerdown", event => beginToolDrag(event, button.dataset.tool));
  });

  $$(".task-object").forEach(object => {
    if (object.dataset.kind === "trash") {
      object.addEventListener("pointerdown", beginTrashDrag);
      return;
    }
    object.addEventListener("click", () => {
      openFocusObject(object);
    });
  });

  $("#cleanClose").onclick = closeFocusObject;
  $("#cleanFocus").addEventListener("click", event => {
    if (event.target === $("#cleanFocus")) closeFocusObject();
  });

  $$(".touch-controls button").forEach(button => {
    const down = event => {
      event.preventDefault();
      state.keys.add(button.dataset.key);
    };
    const up = event => {
      event.preventDefault();
      state.keys.delete(button.dataset.key);
    };
    button.addEventListener("pointerdown", down);
    button.addEventListener("pointerup", up);
    button.addEventListener("pointercancel", up);
  });
}

function setupBriefMentor() {
  const dialog = $("#briefOverlay .dialog");
  if (!dialog || dialog.querySelector(".brief-mentor")) return;
  dialog.insertAdjacentHTML("afterbegin", `
    <div class="brief-mentor">
      <img src="${ASSET}Karakter/Pak_Bima_New.png" alt="Pak Bima">
      <div class="brief-mentor-copy">
        <strong>Pak Bima</strong>
        <p>Levi, pisahkan sampah ke tong yang benar dan bersihkan kotoran padat dengan alat yang tersedia.</p>
      </div>
    </div>
  `);
}

function openFocusObject(object) {
  if (!state.started || state.finished || object.classList.contains("done") || object.dataset.kind === "trash") return;
  if (distanceTo(object) > 190) {
    toast("Dekati benda dulu, lalu klik untuk membersihkan.");
    return;
  }
  const task = tasks.find(item => item.id === object.dataset.task);
  const tool = tools.find(item => item.id === object.dataset.tool);
  const focus = $("#focusCleanObject");
  state.focusObject = object;
  focus.dataset.task = object.dataset.task;
  focus.dataset.tool = object.dataset.tool;
  focus.dataset.progress = object.dataset.progress || "0";
  focus.style.setProperty("--clean", `${Number(focus.dataset.progress) / CLEAN_TIME * 100}%`);
  focus.__sourceObject = object;
  $("#focusCleanImage").src = object.querySelector(".object-img").src;
  $("#focusCleanImage").alt = task?.label || "Benda";
  $("#cleanFocus").classList.add("open");
  $("#cleanFocus").setAttribute("aria-hidden", "false");
  if (tool) selectTool(tool.id);
  play("click");
}

function closeFocusObject() {
  $("#cleanFocus").classList.remove("open");
  $("#cleanFocus").setAttribute("aria-hidden", "true");
  state.focusObject = null;
}

function setupPauseMenu() {
  const pauseDialog = $("#pauseOverlay .dialog");
  pauseDialog.innerHTML = `
    <div class="dialog-icon">||</div>
    <h1>Permainan Dijeda</h1>
    <p>Pilih aksi yang ingin dilakukan.</p>
    <div class="dialog-actions pause-actions">
      <a class="action secondary" href="../menu_level.html">Menu Level</a>
      <a class="action secondary" href="level${level}.html">Replay</a>
      <button class="action" id="resumeButton" type="button">Lanjutkan</button>
    </div>
  `;
}

function selectTool(toolId) {
  state.selectedTool = toolId;
  $$(".tool, .focus-tool").forEach(button => button.classList.toggle("selected", button.dataset.tool === toolId));
  const tool = tools.find(item => item.id === toolId);
  if (tool) toast(`${tool.name} siap digunakan.`);
  play("click");
}

function playToolUseSound(toolId) {
  startLoopingToolSound(toolId);
}

function beginTrashDrag(event) {
  const object = event.currentTarget;
  if (!state.started || state.finished || object.classList.contains("done")) return;
  event.preventDefault();
  const rect = object.getBoundingClientRect();
  state.trashDrag = {
    object,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    startLeft: object.style.left,
    startTop: object.style.top
  };
  object.classList.add("dragging");
  object.style.left = `${rect.left}px`;
  object.style.top = `${rect.top}px`;
  object.style.width = `${rect.width}px`;
  object.style.height = `${rect.height}px`;
  object.style.position = "fixed";
  object.style.zIndex = "580";
  moveTrashObject(event.clientX, event.clientY);
  document.addEventListener("pointermove", trashDragMove);
  document.addEventListener("pointerup", endTrashDrag, { once: true });
  document.addEventListener("pointercancel", endTrashDrag, { once: true });
}

function moveTrashObject(x, y) {
  const drag = state.trashDrag;
  if (!drag) return;
  drag.object.style.left = `${x - drag.offsetX}px`;
  drag.object.style.top = `${y - drag.offsetY}px`;
}

function trashDragMove(event) {
  if (!state.trashDrag) return;
  moveTrashObject(event.clientX, event.clientY);
  const hovered = binAt(event.clientX, event.clientY);
  $$(".trash-bin").forEach(bin => {
    bin.classList.toggle("hover", bin === hovered);
  });
}

function binAt(x, y) {
  return $$(".trash-bin").find(bin => {
    const rect = bin.getBoundingClientRect();
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  }) || null;
}

function resetTrashObject(object, drag) {
  object.classList.remove("dragging");
  object.style.position = "";
  object.style.zIndex = "";
  object.style.width = "";
  object.style.height = "";
  object.style.left = drag.startLeft;
  object.style.top = drag.startTop;
}

function endTrashDrag(event) {
  const drag = state.trashDrag;
  if (!drag) return;
  state.trashDrag = null;
  document.removeEventListener("pointermove", trashDragMove);
  $$(".trash-bin").forEach(bin => bin.classList.remove("hover", "wrong"));
  const object = drag.object;
  const bin = event ? binAt(event.clientX, event.clientY) : null;
  if (bin && bin.dataset.bin === object.dataset.category) {
    cleanTrashObject(object);
    return;
  }
  if (bin) {
    bin.classList.add("wrong");
    setTimeout(() => bin.classList.remove("wrong"), 320);
  }
  play("wrongTrash");
  toast(object.dataset.category === "organic" ? "Masukkan sampah organik ke tong hijau." : "Masukkan sampah anorganik ke tong kuning.");
  resetTrashObject(object, drag);
}

function beginToolDrag(event, toolId) {
  if (!state.started || state.finished) return;
  event.preventDefault();
  selectTool(toolId);
  const tool = tools.find(item => item.id === toolId);
  state.drag = { toolId, target: null, lastX: event.clientX, lastY: event.clientY, lastTime: performance.now(), moved: false };
  const ghost = $("#dragTool");
  ghost.querySelector("img").src = ASSET + tool.image;
  ghost.classList.add("show");
  document.body.classList.add("tool-in-use");
  $$(`.tool[data-tool="${toolId}"], .focus-tool[data-tool="${toolId}"]`).forEach(item => item.classList.add("using"));
  playToolUseSound(toolId);
  moveToolGhost(event.clientX, event.clientY);
  document.addEventListener("pointermove", dragMove);
  document.addEventListener("pointerup", endToolDrag, { once: true });
  document.addEventListener("pointercancel", endToolDrag, { once: true });
}

function moveToolGhost(x, y) {
  const ghost = $("#dragTool");
  ghost.style.left = `${x}px`;
  ghost.style.top = `${y}px`;
}

function dragMove(event) {
  if (!state.drag) return;
  moveToolGhost(event.clientX, event.clientY);
  const now = performance.now();
  const travel = Math.hypot(event.clientX - state.drag.lastX, event.clientY - state.drag.lastY);
  const delta = now - state.drag.lastTime;
  state.drag.moved = travel > 2;
  state.drag.lastX = event.clientX;
  state.drag.lastY = event.clientY;
  state.drag.lastTime = now;

  const target = findObjectAt(event.clientX, event.clientY);
  $$(".task-object.cleaning").forEach(object => {
    if (object !== target) object.classList.remove("cleaning");
  });

  if (!target) {
    state.drag.target = null;
    return;
  }

  if (!target.__sourceObject && distanceTo(target) > 175) {
    target.classList.add("wrong");
    setTimeout(() => target.classList.remove("wrong"), 260);
    toast("Levi harus mendekati benda dulu.");
    return;
  }

  const required = target.dataset.tool;
  if (required !== state.drag.toolId) {
    target.classList.add("wrong");
    setTimeout(() => target.classList.remove("wrong"), 260);
    const tool = tools.find(item => item.id === required);
    toast(`Gunakan ${tool.name}.`);
    return;
  }

  if (travel < 2) return;
  state.drag.target = target;
  target.classList.add("cleaning");
  const progress = Math.min(CLEAN_TIME, Number(target.dataset.progress || 0) + delta);
  target.dataset.progress = String(progress);
  target.style.setProperty("--clean", `${progress / CLEAN_TIME * 100}%`);
  if (target.__sourceObject) target.__sourceObject.dataset.progress = String(progress);
  if (progress >= CLEAN_TIME) cleanObject(target);
}

function endToolDrag() {
  if (!state.drag) return;
  const toolId = state.drag.toolId;
  state.drag = null;
  stopLoopingToolSound(toolId);
  $("#dragTool").classList.remove("show");
  document.body.classList.remove("tool-in-use");
  $$(`.tool[data-tool="${toolId}"], .focus-tool[data-tool="${toolId}"]`).forEach(item => item.classList.remove("using"));
  $$(".task-object.cleaning").forEach(object => object.classList.remove("cleaning"));
  $(".focus-clean-object")?.classList.remove("cleaning");
  document.removeEventListener("pointermove", dragMove);
}

function findObjectAt(x, y) {
  if (state.focusObject && $("#cleanFocus").classList.contains("open")) {
    const focus = $("#focusCleanObject");
    const rect = focus.getBoundingClientRect();
    if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return focus;
    return null;
  }
  const objects = $$(".dirt-object:not(.done)");
  return objects.find(object => {
    const rect = object.getBoundingClientRect();
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  }) || null;
}

function cleanObject(object) {
  const source = object.__sourceObject || object;
  if (source.classList.contains("done")) return;
  if (state.drag?.toolId) stopLoopingToolSound(state.drag.toolId);
  state.done[source.dataset.task]++;
  source.classList.add("done");
  closeFocusObject();
  setTimeout(() => source.remove(), 380);
  updateProgress();
  if (doneTotal() === state.total) complete();
}

function cleanTrashObject(object) {
  if (object.classList.contains("done")) return;
  state.done[object.dataset.task]++;
  object.classList.add("done");
  play("trash");
  setTimeout(() => object.remove(), 240);
  updateProgress();
  if (doneTotal() === state.total) complete();
}

function actionSound(tool, task) {
  if (task === "trash") play("trash");
  else if (tool === "vacuum") play("vacuum");
  else if (tool === "mop") play("mop");
  else if (["broom", "broom-pan"].includes(tool)) play("sweep");
  else if (["brush", "cleaner", "sponge"].includes(tool)) play("scrub");
  else if (["cloth", "screen-cloth", "large-cloth", "duster"].includes(tool)) play("wipe");
  else if (tool === "book-basket") play("trash");
  else play("click");
}

function distanceTo(object) {
  const area = $("#playArea").getBoundingClientRect();
  const rect = object.getBoundingClientRect();
  const px = area.left + area.width * state.player.x / 100;
  const py = area.top + area.height * state.player.y / 100;
  return Math.hypot(px - (rect.left + rect.width / 2), py - (rect.top + rect.height / 2));
}

function setupInfoPanels() {
  const taskPanel = $(".task-panel");
  const hint = $(".hint");
  taskPanel.insertAdjacentHTML("afterbegin", '<button class="paper-close" aria-label="Tutup daftar tugas" type="button">x</button>');
  hint.insertAdjacentHTML("afterbegin", '<button class="paper-close" aria-label="Tutup arahan" type="button">x</button><h2>Arahan</h2>');
  $("#playArea").insertAdjacentHTML("beforeend", `
    <div class="info-buttons">
      <button id="taskToggle" type="button">Daftar Tugas</button>
      <button id="hintToggle" type="button">Arahan</button>
    </div>
  `);
  const close = () => {
    taskPanel.classList.remove("open");
    hint.classList.remove("open");
  };
  $("#taskToggle").onclick = () => {
    const shouldOpen = !taskPanel.classList.contains("open");
    close();
    taskPanel.classList.toggle("open", shouldOpen);
    play("click");
  };
  $("#hintToggle").onclick = () => {
    const shouldOpen = !hint.classList.contains("open");
    close();
    hint.classList.toggle("open", shouldOpen);
    play("click");
  };
  taskPanel.querySelector(".paper-close").onclick = close;
  hint.querySelector(".paper-close").onclick = close;
}

function doneTotal() {
  return Object.values(state.done).reduce((sum, value) => sum + value, 0);
}

function updateProgress() {
  const done = doneTotal();
  $("#progressText").textContent = `${done}/${state.total}`;
  $("#progressBar").style.width = `${done / state.total * 100}%`;
  tasks.forEach(task => {
    $(`[data-count="${task.id}"]`).textContent = state.done[task.id];
    $(`[data-row="${task.id}"]`).classList.toggle("complete", state.done[task.id] >= task.count);
  });
}

function hitsBlocker(x, y) {
  return (BLOCKERS[level] || []).some(zone =>
    x >= zone.x && x <= zone.x + zone.w &&
    y >= zone.y && y <= zone.y + zone.h
  );
}

function leviSpriteFor(direction, moving) {
  if (!moving) return LEVI.idleByDirection[direction] || LEVI.idle;
  const sprite = LEVI[direction] || LEVI.idle;
  if (Array.isArray(sprite)) {
    return sprite[state.stepFrame % sprite.length];
  }
  return sprite;
}

function preloadLeviSprites() {
  const files = new Set([LEVI.idle]);
  Object.values(LEVI.idleByDirection).forEach(file => files.add(file));
  ["down", "left", "up", "right"].forEach(direction => {
    (LEVI[direction] || []).forEach(file => files.add(file));
  });
  files.forEach(file => {
    const image = new Image();
    image.src = ASSET + LEVI.base + file;
  });
}

function movementLoop(now = 0) {
  if (state.started && !state.finished) {
    let dx = 0;
    let dy = 0;
    if (state.keys.has("ArrowLeft") || state.keys.has("a") || state.keys.has("A")) dx--;
    if (state.keys.has("ArrowRight") || state.keys.has("d") || state.keys.has("D")) dx++;
    if (state.keys.has("ArrowUp") || state.keys.has("w") || state.keys.has("W")) dy--;
    if (state.keys.has("ArrowDown") || state.keys.has("s") || state.keys.has("S")) dy++;

    const player = $("#player");
    if (dx || dy) {
      const mag = Math.hypot(dx, dy);
      const moveSpeed = 0.38;
      const nextX = Math.max(3, Math.min(94, state.player.x + dx / mag * moveSpeed));
      const nextY = Math.max(10, Math.min(88, state.player.y + dy / mag * moveSpeed));
      const canMoveX = !hitsBlocker(nextX, state.player.y);
      const canMoveY = !hitsBlocker(state.player.x, nextY);
      if (canMoveX) state.player.x = nextX;
      if (canMoveY) state.player.y = nextY;
      player.style.left = `${state.player.x}%`;
      player.style.top = `${state.player.y}%`;
      player.classList.add("moving");
      const direction = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? "left" : "right") : (dy < 0 ? "up" : "down");
      const changedDirection = state.lastDirection !== direction;
      state.lastDirection = direction;
      if (changedDirection) {
        state.stepFrame = 0;
        state.lastStepAt = now;
      } else if (!state.lastStepAt || now - state.lastStepAt >= 230) {
        state.stepFrame++;
        state.lastStepAt = now;
      }
      const file = leviSpriteFor(direction, true);
      if (player.dataset.sprite !== file) {
        player.src = ASSET + LEVI.base + file;
        player.dataset.sprite = file;
      }
    } else {
      player.classList.remove("moving");
      state.lastStepAt = 0;
      const file = leviSpriteFor(state.lastDirection, false);
      if (player.dataset.sprite !== file) {
        player.src = ASSET + LEVI.base + file;
        player.dataset.sprite = file;
      }
    }

    $$(".task-object").forEach(object => object.classList.toggle("near", distanceTo(object) < 175));
  }
  requestAnimationFrame(movementLoop);
}

function start() {
  state.started = true;
  $("#briefOverlay").classList.remove("open");
  play("bgm");
  state.timer = setInterval(() => {
    if (!state.started) return;
    state.remaining--;
    $("#timerText").textContent = time(Math.max(0, state.remaining));
    if (state.remaining === 10) {
      $("#timerBox").classList.add("danger");
      $("#playArea").classList.add("danger");
      audio.bgm.pause();
      play("danger");
      play("roar");
    }
    if (state.remaining <= 0) fail();
  }, 1000);
}

function complete() {
  if (state.finished) return;
  state.finished = true;
  clearInterval(state.timer);
  audio.bgm.pause();
  audio.danger.pause();
  const save = readSave();
  const completed = Array.isArray(save.completed) ? save.completed : [];
  const index = level - 1;
  const firstClear = !completed.includes(index);
  if (firstClear) {
    completed.push(index);
    save.coins = (Number(save.coins) || 0) + 10;
  }
  save.completed = completed;
  save.unlocked = sequentialUnlock(completed);
  writeSave(save);
  $("#resultIcon").textContent = "*";
  $("#resultTitle").textContent = "Level Selesai!";
  $("#resultMessage").textContent = `${config.room} sudah bersih dan Korokos semakin lemah.`;
  $("#rewardText").textContent = firstClear ? "+10 Koin" : "Level sudah pernah diselesaikan";
  const next = $("#nextButton");
  next.className = `action result-asset ${level === 5 ? "exchange-asset" : ""}`;
  next.setAttribute("aria-label", level < 5 ? "Level berikutnya" : "Tukar koin");
  next.innerHTML = `<img src="${ASSET}${level < 5 ? "Asset Fitur/2-removebg-preview.png" : "Asset Fitur/BUTTON_TUKAR_KOIN (1).png"}" alt="">`;
  next.href = level < 5 ? `level${level + 1}.html` : "../menu_level.html?open=exchange";
  $("#resultOverlay").classList.add("open");
  play("win");
}

function fail() {
  if (state.finished) return;
  state.finished = true;
  clearInterval(state.timer);
  audio.bgm.pause();
  audio.danger.pause();
  const monster = $(".korokos-arrival");
  const player = $("#player");
  $("#playArea").classList.add("danger", "caught");
  monster.style.left = `${state.player.x}%`;
  monster.style.top = `${state.player.y}%`;
  monster.style.bottom = "auto";
  player.classList.add("captured");
  closeFocusObject();
  play("roar");
  play("lose");
  setTimeout(() => {
    $("#failScene").classList.add("show");
  }, 950);
  setTimeout(() => {
    $("#resultIcon").innerHTML = `<img class="result-monster fail-art" src="${FAIL_SCENE}" alt="Korokos menangkap Levi">`;
    $("#resultTitle").textContent = "Levi Tertangkap!";
    $("#resultMessage").textContent = "Waktu habis. Korokos mengejar dan menangkap Levi sebelum semua tugas selesai.";
    $("#rewardText").textContent = "Ulangi level dan bergerak lebih cepat";
    const next = $("#nextButton");
    next.className = "action result-asset";
    next.setAttribute("aria-label", "Ulangi level");
    next.innerHTML = `<img src="${ASSET}Asset Fitur/3-removebg-preview.png" alt="">`;
    next.href = `level${level}.html`;
    $("#resultOverlay").classList.add("open");
  }, 1850);
}

function toast(text) {
  const toastBox = $("#toast");
  toastBox.textContent = text;
  toastBox.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toastBox.classList.remove("show"), 1700);
}

function access() {
  const save = readSave();
  const completed = Array.isArray(save.completed) ? save.completed : [];
  const unlocked = sequentialUnlock(completed);
  if (level > unlocked) location.replace("../menu_level.html");
}

access();
document.addEventListener("pointerdown", ensureFullscreenFromSave, { once: true });
document.addEventListener("keydown", ensureFullscreenFromSave, { once: true });
preloadLeviSprites();
render();
buildWorld();
setupBriefMentor();
setupInfoPanels();
setupPauseMenu();
updateProgress();
requestAnimationFrame(movementLoop);

document.addEventListener("keydown", event => {
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d", "W", "A", "S", "D"].includes(event.key)) {
    event.preventDefault();
    state.keys.add(event.key);
  }
});
document.addEventListener("keyup", event => state.keys.delete(event.key));

$("#startButton").onclick = start;
$("#pauseButton").onclick = () => {
  if (state.started && !state.finished) {
    state.started = false;
    $("#pauseOverlay").classList.add("open");
    audio.bgm.pause();
    audio.danger.pause();
  }
};
$("#resumeButton").onclick = () => {
  state.started = true;
  $("#pauseOverlay").classList.remove("open");
  play(state.remaining <= 10 ? "danger" : "bgm");
};

document.addEventListener("roky-settings-change", event => {
  const save = event.detail;
  audio.bgm.volume = save.bgmVolume ?? 0.4;
  audio.danger.volume = save.bgmVolume ?? 0.4;
  Object.entries(audio).forEach(([name, item]) => {
    if (name !== "bgm" && name !== "danger") item.volume = save.sfxVolume ?? 0.75;
  });
});
