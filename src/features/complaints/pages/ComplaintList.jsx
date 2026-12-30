import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FilterX, LayoutGrid, List, Plus, SearchX, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "../../../components/layout/PageHeader";
import { Button } from "../../../components/common/Button";
import { SearchBar } from "../../../components/common/SearchBar";
import { Segmented } from "../../../components/common/Segmented";
import { Pagination } from "../../../components/common/Pagination";
import { Lightbox } from "../../../components/common/Lightbox";
import { SkeletonCard } from "../../../components/common/Loader";
import { EmptyState, ErrorState } from "../../../components/common/States";
import { ComplaintFilters, EMPTY_FILTERS, FilterChips } from "../components/ComplaintFilters";
import { ComplaintTable } from "../components/ComplaintTable";
import { ComplaintCard } from "../components/ComplaintCard";
import { AssignStaffModal } from "../components/AssignStaffModal";
import { NewComplaintModal } from "../components/NewComplaintModal";
import { buildComplaintMenu } from "../components/complaintMenu";
import { useStatusChange } from "../hooks/useStatusChange";
import { complaintService } from "../../../services/complaintService";
import { useAuth } from "../../../context/AuthContext";
import { useAsync } from "../../../hooks/useAsync";
import { useDebounce } from "../../../hooks/useDebounce";
import { useModal } from "../../../hooks/useModal";
import { PRIORITIES, STATUSES } from "../../../utils/constants";
import { matches, sortRows } from "../../../utils/helpers";
import { listVariants } from "../../../utils/motion";

const ACCESSORS = {
  location: (c) => `${c.building?.code} ${c.room?.number}`,
  staff: (c) => c.staff?.name,
  priority: (c) => PRIORITIES.indexOf(c.priority),
  status: (c) => STATUSES.indexOf(c.status),
  createdAt: (c) => new Date(c.createdAt).getTime(),
};

function applyFilters(rows, q, f) {
  const from = f.from ? new Date(`${f.from}T00:00:00`).getTime() : null;
  const to = f.to ? new Date(`${f.to}T23:59:59`).getTime() : null;
  return rows.filter((c) => {
    const t = new Date(c.createdAt).getTime();
    return (
      matches(q, c.id, c.title, c.reporter.name, c.room?.number, c.building?.name) &&
      (!f.status || c.status === f.status) &&
      (!f.priority || c.priority === f.priority) &&
      (!f.category || c.category === f.category) &&
      (!f.building || c.buildingId === f.building) &&
      (!from || t >= from) &&
      (!to || t <= to)
    );
  });
}

