import { motion } from "framer-motion";
import { AlertOctagon, CheckCircle2, CircleDot, Clock, Inbox, Loader } from "lucide-react";
import { MetricCard } from "../../../components/charts/AnalyticsCards";
import { listVariants } from "../../../utils/motion";

export function StatsCards({ stats, deltas }) {
  const cards = [
    { key: "total", label: "Total Complaints", value: stats.total, icon: Inbox, color: "#5C524A", delta: deltas.total, goodWhen: "down" },
    { key: "open", label: "Open", value: stats.open, icon: CircleDot, color: "#EA5A2A", delta: deltas.open, goodWhen: "down" },
    { key: "inProgress", label: "In Progress", value: stats.inProgress, icon: Loader, color: "#E0A21B", delta: deltas.inProgress, goodWhen: "up" },
    { key: "resolved", label: "Resolved", value: stats.resolved, icon: CheckCircle2, color: "#2F9E6E", delta: deltas.resolved, goodWhen: "up" },
    { key: "avgResolution", label: "Avg Resolution", value: stats.avgResolution, decimals: 1, suffix: "h", icon: Clock, color: "#7A9A6B", delta: deltas.avgResolution, goodWhen: "down" },
    { key: "critical", label: "Critical", value: stats.critical, icon: AlertOctagon, color: "#D64545", delta: deltas.critical, goodWhen: "down" },
  ];
  return (
    <motion.div variants={listVariants} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6" data-testid="stats-cards">
      {cards.map(({ key, ...c }) => <MetricCard key={key} testId={`stat-${key}`} {...c} />)}
    </motion.div>
  );
}

export default StatsCards;
