import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartLegend, ChartTooltip, useChartTheme } from "./ChartKit";
import { CHART_COLORS } from "../../utils/constants";

export function ComplaintTrendChart({ data, height = 280 }) {
  const t = useChartTheme();
  return (
    <div data-testid="complaint-trend-chart">
      <ChartLegend items={[{ label: "New complaints", color: CHART_COLORS.primary }, { label: "Resolved", color: CHART_COLORS.accent }]} />
      <div style={{ height }} className="mt-3">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 200 }}>
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="trendCreated" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.primary} stopOpacity={0.35} />
                <stop offset="100%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="trendResolved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.accent} stopOpacity={0.3} />
                <stop offset="100%" stopColor={CHART_COLORS.accent} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={t.grid} strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="label" tick={t.tick} axisLine={false} tickLine={false} minTickGap={28} />
            <YAxis tick={t.tick} axisLine={false} tickLine={false} allowDecimals={false} domain={[0, (dataMax) => Math.max(dataMax, 4)]} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: t.axis, strokeDasharray: "4 4" }} />
            <Area type="monotone" dataKey="created" name="New complaints" stroke={CHART_COLORS.primary} strokeWidth={2.5} fill="url(#trendCreated)" dot={{ r: 3, fill: CHART_COLORS.primary }} activeDot={{ r: 5 }} />
            <Area type="monotone" dataKey="resolved" name="Resolved" stroke={CHART_COLORS.accent} strokeWidth={2.5} fill="url(#trendResolved)" dot={{ r: 3, fill: CHART_COLORS.accent }} activeDot={{ r: 5 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ComplaintTrendChart;
