// scenes.js — 20 babak Kasus Lentera Palsu: 4 bab penyelidikan detektif pasar malam.
// Pemalsu mengganti lentera festival satu per satu; tiap babak 6–16 perbedaan, total 216.

export const PANEL_W = 560;
export const PANEL_H = 440;

export const CHAPTERS = [
  { title: "Bab I · Lentera yang Salah", brief: "Festival Seribu Lentera dibuka besok fajar, tapi lentera-lentera di gerbang sudah diganti pemalsu. Kamu detektifnya: temukan tiap bukti palsu sebelum fajar." },
  { title: "Bab II · Jejak di Pelabuhan", brief: "Jejak tinta dan cap palsu mengarah ke pelabuhan dan kebun teh. Pemalsunya makin berani — perbedaannya makin halus." },
  { title: "Bab III · Kota yang Berkedip", brief: "Di stasiun, perpustakaan, dan kota hujan neon, gambar kembar berkedip makin cepat. Pakai Kedip-Banding dan Sinar UV-mu." },
  { title: "Bab IV · Malam Puncak Festival", brief: "Malam terakhir sebelum fajar. 16 perbedaan di babak penutup: cap semua bukti, bongkar pemalsunya, selamatkan festival." },
];

export const LEVELS = [
  { name: "Gerbang Lentera", chapter: 0, diffs: 6, sky: ["#2b1a5e", "#7b2d8b"], hill: "#3d256e", ground: "#241547", glow: "#ffd93d",
    pool: ["lantern", "stall", "tree", "flag", "lamp", "crate", "star", "tent", "cat"] },
  { name: "Warung Kopi Senja", chapter: 0, diffs: 7, sky: ["#5e2a5e", "#e86a5e"], hill: "#46224d", ground: "#33203f", glow: "#ffc46b",
    pool: ["stall", "lantern", "jar", "sign", "crate", "lamp", "window", "flag", "clock"] },
  { name: "Taman Layang-Layang", chapter: 0, diffs: 7, sky: ["#57b7e8", "#c9f0ff"], hill: "#6fbf73", ground: "#3e9b4f", glow: "#ffffff",
    pool: ["kite", "tree", "flower", "balloon", "cloud", "bird", "tent", "umbrella", "cat"] },
  { name: "Sawah Emas", chapter: 0, diffs: 8, sky: ["#f2a541", "#f7d154"], hill: "#c98a2d", ground: "#7fae3f", glow: "#fff7cc",
    pool: ["house", "tree", "bird", "kite", "cloud", "sign", "umbrella", "flower", "gem"] },
  { name: "Desa di Kaki Gunung", chapter: 0, diffs: 8, sky: ["#274156", "#7fb0c9"], hill: "#33546b", ground: "#22404f", glow: "#ffe9a8",
    pool: ["house", "tree", "mountain", "lamp", "star", "cloud", "tent", "sign", "key"] },
  { name: "Pelabuhan Fajar", chapter: 1, diffs: 9, sky: ["#f7a56b", "#f9d976"], hill: "#b5654d", ground: "#2e6f8e", glow: "#fff3b0",
    pool: ["boat", "lamp", "crate", "bird", "cloud", "flag", "jar", "house", "key"] },
  { name: "Kebun Teh Pagi", chapter: 1, diffs: 9, sky: ["#a8e6cf", "#f6f9d4"], hill: "#5da86a", ground: "#2f7d4f", glow: "#ffffff",
    pool: ["tree", "house", "flower", "umbrella", "bird", "cloud", "sign", "kite", "cat"] },
  { name: "Pantai Bintang Laut", chapter: 1, diffs: 10, sky: ["#1d6f9f", "#9fe3e0"], hill: "#2a9d8f", ground: "#f2d492", glow: "#ffffff",
    pool: ["umbrella", "boat", "bird", "cloud", "balloon", "crate", "flag", "flower", "gem"] },
  { name: "Pasar Apung", chapter: 1, diffs: 10, sky: ["#3a7ca5", "#f2c14e"], hill: "#2f6690", ground: "#1d4e6b", glow: "#ffe9a8",
    pool: ["boat", "stall", "crate", "jar", "lantern", "flag", "bird", "umbrella", "cat"] },
  { name: "Bengkel Lentera", chapter: 1, diffs: 11, sky: ["#4a2c14", "#a9713a"], hill: "#5d3a1a", ground: "#38220f", glow: "#ffcf87",
    pool: ["lantern", "jar", "sign", "crate", "lamp", "window", "key", "clock", "gem"] },
  { name: "Stasiun Kota", chapter: 2, diffs: 11, sky: ["#35507a", "#8fb8dd"], hill: "#2b3a55", ground: "#454b57", glow: "#ffe9a8",
    pool: ["house", "lamp", "sign", "crate", "tree", "balloon", "flag", "window", "clock"] },
  { name: "Perpustakaan Tua", chapter: 2, diffs: 12, sky: ["#4a3226", "#8a5a3b"], hill: "#5d4030", ground: "#3d2a1e", glow: "#ffd9a0",
    pool: ["window", "lamp", "jar", "sign", "crate", "lantern", "balloon", "tree", "key"] },
  { name: "Kota Hujan Neon", chapter: 2, diffs: 12, sky: ["#141b3d", "#3d2a7a"], hill: "#1d2450", ground: "#171c38", glow: "#6ef3ff",
    pool: ["house", "window", "lamp", "sign", "umbrella", "lantern", "balloon", "crate", "cat"] },
  { name: "Kuil di Atas Awan", chapter: 2, diffs: 12, sky: ["#6a4c93", "#f2b8c6"], hill: "#4a3570", ground: "#33254f", glow: "#fff3b0",
    pool: ["lantern", "flag", "bell", "tree", "cloud", "star", "tent", "sign", "gem"] },
  { name: "Dermaga Tengah Malam", chapter: 2, diffs: 13, sky: ["#0f2a43", "#2a6f8e"], hill: "#16324f", ground: "#0d2438", glow: "#b8f2ff",
    pool: ["boat", "lamp", "crate", "lantern", "flag", "star", "jar", "sign", "key"] },
  { name: "Arena Bianglala", chapter: 3, diffs: 13, sky: ["#3d1d6e", "#c94f7c"], hill: "#2b1754", ground: "#1d0f42", glow: "#ffd93d",
    pool: ["wheel", "balloon", "stall", "flag", "lantern", "tent", "lamp", "star", "cat"] },
  { name: "Gang Seribu Cap", chapter: 3, diffs: 13, sky: ["#5e1a3d", "#b84a6e"], hill: "#46203d", ground: "#2f1430", glow: "#ffb8d9",
    pool: ["sign", "lantern", "jar", "window", "stall", "crate", "flag", "bell", "key"] },
  { name: "Atap Pasar Malam", chapter: 3, diffs: 14, sky: ["#1a2a6e", "#7b4a9e"], hill: "#241547", ground: "#160f38", glow: "#ffe9a8",
    pool: ["house", "window", "lantern", "flag", "cat", "lamp", "sign", "balloon", "clock"] },
  { name: "Panggung Wayang Lentera", chapter: 3, diffs: 15, sky: ["#6e2a1a", "#e89a4f"], hill: "#4f2415", ground: "#331709", glow: "#ffd98a",
    pool: ["lantern", "tent", "flag", "bell", "stall", "sign", "jar", "star", "gem"] },
  { name: "Festival Seribu Lentera", chapter: 3, diffs: 16, sky: ["#1a0f3d", "#6d1f6e"], hill: "#2b1754", ground: "#1d0f42", glow: "#ffd93d",
    pool: ["lantern", "stall", "wheel", "flag", "balloon", "star", "tent", "lamp", "bell"] },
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

// Susun benda padat di kisi 7×4 + baris depan kecil: cukup calon untuk 16 perbedaan.
export function buildSceneItems(levelIndex) {
  const level = LEVELS[levelIndex];
  const rand = seededRandom(9000 + levelIndex * 733);
  const items = [];
  const cols = 7, rows = 4;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (rand() < 0.08) continue; // celah napas
      const type = level.pool[Math.floor(rand() * level.pool.length)];
      const x = 44 + col * 79 + (rand() - 0.5) * 26;
      const y = 84 + row * 80 + (rand() - 0.5) * 22;
      items.push({
        id: items.length, type, x, y,
        size: 27 + rand() * 15,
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
