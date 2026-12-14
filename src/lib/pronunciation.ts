/**
 * Compare what the learner said with the target phrase, word by word.
 * Speech recognition returns plain words, so both sides are normalised
 * (case, punctuation, contractions, digits) before they are aligned.
 */

export type WordStatus = "correct" | "missed";

export interface PronunciationResult {
  /** The target words with a status each, in order */
  words: { text: string; status: WordStatus }[];
  /** 0 to 100 */
  score: number;
  heard: string;
}

const NUMBER_WORDS: Record<string, string> = {
  "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five",
  "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten",
  "11": "eleven", "12": "twelve", "13": "thirteen", "14": "fourteen", "15": "fifteen",
  "16": "sixteen", "17": "seventeen", "18": "eighteen", "19": "nineteen", "20": "twenty",
  "30": "thirty", "40": "forty", "50": "fifty", "60": "sixty", "70": "seventy",
  "80": "eighty", "90": "ninety", "100": "one hundred", "1000": "one thousand",
};

const CONTRACTIONS: Record<string, string[]> = {
  "i'm": ["i", "am"], "you're": ["you", "are"], "we're": ["we", "are"], "they're": ["they", "are"],
  "he's": ["he", "is"], "she's": ["she", "is"], "it's": ["it", "is"], "that's": ["that", "is"],
  "what's": ["what", "is"], "where's": ["where", "is"], "there's": ["there", "is"],
  "don't": ["do", "not"], "doesn't": ["does", "not"], "didn't": ["did", "not"],
  "can't": ["can", "not"], "cannot": ["can", "not"], "won't": ["will", "not"],
  "isn't": ["is", "not"], "aren't": ["are", "not"], "wasn't": ["was", "not"],
  "i'll": ["i", "will"], "you'll": ["you", "will"], "we'll": ["we", "will"],
  "i've": ["i", "have"], "let's": ["let", "us"], "i'd": ["i", "would"],
};

/** Lowercase words, without punctuation, contractions expanded, digits spelled out */
export function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[’`]/g, "'")
    .replace(/[^a-z0-9' -]/g, " ")
    .replace(/-/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((w) => {
      const word = w.replace(/^'+|'+$/g, "");
      if (CONTRACTIONS[word]) return CONTRACTIONS[word];
      if (NUMBER_WORDS[word]) return NUMBER_WORDS[word].split(" ");
      return word ? [word.replace(/'s$/, "")] : [];
    });
}

/** Words of the target as shown, paired with their normalised form */
function displayWords(target: string) {
  return target
    .replace(/\([^)]*\)/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((text) => ({ text, norm: normalizeWords(text) }))
    // separators like "/" are shown in the phrase but never spoken
    .filter((w) => w.norm.length > 0);
}

/** Longest common subsequence over normalised words: which target words were heard, in order */
function matchedIndexes(target: string[], heard: string[]) {
  const n = target.length;
  const m = heard.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = target[i] === heard[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const matched = new Set<number>();
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (target[i] === heard[j]) {
      matched.add(i);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return matched;
}

export function scorePronunciation(target: string, heard: string): PronunciationResult {
  const shown = displayWords(target);
  const flat: { word: string; shownIndex: number }[] = [];
  shown.forEach((w, shownIndex) => w.norm.forEach((word) => flat.push({ word, shownIndex })));

  const matched = matchedIndexes(
    flat.map((f) => f.word),
    normalizeWords(heard),
  );

  // a shown word counts as correct only if all its parts were heard
  const okByShown = shown.map((_, idx) => {
    const parts = flat.map((f, k) => ({ ...f, k })).filter((f) => f.shownIndex === idx);
    return parts.length > 0 && parts.every((p) => matched.has(p.k));
  });

  const words = shown.map((w, idx) => ({ text: w.text, status: (okByShown[idx] ? "correct" : "missed") as WordStatus }));
  const score = flat.length === 0 ? 0 : Math.round((matched.size / flat.length) * 100);
  return { words, score, heard };
}

/** Pick the recognizer alternative that matches the target best */
export function bestResult(target: string, alternatives: string[]): PronunciationResult {
  return alternatives
    .map((alt) => scorePronunciation(target, alt))
    .reduce((best, r) => (r.score > best.score ? r : best), scorePronunciation(target, alternatives[0] ?? ""));
}

/** Items that make sense to say aloud: not single letters like "A, a" */
export function isPronounceable(english: string) {
  return normalizeWords(english).some((w) => w.length > 1);
}
