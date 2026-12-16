// main.js — Kasus Lentera Palsu: detektif pasar malam, 20 babak · 216 perbedaan.
// 4 alat detektif: Kaca Pembesar, Sinar UV, Kedip-Banding, Cap Bukti. Taruhan: fajar.

import { LEVELS, CHAPTERS, TOTAL_DIFFS, PANEL_W, PANEL_H, buildSceneItems } from "./scenes.js";
import { paintScene } from "./paint.js";
import { makeDifferences, differenceAt } from "./differences.js";
import { CASE_HOOK, chapterIntro, caseProgress } from "./story.js";
import { sfx, setSoundEnabled, isSoundEnabled } from "./audio.js";

const MODES = {
  santai: { label: "Santai", timePerDiff: 0, hints: 5, radiusScale: 1.15, missPenalty: 0 },
  kilat: { label: "Kilat", timePerDiff: 16, hints: 3, radiusScale: 1.0, missPenalty: 3 },
  ahli: { label: "Ahli", timePerDiff: 10, hints: 1, radiusScale: 0.8, missPenalty: 6 },
};

const $ = (id) => document.getElementById(id);
const leftCanvas = $("leftPanel"), rightCanvas = $("rightPanel");
const state = {
  level: 0, mode: "santai", items: [], twinItems: [], differences: [],
  score: 0, combo: 1, comboTimer: 0, mistakes: 0, hintsLeft: 5,
  timeLeft: Infinity, timeTotal: Infinity, playing: false, paused: false,
  hintDiff: null, hintUntil: 0, lens: false, uv: false, blink: false,
  hover: null, cursor: { x: 280, y: 220, panel: "left" },
  ripples: [], floaters: [], shakeUntil: 0, lastTickSecond: -1,
  stars: JSON.parse(localStorage.getItem("lentera-stars") || "[]"),
  evidence: JSON.parse(localStorage.getItem("lentera-evidence") || "[]"),
};

function offscreen(items) {
  const c = document.createElement("canvas");
  c.width = PANEL_W; c.height = PANEL_H;
  paintScene(c.getContext("2d"), LEVELS[state.level], state.level, items);
  return c;
}
let leftImage = null, rightImage = null;

function startLevel(levelIndex, keepScore = false) {
  state.level = levelIndex;
  const level = LEVELS[levelIndex];
  state.items = buildSceneItems(levelIndex);
  const made = makeDifferences(state.items, levelIndex, level.diffs);
  state.twinItems = made.twinItems;
  state.differences = made.differences;
  if (!keepScore) state.score = 0;
  state.combo = 1; state.mistakes = 0;
  state.hintsLeft = MODES[state.mode].hints;
  const per = MODES[state.mode].timePerDiff;
  state.timeTotal = per ? 30 + per * level.diffs : Infinity;
  state.timeLeft = state.timeTotal;
  state.playing = true; state.paused = false; state.hintDiff = null; state.ripples = []; state.floaters = [];
  leftImage = offscreen(state.items);
  rightImage = offscreen(state.twinItems);
  $("overlay").hidden = true;
  $("ticker").textContent = levelIndex % 5 === 0
    ? chapterIntro(CHAPTERS[level.chapter])
    : `Babak ${levelIndex + 1}: ${level.name} — ${level.diffs} bukti palsu menunggu dicap.`;
  updateHud();
}

function remaining() { return state.differences.filter((d) => !d.found).length; }

