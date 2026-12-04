# Daftar & Progres Migrasi Ikon JapanApp (`ICON.md`)

Dokumentasi terstruktur seluruh aset ikon **SVG** yang sudah aktif serta pemisahan antara ikon emoji yang **sudah diimplementasikan ke SVG** vs **belum dipasang di halaman tersisa**.

---

## Ringkasan Status Aset & Migrasi

| Kategori Aset | Jumlah | Status | Lokasi Utama |
| :--- | :---: | :---: | :--- |
| File Statis `.svg` & Brand | **4** | Aktif | `src/app/icon.svg`, `public/jp.svg`, `common/` |
| Komponen SVG UI Umum | **18** | Aktif | `src/components/icons/AppIcons.tsx` |
| Komponen SVG Gamifikasi & Jepang | **14** | Aktif (Baru) | `src/components/icons/GamificationIcons.tsx` |
| Komponen SVG Kurikulum & Roadmap | **10** | Aktif | `src/components/home/LessonIcon.tsx` |
| Pemeta Universal (`<EmojiSvg />`) | **215+** | Siap Pakai | `src/components/icons/EmojiSvg.tsx` (`lucide-react`) |
| **Emoji Tuntas 100% ke SVG** | **30** | **Selesai Penuh** | 0 kemunculan emoji mentah tersisa di UI |
| **Emoji Selesai di Modul Tahap 1** | **42** | **Parsial (Tahap 1)** | Selesai di Navigasi, Header, Modal, Quest, Liga, & Game |
| **Emoji Antrean Tahap 2** | **143** | **Belum Dipasang** | Menunggu pemasangan di Profil, Studio Belajar, & Dialog |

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

### A5. Daftar Emoji yang Sudah Diimplementasikan ke SVG pada Tahap 1 (72 Ikon)

| Status Migrasi | Jumlah | Modul yang Sudah Bersih | Daftar Ikon |
| :--- | :---: | :--- | :--- |
| **Tuntas 100% di Seluruh Kode** *(tidak ada sisa emoji mentah)* | **30** | Navigasi, Footer, Modal, Quests, Leaderboard, Games Hub | 🎋 🎆 💚 💜 🥳 💯 🛍️ 🔷 🔴 🦪 🦉 💧 🕒 🍿 🤿 👩🏻‍🦰 🐼 🐯 🐰 🦁 🐨 🐸 🐻 🦄 🐵 😼 💩 🚧 🚪 🚫 |
| **Sudah Selesai di Modul Tahap 1** *(masih ada kemunculan di halaman Tahap 2)* | **42** | Sudah SVG di `Navbar`, `RightSidebar`, `Modals`, `Quests`, `Leaderboard`, & `Games` *(sisa di `/profile`, `/practice`, `/study`)* | 🇯🇵 ⛩️ 🦊 🔥 ⚡ 💎 ❤️ 🛡️ ♾️ ⭐ ★ ☆ 🏆 🥇 🥈 🥉 👑 🎯 🚀 🎁 🎉 🟢 🎮 🧩 💪 📖 📚 📝 🔤 🈸 🎧 🗣️ 🔄 ⏱️ 😎 😢 👁️ ✨ 💡 ✓ ✅ ✕ |

---

## BAGIAN B — BELUM DIIMPLEMENTASIKAN DI HALAMAN (ANTREAN TAHAP 2: 143 IKON)

> *Catatan: Seluruh 143 ikon di bawah ini **sudah memiliki mapping SVG siap pakai** di `src/components/icons/EmojiSvg.tsx`, sehingga pada Tahap 2 tinggal mengganti teks emoji di halaman terkait menjadi `<EmojiSvg symbol="..." />`.*

| No | Kategori Halaman Target (Tahap 2) | Jumlah | Daftar Emoji yang Belum Diganti di Halaman |
| :-: | :--- | :---: | :--- |
| 1 | **Identitas Jepang & Lencana Profil** (`/profile`, `/roadmap`, `/not-found`) | **15** | 🇮🇩 🇬🇧 🌸 💮 🎌 🏯 🗼 🗻 🏮 🎏 💔 🌟 🏁 📊 🟡 |
| 2 | **Kuis, Tantangan, & Alat Tulis Kanvas** (`/practice`, `/study/*`, `/jlpt/*`, `/quiz`) | **22** | 🎴 🎲 ⚔️ 🏹 ♛ 🧠 📘 ✍️ ✏️ ✒️ 🖌️ 🧹 🛠️ 🔢 🉐 📐 🗂️ 📜 📄 📋 📌 🔖 |
| 3 | **Audio TTS, Timer Ujian, & Dialog** (`/study/daily`, `/jlpt-exam`, `Choukai`/`Kaiwa`) | **12** | 🔊 💬 💭 🎶 🎬 🐢 ⏰ ⏳ ⌛ 📅 🕐 🤝 |
| 4 | **Topik Pelajaran & Kosakata** (`lessonsData`, `roadmap`, `/materi`) | **30** | 🍱 🍣 ☕ 🏪 🏨 🏢 🏦 🏠 💼 👔 🎒 💴 💳 🚌 🚇 🚲 🚶 🧭 🗺️ 📦 📺 ⛰️ 🌋 ❄️ 🍃 🌱 🌳 🪶 🎭 👍 |
| 5 | **Avatar Pembicara & Profil** (`speaking.ts`, `listening.ts`, `/profile/edit`) | **39** | 👤 👥 👦 👦🏻 👧🏻 👨🏻 👩🏻 👨🏻‍💼 👨‍💼 👩🏻‍💼 👨🏻‍🏫 👩🏻‍🏫 🧑🏻‍🎓 👨🏻‍🍳 👨‍🍳 👨🏻‍⚕️ 👮🏻‍♂️ 👨🏻‍✈️ 🧑🏻‍💻 👨🏻‍💻 🤵🏻 🧔🏻‍♂️ 👱🏻‍♀️ 👱🏼‍♂️ 👩‍🦰 👨🏻‍🦳 🕺 🧙‍♂️ 👹 🤖 🐱 🤔 😅 🤒 💤 👉 👆 |
| 6 | **Kontrol Sistem, Kamus, & Error UI** (`Kamus`, `/settings`, `error.tsx`, `KanaKeyboard`) | **25** | ⚙️ 🔍 🌐 🔔 📷 📥 🖨️ 🏷️ 🗑️ 📧 📭 📱 🖥️ 🎨 🧪 ☀️ 🌞 🌙 🚨 ⚠️ ❓ ❌ ✗ ⚪ ➔ ➡️ ⌫ |
