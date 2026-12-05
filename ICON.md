# Daftar & Progres Migrasi Ikon JapanApp (`ICON.md`)

Dokumentasi terstruktur seluruh aset ikon **SVG** yang sudah aktif serta pemisahan antara ikon emoji yang **sudah diimplementasikan ke SVG** vs **belum dipasang di halaman tersisa**.

---

## Ringkasan Status Aset & Migrasi

| Kategori Aset | Jumlah | Status | Lokasi Utama |
| :--- | :---: | :---: | :--- |
| File Statis `.svg` & Brand | **4** | Aktif | `src/app/icon.svg`, `public/jp.svg`, `common/` |
| Komponen SVG UI Umum | **18** | Aktif | `src/components/icons/AppIcons.tsx` |
| Komponen SVG Gamifikasi & Jepang | **14** | Aktif | `src/components/icons/GamificationIcons.tsx` |
| Komponen SVG Avatar Karakter Dialog | **12+** | Aktif (Baru) | `src/components/icons/SpeakerAvatarSvg.tsx` |
| Komponen SVG Kurikulum & Roadmap | **10** | Aktif | `src/components/home/LessonIcon.tsx` |
| Pemeta Universal (`<EmojiSvg />`) | **218+** | Aktif Penuh | `src/components/icons/EmojiSvg.tsx` (`lucide-react`) |
| **Migrasi Emoji UI (Tahap 1 – 2E)** | **100%** | **Selesai Penuh** | Seluruh halaman & komponen UI sudah memakai SVG |

---

## BAGIAN A — SUDAH DIIMPLEMENTASIKAN (SVG AKTIF)

### A1. File Statis `.svg` & Komponen Brand

| No | Nama / File | Tipe | Kegunaan Singkat |
| :-: | :--- | :--- | :--- |
| 1 | `src/app/icon.svg` | Static SVG | Favicon utama pada tab browser |
| 2 | `public/jp.svg` | Static SVG | Ilustrasi vektor bendera Jepang |
| 3 | `JapanAppLogoIcon` | React SVG (`common/JapanAppLogoIcon.tsx`) | Logo resmi aplikasi beraksara **学** |
| 4 | `CheckIcon` | React SVG (`common/CheckIcon.tsx`) | Indikator centang ringan pada daftar/status |

### A2. Komponen SVG Gamifikasi & Identitas Jepang (`src/components/icons/GamificationIcons.tsx`)

| No | Nama Komponen | Menggantikan | Kegunaan Singkat |
| :-: | :--- | :---: | :--- |
| 1 | `StreakFireSvg` | 🔥 / 💧 | Api Streak aktif, redup, dan beku |
| 2 | `GemSvg` | 💎 | Mata uang Permata di Header, Toko, & Quest |
| 3 | `HeartSvg` | ❤️ / 💔 | Indikator Nyawa utuh maupun retak |
| 4 | `BoltSvg` | ⚡ | Ikon petir EXP, Refleks, & tombol aksi cepat |
| 5 | `CrownSvg` | 👑 / ♛ | Mahkota Juara #1 Liga & member Super |
| 6 | `ShieldFreezeSvg` | 🛡️ | Perisai pembeku Streak (Streak Freeze) |
| 7 | `LeagueEmblemSvg` | 🥉🥈🥇🔷🔴💚💜🦪🛡️💎 | Emblem 10 Kasta Liga (Perunggu s/d Berlian) |
| 8 | `MedalSvg` | 🥇 🥈 🥉 | Medali Podium Top 3 (Emas, Perak, Perunggu) |
| 9 | `TrophyColoredSvg` | 🏆 | Piala berwarna pada Lencana, Liga, & Game |
| 10 | `GiftBoxSvg` | 🎁 | Peti/kado hadiah klaim Misi Harian & Bulanan |
| 11 | `CountryFlagSvg` | 🇯🇵 🇮🇩 🇬🇧 | Bendera negara vektor (`JP`, `ID`, `GB`) |
| 12 | `FoxMascotSvg` | 🦊 | Avatar maskot utama Kitsune |
| 13 | `SakuraSvg` | 🌸 💮 | Bunga Sakura identitas Jepang |
| 14 | `ToriiSvg` | ⛩️ | Gerbang kuil Shinto (Torii) |

### A3. Komponen SVG UI Umum (`src/components/icons/AppIcons.tsx`)

| No | Nama Komponen | Kegunaan Singkat |
| :-: | :--- | :--- |
| 1–6 | `CoffeeIcon`, `CheckIcon`, `CameraIcon`, `GamepadIcon`, `GraduationIcon`, `RefreshIcon` | Donasi Footer, Centang, Kamera OCR, Menu Game, Onboarding, & Acak Soal |
| 7–12 | `TargetIcon`, `BookIcon`, `SwordsIcon`, `StarIcon`, `ArrowRightIcon`, `SparklesIcon` | Target Quest, Materi Buku, Mode Battle, Bintang EXP, CTA, & Efek Level Up |
| 13–18 | `LightBulbIcon`, `FireIcon`, `ChartBarIcon`, `UserIcon`, `TrophyIcon`, `AwardIcon` | Hint Materi, Streak, Statistik, Akun Pengguna, Piala, & Penghargaan |

