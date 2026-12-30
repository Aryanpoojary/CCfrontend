import { MapPin } from "lucide-react";
import { Card } from "../../../components/common/Card";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { Thumbnail } from "../../../components/common/Thumbnail";
import { Avatar } from "../../../components/common/Avatar";
import { Menu } from "../../../components/common/Menu";
import { relativeTime } from "../../../utils/formatDate";

export function ComplaintCard({ complaint: c, onOpen, onPreview, menuItems }) {
  return (
    <Card hover onClick={() => onOpen(c)} className="flex flex-col p-4" data-testid={`complaint-card-${c.id}`}>
      <div className="relative">
        <Thumbnail src={c.images[0]} category={c.category} alt={c.title} className="h-36 w-full rounded-panel" onClick={() => onPreview(c)} testId={`card-thumb-${c.id}`} />
        <div className="absolute left-2 top-2"><StatusBadge kind="priority" value={c.priority} className="bg-white/90 dark:bg-slate-900/80" /></div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-primary dark:text-indigo-300">{c.id}</span>
        <div onClick={(e) => e.stopPropagation()}><Menu items={menuItems} label={`Actions for ${c.id}`} testId={`card-actions-${c.id}`} /></div>
      </div>
      <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-ink">{c.title}</h3>
      <p className="mt-1.5 flex items-center gap-1 text-xs text-muted"><MapPin className="h-3.5 w-3.5" /> {c.building?.name} · {c.room?.number}</p>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-line/50 pt-3 mt-4">
        <StatusBadge value={c.status} />
        <span className="flex items-center gap-2 text-xs text-muted">
          {c.staff && <Avatar name={c.staff.name} size="xs" />}
          {relativeTime(c.createdAt)}
        </span>
      </div>
    </Card>
  );
}

export default ComplaintCard;
