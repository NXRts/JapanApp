import {
  n1Grammar,
  n1Vocabulary,
  n2Grammar,
  n2Vocabulary,
  n3Grammar,
  n3Vocabulary,
  n4Grammar,
  n4Vocabulary,
  GrammarPoint,
  VocabularyItem,
} from "@/data/jlpt/levels";
import {
  encryptAnswer,
  JLPTQuestion,
  JLPTSectionConfig,
  N5_SIMULATION_QUESTIONS,
} from "./N5/n5_simulation_data";

export type JLPTLevelCode = "N5" | "N4" | "N3" | "N2" | "N1";

export interface JLPTLevelExamConfig {
  level: JLPTLevelCode;
  title: string;
  subtitle: string;
  totalQuestions: number;
  totalTimeMinutes: number;
  totalMaxScore: number;
  totalMinPassScore: number;
  sections: JLPTSectionConfig[];
}

export const JLPT_EXAM_CONFIGS: Record<JLPTLevelCode, JLPTLevelExamConfig> = {
  N5: {
    level: "N5",
    title: "Simulasi Ujian Resmi JLPT N5",
    subtitle: "Tingkat Pemula • 70 Soal • 90 Menit • Ambang Lulus Min. 80/180 Poin",
    totalQuestions: 70,
    totalTimeMinutes: 90,
    totalMaxScore: 180,
    totalMinPassScore: 80,
    sections: [
      { id: "moji_goi", name: "Karakter & Kosakata", japaneseName: "Moji & Goi (文字・語彙)", questionCount: 25, timeLimitMinutes: 20, maxScore: 60, minPassScore: 19 },
      { id: "bunpou_dokkai", name: "Tata Bahasa & Membaca", japaneseName: "Bunpou & Dokkai (文法・読解)", questionCount: 25, timeLimitMinutes: 40, maxScore: 60, minPassScore: 19 },
      { id: "choukai", name: "Pendengaran", japaneseName: "Choukai (聴解)", questionCount: 20, timeLimitMinutes: 30, maxScore: 60, minPassScore: 19 },
    ],
  },
  N4: {
    level: "N4",
    title: "Simulasi Ujian Resmi JLPT N4",
    subtitle: "Tingkat Dasar Lanjut • 70 Soal • 115 Menit • Ambang Lulus Min. 90/180 Poin",
    totalQuestions: 70,
    totalTimeMinutes: 115,
    totalMaxScore: 180,
    totalMinPassScore: 90,
    sections: [
      { id: "moji_goi", name: "Karakter & Kosakata", japaneseName: "Moji & Goi (文字・語彙)", questionCount: 25, timeLimitMinutes: 25, maxScore: 60, minPassScore: 19 },
      { id: "bunpou_dokkai", name: "Tata Bahasa & Membaca", japaneseName: "Bunpou & Dokkai (文法・読解)", questionCount: 25, timeLimitMinutes: 55, maxScore: 60, minPassScore: 19 },
      { id: "choukai", name: "Pendengaran", japaneseName: "Choukai (聴解)", questionCount: 20, timeLimitMinutes: 35, maxScore: 60, minPassScore: 19 },
    ],
  },
  N3: {
    level: "N3",
    title: "Simulasi Ujian Resmi JLPT N3",
    subtitle: "Tingkat Menengah • 70 Soal • 140 Menit • Ambang Lulus Min. 95/180 Poin",
    totalQuestions: 70,
    totalTimeMinutes: 140,
    totalMaxScore: 180,
    totalMinPassScore: 95,
    sections: [
      { id: "moji_goi", name: "Karakter & Kosakata", japaneseName: "Moji & Goi (文字・語彙)", questionCount: 25, timeLimitMinutes: 30, maxScore: 60, minPassScore: 19 },
      { id: "bunpou_dokkai", name: "Tata Bahasa & Membaca", japaneseName: "Bunpou & Dokkai (文法・読解)", questionCount: 25, timeLimitMinutes: 70, maxScore: 60, minPassScore: 19 },
      { id: "choukai", name: "Pendengaran", japaneseName: "Choukai (聴解)", questionCount: 20, timeLimitMinutes: 40, maxScore: 60, minPassScore: 19 },
    ],
  },
  N2: {
    level: "N2",
    title: "Simulasi Ujian Resmi JLPT N2",
    subtitle: "Tingkat Bisnis & Lanjutan • 70 Soal • 155 Menit • Ambang Lulus Min. 90/180 Poin",
    totalQuestions: 70,
    totalTimeMinutes: 155,
    totalMaxScore: 180,
    totalMinPassScore: 90,
    sections: [
      { id: "moji_goi", name: "Kosakata & Kanji", japaneseName: "Moji & Goi (文字・語彙)", questionCount: 25, timeLimitMinutes: 35, maxScore: 60, minPassScore: 19 },
      { id: "bunpou_dokkai", name: "Tata Bahasa & Membaca", japaneseName: "Bunpou & Dokkai (文法・読解)", questionCount: 25, timeLimitMinutes: 70, maxScore: 60, minPassScore: 19 },
      { id: "choukai", name: "Pendengaran", japaneseName: "Choukai (聴解)", questionCount: 20, timeLimitMinutes: 50, maxScore: 60, minPassScore: 19 },
    ],
  },
  N1: {
    level: "N1",
    title: "Simulasi Ujian Resmi JLPT N1",
    subtitle: "Tingkat Mahir / Native • 70 Soal • 170 Menit • Ambang Lulus Min. 100/180 Poin",
    totalQuestions: 70,
    totalTimeMinutes: 170,
    totalMaxScore: 180,
    totalMinPassScore: 100,
    sections: [
      { id: "moji_goi", name: "Kosakata & Kanji Lanjut", japaneseName: "Moji & Goi (文字・語彙)", questionCount: 25, timeLimitMinutes: 40, maxScore: 60, minPassScore: 19 },
      { id: "bunpou_dokkai", name: "Tata Bahasa & Wacana", japaneseName: "Bunpou & Dokkai (文法・読解)", questionCount: 25, timeLimitMinutes: 70, maxScore: 60, minPassScore: 19 },
      { id: "choukai", name: "Pendengaran Kritis", japaneseName: "Choukai (聴解)", questionCount: 20, timeLimitMinutes: 60, maxScore: 60, minPassScore: 19 },
    ],
  },
};

