// story.js — berkas kasus detektif: hook naratif, 4 alat bernama, dan taruhan fajar.
// Pemalsu lentera mengganti gambar festival; pemain membandingkan asli vs kembar.

export const CASE_TITLE = "Kasus Lentera Palsu";
export const CASE_HOOK =
  "Besok fajar Festival Seribu Lentera dibuka — tapi semalam pemalsu mengganti " +
  "lentera-lenteranya satu per satu. Kamu detektif pasar malamnya: bandingkan gambar " +
  "asli dan kembarnya, cap tiap bukti palsu, bongkar pemalsunya sebelum fajar!";

export const DETECTIVE_TOOLS = [
  { id: "loupe", name: "Kaca Pembesar", key: "L", desc: "Perbesar 2,1× mengikuti tetikus untuk bukti terkecil." },
  { id: "uv", name: "Sinar UV", key: "U", desc: "Tinta cap pemalsu berpendar ungu di bawah sinar UV." },
  { id: "blink", name: "Kedip-Banding", key: "B (tahan)", desc: "Tahan untuk mengedipkan panel kembar jadi asli — yang berubah akan melompat." },
  { id: "stamp", name: "Cap Bukti", key: "klik", desc: "Tiap bukti ketemu dicap cincin hijau di kedua panel." },
];

export const DAWN_STAKES =
  "Taruhan fajar: mode Kilat dan Ahli berlomba dengan matahari terbit — " +
  "meleset memotong waktu, dan fajar tidak menunggu siapa pun.";

export function chapterIntro(chapter) {
  return `${chapter.title} — ${chapter.brief}`;
}

export function caseProgress(foundTotal, totalDiffs) {
  const pct = Math.round((foundTotal / totalDiffs) * 100);
  return `Berkas kasus: ${foundTotal}/${totalDiffs} bukti terkumpul (${pct}%)`;
}
