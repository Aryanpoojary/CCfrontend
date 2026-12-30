import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Briefcase, CalendarDays, CheckCircle2, Gauge, Mail, Phone, Star, UserX } from "lucide-react";
import { PageHeader } from "../../../components/layout/PageHeader";
import { Card, CardHeader } from "../../../components/common/Card";
import { Avatar } from "../../../components/common/Avatar";
import { Button } from "../../../components/common/Button";
import { Segmented } from "../../../components/common/Segmented";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { Skeleton } from "../../../components/common/Loader";
import { EmptyState, ErrorState } from "../../../components/common/States";
import { MetricCard } from "../../../components/charts/AnalyticsCards";
import { StaffPerformanceChart } from "../../../components/charts/StaffPerformanceChart";
import { staffService } from "../../../services/staffService";
import { useAsync } from "../../../hooks/useAsync";
import { CHART_COLORS } from "../../../utils/constants";
import { formatDate, relativeTime } from "../../../utils/formatDate";
import { listVariants } from "../../../utils/motion";

const HISTORY_SERIES = [
  { key: "score", label: "Performance score", color: CHART_COLORS.primary },
  { key: "completed", label: "Jobs completed", color: CHART_COLORS.accent },
];

function ProfileCard({ m }) {
  return (
    <Card className="text-center">
      <Avatar name={m.name} size="xl" className="mx-auto" />
      <h2 className="mt-4 text-xl font-bold text-ink">{m.name}</h2>
      <p className="text-sm text-muted">{m.department} · {m.id}</p>
      <div className="mt-3 flex justify-center"><StatusBadge kind="availability" value={m.availability} /></div>
      <div className="mt-6 space-y-2.5 text-left text-sm">
        <a href={`mailto:${m.email}`} className="flex items-center gap-2.5 text-muted hover:text-primary"><Mail className="h-4 w-4" />{m.email}</a>
        <p className="flex items-center gap-2.5 text-muted"><Phone className="h-4 w-4" />{m.phone}</p>
        <p className="flex items-center gap-2.5 text-muted"><CalendarDays className="h-4 w-4" />Joined {formatDate(m.joinedAt)}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {m.skills.map((s) => <span key={s} className="rounded-full bg-canvas px-3 py-1 text-xs font-semibold text-muted shadow-neu-in">{s}</span>)}
      </div>
    </Card>
  );
}

function JobsList({ m }) {
  const navigate = useNavigate();
  const [tab, setTab] = useState("active");
  const jobs = tab === "active" ? m.activeJobs : m.completedList;
  return (
    <Card>
      <CardHeader
        title="Jobs"
        action={<Segmented size="sm" value={tab} onChange={setTab} testId="staff-jobs-tab" options={[{ value: "active", label: "Assigned", count: m.activeJobs.length }, { value: "done", label: "Recently completed", count: m.completedList.length }]} />}
      />
      {jobs.length === 0 ? (
        <EmptyState icon={Briefcase} title={tab === "active" ? "No active jobs" : "No completed jobs yet"} className="py-8" />
      ) : (
        <ul className="-mx-2 divide-y divide-line/50">
          {jobs.map((j) => (
            <li key={j.id}>
              <button type="button" onClick={() => navigate(`/complaints/${j.id}`)} className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left hover:bg-primary/[0.04]" data-testid={`staff-job-${j.id}`}>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink">{j.title}</p>
                  <p className="text-xs text-muted">{j.id} · {j.building?.name} · {relativeTime(j.updatedAt)}</p>
                </div>
                <StatusBadge value={j.status} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export default function StaffDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: m, loading, error, reload } = useAsync(() => staffService.getStaffMember(id), [id]);

  if (loading) {
    return (
      <div className="grid gap-6 lg:grid-cols-3" data-testid="staff-details-skeleton">
        <Skeleton className="h-[460px] rounded-card" />
        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-32 rounded-card" />)}</div>
          <Skeleton className="h-80 rounded-card" />
        </div>
      </div>
    );
  }
  if (error) return <ErrorState message={error.message} onRetry={reload} />;
  if (!m) return <div className="neu-card"><EmptyState icon={UserX} title="Staff member not found" action={<Button icon={ArrowLeft} onClick={() => navigate("/staff")}>Back to staff</Button>} /></div>;

  return (
    <div data-testid="staff-details-page">
      <PageHeader title={m.name} subtitle={`${m.department} technician`} breadcrumbs={[{ label: "Staff", to: "/staff" }, { label: m.name }]} />
      <div className="grid gap-6 lg:grid-cols-3">
        <ProfileCard m={m} />
        <div className="space-y-6 lg:col-span-2">
          <motion.div variants={listVariants} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Active jobs" value={m.assignedJobs} icon={Briefcase} color="#5C524A" testId="staff-stat-active" />
            <MetricCard label="Completed (all time)" value={m.completedJobs} icon={CheckCircle2} color="#2F9E6E" testId="staff-stat-completed" />
            <MetricCard label="Rating" value={m.rating} decimals={1} icon={Star} color="#E0A21B" testId="staff-stat-rating" />
            <MetricCard label="Score" value={m.performanceScore} icon={Gauge} color="#EA5A2A" testId="staff-stat-score" />
          </motion.div>
          <Card>
            <CardHeader title="Performance over time" subtitle="Last 6 months" />
            {m.history.length ? <StaffPerformanceChart data={m.history} xKey="month" series={HISTORY_SERIES} height={260} /> : <p className="py-10 text-center text-sm text-muted">Performance history will appear after the first month.</p>}
          </Card>
          <JobsList m={m} />
        </div>
      </div>
    </div>
  );
}
