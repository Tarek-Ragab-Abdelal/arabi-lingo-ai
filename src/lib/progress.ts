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
