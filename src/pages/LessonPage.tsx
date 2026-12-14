import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { allLessons } from "@/data/lessons";
import { Button } from "@/components/ui/button";
import { AudioPlayer } from "@/components/AudioPlayer";
import { WordPair } from "@/components/WordPair";
import { PageIntro } from "@/components/PageIntro";
import NotFound from "./NotFound";
import { LessonItem } from "@/types/lesson";
import { MicButton, PronunciationFeedback, usePronunciation } from "@/components/Pronunciation";
import { isPronounceable } from "@/lib/pronunciation";
import { readLessonProgress } from "@/lib/progress";
import { count, itemsLabel, questionsWord } from "@/lib/arabic";
import { MixedText } from "@/components/MixedText";

/** One notebook line: the pair, listen, say it, and the correction under it */
const LessonItemRow = ({ item, index }: { item: LessonItem; index: number }) => {
  const canSay = isPronounceable(item.english);
  const p = usePronunciation(item.english);
  const showFeedback = p.listening || p.error || p.result;

  return (
    <li className="border-b border-rule px-4 py-4 last:border-b-0 sm:px-6 sm:py-5">
      <div className="flex items-start gap-3 sm:gap-4">
        <span className="tabular w-6 shrink-0 pt-1 text-sm text-muted-foreground">{index + 1}</span>
        <WordPair english={item.english} arabic={item.arabic} transliteration={item.transliteration} size="lg" className="flex-1" />
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <AudioPlayer text={item.english} id={`word-${index}`} />
          {canSay && p.supported && (
            <MicButton listening={p.listening} onClick={p.check} label={`انطق: ${item.english}`} />
          )}
        </div>
      </div>

      {showFeedback && (
        <div className="mt-3 flex gap-3 sm:gap-4">
          <span className="w-6 shrink-0" aria-hidden />
          <PronunciationFeedback result={p.result} error={p.error} listening={p.listening} className="flex-1" />
        </div>
      )}

      {item.exampleSentence && (
        <div className="mt-4 flex items-start gap-3 sm:gap-4">
          <span className="w-6 shrink-0" aria-hidden />
          <div className="flex-1 rounded-lg bg-background px-4 py-3">
            <p className="mb-2 text-[13px] text-muted-foreground">مثال</p>
            <WordPair english={item.exampleSentence.en} arabic={item.exampleSentence.ar} size="sm" />
          </div>
          <AudioPlayer text={item.exampleSentence.en} id={`example-${index}`} />
        </div>
      )}
    </li>
  );
};

const LessonPage = () => {
  const { lessonId } = useParams();
  const lessonIndex = allLessons.findIndex((l) => l.id === lessonId);
  const lesson = allLessons[lessonIndex];

  if (!lesson) {
    return <NotFound title="لم نجد هذا الدرس" />;
  }

  const next = allLessons[lessonIndex + 1];
  const lastScore = readLessonProgress().find((p) => p.lessonId === lesson.id)?.quizScore;
  const quizCount = lesson.quizzes?.length ?? 0;

  return (
    <div className="container max-w-3xl">
      <PageIntro
        back={{ to: "/lessons", label: "كل الدروس" }}
        meta={
          <>
            الدرس <span className="tabular">{lessonIndex + 1}</span> من <span className="tabular">{allLessons.length}</span>
            <span className="mx-2 text-border">|</span>
            {lesson.category}
          </>
        }
        title={lesson.titleAr}
        description={<MixedText text={lesson.descriptionAr} />}
        titleEn={lesson.titleEn}
      />

      {/* The notebook page */}
      <section aria-label="كلمات الدرس" className="overflow-hidden rounded-2xl border bg-card">
        <div className="flex items-center justify-between border-b border-rule px-4 py-3 text-[13px] text-muted-foreground sm:px-6">
          <span>{itemsLabel(lesson.items)}</span>
          <span className="hidden sm:inline">استمع إلى الكلمة، ثم انطقها ليصحّحك التطبيق</span>
        </div>
        <ol>
          {lesson.items.map((item, index) => (
            <LessonItemRow key={`${item.english}-${index}`} item={item} index={index} />
          ))}
        </ol>
      </section>

      {quizCount > 0 && (
        <section className="mt-8 flex flex-col gap-5 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl">اختبر نفسك</h2>
            <p className="mt-1 text-ink-secondary">
              {count(quizCount, questionsWord)} عن كلمات هذا الدرس، وتُحفظ نتيجتك على جهازك.
            </p>
            {typeof lastScore === "number" && (
              <p className="mt-1 text-sm text-muted-foreground">
                آخر نتيجة: <bdi dir="ltr" className="tabular">{Math.min(100, Math.round(lastScore))}%</bdi>
              </p>
            )}
          </div>
          <Button asChild size="lg" className="h-12 shrink-0 px-6 text-base">
            <Link to={`/quiz/${lesson.id}`}>{typeof lastScore === "number" ? "أعد الاختبار" : "ابدأ الاختبار"}</Link>
          </Button>
        </section>
      )}

      {next && (
        <Link
          to={`/lesson/${next.id}`}
          className="group mt-4 flex items-center justify-between gap-4 rounded-xl px-2 py-3 text-[15px] text-ink-secondary transition-colors duration-150 hover:text-foreground"
        >
          <span>
            الدرس التالي: <span className="text-foreground">{next.titleAr}</span>
          </span>
          <ArrowLeft className="h-4 w-4 text-muted-foreground transition-transform duration-150 ease-out-soft group-hover:-translate-x-0.5" strokeWidth={1.5} />
        </Link>
      )}
    </div>
  );
};

export default LessonPage;
