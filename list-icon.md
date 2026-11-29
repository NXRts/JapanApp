# JapanApp Complete Emoji-to-SVG Migration Registry (`list-icon.md`)

> Dokumentasi lengkap dan analisis mendalam seluruh ikon berbasis **Emoji & Unicode Symbol** yang digunakan di seluruh kode sumber **JapanApp**, disusun sebagai panduan utama migrasi ke **Komponen SVG**.

## 1. Ringkasan Eksekutif (Metadata)

| Metrik | Nilai |
| :--- | :--- |
| **Total Emoji / Simbol Unik** | **215** ikon unik |
| **Total Kemunculan (Occurrences)** | **1229** titik penggunaan |
| **Total File Terdampak** | **109** file |
| **Sudah Ada Padanan SVG (`partial-svg-exists`)** | **34** ikon |
| **Butuh Komponen SVG Baru (`needs-new-svg`)** | **181** ikon |
| **Terakhir Diperbarui** | `2026-11-25` |

### Rincian Berdasarkan Kategori Utama

| Kategori | Jumlah Emoji Unik | Deskripsi Penggunaan |
| :--- | :---: | :--- |
| `page-ui-and-actions` | **43** | Ikon tombol, kartu fitur, badge status, dan kontrol aksi di halaman-halaman utama (`src/app/**`) |
| `character-dialogue-avatars` | **37** | Avatar karakter pembicara pada latihan Listening (Choukai), Speaking (Kaiwa), dan Kanji Kaiwa |
| `gamification-quests-leaderboard` | **32** | Ikon misi harian (Daily Quests), lencana bulanan, papan peringkat (Leaderboard), dan Liga |
| `lesson-and-roadmap-icons` | **26** | Ikon topik pelajaran, unit kurikulum JLPT (N5-N1), dan node pada peta belajar (Roadmap) |
| `gamification-modals` | **24** | Ikon pada modal bergaya Duolingo (Streak, Hearts, Gems, Shop, Freeze, Course Selection) |
| `profile-badges-and-avatars` | **18** | Pilihan avatar profil pengguna dan ikon lencana pencapaian (Achievements) di halaman Profil |
| `general-ui-and-system` | **16** | Notifikasi sistem, state progress global, error boundary, dan komponen umum |
| `dictionary-and-search` | **9** | Kamus ringan (KamusLightView), flashcard modal, dan overlay pencarian |
| `study-features-ui` | **5** | Fitur belajar harian (Daily Study Studio), kanvas tulis kanji, dan pembaca cerita (Dokkai) |
| `navigation-and-header` | **5** | Navbar atas, status pill (Streak/Gems/Hearts), dan menu navigasi |

---

## 2. Daftar Prioritas: 34 Emoji yang Sudah Memiliki Padanan SVG

Ikon-ikon di bawah ini **sudah memiliki komponen SVG** di `src/components/icons/AppIcons.tsx`, `src/components/home/LessonIcon.tsx`, atau `public/jp.svg`, namun masih di-*hardcode* menggunakan karakter emoji di beberapa file:

| ID | Emoji | Unicode | Rekomendasi Nama SVG | Komponen SVG yang Sudah Tersedia | Total Kemunculan | Jumlah File |
| :--- | :---: | :--- | :--- | :--- | :---: | :---: |
| `emoji-icon-001` | 👤 | `U+1F464` | `BustInSilhouetteIcon` | `UserIcon (src/components/icons/AppIcons.tsx)` | **47** | 5 |
| `emoji-icon-002` | 🏆 | `U+1F3C6` | `TrophyIcon` | `TrophyIcon (src/components/icons/AppIcons.tsx & LessonIcon.tsx)` | **43** | 23 |
| `emoji-icon-003` | ★ | `U+2605` | `StarIcon` | `StarIcon (src/components/icons/AppIcons.tsx)` | **35** | 5 |
| `emoji-icon-004` | 🎯 | `U+1F3AF` | `DirectHitIcon` | `TargetIcon (src/components/icons/AppIcons.tsx)` | **32** | 20 |
| `emoji-icon-007` | 🔥 | `U+1F525` | `FireIcon` | `FireIcon (src/components/icons/AppIcons.tsx)` | **29** | 18 |
| `emoji-icon-011` | 📝 | `U+1F4DD` | `MemoIcon` | `GrammarIcon (src/components/home/LessonIcon.tsx)` | **20** | 11 |
| `emoji-icon-013` | ✓ | `U+2713` | `CheckMarkIcon` | `CheckIcon (src/components/icons/AppIcons.tsx & CheckIcon.tsx)` | **20** | 14 |
| `emoji-icon-015` | 🗣️ | `U+1F5E3 U+FE0F` | `SpeakingHeadInSilhouetteIcon` | `ConversationIcon (src/components/home/LessonIcon.tsx)` | **19** | 9 |
| `emoji-icon-018` | 📖 | `U+1F4D6` | `OpenBookIcon` | `BookIcon (src/components/icons/AppIcons.tsx)` | **17** | 15 |
| `emoji-icon-019` | 🔄 | `U+1F504` | `AnticlockwiseDownwardsUpwardsOpenIcon` | `RefreshIcon (src/components/icons/AppIcons.tsx)` | **17** | 9 |
| `emoji-icon-021` | 🎮 | `U+1F3AE` | `VideoGameIcon` | `GamepadIcon (src/components/icons/AppIcons.tsx)` | **16** | 6 |
| `emoji-icon-022` | 🔒 | `U+1F512` | `LockIcon` | `LockIcon (src/components/home/LessonIcon.tsx)` | **16** | 9 |
| `emoji-icon-023` | 💡 | `U+1F4A1` | `ElectricBulbIcon` | `LightBulbIcon (src/components/icons/AppIcons.tsx)` | **16** | 11 |
| `emoji-icon-024` | 📚 | `U+1F4DA` | `BooksIcon` | `BookIcon (src/components/icons/AppIcons.tsx)` | **15** | 13 |
| `emoji-icon-025` | ➔ | `U+2794` | `WideHeadedRightwardsArrowIcon` | `ArrowRightIcon (src/components/icons/AppIcons.tsx)` | **14** | 3 |
| `emoji-icon-026` | ⭐ | `U+2B50` | `StarIcon` | `StarIcon (src/components/icons/AppIcons.tsx)` | **14** | 12 |
| `emoji-icon-028` | ✅ | `U+2705` | `CheckMarkIcon` | `CheckIcon (src/components/icons/AppIcons.tsx)` | **14** | 7 |
| `emoji-icon-036` | ✨ | `U+2728` | `SparklesIcon` | `SparklesIcon (src/components/icons/AppIcons.tsx)` | **12** | 7 |
| `emoji-icon-038` | ⛩️ | `U+26E9 U+FE0F` | `ShintoShrineIcon` | `AlphabetIcon / Torii SVG (src/components/home/LessonIcon.tsx)` | **10** | 6 |
| `emoji-icon-052` | 🇯🇵 | `U+1F1EF U+1F1F5` | `RegionalIndicatorLetterJIcon` | `JapanAppLogoIcon / public/jp.svg` | **7** | 5 |
| `emoji-icon-059` | 🎓 | `U+1F393` | `GraduationCapIcon` | `GraduationIcon (src/components/icons/AppIcons.tsx)` | **6** | 3 |
| `emoji-icon-068` | 🥉 | `U+1F949` | `ThirdPlaceMedalIcon` | `AwardIcon (src/components/icons/AppIcons.tsx)` | **4** | 3 |
| `emoji-icon-069` | 🥈 | `U+1F948` | `SecondPlaceMedalIcon` | `AwardIcon (src/components/icons/AppIcons.tsx)` | **4** | 3 |
| `emoji-icon-076` | 🍱 | `U+1F371` | `BentoBoxIcon` | `VocabularyIcon (src/components/home/LessonIcon.tsx)` | **4** | 4 |
| `emoji-icon-077` | 🧭 | `U+1F9ED` | `CompassIcon` | `TravelIcon (src/components/home/LessonIcon.tsx)` | **4** | 3 |
| `emoji-icon-084` | ➡️ | `U+27A1 U+FE0F` | `RightwardsArrowIcon` | `ArrowRightIcon (src/components/icons/AppIcons.tsx)` | **4** | 4 |
| `emoji-icon-091` | 🥇 | `U+1F947` | `FirstPlaceMedalIcon` | `AwardIcon (src/components/icons/AppIcons.tsx)` | **3** | 2 |
| `emoji-icon-096` | 🗻 | `U+1F5FB` | `MountFujiIcon` | `KanjiIcon (src/components/home/LessonIcon.tsx)` | **3** | 3 |
| `emoji-icon-112` | ☕ | `U+2615` | `HotBeverageIcon` | `CoffeeIcon (src/components/icons/AppIcons.tsx)` | **2** | 1 |
| `emoji-icon-116` | 💴 | `U+1F4B4` | `BanknoteYenIcon` | `FinanceIcon (src/components/home/LessonIcon.tsx)` | **2** | 2 |
| `emoji-icon-126` | 🌟 | `U+1F31F` | `GlowingStarIcon` | `StarIcon / SparklesIcon (src/components/icons/AppIcons.tsx)` | **2** | 2 |
| `emoji-icon-131` | ⚔️ | `U+2694 U+FE0F` | `CrossedSwordsIcon` | `SwordsIcon (src/components/icons/AppIcons.tsx)` | **2** | 1 |
| `emoji-icon-133` | 📊 | `U+1F4CA` | `BarChartIcon` | `ChartBarIcon (src/components/icons/AppIcons.tsx)` | **2** | 2 |
| `emoji-icon-158` | 📷 | `U+1F4F7` | `CameraIcon` | `CameraIcon (src/components/icons/AppIcons.tsx)` | **1** | 1 |

---

## 3. Daftar Lengkap Seluruh 215 Emoji di Projek (`emoji-icon-001` s/d `emoji-icon-215`)

