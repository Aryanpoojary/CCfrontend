import { HeroCard } from "../components/HeroCard";
import { StatsCards } from "../components/StatsCards";
import { TrendPanel } from "../components/TrendPanel";
import { RecentComplaints } from "../components/RecentComplaints";
import { ActivityFeed } from "../components/ActivityFeed";
import { CriticalAlerts } from "../components/CriticalAlerts";
import { QuickActions } from "../components/QuickActions";
import { Card, CardHeader } from "../../../components/common/Card";
import { Skeleton, SkeletonCard } from "../../../components/common/Loader";
import { ErrorState } from "../../../components/common/States";
import { PriorityChart } from "../../../components/charts/PriorityChart";
import { dashboardService } from "../../../services/dashboardService";
import { useAsync } from "../../../hooks/useAsync";
import { PRIORITY_COLORS } from "../../../utils/constants";

function DashboardSkeleton() {
  return (
    <div className="space-y-6" data-testid="dashboard-skeleton">
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-48 rounded-card lg:col-span-2" />
        <Skeleton className="h-48 rounded-card" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} lines={2} />)}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-[380px] rounded-card lg:col-span-2" />
        <Skeleton className="h-[380px] rounded-card" />
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data, loading, error, reload } = useAsync(dashboardService.getDashboard, []);
  if (loading) return <DashboardSkeleton />;
  if (error) return <ErrorState message={error.message} onRetry={reload} />;

  return (
    <div className="space-y-6" data-testid="dashboard-page">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><HeroCard activeCount={data.activeCount} criticalCount={data.stats.critical} unassignedCount={data.unassigned.length} resolvedCount={data.stats.resolved} /></div>
        <QuickActions unassigned={data.unassigned} onChanged={reload} />
      </div>
      <StatsCards stats={data.stats} deltas={data.deltas} />
      <div className="grid gap-6 lg:grid-cols-3">
        <TrendPanel className="lg:col-span-2" />
        <Card>
          <CardHeader title="Priority Distribution" subtitle="Active complaints by priority" />
          <PriorityChart data={data.priority} colors={PRIORITY_COLORS} />
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <RecentComplaints items={data.recent} className="lg:col-span-2" />
        <CriticalAlerts items={data.alerts} />
      </div>
      <ActivityFeed items={data.activity} />
    </div>
  );
}
