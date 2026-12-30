import { format, startOfDay, startOfMonth, subDays, subMonths } from "date-fns";
import { complaintService } from "./complaintService";
import { staffService } from "./staffService";
import { buildingService } from "./buildingService";
import { satisfactionSurvey } from "../mocks/analytics";
import { CATEGORIES, CLOSING_STATUSES } from "../utils/constants";

const DAY = 864e5;
const CONFIG = {
  "7d": { days: 7, buckets: 7, label: "EEE" },
  "30d": { days: 30, buckets: 10, label: "MMM d" },
  "90d": { days: 90, buckets: 13, label: "MMM d" },
  "12m": { months: 12, label: "MMM" },
};

const round1 = (n) => (n == null ? null : Math.round(n * 10) / 10);
const within = (t, [start, end]) => t != null && t >= start && t <= end;

const createdAt = (c) => new Date(c.createdAt).getTime();
const resolvedAt = (c) => {
  if (!CLOSING_STATUSES.includes(c.status)) return null;
  const ev = (c.timeline || []).find((e) => e.type === "status" && (e.message?.includes("Resolved") || e.message?.includes("Closed")));
  if (ev?.at) return new Date(ev.at).getTime();
  return c.updatedAt ? new Date(c.updatedAt).getTime() : null;
};

function avgResolutionHours(list) {
  const hours = list.map((c) => {
    const r = resolvedAt(c);
    const cr = createdAt(c);
    return r && cr ? (r - cr) / 36e5 : null;
  }).filter((h) => h != null && h >= 0);
  return hours.length ? hours.reduce((s, h) => s + h, 0) / hours.length : null;
}

// offset 0 = current window, 1 = the equal-length window before it.
function windowFor(range, now, offset = 0) {
  const c = CONFIG[range] || CONFIG["30d"];
  if (c.months) {
    const start = startOfMonth(subMonths(now, c.months * (offset + 1) - 1)).getTime();
    const end = offset ? startOfMonth(subMonths(now, c.months * offset - 1)).getTime() - 1 : now;
    return [start, end];
  }
  const start = startOfDay(subDays(now, c.days - 1)).getTime() - c.days * DAY * offset;
  return [start, offset ? start + c.days * DAY - 1 : now];
}

function monthBuckets(now, count = 12) {
  return Array.from({ length: count }, (_, i) => {
    const start = startOfMonth(subMonths(now, count - 1 - i)).getTime();
    const end = i === count - 1 ? now : startOfMonth(subMonths(now, count - 2 - i)).getTime() - 1;
    return { label: format(start, "MMM"), range: [start, end] };
  });
}

function bucketsFor(range, now) {
  const c = CONFIG[range] || CONFIG["30d"];
  if (c.months) return monthBuckets(now, c.months);
  const [start] = windowFor(range, now);
  const size = (now - start) / c.buckets;
  return Array.from({ length: c.buckets }, (_, i) => {
    const s = start + size * i;
    return { label: format(s, c.label), range: [s, s + size] };
  });
}

function kpisFor(list, win, now) {
  const created = list.filter((c) => within(createdAt(c), win));
  const resolved = list.filter((c) => within(resolvedAt(c), win));
  const slaMet = created.filter((c) => (resolvedAt(c) ?? now) <= new Date(c.slaDueAt).getTime()).length;
  const reopened = created.filter((c) => (c.timeline || []).some((e) => /from (Resolved|Closed) to/.test(e.message))).length;
  const closing = created.filter((c) => CLOSING_STATUSES.includes(c.status)).length;
  return {
    count: created.length,
    avgResolution: avgResolutionHours(resolved),
    sla: created.length ? (slaMet / created.length) * 100 : null,
    reopen: closing ? (reopened / closing) * 100 : created.length ? 0 : null,
  };
}

const diff = (cur, prev) => (cur == null || prev == null ? null : round1(cur - prev));

