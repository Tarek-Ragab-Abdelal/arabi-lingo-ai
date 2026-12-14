import { NavLink } from "react-router-dom";
import { BookOpen, FileText, Home, Mic } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/", label: "الرئيسية", icon: Home, end: true },
  { to: "/lessons", label: "الدروس", icon: BookOpen, end: false },
  { to: "/training", label: "التدريب", icon: FileText, end: false },
];

/**
 * Floating bar for phones and tablets: a frosted paper pill with the three
 * sections, and a round button for pronunciation practice beside it.
 */
const TabBar = () => (
  <nav
    aria-label="التنقل"
    className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden"
  >
    <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-3">
      <div className="flex h-[68px] flex-1 items-center rounded-full border border-foreground/10 bg-card/80 p-1.5 shadow-[0_8px_24px_rgba(31,27,22,0.12)] backdrop-blur-xl backdrop-saturate-150">
        {tabs.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "flex h-full flex-1 flex-col items-center justify-center gap-0.5 rounded-full text-[12px] leading-4 transition-colors duration-150 ease-out-soft",
                isActive ? "bg-foreground/[0.06] text-foreground" : "text-muted-foreground hover:text-foreground",
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="h-[22px] w-[22px]" strokeWidth={isActive ? 1.75 : 1.5} />
                <span className={isActive ? "font-medium" : undefined}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>

      <NavLink
        to="/pronunciation"
        aria-label="تمرين النطق"
        className={({ isActive }) =>
          cn(
            "flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-card/80 text-pen shadow-[0_8px_24px_rgba(31,27,22,0.12)] backdrop-blur-xl backdrop-saturate-150",
            "transition-colors duration-150 ease-out-soft active:scale-[0.97]",
            isActive && "border-pen/30 bg-pen/[0.08]",
          )
        }
      >
        <Mic className="h-7 w-7" strokeWidth={1.75} />
      </NavLink>
    </div>
  </nav>
);

export default TabBar;
