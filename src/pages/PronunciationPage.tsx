import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { allLessons } from "@/data/lessons";
import { PageIntro } from "@/components/PageIntro";
import { AudioPlayer } from "@/components/AudioPlayer";
import { MicButton, PronunciationFeedback, usePronunciation } from "@/components/Pronunciation";
import { Button } from "@/components/ui/button";
import { isPronounceable } from "@/lib/pronunciation";
import { isRecognitionSupported, recognitionErrorText } from "@/hooks/useSpeechRecognition";
import { readLessonProgress } from "@/lib/progress";

const practiceLessons = allLessons
  .map((lesson) => ({ lesson, items: lesson.items.filter((i) => isPronounceable(i.english)) }))
  .filter((l) => l.items.length > 0);

/** Start where the learner last finished a quiz, otherwise the greetings lesson */
function defaultLessonId() {
  const last = readLessonProgress()
    .filter((p) => practiceLessons.some((l) => l.lesson.id === p.lessonId))
    .sort((a, b) => b.lastAccessed.localeCompare(a.lastAccessed))[0];
  return last?.lessonId ?? practiceLessons.find((l) => l.lesson.id === "greetings")?.lesson.id ?? practiceLessons[0].lesson.id;
}

const Card = ({ english, arabic, transliteration }: { english: string; arabic: string; transliteration?: string }) => {
  const p = usePronunciation(english);

  return (
    <div className="flex flex-col items-center px-5 py-10 text-center sm:px-10 sm:py-14">
      <p dir="ltr" lang="en" className="text-[32px] font-medium leading-tight text-primary sm:text-5xl">
        {english}
      </p>
      {transliteration && (
        <p dir="ltr" lang="en" className="mt-3 text-muted-foreground">
          /{transliteration}/
        </p>
      )}
      <div aria-hidden className="mx-auto mt-5 h-px w-10 bg-pen/50" />
      <p className="mt-5 text-xl text-ink-secondary">{arabic}</p>

      <div className="mt-10 flex items-center gap-6">
        <AudioPlayer text={english} id={`practice-${english}`} className="h-12 w-12 rounded-full" />
        <MicButton listening={p.listening} onClick={p.check} label={`انطق: ${english}`} size="lg" />
        <span className="h-12 w-12" aria-hidden />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{p.listening ? "اضغط مرة أخرى للتوقف" : "استمع، ثم اضغط الميكروفون وانطق"}</p>

      <div className="mt-8 w-full max-w-xl text-start">
        <PronunciationFeedback result={p.result} error={p.error} listening={p.listening} size="lg" />
      </div>
    </div>
  );
};

const PronunciationPage = () => {
  const [params, setParams] = useSearchParams();
  const lessonId = params.get("lesson") ?? defaultLessonId();
  const entry = practiceLessons.find((l) => l.lesson.id === lessonId) ?? practiceLessons[0];
  const [index, setIndex] = useState(0);
  const supported = useMemo(() => isRecognitionSupported(), []);

  useEffect(() => setIndex(0), [entry.lesson.id]);

  const item = entry.items[Math.min(index, entry.items.length - 1)];
  const total = entry.items.length;

  return (
    <div className="container max-w-3xl">
      <PageIntro
        title="النطق"
        description="استمع إلى العبارة ثم انطقها. يصحّح التطبيق نطقك كلمةً كلمة، ويضع خطاً أحمر تحت ما يحتاج إلى إعادة."
      />

      {!supported && (
        <p className="mb-6 rounded-xl border border-pen/30 bg-pen/[0.04] px-4 py-3 text-[15px] text-foreground">
          {recognitionErrorText.unsupported} ما زال بإمكانك الاستماع إلى النطق هنا.
        </p>
      )}

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor="practice-lesson" className="text-sm text-muted-foreground">
          الدرس
        </label>
        <select
          id="practice-lesson"
          value={entry.lesson.id}
          onChange={(e) => setParams({ lesson: e.target.value }, { replace: true })}
          className="h-11 rounded-lg border bg-card px-3 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-80"
        >
          {practiceLessons.map(({ lesson }) => (
            <option key={lesson.id} value={lesson.id}>
              {allLessons.indexOf(lesson) + 1}. {lesson.titleAr}
            </option>
          ))}
        </select>
      </div>

      <section aria-label="تمرين النطق" className="overflow-hidden rounded-2xl border bg-card">
        <div className="flex items-center justify-between border-b border-rule px-4 py-3 text-[13px] text-muted-foreground sm:px-6">
          <span>{entry.lesson.titleAr}</span>
          <span>
            <span className="tabular">{index + 1}</span> من <span className="tabular">{total}</span>
          </span>
        </div>

        {/* keyed so each phrase starts with a clean result */}
        <Card key={`${entry.lesson.id}-${index}`} english={item.english} arabic={item.arabic} transliteration={item.transliteration} />

        <div className="flex items-center justify-between border-t border-rule px-4 py-3 sm:px-6">
          <Button variant="ghost" onClick={() => setIndex(index - 1)} disabled={index === 0} className="h-10">
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            السابق
          </Button>
          <Button variant="ghost" onClick={() => setIndex(index + 1)} disabled={index >= total - 1} className="h-10">
            التالي
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          </Button>
        </div>
      </section>

      <p className="mt-6 text-[13px] leading-6 text-muted-foreground">
        يستخدم التطبيق خدمة التعرف على الكلام المدمجة في متصفحك، ولا يحفظ أي تسجيل. في Chrome وEdge يُرسل الصوت إلى خدمة الشركة
        المصنّعة للمتصفح لتحويله إلى نص.
      </p>
    </div>
  );
};

export default PronunciationPage;
