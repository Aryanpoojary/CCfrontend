import { format, formatDistanceToNowStrict } from "date-fns";

export const formatDate = (date, pattern = "MMM d, yyyy") => (date ? format(new Date(date), pattern) : "—");

export const formatDateTime = (date) => formatDate(date, "MMM d, yyyy 'at' h:mm a");

export function relativeTime(date) {
  const diff = Date.now() - new Date(date).getTime();
  if (diff < 60_000) return "just now";
  return `${formatDistanceToNowStrict(new Date(date))} ago`;
}

export function timeAwareGreeting(date = new Date()) {
  const h = date.getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export const formatHours = (hours) => (hours < 24 ? `${hours.toFixed(1)}h` : `${(hours / 24).toFixed(1)}d`);

export function slaInfo(dueAt) {
  const diff = (new Date(dueAt) - Date.now()) / 36e5;
  return diff < 0
    ? { breached: true, label: `Overdue by ${formatHours(-diff)}` }
    : { breached: false, label: `Due in ${formatHours(diff)}` };
}
