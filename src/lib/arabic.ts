/**
 * Arabic counted nouns: 3 to 10 take the plural, 11 and up the singular
 * in the accusative. 1 and 2 have their own forms.
 * count(16, { one: "درس", two: "درسان", few: "دروس", many: "درساً" }) → "16 درساً"
 */
export function count(n: number, forms: { one: string; two: string; few: string; many: string }) {
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  const mod = n % 100;
  if (mod >= 3 && mod <= 10) return `${n} ${forms.few}`;
  return `${n} ${forms.many}`;
}

export const lessonsWord = { one: "درس واحد", two: "درسان", few: "دروس", many: "درساً" };
export const textsWord = { one: "نص واحد", two: "نصان", few: "نصوص", many: "نصاً" };
export const questionsWord = { one: "سؤال واحد", two: "سؤالان", few: "أسئلة", many: "سؤالاً" };
export const wordsWord = { one: "كلمة واحدة", two: "كلمتان", few: "كلمات", many: "كلمة" };
export const levelsWord = { one: "مستوى واحد", two: "مستويان", few: "مستويات", many: "مستوى" };
export const phrasesWord = { one: "عبارة واحدة", two: "عبارتان", few: "عبارات", many: "عبارة" };

/** "10 عبارات" for a lesson made mostly of phrases, "26 كلمة" for single words */
export function itemsLabel(items: { english: string }[]) {
  const phrases = items.filter((i) => i.english.trim().includes(" ")).length;
  return count(items.length, phrases > items.length / 2 ? phrasesWord : wordsWord);
}
