import { cn } from "@/lib/utils";

interface WordPairProps {
  english: string;
  arabic: string;
  /** Pronunciation hint written in Latin letters */
  transliteration?: string;
  size?: "lg" | "md" | "sm";
  /** Put English above Arabic on narrow screens. Defaults to on for long phrases */
  stackOnMobile?: boolean;
  className?: string;
}

const sizes = {
  lg: { en: "text-xl sm:text-2xl", ar: "text-[17px] sm:text-xl", note: "text-sm" },
  md: { en: "text-base sm:text-lg", ar: "text-base", note: "text-[13px]" },
  sm: { en: "text-[15px]", ar: "text-[15px]", note: "text-[13px]" },
};

/**
 * The notebook signature: Arabic on the right, English on the left,
 * separated by the red margin rule of a school vocabulary notebook.
 * On narrow screens long pairs stack, English first, and the rule turns
 * into a short red dash between them.
 */
export const WordPair = ({
  english,
  arabic,
  transliteration,
  size = "md",
  stackOnMobile = english.length > 16 || arabic.length > 16,
  className,
}: WordPairProps) => {
  const s = sizes[size];
  return (
    <div
      className={cn(
        "min-w-0",
        stackOnMobile
          ? "flex flex-col gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] sm:items-start sm:gap-x-4 sm:gap-y-0"
          : "grid grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] items-start gap-x-4",
        className,
      )}
    >
      <p className={cn("min-w-0 pt-px text-ink-secondary", s.ar, stackOnMobile && "order-3 sm:order-none")}>{arabic}</p>
      <span
        aria-hidden
        className={cn(
          "bg-pen/50",
          stackOnMobile ? "order-2 h-px w-6 self-start sm:order-none sm:h-full sm:min-h-6 sm:w-px" : "h-full min-h-6 w-px",
        )}
      />
      <div
        dir="ltr"
        lang="en"
        className={cn("min-w-0", stackOnMobile ? "order-1 text-right sm:order-none sm:text-left" : "text-left")}
      >
        <p className={cn("font-medium leading-snug text-primary", s.en)}>{english}</p>
        {transliteration && <p className={cn("mt-1 leading-5 text-muted-foreground", s.note)}>/{transliteration}/</p>}
      </div>
    </div>
  );
};