| ID | Emoji | Unicode Codepoints | Nama Unicode | Rekomendasi Komponen SVG | Status Migrasi | Kategori | Muncul | File |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `emoji-icon-001` | 👤 | `U+1F464` | BUST IN SILHOUETTE | `BustInSilhouetteIcon` | `Ada SVG` | `character-dialogue-avatars`, `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars` | **47** | 5 |
| `emoji-icon-002` | 🏆 | `U+1F3C6` | TROPHY | `TrophyIcon` | `Ada SVG` | `gamification-quests-leaderboard`, `general-ui-and-system`, `lesson-and-roadmap-icons`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **43** | 23 |
| `emoji-icon-003` | ★ | `U+2605` | BLACK STAR | `StarIcon` | `Ada SVG` | `dictionary-and-search`, `general-ui-and-system`, `page-ui-and-actions` | **35** | 5 |
| `emoji-icon-004` | 🎯 | `U+1F3AF` | DIRECT HIT | `DirectHitIcon` | `Ada SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **32** | 20 |
| `emoji-icon-005` | 💎 | `U+1F48E` | GEM STONE | `GemStoneIcon` | `Buat SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **31** | 13 |
| `emoji-icon-006` | 🎉 | `U+1F389` | PARTY POPPER | `PartyPopperIcon` | `Buat SVG` | `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **30** | 21 |
| `emoji-icon-007` | 🔥 | `U+1F525` | FIRE | `FireIcon` | `Ada SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **29** | 18 |
| `emoji-icon-008` | ⚡ | `U+26A1` | HIGH VOLTAGE SIGN | `HighVoltageIcon` | `Buat SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **24** | 13 |
| `emoji-icon-009` | ✕ | `U+2715` | MULTIPLICATION X | `MultiplicationXIcon` | `Buat SVG` | `dictionary-and-search`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **23** | 19 |
| `emoji-icon-010` | 🔊 | `U+1F50A` | SPEAKER WITH THREE SOUND WAVES | `SpeakerThreeSoundWavesIcon` | `Buat SVG` | `dictionary-and-search`, `gamification-modals`, `page-ui-and-actions`, `study-features-ui` | **23** | 18 |
| `emoji-icon-011` | 📝 | `U+1F4DD` | MEMO | `MemoIcon` | `Ada SVG` | `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `study-features-ui` | **20** | 11 |
| `emoji-icon-012` | ❤️ | `U+2764 U+FE0F` | HEAVY BLACK HEART | `HeartIcon` | `Buat SVG` | `gamification-modals`, `general-ui-and-system`, `lesson-and-roadmap-icons`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars` | **20** | 13 |
| `emoji-icon-013` | ✓ | `U+2713` | CHECK MARK | `CheckMarkIcon` | `Ada SVG` | `dictionary-and-search`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars` | **20** | 14 |
| `emoji-icon-014` | 🚀 | `U+1F680` | ROCKET | `RocketIcon` | `Buat SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions`, `study-features-ui` | **20** | 12 |
| `emoji-icon-015` | 🗣️ | `U+1F5E3 U+FE0F` | SPEAKING HEAD IN SILHOUETTE | `SpeakingHeadInSilhouetteIcon` | `Ada SVG` | `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions` | **19** | 9 |
| `emoji-icon-016` | 🎌 | `U+1F38C` | CROSSED FLAGS | `CrossedFlagsIcon` | `Buat SVG` | `lesson-and-roadmap-icons`, `page-ui-and-actions` | **19** | 7 |
| `emoji-icon-017` | 🎁 | `U+1F381` | WRAPPED PRESENT | `WrappedPresentIcon` | `Buat SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **19** | 10 |
| `emoji-icon-018` | 📖 | `U+1F4D6` | OPEN BOOK | `OpenBookIcon` | `Ada SVG` | `gamification-modals`, `general-ui-and-system`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **17** | 15 |
| `emoji-icon-019` | 🔄 | `U+1F504` | ANTICLOCKWISE DOWNWARDS AND UPWARDS OPEN CIRCLE ARROWS | `AnticlockwiseDownwardsUpwardsOpenIcon` | `Ada SVG` | `dictionary-and-search`, `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **17** | 9 |
| `emoji-icon-020` | 🌸 | `U+1F338` | CHERRY BLOSSOM | `CherryBlossomIcon` | `Buat SVG` | `general-ui-and-system`, `lesson-and-roadmap-icons`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars` | **17** | 10 |
| `emoji-icon-021` | 🎮 | `U+1F3AE` | VIDEO GAME | `VideoGameIcon` | `Ada SVG` | `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars` | **16** | 6 |
| `emoji-icon-022` | 🔒 | `U+1F512` | LOCK | `LockIcon` | `Ada SVG` | `gamification-modals`, `navigation-and-header`, `page-ui-and-actions` | **16** | 9 |
| `emoji-icon-023` | 💡 | `U+1F4A1` | ELECTRIC LIGHT BULB | `ElectricBulbIcon` | `Ada SVG` | `page-ui-and-actions`, `study-features-ui` | **16** | 11 |
| `emoji-icon-024` | 📚 | `U+1F4DA` | BOOKS | `BooksIcon` | `Ada SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **15** | 13 |
| `emoji-icon-025` | ➔ | `U+2794` | HEAVY WIDE-HEADED RIGHTWARDS ARROW | `WideHeadedRightwardsArrowIcon` | `Ada SVG` | `general-ui-and-system`, `page-ui-and-actions` | **14** | 3 |
| `emoji-icon-026` | ⭐ | `U+2B50` | WHITE MEDIUM STAR | `StarIcon` | `Ada SVG` | `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars` | **14** | 12 |
| `emoji-icon-027` | ⏱️ | `U+23F1 U+FE0F` | STOPWATCH | `StopwatchIcon` | `Buat SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `page-ui-and-actions`, `study-features-ui` | **14** | 14 |
| `emoji-icon-028` | ✅ | `U+2705` | WHITE HEAVY CHECK MARK | `CheckMarkIcon` | `Ada SVG` | `gamification-quests-leaderboard`, `navigation-and-header`, `page-ui-and-actions`, `study-features-ui` | **14** | 7 |
| `emoji-icon-029` | 🎧 | `U+1F3A7` | HEADPHONE | `HeadphoneIcon` | `Buat SVG` | `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions` | **13** | 9 |
| `emoji-icon-030` | ☀️ | `U+2600 U+FE0F` | BLACK SUN WITH RAYS | `SunRaysIcon` | `Buat SVG` | `general-ui-and-system`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars` | **13** | 5 |
| `emoji-icon-031` | 🏪 | `U+1F3EA` | CONVENIENCE STORE | `ConvenienceStoreIcon` | `Buat SVG` | `character-dialogue-avatars`, `lesson-and-roadmap-icons` | **12** | 4 |
| `emoji-icon-032` | 🗺️ | `U+1F5FA U+FE0F` | WORLD MAP | `WorldMapIcon` | `Buat SVG` | `lesson-and-roadmap-icons`, `page-ui-and-actions` | **12** | 5 |
| `emoji-icon-033` | ⏰ | `U+23F0` | ALARM CLOCK | `AlarmClockIcon` | `Buat SVG` | `general-ui-and-system`, `lesson-and-roadmap-icons`, `page-ui-and-actions` | **12** | 5 |
| `emoji-icon-034` | ⚠️ | `U+26A0 U+FE0F` | WARNING SIGN | `WarningIcon` | `Buat SVG` | `general-ui-and-system`, `page-ui-and-actions`, `study-features-ui` | **12** | 7 |
| `emoji-icon-035` | 🦊 | `U+1F98A` | FOX FACE | `FoxFaceIcon` | `Buat SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `profile-badges-and-avatars` | **12** | 7 |
| `emoji-icon-036` | ✨ | `U+2728` | SPARKLES | `SparklesIcon` | `Ada SVG` | `gamification-quests-leaderboard`, `navigation-and-header`, `page-ui-and-actions`, `study-features-ui` | **12** | 7 |
| `emoji-icon-037` | 👦🏻 | `U+1F466 U+1F3FB` | BOY + EMOJI MODIFIER FITZPATRICK TYPE-1-2 | `Boy12Icon` | `Buat SVG` | `character-dialogue-avatars` | **10** | 2 |
| `emoji-icon-038` | ⛩️ | `U+26E9 U+FE0F` | SHINTO SHRINE | `ShintoShrineIcon` | `Ada SVG` | `dictionary-and-search`, `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars` | **10** | 6 |
| `emoji-icon-039` | 👨‍👩‍👧‍👦 | `U+1F468 U+200D U+1F469 U+200D U+1F467 U+200D U+1F466` | MAN + WOMAN + GIRL + BOY | `ManWomanGirlBoyIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **9** | 3 |
| `emoji-icon-040` | 🎒 | `U+1F392` | SCHOOL SATCHEL | `SchoolSatchelIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **9** | 3 |
| `emoji-icon-041` | 👩🏻‍💼 | `U+1F469 U+1F3FB U+200D U+1F4BC` | WOMAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + BRIEFCASE | `Woman12BriefcaseIcon` | `Buat SVG` | `character-dialogue-avatars` | **9** | 2 |
| `emoji-icon-042` | 👨🏻 | `U+1F468 U+1F3FB` | MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 | `Man12Icon` | `Buat SVG` | `character-dialogue-avatars` | **9** | 1 |
| `emoji-icon-043` | 👨🏻‍💼 | `U+1F468 U+1F3FB U+200D U+1F4BC` | MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + BRIEFCASE | `Man12BriefcaseIcon` | `Buat SVG` | `character-dialogue-avatars` | **9** | 2 |
| `emoji-icon-044` | 🏨 | `U+1F3E8` | HOTEL | `HotelIcon` | `Buat SVG` | `character-dialogue-avatars`, `lesson-and-roadmap-icons` | **9** | 3 |
| `emoji-icon-045` | 👑 | `U+1F451` | CROWN | `CrownIcon` | `Buat SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars` | **9** | 5 |
| `emoji-icon-046` | 🎴 | `U+1F3B4` | FLOWER PLAYING CARDS | `FlowerPlayingCardsIcon` | `Buat SVG` | `gamification-modals`, `page-ui-and-actions`, `study-features-ui` | **9** | 6 |
| `emoji-icon-047` | 🗼 | `U+1F5FC` | TOKYO TOWER | `TokyoTowerIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **8** | 3 |
| `emoji-icon-048` | 👩🏻 | `U+1F469 U+1F3FB` | WOMAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 | `Woman12Icon` | `Buat SVG` | `character-dialogue-avatars` | **8** | 1 |
| `emoji-icon-049` | ✍️ | `U+270D U+FE0F` | WRITING HAND | `WritingHandIcon` | `Buat SVG` | `lesson-and-roadmap-icons`, `page-ui-and-actions`, `study-features-ui` | **8** | 7 |
| `emoji-icon-050` | 🤝 | `U+1F91D` | HANDSHAKE | `HandshakeIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **7** | 2 |
| `emoji-icon-051` | 🚌 | `U+1F68C` | BUS | `BusIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **7** | 2 |
| `emoji-icon-052` | 🇯🇵 | `U+1F1EF U+1F1F5` | REGIONAL INDICATOR SYMBOL LETTER J + REGIONAL INDICATOR SYMBOL LETTER P | `RegionalIndicatorLetterJIcon` | `Ada SVG` | `gamification-modals`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions` | **7** | 5 |
| `emoji-icon-053` | ♾️ | `U+267E U+FE0F` | PERMANENT PAPER SIGN | `PermanentPaperIcon` | `Buat SVG` | `gamification-modals`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars` | **7** | 7 |
| `emoji-icon-054` | 🔤 | `U+1F524` | INPUT SYMBOL FOR LATIN LETTERS | `InputForLatinLettersIcon` | `Buat SVG` | `gamification-quests-leaderboard`, `general-ui-and-system`, `page-ui-and-actions` | **7** | 4 |
| `emoji-icon-055` | ❌ | `U+274C` | CROSS MARK | `CrossMarkIcon` | `Buat SVG` | `page-ui-and-actions`, `study-features-ui` | **7** | 5 |
| `emoji-icon-056` | ⚙️ | `U+2699 U+FE0F` | GEAR | `GearIcon` | `Buat SVG` | `page-ui-and-actions` | **7** | 4 |
| `emoji-icon-057` | 🧪 | `U+1F9EA` | TEST TUBE | `TestTubeIcon` | `Buat SVG` | `general-ui-and-system`, `page-ui-and-actions` | **7** | 4 |
| `emoji-icon-058` | 🛡️ | `U+1F6E1 U+FE0F` | SHIELD | `ShieldIcon` | `Buat SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `profile-badges-and-avatars` | **6** | 4 |
| `emoji-icon-059` | 🎓 | `U+1F393` | GRADUATION CAP | `GraduationCapIcon` | `Ada SVG` | `lesson-and-roadmap-icons`, `page-ui-and-actions` | **6** | 3 |
| `emoji-icon-060` | 👁️ | `U+1F441 U+FE0F` | EYE | `EyeIcon` | `Buat SVG` | `lesson-and-roadmap-icons`, `page-ui-and-actions`, `study-features-ui` | **6** | 6 |
| `emoji-icon-061` | 💬 | `U+1F4AC` | SPEECH BALLOON | `SpeechBalloonIcon` | `Buat SVG` | `page-ui-and-actions` | **6** | 3 |
| `emoji-icon-062` | 😎 | `U+1F60E` | SMILING FACE WITH SUNGLASSES | `SmilingFaceSunglassesIcon` | `Buat SVG` | `gamification-quests-leaderboard`, `general-ui-and-system` | **6** | 2 |
| `emoji-icon-063` | 👨🏻‍🍳 | `U+1F468 U+1F3FB U+200D U+1F373` | MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + COOKING | `Man12CookingIcon` | `Buat SVG` | `character-dialogue-avatars` | **5** | 2 |
| `emoji-icon-064` | 👱🏻‍♀️ | `U+1F471 U+1F3FB U+200D U+2640 U+FE0F` | PERSON WITH BLOND HAIR + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + FEMALE SIGN | `PersonBlondHair1Icon` | `Buat SVG` | `character-dialogue-avatars` | **5** | 1 |
| `emoji-icon-065` | 🧩 | `U+1F9E9` | JIGSAW PUZZLE PIECE | `JigsawPuzzlePieceIcon` | `Buat SVG` | `lesson-and-roadmap-icons`, `page-ui-and-actions`, `study-features-ui` | **5** | 5 |
| `emoji-icon-066` | 🔔 | `U+1F514` | BELL | `BellIcon` | `Buat SVG` | `general-ui-and-system`, `page-ui-and-actions` | **5** | 3 |
| `emoji-icon-067` | 🐢 | `U+1F422` | TURTLE | `TurtleIcon` | `Buat SVG` | `study-features-ui` | **5** | 3 |
| `emoji-icon-068` | 🥉 | `U+1F949` | THIRD PLACE MEDAL | `ThirdPlaceMedalIcon` | `Ada SVG` | `gamification-quests-leaderboard`, `profile-badges-and-avatars` | **4** | 3 |
| `emoji-icon-069` | 🥈 | `U+1F948` | SECOND PLACE MEDAL | `SecondPlaceMedalIcon` | `Ada SVG` | `gamification-quests-leaderboard`, `profile-badges-and-avatars` | **4** | 3 |
| `emoji-icon-070` | 📺 | `U+1F4FA` | TELEVISION | `TelevisionIcon` | `Buat SVG` | `character-dialogue-avatars` | **4** | 1 |
| `emoji-icon-071` | 👨🏻‍⚕️ | `U+1F468 U+1F3FB U+200D U+2695 U+FE0F` | MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + STAFF OF AESCULAPIUS | `Man12StaffIcon` | `Buat SVG` | `character-dialogue-avatars` | **4** | 2 |
| `emoji-icon-072` | 🧔🏻‍♂️ | `U+1F9D4 U+1F3FB U+200D U+2642 U+FE0F` | BEARDED PERSON + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + MALE SIGN | `BeardedPerson12Icon` | `Buat SVG` | `character-dialogue-avatars` | **4** | 1 |
| `emoji-icon-073` | 👧🏻 | `U+1F467 U+1F3FB` | GIRL + EMOJI MODIFIER FITZPATRICK TYPE-1-2 | `Girl12Icon` | `Buat SVG` | `character-dialogue-avatars` | **4** | 2 |
| `emoji-icon-074` | 💼 | `U+1F4BC` | BRIEFCASE | `BriefcaseIcon` | `Buat SVG` | `character-dialogue-avatars`, `lesson-and-roadmap-icons` | **4** | 2 |
| `emoji-icon-075` | ⏳ | `U+23F3` | HOURGLASS WITH FLOWING SAND | `HourglassFlowingSandIcon` | `Buat SVG` | `general-ui-and-system`, `lesson-and-roadmap-icons` | **4** | 4 |
| `emoji-icon-076` | 🍱 | `U+1F371` | BENTO BOX | `BentoBoxIcon` | `Ada SVG` | `character-dialogue-avatars`, `gamification-quests-leaderboard`, `lesson-and-roadmap-icons` | **4** | 4 |
| `emoji-icon-077` | 🧭 | `U+1F9ED` | COMPASS | `CompassIcon` | `Ada SVG` | `lesson-and-roadmap-icons`, `profile-badges-and-avatars` | **4** | 3 |
| `emoji-icon-078` | 📦 | `U+1F4E6` | PACKAGE | `PackageIcon` | `Buat SVG` | `lesson-and-roadmap-icons`, `page-ui-and-actions` | **4** | 3 |
| `emoji-icon-079` | 📋 | `U+1F4CB` | CLIPBOARD | `ClipboardIcon` | `Buat SVG` | `dictionary-and-search`, `page-ui-and-actions` | **4** | 3 |
| `emoji-icon-080` | 💪 | `U+1F4AA` | FLEXED BICEPS | `FlexedBicepsIcon` | `Buat SVG` | `gamification-modals`, `gamification-quests-leaderboard`, `page-ui-and-actions` | **4** | 4 |
| `emoji-icon-081` | ✏️ | `U+270F U+FE0F` | PENCIL | `PencilIcon` | `Buat SVG` | `gamification-modals`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui` | **4** | 4 |
| `emoji-icon-082` | 🔖 | `U+1F516` | BOOKMARK | `BookmarkIcon` | `Buat SVG` | `page-ui-and-actions` | **4** | 2 |
| `emoji-icon-083` | 😢 | `U+1F622` | CRYING FACE | `CryingFaceIcon` | `Buat SVG` | `page-ui-and-actions` | **4** | 4 |
| `emoji-icon-084` | ➡️ | `U+27A1 U+FE0F` | BLACK RIGHTWARDS ARROW | `RightwardsArrowIcon` | `Ada SVG` | `page-ui-and-actions` | **4** | 4 |
| `emoji-icon-085` | 🇮🇩 | `U+1F1EE U+1F1E9` | REGIONAL INDICATOR SYMBOL LETTER I + REGIONAL INDICATOR SYMBOL LETTER D | `RegionalIndicatorLetterIIcon` | `Buat SVG` | `page-ui-and-actions`, `study-features-ui` | **4** | 3 |
| `emoji-icon-086` | 🇬🇧 | `U+1F1EC U+1F1E7` | REGIONAL INDICATOR SYMBOL LETTER G + REGIONAL INDICATOR SYMBOL LETTER B | `RegionalIndicatorLetterGIcon` | `Buat SVG` | `page-ui-and-actions`, `study-features-ui` | **4** | 3 |
| `emoji-icon-087` | 📜 | `U+1F4DC` | SCROLL | `ScrollIcon` | `Buat SVG` | `page-ui-and-actions`, `profile-badges-and-avatars` | **4** | 3 |
| `emoji-icon-088` | 📌 | `U+1F4CC` | PUSHPIN | `PushpinIcon` | `Buat SVG` | `profile-badges-and-avatars`, `study-features-ui` | **4** | 2 |
| `emoji-icon-089` | 🗑️ | `U+1F5D1 U+FE0F` | WASTEBASKET | `WastebasketIcon` | `Buat SVG` | `page-ui-and-actions`, `profile-badges-and-avatars` | **4** | 3 |
| `emoji-icon-090` | 📱 | `U+1F4F1` | MOBILE PHONE | `MobilePhoneIcon` | `Buat SVG` | `page-ui-and-actions` | **4** | 2 |
| `emoji-icon-091` | 🥇 | `U+1F947` | FIRST PLACE MEDAL | `FirstPlaceMedalIcon` | `Ada SVG` | `gamification-quests-leaderboard`, `profile-badges-and-avatars` | **3** | 2 |
| `emoji-icon-092` | 👱🏼‍♂️ | `U+1F471 U+1F3FC U+200D U+2642 U+FE0F` | PERSON WITH BLOND HAIR + EMOJI MODIFIER FITZPATRICK TYPE-3 + MALE SIGN | `PersonBlondHair3Icon` | `Buat SVG` | `character-dialogue-avatars` | **3** | 1 |
| `emoji-icon-093` | 👮🏻‍♂️ | `U+1F46E U+1F3FB U+200D U+2642 U+FE0F` | POLICE OFFICER + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + MALE SIGN | `PoliceOfficer12Icon` | `Buat SVG` | `character-dialogue-avatars` | **3** | 2 |
| `emoji-icon-094` | 👩🏻‍🏫 | `U+1F469 U+1F3FB U+200D U+1F3EB` | WOMAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + SCHOOL | `Woman12SchoolIcon` | `Buat SVG` | `character-dialogue-avatars` | **3** | 1 |
| `emoji-icon-095` | 🔢 | `U+1F522` | INPUT SYMBOL FOR NUMBERS | `InputForNumbersIcon` | `Buat SVG` | `lesson-and-roadmap-icons`, `page-ui-and-actions` | **3** | 3 |
| `emoji-icon-096` | 🗻 | `U+1F5FB` | MOUNT FUJI | `MountFujiIcon` | `Ada SVG` | `lesson-and-roadmap-icons`, `profile-badges-and-avatars` | **3** | 3 |
| `emoji-icon-097` | 🔍 | `U+1F50D` | LEFT-POINTING MAGNIFYING GLASS | `LeftPointingMagnifyingGlassIcon` | `Buat SVG` | `general-ui-and-system`, `page-ui-and-actions`, `study-features-ui` | **3** | 3 |
| `emoji-icon-098` | 🌐 | `U+1F310` | GLOBE WITH MERIDIANS | `GlobeMeridiansIcon` | `Buat SVG` | `page-ui-and-actions` | **3** | 3 |
| `emoji-icon-099` | 📭 | `U+1F4ED` | OPEN MAILBOX WITH LOWERED FLAG | `OpenMailboxLoweredFlagIcon` | `Buat SVG` | `page-ui-and-actions` | **3** | 3 |
| `emoji-icon-100` | 🧠 | `U+1F9E0` | BRAIN | `BrainIcon` | `Buat SVG` | `general-ui-and-system`, `page-ui-and-actions` | **3** | 3 |
| `emoji-icon-101` | ✗ | `U+2717` | BALLOT X | `BallotXIcon` | `Buat SVG` | `page-ui-and-actions` | **3** | 3 |
| `emoji-icon-102` | 🏠 | `U+1F3E0` | HOUSE BUILDING | `HouseBuildingIcon` | `Buat SVG` | `page-ui-and-actions`, `study-features-ui` | **3** | 3 |
| `emoji-icon-103` | 👨🏻‍✈️ | `U+1F468 U+1F3FB U+200D U+2708 U+FE0F` | MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + AIRPLANE | `Man12AirplaneIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-104` | 🧑🏻‍🎓 | `U+1F9D1 U+1F3FB U+200D U+1F393` | ADULT + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + GRADUATION CAP | `Adult12GraduationIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-105` | 🤵🏻 | `U+1F935 U+1F3FB` | MAN IN TUXEDO + EMOJI MODIFIER FITZPATRICK TYPE-1-2 | `ManInTuxedo1Icon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-106` | 👨🏻‍🏫 | `U+1F468 U+1F3FB U+200D U+1F3EB` | MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + SCHOOL | `Man12SchoolIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-107` | 🚲 | `U+1F6B2` | BICYCLE | `BicycleIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-108` | 🕺 | `U+1F57A` | MAN DANCING | `ManDancingIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-109` | 🏢 | `U+1F3E2` | OFFICE BUILDING | `OfficeBuildingIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-110` | 🧑🏻‍💻 | `U+1F9D1 U+1F3FB U+200D U+1F4BB` | ADULT + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + PERSONAL COMPUTER | `Adult12PersonalIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-111` | 👨🏻‍💻 | `U+1F468 U+1F3FB U+200D U+1F4BB` | MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + PERSONAL COMPUTER | `Man12PersonalIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-112` | ☕ | `U+2615` | HOT BEVERAGE | `HotBeverageIcon` | `Ada SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-113` | 🏦 | `U+1F3E6` | BANK | `BankIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-114` | 📅 | `U+1F4C5` | CALENDAR | `CalendarIcon` | `Buat SVG` | `character-dialogue-avatars`, `lesson-and-roadmap-icons` | **2** | 2 |
| `emoji-icon-115` | 👉 | `U+1F449` | WHITE RIGHT POINTING BACKHAND INDEX | `RightPointingBackhandIndexIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **2** | 2 |
| `emoji-icon-116` | 💴 | `U+1F4B4` | BANKNOTE WITH YEN SIGN | `BanknoteYenIcon` | `Ada SVG` | `lesson-and-roadmap-icons` | **2** | 2 |
| `emoji-icon-117` | 💳 | `U+1F4B3` | CREDIT CARD | `CreditCardIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **2** | 2 |
| `emoji-icon-118` | 🚶 | `U+1F6B6` | PEDESTRIAN | `PedestrianIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **2** | 2 |
| `emoji-icon-119` | ⛰️ | `U+26F0 U+FE0F` | MOUNTAIN | `MountainIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **2** | 2 |
| `emoji-icon-120` | 🚧 | `U+1F6A7` | CONSTRUCTION SIGN | `ConstructionIcon` | `Buat SVG` | `navigation-and-header` | **2** | 1 |
| `emoji-icon-121` | 🟢 | `U+1F7E2` | LARGE GREEN CIRCLE | `LargeGreenCircleIcon` | `Buat SVG` | `gamification-modals`, `page-ui-and-actions` | **2** | 2 |
| `emoji-icon-122` | 🚨 | `U+1F6A8` | POLICE CARS REVOLVING LIGHT | `PoliceCarsRevolvingIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 2 |
| `emoji-icon-123` | 📧 | `U+1F4E7` | E-MAIL SYMBOL | `EMailIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 2 |
| `emoji-icon-124` | ☆ | `U+2606` | WHITE STAR | `StarIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 2 |
| `emoji-icon-125` | 🤔 | `U+1F914` | THINKING FACE | `ThinkingFaceIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 1 |
| `emoji-icon-126` | 🌟 | `U+1F31F` | GLOWING STAR | `GlowingStarIcon` | `Ada SVG` | `page-ui-and-actions`, `study-features-ui` | **2** | 2 |
| `emoji-icon-127` | 👍 | `U+1F44D` | THUMBS UP SIGN | `ThumbsUpIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 2 |
| `emoji-icon-128` | 💤 | `U+1F4A4` | SLEEPING SYMBOL | `SleepingIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 2 |
| `emoji-icon-129` | 🌳 | `U+1F333` | DECIDUOUS TREE | `DeciduousTreeIcon` | `Buat SVG` | `page-ui-and-actions`, `profile-badges-and-avatars` | **2** | 2 |
| `emoji-icon-130` | 🏯 | `U+1F3EF` | JAPANESE CASTLE | `JapaneseCastleIcon` | `Buat SVG` | `profile-badges-and-avatars` | **2** | 2 |
| `emoji-icon-131` | ⚔️ | `U+2694 U+FE0F` | CROSSED SWORDS | `CrossedSwordsIcon` | `Ada SVG` | `profile-badges-and-avatars` | **2** | 1 |
| `emoji-icon-132` | 🎏 | `U+1F38F` | CARP STREAMER | `CarpStreamerIcon` | `Buat SVG` | `navigation-and-header`, `profile-badges-and-avatars` | **2** | 2 |
| `emoji-icon-133` | 📊 | `U+1F4CA` | BAR CHART | `BarChartIcon` | `Ada SVG` | `page-ui-and-actions` | **2** | 2 |
| `emoji-icon-134` | 🎨 | `U+1F3A8` | ARTIST PALETTE | `ArtistPaletteIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 2 |
| `emoji-icon-135` | 🌙 | `U+1F319` | CRESCENT MOON | `CrescentMoonIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 1 |
| `emoji-icon-136` | 🖥️ | `U+1F5A5 U+FE0F` | DESKTOP COMPUTER | `DesktopComputerIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 1 |
| `emoji-icon-137` | 🏁 | `U+1F3C1` | CHEQUERED FLAG | `ChequeredFlagIcon` | `Buat SVG` | `page-ui-and-actions` | **2** | 1 |
| `emoji-icon-138` | 🐼 | `U+1F43C` | PANDA FACE | `PandaFaceIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **2** | 2 |
| `emoji-icon-139` | 👨‍💼 | `U+1F468 U+200D U+1F4BC` | MAN + BRIEFCASE | `ManBriefcaseIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-140` | 👩‍🦰 | `U+1F469 U+200D U+1F9B0` | WOMAN + EMOJI COMPONENT RED HAIR | `WomanComponentRedHairIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-141` | 👨‍🍳 | `U+1F468 U+200D U+1F373` | MAN + COOKING | `ManCookingIcon` | `Buat SVG` | `character-dialogue-avatars` | **2** | 1 |
| `emoji-icon-142` | 🔷 | `U+1F537` | LARGE BLUE DIAMOND | `LargeBlueDiamondIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-143` | 🔴 | `U+1F534` | LARGE RED CIRCLE | `LargeRedCircleIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-144` | 💚 | `U+1F49A` | GREEN HEART | `GreenHeartIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-145` | 💜 | `U+1F49C` | PURPLE HEART | `PurpleHeartIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-146` | 🦪 | `U+1F9AA` | OYSTER | `OysterIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-147` | ❄️ | `U+2744 U+FE0F` | SNOWFLAKE | `SnowflakeIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **1** | 1 |
| `emoji-icon-148` | 🚇 | `U+1F687` | METRO | `MetroIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **1** | 1 |
| `emoji-icon-149` | 🤒 | `U+1F912` | FACE WITH THERMOMETER | `FaceThermometerIcon` | `Buat SVG` | `character-dialogue-avatars` | **1** | 1 |
| `emoji-icon-150` | 👨🏻‍🦳 | `U+1F468 U+1F3FB U+200D U+1F9B3` | MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + EMOJI COMPONENT WHITE HAIR | `Man12ComponentIcon` | `Buat SVG` | `character-dialogue-avatars` | **1** | 1 |
| `emoji-icon-151` | ❓ | `U+2753` | BLACK QUESTION MARK ORNAMENT | `QuestionMarkOrnamentIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **1** | 1 |
| `emoji-icon-152` | 👔 | `U+1F454` | NECKTIE | `NecktieIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **1** | 1 |
| `emoji-icon-153` | 💭 | `U+1F4AD` | THOUGHT BALLOON | `ThoughtBalloonIcon` | `Buat SVG` | `lesson-and-roadmap-icons` | **1** | 1 |
| `emoji-icon-154` | ⌫ | `U+232B` | ERASE TO THE LEFT | `EraseToTheLeftIcon` | `Buat SVG` | `general-ui-and-system` | **1** | 1 |
| `emoji-icon-155` | 🍃 | `U+1F343` | LEAF FLUTTERING IN WIND | `LeafFlutteringInWindIcon` | `Buat SVG` | `dictionary-and-search` | **1** | 1 |
| `emoji-icon-156` | 🎶 | `U+1F3B6` | MULTIPLE MUSICAL NOTES | `MultipleMusicalNotesIcon` | `Buat SVG` | `dictionary-and-search` | **1** | 1 |
| `emoji-icon-157` | 🏷️ | `U+1F3F7 U+FE0F` | LABEL | `LabelIcon` | `Buat SVG` | `general-ui-and-system` | **1** | 1 |
| `emoji-icon-158` | 📷 | `U+1F4F7` | CAMERA | `CameraIcon` | `Ada SVG` | `general-ui-and-system` | **1** | 1 |
| `emoji-icon-159` | 📥 | `U+1F4E5` | INBOX TRAY | `InboxTrayIcon` | `Buat SVG` | `general-ui-and-system` | **1** | 1 |
| `emoji-icon-160` | 🖨️ | `U+1F5A8 U+FE0F` | PRINTER | `PrinterIcon` | `Buat SVG` | `general-ui-and-system` | **1** | 1 |
| `emoji-icon-161` | 🛍️ | `U+1F6CD U+FE0F` | SHOPPING BAGS | `ShoppingBagsIcon` | `Buat SVG` | `gamification-modals` | **1** | 1 |
| `emoji-icon-162` | 🚫 | `U+1F6AB` | NO ENTRY SIGN | `NoEntryIcon` | `Buat SVG` | `gamification-modals` | **1** | 1 |
| `emoji-icon-163` | 💧 | `U+1F4A7` | DROPLET | `DropletIcon` | `Buat SVG` | `gamification-modals` | **1** | 1 |
| `emoji-icon-164` | 🦉 | `U+1F989` | OWL | `OwlIcon` | `Buat SVG` | `gamification-modals` | **1** | 1 |
| `emoji-icon-165` | 💮 | `U+1F4AE` | WHITE FLOWER | `FlowerIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-166` | ⌛ | `U+231B` | HOURGLASS | `HourglassIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-167` | 🎲 | `U+1F3B2` | GAME DIE | `GameDieIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-168` | 🎬 | `U+1F3AC` | CLAPPER BOARD | `ClapperBoardIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-169` | 🟡 | `U+1F7E1` | LARGE YELLOW CIRCLE | `LargeYellowCircleIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-170` | 🏮 | `U+1F3EE` | IZAKAYA LANTERN | `IzakayaLanternIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-171` | 💔 | `U+1F494` | BROKEN HEART | `BrokenHeartIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-172` | 🌋 | `U+1F30B` | VOLCANO | `VolcanoIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-173` | ✒️ | `U+2712 U+FE0F` | BLACK NIB | `NibIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-174` | 🌱 | `U+1F331` | SEEDLING | `SeedlingIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-175` | 🏹 | `U+1F3F9` | BOW AND ARROW | `BowArrowIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-176` | ♛ | `U+265B` | BLACK CHESS QUEEN | `ChessQueenIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-177` | 🕐 | `U+1F550` | CLOCK FACE ONE OCLOCK | `ClockFaceOneOclockIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-178` | 👥 | `U+1F465` | BUSTS IN SILHOUETTE | `BustsInSilhouetteIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-179` | 📘 | `U+1F4D8` | BLUE BOOK | `BlueBookIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-180` | ⚪ | `U+26AA` | MEDIUM WHITE CIRCLE | `CircleIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-181` | 🧙‍♂️ | `U+1F9D9 U+200D U+2642 U+FE0F` | MAGE + MALE SIGN | `MageMaleIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-182` | 🪶 | `U+1FAB6` | FEATHER | `FeatherIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-183` | 🎭 | `U+1F3AD` | PERFORMING ARTS | `PerformingArtsIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-184` | 🍣 | `U+1F363` | SUSHI | `SushiIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-185` | 👹 | `U+1F479` | JAPANESE OGRE | `JapaneseOgreIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-186` | 🐱 | `U+1F431` | CAT FACE | `CatFaceIcon` | `Buat SVG` | `profile-badges-and-avatars` | **1** | 1 |
| `emoji-icon-187` | 🌞 | `U+1F31E` | SUN WITH FACE | `SunFaceIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-188` | 🤖 | `U+1F916` | ROBOT FACE | `RobotFaceIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-189` | 📐 | `U+1F4D0` | TRIANGULAR RULER | `TriangularRulerIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-190` | 📄 | `U+1F4C4` | PAGE FACING UP | `PageFacingUpIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-191` | 🗂️ | `U+1F5C2 U+FE0F` | CARD INDEX DIVIDERS | `CardIndexDividersIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-192` | 😅 | `U+1F605` | SMILING FACE WITH OPEN MOUTH AND COLD SWEAT | `SmilingFaceOpenMouthIcon` | `Buat SVG` | `page-ui-and-actions` | **1** | 1 |
| `emoji-icon-193` | 🐯 | `U+1F42F` | TIGER FACE | `TigerFaceIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-194` | 🐰 | `U+1F430` | RABBIT FACE | `RabbitFaceIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-195` | 🦁 | `U+1F981` | LION FACE | `LionFaceIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-196` | 🐨 | `U+1F428` | KOALA | `KoalaIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-197` | 🐸 | `U+1F438` | FROG FACE | `FrogFaceIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-198` | 🐻 | `U+1F43B` | BEAR FACE | `BearFaceIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-199` | 🦄 | `U+1F984` | UNICORN FACE | `UnicornFaceIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-200` | 🐵 | `U+1F435` | MONKEY FACE | `MonkeyFaceIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-201` | 🥳 | `U+1F973` | FACE WITH PARTY HORN AND PARTY HAT | `FacePartyHornPartyIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-202` | 🧐 | `U+1F9D0` | FACE WITH MONOCLE | `FaceMonocleIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-203` | 🍿 | `U+1F37F` | POPCORN | `PopcornIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-204` | 💯 | `U+1F4AF` | HUNDRED POINTS SYMBOL | `HundredPointsIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-205` | 💩 | `U+1F4A9` | PILE OF POO | `PilePooIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-206` | 😼 | `U+1F63C` | CAT FACE WITH WRY SMILE | `CatFaceWrySmileIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-207` | 🛠️ | `U+1F6E0 U+FE0F` | HAMMER AND WRENCH | `HammerWrenchIcon` | `Buat SVG` | `study-features-ui` | **1** | 1 |
| `emoji-icon-208` | 👆 | `U+1F446` | WHITE UP POINTING BACKHAND INDEX | `UpPointingBackhandIndexIcon` | `Buat SVG` | `study-features-ui` | **1** | 1 |
| `emoji-icon-209` | 🖌️ | `U+1F58C U+FE0F` | LOWER LEFT PAINTBRUSH | `LowerLeftPaintbrushIcon` | `Buat SVG` | `study-features-ui` | **1** | 1 |
| `emoji-icon-210` | 🧹 | `U+1F9F9` | BROOM | `BroomIcon` | `Buat SVG` | `study-features-ui` | **1** | 1 |
| `emoji-icon-211` | 👦 | `U+1F466` | BOY | `BoyIcon` | `Buat SVG` | `character-dialogue-avatars` | **1** | 1 |
| `emoji-icon-212` | 🕒 | `U+1F552` | CLOCK FACE THREE OCLOCK | `ClockFaceThreeOclockIcon` | `Buat SVG` | `gamification-quests-leaderboard` | **1** | 1 |
| `emoji-icon-213` | 🎆 | `U+1F386` | FIREWORKS | `FireworksIcon` | `Buat SVG` | `navigation-and-header` | **1** | 1 |
| `emoji-icon-214` | 🎋 | `U+1F38B` | TANABATA TREE | `TanabataTreeIcon` | `Buat SVG` | `navigation-and-header` | **1** | 1 |
| `emoji-icon-215` | 🤿 | `U+1F93F` | DIVING MASK | `DivingMaskIcon` | `Buat SVG` | `navigation-and-header` | **1** | 1 |

