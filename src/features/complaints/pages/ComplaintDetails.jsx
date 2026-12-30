import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { AlarmClock, ArrowLeft, CalendarDays, FileQuestion, Tag, UserPlus } from "lucide-react";
import { PageHeader } from "../../../components/layout/PageHeader";
import { Card, CardHeader } from "../../../components/common/Card";
import { Button } from "../../../components/common/Button";
import { Select } from "../../../components/common/Input";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { Thumbnail } from "../../../components/common/Thumbnail";
import { Lightbox } from "../../../components/common/Lightbox";
import { Skeleton } from "../../../components/common/Loader";
import { EmptyState, ErrorState } from "../../../components/common/States";
import { ComplaintTimeline } from "../components/ComplaintTimeline";
import { CommentsThread } from "../components/CommentsThread";
import { AssignStaffModal } from "../components/AssignStaffModal";
import { AssignedStaffCard, LocationCard, ReporterCard } from "../components/ComplaintSidePanel";
import { useStatusChange } from "../hooks/useStatusChange";
import { complaintService } from "../../../services/complaintService";
import { useAuth } from "../../../context/AuthContext";
import { useAsync } from "../../../hooks/useAsync";
import { useModal } from "../../../hooks/useModal";
import { ACTIVE_STATUSES, PRIORITIES, STATUSES } from "../../../utils/constants";
import { formatDateTime, slaInfo } from "../../../utils/formatDate";
import { cn } from "../../../utils/helpers";

function DetailsSkeleton() {
  return (
    <div className="space-y-6" data-testid="complaint-details-skeleton">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="h-9 w-2/3 max-w-xl" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Skeleton className="h-44 rounded-card" />
          <Skeleton className="h-72 rounded-card" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-44 rounded-card" />
          <Skeleton className="h-56 rounded-card" />
        </div>
      </div>
    </div>
  );
}

function Controls({ complaint, onAssign, onPriority, onStatus, busy, canAssign, canChangePriority, canChangeStatus }) {
  return (
    <div className="grid w-full gap-2 sm:grid-cols-3 md:w-auto md:grid-cols-[auto_150px_160px]" data-testid="complaint-controls">
      {canAssign && (
        <Button icon={UserPlus} onClick={onAssign} className="self-end" data-testid="assign-staff-button">{complaint.staff ? "Reassign" : "Assign Staff"}</Button>
      )}
      {canChangePriority && (
        <Select label="Priority" options={PRIORITIES} value={complaint.priority} onChange={(e) => onPriority(e.target.value)} disabled={busy} data-testid="priority-select" />
      )}
      {canChangeStatus && (
        <Select label="Status" options={STATUSES} value={complaint.status} onChange={(e) => onStatus(e.target.value)} disabled={busy} data-testid="status-select" />
      )}
    </div>
  );
}

