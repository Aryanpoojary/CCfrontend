import { useState } from "react";
import toast from "react-hot-toast";
import { Modal } from "../../../components/common/Modal";
import { Button } from "../../../components/common/Button";
import { Input, Select } from "../../../components/common/Input";
import { staffService } from "../../../services/staffService";
import { AVAILABILITY, DEPARTMENTS } from "../../../utils/constants";
import { isValidEmail } from "../../../utils/helpers";

const EMPTY = { name: "", email: "", phone: "", department: "", availability: "Available", skills: "" };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 3) e.name = "Enter the full name";
  if (!isValidEmail(f.email)) e.email = "Enter a valid email";
  if (!/^\+?[\d\s-]{8,15}$/.test(f.phone.trim())) e.phone = "Enter a valid phone number";
  if (!f.department) e.department = "Choose a department";
  return e;
}

export function AddStaffModal({ open, onClose, onCreated }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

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
      const member = await staffService.addStaff(form);
      toast.success(`${member.name} added to ${member.department}`);
      close();
      onCreated?.(member);
    } catch (err) {
      toast.error(err.message || "Could not add staff member");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="Add staff member"
      description="Create a technician profile so they can be assigned jobs."
      size="lg"
      testId="add-staff-modal"
      footer={
        <>
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button type="submit" form="add-staff-form" loading={saving} data-testid="add-staff-submit">Add staff</Button>
        </>
      }
    >
      <form id="add-staff-form" onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        <Input label="Full name" value={form.name} onChange={set("name")} error={errors.name} data-testid="add-staff-name" data-autofocus />
        <Input label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} data-testid="add-staff-email" />
        <Input label="Phone" value={form.phone} onChange={set("phone")} error={errors.phone} placeholder="+91 98xxxxxxxx" data-testid="add-staff-phone" />
        <Select label="Department" placeholder="Select department" options={DEPARTMENTS} value={form.department} onChange={set("department")} error={errors.department} data-testid="add-staff-department" />
        <Select label="Availability" options={AVAILABILITY} value={form.availability} onChange={set("availability")} data-testid="add-staff-availability" />
        <Input label="Skills" value={form.skills} onChange={set("skills")} helper="Separate with commas" placeholder="Wiring, Lighting" data-testid="add-staff-skills" />
      </form>
    </Modal>
  );
}

export default AddStaffModal;
