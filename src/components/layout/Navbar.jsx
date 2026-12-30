import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, Menu as MenuIcon, Moon, Sun, UserCircle2 } from "lucide-react";
import { Header } from "./Header";
import { GlobalSearch } from "./GlobalSearch";
import { NotificationBell } from "./NotificationBell";
import { Menu } from "../common/Menu";
import { Avatar } from "../common/Avatar";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../hooks/useTheme";

function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      data-testid="navbar-theme-toggle"
      className="grid h-10 w-10 place-items-center overflow-hidden rounded-field text-muted transition-colors hover:bg-ink/5 hover:text-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={resolvedTheme} initial={{ rotate: -90, opacity: 0, y: 6 }} animate={{ rotate: 0, opacity: 1, y: 0 }} exit={{ rotate: 90, opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
          {dark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export function Navbar({ onOpenMenu, onLogout }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="sticky top-3 z-30 mx-3 mt-3 md:mx-6 lg:mx-8">
      <div className="glass flex h-16 items-center gap-1.5 rounded-panel px-2.5 sm:gap-3 sm:px-4">
        <button type="button" onClick={onOpenMenu} aria-label="Open navigation menu" data-testid="navbar-menu-button" className="grid h-10 w-10 shrink-0 place-items-center rounded-field text-muted hover:bg-ink/5 hover:text-ink md:hidden">
          <MenuIcon className="h-5 w-5" />
        </button>
        <Header className="hidden min-w-0 shrink xl:flex" />
        <GlobalSearch className="flex-1 xl:ml-auto xl:max-w-md xl:flex-initial xl:basis-[420px]" />
        <ThemeToggle />
        <NotificationBell />
        <Menu
          label="Open user menu"
          testId="navbar-user-menu"
          triggerClassName="h-10 w-auto gap-2 rounded-field px-1 sm:pr-2.5 flex items-center"
          triggerContent={
            <>
              <Avatar name={user?.name || "Admin"} size="sm" />
              <span className="hidden text-left leading-tight sm:block">
                <span className="block text-sm font-semibold text-ink">{user?.name}</span>
                <span className="block text-[11px] text-muted">{user?.role}</span>
              </span>
            </>
          }
          items={[
            { label: "Profile", icon: UserCircle2, onClick: () => navigate("/settings"), testId: "user-menu-profile" },
            { type: "divider" },
            { label: "Logout", icon: LogOut, danger: true, onClick: onLogout, testId: "user-menu-logout" },
          ]}
        />
      </div>
    </header>
  );
}

export default Navbar;