function updateHud() {
  const level = LEVELS[state.level];
  $("counter").textContent = remaining();
  $("levelName").textContent = `${state.level + 1} · ${level.name}`;
  $("score").textContent = state.score.toLocaleString("id-ID");
  $("combo").textContent = `×${state.combo}`;
  $("hintCount").textContent = state.hintsLeft;
  $("hintBtn").disabled = state.hintsLeft <= 0 || !state.playing;
  $("clock").textContent = state.timeLeft === Infinity ? "∞" : `${Math.ceil(state.timeLeft)} dtk`;
  const bar = $("timerBar");
  bar.style.width = state.timeTotal === Infinity ? "100%" : `${Math.max(0, state.timeLeft / state.timeTotal * 100)}%`;
  bar.classList.toggle("low", state.timeLeft !== Infinity && state.timeLeft <= 10);
  $("pips").innerHTML = state.differences
    .map((d) => `<span class="pip${d.found ? " found" : ""}"></span>`).join("");
  const foundTotal = state.evidence.reduce((a, b) => a + (b || 0), 0);
  $("caseText").textContent = caseProgress(foundTotal, TOTAL_DIFFS);
  $("caseFill").style.width = `${foundTotal / TOTAL_DIFFS * 100}%`;
}

function toast(text, color = "#2ecc71") {
  const el = $("toast");
  el.textContent = text; el.style.background = color; el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 1600);
}