async function build(range) {
  const now = Date.now();
  const [all, staffList, locationData] = await Promise.all([
    complaintService.getComplaints().catch(() => []),
    staffService.getStaff().catch(() => []),
    buildingService.getLocationOptions().catch(() => ({ buildings: [], rooms: [] })),
  ]);

  const win = windowFor(range, now);
  const cur = kpisFor(all, win, now);
  const prev = kpisFor(all, windowFor(range, now, 1), now);
  const inRange = all.filter((c) => within(createdAt(c), win));

  const byStaff = new Map();
  inRange.filter((c) => c.assignedStaffId).forEach((c) => {
    const row = byStaff.get(c.assignedStaffId) || { assigned: 0, completed: 0 };
    row.assigned += 1;
    if (CLOSING_STATUSES.includes(c.status)) row.completed += 1;
    byStaff.set(c.assignedStaffId, row);
  });

  const CATEGORY_COLORS = {
    Electrical: "#EA5A2A",
    Plumbing: "#2B6CB0",
    Carpentry: "#B07D4F",
    HVAC: "#2F9E6E",
    Cleaning: "#7A9A6B",
    IT: "#6366F1",
    Other: "#A89F94",
  };

  const categories = CATEGORIES.map((cat) => ({
    name: cat,
    color: CATEGORY_COLORS[cat] || "#A89F94",
    value: inRange.filter((c) => c.category === cat).length,
  })).filter((d) => d.value > 0);

  const buildings = (locationData?.buildings || []).map((b) => ({
    name: b.name,
    value: inRange.filter((c) => c.buildingId === b.id).length,
  })).sort((a, b) => b.value - a.value);

  return {
    total: cur.count,
    kpis: {
      avgResolution: { value: round1(cur.avgResolution) ?? 0, delta: prev.avgResolution ? round1(((cur.avgResolution - prev.avgResolution) / prev.avgResolution) * 100) : null },
      sla: { value: round1(cur.sla) ?? 0, delta: diff(cur.sla, prev.sla) },
      reopen: { value: round1(cur.reopen) ?? 0, delta: diff(cur.reopen, prev.reopen) },
      satisfaction: satisfactionSurvey[range] || { value: 4.8, delta: 0.2 },
    },
    resolutionTrend: bucketsFor(range, now).map((b) => ({
      label: b.label,
      hours: round1(avgResolutionHours(all.filter((c) => within(resolvedAt(c), b.range)))),
      target: 24,
    })),
    byCategory: categories.length ? categories : [{ name: "Other", color: "#A89F94", value: 0 }],
    byBuilding: buildings,
    monthly: monthBuckets(now).map((m) => ({
      month: m.label,
      opened: all.filter((c) => within(createdAt(c), m.range)).length,
      resolved: all.filter((c) => within(resolvedAt(c), m.range)).length,
      critical: all.filter((c) => c.priority === "Critical" && within(createdAt(c), m.range)).length,
    })),
    staffPerformance: [...byStaff.entries()]
      .map(([id, row]) => {
        const member = (staffList || []).find((s) => s.id === id);
        const name = member?.name || "Technician";
        const [first, last = ""] = name.split(" ");
        return { name: `${first} ${last[0] ? last[0] + "." : ""}`, ...row };
      })
      .sort((a, b) => b.assigned - a.assigned || a.name.localeCompare(b.name))
      .slice(0, 8),
  };
}

export const analyticsService = {
  getAnalytics: async (range) => await build(range),
  exportReport: async (range) => ({ fileName: `campuscare-analytics-${range}.csv` }),

  async campusSnapshot() {
    const [complaints, locationData] = await Promise.all([
      complaintService.getComplaints().catch(() => []),
      buildingService.getLocationOptions().catch(() => ({ buildings: [], rooms: [] })),
    ]);
    const now = Date.now();
    const met = complaints.filter((c) => (resolvedAt(c) ?? now) <= new Date(c.slaDueAt).getTime()).length;
    return {
      buildings: locationData.buildings.length,
      roomsTagged: locationData.rooms.length,
      slaMet: complaints.length ? Math.round((met / complaints.length) * 100) : 0,
    };
  },
};
