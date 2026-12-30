import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";
import { useCountUp } from "../../hooks/useCountUp";
import { cn } from "../../utils/helpers";
import { itemVariants, listVariants } from "../../utils/motion";

export function MetricCard({ label, value, decimals = 0, suffix = "", delta, deltaSuffix = "%", goodWhen = "up", icon: Icon, color = "#EA5A2A", deltaLabel = "vs last week", testId }) {
  const animated = useCountUp(value);
  const good = goodWhen === "up" ? delta >= 0 : delta <= 0;
  const TrendIcon = delta >= 0 ? TrendingUp : TrendingDown;
  return (
    <motion.div variants={itemVariants} whileHover={{ y: -4 }} className="neu-card group p-5 transition-shadow duration-300 hover:shadow-neu-hover" data-testid={testId}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted">{label}</p>
        <span className="grid h-10 w-10 place-items-center rounded-2xl shadow-neu-in" style={{ color }}>
          <Icon className="h-[18px] w-[18px]" aria-hidden />
        </span>
      </div>
      <p className="mt-2 text-3xl font-bold tracking-tight tabular text-ink" data-testid={testId && `${testId}-value`}>
        {animated.toFixed(decimals)}
        {suffix && <span className="ml-0.5 text-lg font-semibold text-muted">{suffix}</span>}
      </p>
      {delta != null && (
        <p className="mt-2 flex items-center gap-1.5 text-xs">
          <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold", good ? "bg-success/10 text-emerald-600 dark:text-emerald-400" : "bg-danger/10 text-red-600 dark:text-red-400")}>
            <TrendIcon className="h-3.5 w-3.5" aria-hidden />
            {delta > 0 ? "+" : ""}
            {delta}
            {deltaSuffix}
          </span>
          <span className="text-muted">{deltaLabel}</span>
        </p>
      )}
    </motion.div>
  );
}

export function AnalyticsCards({ items, className }) {
  return (
    <motion.div variants={listVariants} initial="hidden" animate="show" className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-4", className)}>
      {items.map(({ key, ...item }) => <MetricCard key={key} testId={`metric-${key}`} {...item} />)}
    </motion.div>
  );
}

export default AnalyticsCards;