---

## 4. Rincian Lokasi Penggunaan per Ikon (Detail File & Baris)

Berikut adalah pemetaan lengkap di mana setiap emoji digunakan beserta nomor baris dan konteks kodenya:

### `emoji-icon-001` — 👤 (`BustInSilhouetteIcon`)

- **Unicode:** `U+1F464` (BUST IN SILHOUETTE)
- **Status:** `partial-svg-exists` -> Gunakan `UserIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `character-dialogue-avatars`, `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 47 kali di 5 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2275`) — `👤 Manusia & Tubuh`
  - `src/app/profile/edit/page.tsx` (Baris: `532`) — `setSelectedAvatar("👤");`
  - `src/app/profile/page.tsx` (Baris: `4393`) — `{progress.isSuper ? "Super Member 👑" : "Standar 👤"}`
  - `src/components/jlpt/JlptCertificate.tsx` (Baris: `314, 428`) — `<label htmlFor="participant-name-input">👤 Nama Peserta:</label>`
  - `src/data/speaking.ts` (Baris: `48, 69, 101, 123, 145, 165, 186, 206, 237, 258, 279, 302, 334, 356, 378, 399, 443, 466, 487, 509, 553, 575, 597, 620, 665, 686, 708, 730, 774, 795, 826, 847, 878, 899, 920, 940, 973, 994, 1037, 1059, 1080, 1102`) — `avatar: "👤",`

### `emoji-icon-002` — 🏆 (`TrophyIcon`)

- **Unicode:** `U+1F3C6` (TROPHY)
- **Status:** `partial-svg-exists` -> Gunakan `TrophyIcon (src/components/icons/AppIcons.tsx & LessonIcon.tsx)`
- **Kategori:** `gamification-quests-leaderboard`, `general-ui-and-system`, `lesson-and-roadmap-icons`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 43 kali di 23 file
- **Lokasi File:**
  - `src/app/daily-quiz/page.tsx` (Baris: `462`) — `<div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🏆</div>`
  - `src/app/design-system/page.tsx` (Baris: `1279`) — `<span className="icon">🏆</span>`
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1351, 1468`) — `{results.totalPassed ? "Hantei: LULUS 🏆" : "Hantei: BELUM LULUS ⚠️"}`
  - `src/app/development/page.tsx` (Baris: `529, 532`) — `<FlagshipBadge style={{ background: "#10b981" }}>Beta Siap Dicoba • Module Baru 🏆</FlagshipBadge>`
  - `src/app/game/conjugation/page.tsx` (Baris: `803`) — `🏆 +{isMobileView ? 40 : score * 15} EXP Gained`
  - `src/app/game/sentence-builder/page.tsx` (Baris: `1116`) — `🏆 +15 EXP`
  - `src/app/hafalan/page.tsx` (Baris: `1020`) — `<div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🏆</div>`
  - `src/app/leaderboard/page.tsx` (Baris: `728`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`
  - `src/app/lesson/page.tsx` (Baris: `1518, 1698`) — `"LULUS UJIAN UNIT! 🏆",`
  - `src/app/not-found.tsx` (Baris: `240`) — `🏆 JLPT Level Practice`
  - `src/app/profile/page.tsx` (Baris: `4544, 4639`) — `🏆 {unlockedCount} / {allAchievementsList.length} Badge`
  - `src/app/quiz/writing/page.tsx` (Baris: `501`) — `<div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🏆</div>`
  - `src/app/roadmap/page.tsx` (Baris: `561, 577`) — `<h2>🏆 Matriks Kesiapan Ujian JLPT</h2>`
  - `src/app/settings/page.tsx` (Baris: `1067`) — `<span className="title">🏆 Update Peringkat & Liga</span>`
  - `src/components/gamification/GamificationAlert.tsx` (Baris: `214`) — `{data.type === "level" ? "⬆ Level Up" : "🏆 Achievement"}`
  - `src/components/home/LessonIcon.tsx` (Baris: `557`) — `i === "🏆"`
  - `src/data/lessons/basic.ts` (Baris: `1148, 1151`) — `title: 'Ujian Unit 🏆: ${unitCleanTitle}',`
  - `src/data/lessons/n5.ts` (Baris: `285, 679, 1031, 1430, 1816, 2211, 2616, 3027, 3411, 3794, 4174, 4545`) — `icon: "🏆",`
  - `src/data/lessonsData.ts` (Baris: `457, 460`) — `title: 'Ujian Unit 🏆: ${unitCleanTitle}',`
  - `src/features/kanji-kaiwa/components/KaiwaSummaryCard.tsx` (Baris: `136`) — `<TrophyBadge>🏆</TrophyBadge>`
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `458`) — `<span>🏆 Lencana Bulanan</span>`
  - `src/features/quests/components/MonthlyQuestHero.tsx` (Baris: `324, 324, 334`) — `{ target: 50, pos: 94, reward: "Lencana September 🏆", icon: "🏆", label: "50 Misi" },`
  - `src/utils/dailyQuests.ts` (Baris: `115`) — `icon: "🏆",`

### `emoji-icon-003` — ★ (`StarIcon`)

- **Unicode:** `U+2605` (BLACK STAR)
- **Status:** `partial-svg-exists` -> Gunakan `StarIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `dictionary-and-search`, `general-ui-and-system`, `page-ui-and-actions`
- **Total Penggunaan:** 35 kali di 5 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1579, 1584, 1731, 1736`) — `<div className="label">⭐ Susunan Kalimat (Pilih Posisi ★):</div>`
  - `src/app/game/page.tsx` (Baris: `1232`) — `{isBookmarked ? "★" : "☆"}`
  - `src/app/materi/page.tsx` (Baris: `1036`) — `{isBookmarked ? "★" : "☆"}`
  - `src/components/dictionary/KamusLightView.tsx` (Baris: `1003, 1376, 1560`) — `triggerToast("Disimpan ke favorit ★");`
  - `src/data/jlpt/Simulasi_Ujian/N5/n5_simulation_data.ts` (Baris: `5, 444, 445, 445, 455, 455, 461, 462, 462, 472, 472, 478, 479, 479, 489, 489, 495, 496, 496, 506, 506, 512, 513, 513, 523, 523`) — `starSlotIndex: number; // 0..3 index of the block that belongs in the ★ slot`

### `emoji-icon-004` — 🎯 (`DirectHitIcon`)

- **Unicode:** `U+1F3AF` (DIRECT HIT)
- **Status:** `partial-svg-exists` -> Gunakan `TargetIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 32 kali di 20 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `1179`) — `<span className="label">🎯 Quiz Benar</span>`
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1439`) — `<strong>🎯 Total Skor:</strong> Semua seksi sudah memenuhi batas minimal 19 poin, namun total skor ({results.totalScore}/`
  - `src/app/development/page.tsx` (Baris: `596`) — `<FeaturePill>🎯 Evaluasi Skor Instant</FeaturePill>`
  - `src/app/game/page.tsx` (Baris: `1177, 1249`) — `🎯 Kuis & Tantangan`
  - `src/app/grammar/lessons/[lessonId]/[sectionId]/page.tsx` (Baris: `520`) — `<SectionIconBadge>🎯</SectionIconBadge>`
  - `src/app/grammar/lessons/[lessonId]/page.tsx` (Baris: `537`) — `: "🎯 Ready for the exercise?"}`
  - `src/app/jlpt/mini-test/page.tsx` (Baris: `982`) — `<CategoryTag>🎯 Mini Test</CategoryTag>`
  - `src/app/jlpt/practice/page.tsx` (Baris: `1298, 1335, 1337, 1634`) — `{practiceMode === "flashcard" ? "🎴 Flashcard" : "🎯 Drill"}`
  - `src/app/learning/page.tsx` (Baris: `492`) — `🎯{" "}`
  - `src/app/lessons/page.tsx` (Baris: `560`) — `🎯{" "}`
  - `src/app/materi/page.tsx` (Baris: `949`) — `<ProgressIconBadge>🎯</ProgressIconBadge>`
  - `src/app/not-found.tsx` (Baris: `246`) — `🎯 Quiz Hub & Practice`
  - `src/app/practice/page.tsx` (Baris: `486, 546, 658, 677`) — `icon: "🎯",`
  - `src/app/profile/edit/page.tsx` (Baris: `502`) — `"Belajar bahasa Jepang untuk menguasai Kanji dan percakapan harian. Target lulus JLPT N5 tahun ini! 🎯",`
  - `src/app/profile/page.tsx` (Baris: `2529, 2542, 4633`) — `icon: "🎯",`
  - `src/app/roadmap/page.tsx` (Baris: `549`) — `<AnalyticLabel>Pelajaran Selesai 🎯</AnalyticLabel>`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `800, 1100`) — `icon: "🎯",`
  - `src/context/ProgressContext.tsx` (Baris: `174`) — `bio: "Belajar bahasa Jepang untuk menguasai Kanji dan percakapan harian. Target lulus JLPT N5 tahun ini! 🎯",`
  - `src/features/daily-study/components/DailyDashboard.tsx` (Baris: `677`) — `<h1>Target Hafalan Harian 🎯</h1>`
  - `src/utils/dailyQuests.ts` (Baris: `55, 76, 133`) — `icon: "🎯",`

### `emoji-icon-005` — 💎 (`GemStoneIcon`)

- **Unicode:** `U+1F48E` (GEM STONE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 31 kali di 13 file
- **Lokasi File:**
  - `src/app/game/page.tsx` (Baris: `1095`) — `<span className="stat-pill">💎 {userExp} XP</span>`
  - `src/app/profile/page.tsx` (Baris: `2555, 4369, 4678, 5088`) — `icon: "💎",`
  - `src/app/settings/page.tsx` (Baris: `1056`) — `<span className="title">💎 Pengingat Daily Quest & Bonus</span>`
  - `src/components/Navbar.tsx` (Baris: `2832, 2855`) — `{/* Mobile Stats Header Bar ([JP] 🔥 0 💎 100 ❤️ 7) - Only on Lessons pages */}`
  - `src/components/home/RightSidebar.tsx` (Baris: `468, 534`) — `💎 {gems}`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `429, 467, 481, 539, 588, 753, 1102, 1142, 1186`) — `🛡️ Beli Streak Freeze (200 💎)`
  - `src/components/modals/DuolingoPostLessonModals.tsx` (Baris: `394`) — `<ChestEndIcon title={isClaimed ? 'Hadiah Diklaim (+${q.rewardGems} 💎)' : "Belum Selesai"}>`
  - `src/context/NotificationContext.tsx` (Baris: `195`) — `icon: "💎",`
  - `src/context/ProgressContext.tsx` (Baris: `449, 989`) — `'Misi "${q.title}" otomatis diklaim (+${q.rewardGems} 💎)',`
  - `src/data/leagues.ts` (Baris: `117`) — `icon: "💎",`
  - `src/features/quests/components/DailyQuestsSection.tsx` (Baris: `418, 426, 452`) — `Klaim +{q.rewardGems} 💎`
  - `src/features/quests/components/MonthlyQuestHero.tsx` (Baris: `322, 323, 323`) — `{ target: 15, pos: 30, reward: "+50 💎", icon: "🎁", label: "15 Misi" },`
  - `src/features/reading/components/ReadingQuizSection.tsx` (Baris: `272`) — `<RewardChip>+40 EXP ⚡ \| +20 Gems 💎</RewardChip>`

### `emoji-icon-006` — 🎉 (`PartyPopperIcon`)

- **Unicode:** `U+1F389` (PARTY POPPER)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 30 kali di 21 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2658, 2661, 2662`) — `<CompleteEmoji>🎉</CompleteEmoji>`
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1353`) — `<h2>{results.totalPassed ? "Selamat! Anda Lulus Ujian JLPT N5 🎉" : "Terus Berlatih!"}</h2>`
  - `src/app/game/memory-match/page.tsx` (Baris: `558`) — `{gameStatus === "won" ? "You Won! 🎉" : "Game Over! 😢"}`
  - `src/app/game/sentence-builder/page.tsx` (Baris: `1003, 1096, 1099`) — `{gameStatus === "won" ? "You Won! 🎉" : "Game Over! 😢"}`
  - `src/app/game/speed-typing/page.tsx` (Baris: `409`) — `<h2>{isMobileView ? "Challenge Completed! 🎉" : "Time's Up!"}</h2>`
  - `src/app/hafalan/page.tsx` (Baris: `1003`) — `? "🎉 Luar Biasa! Kartu naik ke Box berikutnya!"`
  - `src/app/jlpt-exam/page.tsx` (Baris: `450`) — `{passed ? "LULUS (合格) 🎉" : "GAGAL (不合格) ❌"}`
  - `src/app/jlpt/kanji-writer/page.tsx` (Baris: `2079`) — `? "🎉"`
  - `src/app/jlpt/practice/page.tsx` (Baris: `1704, 1745`) — `? "🎉 Jawaban Benar!"`
  - `src/app/lesson/page.tsx` (Baris: `1702`) — `? "LULUS UJIAN UNIT! 🎉"`
  - `src/app/notifications/page.tsx` (Baris: `640`) — `<div className="empty-icon">🎉</div>`
  - `src/app/profile/edit/page.tsx` (Baris: `836`) — `<span className="emoji">🎉</span>`
  - `src/app/profile/page.tsx` (Baris: `3355, 4261`) — `? "🎉 Congratulations! You have mastered both Hiragana and Katakana. All vocabulary and grammar lessons are fully unlocke`
  - `src/app/review/page.tsx` (Baris: `343`) — `<h2>Semua Beres! 🎉</h2>`
  - `src/app/study/kana-flashcards/page.tsx` (Baris: `677`) — `Lesson Complete! 🎉`
  - `src/app/study/smart-flashcards/page.tsx` (Baris: `585`) — `<Title>Session Complete! 🎉</Title>`
  - `src/app/study/speaking/[id]/page.tsx` (Baris: `498`) — `🎉 Roleplay Complete!`
  - `src/app/study/vocabulary/page.tsx` (Baris: `710`) — `Session Complete! 🎉`
  - `src/features/daily-study/components/DailyDashboard.tsx` (Baris: `865, 949, 1005`) — `🎉 Belum Ada Data Ulasan`
  - `src/features/daily-study/components/IntegrativeQuiz.tsx` (Baris: `399, 408`) — `? "🎉 Benar Presisi!"`
  - `src/features/kanji-kaiwa/components/KaiwaQuizSection.tsx` (Baris: `232`) — `<strong>{isCorrect ? "🎉 Jawaban Benar!" : "❌ Belum Tepat!"}</strong>`

### `emoji-icon-007` — 🔥 (`FireIcon`)

- **Unicode:** `U+1F525` (FIRE)
- **Status:** `partial-svg-exists` -> Gunakan `FireIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 29 kali di 18 file
- **Lokasi File:**
  - `src/app/design-system/page.tsx` (Baris: `1275`) — `<span className="icon">🔥</span>`
  - `src/app/game/page.tsx` (Baris: `1094`) — `<span className="stat-pill">🔥 {userStreak} Hari Streak</span>`
  - `src/app/hafalan/page.tsx` (Baris: `819`) — `{boxNum > 0 && due > 0 && <DueBadge>🔥 {due} Due</DueBadge>}`
  - `src/app/jlpt/kanji-writer/page.tsx` (Baris: `2242`) — `🔥 {session.streak}`
  - `src/app/jlpt/quiz/page.tsx` (Baris: `1430, 1432, 1558, 1679`) — `🔥 Time Attack (10 Detik/Soal)`
  - `src/app/leaderboard/page.tsx` (Baris: `900`) — `<StreakTag>🔥 {comp.streak}</StreakTag>`
  - `src/app/practice/page.tsx` (Baris: `667`) — `<HeroStatPill>🔥 {streak} Hari Runtunan</HeroStatPill>`
  - `src/app/profile/page.tsx` (Baris: `2421, 3208, 4419, 4621`) — `icon: "🔥",`
  - `src/app/roadmap/page.tsx` (Baris: `542`) — `<AnalyticLabel>Streak Hari 🔥</AnalyticLabel>`
  - `src/app/settings/page.tsx` (Baris: `1032`) — `<span className="title">🔥 Peringatan Streak Dalam Bahaya</span>`
  - `src/components/Navbar.tsx` (Baris: `2832, 2847`) — `{/* Mobile Stats Header Bar ([JP] 🔥 0 💎 100 ❤️ 7) - Only on Lessons pages */}`
  - `src/components/home/RightSidebar.tsx` (Baris: `465`) — `🔥 {streak}`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `316, 382, 384, 386`) — `<div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>🔥</div>`
  - `src/components/modals/DuolingoPostLessonModals.tsx` (Baris: `235`) — `<FlameBox>🔥</FlameBox>`
  - `src/context/NotificationContext.tsx` (Baris: `185, 308`) — `icon: "🔥",`
  - `src/features/daily-study/components/DailyDashboard.tsx` (Baris: `675`) — `🔥 Streak: {progress.streak \|\| 1} Hari Berturut-turut!`
  - `src/features/quests/components/DailyQuestsSection.tsx` (Baris: `452`) — `<FriendsRewardBadge>+100 💎 & Boost 2X EXP 🔥</FriendsRewardBadge>`
  - `src/utils/dailyQuests.ts` (Baris: `124`) — `icon: "🔥",`

### `emoji-icon-008` — ⚡ (`HighVoltageIcon`)

- **Unicode:** `U+26A1` (HIGH VOLTAGE SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 24 kali di 13 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `493, 619`) — `<div className="icon-box">⚡</div>`
  - `src/app/game/page.tsx` (Baris: `1090, 1153`) — `<ProgressIconBadge>⚡</ProgressIconBadge>`
  - `src/app/game/speed-typing/page.tsx` (Baris: `440`) — `⚡ +{isMobileView ? 40 : score * 4} EXP Gained`
  - `src/app/jlpt/quiz/page.tsx` (Baris: `1421, 1423`) — `⚡ Express Quiz (Relaxed)`
  - `src/app/leaderboard/page.tsx` (Baris: `928`) — `⚡ Pelajari Soal & Naikkan Peringkat`
  - `src/app/practice/page.tsx` (Baris: `498, 664, 665, 699, 752`) — `icon: "⚡",`
  - `src/app/profile/page.tsx` (Baris: `2434`) — `icon: "⚡",`
  - `src/app/roadmap/page.tsx` (Baris: `537, 579, 619`) — `<AnalyticLabel>Total EXP ⚡</AnalyticLabel>`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `890, 1036`) — `: "⚡ Aktifkan Super JapanApp Gratis"}`
  - `src/features/quests/components/DailyQuestsSection.tsx` (Baris: `395`) — `<SectionTitle>⚡ Misi Harian</SectionTitle>`
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `487`) — `{b.status === "active" ? "Aktif ⚡" : b.status === "unlocked" ? "Didapat ✅" : "Locked 🔒"}`
  - `src/features/reading/components/ReadingQuizSection.tsx` (Baris: `272`) — `<RewardChip>+40 EXP ⚡ \| +20 Gems 💎</RewardChip>`
  - `src/utils/dailyQuests.ts` (Baris: `19, 142`) — `icon: "⚡",`

### `emoji-icon-009` — ✕ (`MultiplicationXIcon`)

- **Unicode:** `U+2715` (MULTIPLICATION X)
- **Status:** `needs-new-svg`
- **Kategori:** `dictionary-and-search`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 23 kali di 19 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `1156, 2445, 2606`) — `<CloseModalBtn onClick={onClose}>✕</CloseModalBtn>`
  - `src/app/game/conjugation/page.tsx` (Baris: `608`) — `✕`
  - `src/app/game/memory-match/page.tsx` (Baris: `504`) — `✕`
  - `src/app/game/page.tsx` (Baris: `1286`) — `✕`
  - `src/app/game/sentence-builder/page.tsx` (Baris: `954`) — `✕`
  - `src/app/game/speed-typing/page.tsx` (Baris: `323`) — `✕`
  - `src/app/grammar/lessons/[lessonId]/exercise/page.tsx` (Baris: `668`) — `<CloseBtn href={'/grammar/lessons/${lessonId}'}>✕</CloseBtn>`
  - `src/app/jlpt/flashcards/page.tsx` (Baris: `2288`) — `✕`
  - `src/app/lesson/page.tsx` (Baris: `1816, 1992`) — `✕`
  - `src/app/materi/page.tsx` (Baris: `1086`) — `<CloseModalBtn onClick={() => setPreviewItem(null)}>✕</CloseModalBtn>`
  - `src/app/notifications/page.tsx` (Baris: `699`) — `✕`
  - `src/app/profile/page.tsx` (Baris: `3165, 5081`) — `✕`
  - `src/app/study/kana-flashcards/page.tsx` (Baris: `728`) — `✕`
  - `src/app/study/vocabulary/page.tsx` (Baris: `787`) — `✕`
  - `src/components/DictionaryFlashcardModal.tsx` (Baris: `268`) — `✕`
  - `src/components/dictionary/DictionarySearchOverlay.tsx` (Baris: `216`) — `✕`
  - `src/features/kanji-kaiwa/components/KanjiQuickModal.tsx` (Baris: `166`) — `<CloseBtn onClick={onClose}>✕</CloseBtn>`
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `511`) — `<ModalCloseBtn onClick={() => setSelectedBadge(null)}>✕</ModalCloseBtn>`
  - `src/features/reading/components/WordInspectorModal.tsx` (Baris: `148`) — `<CloseBtn onClick={onClose}>✕</CloseBtn>`

### `emoji-icon-010` — 🔊 (`SpeakerThreeSoundWavesIcon`)

- **Unicode:** `U+1F50A` (SPEAKER WITH THREE SOUND WAVES)
- **Status:** `needs-new-svg`
- **Kategori:** `dictionary-and-search`, `gamification-modals`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 23 kali di 18 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `1217`) — `🔊 Putar Audio`
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1555, 1681`) — `{isThisPlaying ? "🔊" : "🎧"}`
  - `src/app/development/page.tsx` (Baris: `570`) — `<FeaturePill>🔊 Audio Pengucapan Alami</FeaturePill>`
  - `src/app/grammar/lessons/[lessonId]/[sectionId]/page.tsx` (Baris: `578`) — `🔊`
  - `src/app/hafalan/page.tsx` (Baris: `927`) — `🔊`
  - `src/app/jlpt/mini-test/page.tsx` (Baris: `1159`) — `🔊 Suara Pelafalan`
  - `src/app/jlpt/practice/page.tsx` (Baris: `1465`) — `🔊 Suara`
  - `src/app/review/page.tsx` (Baris: `520`) — `🔊 Suara`
  - `src/app/study/listening/page.tsx` (Baris: `268`) — `<span style={{ fontSize: "1.2rem" }}>🔊</span>`
  - `src/components/dictionary/KamusLightView.tsx` (Baris: `1645, 1645`) — `{isPlayingAudio ? "🔊 Memutar... 🎶" : "🔊 Dengar Audio"}`
  - `src/components/modals/KanjiDetailModal.tsx` (Baris: `453, 525`) — `🔊 Pelafalan Kanji`
  - `src/features/daily-study/components/DailyFlashcard.tsx` (Baris: `375`) — `🔊 Play`
  - `src/features/daily-study/components/KanjiWorksheetCard.tsx` (Baris: `356, 399, 491`) — `<button onClick={() => handleAudio(1.0)}>🔊 Suara (1x)</button>`
  - `src/features/kanji-kaiwa/components/KaiwaDialogueStream.tsx` (Baris: `199`) — `🔊 Putar Audio Dialog`
  - `src/features/kanji-kaiwa/components/KanjiQuickModal.tsx` (Baris: `187`) — `🔊 Dengarkan Suara Kanji ({kanji.char})`
  - `src/features/reading/ReadingDetailFeature.tsx` (Baris: `375`) — `🔊 Putar Semua Audio`
  - `src/features/reading/components/InteractivePassageViewer.tsx` (Baris: `171`) — `🔊 Dengarkan`
  - `src/features/reading/components/WordInspectorModal.tsx` (Baris: `157`) — `🔊 Putar Audio`

