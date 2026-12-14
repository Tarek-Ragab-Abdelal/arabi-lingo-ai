import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check, Eye, EyeOff, Square, Volume2, X } from "lucide-react";
import { allTrainingParagraphs } from "@/data/training";
import { trainingCategories, trainingLevels } from "@/data/levels";
import { Button } from "@/components/ui/button";
import { BackLink, PageIntro } from "@/components/PageIntro";
import { GradeMark } from "@/components/GradeMark";
import NotFound from "./NotFound";
import { useSpeech } from "@/hooks/useSpeech";
import { percent, saveTrainingScore, shuffledOptions } from "@/lib/progress";
import { count, questionsWord } from "@/lib/arabic";
import { cn } from "@/lib/utils";
import { MixedText } from "@/components/MixedText";

type Mode = "read" | "quiz" | "results";

const TrainingExercisePage = () => {
  const { paragraphId } = useParams<{ paragraphId: string }>();
  const paragraph = allTrainingParagraphs.find((p) => p.id === paragraphId);

  const [mode, setMode] = useState<Mode>("read");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showArabic, setShowArabic] = useState(true);
  const { speak, stop, speakingKey } = useSpeech();

  if (!paragraph) {
    return <NotFound title="لم نجد هذا النص" />;
  }

  const quizzes = paragraph.quizzes;
  const total = quizzes.length;
  const correctCount = quizzes.filter((q, i) => q.correctAnswer === answers[i]).length;
  const passageKey = `passage-${paragraph.id}`;
  const isReading = speakingKey === passageKey;

  const finish = () => {
    stop();
    saveTrainingScore(paragraph.id, percent(correctCount, total));
    setMode("results");
    window.scrollTo(0, 0);
  };

  const restart = () => {
    setAnswers([]);
    setCurrent(0);
    setMode("read");
  };

  const meta = (
    <>
      المستوى {trainingLevels[paragraph.level]}
      <span className="mx-2 text-border">|</span>
      {trainingCategories[paragraph.category]}
    </>
  );

  if (mode === "results") {
    const score = percent(correctCount, total);
    return (
      <div className="container max-w-3xl">
        <div className="pt-8 sm:pt-10">
          <BackLink to="/training" label="كل النصوص" />
        </div>
        <section className="animate-enter rounded-2xl border bg-card p-6 sm:p-10">
          <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-muted-foreground">نتيجة {paragraph.titleAr}</p>
              <h1 className="mt-1 text-[28px] leading-tight">
                {score >= 80 ? "فهمت النص جيداً" : score >= 60 ? "فهمت معظم النص" : "اقرأ النص مرة أخرى"}
              </h1>
              <p className="mt-3 text-ink-secondary">
                الإجابات الصحيحة: <span className="tabular">{correctCount}</span> من <span className="tabular">{total}</span>،
                أي <bdi dir="ltr" className="tabular">{score}%</bdi>.
              </p>
            </div>
            <GradeMark correct={correctCount} total={total} />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="h-12 px-6 text-base" onClick={restart}>
              اقرأ النص وأعد الأسئلة
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
              <Link to="/training">كل النصوص</Link>
            </Button>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="review-title">
          <h2 id="review-title" className="text-xl">
            مراجعة الإجابات
          </h2>
          <ol className="mt-4 divide-y rounded-2xl border bg-card">
            {quizzes.map((quiz, index) => {
              const userAnswer = answers[index];
              const isCorrect = userAnswer === quiz.correctAnswer;
              return (
                <li key={quiz.id} className="flex gap-4 p-5 sm:p-6">
                  {isCorrect ? (
                    <Check className="mt-1 h-[18px] w-[18px] shrink-0 text-success" strokeWidth={1.5} aria-label="صحيحة" />
                  ) : (
                    <X className="mt-1 h-[18px] w-[18px] shrink-0 text-pen" strokeWidth={1.5} aria-label="خاطئة" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">
                      <MixedText text={quiz.questionAr} />
                    </p>
                    <p dir="ltr" lang="en" className="text-right text-sm text-muted-foreground">
                      {quiz.questionEn}
                    </p>
                    <dl className="mt-3 space-y-1 text-[15px]">
                      <div className="flex gap-2">
                        <dt className="text-muted-foreground">إجابتك:</dt>
                        <dd className={isCorrect ? "text-success" : "text-pen"}>
                          <bdi>{userAnswer ?? "لم تُجب"}</bdi>
                        </dd>
                      </div>
                      {!isCorrect && (
                        <div className="flex gap-2">
                          <dt className="text-muted-foreground">الصحيحة:</dt>
                          <dd>
                            <bdi>{quiz.correctAnswer}</bdi>
                          </dd>
                        </div>
                      )}
                    </dl>
                    {quiz.explanation && (
                      <p className="mt-3 text-sm text-ink-secondary">
                        <MixedText text={quiz.explanation} />
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    );
  }

  if (mode === "quiz") {
    const quiz = quizzes[current];
    const selected = answers[current];
    const isLast = current === total - 1;
    const progressPct = ((current + 1) / total) * 100;

    return (
      <div className="container max-w-2xl">
        <div className="pt-8 sm:pt-10">
          <button
            type="button"
            onClick={() => setMode("read")}
            className="-ms-2 mb-6 inline-flex h-9 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground transition-colors duration-150 hover:bg-secondary hover:text-foreground"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            العودة إلى النص
          </button>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-sm text-muted-foreground">أسئلة {paragraph.titleAr}</p>
            <p className="text-sm text-muted-foreground">
              السؤال <span className="tabular">{current + 1}</span> من <span className="tabular">{total}</span>
            </p>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary" aria-hidden>
            <div className="h-full rounded-full bg-primary" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <section className="mt-8 rounded-2xl border bg-card p-6 sm:p-8">
          <h1 className="text-[22px] leading-snug sm:text-2xl">
            <MixedText text={quiz.questionAr} />
          </h1>
          <p dir="ltr" lang="en" className="mt-1 text-right text-muted-foreground">
            {quiz.questionEn}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="الإجابات">
            {shuffledOptions(`${paragraphId}-${quiz.id}`, quiz.options).map((option) => {
              const isSelected = selected === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    const next = [...answers];
                    next[current] = option;
                    setAnswers(next);
                  }}
                  className={cn(
                    "flex min-h-14 items-center justify-between gap-3 rounded-xl border bg-background px-4 py-3 text-[17px]",
                    "transition-colors duration-150 ease-out-soft active:scale-[0.99]",
                    isSelected ? "border-primary bg-primary/[0.06] text-primary" : "hover:border-primary/50 hover:bg-primary/[0.04]",
                  )}
                >
                  <span dir="ltr" lang="en" className="min-w-0">
                    {option}
                  </span>
                  {isSelected && <Check className="h-[18px] w-[18px] shrink-0" strokeWidth={1.5} />}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex gap-3">
            <Button size="lg" className="h-12 flex-1 px-6 text-base sm:flex-none" disabled={!selected} onClick={() => (isLast ? finish() : setCurrent(current + 1))}>
              {isLast ? "عرض النتيجة" : "السؤال التالي"}
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-6 text-base" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
              السابق
            </Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="container max-w-5xl">
      <PageIntro back={{ to: "/training", label: "كل النصوص" }} meta={meta} title={paragraph.titleAr} titleEn={paragraph.titleEn} />

      <section aria-label="النص" className="overflow-hidden rounded-2xl border bg-card">
        <div className="flex flex-wrap items-center gap-2 border-b border-rule px-4 py-3 sm:px-6">
          <Button
            variant={isReading ? "secondary" : "default"}
            onClick={() => (isReading ? stop() : speak(passageKey, paragraph.englishText, { rate: 0.85 }))}
            className="h-10"
          >
            {isReading ? <Square className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} /> : <Volume2 className="h-[18px] w-[18px]" strokeWidth={1.5} />}
            {isReading ? "إيقاف" : "استمع إلى النص"}
          </Button>
          <Button variant="ghost" onClick={() => setShowArabic(!showArabic)} className="h-10 text-ink-secondary" aria-pressed={showArabic}>
            {showArabic ? <EyeOff className="h-[18px] w-[18px]" strokeWidth={1.5} /> : <Eye className="h-[18px] w-[18px]" strokeWidth={1.5} />}
            {showArabic ? "إخفاء الترجمة" : "إظهار الترجمة"}
          </Button>
        </div>

        <div className={cn("grid gap-6 p-5 sm:p-8", showArabic && "lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] lg:gap-8")}>
          {showArabic && (
            <>
              <div className="lg:order-1">
                <p className="mb-2 text-[13px] text-muted-foreground">الترجمة</p>
                <p className="text-[17px] leading-[1.9] text-ink-secondary">{paragraph.arabicTranslation}</p>
              </div>
              <span aria-hidden className="hidden w-px bg-pen/50 lg:order-2 lg:block" />
            </>
          )}
          <div className={cn("order-first lg:order-3", !showArabic && "max-w-2xl")}>
            <p className="mb-2 text-[13px] text-muted-foreground">النص</p>
            <p dir="ltr" lang="en" className="text-left text-[19px] leading-[1.75] text-foreground">
              {paragraph.englishText}
            </p>
          </div>
        </div>

        {paragraph.transliteration && (
          <details className="group border-t border-rule px-5 py-4 sm:px-8">
            <summary className="cursor-pointer select-none text-sm text-muted-foreground transition-colors hover:text-foreground">
              طريقة النطق بحروف لاتينية
            </summary>
            <p dir="ltr" lang="en" className="mt-3 text-left text-[15px] leading-7 text-ink-secondary">
              {paragraph.transliteration}
            </p>
          </details>
        )}
      </section>

      <section className="mt-8 flex flex-col gap-5 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl">أسئلة الفهم</h2>
          <p className="mt-1 text-ink-secondary">{count(total, questionsWord)} عن هذا النص، بالعربية والإنجليزية.</p>
        </div>
        <Button
          size="lg"
          className="h-12 shrink-0 px-6 text-base"
          onClick={() => {
            stop();
            setMode("quiz");
            window.scrollTo(0, 0);
          }}
        >
          ابدأ الأسئلة
        </Button>
      </section>
    </div>
  );
};

export default TrainingExercisePage;
