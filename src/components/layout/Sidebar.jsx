import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Bell, Building2, ChevronsLeft, ClipboardList, LayoutDashboard, LogOut, Settings, Users, Wrench, X } from "lucide-react";
import { useNotifications } from "../../context/NotificationContext";
import { useAuth } from "../../context/AuthContext";
import { APP_NAME } from "../../utils/constants";
import { cn } from "../../utils/helpers";

const NAV = [
  { key: "dashboard", to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "complaints", to: "/complaints", label: "Complaints", icon: ClipboardList },
  { key: "staff", to: "/staff", label: "Staff", icon: Users },
  { key: "buildings", to: "/buildings", label: "Buildings", icon: Building2 },
  { key: "analytics", to: "/analytics", label: "Analytics", icon: BarChart3 },
  { key: "notifications", to: "/notifications", label: "Notifications", icon: Bell },
  { key: "settings", to: "/settings", label: "Settings", icon: Settings },
];

const itemBase = "group relative flex h-11 items-center gap-3 rounded-field px-3 text-sm font-medium outline-none transition-colors";

function Tooltip({ label }) {
  return (
    <span role="tooltip" className="glass-strong pointer-events-none absolute left-full z-50 ml-3 -translate-x-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-ink opacity-0 transition-[opacity,transform] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
      {label}
    </span>
  );
}

function NavItem({ item, collapsed, badge, onNavigate, variant }) {
  return (
    <NavLink
      to={item.to}
      onClick={onNavigate}
      aria-label={collapsed ? item.label : undefined}
      data-testid={`${variant}-sidebar-link-${item.key}`}
      className={({ isActive }) => cn(itemBase, isActive ? "font-semibold text-primary dark:text-indigo-400" : "text-muted hover:text-ink", collapsed && "justify-center px-0")}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span layoutId={`active-pill-${variant}`} className="absolute inset-0 rounded-field bg-canvas shadow-neu-in" transition={{ type: "spring", stiffness: 420, damping: 34 }}>
              <span className="gradient-primary absolute left-1.5 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full" />
            </motion.span>
          )}
          <item.icon className="relative h-[18px] w-[18px] shrink-0" aria-hidden />
          {!collapsed && <span className="relative truncate">{item.label}</span>}
          {badge > 0 && (
            <span
              data-testid={`${variant}-sidebar-unread-badge`}
              className={cn(
                "relative ml-auto grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[10px] font-bold tabular",
                "gradient-primary text-white shadow-glow",
                collapsed && "absolute -right-0.5 -top-0.5 ml-0 h-4 min-w-4 px-1",
              )}
            >
              {badge}
            </span>
          )}
          {collapsed && <Tooltip label={item.label} />}
        </>
      )}
    </NavLink>
  );
}

function SidebarPanel({ collapsed, onToggle, onNavigate, onLogout, onClose, variant }) {
  const { unreadCount } = useNotifications();
  const { isAdmin } = useAuth();

  const navItems = NAV.filter((item) => {
    // Non-admins (students/faculty) shouldn't see staff management
    if (!isAdmin && item.key === "staff") {
      return false;
    }
    return true;
  });

  return (
    <div className="glass flex h-full flex-col rounded-card p-3">
      <div className={cn("flex h-14 items-center gap-3 px-1", collapsed && "justify-center px-0")}>
        <span className="gradient-primary grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white shadow-glow">
          <Wrench className="h-5 w-5" aria-hidden />
        </span>
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-lg font-bold tracking-tight text-ink">{APP_NAME}</p>
            <p className="truncate text-[11px] font-medium text-muted">Maintenance Console</p>
          </div>
        )}
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-ink/5" data-testid="mobile-sidebar-close">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
      <p className={cn("eyebrow mb-2 mt-6 px-3", collapsed && "sr-only")}>Menu</p>
      <nav aria-label="Main navigation" className={cn("flex-1 space-y-1", !collapsed && "overflow-y-auto", collapsed && "mt-4")}>
        {navItems.map((item) => (
          <NavItem key={item.key} item={item} collapsed={collapsed} variant={variant} onNavigate={onNavigate} badge={item.key === "notifications" ? unreadCount : 0} />
        ))}
      </nav>
      <div className="space-y-1 border-t border-line/60 pt-3">
        {onToggle && (
          <button type="button" onClick={onToggle} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} data-testid="sidebar-collapse-toggle" className={cn(itemBase, "w-full text-muted hover:text-ink", collapsed && "justify-center px-0")}>
            <motion.span animate={{ rotate: collapsed ? 180 : 0 }} className="grid">
              <ChevronsLeft className="h-[18px] w-[18px]" aria-hidden />
            </motion.span>
            {!collapsed && <span>Collapse</span>}
            {collapsed && <Tooltip label="Expand" />}
          </button>
        )}
        <button type="button" onClick={onLogout} aria-label="Log out" data-testid={`${variant}-sidebar-logout`} className={cn(itemBase, "w-full text-danger hover:bg-danger/10", collapsed && "justify-center px-0")}>
          <LogOut className="h-[18px] w-[18px]" aria-hidden />
          {!collapsed && <span>Logout</span>}
          {collapsed && <Tooltip label="Logout" />}
        </button>
      </div>
    </div>
  );
}

export function Sidebar({ collapsed, forceCollapsed, onToggle, mobileOpen, onCloseMobile, onLogout }) {
  const isCollapsed = collapsed || forceCollapsed;
  return (
    <>
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 84 : 264 }}
        transition={{ type: "spring", stiffness: 300, damping: 32 }}
        className="fixed bottom-3 left-3 top-3 z-40 hidden md:block"
        data-testid="desktop-sidebar"
      >
        <SidebarPanel variant="desktop" collapsed={isCollapsed} onToggle={forceCollapsed ? undefined : onToggle} onLogout={onLogout} />
      </motion.aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" onKeyDown={(e) => e.key === "Escape" && onCloseMobile()}>
            <motion.div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onCloseMobile} data-testid="mobile-sidebar-backdrop" />
            <motion.aside
              className="absolute bottom-0 left-0 top-0 w-[280px] max-w-[85vw] p-3"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              data-testid="mobile-sidebar"
            >
              <SidebarPanel variant="mobile" collapsed={false} onNavigate={onCloseMobile} onClose={onCloseMobile} onLogout={onLogout} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