### `emoji-icon-011` — 📝 (`MemoIcon`)

- **Unicode:** `U+1F4DD` (MEMO)
- **Status:** `partial-svg-exists` -> Gunakan `GrammarIcon (src/components/home/LessonIcon.tsx)`
- **Kategori:** `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 20 kali di 11 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1715`) — `{showScript ? "Sembunyikan Naskah Script" : "Tampilkan Naskah Script Audio 📝"}`
  - `src/app/development/page.tsx` (Baris: `539`) — `<FeaturePill>📝 70 Soal Standar JEES</FeaturePill>`
  - `src/app/materi/page.tsx` (Baris: `1002`) — `📝 Printable Sheets`
  - `src/app/practice/page.tsx` (Baris: `570, 686`) — `icon: "📝",`
  - `src/app/roadmap/page.tsx` (Baris: `479, 481`) — `title: "📝 Tata Bahasa (Bunpou)",`
  - `src/components/home/LessonIcon.tsx` (Baris: `510`) — `i === "📝"`
  - `src/data/lessons/basic.ts` (Baris: `616`) — `unitTitle: "Unit 10: First Sentences & Particles 📝",`
  - `src/data/lessons/n5.ts` (Baris: `883, 1679, 2069, 2464, 2882, 3271, 3649, 4042`) — `icon: "📝",`
  - `src/data/lessonsData.ts` (Baris: `374`) — `let icon = "📝";`
  - `src/features/reading/components/ReadingQuizSection.tsx` (Baris: `226`) — `<QuizTitleHeader>📝 Kuis Pemahaman Reading</QuizTitleHeader>`
  - `src/utils/dailyQuests.ts` (Baris: `46`) — `icon: "📝",`

### `emoji-icon-012` — ❤️ (`HeartIcon`)

- **Unicode:** `U+2764 U+FE0F` (HEAVY BLACK HEART)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `general-ui-and-system`, `lesson-and-roadmap-icons`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 20 kali di 13 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2463`) — `<LivesIndicator>❤️ {progress.isSuper ? "♾️" : (progress.hearts ?? 5)}</LivesIndicator>`
  - `src/app/development/page.tsx` (Baris: `689`) — `{showFeedbackAlert ? "Terima Kasih atas Masukan Anda! ❤️" : "Kirim Masukan & Ide Fitur"}`
  - `src/app/game/conjugation/page.tsx` (Baris: `622`) — `<LessonHearts>❤️ {lives}</LessonHearts>`
  - `src/app/game/memory-match/page.tsx` (Baris: `511`) — `<LessonHearts>❤️ {lives}</LessonHearts>`
  - `src/app/game/sentence-builder/page.tsx` (Baris: `965`) — `<LessonHearts>❤️ {lives}</LessonHearts>`
  - `src/app/lesson/page.tsx` (Baris: `1842`) — `❤️ {progress.isSuper ? "♾️" : (progress.hearts ?? 7)}`
  - `src/app/practice/page.tsx` (Baris: `747`) — `<ActivityValue>{progress.isSuper ? "♾️ Super" : '${progress.hearts ?? 7} / 7 ❤️'}</ActivityValue>`
  - `src/app/profile/page.tsx` (Baris: `4376`) — `❤️{" "}`
  - `src/components/Footer.tsx` (Baris: `550`) — `<a href="https://github.com/NXRts">NXRts</a>. Built with ❤️ for`
  - `src/components/Navbar.tsx` (Baris: `2832, 2863`) — `{/* Mobile Stats Header Bar ([JP] 🔥 0 💎 100 ❤️ 7) - Only on Lessons pages */}`
  - `src/components/home/RightSidebar.tsx` (Baris: `471`) — `❤️ {isSuper ? "♾️" : hearts}`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `505, 508, 683, 717, 729, 753, 790`) — `<div style={{ fontSize: "2.2rem" }}>❤️</div>`
  - `src/data/lessons/n5.ts` (Baris: `4352`) — `icon: "❤️",`

### `emoji-icon-013` — ✓ (`CheckMarkIcon`)

- **Unicode:** `U+2713` (CHECK MARK)
- **Status:** `partial-svg-exists` -> Gunakan `CheckIcon (src/components/icons/AppIcons.tsx & CheckIcon.tsx)`
- **Kategori:** `dictionary-and-search`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 20 kali di 14 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2606`) — `{isAnswerCorrect ? "✓" : "✕"}`
  - `src/app/daily-quiz/page.tsx` (Baris: `526, 631`) — `{ua.isCorrect ? "✓ " + ua.answer : "✗ " + ua.selected}`
  - `src/app/grammar/lessons/[lessonId]/[sectionId]/page.tsx` (Baris: `665, 670`) — `Back to Lesson ✓`
  - `src/app/grammar/lessons/[lessonId]/exercise/page.tsx` (Baris: `769`) — `<span>✓</span> Jawaban Benar!`
  - `src/app/grammar/lessons/[lessonId]/page.tsx` (Baris: `534`) — `? "✓ Exercise Completed"`
  - `src/app/jlpt-exam/page.tsx` (Baris: `478`) — `{isCorrect ? "✓ BENAR" : "✗ SALAH"}`
  - `src/app/jlpt/kanji-writer/page.tsx` (Baris: `2021`) — `Check ✓`
  - `src/app/jlpt/mini-test/page.tsx` (Baris: `1081, 1085`) — `{isSelected ? "✓ " : ""}`
  - `src/app/jlpt/page.tsx` (Baris: `513`) — `content: "✓";`
  - `src/app/lesson/page.tsx` (Baris: `1992`) — `{isCorrect ? "✓" : "✕"}`
  - `src/app/notifications/page.tsx` (Baris: `581`) — `✓ Tandai Dibaca`
  - `src/app/profile/page.tsx` (Baris: `4318, 4687, 5116, 5246`) — `: "✓"}`
  - `src/components/Practice/DictionaryModal.tsx` (Baris: `202`) — `{added ? "Added! ✓" : "Add to SRS"}`
  - `src/components/home/RightSidebar.tsx` (Baris: `499`) — `{rankInfo.zone === "demotion" ? "!" : rankInfo.zone === "promotion" ? "▲" : "✓"}`

### `emoji-icon-014` — 🚀 (`RocketIcon`)

- **Unicode:** `U+1F680` (ROCKET)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 20 kali di 12 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `1231, 2217, 2219, 2220, 2649`) — `🚀 Latihan Quiz`
  - `src/app/development/page.tsx` (Baris: `477, 546, 558, 576`) — `<div className="icon-box">🚀</div>`
  - `src/app/game/page.tsx` (Baris: `1104`) — `🚀 Mainkan Speed Typing`
  - `src/app/hafalan/page.tsx` (Baris: `860`) — `🚀 Uji Kuis Review ({dueQuizCards.length} Due)`
  - `src/app/materi/page.tsx` (Baris: `958`) — `🚀 Lanjutkan Belajar`
  - `src/app/practice/page.tsx` (Baris: `493, 757`) — `btnText: "Mulai Hafalan Harian 🚀",`
  - `src/app/roadmap/page.tsx` (Baris: `638`) — `🚀 Buka Practice Hub`
  - `src/components/home/RightSidebar.tsx` (Baris: `545`) — `<span className="hover-text">GO 🚀</span>`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `1187`) — `<span className="hover-label">GO 🚀</span>`
  - `src/context/NotificationContext.tsx` (Baris: `261`) — `{ action: "open", title: "🚀 Belajar Sekarang" }`
  - `src/features/daily-study/components/DailyDashboard.tsx` (Baris: `965`) — `Mulai Sesi Hafalan Harian ({config.targetPerDay} Karakter) 🚀`
  - `src/features/quests/components/DailyQuestsSection.tsx` (Baris: `427`) — `<span className="hover-text">GO 🚀</span>`

### `emoji-icon-015` — 🗣️ (`SpeakingHeadInSilhouetteIcon`)

- **Unicode:** `U+1F5E3 U+FE0F` (SPEAKING HEAD IN SILHOUETTE)
- **Status:** `partial-svg-exists` -> Gunakan `ConversationIcon (src/components/home/LessonIcon.tsx)`
- **Kategori:** `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions`
- **Total Penggunaan:** 19 kali di 9 file
- **Lokasi File:**
  - `src/app/not-found.tsx` (Baris: `265`) — `🗣️ Speaking & Pitch Accent`
  - `src/app/practice/page.tsx` (Baris: `534`) — `icon: "🗣️",`
  - `src/app/study/speaking/[id]/page.tsx` (Baris: `616`) — `🗣️ Please complete the roleplay scenario to mark it as completed.`
  - `src/app/study/speaking/page.tsx` (Baris: `126`) — `<Title>Speaking Roleplay 🗣️</Title>`
  - `src/components/home/LessonIcon.tsx` (Baris: `519`) — `i === "🗣️" \|\|`
  - `src/data/lessons/basic.ts` (Baris: `581`) — `unitTitle: "Unit 9: Everyday Words & Greetings 🗣️",`
  - `src/data/lessons/n5.ts` (Baris: `213, 956, 1356, 1750, 2137, 2542, 2955, 3337, 3727, 4107, 4473`) — `icon: "🗣️",`
  - `src/data/lessonsData.ts` (Baris: `378`) — `else if (badge === "Conversation") icon = "🗣️";`
  - `src/utils/dailyQuests.ts` (Baris: `151`) — `icon: "🗣️",`

### `emoji-icon-016` — 🎌 (`CrossedFlagsIcon`)

- **Unicode:** `U+1F38C` (CROSSED FLAGS)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`, `page-ui-and-actions`
- **Total Penggunaan:** 19 kali di 7 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2477`) — `: "LATIHAN HURUF HIRAGANA 🎌"}`
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1413`) — `<strong>🎌 Seksi Moji & Goi (Kosakata):</strong> Nilai Anda ({results.mojiGoiScore}/60) belum mencapai ambang minimal 19`
  - `src/app/hafalan/page.tsx` (Baris: `831`) — `🎌 Hiragana`
  - `src/app/lesson/page.tsx` (Baris: `1677`) — `🎌`
  - `src/data/lessons/basic.ts` (Baris: `16, 101, 182, 266, 335, 390, 458, 530`) — `unitTitle: "Unit 1: Hiragana - Vowels & K-Row (A-U-I-E-O) 🎌",`
  - `src/data/lessons/n5.ts` (Baris: `8, 16, 70, 137, 205, 277`) — `unitTitle: "Unit 1: Ordering Food & Drinks at a Restaurant 🎌",`
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`

### `emoji-icon-017` — 🎁 (`WrappedPresentIcon`)

- **Unicode:** `U+1F381` (WRAPPED PRESENT)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 19 kali di 10 file
- **Lokasi File:**
  - `src/app/game/page.tsx` (Baris: `1248`) — `<span>🎁 +{item.xpReward} XP</span>`
  - `src/app/profile/page.tsx` (Baris: `4407, 4562, 4615, 4689, 5117, 5222`) — `🎁 {(progress.claimedQuests \|\| []).length} Klaim`
  - `src/components/home/RightSidebar.tsx` (Baris: `536, 544`) — `🎁`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `1166, 1186`) — `Klaim 🎁`
  - `src/components/modals/DuolingoPostLessonModals.tsx` (Baris: `395`) — `{isClaimed ? <CheckIcon size={20} color="#10b981" strokeWidth={3.5} /> : "🎁"}`
  - `src/context/NotificationContext.tsx` (Baris: `356`) — `icon: "🎁",`
  - `src/context/ProgressContext.tsx` (Baris: `448, 988, 1034`) — `"Misi Harian Selesai! 🎁",`
  - `src/features/quests/components/DailyQuestsSection.tsx` (Baris: `426`) — `<span className="default-text">🎁 +{q.rewardGems} 💎</span>`
  - `src/features/quests/components/MonthlyQuestHero.tsx` (Baris: `322`) — `{ target: 15, pos: 30, reward: "+50 💎", icon: "🎁", label: "15 Misi" },`
  - `src/features/reading/components/ReadingQuizSection.tsx` (Baris: `260`) — `Kirim Jawaban & Klaim Hadiah 🎁`

### `emoji-icon-018` — 📖 (`OpenBookIcon`)

- **Unicode:** `U+1F4D6` (OPEN BOOK)
- **Status:** `partial-svg-exists` -> Gunakan `BookIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `gamification-modals`, `general-ui-and-system`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 17 kali di 15 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2248`) — `Kamus 📖`
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1423`) — `<strong>📖 Seksi Bunpou & Dokkai (Tata Bahasa):</strong> Nilai Anda ({results.bunpouDokkaiScore}/60) belum mencapai amban`
  - `src/app/development/page.tsx` (Baris: `584, 587, 600`) — `<FlagshipBadge style={{ background: "#ec4899" }}>Beta Tersedia • Sakura Grammar 📖</FlagshipBadge>`
  - `src/app/game/page.tsx` (Baris: `1171`) — `📖 Konjugasi`
  - `src/app/hafalan/page.tsx` (Baris: `850`) — `📖 Modul Belajar (Flipcards)`
  - `src/app/materi/page.tsx` (Baris: `1050`) — `<span>📖 {item.modulesCount} Sub-topik</span>`
  - `src/app/not-found.tsx` (Baris: `243`) — `📖 Study Hub & Lessons`
  - `src/app/practice/page.tsx` (Baris: `510`) — `icon: "📖",`
  - `src/app/profile/page.tsx` (Baris: `2475`) — `icon: "📖",`
  - `src/components/modals/KanjiDetailModal.tsx` (Baris: `460`) — `<SectionLabel>📖 Cara Baca (Readings)</SectionLabel>`
  - `src/components/roadmap/GridNode.tsx` (Baris: `124`) — `{status === "available" && <span style={{ fontSize: "2rem" }}>📖</span>}`
  - `src/data/lessonsData.ts` (Baris: `376`) — `else if (badge === "Reading") icon = "📖";`
  - `src/features/reading/ReadingDetailFeature.tsx` (Baris: `302`) — `<h2>📖 Cerita tidak ditemukan.</h2>`
  - `src/features/reading/ReadingListFeature.tsx` (Baris: `167`) — `<Title>📖 Modul Bacaan Interaktif</Title>`
  - `src/features/reading/components/StoryCard.tsx` (Baris: `172`) — `{isCompleted ? "Selesai ✅" : "Mulai Baca 📖"}`

### `emoji-icon-019` — 🔄 (`AnticlockwiseDownwardsUpwardsOpenIcon`)

- **Unicode:** `U+1F504` (ANTICLOCKWISE DOWNWARDS AND UPWARDS OPEN CIRCLE ARROWS)
- **Status:** `partial-svg-exists` -> Gunakan `RefreshIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `dictionary-and-search`, `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 17 kali di 9 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1457`) — `🔄 Ulangi Simulasi Ujian`
  - `src/app/jlpt/practice/page.tsx` (Baris: `1789`) — `Ulangi Sesi Ini 🔄`
  - `src/app/practice/page.tsx` (Baris: `630, 666, 692`) — `icon: "🔄",`
  - `src/app/profile/page.tsx` (Baris: `3241, 4148`) — `: "🔄"}`
  - `src/components/dictionary/KamusLightView.tsx` (Baris: `1349, 1675, 1695`) — `🔄 Memuat entri kamus...`
  - `src/data/lessons/n3.ts` (Baris: `8, 16, 79`) — `unitTitle: "Unit 15: Speculation & N3 Conversational Language 🔄",`
  - `src/features/daily-study/components/DailyDashboard.tsx` (Baris: `834, 851`) — `🔄 Review Kanji Hari Ini & Kemarin`
  - `src/features/kanji-kaiwa/components/KaiwaSummaryCard.tsx` (Baris: `160`) — `🔄 Ulangi Skenario Ini`
  - `src/utils/dailyQuests.ts` (Baris: `103`) — `icon: "🔄",`

### `emoji-icon-020` — 🌸 (`CherryBlossomIcon`)

- **Unicode:** `U+1F338` (CHERRY BLOSSOM)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`, `lesson-and-roadmap-icons`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 17 kali di 10 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `608, 611, 617, 642, 642`) — `<FlagshipBadge style={{ background: "#f472b6", color: "#831843" }}>Visual & Estetika Theme 🌸</FlagshipBadge>`
  - `src/app/grammar/lessons/[lessonId]/[sectionId]/page.tsx` (Baris: `504`) — `{progress.showFurigana ? "🌸 Furigana: On" : "💤 Furigana: Off"}`
  - `src/app/grammar/lessons/[lessonId]/exercise/page.tsx` (Baris: `627`) — `<TrophyIcon>🌸</TrophyIcon>`
  - `src/app/grammar/lessons/page.tsx` (Baris: `414`) — `? "🌸 Furigana: Show"`
  - `src/app/grammar/page.tsx` (Baris: `304`) — `<BannerBadge>Baru 🌸</BannerBadge>`
  - `src/app/profile/edit/page.tsx` (Baris: `476`) — `{ emoji: "🌸", label: "Sakura" },`
  - `src/components/ErrorBoundary.tsx` (Baris: `170`) — `<div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🌸</div>`
  - `src/components/jlpt/JlptCertificate.tsx` (Baris: `364, 365, 366, 367`) — `<CornerMotif className="top-left">🌸</CornerMotif>`
  - `src/data/lessons/n5.ts` (Baris: `3983`) — `icon: "🌸",`
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `431`) — `icon: "🌸",`

### `emoji-icon-021` — 🎮 (`VideoGameIcon`)

- **Unicode:** `U+1F3AE` (VIDEO GAME)
- **Status:** `partial-svg-exists` -> Gunakan `GamepadIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 16 kali di 6 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `1191`) — `<span className="label">🎮 Minigames</span>`
  - `src/app/game/page.tsx` (Baris: `980, 1074, 1147, 1191, 1289`) — `return <span>🎮</span>;`
  - `src/app/not-found.tsx` (Baris: `249`) — `🎮 Game Hub & Mini Games`
  - `src/app/practice/page.tsx` (Baris: `618, 689`) — `icon: "🎮",`
  - `src/app/profile/page.tsx` (Baris: `3168`) — `<div className="discord-icon">🎮</div>`
  - `src/data/lessons/n5.ts` (Baris: `4274, 4282, 4344, 4405, 4465, 4537`) — `unitTitle: "Unit 12: Hobbies & Leisure (Shumi to Hima na Toki) 🎮",`

### `emoji-icon-022` — 🔒 (`LockIcon`)

- **Unicode:** `U+1F512` (LOCK)
- **Status:** `partial-svg-exists` -> Gunakan `LockIcon (src/components/home/LessonIcon.tsx)`
- **Kategori:** `gamification-modals`, `navigation-and-header`, `page-ui-and-actions`
- **Total Penggunaan:** 16 kali di 9 file
- **Lokasi File:**
  - `src/app/grammar/lessons/[lessonId]/page.tsx` (Baris: `536`) — `? "🔒 Complete all sections to unlock"`
  - `src/app/learning/page.tsx` (Baris: `428, 437`) — `'Pelajaran Level ${lesson.level} Terkunci 🔒',`
  - `src/app/lesson/page.tsx` (Baris: `1635`) — `<div className="lock-icon">🔒</div>`
  - `src/app/lessons/page.tsx` (Baris: `485, 494`) — `'Pelajaran Level ${lesson.level} Terkunci 🔒',`
  - `src/app/privacy-policy/PrivacyPolicyClient.tsx` (Baris: `199`) — `<HighlightIcon>🔒</HighlightIcon>`
  - `src/app/privacy-policy/page.tsx` (Baris: `199`) — `<HighlightIcon>🔒</HighlightIcon>`
  - `src/app/roadmap/page.tsx` (Baris: `580`) — `: "Perlu Latihan 🔒"}`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `186, 192, 198, 204`) — `badge: "🔒 Segera",`
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `481, 487, 513`) — `{b.status === "locked" ? "🔒" : b.icon}`

### `emoji-icon-023` — 💡 (`ElectricBulbIcon`)

- **Unicode:** `U+1F4A1` (ELECTRIC LIGHT BULB)
- **Status:** `partial-svg-exists` -> Gunakan `LightBulbIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 16 kali di 11 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1401, 1633, 1786`) — `<h3>💡 Analisis & Evaluasi Belajar Simulasi JLPT N5</h3>`
  - `src/app/development/page.tsx` (Baris: `683`) — `<h3>💡 Punya Ide Fitur Baru?</h3>`
  - `src/app/game/page.tsx` (Baris: `1296`) — `<div className="point-example">💡 Contoh: {pt.example}</div>`
  - `src/app/grammar/lessons/[lessonId]/[sectionId]/page.tsx` (Baris: `586`) — `<span>💡</span>`
  - `src/app/grammar/lessons/[lessonId]/exercise/page.tsx` (Baris: `790`) — `💡 {exercise.hint}`
  - `src/app/jlpt/flashcards/page.tsx` (Baris: `3767, 4600`) — `💡`
  - `src/app/jlpt/practice/page.tsx` (Baris: `1450, 1705`) — `💡 Tebak Cara Baca & Arti Kata Berikut`
  - `src/app/materi/page.tsx` (Baris: `999, 1094`) — `💡 Tips & Strategi`
  - `src/app/practice/page.tsx` (Baris: `728`) — `<WidgetHeaderRow>💡 Tips Latihan Efektif</WidgetHeaderRow>`
  - `src/app/study/grammar-drills/page.tsx` (Baris: `331`) — `content: "💡";`
  - `src/features/reading/components/ReadingQuizSection.tsx` (Baris: `254`) — `{isSubmitted && <ExplanationBox>💡 {q.explanation}</ExplanationBox>}`

### `emoji-icon-024` — 📚 (`BooksIcon`)

- **Unicode:** `U+1F4DA` (BOOKS)
- **Status:** `partial-svg-exists` -> Gunakan `BookIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 15 kali di 13 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `593`) — `<FeaturePill>📚 Materi Terstruktur N5</FeaturePill>`
  - `src/app/grammar/page.tsx` (Baris: `305`) — `<BannerTitle>📚 Pelajaran Tata Bahasa Terstruktur</BannerTitle>`
  - `src/app/jlpt/quiz/page.tsx` (Baris: `1363`) — `title: "Keep Practicing! 📚",`
  - `src/app/materi/page.tsx` (Baris: `934, 993`) — `<span>📚 Pusat Materi Pembelajaran</span>`
  - `src/app/not-found.tsx` (Baris: `268`) — `📚 Vocabulary Review`
  - `src/app/practice/page.tsx` (Baris: `558`) — `icon: "📚",`
  - `src/app/profile/page.tsx` (Baris: `3238`) — `? "📚"`
  - `src/app/roadmap/page.tsx` (Baris: `493, 495`) — `title: "📚 Kosakata & Frasa (Kotoba)",`
  - `src/components/modals/KanjiDetailModal.tsx` (Baris: `516`) — `<SectionLabel>📚 Contoh Kosakata Terkait</SectionLabel>`
  - `src/data/lessons/basic.ts` (Baris: `815`) — `else if (badge === "Vocabulary") icon = "📚";`
  - `src/data/lessonsData.ts` (Baris: `375`) — `if (badge === "Vocabulary") icon = "📚";`
  - `src/features/daily-study/components/DailyFlashcard.tsx` (Baris: `401`) — `<SectionTitle>📚 Pasangan Kosakata Populer (Jukugo)</SectionTitle>`
  - `src/utils/dailyQuests.ts` (Baris: `67`) — `icon: "📚",`

### `emoji-icon-025` — ➔ (`WideHeadedRightwardsArrowIcon`)

- **Unicode:** `U+2794` (HEAVY WIDE-HEADED RIGHTWARDS ARROW)
- **Status:** `partial-svg-exists` -> Gunakan `ArrowRightIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `general-ui-and-system`, `page-ui-and-actions`
- **Total Penggunaan:** 14 kali di 3 file
- **Lokasi File:**
  - `src/app/jlpt/kanji-writer/page.tsx` (Baris: `2034`) — `Next ➔`
  - `src/app/notifications/page.tsx` (Baris: `648, 685`) — `Mulai Belajar Pelajaran ➔`
  - `src/data/materiData.ts` (Baris: `177, 177, 177, 177, 177, 177, 178, 178, 179, 179, 179`) — `{ title: "Bentuk -Te (Grup 1)", desc: "う・つ・る ➔ って \| む・ぶ・ぬ ➔ んで \| く ➔ いて \| ぐ ➔ いで", example: "買う ➔ 買って, 飲む ➔ 飲んで" },`

