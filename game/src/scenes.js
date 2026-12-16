// scenes.js — 12 babak Pasar Malam Lentera: palet, kolam benda, dan pembangkit tata letak.
// Setiap babak punya 5–11 perbedaan; total 96 perbedaan di seluruh permainan.

export const PANEL_W = 560;
export const PANEL_H = 440;

export const LEVELS = [
  { name: "Gerbang Lentera", diffs: 5, sky: ["#2b1a5e", "#7b2d8b"], hill: "#3d256e", ground: "#241547", glow: "#ffd93d",
    pool: ["lantern", "stall", "tree", "flag", "lamp", "crate", "star", "tent"] },
  { name: "Pelabuhan Fajar", diffs: 6, sky: ["#f7a56b", "#f9d976"], hill: "#b5654d", ground: "#2e6f8e", glow: "#fff3b0",
    pool: ["boat", "lamp", "crate", "bird", "cloud", "flag", "jar", "house"] },
  { name: "Kebun Teh Pagi", diffs: 6, sky: ["#a8e6cf", "#f6f9d4"], hill: "#5da86a", ground: "#2f7d4f", glow: "#ffffff",
    pool: ["tree", "house", "flower", "umbrella", "bird", "cloud", "sign", "kite"] },
  { name: "Stasiun Kota", diffs: 7, sky: ["#35507a", "#8fb8dd"], hill: "#2b3a55", ground: "#454b57", glow: "#ffe9a8",
    pool: ["house", "lamp", "sign", "crate", "tree", "balloon", "flag", "window"] },
  { name: "Taman Layang-Layang", diffs: 7, sky: ["#57b7e8", "#c9f0ff"], hill: "#6fbf73", ground: "#3e9b4f", glow: "#ffffff",
    pool: ["kite", "tree", "flower", "balloon", "cloud", "bird", "tent", "umbrella"] },
  { name: "Warung Kopi Senja", diffs: 8, sky: ["#5e2a5e", "#e86a5e"], hill: "#46224d", ground: "#33203f", glow: "#ffc46b",
    pool: ["stall", "lantern", "jar", "sign", "crate", "lamp", "window", "flag"] },
  { name: "Desa di Kaki Gunung", diffs: 8, sky: ["#274156", "#7fb0c9"], hill: "#33546b", ground: "#22404f", glow: "#ffe9a8",
    pool: ["house", "tree", "mountain", "lamp", "star", "cloud", "tent", "sign"] },
  { name: "Pantai Bintang Laut", diffs: 9, sky: ["#1d6f9f", "#9fe3e0"], hill: "#2a9d8f", ground: "#f2d492", glow: "#ffffff",
    pool: ["umbrella", "boat", "bird", "cloud", "balloon", "crate", "flag", "flower"] },
  { name: "Perpustakaan Tua", diffs: 9, sky: ["#4a3226", "#8a5a3b"], hill: "#5d4030", ground: "#3d2a1e", glow: "#ffd9a0",
    pool: ["window", "lamp", "jar", "sign", "crate", "lantern", "balloon", "tree"] },
  { name: "Sawah Emas", diffs: 10, sky: ["#f2a541", "#f7d154"], hill: "#c98a2d", ground: "#7fae3f", glow: "#fff7cc",
    pool: ["house", "tree", "bird", "kite", "cloud", "sign", "umbrella", "flower"] },
  { name: "Kota Hujan Neon", diffs: 10, sky: ["#141b3d", "#3d2a7a"], hill: "#1d2450", ground: "#171c38", glow: "#6ef3ff",
    pool: ["house", "window", "lamp", "sign", "umbrella", "lantern", "balloon", "crate"] },
  { name: "Festival Seribu Lentera", diffs: 11, sky: ["#1a0f3d", "#6d1f6e"], hill: "#2b1754", ground: "#1d0f42", glow: "#ffd93d",
    pool: ["lantern", "stall", "wheel", "flag", "balloon", "star", "tent", "lamp"] },
];

export const TOTAL_DIFFS = LEVELS.reduce((sum, level) => sum + level.diffs, 0);

// PRNG kecil yang deterministik: babak yang sama selalu tampil sama.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const PALETTE = ["#e63946", "#f59b23", "#ffd93d", "#2ecc71", "#35b6e8", "#9b5de5", "#f15bb5", "#00c9a7", "#ff8fa3", "#4cc9f0"];

// Susun benda-benda babak ini di kisi longgar supaya tidak saling menutup.
export function buildSceneItems(levelIndex) {
  const level = LEVELS[levelIndex];
  const rand = seededRandom(9000 + levelIndex * 733);
  const items = [];
  const cols = 6, rows = 4;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (rand() < 0.14) continue; // celah napas
      const type = level.pool[Math.floor(rand() * level.pool.length)];
      const x = 52 + col * 92 + (rand() - 0.5) * 34;
      const y = 86 + row * 88 + (rand() - 0.5) * 26;
      items.push({
        id: items.length, type, x, y,
        size: 30 + rand() * 16,
        color: PALETTE[Math.floor(rand() * PALETTE.length)],
        color2: PALETTE[Math.floor(rand() * PALETTE.length)],
        glyph: "★♥♦●▲✿☀☾"[Math.floor(rand() * 8)],
        flip: rand() < 0.5 ? -1 : 1,
      });
    }
  }
  // Benda langit: bintang/bulan/awan kecil di strip atas.
  for (let i = 0; i < 9; i++) {
    items.push({
      id: items.length, type: i % 3 === 0 ? "cloud" : "star",
      x: 36 + i * 62 + rand() * 22, y: 26 + rand() * 30,
      size: 13 + rand() * 10, color: "#ffffff", color2: "#ffe9a8", glyph: "★", flip: 1,
    });
  }
  return items;
}
