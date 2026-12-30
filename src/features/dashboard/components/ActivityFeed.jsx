import { Link } from "react-router-dom";
import { Card, CardHeader } from "../../../components/common/Card";
import { TIMELINE_META } from "../../complaints/components/ComplaintTimeline";
import { relativeTime } from "../../../utils/formatDate";
import { cn } from "../../../utils/helpers";

export function ActivityFeed({ items, className }) {
  return (
    <Card className={className} data-testid="activity-feed">
      <CardHeader title="Activity" subtitle="Assignments, status changes and new reports" />
      <ol className="relative space-y-4 before:absolute before:bottom-2 before:left-[15px] before:top-2 before:w-px before:bg-line">
        {items.map((e, i) => {
          const meta = TIMELINE_META[e.type] || TIMELINE_META.status;
          return (
            <li key={`${e.complaintId}-${i}`} className="relative flex gap-3">
              <span className={cn("relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full ring-4 ring-surface", meta.tone)}>
                <meta.icon className="h-3.5 w-3.5" aria-hidden />
              </span>
              <div className="min-w-0 pt-0.5">
                <p className="text-sm text-ink">
                  <span className="font-semibold">{e.actor}</span> · {e.message}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  <Link to={`/complaints/${e.complaintId}`} className="font-semibold text-primary hover:underline dark:text-indigo-300">{e.complaintId}</Link> · {relativeTime(e.at)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}

export default ActivityFeed;
