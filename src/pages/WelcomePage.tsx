import { Link } from "react-router-dom";
import { ArrowLeft, Languages, Mic, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AudioPlayer } from "@/components/AudioPlayer";
import { WordPair } from "@/components/WordPair";
import { allLessons, greetingsLesson } from "@/data/lessons";
import { allTrainingParagraphs } from "@/data/training";
import { lessonLevels } from "@/data/levels";
import { count, itemsLabel, lessonsWord, levelsWord, questionsWord, textsWord } from "@/lib/arabic";

const lessonCount = allLessons.length;
const levelCount = new Set(allLessons.map((l) => l.level)).size;
const textCount = allTrainingParagraphs.length;

/** The hero preview is the real greetings lesson, and its play buttons work */
const previewWords = ["Hello", "How are you?", "Nice to meet you", "Thank you"]
  .map((en) => greetingsLesson.items.find((i) => i.english === en))
  .filter((i): i is NonNullable<typeof i> => Boolean(i));
const previewIndex = allLessons.findIndex((l) => l.id === greetingsLesson.id) + 1;

const NotebookPreview = () => (
  <div className="relative mx-auto w-full max-w-[520px]">
    {/* a second sheet underneath, so it reads as a notebook */}
    <div aria-hidden className="absolute inset-x-3 -bottom-3 top-3 rounded-2xl border bg-secondary" />
    <figure className="relative overflow-hidden rounded-2xl border bg-card shadow-[0_8px_24px_rgba(31,27,22,0.06)]">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-rule px-5 py-4 sm:px-6">
        <div>
          <p className="text-[13px] text-muted-foreground">
            الدرس <span className="tabular">{previewIndex}</span> من <span className="tabular">{lessonCount}</span>
          </p>
          <p className="text-lg font-medium">{greetingsLesson.titleAr}</p>
        </div>
        <p dir="ltr" lang="en" className="text-sm text-muted-foreground">
          {greetingsLesson.titleEn}
        </p>
      </figcaption>
      <ul>
        {previewWords.map((item) => (
          <li key={item.english} className="flex items-center gap-4 border-b border-rule px-5 py-3.5 last:border-b-0 sm:px-6">
            <WordPair english={item.english} arabic={item.arabic} transliteration={item.transliteration} className="flex-1" />
            <AudioPlayer text={item.english} id={`hero-${item.english}`} />
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-rule bg-background/60 px-5 py-3 text-[13px] text-muted-foreground sm:px-6">
        <span>{itemsLabel(greetingsLesson.items)}</span>
        <span>اختبار من {count(greetingsLesson.quizzes?.length ?? 0, questionsWord)}</span>
      </div>
    </figure>
  </div>
);

const features = [
  {
    icon: Languages,
    title: "الترجمة بجانب كل كلمة",
    desc: "الكلمة الإنجليزية وترجمتها في سطر واحد، مع طريقة نطقها بحروف لاتينية، ومثال في جملة حين يلزم.",
  },
  {
    icon: Mic,
    title: "استمع ثم انطق",
    desc: "كل كلمة وكل نص يُقرأ بصوت المتصفح بلهجة أمريكية هادئة. انطق العبارة بعدها، ويضع التطبيق خطاً أحمر تحت الكلمات التي تحتاج إلى إعادة.",
  },
  {
    icon: HardDrive,
    title: "تقدمك على جهازك",
    desc: "نتيجة كل اختبار تُحفظ في متصفحك. لا حساب ولا تسجيل دخول ولا بيانات تخرج من جهازك.",
  },
];

const WelcomePage = () => {
  const levelNames = Object.entries(lessonLevels)
    .filter(([level]) => allLessons.some((l) => l.level === Number(level)))
    .map(([, cfg]) => cfg.title);
  const sampleTexts = allTrainingParagraphs.slice(0, 3);

  return (
    <div className="container">
      {/* Hero */}
      <section className="grid items-center gap-12 py-12 sm:py-16 lg:min-h-[calc(100svh-4rem-4rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16 lg:py-20">
        <div className="animate-enter">
          <h1 className="max-w-2xl text-[34px] leading-[1.35] sm:text-5xl sm:leading-[1.3]">
            كورس إنجليزي للناطقين بالعربية، من الحروف إلى الاجتماعات
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-[1.8] text-ink-secondary">
            {count(lessonCount, lessonsWord)} تسمع فيها نطق كل كلمة وتنطقها ليصحّحك التطبيق، و{count(textCount, textsWord)}{" "}
            قراءة متدرجة بأسئلة فهم. مجاني ويعمل في المتصفح.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <Link to="/lessons">ابدأ الدروس</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 bg-card px-6 text-base">
              <Link to="/training">نصوص التدريب</Link>
            </Button>
          </div>
        </div>
        <div className="animate-enter [animation-delay:60ms]">
          <NotebookPreview />
        </div>
      </section>

      {/* Two ways to learn */}
      <section className="border-t py-16 sm:py-20" aria-labelledby="paths-title">
        <h2 id="paths-title" className="text-2xl sm:text-[28px]">
          طريقتان للتعلم
        </h2>
        <p className="mt-2 max-w-xl text-ink-secondary">ابدأ بالدروس لتبني مفرداتك، ثم انتقل إلى النصوص لتقرأ وتفهم جملاً كاملة.</p>

        <div className="mt-8 grid gap-4 lg:grid-cols-[3fr_2fr]">
          <Link
            to="/lessons"
            className="group flex flex-col rounded-2xl border bg-card p-6 transition-colors duration-150 ease-out-soft hover:border-foreground/20 sm:p-8"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl">الدروس</h3>
              <span className="text-sm text-muted-foreground">
                {count(lessonCount, lessonsWord)} في {count(levelCount, levelsWord)}
              </span>
            </div>
            <p className="mt-3 text-ink-secondary">
              كل درس قائمة كلمات أو عبارات مع ترجمتها ونطقها، وفي آخره اختبار قصير يحفظ نتيجتك.
            </p>
            <ol className="mt-6 grid gap-x-6 gap-y-2 text-[15px] sm:grid-cols-2">
              {levelNames.map((title, i) => (
                <li key={title} className="flex items-baseline gap-3">
                  <span className="tabular w-4 text-sm text-muted-foreground">{i + 1}</span>
                  <span>{title}</span>
                </li>
              ))}
            </ol>
            <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-medium text-primary">
              تصفّح الدروس
              <ArrowLeft className="h-4 w-4 transition-transform duration-150 ease-out-soft group-hover:-translate-x-0.5" strokeWidth={1.5} />
            </span>
          </Link>

          <Link
            to="/training"
            className="group flex flex-col rounded-2xl border bg-card p-6 transition-colors duration-150 ease-out-soft hover:border-foreground/20 sm:p-8"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl">التدريب</h3>
              <span className="text-sm text-muted-foreground">{count(textCount, textsWord)}</span>
            </div>
            <p className="mt-3 text-ink-secondary">
              نص قصير تقرؤه أو تسمعه، وتُظهر ترجمته عند الحاجة، ثم تجيب عن أسئلة الفهم.
            </p>
            <ul className="mt-6 space-y-2 text-[15px]">
              {sampleTexts.map((t) => (
                <li key={t.id} className="flex items-baseline justify-between gap-4">
                  <span>{t.titleAr}</span>
                  <span dir="ltr" lang="en" className="truncate text-sm text-muted-foreground">
                    {t.titleEn}
                  </span>
                </li>
              ))}
            </ul>
            <span className="mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-medium text-primary">
              افتح نصوص التدريب
              <ArrowLeft className="h-4 w-4 transition-transform duration-150 ease-out-soft group-hover:-translate-x-0.5" strokeWidth={1.5} />
            </span>
          </Link>
        </div>
      </section>

      {/* What each lesson gives you */}
      <section className="border-t py-16 sm:py-20" aria-labelledby="features-title">
        <h2 id="features-title" className="text-2xl sm:text-[28px]">
          كيف يعمل الكورس
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title}>
              <Icon className="h-[18px] w-[18px] text-muted-foreground" strokeWidth={1.5} />
              <h3 className="mt-4 text-lg">{title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-ink-secondary">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="flex flex-col gap-6 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="text-xl">ابدأ من أول درس</h2>
          <p className="mt-1 text-ink-secondary">
            الحروف الإنجليزية بنطقها، ثم اختبار من {count(allLessons[0].quizzes?.length ?? 0, questionsWord)}.
          </p>
        </div>
        <Button asChild size="lg" className="h-12 shrink-0 px-6 text-base">
          <Link to={`/lesson/${allLessons[0].id}`}>افتح الدرس الأول</Link>
        </Button>
      </section>
    </div>
  );
};

export default WelcomePage;
