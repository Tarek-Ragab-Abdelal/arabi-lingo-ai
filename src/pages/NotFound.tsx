import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface NotFoundProps {
  title?: string;
}

/** Links go through the router, so they stay inside the app's base path */
const NotFound = ({ title = "هذه الصفحة غير موجودة" }: NotFoundProps) => (
  <div className="container flex min-h-[60vh] max-w-xl flex-col items-start justify-center py-16">
    <p className="tabular text-sm text-muted-foreground">404</p>
    <h1 className="mt-2 text-[28px] leading-tight">{title}</h1>
    <p className="mt-3 text-ink-secondary">ربما تغيّر الرابط. الدروس والتدريب كلها من القائمة في أعلى الصفحة.</p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <Button asChild size="lg" className="h-12 px-6 text-base">
        <Link to="/lessons">كل الدروس</Link>
      </Button>
      <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
        <Link to="/">الصفحة الرئيسية</Link>
      </Button>
    </div>
  </div>
);

export default NotFound;
