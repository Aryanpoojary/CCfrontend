import { AlarmClock, Cpu, FilePlus2, RefreshCw, UserCheck } from "lucide-react";

export const NOTIFICATION_META = {
  complaint: { icon: FilePlus2, label: "New complaint", tone: "text-info bg-info/10" },
  assignment: { icon: UserCheck, label: "Assignment", tone: "text-secondary bg-secondary/10" },
  status: { icon: RefreshCw, label: "Status update", tone: "text-success bg-success/10" },
  sla: { icon: AlarmClock, label: "SLA warning", tone: "text-danger bg-danger/10" },
  system: { icon: Cpu, label: "System", tone: "text-slate-500 bg-slate-500/10 dark:text-slate-300" },
};

export const NOTIFICATION_FILTERS = {
  all: () => true,
  unread: (n) => !n.read,
  complaints: (n) => ["complaint", "status", "sla"].includes(n.type),
  assignments: (n) => n.type === "assignment",
  system: (n) => n.type === "system",
};
