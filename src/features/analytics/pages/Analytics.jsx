import { useState } from "react";
import toast from "react-hot-toast";
import { Download } from "lucide-react";
import { PageHeader } from "../../../components/layout/PageHeader";
import { Button } from "../../../components/common/Button";
import { Segmented } from "../../../components/common/Segmented";
import { Skeleton, SkeletonCard } from "../../../components/common/Loader";
import { ErrorState } from "../../../components/common/States";
import { KPISection } from "../components/KPISection";
import { Charts } from "../components/Charts";
import { analyticsService } from "../../../services/analyticsService";
import { useAsync } from "../../../hooks/useAsync";
import { DATE_RANGES } from "../../../utils/constants";

function AnalyticsSkeleton() {
  return (
    <div className="space-y-6" data-testid="analytics-skeleton">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <SkeletonCard key={i} lines={2} />)}</div>
      <div className="grid gap-6 lg:grid-cols-2">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-[360px] rounded-card" />)}</div>
    </div>
  );
}

export default function Analytics() {
  const [range, setRange] = useState("30d");
  const [exporting, setExporting] = useState(false);
  const { data, loading, error, reload } = useAsync(() => analyticsService.getAnalytics(range), [range]);
  const rangeLabel = DATE_RANGES.find((r) => r.value === range).label;

  const exportReport = async () => {
    setExporting(true);
    try {
      const { fileName } = await analyticsService.exportReport(range);
      toast.success(`Report ready: ${fileName}`);
    } catch {
      toast.error("Export failed, please try again");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div data-testid="analytics-page">
      <PageHeader
        title="Analytics"
        subtitle={loading || !data ? `Maintenance performance · ${rangeLabel}` : `${data.total} complaints raised · ${rangeLabel}`}
        breadcrumbs={[{ label: "Dashboard", to: "/dashboard" }, { label: "Analytics" }]}
        actions={
          <>
            <Segmented ariaLabel="Date range" value={range} onChange={setRange} testId="analytics-range" options={DATE_RANGES.map((r) => ({ value: r.value, label: r.short }))} />
            <Button icon={Download} loading={exporting} onClick={exportReport} data-testid="analytics-export">Export</Button>
          </>
        }
      />
      {loading ? (
        <AnalyticsSkeleton />
      ) : error ? (
        <ErrorState message={error.message} onRetry={reload} />
      ) : (
        <div className="space-y-6">
          <KPISection kpis={data.kpis} rangeLabel={rangeLabel} />
          <Charts data={data} />
        </div>
      )}
    </div>
  );
}
