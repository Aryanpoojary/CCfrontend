import { Link } from "react-router-dom";
import { Building2, Mail, Phone, Star, UserPlus } from "lucide-react";
import { Card, CardHeader } from "../../../components/common/Card";
import { Avatar } from "../../../components/common/Avatar";
import { Button } from "../../../components/common/Button";
import { StatusBadge } from "../../../components/common/StatusBadge";

function Row({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 text-sm">
      <span className="text-muted">{label}</span>
      <span className="text-right font-medium text-ink">{children}</span>
    </div>
  );
}

export function ReporterCard({ reporter }) {
  return (
    <Card data-testid="reporter-card">
      <CardHeader title="Reporter" />
      <div className="flex items-center gap-3">
        <Avatar name={reporter.name} size="lg" />
        <div>
          <p className="font-semibold text-ink">{reporter.name}</p>
          <p className="text-xs text-muted">{reporter.role}</p>
        </div>
      </div>
      <div className="mt-4 space-y-2 text-sm">
        <a href={`mailto:${reporter.email}`} className="flex items-center gap-2 text-muted hover:text-primary"><Mail className="h-4 w-4" />{reporter.email}</a>
        <p className="flex items-center gap-2 text-muted"><Phone className="h-4 w-4" />{reporter.phone}</p>
      </div>
    </Card>
  );
}

export function LocationCard({ building, room }) {
  if (!building && !room) {
    return (
      <Card data-testid="location-card">
        <CardHeader title="Location" action={<Building2 className="h-5 w-5 text-muted" />} />
        <p className="text-sm text-muted">No specific location assigned.</p>
      </Card>
    );
  }

  return (
    <Card data-testid="location-card">
      <CardHeader title="Location" action={<Building2 className="h-5 w-5 text-muted" />} />
      {building ? (
        <Link to={`/buildings/${building.id}/rooms`} className="font-semibold text-primary hover:underline dark:text-indigo-300">
          {building.name}
        </Link>
      ) : (
        <span className="font-semibold text-ink">Campus Facility</span>
      )}
      <p className="text-xs text-muted">Managed by {building?.manager || "Campus Facilities"}</p>
      <div className="mt-3 divide-y divide-line/50">
        <Row label="Room">{room?.number || "General Area"}</Row>
        {building?.floors && room?.floor && (
          <Row label="Floor">Floor {room.floor} of {building.floors}</Row>
        )}
        <Row label="Type">{room?.type || "Facility"}</Row>
        {room?.equipmentCount !== undefined && (
          <Row label="Equipment">{room.equipmentCount} items</Row>
        )}
        {room?.qrStatus && (
          <Row label="QR status"><StatusBadge kind="qr" value={room.qrStatus} /></Row>
        )}
      </div>
    </Card>
  );
}

export function AssignedStaffCard({ staff, onAssign }) {
  return (
    <Card data-testid="assigned-staff-card">
      <CardHeader title="Assigned Staff" />
      {staff ? (
        <>
          <Link to={`/staff/${staff.id}`} className="flex items-center gap-3 rounded-xl p-1 transition-colors hover:bg-ink/5">
            <Avatar name={staff.name} size="lg" />
            <div className="min-w-0">
              <p className="font-semibold text-ink" data-testid="assigned-staff-name">{staff.name}</p>
              <p className="text-xs text-muted">{staff.department} · <Star className="inline h-3 w-3 fill-warning text-warning" /> {staff.rating}</p>
            </div>
          </Link>
          <div className="mt-3 flex items-center justify-between">
            <StatusBadge kind="availability" value={staff.availability} />
            {onAssign && (
              <Button size="sm" variant="secondary" icon={UserPlus} onClick={onAssign} data-testid="reassign-button">Reassign</Button>
            )}
          </div>
        </>
      ) : (
        <div className="rounded-panel border border-dashed border-line p-5 text-center">
          <p className="text-sm text-muted">No technician assigned yet.</p>
          {onAssign && (
            <Button size="sm" className="mt-3" icon={UserPlus} onClick={onAssign} data-testid="side-assign-button">Assign now</Button>
          )}
        </div>
      )}
    </Card>
  );
}
