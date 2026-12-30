import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FilterX, LayoutGrid, List, UserPlus, UserX } from "lucide-react";
import { PageHeader } from "../../../components/layout/PageHeader";
import { Button } from "../../../components/common/Button";
import { SearchBar } from "../../../components/common/SearchBar";
import { Select } from "../../../components/common/Input";
import { Segmented } from "../../../components/common/Segmented";
import { SkeletonCard } from "../../../components/common/Loader";
import { EmptyState, ErrorState } from "../../../components/common/States";
import { StaffCard } from "../components/StaffCard";
import { StaffTable } from "../components/StaffTable";
import { AddStaffModal } from "../components/AddStaffModal";
import { staffService } from "../../../services/staffService";
import { useAuth } from "../../../context/AuthContext";
import { useAsync } from "../../../hooks/useAsync";
import { useDebounce } from "../../../hooks/useDebounce";
import { useModal } from "../../../hooks/useModal";
import { AVAILABILITY, DEPARTMENTS } from "../../../utils/constants";
import { matches, sortRows } from "../../../utils/helpers";
import { listVariants } from "../../../utils/motion";

export default function StaffList() {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { data, loading, error, reload, setData } = useAsync(staffService.getStaff, []);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [availability, setAvailability] = useState("");
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState({ key: "name", dir: "asc" });
  const addModal = useModal();
  const q = useDebounce(search, 250);

  const rows = useMemo(
    () => sortRows((data || []).filter((m) => matches(q, m.name, m.email, ...m.skills) && (!department || m.department === department) && (!availability || m.availability === availability)), sort),
    [data, q, department, availability, sort],
  );
  const hasFilters = q || department || availability;
  const clear = () => {
    setSearch("");
    setDepartment("");
    setAvailability("");
  };
  const open = (m) => navigate(`/staff/${m.id}`);
  const empty = <EmptyState icon={UserX} title="No staff match your filters" message="Try a different name, department or availability." action={hasFilters && <Button variant="secondary" icon={FilterX} onClick={clear}>Clear filters</Button>} />;

  return (
    <div data-testid="staff-list-page">
      <PageHeader
        title="Staff"
        subtitle="Technicians, their workload and performance."
        breadcrumbs={[{ label: "Dashboard", to: "/dashboard" }, { label: "Staff" }]}
        actions={isAdmin ? <Button icon={UserPlus} onClick={() => addModal.open()} data-testid="add-staff-button">Add Staff</Button> : null}
      />
      <div className="neu-card mb-6 flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name, email or skill" className="flex-1" testId="staff-search" />
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <Select aria-label="Department" placeholder="All departments" options={DEPARTMENTS} value={department} onChange={(e) => setDepartment(e.target.value)} wrapperClassName="sm:w-48" data-testid="staff-filter-department" />
          <Select aria-label="Availability" placeholder="Any availability" options={AVAILABILITY} value={availability} onChange={(e) => setAvailability(e.target.value)} wrapperClassName="sm:w-44" data-testid="staff-filter-availability" />
        </div>
        <Segmented ariaLabel="View mode" value={view} onChange={setView} testId="staff-view-toggle" options={[{ value: "grid", icon: LayoutGrid, ariaLabel: "Grid view" }, { value: "table", icon: List, ariaLabel: "Table view" }]} />
      </div>

      {error ? (
        <ErrorState message={error.message} onRetry={reload} />
      ) : view === "table" ? (
        <StaffTable rows={rows} sort={sort} onSort={setSort} loading={loading} empty={empty} onOpen={open} />
      ) : loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} lines={4} />)}</div>
      ) : rows.length === 0 ? (
        <div className="neu-card">{empty}</div>
      ) : (
        <motion.div variants={listVariants} initial="hidden" animate="show" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" data-testid="staff-grid">
          {rows.map((m) => <StaffCard key={m.id} member={m} onOpen={open} />)}
        </motion.div>
      )}
      <AddStaffModal open={addModal.isOpen} onClose={addModal.close} onCreated={(m) => setData((list) => [...list, m])} />
    </div>
  );
}
