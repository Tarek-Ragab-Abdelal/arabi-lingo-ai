import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useUserProfile } from "@/hooks/useUserProfile";

const links = [
  { to: "/lessons", label: "الدروس" },
  { to: "/training", label: "التدريب" },
  { to: "/pronunciation", label: "النطق" },
];

/** Quiet top bar shared by every page */
const SiteHeader = () => {
  const { profile } = useUserProfile();

  return (
    <header className="border-b bg-background/95">
      <div className="container flex h-16 items-center gap-6">
        <Link to="/" className="flex items-center gap-2.5 rounded-md text-foreground">
          <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
            <span dir="ltr" lang="en" className="text-[13px] font-medium leading-none text-primary-foreground">
              En
            </span>
          </span>
          <span className="text-[17px] font-medium">عربي لينجو</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="الأقسام">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-3 py-1.5 text-[15px] transition-colors duration-150 ease-out-soft",
                  isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {profile?.name && (
          <span className="ms-auto max-w-[12rem] truncate text-sm text-muted-foreground">
            <bdi>{profile.name}</bdi>
          </span>
        )}
      </div>
    </header>
  );
};

export default SiteHeader;