### `emoji-icon-026` — ⭐ (`StarIcon`)

- **Unicode:** `U+2B50` (WHITE MEDIUM STAR)
- **Status:** `partial-svg-exists` -> Gunakan `StarIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 14 kali di 12 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1579, 1731`) — `<div className="label">⭐ Susunan Kalimat (Pilih Posisi ★):</div>`
  - `src/app/game/memory-match/page.tsx` (Baris: `588`) — `⭐ +{isMobileView ? 60 : 120} EXP Gained`
  - `src/app/game/page.tsx` (Baris: `1183`) — `⭐ Favorit ({bookmarks.length})`
  - `src/app/game/sentence-builder/page.tsx` (Baris: `1033`) — `⭐ +40 EXP Gained`
  - `src/app/learning/page.tsx` (Baris: `489`) — `⭐ <span style={{ color: "#eab308" }}>{progress.exp} EXP</span>`
  - `src/app/lessons/page.tsx` (Baris: `557`) — `⭐ <span style={{ color: "#eab308" }}>{progress.exp} EXP</span>`
  - `src/app/materi/page.tsx` (Baris: `870`) — `return <span>⭐</span>;`
  - `src/app/profile/page.tsx` (Baris: `2583, 3279`) — `icon: "⭐",`
  - `src/app/study/kana-flashcards/page.tsx` (Baris: `704`) — `⭐ +20 EXP Gained`
  - `src/components/home/RoadmapNodeDrawer.tsx` (Baris: `297`) — `<RewardTag>⭐ +{activeData.expReward} EXP Reward</RewardTag>`
  - `src/components/mobile/HankoSkillCard.tsx` (Baris: `291`) — `<span>⭐ {state === "mastered" ? 5 : expReward} EXP</span>`
  - `src/components/roadmap/GridNode.tsx` (Baris: `118`) — `<span style={{ fontSize: "2rem" }}>⭐</span>`

### `emoji-icon-027` — ⏱️ (`StopwatchIcon`)

- **Unicode:** `U+23F1 U+FE0F` (STOPWATCH)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 14 kali di 14 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1489`) — `⏱️ {formatTimer(timeLeft)}`
  - `src/app/development/page.tsx` (Baris: `538`) — `<FeaturePill>⏱️ Timer Ujian 90 Menit</FeaturePill>`
  - `src/app/game/page.tsx` (Baris: `1247`) — `<span>⏱️ {item.duration}</span>`
  - `src/app/grammar/lessons/[lessonId]/page.tsx` (Baris: `471`) — `<MetaDot>⏱ ~{lesson.estimatedMinutes} min</MetaDot>`
  - `src/app/jlpt-exam/page.tsx` (Baris: `564`) — `⏱️ {formatTime(timeLeft)}`
  - `src/app/jlpt/mini-test/page.tsx` (Baris: `992`) — `⏱️ {formatTime(timeLeft)}`
  - `src/app/leaderboard/page.tsx` (Baris: `830`) — `⏱️ Musim liga berakhir dalam 2 hari 14 jam`
  - `src/app/materi/page.tsx` (Baris: `1049`) — `<span>⏱️ {item.duration}</span>`
  - `src/app/study/speaking/page.tsx` (Baris: `194`) — `⏱ {exercise.estimatedTime}`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `708`) — `⏱️ Auto-Refill Nyawa Otomatis (3 Jam Penuh)`
  - `src/features/quests/components/MonthlyQuestHero.tsx` (Baris: `333`) — `<TimerBadge>⏱️ {daysLeft} HARI SISA</TimerBadge>`
  - `src/features/reading/ReadingDetailFeature.tsx` (Baris: `330`) — `<TimeTag>⏱️ {passage.estimatedTime}</TimeTag>`
  - `src/features/reading/components/StoryCard.tsx` (Baris: `154`) — `<TimeChip>⏱️ {passage.estimatedTime}</TimeChip>`
  - `src/utils/dailyQuests.ts` (Baris: `28`) — `icon: "⏱️",`

### `emoji-icon-028` — ✅ (`CheckMarkIcon`)

- **Unicode:** `U+2705` (WHITE HEAVY CHECK MARK)
- **Status:** `partial-svg-exists` -> Gunakan `CheckIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `gamification-quests-leaderboard`, `navigation-and-header`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 14 kali di 7 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1362, 1370, 1378, 1409, 1419, 1429`) — `{results.mojiGoiPassed ? "LULUS ✅ (Min 19)" : "BELUM LULUS ⚠️"}`
  - `src/app/jlpt/practice/page.tsx` (Baris: `1608, 1610, 1687`) — `✅ Sudah Kuasai (Easy)`
  - `src/app/settings/page.tsx` (Baris: `980`) — `{notifPermission === "granted" ? "✅ Diizinkan (Granted)" : "⚠️ Belum Diizinkan"}`
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `487`) — `{b.status === "active" ? "Aktif ⚡" : b.status === "unlocked" ? "Didapat ✅" : "Locked 🔒"}`
  - `src/features/quests/components/MonthlyQuestHero.tsx` (Baris: `374`) — `{isReached ? "✅" : m.icon}`
  - `src/features/reading/components/ReadingQuizSection.tsx` (Baris: `247`) — `{isSubmitted && isCorrect && <span>✅</span>}`
  - `src/features/reading/components/StoryCard.tsx` (Baris: `172`) — `{isCompleted ? "Selesai ✅" : "Mulai Baca 📖"}`

### `emoji-icon-029` — 🎧 (`HeadphoneIcon`)

- **Unicode:** `U+1F3A7` (HEADPHONE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`, `page-ui-and-actions`
- **Total Penggunaan:** 13 kali di 9 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1433, 1555, 1681`) — `<strong>🎧 Seksi Choukai (Mendengar):</strong> Nilai Anda ({results.choukaiScore}/60) belum mencapai ambang minimal 19 po`
  - `src/app/development/page.tsx` (Baris: `423, 540`) — `icon: "🎧",`
  - `src/app/not-found.tsx` (Baris: `262`) — `🎧 Listening Practice`
  - `src/app/practice/page.tsx` (Baris: `522, 680`) — `icon: "🎧",`
  - `src/app/study/listening/[id]/page.tsx` (Baris: `707`) — `🎧 Please answer the question to mark this listening as completed.`
  - `src/app/study/listening/page.tsx` (Baris: `187`) — `<Title>Listening Comprehension 🎧</Title>`
  - `src/data/lessons/basic.ts` (Baris: `817`) — `else if (badge === "Listening Practice") icon = "🎧";`
  - `src/data/lessonsData.ts` (Baris: `377`) — `else if (badge === "Listening") icon = "🎧";`
  - `src/utils/dailyQuests.ts` (Baris: `94`) — `icon: "🎧",`

### `emoji-icon-030` — ☀️ (`SunRaysIcon`)

- **Unicode:** `U+2600 U+FE0F` (BLACK SUN WITH RAYS)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`, `lesson-and-roadmap-icons`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 13 kali di 5 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `2460`) — `icon: "☀️",`
  - `src/app/settings/page.tsx` (Baris: `1019, 1147, 1150`) — `<span className="title">☀️ Pengingat Pagi Hari (Jam 09:00)</span>`
  - `src/context/NotificationContext.tsx` (Baris: `375, 428`) — `icon: "☀️",`
  - `src/data/lessons/n5.ts` (Baris: `3910, 3918, 3975, 4034, 4100, 4166`) — `unitTitle: "Unit 11: Weather & Seasons (Tenki to Kisetsu) ☀️",`
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`

### `emoji-icon-031` — 🏪 (`ConvenienceStoreIcon`)

- **Unicode:** `U+1F3EA` (CONVENIENCE STORE)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`, `lesson-and-roadmap-icons`
- **Total Penggunaan:** 12 kali di 4 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `499`) — `i === "🏪" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `404, 411, 479, 543, 602, 672`) — `unitTitle: "Unit 2: Shopping for Needs at a Convenience Store (Konbini) 🏪",`
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`
  - `src/data/speaking.ts` (Baris: `175, 195, 867, 888`) — `avatar: "🏪",`

### `emoji-icon-032` — 🗺️ (`WorldMapIcon`)

- **Unicode:** `U+1F5FA U+FE0F` (WORLD MAP)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`, `page-ui-and-actions`
- **Total Penggunaan:** 12 kali di 5 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2278`) — `🗺️ Arah & Ukuran`
  - `src/components/home/LessonIcon.tsx` (Baris: `543`) — `i === "🗺️" \|\|`
  - `src/data/lessons/n4.ts` (Baris: `8, 16, 69`) — `unitTitle: "Unit 13: Directions, Desires & Life 🗺️",`
  - `src/data/lessons/n5.ts` (Baris: `1145, 1153, 1206, 1277, 1348, 1422`) — `"Unit 4: Asking for Directions and Locations (Doko, Toilet, Eki) 🗺️",`
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`

### `emoji-icon-033` — ⏰ (`AlarmClockIcon`)

- **Unicode:** `U+23F0` (ALARM CLOCK)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`, `lesson-and-roadmap-icons`, `page-ui-and-actions`
- **Total Penggunaan:** 12 kali di 5 file
- **Lokasi File:**
  - `src/app/settings/page.tsx` (Baris: `1000, 1008`) — `<label htmlFor="reminderTime">⏰ Jam Pengingat Harian (Daily Reminder Time)</label>`
  - `src/components/home/LessonIcon.tsx` (Baris: `545`) — `i === "⏰" \|\|`
  - `src/context/NotificationContext.tsx` (Baris: `404, 409`) — `title: "⏰ Waktunya Belajar Jepang!",`
  - `src/data/lessons/n5.ts` (Baris: `1539, 1547, 1606, 1671, 1742, 1808`) — `unitTitle: "Unit 5: Schedule and Time (Ji, Fun, Nan-ji, ~kara ~made) ⏰",`
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`

### `emoji-icon-034` — ⚠️ (`WarningIcon`)

- **Unicode:** `U+26A0 U+FE0F` (WARNING SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 12 kali di 7 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1351, 1362, 1370, 1378`) — `{results.totalPassed ? "Hantei: LULUS 🏆" : "Hantei: BELUM LULUS ⚠️"}`
  - `src/app/lesson/page.tsx` (Baris: `1698`) — `<TrophyGraphic>{isPassed ? "🏆" : "⚠️"}</TrophyGraphic>`
  - `src/app/settings/page.tsx` (Baris: `479, 980, 1324`) — `content: "⚠️";`
  - `src/components/Card/KanjiCard.tsx` (Baris: `173`) — `⚠️ Could not load details.`
  - `src/context/ProgressContext.tsx` (Baris: `979`) — `"Misi Belum Selesai ⚠️",`
  - `src/features/daily-study/components/DailyDashboard.tsx` (Baris: `917`) — `? "⚠️ Bank Kanji Lemah"`
  - `src/features/daily-study/components/DailyFlashcard.tsx` (Baris: `419`) — `<SectionTitle>⚠️ Awas Tertukar (Kanji Mirip)</SectionTitle>`

### `emoji-icon-035` — 🦊 (`FoxFaceIcon`)

- **Unicode:** `U+1F98A` (FOX FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `navigation-and-header`, `profile-badges-and-avatars`
- **Total Penggunaan:** 12 kali di 7 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `728, 742, 760, 940`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`
  - `src/app/profile/edit/page.tsx` (Baris: `477, 506`) — `{ emoji: "🦊", label: "Kitsune" },`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `805, 911`) — `icon: "🦊",`
  - `src/context/ProgressContext.tsx` (Baris: `175`) — `avatar: "🦊",`
  - `src/features/quests/components/DailyQuestsSection.tsx` (Baris: `441`) — `🦊`
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `383`) — `icon: "🦊",`
  - `src/features/quests/components/MonthlyQuestHero.tsx` (Baris: `346`) — `<MascotEmoji>🦊</MascotEmoji>`

### `emoji-icon-036` — ✨ (`SparklesIcon`)

- **Unicode:** `U+2728` (SPARKLES)
- **Status:** `partial-svg-exists` -> Gunakan `SparklesIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `gamification-quests-leaderboard`, `navigation-and-header`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 12 kali di 7 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2613`) — `? "Luar Biasa! ✨ Benar Sekali"`
  - `src/app/hafalan/page.tsx` (Baris: `855`) — `✨ Belajar 5 Kartu Baru`
  - `src/app/leaderboard/page.tsx` (Baris: `795`) — `✨ {toastMsg}`
  - `src/app/practice/page.tsx` (Baris: `501, 636, 640, 674`) — `tag: dueItemsCount > 0 ? '${dueItemsCount} Items Due' : "Up to Date ✨",`
  - `src/app/settings/page.tsx` (Baris: `1083`) — `triggerToast("Notifikasi tes terkirim! Cek ikon bel TopBar & Notifikasi OS ✨");`
  - `src/features/daily-study/components/DailyDashboard.tsx` (Baris: `845, 918, 929`) — `: "Belum ada Kanji yang dipelajari hari ini & kemarin. Mulai sesi hafalan harian terlebih dahulu! ✨"}`
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `499`) — `<EmptyIcon>✨</EmptyIcon>`

### `emoji-icon-037` — 👦🏻 (`Boy12Icon`)

- **Unicode:** `U+1F466 U+1F3FB` (BOY + EMOJI MODIFIER FITZPATRICK TYPE-1-2)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 10 kali di 2 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `233, 252, 309, 721, 739, 973, 1066, 1086`) — `avatar: "👦🏻",`
  - `src/data/speaking.ts` (Baris: `226, 247`) — `avatar: "👦🏻",`

### `emoji-icon-038` — ⛩️ (`ShintoShrineIcon`)

- **Unicode:** `U+26E9 U+FE0F` (SHINTO SHRINE)
- **Status:** `partial-svg-exists` -> Gunakan `AlphabetIcon / Torii SVG (src/components/home/LessonIcon.tsx)`
- **Kategori:** `dictionary-and-search`, `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 10 kali di 6 file
- **Lokasi File:**
  - `src/app/game/page.tsx` (Baris: `1165`) — `⛩️ Tata Bahasa`
  - `src/app/not-found.tsx` (Baris: `215`) — `<NotFoundIcon>⛩️</NotFoundIcon>`
  - `src/app/profile/page.tsx` (Baris: `2501, 4627`) — `icon: "⛩️",`
  - `src/app/roadmap/page.tsx` (Baris: `507, 509`) — `title: "⛩️ Kanji Master",`
  - `src/components/common/SplashLoader.tsx` (Baris: `452, 462`) — `{/* ⛩️ FIRST OPEN LAYOUT (Traditional Zen Aesthetics) */}`
  - `src/components/dictionary/KamusLightView.tsx` (Baris: `1670, 1786`) — `⛩️ Detail Kanji`

### `emoji-icon-039` — 👨‍👩‍👧‍👦 (`ManWomanGirlBoyIcon`)

- **Unicode:** `U+1F468 U+200D U+1F469 U+200D U+1F467 U+200D U+1F466` (MAN + WOMAN + GIRL + BOY)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 9 kali di 3 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `521`) — `i === "👨‍👩‍👧‍👦"`
  - `src/data/lessons/n5.ts` (Baris: `2727, 2735, 2803, 2810, 2874, 2947, 3019`) — `unitTitle: "Unit 8: Family Members (Kazoku, Chichi, Haha, ~nin desu) 👨‍👩‍👧‍👦",`
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`

### `emoji-icon-040` — 🎒 (`SchoolSatchelIcon`)

- **Unicode:** `U+1F392` (SCHOOL SATCHEL)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 9 kali di 3 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `501`) — `i === "🎒"`
  - `src/data/lessons/n5.ts` (Baris: `3143, 3151, 3203, 3210, 3263, 3329, 3403`) — `unitTitle: "Unit 9: Item Ownership (Particle ~no, Dare no) 🎒",`
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`

### `emoji-icon-041` — 👩🏻‍💼 (`Woman12BriefcaseIcon`)

- **Unicode:** `U+1F469 U+1F3FB U+200D U+1F4BC` (WOMAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + BRIEFCASE)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 9 kali di 2 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `43, 60, 77, 384, 402, 679, 932`) — `avatar: "👩🏻‍💼",`
  - `src/data/speaking.ts` (Baris: `719, 741`) — `avatar: "👩🏻‍💼",`

### `emoji-icon-042` — 👨🏻 (`Man12Icon`)

- **Unicode:** `U+1F468 U+1F3FB` (MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 9 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `52, 69, 393, 411, 450, 469, 628, 1006, 1025`) — `avatar: "👨🏻",`

### `emoji-icon-043` — 👨🏻‍💼 (`Man12BriefcaseIcon`)

- **Unicode:** `U+1F468 U+1F3FB U+200D U+1F4BC` (MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + BRIEFCASE)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 9 kali di 2 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `499, 518, 567, 585, 669, 689, 881`) — `avatar: "👨🏻‍💼",`
  - `src/data/speaking.ts` (Baris: `930, 951`) — `avatar: "👨🏻‍💼",`

### `emoji-icon-044` — 🏨 (`HotelIcon`)

- **Unicode:** `U+1F3E8` (HOTEL)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`, `lesson-and-roadmap-icons`
- **Total Penggunaan:** 9 kali di 3 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `549`) — `i === "🏨"`
  - `src/data/lessons/n5.ts` (Baris: `2317, 2325, 2388, 2456, 2534, 2608`) — `"Unit 7: Hotel Check-in & Presence of Objects (~ga arimasu/imasu) 🏨",`
  - `src/data/speaking.ts` (Baris: `432, 454`) — `avatar: "🏨",`

### `emoji-icon-045` — 👑 (`CrownIcon`)

- **Unicode:** `U+1F451` (CROWN)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 9 kali di 5 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `1109, 1140`) — `{masteryPercent >= 100 && <CrownBadge>👑</CrownBadge>}`
  - `src/app/leaderboard/page.tsx` (Baris: `728, 847`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`
  - `src/app/profile/page.tsx` (Baris: `2596, 4393`) — `icon: "👑",`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `605, 775`) — `<div style={{ fontSize: "2.2rem" }}>👑</div>`
  - `src/context/ProgressContext.tsx` (Baris: `929`) — `nextSuper ? "Super JapanApp Aktif! 👑" : "Mode Standar Aktif",`

### `emoji-icon-046` — 🎴 (`FlowerPlayingCardsIcon`)

- **Unicode:** `U+1F3B4` (FLOWER PLAYING CARDS)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 9 kali di 6 file
- **Lokasi File:**
  - `src/app/jlpt/practice/page.tsx` (Baris: `1298, 1326, 1328`) — `{practiceMode === "flashcard" ? "🎴 Flashcard" : "🎯 Drill"}`
  - `src/app/not-found.tsx` (Baris: `259`) — `🎴 Smart Flashcards (SRS)`
  - `src/app/practice/page.tsx` (Baris: `594, 683`) — `icon: "🎴",`
  - `src/app/roadmap/page.tsx` (Baris: `554`) — `<AnalyticLabel>Karakter Dikuasai 🎴</AnalyticLabel>`
  - `src/components/modals/KanjiDetailModal.tsx` (Baris: `532`) — `<PracticeCTA onClick={handlePracticeClick}>🎴 Hafalkan di JLPT Flashcards (+10 XP)</PracticeCTA>`
  - `src/features/daily-study/components/DailyFlashcard.tsx` (Baris: `329`) — `🎴 Flashcard`

### `emoji-icon-047` — 🗼 (`TokyoTowerIcon`)

- **Unicode:** `U+1F5FC` (TOKYO TOWER)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 8 kali di 3 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `525`) — `if (b.includes("kanji") \|\| i === "🗻" \|\| i === "🗼" \|\| i === "⛰️") {`
  - `src/data/lessons/n5.ts` (Baris: `3515, 3523, 3580, 3641, 3719, 3786`) — `unitTitle: "Unit 10: Inviting Someone to Travel (~ni ikimasu, ~mashou) 🗼",`
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`

### `emoji-icon-048` — 👩🏻 (`Woman12Icon`)

- **Unicode:** `U+1F469 U+1F3FB` (WOMAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 8 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `185, 203, 243, 261, 300, 558, 576, 594`) — `avatar: "👩🏻",`

### `emoji-icon-049` — ✍️ (`WritingHandIcon`)

- **Unicode:** `U+270D U+FE0F` (WRITING HAND)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 8 kali di 7 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `1183`) — `<span className="label">✍️ Stroke Writer</span>`
  - `src/app/design-system/page.tsx` (Baris: `1283`) — `<span className="icon">✍️</span>`
  - `src/app/development/page.tsx` (Baris: `413, 595`) — `icon: "✍️",`
  - `src/app/not-found.tsx` (Baris: `256`) — `✍️ Kanji Stroke Writer`
  - `src/app/practice/page.tsx` (Baris: `582`) — `icon: "✍️",`
  - `src/data/lessons/basic.ts` (Baris: `813`) — `let icon = "✍️";`
  - `src/features/daily-study/components/DailyFlashcard.tsx` (Baris: `335`) — `✍️ Interactive Writer`

### `emoji-icon-050` — 🤝 (`HandshakeIcon`)

- **Unicode:** `U+1F91D` (HANDSHAKE)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 7 kali di 2 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `520`) — `i === "🤝" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `739, 747, 811, 875, 948, 1023`) — `"Unit 3: Greeting New People & Introducing Yourself (Jikoshoukai) 🤝",`

### `emoji-icon-051` — 🚌 (`BusIcon`)

