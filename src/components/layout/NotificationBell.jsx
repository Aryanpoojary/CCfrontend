import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, CheckCheck } from "lucide-react";
import { useNotifications } from "../../context/NotificationContext";
import { NOTIFICATION_META } from "../../features/notifications/notificationMeta";
import { relativeTime } from "../../utils/formatDate";
import { cn } from "../../utils/helpers";

export function NotificationBell() {
  const { items, unreadCount, markRead, markAllRead } = useNotifications();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const onClick = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openItem = (n) => {
    markRead(n.id);
    setOpen(false);
    if (n.link) navigate(n.link);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={open}
        data-testid="navbar-notifications-button"
        className="relative grid h-10 w-10 place-items-center rounded-field text-muted transition-colors hover:bg-ink/5 hover:text-ink"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute right-2 top-2 flex h-2.5 w-2.5" data-testid="navbar-unread-dot">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-danger opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-danger ring-2 ring-surface" />
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="glass-strong fixed inset-x-3 top-20 z-50 rounded-panel p-2 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-[370px]"
            data-testid="notifications-dropdown"
          >
            <div className="flex items-center justify-between px-3 py-2">
              <p className="text-sm font-semibold text-ink">Notifications <span className="text-muted">({unreadCount} unread)</span></p>
              <button type="button" onClick={markAllRead} disabled={!unreadCount} className="inline-flex items-center gap-1 rounded-md text-xs font-semibold text-primary disabled:opacity-40 dark:text-indigo-300" data-testid="dropdown-mark-all-read">
                <CheckCheck className="h-3.5 w-3.5" /> Mark all read
              </button>
            </div>
            <ul className="max-h-[360px] overflow-y-auto">
              {items.slice(0, 6).map((n) => {
                const meta = NOTIFICATION_META[n.type];
                return (
                  <li key={n.id}>
                    <button type="button" onClick={() => openItem(n)} className="flex w-full gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-ink/5" data-testid={`dropdown-notification-${n.id}`}>
                      <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-xl", meta.tone)}>
                        <meta.icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className={cn("truncate text-sm", n.read ? "font-medium text-ink/80" : "font-semibold text-ink")}>{n.title}</span>
                          {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-label="Unread" />}
                        </span>
                        <span className="line-clamp-1 text-xs text-muted">{n.message}</span>
                        <span className="text-[11px] text-muted/80">{relativeTime(n.at)}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
              {items.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">You're all caught up</li>}
            </ul>
            <Link to="/notifications" onClick={() => setOpen(false)} className="mt-1 block rounded-xl px-3 py-2.5 text-center text-sm font-semibold text-primary transition-colors hover:bg-primary/10 dark:text-indigo-300" data-testid="dropdown-view-all">
              View all notifications
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default NotificationBell;