export default function ComplaintList() {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const [params] = useSearchParams();
  const { data, loading, error, reload, setData } = useAsync(complaintService.getComplaints, []);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ ...EMPTY_FILTERS, status: params.get("status") || "" });
  const [sort, setSort] = useState({ key: "createdAt", dir: "desc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [view, setView] = useState("table");
  const [showFilters, setShowFilters] = useState(false);
  const [lightbox, setLightbox] = useState({ images: [], index: null, title: "" });
  const assign = useModal();
  const create = useModal();
  const q = useDebounce(search, 300);

  const replaceRow = (u) => setData((list) => list.map((c) => (c.id === u.id ? u : c)));
  const status = useStatusChange(replaceRow);

  const buildings = useMemo(() => {
    const list = [...new Map((data || []).map((c) => [c.buildingId, { id: c.buildingId, name: c.building?.name || c.buildingId || "Unknown Building" }])).values()];
    return list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  }, [data]);
  const filtered = useMemo(() => sortRows(applyFilters(data || [], q, filters), sort, ACCESSORS), [data, q, filters, sort]);
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  const hasFilters = !!q || Object.values(filters).some(Boolean);

  useEffect(() => setPage(1), [q, filters, pageSize]);

  const clearAll = () => {
    setFilters(EMPTY_FILTERS);
    setSearch("");
  };
  const open = (c) => navigate(`/complaints/${c.id}`);
  const preview = (c) => setLightbox({ images: c.images, index: 0, title: c.title });
  const menuFor = (c) => buildComplaintMenu(c, { onView: open, onAssign: assign.open, onStatus: status.request, isAdmin, currentUser: user });

  const empty = (
    <EmptyState
      icon={SearchX}
      title="No complaints match your filters"
      message="Try adjusting the search or removing some filters."
      action={hasFilters && <Button variant="secondary" icon={FilterX} onClick={clearAll} data-testid="empty-clear-filters">Clear filters</Button>}
    />
  );

  return (
    <div data-testid="complaint-list-page">
      <PageHeader
        title="Complaints"
        subtitle="Track, assign and resolve maintenance requests across campus."
        breadcrumbs={[{ label: "Dashboard", to: "/dashboard" }, { label: "Complaints" }]}
        actions={!isAdmin && user?.role !== "technician" ? <Button icon={Plus} onClick={() => create.open()} data-testid="new-complaint-button">New Complaint</Button> : null}
      />

      <div className="neu-card mb-5 space-y-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by ID, title, reporter or room" className="flex-1" testId="complaint-search" />
          <div className="flex items-center gap-2">
            <Button variant="secondary" icon={SlidersHorizontal} className="md:hidden" aria-expanded={showFilters} onClick={() => setShowFilters((s) => !s)} data-testid="toggle-filters-button">Filters</Button>
            {hasFilters && <Button variant="ghost" icon={FilterX} onClick={clearAll} data-testid="clear-filters-button">Clear filters</Button>}
            <Segmented ariaLabel="View mode" value={view} onChange={setView} testId="view-toggle" options={[{ value: "table", icon: List, ariaLabel: "Table view" }, { value: "cards", icon: LayoutGrid, ariaLabel: "Card view" }]} />
          </div>
        </div>
        <div className={showFilters ? "block" : "hidden md:block"}>
          <ComplaintFilters filters={filters} buildings={buildings} onChange={(k, v) => setFilters((f) => ({ ...f, [k]: v }))} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterChips filters={filters} buildings={buildings} onRemove={(k) => setFilters((f) => ({ ...f, [k]: "" }))} />
          <p className="text-sm text-muted" data-testid="result-count">
            <span className="font-semibold text-ink tabular">{loading ? "—" : filtered.length}</span> results
          </p>
        </div>
      </div>

      {error ? (
        <ErrorState message={error.message} onRetry={reload} />
      ) : view === "table" ? (
        <ComplaintTable rows={pageRows} sort={sort} onSort={setSort} loading={loading} empty={empty} onOpen={open} onPreview={preview} menuFor={menuFor} />
      ) : loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} lines={4} />)}</div>
      ) : pageRows.length === 0 ? (
        <div className="neu-card">{empty}</div>
      ) : (
        <motion.div key={`${page}-${pageSize}`} variants={listVariants} initial="hidden" animate="show" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" data-testid="complaint-cards">
          {pageRows.map((c) => <ComplaintCard key={c.id} complaint={c} onOpen={open} onPreview={preview} menuItems={menuFor(c)} />)}
        </motion.div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="mt-5">
          <Pagination page={page} pageSize={pageSize} total={filtered.length} onPage={setPage} onPageSize={setPageSize} />
        </div>
      )}

      <Lightbox images={lightbox.images} index={lightbox.index} title={lightbox.title} onIndex={(i) => setLightbox((l) => ({ ...l, index: i }))} onClose={() => setLightbox((l) => ({ ...l, index: null }))} />
      <AssignStaffModal open={assign.isOpen} complaint={assign.data} onClose={assign.close} onAssigned={replaceRow} />
      <NewComplaintModal open={create.isOpen} onClose={create.close} onCreated={(c) => setData((list) => [c, ...list])} />
      {status.dialog}
    </div>
  );
}
