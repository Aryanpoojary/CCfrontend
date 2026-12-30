import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, CardHeader } from "../../../components/common/Card";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { Thumbnail } from "../../../components/common/Thumbnail";
import { relativeTime } from "../../../utils/formatDate";

export function RecentComplaints({ items, className }) {
  const navigate = useNavigate();
  return (
    <Card className={className} data-testid="recent-complaints">
      <CardHeader
        title="Recent Complaints"
        subtitle="Latest reports across campus"
        action={<Link to="/complaints" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline dark:text-indigo-300" data-testid="recent-view-all">View all <ArrowRight className="h-4 w-4" /></Link>}
      />
      <ul className="-mx-2 divide-y divide-line/50">
        {items.map((c) => (
          <li key={c.id}>
            <button type="button" onClick={() => navigate(`/complaints/${c.id}`)} className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-primary/[0.04]" data-testid={`recent-complaint-${c.id}`}>
              <Thumbnail src={c.images[0]} category={c.category} alt={c.title} className="h-11 w-11" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{c.title}</p>
                <p className="truncate text-xs text-muted">{c.id} · {c.building?.name} · {relativeTime(c.createdAt)}</p>
              </div>
              <div className="hidden flex-col items-end gap-1 sm:flex">
                <StatusBadge value={c.status} />
                <StatusBadge kind="priority" value={c.priority} />
              </div>
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default RecentComplaints;
