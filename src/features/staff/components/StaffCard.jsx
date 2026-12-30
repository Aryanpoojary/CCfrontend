import { Star } from "lucide-react";
import { Card } from "../../../components/common/Card";
import { Avatar } from "../../../components/common/Avatar";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { ProgressRing } from "../../../components/common/Progress";

export const scoreColor = (s) => (s >= 85 ? "#2F9E6E" : s >= 70 ? "#EA5A2A" : "#E0A21B");

export function StaffCard({ member: m, onOpen }) {
  return (
    <Card hover onClick={() => onOpen(m)} className="flex flex-col" data-testid={`staff-card-${m.id}`}>
      <div className="flex items-start justify-between gap-3">
        <Avatar name={m.name} size="lg" />
        <StatusBadge kind="availability" value={m.availability} />
      </div>
      <h3 className="mt-4 text-base font-semibold text-ink">{m.name}</h3>
      <p className="text-sm text-muted">{m.department}</p>
      <p className="mt-1 flex items-center gap-1 text-xs text-muted">
        <Star className="h-3.5 w-3.5 fill-warning text-warning" />
        <span className="font-semibold text-ink">{m.rating || "New"}</span> rating
      </p>
      <div className="mt-5 flex items-center gap-4 rounded-panel bg-canvas p-3 shadow-neu-in">
        <ProgressRing value={m.performanceScore} size={52} color={scoreColor(m.performanceScore)} label={`Performance score ${m.performanceScore}`} />
        <div className="grid flex-1 grid-cols-2 gap-2 text-center">
          <div>
            <p className="text-lg font-bold tabular text-ink">{m.assignedJobs}</p>
            <p className="text-[11px] text-muted">Active</p>
          </div>
          <div>
            <p className="text-lg font-bold tabular text-ink">{m.completedJobs}</p>
            <p className="text-[11px] text-muted">Completed</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default StaffCard;
