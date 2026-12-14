import { TrainingProgress, UserProgress } from "@/types/lesson";

const LESSONS_KEY = "lesson-progress";
const TRAINING_KEY = "training-progress";

function read<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const readLessonProgress = () => read<UserProgress>(LESSONS_KEY);
export const readTrainingProgress = () => read<TrainingProgress>(TRAINING_KEY);

export function saveLessonScore(lessonId: string, quizScore: number) {
  const rest = readLessonProgress().filter((p) => p.lessonId !== lessonId);
  const entry: UserProgress = { lessonId, completed: true, quizScore, lastAccessed: new Date().toISOString() };
  localStorage.setItem(LESSONS_KEY, JSON.stringify([...rest, entry]));
}

export function saveTrainingScore(paragraphId: string, quizScore: number) {
  const rest = readTrainingProgress().filter((p) => p.paragraphId !== paragraphId);
  const entry: TrainingProgress = { paragraphId, completed: true, quizScore, lastAccessed: new Date().toISOString() };
  localStorage.setItem(TRAINING_KEY, JSON.stringify([...rest, entry]));
}

/** Rounded percentage, never above 100 */
export function percent(correct: number, total: number) {
  if (total <= 0) return 0;
  return Math.min(100, Math.round((correct / total) * 100));
}

export function averageScore(entries: { quizScore?: number }[]) {
  const scored = entries.filter((e) => typeof e.quizScore === "number");
  if (scored.length === 0) return null;
  return Math.round(scored.reduce((sum, e) => sum + (e.quizScore ?? 0), 0) / scored.length);
}

/**
 * Options in a stable shuffled order: the same question always shows the
 * same order, but the right answer is not always in the first slot.
 */
export function shuffledOptions(seed: string, options: string[]) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const out = [...options];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
