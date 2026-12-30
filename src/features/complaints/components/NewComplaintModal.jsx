import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Modal } from "../../../components/common/Modal";
import { Button } from "../../../components/common/Button";
import { Input, Select, Textarea } from "../../../components/common/Input";
import { buildingService } from "../../../services/buildingService";
import { complaintService } from "../../../services/complaintService";
import { useAuth } from "../../../context/AuthContext";
import { useAsync } from "../../../hooks/useAsync";
import { PRIORITIES, REPORTER_ROLES, CATEGORIES } from "../../../utils/constants";
import { isValidEmail } from "../../../utils/helpers";

const EMPTY = { title: "", description: "", category: "", priority: "Medium", buildingId: "", roomId: "", reporterName: "", reporterEmail: "", reporterRole: "Student" };

function validate(f) {
  const e = {};
  if (f.title.trim().length < 5) e.title = "Title must be at least 5 characters";
  if (f.description.trim().length < 10) e.description = "Describe the issue in at least 10 characters";
  if (!f.category) e.category = "Choose a category";
  if (!f.buildingId) e.buildingId = "Choose a building";
  if (!f.roomId) e.roomId = "Choose a room";
  if (!f.reporterName.trim()) e.reporterName = "Reporter name is required";
  if (!isValidEmail(f.reporterEmail)) e.reporterEmail = "Enter a valid email";
  return e;
}

export function NewComplaintModal({ open, onClose, onCreated }) {
  const { user } = useAuth();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const { data } = useAsync(() => (open ? buildingService.getLocationOptions() : Promise.resolve(null)), [open]);
  const buildings = data?.buildings || [];
  const rooms = (data?.rooms || []).filter((r) => r.buildingId === form.buildingId);

  // Autofill logged in user's details when modal opens
  useEffect(() => {
    if (open && user) {
      const formattedRole = user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Student";
      setForm((prev) => ({
        ...prev,
        reporterName: user.name || prev.reporterName,
        reporterEmail: user.email || prev.reporterEmail,
        reporterRole: formattedRole,
      }));
    }
  }, [open, user]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value, ...(key === "buildingId" ? { roomId: "" } : {}) }));

  const close = () => {
    setForm(EMPTY);
    setErrors({});
    onClose();
  };

  const submit = async (e) => {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      const created = await complaintService.createComplaint(form);
      toast.success(`${created.id} created`);
      close();
      onCreated?.(created);
    } catch (err) {
      toast.error(err.message || "Could not create complaint");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="New complaint"
      description="Log an issue on behalf of a student, faculty or staff member."
      size="lg"
      testId="new-complaint-modal"
      footer={
        <>
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button type="submit" form="new-complaint-form" loading={saving} data-testid="new-complaint-submit">Create complaint</Button>
        </>
      }
    >
      <form id="new-complaint-form" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <Input wrapperClassName="sm:col-span-2" label="Title" value={form.title} onChange={set("title")} error={errors.title} placeholder="e.g. AC not cooling in Lab 204" data-testid="new-complaint-title" data-autofocus />
        <Textarea wrapperClassName="sm:col-span-2" label="Description" value={form.description} onChange={set("description")} error={errors.description} placeholder="What is the problem and where exactly?" data-testid="new-complaint-description" />
        <Select label="Category" placeholder="Select category" options={CATEGORIES} value={form.category} onChange={set("category")} error={errors.category} data-testid="new-complaint-category" />
        <Select label="Priority" options={PRIORITIES} value={form.priority} onChange={set("priority")} data-testid="new-complaint-priority" />
        <Select
          label="Building"
          placeholder={buildings.length === 0 ? "Loading buildings..." : "Select building"}
          options={buildings.map((b) => ({ value: b.id, label: b.name }))}
          value={form.buildingId}
          onChange={set("buildingId")}
          error={errors.buildingId}
          data-testid="new-complaint-building"
        />
        <Select
          label="Room"
          placeholder={!form.buildingId ? "Pick a building first" : rooms.length === 0 ? "No rooms in this building" : "Select room"}
          disabled={!form.buildingId}
          options={rooms.map((r) => ({ value: r.id, label: `${r.number} · ${r.type}` }))}
          value={form.roomId}
          onChange={set("roomId")}
          error={errors.roomId}
          data-testid="new-complaint-room"
        />
        <Input label="Reporter name" value={form.reporterName} onChange={set("reporterName")} error={errors.reporterName} disabled={!!user?.name} helper={user?.name ? "Autofilled from your account" : undefined} data-testid="new-complaint-reporter-name" />
        <Input label="Reporter email" type="email" value={form.reporterEmail} onChange={set("reporterEmail")} error={errors.reporterEmail} disabled={!!user?.email} helper={user?.email ? "Autofilled from your account" : undefined} data-testid="new-complaint-reporter-email" />
        <Select label="Reporter role" options={REPORTER_ROLES} value={form.reporterRole} onChange={set("reporterRole")} disabled={!!user?.role} helper={user?.role ? "Autofilled from your account" : undefined} data-testid="new-complaint-reporter-role" />
      </form>
    </Modal>
  );
}

export default NewComplaintModal;
