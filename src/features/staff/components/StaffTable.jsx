import { Star } from "lucide-react";
import { Table } from "../../../components/common/Table";
import { Avatar } from "../../../components/common/Avatar";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { ProgressBar } from "../../../components/common/Progress";

export function StaffTable({ rows, sort, onSort, loading, empty, onOpen }) {
  const columns = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      render: (m) => (
        <span className="flex items-center gap-3">
          <Avatar name={m.name} size="sm" />
          <span>
            <span className="block font-semibold">{m.name}</span>
            <span className="block text-xs text-muted">{m.email}</span>
          </span>
        </span>
      ),
    },
    { key: "department", header: "Department", sortable: true, render: (m) => <span className="text-muted">{m.department}</span> },
    { key: "availability", header: "Availability", sortable: true, render: (m) => <StatusBadge kind="availability" value={m.availability} /> },
    { key: "assignedJobs", header: "Active jobs", sortable: true, render: (m) => <span className="tabular">{m.assignedJobs}</span> },
    { key: "completedJobs", header: "Completed", sortable: true, render: (m) => <span className="tabular">{m.completedJobs}</span> },
    {
      key: "performanceScore",
      header: "Performance",
      sortable: true,
      render: (m) => (
        <span className="flex items-center gap-2">
          <ProgressBar value={m.performanceScore} className="w-24" />
          <span className="text-xs font-semibold tabular">{m.performanceScore}</span>
        </span>
      ),
    },
    { key: "rating", header: "Rating", sortable: true, render: (m) => <span className="flex items-center gap-1 tabular"><Star className="h-3.5 w-3.5 fill-warning text-warning" />{m.rating || "New"}</span> },
  ];
  return <Table columns={columns} data={rows} sort={sort} onSort={onSort} loading={loading} empty={empty} onRowClick={onOpen} rowTestId="staff-row" />;
}

export default StaffTable;
