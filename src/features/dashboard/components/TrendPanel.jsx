import { useState } from "react";
import { Card, CardHeader } from "../../../components/common/Card";
import { Segmented } from "../../../components/common/Segmented";
import { Skeleton } from "../../../components/common/Loader";
import { ErrorState } from "../../../components/common/States";
import { ComplaintTrendChart } from "../../../components/charts/ComplaintTrendChart";
import { dashboardService } from "../../../services/dashboardService";
import { useAsync } from "../../../hooks/useAsync";
import { DATE_RANGES } from "../../../utils/constants";

const OPTIONS = DATE_RANGES.slice(0, 3).map((r) => ({ value: r.value, label: r.short }));

export function TrendPanel({ className }) {
  const [range, setRange] = useState("30d");
  const { data, loading, error, reload } = useAsync(() => dashboardService.getTrend(range), [range]);
  return (
    <Card className={className}>
      <CardHeader title="Complaint Trend" subtitle="New vs resolved complaints" action={<Segmented size="sm" options={OPTIONS} value={range} onChange={setRange} ariaLabel="Trend range" testId="trend-range" />} />
      {loading ? <Skeleton className="h-[300px] w-full rounded-panel" /> : error ? <ErrorState onRetry={reload} className="shadow-none" /> : <ComplaintTrendChart data={data} />}
    </Card>
  );
}

export default TrendPanel;
