import { useId } from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/helpers";

// Segmented control used for tabs, ranges and view toggles.
export function Segmented({ options, value, onChange, size = "md", ariaLabel, testId = "segmented", className }) {
  const layoutId = useId();
  return (
    <div role="tablist" aria-label={ariaLabel} className={cn("inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-field bg-canvas p-1 shadow-neu-in", className)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            type="button"
            aria-selected={active}
            aria-label={opt.label || opt.ariaLabel}
            onClick={() => onChange(opt.value)}
            data-testid={`${testId}-${opt.value}`}
            className={cn(
              "relative inline-flex shrink-0 items-center gap-1.5 rounded-[9px] font-semibold transition-colors",
              size === "sm" ? "h-7 px-2.5 text-xs" : "h-8 px-3 text-xs sm:text-sm",
              active ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            {active && (
              <motion.span layoutId={layoutId} className="absolute inset-0 rounded-[9px] bg-surface shadow-neu-sm" transition={{ type: "spring", stiffness: 450, damping: 34 }} />
            )}
            {opt.icon && <opt.icon className="relative h-4 w-4" aria-hidden />}
            {opt.label && <span className="relative">{opt.label}</span>}
            {opt.count != null && (
              <span className={cn("relative rounded-full px-1.5 text-[10px] tabular", active ? "bg-primary text-white" : "bg-ink/10")}>{opt.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default Segmented;