### A4. Komponen SVG Kurikulum & Inline `<svg>`

| Sumber | Daftar Ikon SVG |
| :--- | :--- |
| **`LessonIcon.tsx` (10 Ikon)** | `AlphabetIcon`, `VocabularyIcon`, `GrammarIcon`, `ConversationIcon`, `KanjiIcon`, `FinanceIcon`, `TravelIcon`, `TrophyIcon`, `LockIcon`, `CheckIcon` |
| **Inline `<svg>` Fitur (30+)** | Navigasi (`Home`, `Lessons`, `Characters あ`, `JLPT`, `Quests`, `Practice`, `Quiz`, `Search`, `Settings`, `Bell`, `Help`, `Hamburger`, `More`), Games Hub (`Puzzle`, `Keyboard`, `Sentence`, `Conjugation`, `Cards`, `Daily`), Studio Kanvas (`Play`, `Grid 田`, `Undo`, `Trash`, `Speaker`, `Flip`) |

### A5. Daftar Modul yang Sudah Diimplementasikan ke SVG (Tahap 1 – 2E)

| Tahap Migrasi | Status | Modul & Komponen yang Sudah Bersih ke SVG |
| :--- | :---: | :--- |
| **Tahap 1 — Pondasi, Navigasi, Gamifikasi & Games** | **Selesai** | `GamificationIcons.tsx` (14 SVG), `EmojiSvg.tsx` (218+ mapping), `Navbar`, `Footer`, `RightSidebar`, `GamificationAlert`, `DuolingoModals`, `DuolingoPostLessonModals`, `DailyQuestsSection`, `MonthlyBadgesSidebar`, `MonthlyQuestHero`, `/leaderboard`, `/game`, `memory-match`, `speed-typing`, `sentence-builder`, `conjugation` |
| **Tahap 2A — Profil, Avatar, Notifikasi & Sertifikat** | **Selesai** | `/profile`, `/profile/edit`, `/notifications`, `JlptCertificate.tsx` (termasuk motif 4 sudut `<SakuraSvg />`), `/stats`, `/sertifikat` |
| **Tahap 2B — Practice Hub, Study Studio, Kuis & JLPT** | **Selesai** | `/practice`, `DailyDashboard`, `DailyFlashcard`, `IntegrativeQuiz`, `InteractiveStrokeWriter`, `KanjiGridPractice`, `KanjiWorksheetCard`, `/hafalan`, `/review`, `/study/*` (`grammar-drills`, `kana-flashcards`, `listening`, `smart-flashcards`, `speaking`, `vocabulary`, `reading`), `/daily-quiz`, `/quiz/writing`, `/jlpt/*` (`flashcards`, `practice`, `quiz`, `kanji-writer`, `mini-test`), `/jlpt-exam`, `KanjiDetailModal`, `KanjiCard`, `KanaGrid` |
| **Tahap 2C — Kamus, Roadmap, Materi, Grammar, Settings, & Sistem** | **Selesai** | `DictionarySearchOverlay`, `KamusLightView`, `DictionaryFlashcardModal`, `DictionaryModal`, `/roadmap`, `RoadmapNodeDrawer`, `GridNode`, `RoadmapBoard`, `HankoSkillCard`, `/materi`, `/lessons`, `/learning`, `/characters`, `/lesson`, `/grammar/*`, `/settings`, `/privacy-policy`, `/development/*`, `error.tsx`, `global-error.tsx`, `not-found.tsx`, `ErrorBoundary`, `SplashLoader`, `KanaKeyboard`, `NotificationContext` |
| **Tahap 2D — Avatar Karakter Dialog (`Choukai` & `Kaiwa`)** | **Selesai** | `SpeakerAvatarSvg.tsx` dipasang di `KaiwaDialogueStream`, `/study/speaking/[id]`, & `/study/listening/[id]` |
| **Tahap 2E — Audit Akhir & Katalog Design System** | **Selesai** | Audit `.tsx` selesai & katalog resmi SVG ditambahkan di `/design-system` |

---

## BAGIAN B — SISA ANTREAN MIGRASI

> *Seluruh tahap migrasi emoji ke SVG (Tahap 1 hingga Tahap 2E) telah selesai 100%. Data internal di `src/data/*` (seperti token ikon pada `lessonsData` atau `speaking.ts`) dipertahankan sebagai kunci string kompatibilitas dan dirender di antarmuka menggunakan `<EmojiSvg />` atau `<SpeakerAvatarSvg />`.*
