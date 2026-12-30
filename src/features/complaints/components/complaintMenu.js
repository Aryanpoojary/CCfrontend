import { Eye, UserPlus } from "lucide-react";
import { STATUSES } from "../../../utils/constants";

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

// Row action items shared by table and card views.
export function buildComplaintMenu(c, { onView, onAssign, onStatus, isAdmin = true, currentUser = null }) {
  const items = [
    { label: "View details", icon: Eye, onClick: () => onView(c), testId: `menu-view-${c.id}` },
  ];

  const userRole = (currentUser?.role || "").toLowerCase();
  const isTechnician = userRole === "technician" || userRole === "staff";
  const isAssignedTech = isTechnician && (
    c.staff?.email === currentUser?.email ||
    c.assignedStaffId === currentUser?.id ||
    c.staff?.id === currentUser?.id
  );

  if (isAdmin) {
    items.push({
      label: c.assignedStaffId ? "Reassign staff" : "Assign staff",
      icon: UserPlus,
      onClick: () => onAssign(c),
      testId: `menu-assign-${c.id}`,
    });
  }

  if (isAdmin || isAssignedTech) {
    items.push({ type: "divider" });
    items.push({ type: "label", label: "Change status" });
    items.push(...STATUSES.filter((s) => s !== c.status).map((s) => ({
      label: s,
      onClick: () => onStatus(c, s),
      testId: `menu-status-${slug(s)}`,
    })));
  }

  return items;
}
