import { cn } from "@/lib/utils";

interface GradeMarkProps {
  correct: number;
  total: number;
  size?: "md" | "sm";
  className?: string;
}

/** The score written and circled in the teacher's red pen */
export const GradeMark = ({ correct, total, size = "md", className }: GradeMarkProps) => (
  <div
    role="img"
    aria-label={`${correct} من ${total}`}
    className={cn(
      "flex shrink-0 -rotate-6 items-center justify-center rounded-full border-2 border-pen/80 text-pen",
      size === "md" ? "h-24 w-24" : "h-14 w-14",
      className,
    )}
  >
    <span dir="ltr" className="tabular flex items-baseline gap-0.5 font-medium">
      <span className={cn("leading-none", size === "md" ? "text-[34px]" : "text-xl")}>{correct}</span>
      <span className={cn("leading-none text-pen/70", size === "md" ? "text-lg" : "text-xs")}>/{total}</span>
    </span>
  </div>
);
