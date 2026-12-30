import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartLegend, ChartTooltip, useChartTheme } from "./ChartKit";
import { CHART_COLORS } from "../../utils/constants";

export function StaffPerformanceChart({ data, height = 300, xKey = "name", series }) {
  const t = useChartTheme();
  const bars = series || [
    { key: "assigned", label: "Assigned", color: CHART_COLORS.primary },
    { key: "completed", label: "Completed", color: CHART_COLORS.accent },
  ];
  return (
    <div data-testid="staff-performance-chart">
      <ChartLegend items={bars.map((b) => ({ label: b.label, color: b.color }))} />
      <div style={{ height }} className="mt-3">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 200 }}>
          <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }} barGap={4}>
            <CartesianGrid stroke={t.grid} strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey={xKey} tick={t.tick} axisLine={false} tickLine={false} interval={0} />
            <YAxis tick={t.tick} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: t.cursor }} />
            {bars.map((b) => (
              <Bar key={b.key} dataKey={b.key} name={b.label} fill={b.color} radius={[6, 6, 0, 0]} maxBarSize={22} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default StaffPerformanceChart;
