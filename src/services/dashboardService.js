import { format, startOfDay, subDays } from "date-fns";
import { complaintService } from "./complaintService";
import { DASHBOARD_CONFIG } from "../mocks/dashboard";
import { CLOSING_STATUSES, PRIORITIES } from "../utils/constants";

const WEEK = 7 * 864e5;
const isActive = (c) => ["Open", "Assigned", "In Progress", "On Hold"].includes(c.status);
const createdAt = (c) => new Date(c.createdAt).getTime();
const resolvedAt = (c) => {
  if (!CLOSING_STATUSES.includes(c.status)) return null;
  // If timeline has status change to Resolved/Closed, use that timestamp
  const ev = (c.timeline || []).find((e) => e.type === "status" && (e.message?.includes("Resolved") || e.message?.includes("Closed")));
  if (ev?.at) return new Date(ev.at).getTime();
  return c.updatedAt ? new Date(c.updatedAt).getTime() : null;
};

export const dashboardService = {
  async getDashboard() {
    const all = await complaintService.getComplaints();
    const active = all.filter(isActive);
    const now = Date.now();
    const byNewest = [...all].sort((a, b) => createdAt(b) - createdAt(a));

    const activity = all
      .flatMap((c) => (c.timeline || []).map((e) => ({ ...e, complaintId: c.id, complaintTitle: c.title })))
      .sort((a, b) => new Date(b.at) - new Date(a.at))
      .slice(0, DASHBOARD_CONFIG.activityLimit);

    const alerts = active
      .filter((c) => c.priority === "Critical" || (c.priority === "High" && new Date(c.slaDueAt) < now))
      .sort((a, b) => new Date(a.slaDueAt) - new Date(b.slaDueAt))
      .slice(0, DASHBOARD_CONFIG.alertLimit);

    const resolvedComplaints = all.filter((c) => CLOSING_STATUSES.includes(c.status));
    const resolutionTimes = resolvedComplaints.map((c) => {
      const r = resolvedAt(c);
      const cr = createdAt(c);
      return r && cr && r >= cr ? (r - cr) / 36e5 : null;
    }).filter((h) => h != null);
    const avgResolution = resolutionTimes.length ? resolutionTimes.reduce((a, b) => a + b, 0) / resolutionTimes.length : 0;

    return {
      stats: {
        total: all.length,
        open: all.filter((c) => c.status === "Open" || c.status === "Assigned").length,
        inProgress: all.filter((c) => c.status === "In Progress").length,
        resolved: resolvedComplaints.length,
        avgResolution: Math.round(avgResolution * 10) / 10,
        critical: active.filter((c) => c.priority === "Critical").length,
      },
      activeCount: active.length,
      deltas: {},
      recent: byNewest.slice(0, DASHBOARD_CONFIG.recentLimit),
      activity,
      alerts,
      priority: PRIORITIES.map((name) => ({ name, value: active.filter((c) => c.priority === name).length })),
      unassigned: active.filter((c) => !c.assignedStaffId),
    };
  },

  async getTrend(range) {
    const all = await complaintService.getComplaints().catch(() => []);
    const days = DASHBOARD_CONFIG.trendDays[range] || 7;
    const today = startOfDay(new Date());

    return Array.from({ length: days }, (_, i) => {
      const day = subDays(today, days - 1 - i);
      const key = day.getTime();
      const sameDay = (t) => t != null && startOfDay(t).getTime() === key;
      return {
        date: day.toISOString(),
        label: format(day, "MMM d"),
        created: all.filter((c) => sameDay(createdAt(c))).length,
        resolved: all.filter((c) => sameDay(resolvedAt(c))).length,
      };
    });
  },
};
