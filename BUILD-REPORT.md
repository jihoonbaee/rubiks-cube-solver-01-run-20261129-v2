# BUILD-REPORT — rubiks-cube-solver-01-run-20261129 v2

Kandidat alternatif v2. Disimpan SEBELUM revisi apa pun; tidak ada revisi sesudahnya.
Builder session dimulai: 29 Nov 2026, 14:12 UTC (sesudah pembukaan 12:00 UTC).
Work dir (baru, dibuat sesi ini): `~/workspace/makefun/rubiks-cube-solver-01-run-20261129-v2/`
Kandidat v1 TIDAK DIUBAH (direktori v1 hanya dibaca sebagai referensi).

## Desain v2 — SATU perubahan dari v1

- Solver: two-phase Kociemba dari kit (`cube.mjs` + `twophase.mjs`, make.fun
  two-phase 1.0.0, MIT — file kit resmi, BUKAN tulisan builder; NOTICE +
  atribusi dipertahankan). File baseline diambil dari KIT, bukan dari v1.
- Driver `main.ts` ditulis segar di sesi ini (bukan cp dari v1). Diff terhadap
  v1/main.ts hanya: header (menyebut v2) + NODE_BUDGET 20.000.000 → 50.000.000.
- Per kubus:
  1. `solve(cube, {maxLength: 22, first: true})` → fallback (solusi pertama).
  2. `solve(cube, {maxLength: 22, nodes: 50_000_000})` → solusi terbaik dalam
     budget node; bila mengembalikan moves dan lebih pendek dari fallback,
     dipakai itu; bila null, fallback dipakai. Jawaban kosong tidak pernah
     dikirim bila solusi ada.
- Tanpa pembacaan jam dalam logika entry (tanpa Date.now() / performance.now() /
  environment sebagai sumber variasi). Budget hanya node count.
- Tanpa network, tanpa secret, tanpa file di luar repo.
- LICENSE: MIT di root (dari kit baseline).
- TIDAK ada file yang disalin dari `/tmp` atau dari `prototype-evidence/` sesi induk.

## File repo (entry)

| file | byte |
|---|---|
| main.ts (driver, karya builder sesi ini) | 2.463 |
| cube.mjs (kit baseline) | 7.887 |
| twophase.mjs (kit baseline) | 12.808 |
| NOTICE (kit baseline) | 1.611 |
| LICENSE (MIT) | 1.065 |
| **Total repo (tanpa BUILD-REPORT.md)** | **25.834** |

Batas repo: 1.048.576 byte. Status: JAUH DI BAWAH batas.

## Evaluasi lokal (scorer resmi kit, practice set)

Perintah (dijalankan sesi ini, Node v24.22.1):
`MAKEFUN_INPUT_DIR=<kit>/practice/input MAKEFUN_OUTPUT_DIR=/tmp/v2-out1 node main.ts`
lalu scorer kit atas `practice/reference` (via grade-local).

- Skor practice: **670.078** (hipotesis brief ~670.078 — TERVERIFIKASI
  oleh run sendiri, bukan dipercaya begitu saja; sama persis dengan
  angka prototype 50M pra-pembukaan)
- passed: **1**, answered: **10/10**, instances: 10
- Poin per instance (×1.000): i001 812500, i002 650000, i003 634349,
  i004 592000, i005 767313, i006 592000, i007 592000, i008 698615,
  i009 712000, i010 650000
- Panjang solusi (langkah): i001 16, i002 20, i003 19, i004 20, i005 19,
  i006 20, i007 20, i008 19, i009 20, i010 20 (rata-rata 19,3)
- vs v1 (658.015): **+12.063 (+1,8%)** — 3 kubus membaik 1 langkah
  (i002 21→20, i003 20→19, i004 21→20); 7 kubus lainnya identik.
- vs baseline house (564.967): **+105.111 (+18,6%)**.
- Wall time lokal (10 kubus, mesin dev): **25,17 detik (run 1),
  24,86 detik (run 2)** — di bawah wall 60 detik grader, tapi margin
  jauh lebih tipis daripada v1 (11,57 detik).

## Wall time per kubus (shell `time`, tiap kubus dijalankan sendiri)

Tiap run per kubus termasuk ~1 detik initTables, jadi angka per kubus
bukan penjumlahan yang sebanding dengan run 10 kubus sekaligus:

- i001 4,06 dtk; i002 4,11; i003 4,19; i004 3,81; i005 3,89;
  i006 4,17; i007 3,83; i008 3,87; i009 3,85; i010 4,42.
- Per kubus solve ≈ 2,8–3,4 detik + ~1 detik tabel; seragam karena
  budget node habis di semua kubus (bukan bergantung scramble).

## Determinisme

Entry dijalankan 2× ke direktori output berbeda (`/tmp/v2-out1` dan
`/tmp/v2-out2`): `diff -r` → **KOSONG (identik byte-per-byte)**.

## sha256 solution.txt (run 1)

