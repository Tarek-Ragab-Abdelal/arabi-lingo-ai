import { Link } from "react-router-dom";
import { ArrowLeft, AudioLines } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AudioPlayer } from "@/components/AudioPlayer";
import { WordPair } from "@/components/WordPair";
import { GradeMark } from "@/components/GradeMark";
import { allLessons, greetingsLesson } from "@/data/lessons";
import { allTrainingParagraphs } from "@/data/training";
import { lessonLevels, levelTone } from "@/data/levels";
import { count, itemsLabel, lessonsWord, levelsWord, questionsWord, textsWord } from "@/lib/arabic";
import { cn } from "@/lib/utils";

const lessonCount = allLessons.length;
const levels = Object.entries(lessonLevels)
  .map(([level, cfg]) => ({ level: Number(level), ...cfg, count: allLessons.filter((l) => l.level === Number(level)).length }))
  .filter((l) => l.count > 0);
const textCount = allTrainingParagraphs.length;

/** The hero preview is the real greetings lesson, and its play buttons work */
const previewWords = ["Hello", "How are you?", "Nice to meet you", "Thank you"]
  .map((en) => greetingsLesson.items.find((i) => i.english === en))
  .filter((i): i is NonNullable<typeof i> => Boolean(i));
const previewIndex = allLessons.findIndex((l) => l.id === greetingsLesson.id) + 1;
const quizCount = greetingsLesson.quizzes?.length ?? 0;

