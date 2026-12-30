import { Table } from "../../../components/common/Table";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { Thumbnail } from "../../../components/common/Thumbnail";
import { Avatar } from "../../../components/common/Avatar";
import { Menu } from "../../../components/common/Menu";
import { formatDate } from "../../../utils/formatDate";

export function ComplaintTable({ rows, sort, onSort, loading, empty, onOpen, onPreview, menuFor }) {
  const columns = [
    { key: "id", header: "ID", sortable: true, render: (c) => <span className="font-semibold text-primary dark:text-indigo-300">{c.id}</span> },
    {
      key: "thumb",
      header: "Image",
      render: (c) => <Thumbnail src={c.images[0]} category={c.category} alt={c.title} className="h-10 w-10" onClick={() => onPreview(c)} testId={`thumb-${c.id}`} />,
    },
    { key: "title", header: "Title", sortable: true, className: "max-w-[260px]", render: (c) => <span className="block truncate font-medium">{c.title}</span> },
    { key: "category", header: "Category", sortable: true, render: (c) => <span className="text-muted">{c.category}</span> },
    { key: "location", header: "Building / Room", sortable: true, render: (c) => <span className="text-muted"><span className="font-medium text-ink">{c.building?.code}</span> · {c.room?.number}</span> },
    { key: "priority", header: "Priority", sortable: true, render: (c) => <StatusBadge kind="priority" value={c.priority} /> },
    { key: "status", header: "Status", sortable: true, render: (c) => <StatusBadge value={c.status} /> },
    {
      key: "staff",
      header: "Assigned",
      sortable: true,
      render: (c) => (c.staff ? <span className="flex items-center gap-2"><Avatar name={c.staff.name} size="xs" /><span className="text-xs font-medium">{c.staff.name}</span></span> : <span className="text-xs italic text-muted">Unassigned</span>),
    },
    { key: "createdAt", header: "Created", sortable: true, render: (c) => <span className="text-muted tabular">{formatDate(c.createdAt)}</span> },
    { key: "actions", header: "", headerClassName: "w-12", render: (c) => <Menu items={menuFor(c)} label={`Actions for ${c.id}`} testId={`row-actions-${c.id}`} /> },
  ];
  return <Table columns={columns} data={rows} sort={sort} onSort={onSort} loading={loading} empty={empty} onRowClick={onOpen} rowTestId="complaint-row" />;
}

export default ComplaintTable;
