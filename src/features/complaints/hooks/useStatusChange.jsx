import { useState } from "react";
import toast from "react-hot-toast";
import { ConfirmDialog } from "../../../components/common/Modal";
import { complaintService } from "../../../services/complaintService";
import { CLOSING_STATUSES } from "../../../utils/constants";

// Status updates with a confirmation step for Resolved/Closed.
export function useStatusChange(onUpdated) {
  const [pending, setPending] = useState(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const apply = async (complaint, status) => {
    setSaving(true);
    try {
      const updated = await complaintService.updateStatus(complaint.id, status);
      onUpdated(updated);
      toast.success(`${complaint.id} marked as ${status}`);
    } catch (err) {
      toast.error(err.message || "Could not update status");
    } finally {
      setSaving(false);
      setOpen(false);
    }
  };

  const request = (complaint, status) => {
    if (status === complaint.status) return;
    if (CLOSING_STATUSES.includes(status) && !complaint.assignedStaffId) {
      toast.error("Assign a technician before resolving or closing");
      return;
    }
    if (CLOSING_STATUSES.includes(status)) {
      setPending({ complaint, status });
      setOpen(true);
    } else apply(complaint, status);
  };

  const dialog = (
    <ConfirmDialog
      open={open}
      onClose={() => setOpen(false)}
      onConfirm={() => apply(pending.complaint, pending.status)}
      title={`Mark as ${pending?.status}?`}
      message={`${pending?.complaint.id} "${pending?.complaint.title}" will be marked ${pending?.status}. The reporter will be notified.`}
      confirmLabel={`Mark ${pending?.status}`}
      tone="primary"
      loading={saving}
      testId="status-confirm-dialog"
    />
  );

  return { request, dialog, saving };
}
