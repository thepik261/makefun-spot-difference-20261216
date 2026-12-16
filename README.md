# 🕵️ Kasus Lentera Palsu — 20 Babak · 216 Perbedaan · 4 Alat Detektif

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/thepik261/makefun-spot-difference-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/thepik261/makefun-spot-difference-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Besok fajar Festival Seribu Lentera dibuka — tapi semalam pemalsu mengganti
lentera-lenteranya satu per satu. Kamu detektif pasar malamnya: bandingkan
gambar asli dan kembarnya, cap tiap bukti palsu, bongkar pemalsunya sebelum
fajar. Game cari-perbedaan berbahasa Indonesia, sepenuhnya offline di
peramban desktop.

## Isi permainan

- **20 babak dalam 4 bab penyelidikan** (Lentera yang Salah, Jejak di
  Pelabuhan, Kota yang Berkedip, Malam Puncak Festival) — dari Gerbang
  Lentera sampai Festival Seribu Lentera, tiap babak dengan ringkasan kasus.
- **216 perbedaan** total (6–16 per babak) dengan 6 jenis ubahan: benda
  hilang, berganti warna, membesar, mengecil, lambang berganti, berbalik
  arah — di antara 26 jenis benda lukisan prosedural (lampion, warung,
  perahu, kucing pasar, jam menara, kunci bengkel, permata cap, lonceng…).
- **4 alat detektif bernama**: 🔍 Kaca Pembesar 2,1×, 🔦 Sinar UV (tinta cap
  pemalsu berpendar ungu), 👁 Kedip-Banding (tahan B: panel kembar berkedip
  jadi asli), dan Cap Bukti di kedua panel untuk tiap bukti ketemu.
- **Taruhan fajar**: 3 mode — 🌙 Santai (tanpa waktu, 5 petunjuk), ⚡ Kilat
  (balapan fajar, meleset −3 detik), 🔥 Ahli (fajar cepat, 1 petunjuk,
  sasaran lebih kecil, meleset −6 detik).
- Berkas kasus 0/216 bukti, kombo sampai ×8, bonus fajar, bintang 1–3 per
  babak tersimpan, peta kasus 20 babak, petunjuk cincin berdenyut, jeda,
  bunyi sintesis WebAudio, kendali papan ketik penuh (panah + Enter,
  L/U/B/H/P/M).

## Menjalankan

Sajikan folder `game/` dengan server statis apa pun lalu buka `index.html`,
atau buka berkasnya langsung — tidak ada permintaan jaringan sama sekali.

Entri make.fun: `main.ts` (Node 22, pustaka standar) menyalin `game/` dan
`screenshots/` ke `/output` dan menulis `dossier.json` dengan
`vendor/makefun-game.ts`. Uji lokal: `MAKEFUN_OUTPUT_DIR=out node main.ts`.

Dibuat untuk bounty make.fun "Make the best spot the difference game"
(referral_code: ajkq5baq). Lisensi MIT.
