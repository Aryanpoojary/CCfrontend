import { useTheme } from "../../hooks/useTheme";

export function useChartTheme() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return {
    grid: dark ? "rgba(163,154,145,0.12)" : "rgba(120,111,102,0.18)",
    axis: dark ? "#A39A91" : "#786F66",
    cursor: dark ? "rgba(163,154,145,0.08)" : "rgba(234,90,42,0.06)",
    tick: { fontSize: 11, fill: dark ? "#A39A91" : "#786F66" },
  };
}

export function ChartTooltip({ active, payload, label, unit = "" }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong min-w-[140px] rounded-xl px-3 py-2.5 text-xs">
      {label && <p className="mb-1.5 font-semibold text-ink">{label}</p>}
      {payload.filter((p) => p.value != null).map((p) => (
        <p key={p.dataKey || p.name} className="flex items-center justify-between gap-4 py-0.5 text-muted">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: p.color || p.payload?.fill }} />
            {p.name}
          </span>
          <span className="font-semibold tabular text-ink">{p.value}{unit}</span>
        </p>
      ))}
    </div>
  );
}

export function ChartLegend({ items }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-muted">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: i.color }} />
          {i.label}
        </li>
      ))}
    </ul>
  );
}
