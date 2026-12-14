import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface PageIntroProps {
  title: ReactNode;
  /** English name, shown right under the Arabic title */
  titleEn?: string;
  description?: ReactNode;
  back?: { to: string; label: string };
  meta?: ReactNode;
  children?: ReactNode;
}

/** Page title block: optional back link, title, one line of context */
export const PageIntro = ({ title, titleEn, description, back, meta, children }: PageIntroProps) => (
  <div className="pb-8 pt-8 sm:pt-10">
    {back && <BackLink to={back.to} label={back.label} />}
    {meta && <div className="mb-2 text-sm text-muted-foreground">{meta}</div>}
    <h1 className="text-[28px] leading-tight sm:text-4xl">{title}</h1>
    {titleEn && (
      <p dir="ltr" lang="en" className="mt-1 text-right text-lg text-muted-foreground">
        {titleEn}
      </p>
    )}
    {description && <p className="mt-3 max-w-2xl text-[17px] text-ink-secondary">{description}</p>}
    {children}
  </div>
);

/** Back points right in a right-to-left page */
export const BackLink = ({ to, label }: { to: string; label: string }) => (
  <Link
    to={to}
    className="-ms-2 mb-6 inline-flex h-9 items-center gap-2 rounded-md px-2 text-sm text-muted-foreground transition-colors duration-150 ease-out-soft hover:bg-secondary hover:text-foreground"
  >
    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
    {label}
  </Link>
);
