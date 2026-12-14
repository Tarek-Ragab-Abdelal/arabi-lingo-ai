import { NavLink, useLocation } from "react-router-dom";
import { AudioLines, BookOpen, FileText, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/", label: "الرئيسية", icon: Home, match: (p: string) => p === "/" },
  { to: "/lessons", label: "الدروس", icon: BookOpen, match: (p: string) => /^\/(lessons|lesson|quiz)(\/|$)/.test(p) },
  { to: "/training", label: "التدريب", icon: FileText, match: (p: string) => /^\/training(\/|$)/.test(p) },
  { to: "/pronunciation", label: "النطق", icon: AudioLines, match: (p: string) => p.startsWith("/pronunciation") },
];

/**
 * Floating bar for phones and tablets: a frosted paper pill with the four
 * sections. The highlight slides to the tab you open, so moving between
 * pages reads as one motion.
 */
const TabBar = () => {
  const { pathname } = useLocation();
  const active = tabs.findIndex((t) => t.match(pathname));

  return (
    <nav
      aria-label="التنقل"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="pointer-events-auto relative mx-auto grid h-[68px] max-w-md grid-cols-4 rounded-full border border-foreground/10 bg-card/75 p-1.5 shadow-[0_10px_30px_rgba(31,27,22,0.14)] backdrop-blur-xl backdrop-saturate-150">
        {/* sliding highlight: one quarter wide, moved by whole steps */}
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-1.5 start-1.5 w-[calc((100%-12px)/4)] rounded-full bg-primary/[0.09] ring-1 ring-inset ring-primary/10",
            "transition-[transform,opacity] ease-out-soft motion-reduce:transition-none",
            active < 0 && "opacity-0",
          )}
          style={{ transform: `translateX(${Math.max(active, 0) * -100}%)`, transitionDuration: "420ms" }}
        />
        {tabs.map(({ to, label, icon: Icon }, i) => {
          const isActive = i === active;
          return (
            <NavLink
              key={to}
              to={to}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative z-10 flex flex-col items-center justify-center gap-0.5 rounded-full text-[12px] leading-4 transition-colors duration-200 ease-out-soft active:scale-[0.97]",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon
                className={cn(
                  "h-[22px] w-[22px] transition-transform duration-300 ease-out-soft",
                  isActive && "-translate-y-px scale-110",
                )}
                strokeWidth={isActive ? 1.75 : 1.5}
              />
              <span className={isActive ? "font-medium" : undefined}>{label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default TabBar;
