import { motion } from "framer-motion";
import { Flag, FilePlus2, MessageSquare, RefreshCw, UserCheck } from "lucide-react";
import { formatDateTime, relativeTime } from "../../../utils/formatDate";
import { cn } from "../../../utils/helpers";
import { itemVariants, listVariants } from "../../../utils/motion";

export const TIMELINE_META = {
  created: { icon: FilePlus2, tone: "bg-info/15 text-info" },
  assigned: { icon: UserCheck, tone: "bg-secondary/15 text-secondary" },
  status: { icon: RefreshCw, tone: "bg-success/15 text-success" },
  priority: { icon: Flag, tone: "bg-warning/15 text-warning" },
  comment: { icon: MessageSquare, tone: "bg-accent/15 text-accent" },
};

export function ComplaintTimeline({ events }) {
  const ordered = [...events].reverse();
  return (
    <motion.ol variants={listVariants} initial="hidden" animate="show" className="relative space-y-5 before:absolute before:bottom-3 before:left-[17px] before:top-3 before:w-px before:bg-line" data-testid="complaint-timeline">
      {ordered.map((e, i) => {
        const meta = TIMELINE_META[e.type] || TIMELINE_META.status;
        return (
          <motion.li variants={itemVariants} key={`${e.at}-${i}`} className="relative flex gap-4" data-testid="timeline-event">
            <span className={cn("relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full ring-4 ring-surface", meta.tone)}>
              <meta.icon className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0 pt-1">
              <p className="text-sm font-medium text-ink">{e.message}</p>
              <p className="mt-0.5 text-xs text-muted" title={formatDateTime(e.at)}>
                by <span className="font-semibold">{e.actor}</span> · {relativeTime(e.at)}
              </p>
            </div>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}

export default ComplaintTimeline;