- **Unicode:** `U+1F68C` (BUS)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 7 kali di 2 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `547`) — `i === "🚌" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `1928, 1936, 1994, 2061, 2129, 2203`) — `"Unit 6: Public Transportation (Kippu, Chikatetsu, Bus, ~de ikimasu) 🚌",`

### `emoji-icon-052` — 🇯🇵 (`RegionalIndicatorLetterJIcon`)

- **Unicode:** `U+1F1EF U+1F1F5` (REGIONAL INDICATOR SYMBOL LETTER J + REGIONAL INDICATOR SYMBOL LETTER P)
- **Status:** `partial-svg-exists` -> Gunakan `JapanAppLogoIcon / public/jp.svg`
- **Kategori:** `gamification-modals`, `general-ui-and-system`, `navigation-and-header`, `page-ui-and-actions`
- **Total Penggunaan:** 7 kali di 5 file
- **Lokasi File:**
  - `src/app/lesson/page.tsx` (Baris: `1605`) — `<div style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }}>🇯🇵</div>`
  - `src/components/Navbar.tsx` (Baris: `2387, 2597, 2839`) — `🇯🇵 <span>JapanApp</span>`
  - `src/components/common/SplashLoader.tsx` (Baris: `479`) — `{/* 🇯🇵 REFRESH LAYOUT (Interactive Tips) */}`
  - `src/components/home/RightSidebar.tsx` (Baris: `462`) — `🇯🇵 <span>JP</span>`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `212`) — `<ModalTitle>🇯🇵 Bahasa Jepang (JLPT)</ModalTitle>`

### `emoji-icon-053` — ♾️ (`PermanentPaperIcon`)

- **Unicode:** `U+267E U+FE0F` (PERMANENT PAPER SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `navigation-and-header`, `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 7 kali di 7 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2463`) — `<LivesIndicator>❤️ {progress.isSuper ? "♾️" : (progress.hearts ?? 5)}</LivesIndicator>`
  - `src/app/lesson/page.tsx` (Baris: `1842`) — `❤️ {progress.isSuper ? "♾️" : (progress.hearts ?? 7)}`
  - `src/app/practice/page.tsx` (Baris: `747`) — `<ActivityValue>{progress.isSuper ? "♾️ Super" : '${progress.hearts ?? 7} / 7 ❤️'}</ActivityValue>`
  - `src/app/profile/page.tsx` (Baris: `4378`) — `? "Tak Terbatas ♾️"`
  - `src/components/Navbar.tsx` (Baris: `2863`) — `❤️ {isSuper ? "♾️" : hearts}`
  - `src/components/home/RightSidebar.tsx` (Baris: `471`) — `❤️ {isSuper ? "♾️" : hearts}`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `685`) — `{isSuper ? "Nyawa Tak Terbatas! ♾️" : '${hearts} / 7 Nyawa'}`

### `emoji-icon-054` — 🔤 (`InputForLatinLettersIcon`)

- **Unicode:** `U+1F524` (INPUT SYMBOL FOR LATIN LETTERS)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`, `general-ui-and-system`, `page-ui-and-actions`
- **Total Penggunaan:** 7 kali di 4 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `572, 594`) — `<FeaturePill>🔤 Hiragana, Katakana & Kanji</FeaturePill>`
  - `src/app/roadmap/page.tsx` (Baris: `465, 467`) — `title: "🔤 Penulisan Kana (Writing)",`
  - `src/components/Grid/KanaGrid.tsx` (Baris: `245, 264`) — `<Title>Kana Learning 🔤</Title>`
  - `src/utils/dailyQuests.ts` (Baris: `37`) — `icon: "🔤",`

### `emoji-icon-055` — ❌ (`CrossMarkIcon`)

- **Unicode:** `U+274C` (CROSS MARK)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 7 kali di 5 file
- **Lokasi File:**
  - `src/app/jlpt-exam/page.tsx` (Baris: `450`) — `{passed ? "LULUS (合格) 🎉" : "GAGAL (不合格) ❌"}`
  - `src/app/jlpt/practice/page.tsx` (Baris: `1590, 1592, 1689`) — `❌ Perlu Diulang (Hard)`
  - `src/features/daily-study/components/IntegrativeQuiz.tsx` (Baris: `400`) — `: '❌ Kurang tepat. Jawaban benar: ${currentItem.romaji}'}`
  - `src/features/kanji-kaiwa/components/KaiwaQuizSection.tsx` (Baris: `232`) — `<strong>{isCorrect ? "🎉 Jawaban Benar!" : "❌ Belum Tepat!"}</strong>`
  - `src/features/reading/components/ReadingQuizSection.tsx` (Baris: `248`) — `{isSubmitted && isSelected && !isCorrect && <span>❌</span>}`

### `emoji-icon-056` — ⚙️ (`GearIcon`)

- **Unicode:** `U+2699 U+FE0F` (GEAR)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 7 kali di 4 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `407, 427`) — `status: "Dalam Pengembangan ⚙️",`
  - `src/app/jlpt/practice/page.tsx` (Baris: `1801`) — `Pengaturan Baru ⚙️`
  - `src/app/notifications/page.tsx` (Baris: `632`) — `<ActionButton $variant="ghost">Pengaturan ⚙️</ActionButton>`
  - `src/app/settings/page.tsx` (Baris: `730, 738, 1341`) — `triggerToast("Tidak ada perubahan yang dilakukan! ⚙️");`

### `emoji-icon-057` — 🧪 (`TestTubeIcon`)

- **Unicode:** `U+1F9EA` (TEST TUBE)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`, `page-ui-and-actions`
- **Total Penggunaan:** 7 kali di 4 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `417, 467, 485, 650`) — `status: "Eksperimental 🧪",`
  - `src/app/notifications/page.tsx` (Baris: `628`) — `🧪 Tes Push`
  - `src/app/settings/page.tsx` (Baris: `1086`) — `🧪 Kirim Tes Notifikasi System`
  - `src/context/NotificationContext.tsx` (Baris: `499`) — `icon: "🧪",`

### `emoji-icon-058` — 🛡️ (`ShieldIcon`)

- **Unicode:** `U+1F6E1 U+FE0F` (SHIELD)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `general-ui-and-system`, `profile-badges-and-avatars`
- **Total Penggunaan:** 6 kali di 4 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `4400`) — `{progress.hasStreakFreeze ? "Freeze 🛡️" : "Belum Ada ⚪"}`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `406, 429, 555`) — `<div style={{ fontSize: "2rem" }}>🛡️</div>`
  - `src/context/ProgressContext.tsx` (Baris: `951`) — `"Bekukan Streak Diaktifkan! 🛡️",`
  - `src/data/leagues.ts` (Baris: `106`) — `icon: "🛡️",`

### `emoji-icon-059` — 🎓 (`GraduationCapIcon`)

- **Unicode:** `U+1F393` (GRADUATION CAP)
- **Status:** `partial-svg-exists` -> Gunakan `GraduationIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `lesson-and-roadmap-icons`, `page-ui-and-actions`
- **Total Penggunaan:** 6 kali di 3 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2260, 2263, 2266`) — `🎓 JLPT N5 (Dasar)`
  - `src/app/materi/page.tsx` (Baris: `996`) — `🎓 Kurikulum Utama`
  - `src/data/lessons/n1.ts` (Baris: `8, 16`) — `unitTitle: "Unit 17: Classical Literature & Abstract Concepts 🎓",`

### `emoji-icon-060` — 👁️ (`EyeIcon`)

- **Unicode:** `U+1F441 U+FE0F` (EYE)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 6 kali di 6 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `515`) — `<FeaturePill>👁️ Furigana Toggle Switch</FeaturePill>`
  - `src/app/game/page.tsx` (Baris: `1270`) — `👁️ Cara Main`
  - `src/app/materi/page.tsx` (Baris: `1071`) — `👁️ Ringkasan`
  - `src/data/lessons/n5.ts` (Baris: `4413`) — `icon: "👁️",`
  - `src/features/daily-study/components/KanjiGridPractice.tsx` (Baris: `538`) — `👁️ {showGhost ? "Sembunyikan" : "Bayangan"}`
  - `src/features/kanji-kaiwa/components/KaiwaHeader.tsx` (Baris: `172`) — `👁️ Furigana {showFurigana ? "ON" : "OFF"}`

### `emoji-icon-061` — 💬 (`SpeechBalloonIcon`)

- **Unicode:** `U+1F4AC` (SPEECH BALLOON)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 6 kali di 3 file
- **Lokasi File:**
  - `src/app/development/kanji-kaiwa/page.tsx` (Baris: `106`) — `💬 Percakapan Kaiwa`
  - `src/app/development/page.tsx` (Baris: `505, 508, 514, 521`) — `<FlagshipBadge style={{ background: "#6366f1" }}>Fitur Baru • Experimental Kaiwa Labs 💬</FlagshipBadge>`
  - `src/app/grammar/lessons/[lessonId]/page.tsx` (Baris: `469`) — `<span>💬 {lesson.sections.length} sections</span>`

### `emoji-icon-062` — 😎 (`SmilingFaceSunglassesIcon`)

- **Unicode:** `U+1F60E` (SMILING FACE WITH SUNGLASSES)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`, `general-ui-and-system`
- **Total Penggunaan:** 6 kali di 2 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `728, 743, 746, 853, 892`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`
  - `src/context/ProgressContext.tsx` (Baris: `176`) — `statusEmoji: "😎",`

### `emoji-icon-063` — 👨🏻‍🍳 (`Man12CookingIcon`)

- **Unicode:** `U+1F468 U+1F3FB U+200D U+1F373` (MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + COOKING)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 5 kali di 2 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `176, 194`) — `avatar: "👨🏻‍🍳",`
  - `src/data/speaking.ts` (Baris: `37, 58, 79`) — `avatar: "👨🏻‍🍳",`

### `emoji-icon-064` — 👱🏻‍♀️ (`PersonBlondHair1Icon`)

- **Unicode:** `U+1F471 U+1F3FB U+200D U+2640 U+FE0F` (PERSON WITH BLOND HAIR + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + FEMALE SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 5 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `441, 459, 1056, 1076, 1096`) — `avatar: "👱🏻‍♀️",`

### `emoji-icon-065` — 🧩 (`JigsawPuzzlePieceIcon`)

- **Unicode:** `U+1F9E9` (JIGSAW PUZZLE PIECE)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 5 kali di 5 file
- **Lokasi File:**
  - `src/app/development/kanji-kaiwa/page.tsx` (Baris: `112`) — `🧩 Kuis Rumpang Dialog ({activeScenario.quizQuestions.length})`
  - `src/app/development/page.tsx` (Baris: `517`) — `<FeaturePill>🧩 Kuis Rumpang Percakapan</FeaturePill>`
  - `src/app/game/page.tsx` (Baris: `1159`) — `🧩 Puzzle & Memori`
  - `src/data/lessons/basic.ts` (Baris: `816`) — `else if (badge === "Sentence Builder") icon = "🧩";`
  - `src/features/kanji-kaiwa/components/KaiwaQuizSection.tsx` (Baris: `199`) — `<h3>🧩 Kuis Rumpang Dialog Percakapan</h3>`

### `emoji-icon-066` — 🔔 (`BellIcon`)

- **Unicode:** `U+1F514` (BELL)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`, `page-ui-and-actions`
- **Total Penggunaan:** 5 kali di 3 file
- **Lokasi File:**
  - `src/app/notifications/page.tsx` (Baris: `573, 664`) — `<span>🔔</span> Pusat Notifikasi & Aktivitas`
  - `src/app/settings/page.tsx` (Baris: `990, 994`) — `if (ok) triggerToast("Izin notifikasi browser berhasil diberikan! 🔔");`
  - `src/context/NotificationContext.tsx` (Baris: `546`) — `<span className="banner-title">🔔 Izinkan Notifikasi Sistem</span>`

### `emoji-icon-067` — 🐢 (`TurtleIcon`)

- **Unicode:** `U+1F422` (TURTLE)
- **Status:** `needs-new-svg`
- **Kategori:** `study-features-ui`
- **Total Penggunaan:** 5 kali di 3 file
- **Lokasi File:**
  - `src/features/daily-study/components/DailyFlashcard.tsx` (Baris: `358`) — `🐢 Lambat (0.7x)`
  - `src/features/daily-study/components/KanjiWorksheetCard.tsx` (Baris: `357, 400, 492`) — `<button onClick={() => handleAudio(0.7)}>🐢 0.7x</button>`
  - `src/features/kanji-kaiwa/components/KaiwaHeader.tsx` (Baris: `175`) — `🐢 Speed {audioSpeed}x`

### `emoji-icon-068` — 🥉 (`ThirdPlaceMedalIcon`)

- **Unicode:** `U+1F949` (THIRD PLACE MEDAL)
- **Status:** `partial-svg-exists` -> Gunakan `AwardIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `gamification-quests-leaderboard`, `profile-badges-and-avatars`
- **Total Penggunaan:** 4 kali di 3 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `847`) — `{comp.rank === 1 ? "👑" : comp.rank === 2 ? "🥈" : "🥉"}`
  - `src/app/profile/page.tsx` (Baris: `4675, 5085`) — `{a.tier === "bronze" && "🥉 Bronze"}`
  - `src/data/leagues.ts` (Baris: `18`) — `icon: "🥉",`

### `emoji-icon-069` — 🥈 (`SecondPlaceMedalIcon`)

- **Unicode:** `U+1F948` (SECOND PLACE MEDAL)
- **Status:** `partial-svg-exists` -> Gunakan `AwardIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `gamification-quests-leaderboard`, `profile-badges-and-avatars`
- **Total Penggunaan:** 4 kali di 3 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `847`) — `{comp.rank === 1 ? "👑" : comp.rank === 2 ? "🥈" : "🥉"}`
  - `src/app/profile/page.tsx` (Baris: `4676, 5086`) — `{a.tier === "silver" && "🥈 Silver"}`
  - `src/data/leagues.ts` (Baris: `29`) — `icon: "🥈",`

### `emoji-icon-070` — 📺 (`TelevisionIcon`)

- **Unicode:** `U+1F4FA` (TELEVISION)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 4 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `290, 779, 789, 799`) — `avatar: "📺",`

### `emoji-icon-071` — 👨🏻‍⚕️ (`Man12StaffIcon`)

- **Unicode:** `U+1F468 U+1F3FB U+200D U+2695 U+FE0F` (MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + STAFF OF AESCULAPIUS)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 4 kali di 2 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `334, 352`) — `avatar: "👨🏻‍⚕️",`
  - `src/data/speaking.ts` (Baris: `324, 345`) — `avatar: "👨🏻‍⚕️",`

### `emoji-icon-072` — 🧔🏻‍♂️ (`BeardedPerson12Icon`)

- **Unicode:** `U+1F9D4 U+1F3FB U+200D U+2642 U+FE0F` (BEARDED PERSON + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + MALE SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 4 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `731, 749, 871, 891`) — `avatar: "🧔🏻‍♂️",`

### `emoji-icon-073` — 👧🏻 (`Girl12Icon`)

- **Unicode:** `U+1F467 U+1F3FB` (GIRL + EMOJI MODIFIER FITZPATRICK TYPE-1-2)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 4 kali di 2 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `964, 982`) — `avatar: "👧🏻",`
  - `src/data/speaking.ts` (Baris: `1026, 1048`) — `avatar: "👧🏻",`

### `emoji-icon-074` — 💼 (`BriefcaseIcon`)

- **Unicode:** `U+1F4BC` (BRIEFCASE)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`, `lesson-and-roadmap-icons`
- **Total Penggunaan:** 4 kali di 2 file
- **Lokasi File:**
  - `src/data/lessons/n2.ts` (Baris: `8, 16`) — `unitTitle: "Unit 16: Nuances of Formal & Business Writing 💼",`
  - `src/data/speaking.ts` (Baris: `542, 564`) — `avatar: "💼",`

### `emoji-icon-075` — ⏳ (`HourglassFlowingSandIcon`)

- **Unicode:** `U+23F3` (HOURGLASS WITH FLOWING SAND)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`, `lesson-and-roadmap-icons`
- **Total Penggunaan:** 4 kali di 4 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `546`) — `i === "⏳" \|\|`
  - `src/components/jlpt/JlptCertificate.tsx` (Baris: `351`) — `{isDownloading ? "⏳ Memproses..." : "📥 Unduh PNG"}`
  - `src/data/lessons/n4.ts` (Baris: `143`) — `icon: "⏳",`
  - `src/data/lessons/n5.ts` (Baris: `1613`) — `icon: "⏳",`

### `emoji-icon-076` — 🍱 (`BentoBoxIcon`)

- **Unicode:** `U+1F371` (BENTO BOX)
- **Status:** `partial-svg-exists` -> Gunakan `VocabularyIcon (src/components/home/LessonIcon.tsx)`
- **Kategori:** `character-dialogue-avatars`, `gamification-quests-leaderboard`, `lesson-and-roadmap-icons`
- **Total Penggunaan:** 4 kali di 4 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `728`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`
  - `src/components/home/LessonIcon.tsx` (Baris: `498`) — `i === "🍱" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `77`) — `icon: "🍱",`
  - `src/features/kanji-kaiwa/data/kaiwaScenarios.ts` (Baris: `139`) — `icon: "🍱",`

### `emoji-icon-077` — 🧭 (`CompassIcon`)

- **Unicode:** `U+1F9ED` (COMPASS)
- **Status:** `partial-svg-exists` -> Gunakan `TravelIcon (src/components/home/LessonIcon.tsx)`
- **Kategori:** `lesson-and-roadmap-icons`, `profile-badges-and-avatars`
- **Total Penggunaan:** 4 kali di 3 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `2650`) — `icon: "🧭",`
  - `src/components/home/LessonIcon.tsx` (Baris: `544`) — `i === "🧭" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `1213, 1285`) — `icon: "🧭",`

### `emoji-icon-078` — 📦 (`PackageIcon`)

- **Unicode:** `U+1F4E6` (PACKAGE)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`, `page-ui-and-actions`
- **Total Penggunaan:** 4 kali di 3 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `433, 569`) — `icon: "📦",`
  - `src/components/home/LessonIcon.tsx` (Baris: `500`) — `i === "📦" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `2395`) — `icon: "📦",`

### `emoji-icon-079` — 📋 (`ClipboardIcon`)

- **Unicode:** `U+1F4CB` (CLIPBOARD)
- **Status:** `needs-new-svg`
- **Kategori:** `dictionary-and-search`, `page-ui-and-actions`
- **Total Penggunaan:** 4 kali di 3 file
- **Lokasi File:**
  - `src/app/privacy-policy/PrivacyPolicyClient.tsx` (Baris: `484`) — `<span>📋</span>`
  - `src/app/privacy-policy/page.tsx` (Baris: `484`) — `<span>📋</span>`
  - `src/components/dictionary/KamusLightView.tsx` (Baris: `1652, 1655`) — `triggerToast("Teks entri berhasil disalin! 📋");`

### `emoji-icon-080` — 💪 (`FlexedBicepsIcon`)

- **Unicode:** `U+1F4AA` (FLEXED BICEPS)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `gamification-quests-leaderboard`, `page-ui-and-actions`
- **Total Penggunaan:** 4 kali di 4 file
- **Lokasi File:**
  - `src/app/jlpt/kanji-writer/page.tsx` (Baris: `2082`) — `: "💪"}`
  - `src/app/jlpt/quiz/page.tsx` (Baris: `1358`) — `title: "Good Effort! 💪",`
  - `src/app/leaderboard/page.tsx` (Baris: `728`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `763`) — `💪 Latihan Bebas di Practice Hub`

### `emoji-icon-081` — ✏️ (`PencilIcon`)

- **Unicode:** `U+270F U+FE0F` (PENCIL)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `page-ui-and-actions`, `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 4 kali di 4 file
- **Lokasi File:**
  - `src/app/grammar/lessons/[lessonId]/page.tsx` (Baris: `470`) — `<MetaDot>✏️ Quiz, Fill-in &amp; Sentence Building</MetaDot>`
  - `src/app/profile/page.tsx` (Baris: `3236`) — `? "✏️"`
  - `src/components/modals/KanjiDetailModal.tsx` (Baris: `475`) — `<SectionLabel>✏️ Latih Coretan Kanji di Sini</SectionLabel>`
  - `src/features/daily-study/components/InteractiveStrokeWriter.tsx` (Baris: `437`) — `<span>✏️</span> Tulis karakter <strong>{char}</strong> sesuai nomor urutan goresan ({paths.length} Goresan)`

### `emoji-icon-082` — 🔖 (`BookmarkIcon`)

- **Unicode:** `U+1F516` (BOOKMARK)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 4 kali di 2 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1540, 1664`) — `🔖 {isFlagged ? "Ragu" : "Tandai"}`
  - `src/app/materi/page.tsx` (Baris: `1005, 1088`) — `🔖 Cheat Sheets`

### `emoji-icon-083` — 😢 (`CryingFaceIcon`)

- **Unicode:** `U+1F622` (CRYING FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 4 kali di 4 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2614`) — `: "Kurang Tepat 😢"}`
  - `src/app/game/conjugation/page.tsx` (Baris: `775`) — `{isMobileView && lives === 0 ? "Game Over! 😢" : "Selesai!"}`
  - `src/app/game/memory-match/page.tsx` (Baris: `558`) — `{gameStatus === "won" ? "You Won! 🎉" : "Game Over! 😢"}`
  - `src/app/game/sentence-builder/page.tsx` (Baris: `1003`) — `{gameStatus === "won" ? "You Won! 🎉" : "Game Over! 😢"}`

### `emoji-icon-084` — ➡️ (`RightwardsArrowIcon`)

- **Unicode:** `U+27A1 U+FE0F` (BLACK RIGHTWARDS ARROW)
- **Status:** `partial-svg-exists` -> Gunakan `ArrowRightIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 4 kali di 4 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2649`) — `{!isAnswerChecked ? "PERIKSA JAWABAN 🚀" : "LANJUTKAN ➡️"}`
  - `src/app/hafalan/page.tsx` (Baris: `1013`) — `Lanjutkan ➡️`
  - `src/app/study/listening/[id]/page.tsx` (Baris: `746`) — `Next Exercise ➡`
  - `src/app/study/speaking/[id]/page.tsx` (Baris: `652`) — `Next Roleplay ➡`

### `emoji-icon-085` — 🇮🇩 (`RegionalIndicatorLetterIIcon`)

- **Unicode:** `U+1F1EE U+1F1E9` (REGIONAL INDICATOR SYMBOL LETTER I + REGIONAL INDICATOR SYMBOL LETTER D)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 4 kali di 3 file
- **Lokasi File:**
  - `src/app/lesson/page.tsx` (Baris: `1829`) — `🇮🇩 ID`
  - `src/app/settings/page.tsx` (Baris: `1205, 1208`) — `triggerToast("Mode Bahasa: Bahasa Indonesia (Bawaan) 🇮🇩");`
  - `src/features/reading/ReadingDetailFeature.tsx` (Baris: `368`) — `<option value="ID">ID 🇮🇩</option>`

### `emoji-icon-086` — 🇬🇧 (`RegionalIndicatorLetterGIcon`)

- **Unicode:** `U+1F1EC U+1F1E7` (REGIONAL INDICATOR SYMBOL LETTER G + REGIONAL INDICATOR SYMBOL LETTER B)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 4 kali di 3 file
- **Lokasi File:**
  - `src/app/lesson/page.tsx` (Baris: `1837`) — `🇬🇧 EN`
  - `src/app/settings/page.tsx` (Baris: `1215, 1218`) — `triggerToast("Mode Bahasa: English Pure 🇬🇧");`
  - `src/features/reading/ReadingDetailFeature.tsx` (Baris: `369`) — `<option value="EN">EN 🇬🇧</option>`

### `emoji-icon-087` — 📜 (`ScrollIcon`)

- **Unicode:** `U+1F4DC` (SCROLL)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 4 kali di 3 file
- **Lokasi File:**
  - `src/app/development/jlpt-sertifikat/page.tsx` (Baris: `39`) — `<BadgeTag>📜 CERTIFICATE PREVIEW LABS</BadgeTag>`
  - `src/app/development/page.tsx` (Baris: `541, 549`) — `<FeaturePill>📜 Sertifikat & Rapor Poin</FeaturePill>`
  - `src/app/profile/page.tsx` (Baris: `2488`) — `icon: "📜",`

### `emoji-icon-088` — 📌 (`PushpinIcon`)

- **Unicode:** `U+1F4CC` (PUSHPIN)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`, `study-features-ui`
- **Total Penggunaan:** 4 kali di 2 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `3240, 3690`) — `? "📌"`
  - `src/features/reading/components/WordInspectorModal.tsx` (Baris: `161, 161`) — `{isSaved ? "Tersimpan 📌" : "Simpan Kata 📌"}`

### `emoji-icon-089` — 🗑️ (`WastebasketIcon`)

- **Unicode:** `U+1F5D1 U+FE0F` (WASTEBASKET)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 4 kali di 3 file
- **Lokasi File:**
  - `src/app/notifications/page.tsx` (Baris: `586`) — `🗑️ Hapus Semua`
  - `src/app/profile/page.tsx` (Baris: `5058`) — `Reset Data 🗑️`
  - `src/app/settings/page.tsx` (Baris: `1314, 1325`) — `"Seluruh progres belajar telah di-reset! 🗑️",`

### `emoji-icon-090` — 📱 (`MobilePhoneIcon`)

- **Unicode:** `U+1F4F1` (MOBILE PHONE)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 4 kali di 2 file
- **Lokasi File:**
  - `src/app/notifications/page.tsx` (Baris: `611`) — `<div className="icon-box">📱</div>`
  - `src/app/settings/page.tsx` (Baris: `1092, 1176, 1179`) — `📱 Cara Mengaktifkan Banner Melayang di HP Android (Floating Banner)`

### `emoji-icon-091` — 🥇 (`FirstPlaceMedalIcon`)

- **Unicode:** `U+1F947` (FIRST PLACE MEDAL)
- **Status:** `partial-svg-exists` -> Gunakan `AwardIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `gamification-quests-leaderboard`, `profile-badges-and-avatars`
- **Total Penggunaan:** 3 kali di 2 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `4677, 5087`) — `{a.tier === "gold" && "🥇 Gold"}`
  - `src/data/leagues.ts` (Baris: `40`) — `icon: "🥇",`

