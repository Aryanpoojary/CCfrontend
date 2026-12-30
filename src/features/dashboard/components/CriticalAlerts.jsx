import { useNavigate } from "react-router-dom";
import { ShieldCheck, Siren } from "lucide-react";
import { Card } from "../../../components/common/Card";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { slaInfo } from "../../../utils/formatDate";
import { cn } from "../../../utils/helpers";

export function CriticalAlerts({ items, className }) {
  const navigate = useNavigate();
  return (
    <Card className={cn("relative overflow-hidden", className)} data-testid="critical-alerts">
      <span className="absolute inset-y-0 left-0 w-1 bg-danger" aria-hidden />
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-danger opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-danger" />
          </span>
          <h3 className="text-base font-semibold text-ink">Critical Alerts</h3>
        </div>
        <span className="rounded-full bg-danger/10 px-2.5 py-0.5 text-xs font-bold text-red-600 tabular dark:text-red-300">{items.length}</span>
      </div>
      {items.length === 0 ? (
        <p className="flex items-center gap-2 py-6 text-sm text-muted"><ShieldCheck className="h-4 w-4 text-success" /> No critical issues right now.</p>
      ) : (
        <ul className="space-y-2.5">
          {items.map((c) => {
            const sla = slaInfo(c.slaDueAt);
            return (
              <li key={c.id}>
                <button type="button" onClick={() => navigate(`/complaints/${c.id}`)} className="w-full rounded-xl bg-danger/[0.05] p-3 text-left ring-1 ring-danger/15 transition-colors hover:bg-danger/10" data-testid={`critical-alert-${c.id}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-ink">{c.id}</span>
                    <StatusBadge kind="priority" value={c.priority} />
                  </div>
                  <p className="mt-1 truncate text-sm font-medium text-ink">{c.title}</p>
                  <p className={cn("mt-1 flex items-center gap-1.5 text-xs font-semibold", sla.breached ? "text-red-600 dark:text-red-400" : "text-amber-600 dark:text-amber-400")}>
                    <Siren className="h-3.5 w-3.5" /> {sla.label} · {c.building?.code}
                  </p>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

export default CriticalAlerts;
