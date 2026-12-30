import { useState } from "react";
import { Building, Palette, Tags, UserCircle2 } from "lucide-react";
import { PageHeader } from "../../../components/layout/PageHeader";
import { Segmented } from "../../../components/common/Segmented";
import { ProfileTab } from "../components/ProfileTab";
import { AppearanceTab } from "../components/AppearanceTab";
import { ListManager } from "../components/ListManager";
import { settingsService } from "../../../services/settingsService";
import { useAuth } from "../../../context/AuthContext";
import { TAG_COLORS } from "../../../utils/constants";

const TABS = [
  { value: "profile", label: "Profile", icon: UserCircle2 },
  { value: "appearance", label: "Appearance", icon: Palette },
  { value: "departments", label: "Departments", icon: Building },
  { value: "categories", label: "Categories", icon: Tags },
];

const DEPARTMENT_FIELDS = [
  { key: "name", label: "Name", required: true },
  { key: "head", label: "Department head", required: true },
  { key: "description", label: "Description" },
];

const CATEGORY_FIELDS = [
  { key: "name", label: "Name", required: true },
  { key: "slaHours", label: "SLA target (hours)", type: "number", required: true },
];

export default function Settings() {
  const { isAdmin } = useAuth();
  const [tab, setTab] = useState("profile");

  const tabs = isAdmin
    ? TABS
    : [
        { value: "profile", label: "Profile", icon: UserCircle2 },
        { value: "appearance", label: "Appearance", icon: Palette },
      ];

  return (
    <div data-testid="settings-page">
      <PageHeader
        title={isAdmin ? "Settings" : "My Profile & Preferences"}
        subtitle={isAdmin ? "Manage your profile, theme and maintenance taxonomy." : "Update your profile details and app appearance."}
        breadcrumbs={[{ label: "Dashboard", to: "/dashboard" }, { label: isAdmin ? "Settings" : "Profile" }]}
      />
      <Segmented options={tabs} value={tab} onChange={setTab} ariaLabel="Settings sections" testId="settings-tab" className="mb-6" />
      <div className="max-w-4xl">
        {tab === "profile" && <ProfileTab />}
        {tab === "appearance" && <AppearanceTab />}
        {isAdmin && tab === "departments" && (
          <ListManager title="Departments" subtitle="Teams that technicians belong to" entity="Department" service={settingsService.departments} fields={DEPARTMENT_FIELDS} blank={{ name: "", head: "", description: "" }} renderMeta={(d) => `Head: ${d.head}${d.description ? ` · ${d.description}` : ""}`} testId="departments" />
        )}
        {isAdmin && tab === "categories" && (
          <ListManager title="Categories" subtitle="Complaint types with color tags and SLA targets" entity="Category" service={settingsService.categories} fields={CATEGORY_FIELDS} withColor blank={{ name: "", slaHours: 24, color: TAG_COLORS[0] }} renderMeta={(c) => `SLA target ${c.slaHours}h`} testId="categories" />
        )}
      </div>
    </div>
  );
}
