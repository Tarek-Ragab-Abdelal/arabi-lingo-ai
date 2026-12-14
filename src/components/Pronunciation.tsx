import { useCallback, useState } from "react";
import { Mic, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { bestResult, PronunciationResult } from "@/lib/pronunciation";
import { recognitionErrorText, RecognitionError, useSpeechRecognition } from "@/hooks/useSpeechRecognition";

/** One phrase to practise: listen to the learner, then score each word */
export function usePronunciation(target: string) {
  const { listen, stop, status, error, supported } = useSpeechRecognition();
  const [result, setResult] = useState<PronunciationResult | null>(null);

  const check = useCallback(async () => {
    if (status === "listening") {
      stop();
      return;
    }
    setResult(null);
    const alternatives = await listen("en-US");
    if (alternatives.length) setResult(bestResult(target, alternatives));
  }, [listen, stop, status, target]);

  const reset = useCallback(() => setResult(null), []);

  return {
    check,
    reset,
    result,
    listening: status === "listening",
    error: status === "error" ? error : null,
    supported,
  };
}

interface MicButtonProps {
  listening: boolean;
  onClick: () => void;
  label: string;
  size?: "md" | "lg";
  className?: string;
}

/** Say-it button. While listening it shows a stop square and a quiet ring */
export const MicButton = ({ listening, onClick, label, size = "md", className }: MicButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={listening ? "توقف عن الاستماع" : label}
    aria-pressed={listening}
    title={listening ? "توقف" : "انطق"}
    className={cn(
      "inline-flex shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ease-out-soft active:scale-[0.97]",
      size === "lg" ? "h-20 w-20" : "h-10 w-10 rounded-lg",
      listening
        ? "border-pen/50 bg-pen/[0.08] text-pen ring-4 ring-pen/10"
        : "bg-card text-muted-foreground hover:bg-secondary hover:text-foreground",
      size === "lg" && !listening && "border-foreground/10 text-pen hover:text-pen",
      className,
    )}
  >
    {listening ? (
      <Square className={cn("fill-current", size === "lg" ? "h-5 w-5" : "h-3.5 w-3.5")} strokeWidth={1.5} />
    ) : (
      <Mic className={size === "lg" ? "h-7 w-7" : "h-[18px] w-[18px]"} strokeWidth={1.5} />
    )}
  </button>
);

interface FeedbackProps {
  result: PronunciationResult | null;
  error: RecognitionError | null;
  listening: boolean;
  size?: "md" | "lg";
  className?: string;
}

/**
 * The teacher's correction: the phrase again, words said right in green,
 * words to repeat underlined in red pen, and what the browser heard.
 */
export const PronunciationFeedback = ({ result, error, listening, size = "md", className }: FeedbackProps) => {
  if (listening) {
    return (
      <p className={cn("text-[15px] text-pen", className)} role="status">
        نستمع الآن، انطق العبارة بالإنجليزية
      </p>
    );
  }
  if (error) {
    return (
      <p className={cn("text-[15px] text-ink-secondary", className)} role="status">
        {recognitionErrorText[error]}
      </p>
    );
  }
  if (!result) return null;

  const correct = result.words.filter((w) => w.status === "correct").length;
  const total = result.words.length;
  const verdict =
    result.score === 100 ? "نطق صحيح" : result.score >= 60 ? "قريب، أعد الكلمات المعلّمة بالأحمر" : "استمع إلى النطق أولاً ثم حاول مرة أخرى";

  return (
    <div className={cn("rounded-lg bg-background px-4 py-3", className)} role="status" aria-live="polite">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className={cn("text-[15px]", result.score === 100 ? "text-success" : "text-foreground")}>{verdict}</p>
        <p className="text-[13px] text-muted-foreground">
          الكلمات الصحيحة: <span className="tabular">{correct}</span> من <span className="tabular">{total}</span>
        </p>
      </div>
      <p dir="ltr" lang="en" className={cn("mt-2 text-left font-medium leading-relaxed", size === "lg" ? "text-2xl" : "text-lg")}>
        {result.words.map((w, i) => (
          <span key={i}>
            <span
              className={cn(
                w.status === "correct"
                  ? "text-success"
                  : "text-pen underline decoration-pen/70 decoration-wavy decoration-[1.5px] underline-offset-[6px]",
              )}
            >
              {w.text}
            </span>
            {i < result.words.length - 1 && " "}
          </span>
        ))}
      </p>
      <p className="mt-2 text-[13px] text-muted-foreground">
        سمعنا: <bdi dir="ltr" lang="en">{result.heard || "…"}</bdi>
      </p>
    </div>
  );
};
