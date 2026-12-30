import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardHeader } from "../../../components/common/Card";
import { ChartLegend, ChartTooltip, useChartTheme } from "../../../components/charts/ChartKit";
import { PriorityChart } from "../../../components/charts/PriorityChart";
import { StaffPerformanceChart } from "../../../components/charts/StaffPerformanceChart";
import { CHART_COLORS } from "../../../utils/constants";

const NoData = () => <p className="py-16 text-center text-sm text-muted">No complaints in this period.</p>;

const MARGIN = { top: 8, right: 12, left: -16, bottom: 0 };

function ResolutionChart({ data }) {
  const t = useChartTheme();
  return (
    <>
      <ChartLegend items={[{ label: "Avg hours", color: CHART_COLORS.primary }, { label: "24h target", color: CHART_COLORS.danger }]} />
      <div className="mt-3 h-[260px]" data-testid="resolution-chart">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 200 }}>
          <LineChart data={data} margin={MARGIN}>
            <CartesianGrid stroke={t.grid} strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="label" tick={t.tick} axisLine={false} tickLine={false} minTickGap={20} />
            <YAxis tick={t.tick} axisLine={false} tickLine={false} />
            <Tooltip content={<ChartTooltip unit="h" />} cursor={{ stroke: t.axis, strokeDasharray: "4 4" }} />
            <ReferenceLine y={24} stroke={CHART_COLORS.danger} strokeDasharray="6 4" />
            <Line type="monotone" dataKey="hours" name="Avg hours" connectNulls stroke={CHART_COLORS.primary} strokeWidth={3} dot={{ r: 3, strokeWidth: 0, fill: CHART_COLORS.primary }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

function BuildingChart({ data }) {
  const t = useChartTheme();
  return (
    <div className="h-[300px]" data-testid="building-chart">
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 200 }}>
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 8, bottom: 0 }}>
          <CartesianGrid stroke={t.grid} strokeDasharray="4 4" horizontal={false} />
          <XAxis type="number" tick={t.tick} axisLine={false} tickLine={false} allowDecimals={false} />
          <YAxis type="category" dataKey="name" tick={t.tick} axisLine={false} tickLine={false} width={130} />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: t.cursor }} />
          <Bar dataKey="value" name="Complaints" radius={[0, 8, 8, 0]} maxBarSize={18}>
            {data.map((d, i) => <Cell key={d.name} fill={i < 3 ? CHART_COLORS.secondary : CHART_COLORS.primary} fillOpacity={1 - i * 0.07} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

const MONTHLY = [
  { key: "opened", label: "Opened", color: CHART_COLORS.primary },
  { key: "resolved", label: "Resolved", color: CHART_COLORS.success },
  { key: "critical", label: "Critical", color: CHART_COLORS.danger },
];

function MonthlyChart({ data }) {
  const t = useChartTheme();
  return (
    <>
      <ChartLegend items={MONTHLY.map((m) => ({ label: m.label, color: m.color }))} />
      <div className="mt-3 h-[280px]" data-testid="monthly-chart">
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 200 }}>
          <LineChart data={data} margin={MARGIN}>
            <CartesianGrid stroke={t.grid} strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="month" tick={t.tick} axisLine={false} tickLine={false} />
            <YAxis tick={t.tick} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: t.axis, strokeDasharray: "4 4" }} />
            {MONTHLY.map((m) => <Line key={m.key} type="monotone" dataKey={m.key} name={m.label} stroke={m.color} strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />)}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}

export function Charts({ data }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card><CardHeader title="Resolution Time Trend" subtitle="Average hours to resolve" /><ResolutionChart data={data.resolutionTrend} /></Card>
      <Card><CardHeader title="Complaints by Category" subtitle="Share of complaints in this period" />{data.byCategory.length ? <PriorityChart data={data.byCategory} colors={Object.fromEntries(data.byCategory.map((d) => [d.name, d.color]))} centerLabel="Total" height={210} /> : <NoData />}</Card>
      <Card><CardHeader title="Complaints by Building" subtitle="Highest volume first" /><BuildingChart data={data.byBuilding} /></Card>
      <Card><CardHeader title="Staff Performance" subtitle="Top 8 by assigned jobs in this period" />{data.staffPerformance.length ? <StaffPerformanceChart data={data.staffPerformance} height={280} /> : <NoData />}</Card>
      <Card className="lg:col-span-2"><CardHeader title="Monthly Trends" subtitle="Last 12 months" /><MonthlyChart data={data.monthly} /></Card>
    </div>
  );
}

export default Charts;
