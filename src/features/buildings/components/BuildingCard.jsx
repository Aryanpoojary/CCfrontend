import { AlertCircle, Boxes, DoorOpen, Layers, QrCode, User } from "lucide-react";
import { Card } from "../../../components/common/Card";
import { ProgressBar } from "../../../components/common/Progress";

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-canvas px-3 py-2.5 shadow-neu-in">
      <p className="flex items-center gap-1.5 text-[11px] font-medium text-muted"><Icon className="h-3.5 w-3.5" />{label}</p>
      <p className="mt-0.5 text-lg font-bold tabular text-ink">{value}</p>
    </div>
  );
}

export function BuildingCard({ building: b, onOpen }) {
  const coverage = b.roomCount ? Math.round((b.qrActive / b.roomCount) * 100) : 0;
  return (
    <Card hover onClick={() => onOpen(b)} className="relative overflow-hidden" data-testid={`building-card-${b.id}`}>
      <span className="absolute inset-x-0 top-0 h-1" style={{ background: b.color }} aria-hidden />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="rounded-lg px-2 py-0.5 text-[11px] font-bold" style={{ background: `${b.color}1f`, color: b.color }}>{b.code}</span>
          <h3 className="mt-2 truncate text-base font-semibold text-ink">{b.name}</h3>
          <p className="flex items-center gap-1 text-xs text-muted"><User className="h-3.5 w-3.5" />{b.manager}</p>
        </div>
        {b.openComplaints > 0 && (
          <span className="flex items-center gap-1 rounded-full bg-danger/10 px-2.5 py-1 text-xs font-bold text-red-600 dark:text-red-300" data-testid={`building-open-${b.id}`}>
            <AlertCircle className="h-3.5 w-3.5" />{b.openComplaints} open
          </span>
        )}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat icon={Layers} label="Floors" value={b.floors} />
        <Stat icon={DoorOpen} label="Rooms" value={b.roomCount} />
        <Stat icon={Boxes} label="Equipment" value={b.equipmentCount} />
      </div>
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-medium text-muted"><QrCode className="h-3.5 w-3.5" />QR coverage</span>
          <span className="font-semibold tabular text-ink">{b.qrActive}/{b.roomCount} rooms · {coverage}%</span>
        </div>
        <ProgressBar value={b.qrActive} max={b.roomCount} color={coverage >= 85 ? "bg-success" : coverage >= 70 ? "bg-primary" : "bg-warning"} />
      </div>
    </Card>
  );
}

export default BuildingCard;