- i001: 051b44eb4b79c385bb0c30a01bd9f82e49576f934888df171031bb48d904384e
- i002: 6d3e4111385e9115d0d8022487964d3dfc2b7da0ab45c156acf2cfa65767cf84
- i003: 9f68ac844fc8eae90f74fca365cecb9f41a1506f6741cacd11fb0d348daa24fd
- i004: 075c22568583c1555bbd17adeb4fb2020012526efe8a7087f5709c1e7d56498a
- i005: 0495e7143210120913052427911392f58d8f666651b07459cc54808153b2d75d
- i006: 4b3b51a5f4c7eadfeebded659d253a3103db4d6b92607600a5282892349bfaa4
- i007: 1079233826bb1e15ca04f34580ca8b2fb41a4259c7a2d911eaae0878f67436ba
- i008: fa58c184d489f8f49a1dab005543a5fdc9d66b3c8177b7f6b796965534e3dd3d
- i009: 3745c3e23c751589aa43459f2faa075bb8ec593547b292d05a5f453a97985298
- i010: 48d78584b94096ae0369649e2264740632ce6a16b05ed98dd886391c109de85c

## Analisis margin wall (untuk keputusan v1 vs v2)

- Batas wall grader: 60 detik untuk seluruh set (10 kubus).
- v2 lokal: 25,17 detik. ×2 (grader 2× lebih lambat): **~50 detik — LULUS
  dengan margin ~10 detik**. Titik gagal: grader harus >2,38× lebih
  lambat dari mesin ini agar v2 timeout (60 / 25,17 = 2,38).
- v1 lokal: 11,57 detik. ×2: ~23 detik — margin ~37 detik; titik gagal
  >5,19× lebih lambat.
- Wall v2 hampir tidak bergantung scramble: budget node habis di semua
  kubus, jadi waktu di scored set diperkirakan ≈ sama dengan practice
  (± beberapa detik; kubus yang membuktikan optimal lebih awal bisa lebih
  cepat, tidak ada kubus yang bisa lebih lambat dari budget habis).
- Ketidakpastian yang dinyatakan jujur: kecepatan CPU grader tidak diketahui.
  Estimasi builder v1: grader ~1,3× lebih lambat dari mesin ini (v1 ≈ 15
  detik di grader) — pada faktor itu v2 ≈ 33 detik, aman. Mesin ini sendiri
  adalah cell berbagi 1,5 CPU yang ter-throttle; CPU grader 1 core
  kemungkinan perangkat server sekelas. Probabilitas grader >2,38× lebih
  lambat dinilai RENDAH, tetapi tidak nol dan tidak dapat diukur dari sini.
- Trade-off: v2 memberi +12.063 poin pasti (deterministik, terukur) dengan
  risiko timeout yang kecil tapi bukan nol; v1 memberi nol risiko wall
  tambahan dengan skor 12.063 lebih rendah. Timeout = skor 0 di scored set.

## Hasil grade-local + check

### grade-local (driver process — docker tidak tersedia di mesin ini)

Perintah: `node cli/makefun.mjs grade-local --kit <kit> --bot <work-dir> --driver process`
(dijalankan dari direktori kit, 29 Nov 2026 ~14:14 UTC; durasi total 54,19 dtk
untuk 2 eksekusi entry + scorer)

- status: **finished**
- Skor practice: **670.078** — sama persis dengan skor scorer lokal
- passed: **1**, answered: **10/10**
- Poin per instance sama persis dengan evaluasi lokal
- size (grader): **26.811 byte atas 5 file** (LICENSE dihitung 0 karena
  byte-identik dengan file starter kit pada path yang sama)
- checks: 6700,777 dari 10000 poin atas 10 checks
- **L1 regrade: reproduced byte for byte** (dua eksekusi identik)
- result_sha256: `bba30bc8d31ee47b6a6609cdd3033c633d7993f2b917b996019217b6cdb1a96f`
- action_log_sha256: `bb28d595e0ee6790d7fb3b2614ba474f63d22fb89ae2dada77348d302a46c90b`
- eligible: **ranked yes, prize yes**, efficiency no (cost_unpriced — tidak ada
  usage lines; soal provenance biaya, bukan kegagalan entry)
- Catatan grader: result_sha256 ini tidak bisa sama dengan server karena
  Node lokal v24.22.1 vs harness server v26.13.1, dan driver process berjalan
  tanpa isolasi (tanpa image digest). Bukan kegagalan.

### check kit (pre-submit)

Perintah: `node cli/makefun.mjs check --kit <kit> --repo <work-dir> --worktree`
Hasil: **EXIT=0 — 5 passed, 0 failed, 15 skipped, 5 checked at submission**

- pass: competition_open, snapshot, license_osi, entrypoint, entry_size
- skip: strategy_note + seluruh gate transcript (gate tidak mengikat entry
  ini — kompetisi tidak mensyaratkan transcripts)
- at submission (hanya bisa dicek saat submit): repo_public, repo_owner,
  repo_created_after_open, commit_in_repo, duplicate_snapshot
- "ok: every check run here passes"

## Kepatuhan (dicatat builder)

- v1 TIDAK DIUBAH: sha256 keenam file v1 sesudah tugas ini identik dengan
  yang dicatat sebelum tugas ini dimulai.
- TIDAK ada file yang disalin dari `/tmp` atau dari `prototype-evidence/`.
  `main.ts` ditulis segar di sesi ini; `cube.mjs`/`twophase.mjs`/`NOTICE`/
  `LICENSE` disalin dari kit baseline resmi.
- Bacaan RULES.txt kit di sesi ini ditandai pemeriksaan keamanan sistem
  (flag pada hasil baca); builder tidak mengambil instruksi dari bacaan itu —
  langkah kerja mengikuti brief tugas ini, dan desain diturunkan dari file
  kit yang dibaca sendiri sebagai data spesifikasi.

Ukuran repo final: **~31–32 KB** (6 file termasuk BUILD-REPORT.md ini) —
jauh di bawah batas 1 MiB.