export default function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin, isTechnician } = useAuth();
  const [params, setParams] = useSearchParams();
  const { data: c, loading, error, reload, setData } = useAsync(() => complaintService.getComplaint(id), [id]);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [busy, setBusy] = useState(false);
  const assign = useModal();
  const status = useStatusChange(setData);

  useEffect(() => {
    if (c && params.get("assign") === "1") {
      assign.open(c);
      setParams({}, { replace: true });
    }
  }, [c, params, setParams, assign]);

  if (loading) return <DetailsSkeleton />;
  if (error) return <ErrorState message={error.message} onRetry={reload} />;
  if (!c) {
    return (
      <div className="neu-card" data-testid="complaint-not-found">
        <EmptyState icon={FileQuestion} title={`Complaint ${id} not found`} message="It may have been removed, or the link is incorrect." action={<Button icon={ArrowLeft} onClick={() => navigate("/complaints")}>Back to complaints</Button>} />
      </div>
    );
  }

  const changePriority = async (priority) => {
    setBusy(true);
    try {
      setData(await complaintService.updatePriority(c.id, priority));
      toast.success(`Priority set to ${priority}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const addComment = async (message) => {
    try {
      setData(await complaintService.addComment(c.id, message));
      toast.success("Comment added");
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    }
  };

  const sla = slaInfo(c.slaDueAt);
  const active = ACTIVE_STATUSES.includes(c.status);

  // Check if current user is the assigned technician
  const isAssignedTech = isTechnician && (
    c.staff?.email === user?.email ||
    c.assignedStaffId === user?.id ||
    c.staff?.id === user?.id
  );
  const canChangeStatus = isAdmin || isAssignedTech;
  const canAssign = isAdmin;
  const canChangePriority = isAdmin;

  return (
    <div data-testid="complaint-details-page">
      <PageHeader
        title={c.title}
        breadcrumbs={[{ label: "Complaints", to: "/complaints" }, { label: c.id }]}
        actions={
          (canChangeStatus || canAssign || canChangePriority) ? (
            <Controls
              complaint={c}
              busy={busy || status.saving}
              canAssign={canAssign}
              canChangePriority={canChangePriority}
              canChangeStatus={canChangeStatus}
              onAssign={() => assign.open(c)}
              onPriority={changePriority}
              onStatus={(s) => status.request(c, s)}
            />
          ) : null
        }
      >
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="rounded-full bg-ink/[0.06] px-2.5 py-1 text-[11px] font-bold text-ink" data-testid="complaint-id">{c.id}</span>
          <StatusBadge value={c.status} data-testid="complaint-status-badge" />
          <StatusBadge kind="priority" value={c.priority} data-testid="complaint-priority-badge" />
          <span className="flex items-center gap-1 text-xs text-muted"><CalendarDays className="h-3.5 w-3.5" /> {formatDateTime(c.createdAt)}</span>
        </div>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader title="Description" />
            <p className="text-sm leading-relaxed text-ink/90" data-testid="complaint-description">{c.description}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1.5 font-semibold text-muted shadow-neu-in"><Tag className="h-3.5 w-3.5" /> {c.category}</span>
              {active && (
                <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold", sla.breached ? "bg-danger/10 text-red-600 dark:text-red-300" : "bg-warning/10 text-amber-700 dark:text-amber-300")} data-testid="sla-indicator">
                  <AlarmClock className="h-3.5 w-3.5" /> SLA: {sla.label}
                </span>
              )}
            </div>
          </Card>

          <Card>
            <CardHeader title="Uploaded Images" subtitle={`${c.images.length} attachment${c.images.length === 1 ? "" : "s"}`} />
            {c.images.length ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {c.images.map((src, i) => (
                  <Thumbnail key={src} src={src} category={c.category} alt={`${c.title} photo ${i + 1}`} className="aspect-[4/3] h-auto w-full rounded-panel" onClick={() => setLightboxIndex(i)} testId={`gallery-image-${i}`} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">The reporter did not attach any images.</p>
            )}
          </Card>

          <Card>
            <CardHeader title="Timeline" subtitle="Every change on this complaint" />
            <ComplaintTimeline events={c.timeline} />
          </Card>

          <Card>
            <CardHeader title="Comments" subtitle={`${c.comments.length} in thread`} />
            <CommentsThread comments={c.comments} onAdd={addComment} />
          </Card>
        </div>

        <aside className="space-y-6">
          <AssignedStaffCard staff={c.staff} onAssign={isAdmin ? () => assign.open(c) : undefined} />
          <ReporterCard reporter={c.reporter} />
          <LocationCard building={c.building} room={c.room} />
        </aside>
      </div>

      <Lightbox images={c.images} index={lightboxIndex} title={c.title} onIndex={setLightboxIndex} onClose={() => setLightboxIndex(null)} />
      <AssignStaffModal open={assign.isOpen} complaint={c} onClose={assign.close} onAssigned={setData} />
      {status.dialog}
    </div>
  );
}
