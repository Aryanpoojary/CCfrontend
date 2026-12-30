import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { BellOff, Check, CheckCheck, Trash2 } from "lucide-react";
import { PageHeader } from "../../../components/layout/PageHeader";
import { Button } from "../../../components/common/Button";
import { Segmented } from "../../../components/common/Segmented";
import { ConfirmDialog } from "../../../components/common/Modal";
import { Skeleton } from "../../../components/common/Loader";
import { EmptyState, ErrorState } from "../../../components/common/States";
import { useNotifications } from "../../../context/NotificationContext";
import { NOTIFICATION_FILTERS, NOTIFICATION_META } from "../notificationMeta";
import { formatDateTime, relativeTime } from "../../../utils/formatDate";
import { cn } from "../../../utils/helpers";

const TABS = [
  { value: "all", label: "All" },
  { value: "unread", label: "Unread" },
  { value: "complaints", label: "Complaints" },
  { value: "assignments", label: "Assignments" },
  { value: "system", label: "System" },
];

const EMPTY_COPY = {
  all: "You have no notifications yet.",
  unread: "You're all caught up. Nothing unread.",
  complaints: "No complaint updates right now.",
  assignments: "No assignment updates right now.",
  system: "No system messages right now.",
};

function NotificationItem({ n, onOpen, onRead, onDelete }) {
  const meta = NOTIFICATION_META[n.type];
  return (
    <motion.li layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }} data-testid={`notification-${n.id}`}>
      <div className={cn("neu-card group flex gap-4 p-4 transition-shadow hover:shadow-neu-hover sm:p-5", !n.read && "ring-1 ring-primary/20")}>
        <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-2xl", meta.tone)}><meta.icon className="h-5 w-5" aria-hidden /></span>
        <button type="button" onClick={() => onOpen(n)} className="min-w-0 flex-1 text-left">
          <span className="flex flex-wrap items-center gap-2">
            <span className={cn("text-sm", n.read ? "font-medium text-ink/80" : "font-bold text-ink")}>{n.title}</span>
            {!n.read && <span className="h-2 w-2 rounded-full bg-primary" aria-label="Unread" data-testid={`unread-dot-${n.id}`} />}
            <span className="eyebrow">{meta.label}</span>
          </span>
          <span className="mt-1 block text-sm text-muted">{n.message}</span>
          <span className="mt-1.5 block text-xs text-muted/80" title={formatDateTime(n.at)}>{relativeTime(n.at)}</span>
        </button>
        <div className="flex shrink-0 items-start gap-1">
          {!n.read && <Button variant="ghost" size="icon-sm" icon={Check} aria-label="Mark as read" onClick={() => onRead(n.id)} data-testid={`mark-read-${n.id}`} />}
          <Button variant="ghost" size="icon-sm" icon={Trash2} aria-label="Delete notification" className="hover:text-danger" onClick={() => onDelete(n)} data-testid={`delete-${n.id}`} />
        </div>
      </div>
    </motion.li>
  );
}

export default function Notifications() {
  const navigate = useNavigate();
  const { items, loading, error, reload, unreadCount, markRead, markAllRead, remove } = useNotifications();
  const [tab, setTab] = useState("all");
  const [toDelete, setToDelete] = useState(null);
  const visible = items.filter(NOTIFICATION_FILTERS[tab]);
  const tabs = TABS.map((t) => ({ ...t, count: t.value === "unread" ? unreadCount : undefined }));

  const open = (n) => {
    markRead(n.id);
    if (n.link) navigate(n.link);
  };

  return (
    <div data-testid="notifications-page">
      <PageHeader
        title="Notifications"
        subtitle={`${unreadCount} unread of ${items.length}`}
        breadcrumbs={[{ label: "Dashboard", to: "/dashboard" }, { label: "Notifications" }]}
        actions={<Button variant="secondary" icon={CheckCheck} disabled={!unreadCount} onClick={markAllRead} data-testid="mark-all-read">Mark all as read</Button>}
      />
      <Segmented options={tabs} value={tab} onChange={setTab} ariaLabel="Notification filters" testId="notification-tab" className="mb-6" />
      {loading ? (
        <div className="space-y-3">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-24 rounded-card" />)}</div>
      ) : error ? (
        <ErrorState message={error.message} onRetry={reload} />
      ) : visible.length === 0 ? (
        <div className="neu-card"><EmptyState icon={BellOff} title="Nothing here" message={EMPTY_COPY[tab]} testId={`notifications-empty-${tab}`} /></div>
      ) : (
        <ul className="space-y-3" data-testid="notification-list">
          <AnimatePresence initial={false}>
            {visible.map((n) => <NotificationItem key={n.id} n={n} onOpen={open} onRead={markRead} onDelete={setToDelete} />)}
          </AnimatePresence>
        </ul>
      )}
      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          remove(toDelete.id);
          setToDelete(null);
        }}
        title="Delete notification?"
        message={`"${toDelete?.title}" will be removed permanently.`}
        confirmLabel="Delete"
        testId="delete-notification-dialog"
      />
    </div>
  );
}