function drawPanel(canvas, image, side) {
  const ctx = canvas.getContext("2d");
  ctx.save();
  if (performance.now() < state.shakeUntil) ctx.translate((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7);
  // Kedip-Banding: panel kembar berkedip jadi gambar asli 3×/detik — yang berubah melompat.
  const blinking = state.blink && side === "right" && Math.floor(performance.now() / 170) % 2 === 0;
  ctx.drawImage(blinking ? leftImage : image, 0, 0);
  if (state.blink && side === "right") {
    ctx.fillStyle = "#111827cc"; ctx.fillRect(10, 10, 196, 34);
    ctx.fillStyle = "#6ef3ff"; ctx.font = "bold 19px sans-serif";
    ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText("👁 KEDIP-BANDING", 20, 28);
  }
  // Sinar UV: ruangan digelapkan ungu, tinta cap pemalsu (bukti uv) berpendar.
  if (state.uv) {
    ctx.fillStyle = "#2a0a4acc"; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    for (const diff of state.differences) {
      if (diff.found || !diff.uv) continue;
      const g = ctx.createRadialGradient(diff.x, diff.y, 0, diff.x, diff.y, diff.radius * 1.5);
      g.addColorStop(0, "#e879f9ee"); g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.radius * 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fdf4ff"; ctx.font = "bold 22px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("✦", diff.x, diff.y);
    }
    ctx.fillStyle = "#f0abfc"; ctx.font = "bold 18px sans-serif";
    ctx.textAlign = "left"; ctx.fillText("🔦 SINAR UV", 16, PANEL_H - 20);
  }
  // Penanda cincin untuk setiap beda yang sudah ketemu — di kedua panel.
  for (const diff of state.differences) {
    if (!diff.found) continue;
    ctx.strokeStyle = "#2ecc71"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.radius * 0.82, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, diff.radius * 0.82 + 5, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#2ecc71"; ctx.beginPath();
    ctx.arc(diff.x + diff.radius * 0.58, diff.y - diff.radius * 0.58, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 15px sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("✓", diff.x + diff.radius * 0.58, diff.y - diff.radius * 0.57);
    // Cap Bukti detektif: label miring di bawah cincin.
    ctx.save();
    ctx.translate(diff.x, diff.y + diff.radius * 0.86); ctx.rotate(-0.14);
    ctx.fillStyle = "#dcfce7"; ctx.fillRect(-42, -10, 84, 20);
    ctx.strokeStyle = "#14532d"; ctx.lineWidth = 2; ctx.strokeRect(-42, -10, 84, 20);
    ctx.fillStyle = "#14532d"; ctx.font = "900 13px sans-serif";
    ctx.fillText("CAP BUKTI", 0, 1);
    ctx.restore();
  }
  // Cincin petunjuk berdenyut.
  if (state.hintDiff && performance.now() < state.hintUntil) {
    const pulse = 1 + Math.sin(performance.now() / 130) * 0.16;
    ctx.strokeStyle = "#ffd93d"; ctx.lineWidth = 6; ctx.setLineDash([12, 9]);
    ctx.beginPath(); ctx.arc(state.hintDiff.x, state.hintDiff.y, state.hintDiff.radius * 1.25 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  // Gelombang klik.
  const now = performance.now();
  state.ripples = state.ripples.filter((r) => now - r.at < 550);
  for (const r of state.ripples) {
    if (r.side !== side) continue;
    const k = (now - r.at) / 550;
    ctx.strokeStyle = r.good ? "#2ecc71" : "#e63946"; ctx.lineWidth = 4; ctx.globalAlpha = 1 - k;
    ctx.beginPath(); ctx.arc(r.x, r.y, 12 + k * 46, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    if (!r.good) {
      ctx.strokeStyle = "#e63946"; ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(r.x - 13, r.y - 13); ctx.lineTo(r.x + 13, r.y + 13);
      ctx.moveTo(r.x + 13, r.y - 13); ctx.lineTo(r.x - 13, r.y + 13); ctx.stroke();
    }
  }
  // Teks melayang "+poin" yang naik dan memudar di panel tempat beda ketemu.
  state.floaters = state.floaters.filter((f) => now - f.at < 1200);
  for (const f of state.floaters) {
    if (f.side !== side) continue;
    const k = (now - f.at) / 1200;
    const rise = k * 64;
    const scale = 1 + Math.sin(Math.min(1, k * 3) * Math.PI) * 0.18;
    ctx.save();
    ctx.globalAlpha = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3;
    ctx.font = `bold ${Math.round(30 * scale)}px sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.lineWidth = 6; ctx.strokeStyle = "#14532d";
    ctx.strokeText(f.text, f.x, f.y - 34 - rise);
    ctx.fillStyle = "#7bf1a8";
    ctx.fillText(f.text, f.x, f.y - 34 - rise);
    ctx.restore();
  }
  // Kursor papan ketik.
  if (state.cursor.panel === side && state.playing && !state.paused) {
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(state.cursor.x, state.cursor.y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(state.cursor.x - 24, state.cursor.y); ctx.lineTo(state.cursor.x - 9, state.cursor.y);
    ctx.moveTo(state.cursor.x + 9, state.cursor.y); ctx.lineTo(state.cursor.x + 24, state.cursor.y);
    ctx.moveTo(state.cursor.x, state.cursor.y - 24); ctx.lineTo(state.cursor.x, state.cursor.y - 9);
    ctx.moveTo(state.cursor.x, state.cursor.y + 9); ctx.lineTo(state.cursor.x, state.cursor.y + 24);
    ctx.stroke();
  }
  // Lensa pembesar mengikuti tetikus.
  if (state.lens && state.hover && state.hover.side === side) {
    const { x, y } = state.hover, R = 86, zoom = 2.1;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(image, x - R / zoom, y - R / zoom, 2 * R / zoom, 2 * R / zoom, x - R, y - R, 2 * R, 2 * R);
    ctx.restore();
    ctx.strokeStyle = "#ffd93d"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.stroke();
    line2(ctx, x + R * 0.72, y + R * 0.72, x + R * 1.18, y + R * 1.18);
  }
  if (state.paused) {
    ctx.fillStyle = "#0a0624bb"; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.fillStyle = "#ffd98a"; ctx.font = "bold 44px sans-serif";
    ctx.textAlign = "center"; ctx.fillText("⏸ JEDA", PANEL_W / 2, PANEL_H / 2);
  }
  ctx.restore();
}
function line2(ctx, x1, y1, x2, y2) {
  ctx.strokeStyle = "#8a5a1d"; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}

function guess(x, y, side) {
  if (!state.playing || state.paused) return;
  const diff = differenceAt(state.differences, x, y, MODES[state.mode].radiusScale);
  state.ripples.push({ x, y, side, at: performance.now(), good: !!diff });
  if (diff) {
    diff.found = true;
    const gained = 100 * state.combo;
    state.score += gained;
    state.floaters.push({ x: diff.x, y: diff.y, side, text: `+${gained}`, at: performance.now() });
    state.combo = Math.min(8, state.combo + 1);
    state.comboTimer = 6;
    if (state.hintDiff === diff) state.hintDiff = null;
    sfx.found(state.combo);
    toast(`✓ ${diff.label}  +${gained}`);
    $("ticker").textContent = `Ketemu: ${diff.label}. Sisa ${remaining()} lagi!`;
    if (remaining() === 0) finishLevel(true);
  } else {
    state.mistakes++;
    state.combo = 1;
    state.shakeUntil = performance.now() + 260;
    const penalty = MODES[state.mode].missPenalty;
    if (penalty && state.timeLeft !== Infinity) state.timeLeft = Math.max(0, state.timeLeft - penalty);
    sfx.miss();
    toast(penalty ? `✗ Meleset! −${penalty} detik` : "✗ Belum tepat, coba lagi", "#ff8fa3");
  }
  updateHud();
}

function finishLevel(won) {
  state.playing = false;
  if (won) {
    const timeBonus = state.timeLeft === Infinity ? 0 : Math.ceil(state.timeLeft) * 10;
    state.score += timeBonus;
    const stars = state.mistakes === 0 ? 3 : state.mistakes <= 3 ? 2 : 1;
    state.stars[state.level] = Math.max(state.stars[state.level] || 0, stars);
    localStorage.setItem("lentera-stars", JSON.stringify(state.stars));
    state.evidence[state.level] = LEVELS[state.level].diffs;
    localStorage.setItem("lentera-evidence", JSON.stringify(state.evidence));
    sfx.win();
    const last = state.level === LEVELS.length - 1;
    showOverlay(last ? "🏆 Kasus Terungkap!" : "🕵️ Bukti Lengkap!",
      `${"★".repeat(stars)}${"☆".repeat(3 - stars)} · Skor ${state.score.toLocaleString("id-ID")}` +
      (timeBonus ? ` (termasuk bonus fajar +${timeBonus})` : "") +
      (last ? " — 216/216 bukti terkumpul, pemalsu tertangkap sebelum fajar!" : ""),
      last ? [] : [{ label: "Babak Berikutnya ▶", action: () => startLevel(state.level + 1, true) }],
      [{ label: "🗺 Peta Babak", action: showMap }, { label: "↻ Main Lagi", action: () => startLevel(state.level) }]);
  } else {
    sfx.lose();
    showOverlay("🌅 Fajar Terbit!",
      `Masih sisa ${remaining()} bukti palsu di babak ${state.level + 1} — pemalsu lolos kali ini. Skor ${state.score.toLocaleString("id-ID")}.`,
      [{ label: "↻ Coba Lagi", action: () => startLevel(state.level) }],
      [{ label: "🗺 Peta Babak", action: showMap }]);
  }
  updateHud();
}

function showOverlay(title, sub, primary = [], secondary = []) {
  $("overlayTitle").textContent = title;
  $("overlaySub").textContent = sub;
  $("levelGrid").innerHTML = "";
  const actions = $("overlayActions");
  actions.innerHTML = "";
  for (const btn of [...primary, ...secondary]) {
    const b = document.createElement("button");
    b.textContent = btn.label;
    if (primary.includes(btn)) b.classList.add("active");
    b.onclick = btn.action;
    actions.appendChild(b);
  }
  const close = document.createElement("button");
  close.textContent = "Tutup";
  close.onclick = () => { $("overlay").hidden = true; };
  actions.appendChild(close);
  $("overlay").hidden = false;
}

function showMap() {
  $("overlayTitle").textContent = "🗺 Peta Kasus — 20 Babak · 216 Perbedaan · 4 Bab";
  const totalStars = state.stars.reduce((a, b) => a + (b || 0), 0);
  const foundTotal = state.evidence.reduce((a, b) => a + (b || 0), 0);
  $("overlaySub").textContent = `${CASE_HOOK} Bintang ${totalStars}/${LEVELS.length * 3} · bukti ${foundTotal}/${TOTAL_DIFFS} · mode ${MODES[state.mode].label}`;
  const grid = $("levelGrid");
  grid.innerHTML = "";
  LEVELS.forEach((level, i) => {
    const unlocked = i === 0 || (state.stars[i - 1] || 0) > 0 || (state.stars[i] || 0) > 0;
    const b = document.createElement("button");
    b.className = "levelCard" + (unlocked ? "" : " locked");
    b.innerHTML = `<span class="num">${i + 1}</span><span class="nm">${level.name}</span>` +
      `<span class="nm">${level.diffs} perbedaan</span>` +
      `<span class="stars">${"★".repeat(state.stars[i] || 0)}${"☆".repeat(3 - (state.stars[i] || 0))}</span>`;
    b.disabled = !unlocked;
    b.onclick = () => startLevel(i);
    grid.appendChild(b);
  });
  $("overlayActions").innerHTML = "";
  const close = document.createElement("button");
  close.textContent = "Tutup";
  close.onclick = () => { $("overlay").hidden = true; };
  $("overlayActions").appendChild(close);
  $("overlay").hidden = false;
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft <= 0) return;
  const open = state.differences.filter((d) => !d.found);
  if (!open.length) return;
  state.hintDiff = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 3200;
  state.hintsLeft--;
  state.score = Math.max(0, state.score - 50);
  sfx.hint();
  toast("💡 Lihat cincin kuning berdenyut…", "#ffd93d");
  updateHud();
}

function bindPanel(canvas, side) {
  canvas.addEventListener("pointerdown", (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * PANEL_W / rect.width;
    const y = (event.clientY - rect.top) * PANEL_H / rect.height;
    state.cursor = { x, y, panel: side };
    guess(x, y, side);
  });
  canvas.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    state.hover = {
      side,
      x: (event.clientX - rect.left) * PANEL_W / rect.width,
      y: (event.clientY - rect.top) * PANEL_H / rect.height,
    };
  });
  canvas.addEventListener("pointerleave", () => { state.hover = null; });
}
bindPanel(leftCanvas, "left");
bindPanel(rightCanvas, "right");

document.querySelectorAll(".modeBtn").forEach((btn) => {
  btn.onclick = () => {
    state.mode = btn.dataset.mode;
    document.querySelectorAll(".modeBtn").forEach((b) => b.classList.toggle("active", b === btn));
    startLevel(state.level);
  };
});
$("hintBtn").onclick = useHint;
$("lensBtn").onclick = () => { state.lens = !state.lens; $("lensBtn").classList.toggle("active", state.lens); };
$("uvBtn").onclick = () => {
  state.uv = !state.uv;
  $("uvBtn").classList.toggle("active", state.uv);
  if (state.uv) toast("🔦 Sinar UV: tinta cap pemalsu berpendar ungu!", "#e879f9");
};
const blinkBtn = $("blinkBtn");
blinkBtn.addEventListener("pointerdown", () => { state.blink = true; blinkBtn.classList.add("active"); });
for (const ev of ["pointerup", "pointerleave", "pointercancel"]) {
  blinkBtn.addEventListener(ev, () => { state.blink = false; blinkBtn.classList.remove("active"); });
}
$("mapBtn").onclick = showMap;
$("pauseBtn").onclick = togglePause;
$("restartBtn").onclick = () => startLevel(state.level);
$("soundBtn").onclick = () => {
  setSoundEnabled(!isSoundEnabled());
  $("soundBtn").textContent = isSoundEnabled() ? "🔊 Suara" : "🔇 Bisu";
};
function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  $("pauseBtn").textContent = state.paused ? "▶ Lanjut" : "⏸ Jeda";
}

window.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 42 : 16;
  const cur = state.cursor;
  if (event.key === "ArrowLeft") cur.x = Math.max(8, cur.x - step);
  else if (event.key === "ArrowRight") cur.x = Math.min(PANEL_W - 8, cur.x + step);
  else if (event.key === "ArrowUp") cur.y = Math.max(8, cur.y - step);
  else if (event.key === "ArrowDown") cur.y = Math.min(PANEL_H - 8, cur.y + step);
  else if (event.key === "Tab") { cur.panel = cur.panel === "left" ? "right" : "left"; event.preventDefault(); }
  else if (event.key === "Enter" || event.key === " ") { guess(cur.x, cur.y, cur.panel); event.preventDefault(); }
  else if (event.key.toLowerCase() === "h") useHint();
  else if (event.key.toLowerCase() === "l") $("lensBtn").click();
  else if (event.key.toLowerCase() === "u") $("uvBtn").click();
  else if (event.key.toLowerCase() === "b") { state.blink = true; $("blinkBtn").classList.add("active"); }
  else if (event.key.toLowerCase() === "p") togglePause();
  else if (event.key.toLowerCase() === "m") showMap();
});
window.addEventListener("keyup", (event) => {
  if (event.key.toLowerCase() === "b") { state.blink = false; $("blinkBtn").classList.remove("active"); }
});

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.paused) {
    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0 && state.combo > 1) { state.combo = 1; updateHud(); }
    }
    if (state.timeLeft !== Infinity) {
      state.timeLeft -= dt;
      const second = Math.ceil(state.timeLeft);
      if (second <= 5 && second > 0 && second !== state.lastTickSecond) { state.lastTickSecond = second; sfx.tick(); }
      if (state.timeLeft <= 0) { state.timeLeft = 0; finishLevel(false); }
      updateHud();
    }
  }
  if (leftImage) drawPanel(leftCanvas, leftImage, "left");
  if (rightImage) drawPanel(rightCanvas, rightImage, "right");
  requestAnimationFrame(frame);
}

// Adegan tangkapan layar (?shot=cover|map|win|uv): keadaan main sungguhan untuk dossier.
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "map") {
  state.stars = [3, 3, 3, 2, 3, 2, 3, 2, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  state.evidence = LEVELS.map((l, i) => (i < 10 ? l.diffs : 0));
  startLevel(10); showMap();
} else if (shot === "win") {
  state.evidence = LEVELS.map((l) => l.diffs);
  startLevel(19);
  state.differences.forEach((d) => { d.found = true; });
  state.score = 18950; finishLevel(true);
} else if (shot === "uv") {
  state.mode = "ahli";
  document.querySelectorAll(".modeBtn").forEach((b) => b.classList.toggle("active", b.dataset.mode === "ahli"));
  state.evidence = LEVELS.map((l, i) => (i < 14 ? l.diffs : 0));
  startLevel(14);
  state.differences.slice(0, 6).forEach((d) => { d.found = true; });
  state.score = 6400; state.combo = 7; state.timeLeft = 52; state.hintsLeft = 1;
  state.uv = true; $("uvBtn").classList.add("active");
  state.blink = true; $("blinkBtn").classList.add("active");
  state.lens = true; $("lensBtn").classList.add("active");
  const open = state.differences.filter((d) => !d.found)
    .sort((a, b) => Math.hypot(a.x - 280, a.y - 220) - Math.hypot(b.x - 280, b.y - 220))[0];
  state.hover = { side: "right", x: open.x, y: open.y };
  $("ticker").textContent = "Sinar UV + Kedip-Banding: tinta cap pemalsu berpendar ungu!";
  updateHud();
} else {
  if (shot === "cover") state.evidence = LEVELS.map((l, i) => (i < 19 ? l.diffs : 0));
  startLevel(shot === "cover" ? 19 : 0);
  if (shot === "cover") {
    state.mode = "kilat";
    document.querySelectorAll(".modeBtn").forEach((b) => b.classList.toggle("active", b.dataset.mode === "kilat"));
    state.differences.slice(0, 9).forEach((d) => { d.found = true; });
    state.score = 9200; state.combo = 8; state.timeLeft = 74; state.timeTotal = 190; state.hintsLeft = 2;
    state.hintDiff = state.differences[9]; state.hintUntil = performance.now() + 60000;
    $("ticker").textContent = "Babak 20: 9 bukti dicap, sisa 7 — pemalsu hampir tertangkap!";
    updateHud();
  }
}
requestAnimationFrame(frame);
