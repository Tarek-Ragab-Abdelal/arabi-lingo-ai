import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { MixedText } from "@/components/MixedText";
import { itemsLabel } from "@/lib/arabic";
import { levelTone } from "@/data/levels";

interface LessonCardProps {
  id: string;
  index: number;
  titleAr: string;
  titleEn: string;
  category: string;
  descriptionAr: string;
  items: { english: string }[];
  level: number;
  completed?: boolean;
  score?: number;
}

/** One lesson in the list: number, Arabic title, English title, short description */
export const LessonCard = ({
  id,
  index,
  titleAr,
  titleEn,
  category,
  descriptionAr,
  items,
  level,
  completed = false,
  score,
}: LessonCardProps) => (
  <Link
    to={`/lesson/${id}`}
    className={cn(
      "group relative flex h-full flex-col rounded-xl border bg-card p-5 transition-colors duration-150 ease-out-soft hover:border-foreground/20",
    )}
  >
    {/* the level's divider tab */}
    <span aria-hidden className={cn("absolute -top-px start-5 h-1 w-10 rounded-b-full", levelTone[level]?.bar)} />
    <div className="flex items-center justify-between gap-4 text-[13px] text-muted-foreground">
      <span>
        <span className="tabular">{String(index).padStart(2, "0")}</span>
        <span className="mx-2 text-border">|</span>
        {category}
      </span>
      {completed ? (
        <span className="inline-flex items-center gap-1.5 text-success">
          <Check className="h-4 w-4" strokeWidth={1.5} />
          {typeof score === "number" ? <bdi dir="ltr" className="tabular">{Math.min(100, Math.round(score))}%</bdi> : "مكتمل"}
        </span>
      ) : (
        <span>{itemsLabel(items)}</span>
      )}
    </div>

    <h3 className="mt-4 text-lg leading-snug">{titleAr}</h3>
    <p dir="ltr" lang="en" className="mt-0.5 text-right text-sm text-muted-foreground">
      {titleEn}
    </p>
    <p className="mt-3 line-clamp-2 text-[15px] leading-7 text-ink-secondary">
      <MixedText text={descriptionAr} />
    </p>
  </Link>
);
