# 🏮 Pasar Malam Lentera — 12 Babak · 96 Perbedaan · 3 Mode

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/thepik261/makefun-spot-difference-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/thepik261/makefun-spot-difference-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Game cari-perbedaan (spot the difference) berbahasa Indonesia yang berjalan
sepenuhnya offline di peramban desktop: dua gambar nyaris identik berdampingan,
klik bedanya di panel mana pun, penanda cincin hijau muncul di kedua panel, dan
penghitung besar menunjukkan berapa perbedaan yang masih tersisa.

## Isi permainan

- **12 babak** bertema Nusantara: Gerbang Lentera, Pelabuhan Fajar, Kebun Teh
  Pagi, Stasiun Kota, Taman Layang-Layang, Warung Kopi Senja, Desa di Kaki
  Gunung, Pantai Bintang Laut, Perpustakaan Tua, Sawah Emas, Kota Hujan Neon,
  dan Festival Seribu Lentera.
- **96 perbedaan** total (5–11 per babak) dengan 6 jenis ubahan: benda hilang,
  berganti warna, membesar, mengecil, lambang berganti, dan berbalik arah —
  tersebar di antara 20 jenis benda yang dilukis prosedural di kanvas.
- **3 mode**: 🌙 Santai (tanpa waktu, 5 petunjuk), ⚡ Kilat (balapan waktu,
  meleset −3 detik), 🔥 Ahli (waktu ketat, 1 petunjuk, sasaran lebih kecil,
  meleset −6 detik).
- Kombo beruntun sampai ×8, skor + bonus waktu, bintang 1–3 per babak yang
  tersimpan, peta babak dengan kunci berurutan, petunjuk cincin berdenyut,
  lensa pembesar 2,1×, jeda, bunyi sintesis WebAudio, dan kendali papan ketik
  penuh (panah + Enter, H/L/P/M).

## Menjalankan

Sajikan folder `game/` dengan server statis apa pun lalu buka `index.html`,
atau buka berkasnya langsung — tidak ada permintaan jaringan sama sekali.

Entri make.fun: `main.ts` (Node 22, pustaka standar) menyalin `game/` dan
`screenshots/` ke `/output` dan menulis `dossier.json` dengan
`vendor/makefun-game.ts`. Uji lokal: `MAKEFUN_OUTPUT_DIR=out node main.ts`.

Dibuat untuk bounty make.fun "Make the best spot the difference game"
(referral_code: ajkq5baq). Lisensi MIT.
