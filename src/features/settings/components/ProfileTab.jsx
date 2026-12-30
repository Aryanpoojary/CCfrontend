import { useState } from "react";
import toast from "react-hot-toast";
import { Briefcase, Mail, Phone, Save, User } from "lucide-react";
import { Card, CardHeader } from "../../../components/common/Card";
import { Avatar } from "../../../components/common/Avatar";
import { Button } from "../../../components/common/Button";
import { Input } from "../../../components/common/Input";
import { useAuth } from "../../../context/AuthContext";
import { isValidEmail } from "../../../utils/helpers";

export function ProfileTab() {
  const { user, updateProfile, isAdmin } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    role: user?.role || "student",
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    try {
      await updateProfile({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        ...(isAdmin ? { role: form.role } : {}),
      });
      toast.success("Profile updated in database");
    } catch (err) {
      toast.error(err.message || "Could not save profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card data-testid="settings-profile">
      <CardHeader title="Profile" subtitle="How you appear across CampusCare" />
      <div className="mb-6 flex items-center gap-4 rounded-panel bg-canvas p-4 shadow-neu-in">
        <Avatar name={form.name || "User"} size="xl" />
        <div>
          <p className="text-lg font-bold text-ink">{form.name || "User"}</p>
          <p className="text-sm capitalize text-muted">{form.role}</p>
        </div>
      </div>
      <form onSubmit={save} noValidate className="grid gap-4 sm:grid-cols-2">
        <Input label="Name" icon={User} value={form.name} onChange={set("name")} error={errors.name} data-testid="profile-name" />
        <Input label="Email" icon={Mail} type="email" value={form.email} onChange={set("email")} error={errors.email} data-testid="profile-email" />
        <Input label="Phone" icon={Phone} placeholder="+1 234 567 890" value={form.phone} onChange={set("phone")} data-testid="profile-phone" />
        <Input label="Role" icon={Briefcase} value={form.role} onChange={set("role")} disabled={!isAdmin} helper={!isAdmin ? "Role is managed by administration" : undefined} data-testid="profile-role" />
        <div className="sm:col-span-2 flex justify-end">
          <Button type="submit" icon={Save} loading={saving} data-testid="profile-save">Save changes</Button>
        </div>
      </form>
    </Card>
  );
}

export default ProfileTab;
