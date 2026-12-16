// differences.js — memilih benda yang berubah di panel kembar dan cara perubahannya.
// Jenis ubahan: hilang, ganti warna, membesar, mengecil, ganti lambang, berbalik arah.

import { seededRandom } from "./scenes.js";

const KINDS = [
  { kind: "vanish", label: "hilang dari gambar kembar" },
  { kind: "recolor", label: "berganti warna" },
  { kind: "grow", label: "membesar" },
  { kind: "shrink", label: "mengecil" },
  { kind: "glyph", label: "lambangnya berganti" },
  { kind: "flip", label: "berbalik arah" },
];

const NAMES = {
  lantern: "Lampion", stall: "Warung", tree: "Pohon", house: "Rumah", boat: "Perahu",
  kite: "Layang-layang", lamp: "Lampu jalan", sign: "Papan tanda", umbrella: "Payung",
  balloon: "Balon", flag: "Bendera", tent: "Tenda", crate: "Peti buah", jar: "Guci",
  flower: "Bunga", bird: "Burung", cloud: "Awan", star: "Bintang", mountain: "Gunung",
  window: "Jendela", wheel: "Bianglala", cat: "Kucing pasar", clock: "Jam menara",
  key: "Kunci bengkel", gem: "Permata cap", bell: "Lonceng kuil",
};

const ALT_COLORS = ["#e63946", "#35b6e8", "#2ecc71", "#9b5de5", "#ffd93d", "#f15bb5"];
const ALT_GLYPHS = "★♥♦●▲✿☀☾";

// Kembalikan { twinItems, differences } — panel kembar dan daftar beda yang harus ditemukan.
export function makeDifferences(items, levelIndex, diffCount) {
  const rand = seededRandom(31337 + levelIndex * 1013);
  // Calon: benda besar di badan gambar dulu, benda langit belakangan.
  const candidates = items.filter((it) => it.y > 70 && it.size >= 25)
    .sort(() => rand() - 0.5);
  const chosen = [];
  for (const item of candidates) {
    if (chosen.length >= diffCount) break;
    if (chosen.some((c) => Math.hypot(c.x - item.x, c.y - item.y) < 68)) continue;
    chosen.push(item);
  }
  for (const item of candidates) {
    if (chosen.length >= diffCount) break;
    if (!chosen.includes(item)) chosen.push(item);
  }

  const twinItems = items.map((it) => ({ ...it }));
  const differences = chosen.map((item, i) => {
    const spec = KINDS[i % KINDS.length];
    const twin = twinItems.find((it) => it.id === item.id);
    if (spec.kind === "vanish") twin.hidden = true;
    if (spec.kind === "recolor") {
      twin.color = ALT_COLORS.find((c) => c !== item.color && c !== item.color2) || "#e63946";
      twin.color2 = ALT_COLORS[(ALT_COLORS.indexOf(twin.color) + 3) % ALT_COLORS.length];
    }
    if (spec.kind === "grow") twin.size = item.size * 1.5;
    if (spec.kind === "shrink") twin.size = item.size * 0.55;
    if (spec.kind === "glyph") {
      twin.glyph = [...ALT_GLYPHS].find((g) => g !== item.glyph) || "♥";
      if (!["lantern", "sign", "jar"].includes(item.type)) twin.color = "#111827";
    }
    if (spec.kind === "flip") { twin.flip = -item.flip; twin.color2 = "#111827"; }
    return {
      id: i, itemId: item.id, kind: spec.kind,
      x: item.x, y: item.y, radius: Math.max(32, item.size * 1.12),
      // Tiap bukti ke-4 ber-tinta UV: berpendar ungu di bawah Sinar UV detektif.
      uv: i % 4 === 3,
      label: `Bukti #${i + 1}: ${NAMES[item.type] || "Benda"} ${spec.label}`,
      found: false,
    };
  });
  return { twinItems: twinItems.filter((it) => !it.hidden), differences };
}

export function differenceAt(differences, x, y, radiusScale = 1) {
  let best = null, bestDist = Infinity;
  for (const diff of differences) {
    if (diff.found) continue;
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist <= diff.radius * radiusScale && dist < bestDist) { best = diff; bestDist = dist; }
  }
  return best;
}
