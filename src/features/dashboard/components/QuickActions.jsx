import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart3, FilePlus2, UserPlus, Users } from "lucide-react";
import { Card, CardHeader } from "../../../components/common/Card";
import { Modal } from "../../../components/common/Modal";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { EmptyState } from "../../../components/common/States";
import { NewComplaintModal } from "../../complaints/components/NewComplaintModal";
import { AddStaffModal } from "../../staff/components/AddStaffModal";
import { useModal } from "../../../hooks/useModal";
import { useAuth } from "../../../context/AuthContext";
import { relativeTime } from "../../../utils/formatDate";

function ActionTile({ icon: Icon, label, hint, onClick, color, testId }) {
  return (
    <motion.button type="button" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} onClick={onClick} data-testid={testId} className="flex flex-col items-start gap-3 rounded-panel bg-canvas p-4 text-left shadow-neu-sm transition-shadow hover:shadow-neu">
      <span className="grid h-10 w-10 place-items-center rounded-xl text-white shadow-neu-sm" style={{ background: color }}><Icon className="h-[18px] w-[18px]" /></span>
      <span>
        <span className="block text-sm font-semibold text-ink">{label}</span>
        <span className="block text-xs text-muted">{hint}</span>
      </span>
    </motion.button>
  );
}

export function QuickActions({ unassigned, onChanged, className }) {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const newComplaint = useModal();
  const addStaff = useModal();
  const assign = useModal();
  const isTechnician = user?.role === "technician" || user?.role === "staff";

  return (
    <Card className={className} data-testid="quick-actions">
      <CardHeader title="Quick Actions" subtitle="Common tasks in one tap" />
      <div className={`grid ${isAdmin ? "grid-cols-2 sm:grid-cols-3" : isTechnician ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} gap-3`}>
        {!isAdmin && !isTechnician && (
          <ActionTile icon={FilePlus2} label="New Complaint" hint="Report an issue" color="#EA5A2A" onClick={() => newComplaint.open()} testId="quick-new-complaint" />
        )}
        {isAdmin && (
          <ActionTile icon={UserPlus} label="Assign Staff" hint={`${unassigned.length} unassigned`} color="#3A3532" onClick={() => assign.open()} testId="quick-assign-staff" />
        )}
        <ActionTile icon={BarChart3} label="View Reports" hint="Analytics" color="#7A9A6B" onClick={() => navigate("/analytics")} testId="quick-view-reports" />
        {isAdmin && (
          <ActionTile icon={Users} label="Add Staff" hint="New technician" color="#B07D4F" onClick={() => addStaff.open()} testId="quick-add-staff" />
        )}
      </div>

      <NewComplaintModal open={newComplaint.isOpen} onClose={newComplaint.close} onCreated={(c) => navigate(`/complaints/${c.id}`)} />
      <AddStaffModal open={addStaff.isOpen} onClose={addStaff.close} onCreated={onChanged} />
      <Modal open={assign.isOpen} onClose={assign.close} title="Assign staff" description="Pick an unassigned complaint to assign a technician." size="md" testId="unassigned-modal">
        {unassigned.length === 0 ? (
          <EmptyState title="Everything is assigned" message="All active complaints already have a technician." />
        ) : (
          <ul className="space-y-2">
            {unassigned.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => navigate(`/complaints/${c.id}?assign=1`)} className="flex w-full items-center gap-3 rounded-xl bg-canvas p-3 text-left shadow-neu-sm transition-shadow hover:shadow-neu" data-testid={`unassigned-${c.id}`}>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{c.title}</p>
                    <p className="text-xs text-muted">{c.id} · {c.building?.name} · {relativeTime(c.createdAt)}</p>
                  </div>
                  <StatusBadge kind="priority" value={c.priority} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Modal>
    </Card>
  );
}

export default QuickActions;