/** A spiral-bound notebook page with the real lesson, and the graded quiz on a sticky note */
const NotebookPreview = () => (
  <div className="relative mx-auto w-full max-w-[520px] pb-10 sm:pb-6">
    {/* the page underneath */}
    <div aria-hidden className="absolute inset-x-4 bottom-12 top-4 rotate-[2deg] rounded-2xl border bg-secondary sm:bottom-8" />

    <figure className="relative rounded-2xl border bg-card shadow-[0_18px_40px_-12px_rgba(31,27,22,0.18)]">
      {/* binding holes along the top edge */}
      <div aria-hidden className="flex justify-between px-6 pt-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-full border border-foreground/15 bg-background shadow-[inset_0_1px_2px_rgba(31,27,22,0.15)]" />
        ))}
      </div>

      <figcaption className="flex items-end justify-between gap-4 border-b border-rule px-5 pb-4 pt-3 sm:px-6">
        <div>
          <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px]", levelTone[1].soft, levelTone[1].text)}>
            <span className={cn("h-1.5 w-1.5 rounded-full", levelTone[1].bar)} />
            {lessonLevels[1].title}
          </span>
          <p className="mt-2 text-lg font-medium leading-tight">{greetingsLesson.titleAr}</p>
        </div>
        <p className="text-[13px] text-muted-foreground">
          الدرس <span className="tabular">{previewIndex}</span> من <span className="tabular">{lessonCount}</span>
        </p>
      </figcaption>

      <ul className="relative">
        {/* the notebook's red margin, on the Arabic side */}
        <span aria-hidden className="absolute inset-y-0 start-3 w-px bg-pen/30 sm:start-4" />
        {previewWords.map((item) => (
          <li key={item.english} className="flex items-center gap-4 border-b border-rule py-3.5 pe-5 ps-7 last:border-b-0 sm:pe-6 sm:ps-8">
            <WordPair english={item.english} arabic={item.arabic} transliteration={item.transliteration} className="flex-1" />
            <AudioPlayer text={item.english} id={`hero-${item.english}`} />
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between rounded-b-2xl border-t border-rule bg-background/60 px-5 py-3 text-[13px] text-muted-foreground sm:px-6">
        <span>{itemsLabel(greetingsLesson.items)}</span>
        <span className="hidden sm:inline sm:me-40">اختبار من {count(quizCount, questionsWord)}</span>
      </div>
    </figure>

    {/* sticky note with the quiz result, in the teacher's hand */}
    <div className="absolute -bottom-1 end-2 flex w-[172px] rotate-[4deg] items-center gap-3 rounded-sm bg-note px-4 py-3 shadow-[0_10px_20px_-8px_rgba(31,27,22,0.35)] sm:-bottom-4 sm:-end-6">
      <span aria-hidden className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-[-3deg] bg-foreground/[0.07]" />
      <div className="min-w-0">
        <p className="font-hand text-2xl leading-none text-pen">أحسنت</p>
        <p className="mt-1.5 text-[12px] leading-4 text-ink-secondary">اختبار التحيات</p>
      </div>
      <GradeMark correct={quizCount} total={quizCount} size="sm" />
    </div>
  </div>
);

/** Small, real pieces of the app that show how a lesson works */
const TranslationDemo = () => (
  <div className="rounded-xl border bg-card px-4 py-4">
    <WordPair english="Good morning" arabic="صباح الخير" transliteration="good mor-ning" stackOnMobile={false} />
  </div>
);

const PronunciationDemo = () => (
  <div className="rounded-xl border bg-card px-4 py-3.5">
    <div className="flex items-center justify-between gap-3 text-[12px] text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <AudioLines className="h-4 w-4 text-pen" strokeWidth={1.5} />
        نطقك
      </span>
      <span>
        <span className="tabular">3</span> من <span className="tabular">4</span>
      </span>
    </div>
    <p dir="ltr" lang="en" className="mt-2 text-left text-lg font-medium">
      <span className="text-success">Nice to </span>
      <span className="text-pen underline decoration-pen/70 decoration-wavy decoration-[1.5px] underline-offset-[6px]">meet</span>
      <span className="text-success"> you</span>
    </p>
    <p className="mt-1 text-[12px] text-muted-foreground">
      سمعنا: <bdi dir="ltr" lang="en">nice to eat you</bdi>
    </p>
  </div>
);

const ProgressDemo = () => (
  <div className="flex items-center gap-4 rounded-xl border bg-card px-4 py-4">
    <div className="min-w-0 flex-1">
      <div className="flex items-baseline justify-between text-[12px] text-muted-foreground">
        <span>تقدمك</span>
        <span>
          <span className="tabular">12</span> من <span className="tabular">{lessonCount}</span>
        </span>
      </div>
      <div className="mt-2 flex h-1.5 gap-0.5 overflow-hidden rounded-full">
        {levels.map((l) => (
          <span key={l.level} className="h-full bg-secondary" style={{ flex: l.count }}>
            <span className={cn("block h-full", levelTone[l.level].bar)} style={{ width: l.level === 1 ? "75%" : "0%" }} />
          </span>
        ))}
      </div>
      <p className="mt-2 text-[12px] text-muted-foreground">
        متوسط النتيجة <span className="tabular text-foreground">86%</span>
      </p>
    </div>
    <GradeMark correct={4} total={5} size="sm" />
  </div>
);

const features = [
  {
    demo: TranslationDemo,
    title: "الترجمة بجانب كل كلمة",
    desc: "الكلمة الإنجليزية وترجمتها في سطر واحد، يفصل بينهما خط الهامش الأحمر، مع طريقة نطقها بحروف لاتينية ومثال في جملة.",
  },
  {
    demo: PronunciationDemo,
    title: "استمع ثم انطق",
    desc: "يقرأ المتصفح كل كلمة بلهجة أمريكية هادئة. انطقها بعده، ويضع التطبيق خطاً أحمر تحت الكلمة التي تحتاج إلى إعادة.",
  },
  {
    demo: ProgressDemo,
    title: "تقدمك على جهازك",
    desc: "نتيجة كل اختبار تُحفظ في متصفحك. لا حساب ولا تسجيل دخول، ولا بيانات تخرج من جهازك.",
  },
];

const WelcomePage = () => {
  const sample = allTrainingParagraphs.find((p) => p.level === 1) ?? allTrainingParagraphs[0];
  const sampleSentences = sample.englishText.split(/(?<=\.)\s+/).slice(0, 5);
  const sampleArabic = sample.arabicTranslation.split(/(?<=\.)\s+/).slice(0, 1).join(" ");

  return (
    <>
      {/* Hero, on a ruled notebook page */}
      <div className="relative overflow-hidden border-b">
        <div
          aria-hidden
          className="ruled pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_70%,transparent)]"
        />
        <div className="container relative">
          <span aria-hidden className="absolute inset-y-0 start-0 hidden w-px bg-pen/25 xl:block" />
          <section className="grid items-center gap-14 py-12 sm:py-16 lg:min-h-[min(calc(100svh-4rem),820px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16 lg:py-20">
            <div className="animate-enter">
              <h1 className="max-w-2xl text-[34px] leading-[1.4] sm:text-5xl sm:leading-[1.35]">
                كورس إنجليزي <span className="marker">للناطقين بالعربية</span>، من الحروف إلى الاجتماعات
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-[1.8] text-ink-secondary">
                {count(lessonCount, lessonsWord)} تسمع فيها نطق كل كلمة وتنطقها ليصحّحك التطبيق، و{count(textCount, textsWord)}{" "}
                للقراءة المتدرجة بأسئلة فهم. مجاني ويعمل في المتصفح.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 px-6 text-base">
                  <Link to="/lessons">ابدأ الدروس</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 bg-card px-6 text-base">
                  <Link to="/training">نصوص التدريب</Link>
                </Button>
              </div>

              {/* the five levels, as the notebook's colored dividers */}
              <ol className="mt-10 flex flex-wrap gap-2" aria-label="مستويات الكورس">
                {levels.map((l) => (
                  <li
                    key={l.level}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full py-1 pe-3 ps-1.5 text-[13px] ring-1 ring-inset",
                      levelTone[l.level].soft,
                      levelTone[l.level].ring,
                    )}
                  >
                    <span className={cn("tabular flex h-5 w-5 items-center justify-center rounded-full text-[11px] text-white", levelTone[l.level].bar)}>
                      {l.level}
                    </span>
                    <span className="text-foreground">{l.title}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="animate-enter [animation-delay:80ms]">
              <NotebookPreview />
            </div>
          </section>
        </div>
      </div>

      <div className="container">
        {/* Two ways to learn */}
        <section className="py-16 sm:py-20" aria-labelledby="paths-title">
          <h2 id="paths-title" className="text-2xl sm:text-[28px]">
            طريقتان للتعلم
          </h2>
          <p className="mt-2 max-w-xl text-ink-secondary">ابدأ بالدروس لتبني مفرداتك، ثم انتقل إلى النصوص لتقرأ وتفهم جملاً كاملة.</p>

          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[3fr_2fr]">
            <Link
              to="/lessons"
              className="group flex min-w-0 flex-col rounded-2xl border bg-card p-6 transition-colors duration-150 ease-out-soft hover:border-foreground/20 sm:p-8"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl">الدروس</h3>
                <span className="text-sm text-muted-foreground">
                  {count(lessonCount, lessonsWord)} في {count(levels.length, levelsWord)}
                </span>
              </div>
              <p className="mt-3 text-ink-secondary">كل درس قائمة كلمات أو عبارات مع ترجمتها ونطقها، وفي آخره اختبار قصير يحفظ نتيجتك.</p>
              <ol className="mt-6 divide-y divide-rule overflow-hidden rounded-xl border">
                {levels.map((l) => (
                  <li key={l.level} className="flex items-stretch gap-4 bg-background/50">
                    <span aria-hidden className={cn("w-1 shrink-0", levelTone[l.level].bar)} />
                    <div className="flex min-w-0 flex-1 items-baseline justify-between gap-4 py-3 pe-4">
                      <div className="min-w-0">
                        <p className="text-[15px]">
                          <span className={cn("tabular me-2", levelTone[l.level].text)}>{l.level}</span>
                          {l.title}
                        </p>
                        <p className="mt-0.5 truncate text-[13px] text-muted-foreground">{l.desc}</p>
                      </div>
                      <span className="shrink-0 text-[13px] text-muted-foreground">{count(l.count, lessonsWord)}</span>
                    </div>
                  </li>
                ))}
              </ol>
              <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-primary">
                تصفّح الدروس
                <ArrowLeft className="h-4 w-4 transition-transform duration-150 ease-out-soft group-hover:-translate-x-0.5" strokeWidth={1.5} />
              </span>
            </Link>

            <Link
              to="/training"
              className="group flex min-w-0 flex-col rounded-2xl border bg-card p-6 transition-colors duration-150 ease-out-soft hover:border-foreground/20 sm:p-8"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl">التدريب</h3>
                <span className="text-sm text-muted-foreground">{count(textCount, textsWord)}</span>
              </div>
              <p className="mt-3 text-ink-secondary">نص قصير تقرؤه أو تسمعه، وتُظهر ترجمته عند الحاجة، ثم تجيب عن أسئلة الفهم.</p>

              {/* a real passage, on ruled paper */}
              <div className="relative mt-6 overflow-hidden rounded-xl border bg-background/50">
                <div className="flex items-baseline justify-between gap-4 border-b border-rule px-4 py-2.5 text-[13px]">
                  <span>{sample.titleAr}</span>
                  <span dir="ltr" lang="en" className="text-muted-foreground">
                    {sample.titleEn}
                  </span>
                </div>
                <p dir="ltr" lang="en" className="ruled px-4 pb-1 pt-[5px] text-left text-[15px] leading-8">
                  {sampleSentences.map((s, i) => (
                    <span key={i}>
                      {i === 1 ? <span className="marker">{s}</span> : s}{" "}
                    </span>
                  ))}
                </p>
                <p className="border-t border-rule px-4 py-2.5 text-[13px] text-muted-foreground">{sampleArabic}</p>
              </div>

              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-medium text-primary">
                افتح نصوص التدريب
                <ArrowLeft className="h-4 w-4 transition-transform duration-150 ease-out-soft group-hover:-translate-x-0.5" strokeWidth={1.5} />
              </span>
            </Link>
          </div>
        </section>

        {/* How it works, shown with real pieces of the app */}
        <section className="border-t py-16 sm:py-20" aria-labelledby="features-title">
          <h2 id="features-title" className="text-2xl sm:text-[28px]">
            كيف يعمل الكورس
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
            {features.map(({ demo: Demo, title, desc }) => (
              <div key={title} className="flex flex-col">
                <div className="flex min-h-[124px] items-center rounded-2xl bg-secondary/70 p-4" aria-hidden>
                  <div className="w-full">
                    <Demo />
                  </div>
                </div>
                <h3 className="mt-5 text-lg">{title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-ink-secondary">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing, as a notebook page with the teacher's note */}
        <section className="relative overflow-hidden rounded-2xl border bg-card">
          <div aria-hidden className="ruled absolute inset-0 opacity-50" />
          <span aria-hidden className="absolute inset-y-0 start-6 w-px bg-pen/30 sm:start-8" />
          <div className="relative flex flex-col gap-6 py-8 pe-6 ps-10 sm:flex-row sm:items-center sm:justify-between sm:pe-8 sm:ps-14">
            <div>
              <h2 className="text-xl">ابدأ من أول درس</h2>
              <p className="mt-1 text-ink-secondary">
                الحروف الإنجليزية بنطقها، ثم اختبار من {count(allLessons[0].quizzes?.length ?? 0, questionsWord)}.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden items-center gap-2 font-hand text-2xl text-pen sm:inline-flex" aria-hidden>
                ابدأ من هنا
                <svg width="44" height="20" viewBox="0 0 44 20" fill="none">
                  <path
                    d="M42 6c-8 7-20 10-34 7m0 0 6-6m-6 6 7 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <Button asChild size="lg" className="h-12 shrink-0 px-6 text-base">
                <Link to={`/lesson/${allLessons[0].id}`}>افتح الدرس الأول</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default WelcomePage;
