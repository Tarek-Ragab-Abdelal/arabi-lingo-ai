interface ProgressTrackerProps {
  completed: number;
  total: number;
  averageScore: number | null;
  /** "درساً" or "نصاً", used in the summary line */
  unitLabel: string;
}

/** Progress summary: one bar filling from the right, three plain figures */
export const ProgressTracker = ({ completed, total, averageScore, unitLabel }: ProgressTrackerProps) => {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const stats = [
    { label: "مكتمل", value: `${completed}` },
    { label: "متبقٍّ", value: `${total - completed}` },
    { label: "متوسط النتيجة", value: averageScore === null ? "—" : `${averageScore}%` },
  ];

  return (
    <section aria-label="تقدمك" className="rounded-2xl border bg-card p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-base font-medium">تقدمك</h2>
        <p className="text-sm text-muted-foreground">
          <span className="tabular">{completed}</span> من <span className="tabular">{total}</span> {unitLabel}
        </p>
      </div>

      <div
        className="mt-4 h-2 overflow-hidden rounded-full bg-secondary"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        {/* a block child sits at the start edge, which is the right in RTL */}
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-4 border-t pt-5">
        {stats.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[13px] text-muted-foreground">{label}</dt>
            <dd className="tabular mt-2 text-2xl font-medium leading-none">
              <bdi dir="ltr">{value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