### `emoji-icon-092` — 👱🏼‍♂️ (`PersonBlondHair3Icon`)

- **Unicode:** `U+1F471 U+1F3FC U+200D U+2642 U+FE0F` (PERSON WITH BLOND HAIR + EMOJI MODIFIER FITZPATRICK TYPE-3 + MALE SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 3 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `108, 128, 146`) — `avatar: "👱🏼‍♂️",`

### `emoji-icon-093` — 👮🏻‍♂️ (`PoliceOfficer12Icon`)

- **Unicode:** `U+1F46E U+1F3FB U+200D U+2642 U+FE0F` (POLICE OFFICER + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + MALE SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 3 kali di 2 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `1015`) — `avatar: "👮🏻‍♂️",`
  - `src/data/speaking.ts` (Baris: `111, 134`) — `avatar: "👮🏻‍♂️",`

### `emoji-icon-094` — 👩🏻‍🏫 (`Woman12SchoolIcon`)

- **Unicode:** `U+1F469 U+1F3FB U+200D U+1F3EB` (WOMAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + SCHOOL)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 3 kali di 1 file
- **Lokasi File:**
  - `src/data/speaking.ts` (Baris: `290, 983, 1004`) — `avatar: "👩🏻‍🏫",`

### `emoji-icon-095` — 🔢 (`InputForNumbersIcon`)

- **Unicode:** `U+1F522` (INPUT SYMBOL FOR NUMBERS)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`, `page-ui-and-actions`
- **Total Penggunaan:** 3 kali di 3 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2269`) — `🔢 Angka & Hitungan`
  - `src/components/home/LessonIcon.tsx` (Baris: `533`) — `i === "🔢" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `144`) — `icon: "🔢",`

### `emoji-icon-096` — 🗻 (`MountFujiIcon`)

- **Unicode:** `U+1F5FB` (MOUNT FUJI)
- **Status:** `partial-svg-exists` -> Gunakan `KanjiIcon (src/components/home/LessonIcon.tsx)`
- **Kategori:** `lesson-and-roadmap-icons`, `profile-badges-and-avatars`
- **Total Penggunaan:** 3 kali di 3 file
- **Lokasi File:**
  - `src/app/profile/edit/page.tsx` (Baris: `482`) — `{ emoji: "🗻", label: "Fuji" },`
  - `src/components/home/LessonIcon.tsx` (Baris: `525`) — `if (b.includes("kanji") \|\| i === "🗻" \|\| i === "🗼" \|\| i === "⛰️") {`
  - `src/data/lessons/n5.ts` (Baris: `819`) — `icon: "🗻",`

### `emoji-icon-097` — 🔍 (`LeftPointingMagnifyingGlassIcon`)

- **Unicode:** `U+1F50D` (LEFT-POINTING MAGNIFYING GLASS)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`, `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 3 kali di 3 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `516`) — `<FeaturePill>🔍 Kanji Quick Modal Breakdown</FeaturePill>`
  - `src/components/roadmap/RoadmapBoard.tsx` (Baris: `175`) — `<div className="icon">🔍</div>`
  - `src/features/reading/ReadingListFeature.tsx` (Baris: `220`) — `🔍 Tidak ada bacaan yang cocok dengan kata kunci/filter pilihanmu.`

### `emoji-icon-098` — 🌐 (`GlobeMeridiansIcon`)

- **Unicode:** `U+1F310` (GLOBE WITH MERIDIANS)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 3 kali di 3 file
- **Lokasi File:**
  - `src/app/hafalan/page.tsx` (Baris: `828`) — `🌐 Semua Karakter ({allCards.length})`
  - `src/app/privacy-policy/PrivacyPolicyClient.tsx` (Baris: `471`) — `<span>🌐</span>`
  - `src/app/privacy-policy/page.tsx` (Baris: `471`) — `<span>🌐</span>`

### `emoji-icon-099` — 📭 (`OpenMailboxLoweredFlagIcon`)

- **Unicode:** `U+1F4ED` (OPEN MAILBOX WITH LOWERED FLAG)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 3 kali di 3 file
- **Lokasi File:**
  - `src/app/learning/page.tsx` (Baris: `527`) — `📭 No material available for this level yet.`
  - `src/app/lessons/page.tsx` (Baris: `593`) — `<LockBanner>📭 No material available for this level yet.</LockBanner>`
  - `src/app/materi/page.tsx` (Baris: `1013`) — `<div className="icon">📭</div>`

### `emoji-icon-100` — 🧠 (`BrainIcon`)

- **Unicode:** `U+1F9E0` (BRAIN)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`, `page-ui-and-actions`
- **Total Penggunaan:** 3 kali di 3 file
- **Lokasi File:**
  - `src/app/jlpt/kanji-writer/page.tsx` (Baris: `1764`) — `Smart Practice 🧠`
  - `src/app/settings/page.tsx` (Baris: `1045`) — `<span className="title">🧠 Pengingat SRS & Belajar</span>`
  - `src/context/NotificationContext.tsx` (Baris: `334`) — `icon: "🧠",`

### `emoji-icon-101` — ✗ (`BallotXIcon`)

- **Unicode:** `U+2717` (BALLOT X)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 3 kali di 3 file
- **Lokasi File:**
  - `src/app/daily-quiz/page.tsx` (Baris: `526`) — `{ua.isCorrect ? "✓ " + ua.answer : "✗ " + ua.selected}`
  - `src/app/grammar/lessons/[lessonId]/exercise/page.tsx` (Baris: `773`) — `<span>✗</span> Kurang Tepat`
  - `src/app/jlpt-exam/page.tsx` (Baris: `478`) — `{isCorrect ? "✓ BENAR" : "✗ SALAH"}`

### `emoji-icon-102` — 🏠 (`HouseBuildingIcon`)

- **Unicode:** `U+1F3E0` (HOUSE BUILDING)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 3 kali di 3 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2705`) — `SELESAI & KEMBALI 🏠`
  - `src/app/hafalan/page.tsx` (Baris: `1028`) — `Kembali ke Overview 🏠`
  - `src/features/daily-study/components/DailyDashboard.tsx` (Baris: `1034`) — `Kembali ke Dashboard Harian 🏠`

### `emoji-icon-103` — 👨🏻‍✈️ (`Man12AirplaneIcon`)

- **Unicode:** `U+1F468 U+1F3FB U+200D U+2708 U+FE0F` (MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + AIRPLANE)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `118, 137`) — `avatar: "👨🏻‍✈️",`

### `emoji-icon-104` — 🧑🏻‍🎓 (`Adult12GraduationIcon`)

- **Unicode:** `U+1F9D1 U+1F3FB U+200D U+1F393` (ADULT + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + GRADUATION CAP)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `508, 527`) — `avatar: "🧑🏻‍🎓",`

### `emoji-icon-105` — 🤵🏻 (`ManInTuxedo1Icon`)

- **Unicode:** `U+1F935 U+1F3FB` (MAN IN TUXEDO + EMOJI MODIFIER FITZPATRICK TYPE-1-2)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `619, 637`) — `avatar: "🤵🏻",`

### `emoji-icon-106` — 👨🏻‍🏫 (`Man12SchoolIcon`)

- **Unicode:** `U+1F468 U+1F3FB U+200D U+1F3EB` (MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + SCHOOL)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `829, 839`) — `avatar: "👨🏻‍🏫",`

### `emoji-icon-107` — 🚲 (`BicycleIcon`)

- **Unicode:** `U+1F6B2` (BICYCLE)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/speaking.ts` (Baris: `388, 410`) — `avatar: "🚲",`

### `emoji-icon-108` — 🕺 (`ManDancingIcon`)

- **Unicode:** `U+1F57A` (MAN DANCING)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/speaking.ts` (Baris: `498, 520`) — `avatar: "🕺",`

### `emoji-icon-109` — 🏢 (`OfficeBuildingIcon`)

- **Unicode:** `U+1F3E2` (OFFICE BUILDING)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/speaking.ts` (Baris: `608, 631`) — `avatar: "🏢",`

### `emoji-icon-110` — 🧑🏻‍💻 (`Adult12PersonalIcon`)

- **Unicode:** `U+1F9D1 U+1F3FB U+200D U+1F4BB` (ADULT + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + PERSONAL COMPUTER)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/speaking.ts` (Baris: `654, 675`) — `avatar: "🧑🏻‍💻",`

### `emoji-icon-111` — 👨🏻‍💻 (`Man12PersonalIcon`)

- **Unicode:** `U+1F468 U+1F3FB U+200D U+1F4BB` (MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + PERSONAL COMPUTER)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/speaking.ts` (Baris: `763, 784`) — `avatar: "👨🏻‍💻",`

### `emoji-icon-112` — ☕ (`HotBeverageIcon`)

- **Unicode:** `U+2615` (HOT BEVERAGE)
- **Status:** `partial-svg-exists` -> Gunakan `CoffeeIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/speaking.ts` (Baris: `815, 836`) — `avatar: "☕",`

### `emoji-icon-113` — 🏦 (`BankIcon`)

- **Unicode:** `U+1F3E6` (BANK)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/data/speaking.ts` (Baris: `1090, 1112`) — `avatar: "🏦",`

### `emoji-icon-114` — 📅 (`CalendarIcon`)

- **Unicode:** `U+1F4C5` (CALENDAR)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`, `lesson-and-roadmap-icons`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/data/lessons/n4.ts` (Baris: `135`) — `unitTitle: "Unit 14: Past Activities & Future Plans 📅",`
  - `src/features/kanji-kaiwa/data/kaiwaScenarios.ts` (Baris: `10`) — `icon: "📅",`

### `emoji-icon-115` — 👉 (`RightPointingBackhandIndexIcon`)

- **Unicode:** `U+1F449` (WHITE RIGHT POINTING BACKHAND INDEX)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `509`) — `i === "👉" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `485`) — `icon: "👉",`

### `emoji-icon-116` — 💴 (`BanknoteYenIcon`)

- **Unicode:** `U+1F4B4` (BANKNOTE WITH YEN SIGN)
- **Status:** `partial-svg-exists` -> Gunakan `FinanceIcon (src/components/home/LessonIcon.tsx)`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `534`) — `i === "💴" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `549`) — `icon: "💴",`

### `emoji-icon-117` — 💳 (`CreditCardIcon`)

- **Unicode:** `U+1F4B3` (CREDIT CARD)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `535`) — `i === "💳"`
  - `src/data/lessons/n5.ts` (Baris: `608`) — `icon: "💳",`

### `emoji-icon-118` — 🚶 (`PedestrianIcon`)

- **Unicode:** `U+1F6B6` (PEDESTRIAN)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `548`) — `i === "🚶" \|\|`
  - `src/data/lessons/n5.ts` (Baris: `2002`) — `icon: "🚶",`

### `emoji-icon-119` — ⛰️ (`MountainIcon`)

- **Unicode:** `U+26F0 U+FE0F` (MOUNTAIN)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/components/home/LessonIcon.tsx` (Baris: `525`) — `if (b.includes("kanji") \|\| i === "🗻" \|\| i === "🗼" \|\| i === "⛰️") {`
  - `src/data/lessons/n5.ts` (Baris: `3587`) — `icon: "⛰️",`

### `emoji-icon-120` — 🚧 (`ConstructionIcon`)

- **Unicode:** `U+1F6A7` (CONSTRUCTION SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `navigation-and-header`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/components/Navbar.tsx` (Baris: `2281, 2731`) — `<span>🚧</span> Development Labs`

### `emoji-icon-121` — 🟢 (`LargeGreenCircleIcon`)

- **Unicode:** `U+1F7E2` (LARGE GREEN CIRCLE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`, `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/roadmap/page.tsx` (Baris: `612`) — `<span className="node-icon">{node.mastered ? "🟢" : "🟡"}</span>`
  - `src/components/modals/DuolingoModals.tsx` (Baris: `180`) — `badge: "🟢 Aktif",`

### `emoji-icon-122` — 🚨 (`PoliceCarsRevolvingIcon`)

- **Unicode:** `U+1F6A8` (POLICE CARS REVOLVING LIGHT)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/error.tsx` (Baris: `137`) — `<ErrorIcon>🚨</ErrorIcon>`
  - `src/app/global-error.tsx` (Baris: `84`) — `<ErrorIcon>🚨</ErrorIcon>`

### `emoji-icon-123` — 📧 (`EMailIcon`)

- **Unicode:** `U+1F4E7` (E-MAIL SYMBOL)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/privacy-policy/PrivacyPolicyClient.tsx` (Baris: `465`) — `<span>📧</span>`
  - `src/app/privacy-policy/page.tsx` (Baris: `465`) — `<span>📧</span>`

### `emoji-icon-124` — ☆ (`StarIcon`)

- **Unicode:** `U+2606` (WHITE STAR)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/game/page.tsx` (Baris: `1232`) — `{isBookmarked ? "★" : "☆"}`
  - `src/app/materi/page.tsx` (Baris: `1036`) — `{isBookmarked ? "★" : "☆"}`

### `emoji-icon-125` — 🤔 (`ThinkingFaceIcon`)

- **Unicode:** `U+1F914` (THINKING FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/app/jlpt/practice/page.tsx` (Baris: `1599, 1601`) — `🤔 Cukup Paham (Good)`

### `emoji-icon-126` — 🌟 (`GlowingStarIcon`)

- **Unicode:** `U+1F31F` (GLOWING STAR)
- **Status:** `partial-svg-exists` -> Gunakan `StarIcon / SparklesIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `page-ui-and-actions`, `study-features-ui`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/jlpt/quiz/page.tsx` (Baris: `1346`) — `title: "Outstanding! 🌟",`
  - `src/features/kanji-kaiwa/components/KaiwaSummaryCard.tsx` (Baris: `142`) — `<ExpBadge>🌟 +{expEarned} EXP Berhasil Didapat!</ExpBadge>`

### `emoji-icon-127` — 👍 (`ThumbsUpIcon`)

- **Unicode:** `U+1F44D` (THUMBS UP SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/jlpt/kanji-writer/page.tsx` (Baris: `2081`) — `? "👍"`
  - `src/app/jlpt/quiz/page.tsx` (Baris: `1352`) — `title: "Great Job! 👍",`

### `emoji-icon-128` — 💤 (`SleepingIcon`)

- **Unicode:** `U+1F4A4` (SLEEPING SYMBOL)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/grammar/lessons/[lessonId]/[sectionId]/page.tsx` (Baris: `504`) — `{progress.showFurigana ? "🌸 Furigana: On" : "💤 Furigana: Off"}`
  - `src/app/grammar/lessons/page.tsx` (Baris: `415`) — `: "💤 Furigana: Hide"}`

### `emoji-icon-129` — 🌳 (`DeciduousTreeIcon`)

- **Unicode:** `U+1F333` (DECIDUOUS TREE)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`, `profile-badges-and-avatars`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `3053`) — `<ProfileAvatar>{progress.profile?.avatar \|\| "🌳"}</ProfileAvatar>`
  - `src/app/roadmap/page.tsx` (Baris: `589`) — `<h2>🌳 Pohon Cabang Kemampuan (Skill Tree)</h2>`

### `emoji-icon-130` — 🏯 (`JapaneseCastleIcon`)

- **Unicode:** `U+1F3EF` (JAPANESE CASTLE)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/profile/edit/page.tsx` (Baris: `478`) — `{ emoji: "🏯", label: "Himeji" },`
  - `src/app/profile/page.tsx` (Baris: `2609`) — `icon: "🏯",`

### `emoji-icon-131` — ⚔️ (`CrossedSwordsIcon`)

- **Unicode:** `U+2694 U+FE0F` (CROSSED SWORDS)
- **Status:** `partial-svg-exists` -> Gunakan `SwordsIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `2624, 4645`) — `icon: "⚔️",`

### `emoji-icon-132` — 🎏 (`CarpStreamerIcon`)

- **Unicode:** `U+1F38F` (CARP STREAMER)
- **Status:** `needs-new-svg`
- **Kategori:** `navigation-and-header`, `profile-badges-and-avatars`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/profile/edit/page.tsx` (Baris: `481`) — `{ emoji: "🎏", label: "Koinobori" },`
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `422`) — `icon: "🎏",`

### `emoji-icon-133` — 📊 (`BarChartIcon`)

- **Unicode:** `U+1F4CA` (BAR CHART)
- **Status:** `partial-svg-exists` -> Gunakan `ChartBarIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `571`) — `<FeaturePill>📊 Pelacakan Kartu Jatuh Tempo</FeaturePill>`
  - `src/app/practice/page.tsx` (Baris: `736`) — `<WidgetHeaderRow>📊 Statistik Latihan Hari Ini</WidgetHeaderRow>`

### `emoji-icon-134` — 🎨 (`ArtistPaletteIcon`)

- **Unicode:** `U+1F3A8` (ARTIST PALETTE)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `618`) — `<FeaturePill>🎨 Nuansa Zen khas JapanApp</FeaturePill>`
  - `src/app/settings/page.tsx` (Baris: `1132`) — `triggerToast('Pratinjau aksen: ${key} 🎨');`

### `emoji-icon-135` — 🌙 (`CrescentMoonIcon`)

- **Unicode:** `U+1F319` (CRESCENT MOON)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/app/settings/page.tsx` (Baris: `1157, 1160`) — `triggerToast("Pratinjau Mode Gelap 🌙");`

### `emoji-icon-136` — 🖥️ (`DesktopComputerIcon`)

- **Unicode:** `U+1F5A5 U+FE0F` (DESKTOP COMPUTER)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/app/settings/page.tsx` (Baris: `1186, 1189`) — `triggerToast("Format Tata Letak: PC Layout (Navbar Atas) 🖥️");`

### `emoji-icon-137` — 🏁 (`ChequeredFlagIcon`)

- **Unicode:** `U+1F3C1` (CHEQUERED FLAG)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1647, 1864`) — `🏁 Selesaikan & Kumpulkan Ujian JLPT`

### `emoji-icon-138` — 🐼 (`PandaFaceIcon`)

- **Unicode:** `U+1F43C` (PANDA FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 2 kali di 2 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `717`) — `{ rank: 2, name: "Tanaka Kenji", avatar: "🐼", exp: 580, streak: "14 hari" },`
  - `src/features/quests/components/DailyQuestsSection.tsx` (Baris: `444`) — `🐼`

### `emoji-icon-139` — 👨‍💼 (`ManBriefcaseIcon`)

- **Unicode:** `U+1F468 U+200D U+1F4BC` (MAN + BRIEFCASE)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/features/kanji-kaiwa/data/kaiwaScenarios.ts` (Baris: `58, 82`) — `avatar: "👨‍💼",`

### `emoji-icon-140` — 👩‍🦰 (`WomanComponentRedHairIcon`)

- **Unicode:** `U+1F469 U+200D U+1F9B0` (WOMAN + EMOJI COMPONENT RED HAIR)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/features/kanji-kaiwa/data/kaiwaScenarios.ts` (Baris: `70, 94`) — `avatar: "👩‍🦰",`

### `emoji-icon-141` — 👨‍🍳 (`ManCookingIcon`)

- **Unicode:** `U+1F468 U+200D U+1F373` (MAN + COOKING)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 2 kali di 1 file
- **Lokasi File:**
  - `src/features/kanji-kaiwa/data/kaiwaScenarios.ts` (Baris: `187, 211`) — `avatar: "👨‍🍳",`

### `emoji-icon-142` — 🔷 (`LargeBlueDiamondIcon`)

- **Unicode:** `U+1F537` (LARGE BLUE DIAMOND)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/leagues.ts` (Baris: `51`) — `icon: "🔷",`

### `emoji-icon-143` — 🔴 (`LargeRedCircleIcon`)

- **Unicode:** `U+1F534` (LARGE RED CIRCLE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/leagues.ts` (Baris: `62`) — `icon: "🔴",`

### `emoji-icon-144` — 💚 (`GreenHeartIcon`)

- **Unicode:** `U+1F49A` (GREEN HEART)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/leagues.ts` (Baris: `73`) — `icon: "💚",`

### `emoji-icon-145` — 💜 (`PurpleHeartIcon`)

- **Unicode:** `U+1F49C` (PURPLE HEART)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/leagues.ts` (Baris: `84`) — `icon: "💜",`

### `emoji-icon-146` — 🦪 (`OysterIcon`)

- **Unicode:** `U+1F9AA` (OYSTER)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/leagues.ts` (Baris: `95`) — `icon: "🦪",`

### `emoji-icon-147` — ❄️ (`SnowflakeIcon`)

- **Unicode:** `U+2744 U+FE0F` (SNOWFLAKE)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`

### `emoji-icon-148` — 🚇 (`MetroIcon`)

- **Unicode:** `U+1F687` (METRO)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/lessonsData.ts` (Baris: `385`) — `.replace(/🎌\|🏪\|🗺️\|☀️\|⏰\|❄️\|🚇\|👨‍👩‍👧‍👦\|🎒\|🗼/g, "") \|\| "this unit's"`

### `emoji-icon-149` — 🤒 (`FaceThermometerIcon`)

- **Unicode:** `U+1F912` (FACE WITH THERMOMETER)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `342`) — `avatar: "🤒",`

### `emoji-icon-150` — 👨🏻‍🦳 (`Man12ComponentIcon`)

- **Unicode:** `U+1F468 U+1F3FB U+200D U+1F9B3` (MAN + EMOJI MODIFIER FITZPATRICK TYPE-1-2 + EMOJI COMPONENT WHITE HAIR)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/listening.ts` (Baris: `922`) — `avatar: "👨🏻‍🦳",`

### `emoji-icon-151` — ❓ (`QuestionMarkOrnamentIcon`)

- **Unicode:** `U+2753` (BLACK QUESTION MARK ORNAMENT)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/lessons/basic.ts` (Baris: `814`) — `if (badge === "Character Quiz") icon = "❓";`

### `emoji-icon-152` — 👔 (`NecktieIcon`)

- **Unicode:** `U+1F454` (NECKTIE)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/lessons/n3.ts` (Baris: `87`) — `icon: "👔",`

### `emoji-icon-153` — 💭 (`ThoughtBalloonIcon`)

- **Unicode:** `U+1F4AD` (THOUGHT BALLOON)
- **Status:** `needs-new-svg`
- **Kategori:** `lesson-and-roadmap-icons`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/data/lessons/n4.ts` (Baris: `77`) — `icon: "💭",`

### `emoji-icon-154` — ⌫ (`EraseToTheLeftIcon`)

- **Unicode:** `U+232B` (ERASE TO THE LEFT)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/KanaKeyboard.tsx` (Baris: `626`) — `⌫`

### `emoji-icon-155` — 🍃 (`LeafFlutteringInWindIcon`)

- **Unicode:** `U+1F343` (LEAF FLUTTERING IN WIND)
- **Status:** `needs-new-svg`
- **Kategori:** `dictionary-and-search`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/dictionary/KamusLightView.tsx` (Baris: `1408`) — `🍃`

### `emoji-icon-156` — 🎶 (`MultipleMusicalNotesIcon`)

- **Unicode:** `U+1F3B6` (MULTIPLE MUSICAL NOTES)
- **Status:** `needs-new-svg`
- **Kategori:** `dictionary-and-search`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/dictionary/KamusLightView.tsx` (Baris: `1645`) — `{isPlayingAudio ? "🔊 Memutar... 🎶" : "🔊 Dengar Audio"}`

### `emoji-icon-157` — 🏷️ (`LabelIcon`)

