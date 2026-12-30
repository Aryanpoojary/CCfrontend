import { Table } from "../../../components/common/Table";
import { StatusBadge } from "../../../components/common/StatusBadge";

export function RoomTable({ rows, sort, onSort, empty }) {
  const columns = [
    { key: "number", header: "Room", sortable: true, render: (r) => <span className="font-semibold">{r.number}</span> },
    { key: "floor", header: "Floor", sortable: true, render: (r) => <span className="tabular text-muted">Floor {r.floor}</span> },
    { key: "type", header: "Type", sortable: true, render: (r) => <span className="text-muted">{r.type}</span> },
    { key: "equipmentCount", header: "Equipment", sortable: true, render: (r) => <span className="tabular">{r.equipmentCount}</span> },
    { key: "qrStatus", header: "QR status", sortable: true, render: (r) => <StatusBadge kind="qr" value={r.qrStatus} /> },
    {
      key: "openComplaints",
      header: "Open complaints",
      sortable: true,
      render: (r) => (r.openComplaints ? <span className="rounded-full bg-danger/10 px-2.5 py-1 text-xs font-bold text-red-600 tabular dark:text-red-300">{r.openComplaints}</span> : <span className="text-xs text-muted">None</span>),
    },
  ];
  return <Table columns={columns} data={rows} sort={sort} onSort={onSort} empty={empty} rowTestId="room-row" />;
}

export default RoomTable;
