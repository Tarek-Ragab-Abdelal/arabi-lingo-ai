import { useEffect, useState } from "react";
import { allLessons } from "@/data/lessons";
import { lessonLevels, levelTone } from "@/data/levels";
import { cn } from "@/lib/utils";
import { LessonCard } from "@/components/LessonCard";
import { ProgressTracker } from "@/components/ProgressTracker";
import { PageIntro } from "@/components/PageIntro";
import { UserProgress } from "@/types/lesson";
import { averageScore, readLessonProgress } from "@/lib/progress";
import { count, lessonsWord, levelsWord } from "@/lib/arabic";

const levels = [...new Set(allLessons.map((l) => l.level))].sort((a, b) => a - b);

const LessonsPage = () => {
  const [progress, setProgress] = useState<UserProgress[]>([]);

  useEffect(() => {
    setProgress(readLessonProgress());
  }, []);

  const lessonIds = new Set(allLessons.map((l) => l.id));
  const done = progress.filter((p) => p.completed && lessonIds.has(p.lessonId));

  return (
    <div className="container">
      <PageIntro
        title="الدروس"
        description={`${count(allLessons.length, lessonsWord)} في ${count(levels.length, levelsWord)}، مرتبة بالترتيب الذي تُدرَّس به. كل درس ينتهي باختبار قصير.`}
      />

      <ProgressTracker completed={done.length} total={allLessons.length} averageScore={averageScore(done)} unitLabel="درساً" />

      {levels.map((level) => {
        const lessons = allLessons.filter((l) => l.level === level);
        const cfg = lessonLevels[level];
        const levelDone = lessons.filter((l) => done.some((p) => p.lessonId === l.id)).length;

        return (
          <section key={level} className="mt-12 sm:mt-14" aria-labelledby={`level-${level}`}>
            <div className="mb-5 flex items-end justify-between gap-4 border-b pb-3">
              <div className="flex items-stretch gap-3">
                <span aria-hidden className={cn("w-1 shrink-0 rounded-full", levelTone[level]?.bar)} />
                <div>
                <p className={cn("text-[13px]", levelTone[level]?.text)}>
                  المستوى <span className="tabular">{level}</span>
                </p>
                <h2 id={`level-${level}`} className="text-xl">
                  {cfg?.title}
                </h2>
                {cfg?.desc && <p className="mt-1 text-sm text-ink-secondary">{cfg.desc}</p>}
                </div>
              </div>
              <p className="shrink-0 text-sm text-muted-foreground">
                <span className="tabular">{levelDone}</span> من <span className="tabular">{lessons.length}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {lessons.map((lesson) => {
                const p = done.find((d) => d.lessonId === lesson.id);
                return (
                  <LessonCard
                    key={lesson.id}
                    id={lesson.id}
                    index={allLessons.indexOf(lesson) + 1}
                    titleAr={lesson.titleAr}
                    titleEn={lesson.titleEn}
                    category={lesson.category}
                    descriptionAr={lesson.descriptionAr}
                    items={lesson.items}
                    level={lesson.level}
                    completed={Boolean(p)}
                    score={p?.quizScore}
                  />
                );
              })}
            </div>
          </section>
        );
      })}

      <p className="mt-12 text-sm text-muted-foreground">دروس جديدة تُضاف إلى هذه القائمة مع الوقت.</p>
    </div>
  );
};

export default LessonsPage;