- **Unicode:** `U+1F3F7 U+FE0F` (LABEL)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/jlpt/JlptCertificate.tsx` (Baris: `326`) — `<label htmlFor="registration-no-input">🏷️ No. Ujian:</label>`

### `emoji-icon-158` — 📷 (`CameraIcon`)

- **Unicode:** `U+1F4F7` (CAMERA)
- **Status:** `partial-svg-exists` -> Gunakan `CameraIcon (src/components/icons/AppIcons.tsx)`
- **Kategori:** `general-ui-and-system`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/jlpt/JlptCertificate.tsx` (Baris: `347`) — `📷 {photoUrl ? "Ganti Pas Foto" : "Upload Pas Foto 3x4"}`

### `emoji-icon-159` — 📥 (`InboxTrayIcon`)

- **Unicode:** `U+1F4E5` (INBOX TRAY)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/jlpt/JlptCertificate.tsx` (Baris: `351`) — `{isDownloading ? "⏳ Memproses..." : "📥 Unduh PNG"}`

### `emoji-icon-160` — 🖨️ (`PrinterIcon`)

- **Unicode:** `U+1F5A8 U+FE0F` (PRINTER)
- **Status:** `needs-new-svg`
- **Kategori:** `general-ui-and-system`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/jlpt/JlptCertificate.tsx` (Baris: `354`) — `🖨️ Cetak / Simpan PDF`

### `emoji-icon-161` — 🛍️ (`ShoppingBagsIcon`)

- **Unicode:** `U+1F6CD U+FE0F` (SHOPPING BAGS)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/modals/DuolingoModals.tsx` (Baris: `465`) — `<ModalTitle>🛍️ Toko JapanApp</ModalTitle>`

### `emoji-icon-162` — 🚫 (`NoEntryIcon`)

- **Unicode:** `U+1F6AB` (NO ENTRY SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/modals/DuolingoModals.tsx` (Baris: `795`) — `icon: "🚫",`

### `emoji-icon-163` — 💧 (`DropletIcon`)

- **Unicode:** `U+1F4A7` (DROPLET)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/modals/DuolingoPostLessonModals.tsx` (Baris: `252`) — `<FlameTipIcon>💧</FlameTipIcon>`

### `emoji-icon-164` — 🦉 (`OwlIcon`)

- **Unicode:** `U+1F989` (OWL)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-modals`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/components/modals/DuolingoPostLessonModals.tsx` (Baris: `458`) — `<GoldenOwlIcon>🦉</GoldenOwlIcon>`

### `emoji-icon-165` — 💮 (`FlowerIcon`)

- **Unicode:** `U+1F4AE` (WHITE FLOWER)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/jlpt/quiz/page.tsx` (Baris: `1340`) — `title: "Perfect Score! 💮",`

### `emoji-icon-166` — ⌛ (`HourglassIcon`)

- **Unicode:** `U+231B` (HOURGLASS)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/jlpt/quiz/page.tsx` (Baris: `1528`) — `⌛`

### `emoji-icon-167` — 🎲 (`GameDieIcon`)

- **Unicode:** `U+1F3B2` (GAME DIE)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/jlpt/kanji-writer/page.tsx` (Baris: `1970`) — `<span>Acak 🎲</span>`

### `emoji-icon-168` — 🎬 (`ClapperBoardIcon`)

- **Unicode:** `U+1F3AC` (CLAPPER BOARD)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/jlpt/kanji-writer/page.tsx` (Baris: `1982`) — `Play Demo 🎬`

### `emoji-icon-169` — 🟡 (`LargeYellowCircleIcon`)

- **Unicode:** `U+1F7E1` (LARGE YELLOW CIRCLE)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/roadmap/page.tsx` (Baris: `612`) — `<span className="node-icon">{node.mastered ? "🟢" : "🟡"}</span>`

### `emoji-icon-170` — 🏮 (`IzakayaLanternIcon`)

- **Unicode:** `U+1F3EE` (IZAKAYA LANTERN)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/design-system/page.tsx` (Baris: `1532`) — `icon="🏮"`

### `emoji-icon-171` — 💔 (`BrokenHeartIcon`)

- **Unicode:** `U+1F494` (BROKEN HEART)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/lesson/page.tsx` (Baris: `1770`) — `<div className="hearts-broken">💔</div>`

### `emoji-icon-172` — 🌋 (`VolcanoIcon`)

- **Unicode:** `U+1F30B` (VOLCANO)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `2447`) — `icon: "🌋",`

### `emoji-icon-173` — ✒️ (`NibIcon`)

- **Unicode:** `U+2712 U+FE0F` (BLACK NIB)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `2514`) — `icon: "✒️",`

### `emoji-icon-174` — 🌱 (`SeedlingIcon`)

- **Unicode:** `U+1F331` (SEEDLING)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `2570`) — `icon: "🌱",`

### `emoji-icon-175` — 🏹 (`BowArrowIcon`)

- **Unicode:** `U+1F3F9` (BOW AND ARROW)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `2637`) — `icon: "🏹",`

### `emoji-icon-176` — ♛ (`ChessQueenIcon`)

- **Unicode:** `U+265B` (BLACK CHESS QUEEN)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `3060`) — `♛`

### `emoji-icon-177` — 🕐 (`ClockFaceOneOclockIcon`)

- **Unicode:** `U+1F550` (CLOCK FACE ONE OCLOCK)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `3064`) — `<span>🕐 {studiedTimeStr}</span>`

### `emoji-icon-178` — 👥 (`BustsInSilhouetteIcon`)

- **Unicode:** `U+1F465` (BUSTS IN SILHOUETTE)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `3065`) — `<span>👥 0 friends</span>`

### `emoji-icon-179` — 📘 (`BlueBookIcon`)

- **Unicode:** `U+1F4D8` (BLUE BOOK)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `3690`) — `{activeTab === "vocab" ? "📘" : "📌"}`

### `emoji-icon-180` — ⚪ (`CircleIcon`)

- **Unicode:** `U+26AA` (MEDIUM WHITE CIRCLE)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `4400`) — `{progress.hasStreakFreeze ? "Freeze 🛡️" : "Belum Ada ⚪"}`

### `emoji-icon-181` — 🧙‍♂️ (`MageMaleIcon`)

- **Unicode:** `U+1F9D9 U+200D U+2642 U+FE0F` (MAGE + MALE SIGN)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `4461`) — `<span className="main-icon">🧙‍♂️</span>`

### `emoji-icon-182` — 🪶 (`FeatherIcon`)

- **Unicode:** `U+1FAB6` (FEATHER)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/page.tsx` (Baris: `4503`) — `<span className="main-icon">🪶</span>`

### `emoji-icon-183` — 🎭 (`PerformingArtsIcon`)

- **Unicode:** `U+1F3AD` (PERFORMING ARTS)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/edit/page.tsx` (Baris: `129`) — `content: "🎭";`

### `emoji-icon-184` — 🍣 (`SushiIcon`)

- **Unicode:** `U+1F363` (SUSHI)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/edit/page.tsx` (Baris: `479`) — `{ emoji: "🍣", label: "Sushi" },`

### `emoji-icon-185` — 👹 (`JapaneseOgreIcon`)

- **Unicode:** `U+1F479` (JAPANESE OGRE)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/edit/page.tsx` (Baris: `480`) — `{ emoji: "👹", label: "Oni" },`

### `emoji-icon-186` — 🐱 (`CatFaceIcon`)

- **Unicode:** `U+1F431` (CAT FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `profile-badges-and-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/profile/edit/page.tsx` (Baris: `483`) — `{ emoji: "🐱", label: "Maneki Neko" },`

### `emoji-icon-187` — 🌞 (`SunFaceIcon`)

- **Unicode:** `U+1F31E` (SUN WITH FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/characters/page.tsx` (Baris: `2272`) — `🌞 Alam & Waktu`

### `emoji-icon-188` — 🤖 (`RobotFaceIcon`)

- **Unicode:** `U+1F916` (ROBOT FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `403`) — `icon: "🤖",`

### `emoji-icon-189` — 📐 (`TriangularRulerIcon`)

- **Unicode:** `U+1F4D0` (TRIANGULAR RULER)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/development/page.tsx` (Baris: `437`) — `status: "Dalam Perancangan 📐",`

### `emoji-icon-190` — 📄 (`PageFacingUpIcon`)

- **Unicode:** `U+1F4C4` (PAGE FACING UP)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1478`) — `📄 Mode Ringkas`

### `emoji-icon-191` — 🗂️ (`CardIndexDividersIcon`)

- **Unicode:** `U+1F5C2 U+FE0F` (CARD INDEX DIVIDERS)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/development/jlpt-simulasi/N5/page.tsx` (Baris: `1484`) — `🗂️ Mode Per Soal`

### `emoji-icon-192` — 😅 (`SmilingFaceOpenMouthIcon`)

- **Unicode:** `U+1F605` (SMILING FACE WITH OPEN MOUTH AND COLD SWEAT)
- **Status:** `needs-new-svg`
- **Kategori:** `page-ui-and-actions`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/hafalan/page.tsx` (Baris: `1004`) — `: "😅 Kurang Tepat! Kartu di-reset kembali ke Box 1."}`

### `emoji-icon-193` — 🐯 (`TigerFaceIcon`)

- **Unicode:** `U+1F42F` (TIGER FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `718`) — `{ rank: 3, name: "Sakura Learner", avatar: "🐯", exp: 490, streak: "8 hari" },`

### `emoji-icon-194` — 🐰 (`RabbitFaceIcon`)

- **Unicode:** `U+1F430` (RABBIT FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `719`) — `{ rank: 4, name: "Yuki-chan", avatar: "🐰", exp: 420, streak: "5 hari" },`

### `emoji-icon-195` — 🦁 (`LionFaceIcon`)

- **Unicode:** `U+1F981` (LION FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `720`) — `{ rank: 5, name: "Ryu Master", avatar: "🦁", exp: 380, streak: "12 hari" },`

### `emoji-icon-196` — 🐨 (`KoalaIcon`)

- **Unicode:** `U+1F428` (KOALA)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `721`) — `{ rank: 6, name: "Aoi Sensei", avatar: "🐨", exp: 310, streak: "3 hari" },`

### `emoji-icon-197` — 🐸 (`FrogFaceIcon`)

- **Unicode:** `U+1F438` (FROG FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `722`) — `{ rank: 7, name: "Kaito 123", avatar: "🐸", exp: 270, streak: "6 hari" },`

### `emoji-icon-198` — 🐻 (`BearFaceIcon`)

- **Unicode:** `U+1F43B` (BEAR FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `723`) — `{ rank: 8, name: "Hana Ninja", avatar: "🐻", exp: 230, streak: "4 hari" },`

### `emoji-icon-199` — 🦄 (`UnicornFaceIcon`)

- **Unicode:** `U+1F984` (UNICORN FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `724`) — `{ rank: 9, name: "Sora Sky", avatar: "🦄", exp: 190, streak: "1 hari" },`

### `emoji-icon-200` — 🐵 (`MonkeyFaceIcon`)

- **Unicode:** `U+1F435` (MONKEY FACE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `725`) — `{ rank: 10, name: "Ren Otaku", avatar: "🐵", exp: 150, streak: "2 hari" },`

### `emoji-icon-201` — 🥳 (`FacePartyHornPartyIcon`)

- **Unicode:** `U+1F973` (FACE WITH PARTY HORN AND PARTY HAT)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `728`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`

### `emoji-icon-202` — 🧐 (`FaceMonocleIcon`)

- **Unicode:** `U+1F9D0` (FACE WITH MONOCLE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `728`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`

### `emoji-icon-203` — 🍿 (`PopcornIcon`)

- **Unicode:** `U+1F37F` (POPCORN)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `728`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`

### `emoji-icon-204` — 💯 (`HundredPointsIcon`)

- **Unicode:** `U+1F4AF` (HUNDRED POINTS SYMBOL)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `728`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`

### `emoji-icon-205` — 💩 (`PilePooIcon`)

- **Unicode:** `U+1F4A9` (PILE OF POO)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `728`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`

### `emoji-icon-206` — 😼 (`CatFaceWrySmileIcon`)

- **Unicode:** `U+1F63C` (CAT FACE WITH WRY SMILE)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/app/leaderboard/page.tsx` (Baris: `728`) — `const MOCK_STATUSES = ["😎", "🥳", "💪", "🧐", "🍿", "👑", "🦊", "💯", "💩", "🏆", "🍱", "😼"];`

### `emoji-icon-207` — 🛠️ (`HammerWrenchIcon`)

- **Unicode:** `U+1F6E0 U+FE0F` (HAMMER AND WRENCH)
- **Status:** `needs-new-svg`
- **Kategori:** `study-features-ui`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/features/daily-study/components/DailyDashboard.tsx` (Baris: `935`) — `🛠️ Perbaiki Kanji Lemah ({weakItems.length} Karakter) →`

### `emoji-icon-208` — 👆 (`UpPointingBackhandIndexIcon`)

- **Unicode:** `U+1F446` (WHITE UP POINTING BACKHAND INDEX)
- **Status:** `needs-new-svg`
- **Kategori:** `study-features-ui`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/features/daily-study/components/DailyFlashcard.tsx` (Baris: `362`) — `<FlipHint>👆 Klik kartu untuk melihat detail & Jukugo</FlipHint>`

### `emoji-icon-209` — 🖌️ (`LowerLeftPaintbrushIcon`)

- **Unicode:** `U+1F58C U+FE0F` (LOWER LEFT PAINTBRUSH)
- **Status:** `needs-new-svg`
- **Kategori:** `study-features-ui`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/features/daily-study/components/KanjiGridPractice.tsx` (Baris: `312`) — `<span>🖌️</span> Lembar Latihan Menulis {isKana ? "Kana" : "Kanji"} (`

### `emoji-icon-210` — 🧹 (`BroomIcon`)

- **Unicode:** `U+1F9F9` (BROOM)
- **Status:** `needs-new-svg`
- **Kategori:** `study-features-ui`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/features/daily-study/components/KanjiGridPractice.tsx` (Baris: `540`) — `<button onClick={clearAllCanvases}>🧹 Hapus Grid</button>`

### `emoji-icon-211` — 👦 (`BoyIcon`)

- **Unicode:** `U+1F466` (BOY)
- **Status:** `needs-new-svg`
- **Kategori:** `character-dialogue-avatars`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/features/kanji-kaiwa/data/kaiwaScenarios.ts` (Baris: `199`) — `avatar: "👦",`

### `emoji-icon-212` — 🕒 (`ClockFaceThreeOclockIcon`)

- **Unicode:** `U+1F552` (CLOCK FACE THREE OCLOCK)
- **Status:** `needs-new-svg`
- **Kategori:** `gamification-quests-leaderboard`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/features/quests/components/DailyQuestsSection.tsx` (Baris: `396`) — `<TimeTag>🕒 {hoursLeftToday} JAM SISA</TimeTag>`

### `emoji-icon-213` — 🎆 (`FireworksIcon`)

- **Unicode:** `U+1F386` (FIREWORKS)
- **Status:** `needs-new-svg`
- **Kategori:** `navigation-and-header`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `395`) — `icon: "🎆",`

### `emoji-icon-214` — 🎋 (`TanabataTreeIcon`)

- **Unicode:** `U+1F38B` (TANABATA TREE)
- **Status:** `needs-new-svg`
- **Kategori:** `navigation-and-header`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `404`) — `icon: "🎋",`

### `emoji-icon-215` — 🤿 (`DivingMaskIcon`)

- **Unicode:** `U+1F93F` (DIVING MASK)
- **Status:** `needs-new-svg`
- **Kategori:** `navigation-and-header`
- **Total Penggunaan:** 1 kali di 1 file
- **Lokasi File:**
  - `src/features/quests/components/MonthlyBadgesSidebar.tsx` (Baris: `413`) — `icon: "🤿",`

---

## 5. Daftar Seluruh 109 File Terdampak (Diurutkan dari Kemunculan Terbanyak)

| No | Path File | Jumlah Kemunculan Emoji |
| :---: | :--- | :---: |
| 1 | `src/data/lessons/n5.ts` | **120** |
| 2 | `src/data/speaking.ts` | **82** |
| 3 | `src/data/listening.ts` | **72** |
| 4 | `src/app/profile/page.tsx` | **71** |
| 5 | `src/app/development/page.tsx` | **50** |
| 6 | `src/components/modals/DuolingoModals.tsx` | **45** |
| 7 | `src/app/development/jlpt-simulasi/N5/page.tsx` | **39** |
| 8 | `src/app/leaderboard/page.tsx` | **35** |
| 9 | `src/app/practice/page.tsx` | **35** |
| 10 | `src/app/settings/page.tsx` | **34** |
| 11 | `src/app/characters/page.tsx` | **33** |
| 12 | `src/data/jlpt/Simulasi_Ujian/N5/n5_simulation_data.ts` | **26** |
| 13 | `src/components/home/LessonIcon.tsx` | **23** |
| 14 | `src/app/game/page.tsx` | **23** |
| 15 | `src/app/jlpt/practice/page.tsx` | **22** |
| 16 | `src/app/roadmap/page.tsx` | **21** |
| 17 | `src/app/materi/page.tsx` | **18** |
| 18 | `src/data/lessonsData.ts` | **17** |
| 19 | `src/data/lessons/basic.ts` | **17** |
| 20 | `src/app/lesson/page.tsx` | **15** |
| 21 | `src/utils/dailyQuests.ts` | **14** |
| 22 | `src/features/quests/components/MonthlyBadgesSidebar.tsx` | **14** |
| 23 | `src/components/dictionary/KamusLightView.tsx` | **14** |
| 24 | `src/features/daily-study/components/DailyDashboard.tsx` | **14** |
| 25 | `src/app/profile/edit/page.tsx` | **13** |
| 26 | `src/app/hafalan/page.tsx` | **12** |
| 27 | `src/components/Navbar.tsx` | **12** |
| 28 | `src/context/NotificationContext.tsx` | **12** |
| 29 | `src/app/jlpt/quiz/page.tsx` | **12** |
| 30 | `src/components/jlpt/JlptCertificate.tsx` | **11** |
| 31 | `src/context/ProgressContext.tsx` | **11** |
| 32 | `src/app/notifications/page.tsx` | **11** |
| 33 | `src/data/materiData.ts` | **11** |
| 34 | `src/app/not-found.tsx` | **10** |
| 35 | `src/features/quests/components/MonthlyQuestHero.tsx` | **10** |
| 36 | `src/data/leagues.ts` | **10** |
| 37 | `src/components/home/RightSidebar.tsx` | **10** |
| 38 | `src/features/quests/components/DailyQuestsSection.tsx` | **10** |
| 39 | `src/app/jlpt/kanji-writer/page.tsx` | **9** |
| 40 | `src/features/kanji-kaiwa/data/kaiwaScenarios.ts` | **9** |
| 41 | `src/app/game/sentence-builder/page.tsx` | **8** |
| 42 | `src/app/grammar/lessons/[lessonId]/[sectionId]/page.tsx` | **7** |
| 43 | `src/features/reading/components/ReadingQuizSection.tsx` | **7** |
| 44 | `src/features/daily-study/components/DailyFlashcard.tsx` | **7** |
| 45 | `src/app/grammar/lessons/[lessonId]/page.tsx` | **6** |
| 46 | `src/components/modals/KanjiDetailModal.tsx` | **6** |
| 47 | `src/features/daily-study/components/KanjiWorksheetCard.tsx` | **6** |
| 48 | `src/data/lessons/n4.ts` | **6** |
| 49 | `src/app/jlpt/mini-test/page.tsx` | **5** |
| 50 | `src/app/learning/page.tsx` | **5** |
| 51 | `src/app/lessons/page.tsx` | **5** |
| 52 | `src/components/modals/DuolingoPostLessonModals.tsx` | **5** |
| 53 | `src/app/game/memory-match/page.tsx` | **5** |
| 54 | `src/app/jlpt-exam/page.tsx` | **5** |
| 55 | `src/app/grammar/lessons/[lessonId]/exercise/page.tsx` | **5** |
| 56 | `src/features/reading/ReadingDetailFeature.tsx` | **5** |
| 57 | `src/app/game/conjugation/page.tsx` | **4** |
| 58 | `src/app/daily-quiz/page.tsx` | **4** |
| 59 | `src/app/design-system/page.tsx` | **4** |
| 60 | `src/features/reading/components/WordInspectorModal.tsx` | **4** |
| 61 | `src/data/lessons/n3.ts` | **4** |
| 62 | `src/app/privacy-policy/PrivacyPolicyClient.tsx` | **4** |
| 63 | `src/app/privacy-policy/page.tsx` | **4** |
| 64 | `src/features/kanji-kaiwa/components/KaiwaSummaryCard.tsx` | **3** |
| 65 | `src/app/game/speed-typing/page.tsx` | **3** |
| 66 | `src/app/study/kana-flashcards/page.tsx` | **3** |
| 67 | `src/app/study/speaking/[id]/page.tsx` | **3** |
| 68 | `src/features/daily-study/components/IntegrativeQuiz.tsx` | **3** |
| 69 | `src/features/kanji-kaiwa/components/KaiwaQuizSection.tsx` | **3** |
| 70 | `src/app/jlpt/flashcards/page.tsx` | **3** |
| 71 | `src/features/reading/components/StoryCard.tsx` | **3** |
| 72 | `src/components/common/SplashLoader.tsx` | **3** |
| 73 | `src/features/daily-study/components/KanjiGridPractice.tsx` | **3** |
| 74 | `src/app/review/page.tsx` | **2** |
| 75 | `src/app/study/vocabulary/page.tsx` | **2** |
| 76 | `src/features/kanji-kaiwa/components/KanjiQuickModal.tsx` | **2** |
| 77 | `src/app/study/listening/page.tsx` | **2** |
| 78 | `src/app/study/speaking/page.tsx` | **2** |
| 79 | `src/components/roadmap/GridNode.tsx` | **2** |
| 80 | `src/features/reading/ReadingListFeature.tsx` | **2** |
| 81 | `src/app/grammar/page.tsx` | **2** |
| 82 | `src/app/grammar/lessons/page.tsx` | **2** |
| 83 | `src/app/study/listening/[id]/page.tsx` | **2** |
| 84 | `src/components/Grid/KanaGrid.tsx` | **2** |
| 85 | `src/data/lessons/n1.ts` | **2** |
| 86 | `src/features/kanji-kaiwa/components/KaiwaHeader.tsx` | **2** |
| 87 | `src/app/development/kanji-kaiwa/page.tsx` | **2** |
| 88 | `src/data/lessons/n2.ts` | **2** |
| 89 | `src/components/gamification/GamificationAlert.tsx` | **1** |
| 90 | `src/app/quiz/writing/page.tsx` | **1** |
| 91 | `src/app/study/smart-flashcards/page.tsx` | **1** |
| 92 | `src/components/DictionaryFlashcardModal.tsx` | **1** |
| 93 | `src/components/dictionary/DictionarySearchOverlay.tsx` | **1** |
| 94 | `src/features/kanji-kaiwa/components/KaiwaDialogueStream.tsx` | **1** |
| 95 | `src/features/reading/components/InteractivePassageViewer.tsx` | **1** |
| 96 | `src/components/Footer.tsx` | **1** |
| 97 | `src/components/Practice/DictionaryModal.tsx` | **1** |
| 98 | `src/app/jlpt/page.tsx` | **1** |
| 99 | `src/components/ErrorBoundary.tsx` | **1** |
| 100 | `src/app/study/grammar-drills/page.tsx` | **1** |
| 101 | `src/components/home/RoadmapNodeDrawer.tsx` | **1** |
| 102 | `src/components/mobile/HankoSkillCard.tsx` | **1** |
| 103 | `src/components/Card/KanjiCard.tsx` | **1** |
| 104 | `src/features/daily-study/components/InteractiveStrokeWriter.tsx` | **1** |
| 105 | `src/app/development/jlpt-sertifikat/page.tsx` | **1** |
| 106 | `src/components/roadmap/RoadmapBoard.tsx` | **1** |
| 107 | `src/app/error.tsx` | **1** |
| 108 | `src/app/global-error.tsx` | **1** |
| 109 | `src/components/KanaKeyboard.tsx` | **1** |
