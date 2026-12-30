import { motion } from "framer-motion";
import { CalendarDays, Sparkles } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { formatDate, timeAwareGreeting } from "../../../utils/formatDate";
import { itemVariants } from "../../../utils/motion";

export function HeroCard({ activeCount, criticalCount, unassignedCount, resolvedCount }) {
  const { user } = useAuth();
  return (
    <motion.section variants={itemVariants} className="gradient-primary relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-card p-6 text-white shadow-glow sm:p-8" data-testid="dashboard-hero">
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl" aria-hidden />
      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
          <CalendarDays className="h-3.5 w-3.5" /> {formatDate(new Date(), "EEEE, MMMM d, yyyy")}
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl" data-testid="dashboard-greeting">
          {timeAwareGreeting()}, {user?.name?.split(" ")[0] || "Admin"}
        </h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-indigo-100 sm:text-base" data-testid="dashboard-summary">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span><span className="font-bold text-white tabular">{activeCount}</span> active complaints need attention · <span className="font-bold text-white tabular">{criticalCount}</span> critical</span>
        </p>
      </div>
      <div className="relative grid grid-cols-3 gap-3">
        {[["Unassigned", unassignedCount], ["Critical", criticalCount], ["Resolved", resolvedCount]].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md">
            <p className="text-2xl font-bold tabular">{value}</p>
            <p className="text-xs text-indigo-100/80">{label}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}

export default HeroCard;
