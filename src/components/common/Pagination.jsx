import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./Button";
import { PAGE_SIZES } from "../../utils/constants";

export function Pagination({ page, pageSize, total, onPage, onPageSize }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total ? (page - 1) * pageSize + 1 : 0;
  const to = Math.min(total, page * pageSize);
  return (
    <div className="flex flex-col items-center justify-between gap-3 sm:flex-row" data-testid="pagination">
      <p className="text-sm text-muted tabular">
        Showing <span className="font-semibold text-ink">{from}–{to}</span> of <span className="font-semibold text-ink">{total}</span>
      </p>
      <div className="flex items-center gap-2">
        <label className="flex items-center gap-2 text-sm text-muted">
          Rows
          <select
            value={pageSize}
            onChange={(e) => onPageSize(Number(e.target.value))}
            className="field h-9 w-auto cursor-pointer py-1"
            data-testid="pagination-page-size"
          >
            {PAGE_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <Button variant="secondary" size="icon-sm" icon={ChevronLeft} aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} data-testid="pagination-prev" />
        <span className="min-w-[64px] text-center text-sm font-semibold tabular" data-testid="pagination-indicator">{page} / {pages}</span>
        <Button variant="secondary" size="icon-sm" icon={ChevronRight} aria-label="Next page" disabled={page >= pages} onClick={() => onPage(page + 1)} data-testid="pagination-next" />
      </div>
    </div>
  );
}

export default Pagination;