function seededPick<T>(arr: T[], count: number, seedOffset: number): T[] {
  if (arr.length === 0) return [];
  const res: T[] = [];
  for (let i = 0; i < count; i++) {
    const idx = (i * 7 + seedOffset) % arr.length;
    res.push(arr[idx]);
  }
  return res;
}

function buildOptions(
  correctValue: string,
  pool: string[],
  questionId: number,
): { options: string[]; correctIdx: number } {
  const distractors: string[] = [];
  for (let i = 0; i < pool.length && distractors.length < 3; i++) {
    const candidate = pool[(i * 5 + questionId * 3) % pool.length];
    if (candidate && candidate !== correctValue && !distractors.includes(candidate)) {
      distractors.push(candidate);
    }
  }
  while (distractors.length < 3) {
    distractors.push(`Opsi ${distractors.length + 1}`);
  }
  const combined = [...distractors, correctValue];
  // Deterministic rotation so correctIdx varies between 0..3
  const shift = questionId % 4;
  const rotated = combined.map((_, idx) => combined[(idx + shift) % 4]);
  const correctIdx = rotated.indexOf(correctValue);
  return { options: rotated, correctIdx };
}

function generateQuestionsFromBank(
  level: Exclude<JLPTLevelCode, "N5">,
  vocabList: VocabularyItem[],
  grammarList: GrammarPoint[],
): JLPTQuestion[] {
  const questions: JLPTQuestion[] = [];
  const seedBase = level.charCodeAt(1) * 13;

  const allReadings = vocabList.map((v) => v.reading).filter(Boolean);
  const allMeanings = vocabList.map((v) => v.meaning).filter(Boolean);
  const allWords = vocabList.map((v) => v.word).filter(Boolean);
  const allGrammarTitles = grammarList.map((g) => g.title).filter(Boolean);
  const allGrammarMeanings = grammarList.map((g) => g.meaning).filter(Boolean);

  // 1. MOJI & GOI (1..25)
  const vocabSample = seededPick(vocabList, 25, seedBase);
  vocabSample.forEach((item, idx) => {
    const id = idx + 1;
    if (idx < 12) {
      const { options, correctIdx } = buildOptions(item.reading, allReadings, id);
      questions.push({
        id,
        section: "moji_goi",
        sectionName: "Seksi 1: Moji & Goi (文字・語彙)",
        subCategory: "Kanji Reading (漢字読み)",
        questionText: item.example
          ? `${item.example.japanese.replace(item.word, `「${item.word}」`)}`
          : `Pilih cara baca yang tepat untuk kata 「${item.word}」:`,
        options,
        encryptedAnswer: encryptAnswer(id, correctIdx),
        explanation: `Kata 「${item.word}」 (${item.romaji}) dibaca 「${item.reading}」 yang berarti "${item.meaning}".`,
      });
    } else if (idx < 20) {
      const { options, correctIdx } = buildOptions(item.meaning, allMeanings, id);
      questions.push({
        id,
        section: "moji_goi",
        sectionName: "Seksi 1: Moji & Goi (文字・語彙)",
        subCategory: "Contextually-Defined (文脈規定)",
        questionText: `Apa arti yang paling tepat untuk kata 「${item.word}」 (${item.reading})?`,
        options,
        encryptedAnswer: encryptAnswer(id, correctIdx),
        explanation: `「${item.word}」 (${item.reading}) berarti "${item.meaning}".`,
      });
    } else {
      const { options, correctIdx } = buildOptions(item.word, allWords, id);
      questions.push({
        id,
        section: "moji_goi",
        sectionName: "Seksi 1: Moji & Goi (文字・語彙)",
        subCategory: "Word Formation / Usage (語彙用法)",
        questionText: item.example
          ? `${item.example.japanese.replace(item.word, "（　　）")}\nArti: "${item.example.english}"`
          : `Pilih kosakata ${level} yang berarti "${item.meaning}":`,
        options,
        encryptedAnswer: encryptAnswer(id, correctIdx),
        explanation: `Kosakata yang tepat adalah 「${item.word}」 (${item.reading}) = ${item.meaning}.`,
      });
    }
  });

  // 2. BUNPOU & DOKKAI (26..50)
  const grammarSample = seededPick(grammarList, 25, seedBase + 5);
  grammarSample.forEach((g, idx) => {
    const id = 26 + idx;
    const ex = g.examples?.[0];
    if (idx < 20) {
      const { options, correctIdx } = buildOptions(g.title, allGrammarTitles, id);
      questions.push({
        id,
        section: "bunpou_dokkai",
        sectionName: "Seksi 2: Bunpou & Dokkai (文法・読解)",
        subCategory: "Grammar Form (文法形式)",
        questionText: ex
          ? `Pola tata bahasa apa yang digunakan pada kalimat:\n「${ex.japanese}」\n(${ex.english})`
          : `Manakah pola tata bahasa yang memiliki struktur "${g.structure}" dan arti "${g.meaning}"?`,
        options,
        encryptedAnswer: encryptAnswer(id, correctIdx),
        explanation: `${g.title} (${g.structure}) berarti "${g.meaning}". ${g.explanation}`,
      });
    } else {
      const { options, correctIdx } = buildOptions(g.meaning, allGrammarMeanings, id);
      const passageLines = g.examples?.map((e) => e.japanese).join(" ") || g.structure;
      questions.push({
        id,
        section: "bunpou_dokkai",
        sectionName: "Seksi 2: Bunpou & Dokkai (文法・読解)",
        subCategory: "Reading Comprehension (読解)",
        passageText: passageLines,
        questionText: `Berdasarkan wacana di atas, apa makna utama dari ungkapan ${g.title}?`,
        options,
        encryptedAnswer: encryptAnswer(id, correctIdx),
        explanation: `Ungkapan ${g.title} bermakna "${g.meaning}". ${g.explanation}`,
      });
    }
  });

  // 3. CHOUKAI (51..70)
  const listeningPool = vocabList.filter((v) => v.example?.japanese);
  const choukaiSample = seededPick(
    listeningPool.length > 0 ? listeningPool : vocabList,
    20,
    seedBase + 9,
  );
  choukaiSample.forEach((item, idx) => {
    const id = 51 + idx;
    const audioText = item.example?.japanese || `${item.word}。${item.reading}。`;
    const correctAnswer = item.example?.english || item.meaning;
    const meaningPool = (listeningPool.length > 0 ? listeningPool : vocabList).map(
      (v) => v.example?.english || v.meaning,
    );
    const { options, correctIdx } = buildOptions(correctAnswer, meaningPool, id);
    questions.push({
      id,
      section: "choukai",
      sectionName: "Seksi 3: Choukai (聴解)",
      subCategory: "Listening Comprehension (聴解問題)",
      audioText,
      questionText: `Dengarkan audio percakapan ${level} dan pilih makna yang paling sesuai:`,
      options,
      encryptedAnswer: encryptAnswer(id, correctIdx),
      explanation: `Audio mengucapkan 「${audioText}」 yang artinya "${correctAnswer}".`,
    });
  });

  return questions;
}

const CACHED_QUESTIONS: Partial<Record<JLPTLevelCode, JLPTQuestion[]>> = {
  N5: N5_SIMULATION_QUESTIONS,
};

export function getSimulationQuestions(level: JLPTLevelCode): JLPTQuestion[] {
  if (CACHED_QUESTIONS[level]) {
    return CACHED_QUESTIONS[level]!;
  }

  let generated: JLPTQuestion[];
  switch (level) {
    case "N4":
      generated = generateQuestionsFromBank("N4", n4Vocabulary, n4Grammar);
      break;
    case "N3":
      generated = generateQuestionsFromBank("N3", n3Vocabulary, n3Grammar);
      break;
    case "N2":
      generated = generateQuestionsFromBank("N2", n2Vocabulary, n2Grammar);
      break;
    case "N1":
      generated = generateQuestionsFromBank("N1", n1Vocabulary, n1Grammar);
      break;
    default:
      generated = N5_SIMULATION_QUESTIONS;
  }

  CACHED_QUESTIONS[level] = generated;
  return generated;
}
