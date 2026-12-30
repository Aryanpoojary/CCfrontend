import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Select } from "../../../components/common/Input";
import { PRIORITIES, STATUSES } from "../../../utils/constants";
import { getCategoryNames } from "../../../services/settingsService";

export const EMPTY_FILTERS = { status: "", priority: "", category: "", building: "", from: "", to: "" };

const LABELS = { status: "Status", priority: "Priority", category: "Category", building: "Building", from: "From", to: "To" };

export function ComplaintFilters({ filters, onChange, buildings }) {
  const set = (key) => (e) => onChange(key, e.target.value);
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6" data-testid="complaint-filters">
      <Select aria-label="Status" placeholder="All statuses" options={STATUSES} value={filters.status} onChange={set("status")} data-testid="filter-status" />
      <Select aria-label="Priority" placeholder="All priorities" options={PRIORITIES} value={filters.priority} onChange={set("priority")} data-testid="filter-priority" />
      <Select aria-label="Category" placeholder="All categories" options={getCategoryNames()} value={filters.category} onChange={set("category")} data-testid="filter-category" />
      <Select aria-label="Building" placeholder="All buildings" options={buildings.map((b) => ({ value: b.id, label: b.name }))} value={filters.building} onChange={set("building")} data-testid="filter-building" />
      <input type="date" aria-label="Created from" className="field" value={filters.from} max={filters.to || undefined} onChange={set("from")} data-testid="filter-date-from" />
      <input type="date" aria-label="Created to" className="field" value={filters.to} min={filters.from || undefined} onChange={set("to")} data-testid="filter-date-to" />
    </div>
  );
}

export function FilterChips({ filters, buildings, onRemove }) {
  const active = Object.entries(filters).filter(([, v]) => v);
  const display = (k, v) => (k === "building" ? buildings.find((b) => b.id === v)?.name || v : v);
  return (
    <div className="flex flex-wrap gap-2" data-testid="filter-chips">
      <AnimatePresence>
        {active.map(([k, v]) => (
          <motion.button
            key={k}
            type="button"
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={() => onRemove(k)}
            aria-label={`Remove ${LABELS[k]} filter`}
            data-testid={`filter-chip-${k}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-primary/20 transition-colors hover:bg-primary/20 dark:text-indigo-300"
          >
            {LABELS[k]}: {display(k, v)} <X className="h-3 w-3" />
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default ComplaintFilters;
