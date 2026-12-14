interface GradeMarkProps {
  correct: number;
  total: number;
}

/** The score written and circled in the teacher's red pen */
export const GradeMark = ({ correct, total }: GradeMarkProps) => (
  <div
    role="img"
    aria-label={`${correct} من ${total}`}
    className="flex h-24 w-24 shrink-0 -rotate-6 items-center justify-center rounded-full border-2 border-pen/80 text-pen"
  >
    <span dir="ltr" className="tabular flex items-baseline gap-0.5 font-medium">
      <span className="text-[34px] leading-none">{correct}</span>
      <span className="text-lg leading-none text-pen/70">/{total}</span>
    </span>
  </div>
);
