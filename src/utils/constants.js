export const APP_NAME = "CampusCare";
export const STORAGE_KEYS = {
  session: "campuscare.session",
  theme: "campuscare.theme",
  sidebar: "campuscare.sidebar-collapsed",
};

export const STATUSES = ["Open", "Assigned", "In Progress", "On Hold", "Resolved", "Closed"];
export const ACTIVE_STATUSES = ["Open", "Assigned", "In Progress", "On Hold"];
export const CLOSING_STATUSES = ["Resolved", "Closed"];
export const PRIORITIES = ["Low", "Medium", "High", "Critical"];
export const CATEGORIES = ["Electrical", "Plumbing", "HVAC", "Furniture", "Network/IT", "Cleaning", "Civil", "Safety"];
export const AVAILABILITY = ["Available", "Busy", "On Leave"];
export const ROOM_TYPES = ["Lab", "Classroom", "Office", "Restroom", "Hostel"];
export const QR_STATUSES = ["Active", "Missing", "Inactive"];
export const REPORTER_ROLES = ["Student", "Faculty", "Staff"];
export const PAGE_SIZES = [10, 25, 50];

export const DEPARTMENTS = ["Electrical", "Plumbing", "HVAC", "IT Services", "Civil Works", "Housekeeping", "Carpentry", "Safety"];

export const CATEGORY_DEPARTMENT = {
  Electrical: "Electrical",
  Plumbing: "Plumbing",
  HVAC: "HVAC",
  "Network/IT": "IT Services",
  Civil: "Civil Works",
  Cleaning: "Housekeeping",
  Furniture: "Carpentry",
  Safety: "Safety",
};

export const SLA_HOURS = { Critical: 4, High: 24, Medium: 72, Low: 168 };

export const DATE_RANGES = [
  { value: "7d", label: "Last 7 days", short: "7D" },
  { value: "30d", label: "Last 30 days", short: "30D" },
  { value: "90d", label: "Last 90 days", short: "90D" },
  { value: "12m", label: "Last 12 months", short: "12M" },
];

// Single source of truth for every semantic color used by badges and charts.
export const TONE_CLASSES = {
  info: { badge: "bg-primary/10 text-primary-dark dark:text-indigo-300 ring-primary/25", dot: "bg-primary" },
  violet: { badge: "bg-secondary/10 text-secondary dark:bg-white/10 dark:text-stone-200 ring-secondary/20 dark:ring-white/15", dot: "bg-secondary dark:bg-stone-300" },
  warning: { badge: "bg-warning/10 text-amber-700 dark:text-amber-300 ring-warning/30", dot: "bg-warning" },
  success: { badge: "bg-success/10 text-emerald-700 dark:text-emerald-300 ring-success/25", dot: "bg-success" },
  danger: { badge: "bg-danger/10 text-red-700 dark:text-red-300 ring-danger/25", dot: "bg-danger" },
  cyan: { badge: "bg-accent/15 text-lime-800 dark:text-lime-300 ring-accent/30", dot: "bg-accent" },
  primary: { badge: "bg-info/15 text-amber-900 dark:text-amber-200 ring-info/30", dot: "bg-info" },
  slate: { badge: "bg-stone-500/10 text-stone-600 dark:text-stone-300 ring-stone-500/20", dot: "bg-stone-400" },
};

export const BADGE_TONES = {
  status: { Open: "info", Assigned: "violet", "In Progress": "warning", "On Hold": "slate", Resolved: "success", Closed: "primary" },
  priority: { Low: "slate", Medium: "cyan", High: "warning", Critical: "danger" },
  availability: { Available: "success", Busy: "warning", "On Leave": "slate" },
  qr: { Active: "success", Missing: "danger", Inactive: "slate" },
};

export const PRIORITY_COLORS = { Low: "#A89F94", Medium: "#7A9A6B", High: "#E0A21B", Critical: "#D64545" };
export const STATUS_COLORS = { Open: "#EA5A2A", Assigned: "#3A3532", "In Progress": "#E0A21B", "On Hold": "#A89F94", Resolved: "#2F9E6E", Closed: "#B07D4F" };
export const CATEGORY_COLORS = {
  Electrical: "#E0A21B",
  Plumbing: "#B07D4F",
  HVAC: "#7A9A6B",
  Furniture: "#8C5A3C",
  "Network/IT": "#EA5A2A",
  Cleaning: "#2F9E6E",
  Civil: "#5C524A",
  Safety: "#D64545",
};
export const CHART_COLORS = { primary: "#EA5A2A", secondary: "#5C524A", accent: "#7A9A6B", success: "#2F9E6E", warning: "#E0A21B", danger: "#D64545" };

export const TAG_COLORS = ["#EA5A2A", "#E0A21B", "#7A9A6B", "#2F9E6E", "#B07D4F", "#D64545", "#8C5A3C", "#C2410C", "#5C524A", "#A89F94"];

export const toneFor = (kind, value) => BADGE_TONES[kind]?.[value] || "slate";
