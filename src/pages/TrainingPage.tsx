import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { allTrainingParagraphs, trainingByLevel } from "@/data/training";
import { levelTone, trainingCategories, trainingLevels } from "@/data/levels";
import { cn } from "@/lib/utils";
import { ProgressTracker } from "@/components/ProgressTracker";
import { PageIntro } from "@/components/PageIntro";
import { TrainingProgress } from "@/types/lesson";
import { averageScore, readTrainingProgress } from "@/lib/progress";
import { count, questionsWord, textsWord } from "@/lib/arabic";

const TrainingPage = () => {
  const [progress, setProgress] = useState<TrainingProgress[]>([]);

  useEffect(() => {
    setProgress(readTrainingProgress());
  }, []);

  const ids = new Set(allTrainingParagraphs.map((p) => p.id));
  const done = progress.filter((p) => p.completed && ids.has(p.paragraphId));

  return (
    <div className="container">
      <PageIntro
        title="التدريب"
        description={`${count(allTrainingParagraphs.length, textsWord)} بالإنجليزية، من جولة في السوق إلى بدء مشروع صغير. اقرأ النص أو استمع إليه، ثم أجب عن أسئلة الفهم.`}
      />

      <ProgressTracker completed={done.length} total={allTrainingParagraphs.length} averageScore={averageScore(done)} unitLabel="نصوص" />

      {(Object.entries(trainingByLevel) as [string, typeof allTrainingParagraphs][]).map(([level, paragraphs]) => {
        if (paragraphs.length === 0) return null;
        const levelDone = paragraphs.filter((p) => done.some((d) => d.paragraphId === p.id)).length;

        return (
          <section key={level} className="mt-12 sm:mt-14" aria-labelledby={`t-level-${level}`}>
            <div className="mb-5 flex items-end justify-between gap-4 border-b pb-3">
              <div className="flex items-stretch gap-3">
                <span aria-hidden className={cn("w-1 shrink-0 rounded-full", levelTone[Number(level)]?.bar)} />
                <div>
                  <p className={cn("text-[13px]", levelTone[Number(level)]?.text)}>
                    المستوى <span className="tabular">{level}</span>
                  </p>
                  <h2 id={`t-level-${level}`} className="text-xl">
                    {trainingLevels[Number(level)]}
                  </h2>
                </div>
              </div>
              <p className="shrink-0 text-sm text-muted-foreground">
                <span className="tabular">{levelDone}</span> من <span className="tabular">{paragraphs.length}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {paragraphs.map((paragraph) => {
                const p = done.find((d) => d.paragraphId === paragraph.id);
                return (
                  <Link
                    key={paragraph.id}
                    to={`/training/${paragraph.id}`}
                    className="relative flex h-full flex-col rounded-xl border bg-card p-5 transition-colors duration-150 ease-out-soft hover:border-foreground/20"
                  >
                    <span aria-hidden className={cn("absolute -top-px start-5 h-1 w-10 rounded-b-full", levelTone[Number(level)]?.bar)} />
                    <div className="flex items-center justify-between gap-4 text-[13px] text-muted-foreground">
                      <span>{trainingCategories[paragraph.category]}</span>
                      {p ? (
                        <span className="inline-flex items-center gap-1.5 text-success">
                          <Check className="h-4 w-4" strokeWidth={1.5} />
                          <bdi dir="ltr" className="tabular">
                            {Math.min(100, Math.round(p.quizScore ?? 0))}%
                          </bdi>
                        </span>
                      ) : (
                        <span>{count(paragraph.quizzes.length, questionsWord)}</span>
                      )}
                    </div>
                    <h3 className="mt-4 text-lg leading-snug">{paragraph.titleAr}</h3>
                    <p dir="ltr" lang="en" className="mt-0.5 text-right text-sm text-muted-foreground">
                      {paragraph.titleEn}
                    </p>
                    {/* the opening of the passage, in English, cut by line clamp rather than by characters */}
                    <p dir="ltr" lang="en" className="mt-3 line-clamp-2 text-left text-[15px] leading-7 text-ink-secondary">
                      {paragraph.englishText}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      <p className="mt-12 text-sm text-muted-foreground">نصوص جديدة تُضاف إلى هذه القائمة مع الوقت.</p>
    </div>
  );
};

export default TrainingPage;
