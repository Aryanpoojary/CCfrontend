import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Check, Star } from "lucide-react";
import { Modal } from "../../../components/common/Modal";
import { Button } from "../../../components/common/Button";
import { SearchBar } from "../../../components/common/SearchBar";
import { Avatar } from "../../../components/common/Avatar";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { ProgressBar } from "../../../components/common/Progress";
import { Skeleton } from "../../../components/common/Loader";
import { ErrorState } from "../../../components/common/States";
import { staffService } from "../../../services/staffService";
import { complaintService } from "../../../services/complaintService";
import { useAsync } from "../../../hooks/useAsync";
import { CATEGORY_DEPARTMENT } from "../../../utils/constants";
import { cn, matches } from "../../../utils/helpers";

const MAX_LOAD = 8;

function StaffOption({ member, selected, recommended, onSelect }) {
  const disabled = member.availability === "On Leave";
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(member.id)}
      aria-pressed={selected}
      data-testid={`assign-staff-option-${member.id}`}
      className={cn("flex w-full items-center gap-3 rounded-panel p-3 text-left transition-[box-shadow,background-color] disabled:cursor-not-allowed disabled:opacity-50", selected ? "bg-primary/10 ring-2 ring-primary" : "bg-canvas shadow-neu-sm hover:shadow-neu")}
    >
      <Avatar name={member.name} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-ink">{member.name}</p>
          {recommended && <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-cyan-700 dark:text-cyan-300">Matches category</span>}
        </div>
        <p className="text-xs text-muted">{member.department} · <Star className="inline h-3 w-3 fill-warning text-warning" /> {member.rating || "New"}</p>
        <div className="mt-2 flex items-center gap-2">
          <ProgressBar value={Math.min(member.assignedJobs, MAX_LOAD)} max={MAX_LOAD} color={member.assignedJobs >= 6 ? "bg-danger" : member.assignedJobs >= 4 ? "bg-warning" : "bg-success"} className="max-w-[140px]" />
          <span className="text-[11px] text-muted tabular">{member.assignedJobs} active jobs</span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <StatusBadge kind="availability" value={member.availability} />
        {selected && <Check className="h-4 w-4 text-primary" />}
      </div>
    </button>
  );
}

export function AssignStaffModal({ open, onClose, complaint, onAssigned }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);
  const { data, loading, error, reload } = useAsync(() => (open ? staffService.getStaff() : Promise.resolve([])), [open]);
  const dept = complaint && CATEGORY_DEPARTMENT[complaint.category];

  const list = useMemo(
    () => (data || []).filter((s) => matches(query, s.name, s.department, ...s.skills)).sort((a, b) => (b.department === dept) - (a.department === dept) || a.assignedJobs - b.assignedJobs),
    [data, query, dept],
  );

  const submit = async () => {
    setSaving(true);
    try {
      const updated = await complaintService.assignStaff(complaint.id, selected);
      toast.success(`${complaint.id} assigned to ${updated.staff.name}`);
      onAssigned(updated);
      onClose();
      setSelected(null);
    } catch (err) {
      toast.error(err.message || "Assignment failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Assign staff"
      description={complaint ? `${complaint.id} · ${complaint.title}` : ""}
      size="lg"
      testId="assign-staff-modal"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button disabled={!selected} loading={saving} onClick={submit} data-testid="assign-staff-submit">Assign</Button>
        </>
      }
    >
      <SearchBar value={query} onChange={setQuery} placeholder="Search by name, department or skill" testId="assign-staff-search" />
      <div className="mt-4 max-h-[46vh] space-y-2.5 overflow-y-auto p-1">
        {loading && Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-[76px] rounded-panel" />)}
        {error && <ErrorState onRetry={reload} />}
        {!loading && !error && list.map((m) => (
          <StaffOption key={m.id} member={m} selected={selected === m.id} recommended={m.department === dept} onSelect={setSelected} />
        ))}
        {!loading && !error && list.length === 0 && <p className="py-8 text-center text-sm text-muted">No staff match "{query}"</p>}
      </div>
    </Modal>
  );
}

export default AssignStaffModal;
