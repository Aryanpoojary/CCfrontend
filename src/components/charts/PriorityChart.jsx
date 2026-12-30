import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartTooltip } from "./ChartKit";

// Generic donut; `colors` maps item name -> hex.
export function PriorityChart({ data, colors, centerLabel = "Active", height = 200 }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="flex min-w-0 flex-col items-center gap-5 sm:flex-row lg:flex-col 2xl:flex-row" data-testid="priority-chart">
      <div className="relative shrink-0" style={{ width: height, height }}>
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 200, height: 200 }}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius="64%" outerRadius="94%" paddingAngle={3} cornerRadius={6} stroke="none">
              {data.map((d) => <Cell key={d.name} fill={colors[d.name]} />)}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-2xl font-bold tabular text-ink">{total}</p>
            <p className="text-[11px] font-medium text-muted">{centerLabel}</p>
          </div>
        </div>
      </div>
      <ul className="w-full min-w-0 space-y-2.5 sm:w-auto sm:flex-1 lg:w-full lg:flex-none 2xl:w-auto 2xl:flex-1">
        {data.map((d) => (
          <li key={d.name} className="flex min-w-0 items-center gap-3 text-sm">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[d.name] }} />
            <span className="min-w-0 flex-1 truncate text-muted">{d.name}</span>
            <span className="font-semibold tabular text-ink">{d.value}</span>
            <span className="w-10 text-right text-xs tabular text-muted">{total ? Math.round((d.value / total) * 100) : 0}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PriorityChart;
