import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { entityLabel } from "../../services/searchService";
import { cn } from "../../utils/helpers";

const LABELS = {
  dashboard: "Dashboard",
  complaints: "Complaints",
  staff: "Staff",
  buildings: "Buildings",
  rooms: "Rooms",
  analytics: "Analytics",
  notifications: "Notifications",
  settings: "Settings",
};

function buildCrumbs(pathname) {
  const segs = pathname.split("/").filter(Boolean);
  return segs.map((seg, i) => {
    const parent = segs[i - 1];
    const to = parent === "buildings" ? `/buildings/${seg}/rooms` : `/${segs.slice(0, i + 1).join("/")}`;
    return { label: LABELS[seg] || entityLabel(parent, seg), to };
  });
}

// Route-aware breadcrumb shown in the navbar.
export function Header({ className }) {
  const { pathname } = useLocation();
  const crumbs = buildCrumbs(pathname);
  return (
    <nav aria-label="Breadcrumb" className={cn("min-w-0 items-center", className)} data-testid="navbar-breadcrumb">
      <ol className="flex items-center gap-1.5 text-sm">
        <li>
          <Link to="/dashboard" aria-label="Home" className="grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-ink/5 hover:text-ink">
            <Home className="h-4 w-4" />
          </Link>
        </li>
        {crumbs.map((c, i) => (
          <li key={`${c.to}-${i}`} className="flex min-w-0 items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted/60" aria-hidden />
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className="truncate font-semibold text-ink">{c.label}</span>
            ) : (
              <Link to={c.to} className="truncate text-muted transition-colors hover:text-ink">{c.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default Header;
