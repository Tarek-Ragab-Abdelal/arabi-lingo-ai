import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Check, X } from "lucide-react";
import { allLessons } from "@/data/lessons";
import { Button } from "@/components/ui/button";
import { BackLink } from "@/components/PageIntro";
import { GradeMark } from "@/components/GradeMark";
import NotFound from "./NotFound";
import { percent, saveLessonScore, shuffledOptions } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { MixedText } from "@/components/MixedText";

const PASS_MARK = 70;

/** Text with Latin letters reads left to right inside its own box */
const hasLatin = (s: string) => /[A-Za-z]/.test(s);

const QuizPage = () => {
  const { lessonId } = useParams();
  const lessonIndex = allLessons.findIndex((l) => l.id === lessonId);
  const lesson = allLessons[lessonIndex];

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  if (!lesson || !lesson.quizzes?.length) {
    return <NotFound title="لا يوجد اختبار لهذا الدرس" />;
  }

  const quizzes = lesson.quizzes;
  const total = quizzes.length;
  const quiz = quizzes[current];
  const selected = answers[current];
  const correctCount = answers.filter((a, i) => a === quizzes[i]?.correctAnswer).length;
  const isLast = current === total - 1;

  const choose = (option: string) => {
    if (selected) return;
    const next = [...answers];
    next[current] = option;
    setAnswers(next);
  };

  const advance = () => {
    if (!isLast) {
      setCurrent(current + 1);
      return;
    }
    saveLessonScore(lesson.id, percent(correctCount, total));
    setFinished(true);
  };

  const restart = () => {
    setAnswers([]);
    setCurrent(0);
    setFinished(false);
  };

  if (finished) {
    const score = percent(correctCount, total);
    const passed = score >= PASS_MARK;
    const nextLesson = allLessons[lessonIndex + 1];

    return (
      <div className="container max-w-2xl">
        <div className="pt-8 sm:pt-10">
          <BackLink to={`/lesson/${lesson.id}`} label={lesson.titleAr} />
        </div>
        <section className="animate-enter rounded-2xl border bg-card p-6 sm:p-10">
          <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-muted-foreground">نتيجة اختبار {lesson.titleAr}</p>
              <h1 className="mt-1 text-[28px] leading-tight">{passed ? "أحسنت، أتقنت هذا الدرس" : "راجع الدرس وحاول مرة أخرى"}</h1>
              <p className="mt-3 text-ink-secondary">
                الإجابات الصحيحة: <span className="tabular">{correctCount}</span> من <span className="tabular">{total}</span>،
                أي <bdi dir="ltr" className="tabular">{score}%</bdi>. النجاح من <bdi dir="ltr" className="tabular">{PASS_MARK}%</bdi>.
              </p>
            </div>
            <GradeMark correct={correctCount} total={total} />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {passed && nextLesson ? (
              <>
                <Button asChild size="lg" className="h-12 px-6 text-base">
                  <Link to={`/lesson/${nextLesson.id}`}>الدرس التالي: {nextLesson.titleAr}</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-6 text-base" onClick={restart}>
                  أعد الاختبار
                </Button>
              </>
            ) : (
              <>
                <Button size="lg" className="h-12 px-6 text-base" onClick={restart}>
                  أعد الاختبار
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                  <Link to={`/lesson/${lesson.id}`}>راجع الدرس</Link>
                </Button>
              </>
            )}
          </div>
          <Link to="/lessons" className="mt-6 inline-block text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            كل الدروس
          </Link>
        </section>
      </div>
    );
  }

  const progressPct = ((current + (selected ? 1 : 0)) / total) * 100;

  return (
    <div className="container max-w-2xl">
      <div className="pt-8 sm:pt-10">
        <BackLink to={`/lesson/${lesson.id}`} label="العودة إلى الدرس" />
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm text-muted-foreground">اختبار {lesson.titleAr}</p>
          <p className="text-sm text-muted-foreground">
            السؤال <span className="tabular">{current + 1}</span> من <span className="tabular">{total}</span>
          </p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary" aria-hidden>
          <div className="h-full rounded-full bg-primary" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <section className="mt-8 rounded-2xl border bg-card p-6 sm:p-8" aria-live="polite">
        <h1 className="text-[22px] leading-snug sm:text-2xl">
          <MixedText text={quiz.questionAr} />
        </h1>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {shuffledOptions(`${lessonId}-${quiz.id}`, quiz.options).map((option) => {
            const isSelected = selected === option;
            const isCorrect = option === quiz.correctAnswer;
            const showCorrect = Boolean(selected) && isCorrect;
            const showWrong = isSelected && !isCorrect;

            return (
              <button
                key={option}
                type="button"
                onClick={() => choose(option)}
                disabled={Boolean(selected)}
                aria-pressed={isSelected}
                className={cn(
                  "flex min-h-14 items-center justify-between gap-3 rounded-xl border bg-background px-4 py-3 text-start text-[17px]",
                  "transition-colors duration-150 ease-out-soft",
                  !selected && "hover:border-primary/50 hover:bg-primary/[0.04] active:scale-[0.99]",
                  showCorrect && "border-success/50 bg-success/[0.06]",
                  showWrong && "border-pen/50 bg-pen/[0.06]",
                  selected && !isSelected && !isCorrect && "text-muted-foreground",
                )}
              >
                <span dir={hasLatin(option) ? "ltr" : "rtl"} lang={hasLatin(option) ? "en" : "ar"} className="min-w-0">
                  {option}
                </span>
                {showCorrect && <Check className="h-[18px] w-[18px] shrink-0 text-success" strokeWidth={1.5} />}
                {showWrong && <X className="h-[18px] w-[18px] shrink-0 text-pen" strokeWidth={1.5} />}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex min-h-12 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px]">
            {!selected && <span className="text-muted-foreground">اختر إجابة واحدة</span>}
            {selected && selected === quiz.correctAnswer && <span className="text-success">إجابة صحيحة</span>}
            {selected && selected !== quiz.correctAnswer && (
              <span className="text-pen">
                الإجابة الصحيحة: <MixedText text={quiz.correctAnswer} />
              </span>
            )}
          </p>
          {selected && (
            <Button size="lg" className="h-12 px-6 text-base" onClick={advance} autoFocus>
              {isLast ? "عرض النتيجة" : "السؤال التالي"}
            </Button>
          )}
        </div>
      </section>
    </div>
  );
};

export default QuizPage;
