import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { Skeleton } from "./Loader";
import { cn } from "../../utils/helpers";

function SortHeader({ column, sort, onSort }) {
  const active = sort?.key === column.key;
  const Icon = !active ? ArrowUpDown : sort.dir === "asc" ? ArrowUp : ArrowDown;
  return (
    <button
      type="button"
      onClick={() => onSort({ key: column.key, dir: active && sort.dir === "asc" ? "desc" : "asc" })}
      className={cn("inline-flex items-center gap-1.5 rounded-md uppercase transition-colors hover:text-ink", active && "text-primary dark:text-indigo-300")}
      data-testid={`sort-${column.key}`}
    >
      {column.header}
      <Icon className="h-3.5 w-3.5" aria-hidden />
    </button>
  );
}

export function Table({ columns, data, sort, onSort, onRowClick, loading, skeletonRows = 8, empty, rowTestId = "table-row", className, maxHeight = "max-h-[68vh]" }) {
  return (
    <div className={cn("neu-card overflow-hidden p-0", className)}>
      <div className={cn("overflow-auto", maxHeight)}>
        <table className="w-full min-w-[860px] border-separate border-spacing-0 text-sm">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={sort?.key === col.key ? (sort.dir === "asc" ? "ascending" : "descending") : undefined}
                  className={cn("sticky top-0 z-10 whitespace-nowrap border-b border-line/70 bg-surface/95 px-4 py-3.5 text-left text-[11px] font-semibold tracking-[0.08em] text-muted backdrop-blur", col.headerClassName)}
                >
                  {col.sortable && onSort ? <SortHeader column={col} sort={sort} onSort={onSort} /> : <span className="uppercase">{col.header}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: skeletonRows }, (_, i) => (
                <tr key={i}>
                  {columns.map((col) => (
                    <td key={col.key} className="border-b border-line/40 px-4 py-4">
                      <Skeleton className="h-4 w-full max-w-[140px]" />
                    </td>
                  ))}
                </tr>
              ))}
            {!loading &&
              data.map((row) => (
                <tr
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  data-testid={`${rowTestId}-${row.id}`}
                  className={cn("group transition-colors hover:bg-primary/[0.04] dark:hover:bg-white/[0.03]", onRowClick && "cursor-pointer")}
                >
                  {columns.map((col) => (
                    <td key={col.key} className={cn("whitespace-nowrap border-b border-line/40 px-4 py-3.5 align-middle text-ink", col.className)}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
          </tbody>
        </table>
        {!loading && data.length === 0 && empty}
      </div>
    </div>
  );
}

export default Table;
