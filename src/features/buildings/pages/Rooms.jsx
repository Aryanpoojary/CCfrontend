import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertCircle, ArrowLeft, Boxes, DoorOpen, FilterX, QrCode, SearchX } from "lucide-react";
import { PageHeader } from "../../../components/layout/PageHeader";
import { Button } from "../../../components/common/Button";
import { SearchBar } from "../../../components/common/SearchBar";
import { Select } from "../../../components/common/Input";
import { Skeleton } from "../../../components/common/Loader";
import { EmptyState, ErrorState } from "../../../components/common/States";
import { MetricCard } from "../../../components/charts/AnalyticsCards";
import { RoomTable } from "../components/RoomTable";
import { buildingService } from "../../../services/buildingService";
import { useAsync } from "../../../hooks/useAsync";
import { QR_STATUSES, ROOM_TYPES } from "../../../utils/constants";
import { matches, sortRows } from "../../../utils/helpers";
import { listVariants } from "../../../utils/motion";

export default function Rooms() {
  const { buildingId } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useAsync(() => buildingService.getBuilding(buildingId), [buildingId]);
  const [search, setSearch] = useState("");
  const [floor, setFloor] = useState("");
  const [type, setType] = useState("");
  const [qr, setQr] = useState("");
  const [sort, setSort] = useState({ key: "number", dir: "asc" });

  const rows = useMemo(
    () => sortRows((data?.rooms || []).filter((r) => matches(search, r.number, r.type) && (!floor || r.floor === Number(floor)) && (!type || r.type === type) && (!qr || r.qrStatus === qr)), sort),
    [data, search, floor, type, qr, sort],
  );

  if (loading) {
    return (
      <div className="space-y-6" data-testid="rooms-skeleton">
        <Skeleton className="h-9 w-72" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-32 rounded-card" />)}</div>
        <Skeleton className="h-[420px] rounded-card" />
      </div>
    );
  }
  if (error) return <ErrorState message={error.message} onRetry={reload} />;
  if (!data) return <div className="neu-card"><EmptyState title="Building not found" action={<Button icon={ArrowLeft} onClick={() => navigate("/buildings")}>Back to buildings</Button>} /></div>;

  const { building: b } = data;
  const hasFilters = search || floor || type || qr;
  const clear = () => {
    setSearch("");
    setFloor("");
    setType("");
    setQr("");
  };
  const floors = Array.from({ length: b.floors }, (_, i) => ({ value: String(i + 1), label: `Floor ${i + 1}` }));

  return (
    <div data-testid="rooms-page">
      <PageHeader
        title={`${b.name} · Rooms`}
        subtitle={`${b.code} · ${b.floors} floors · managed by ${b.manager}`}
        breadcrumbs={[{ label: "Buildings", to: "/buildings" }, { label: b.name, to: `/buildings/${b.id}/rooms` }, { label: "Rooms" }]}
        actions={<Button variant="secondary" icon={ArrowLeft} onClick={() => navigate("/buildings")} data-testid="rooms-back">All buildings</Button>}
      />
      <motion.div variants={listVariants} initial="hidden" animate="show" className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Rooms" value={b.roomCount} icon={DoorOpen} color="#EA5A2A" />
        <MetricCard label="Equipment" value={b.equipmentCount} icon={Boxes} color="#7A9A6B" />
        <MetricCard label="QR active" value={b.qrActive} suffix={`/${b.roomCount}`} icon={QrCode} color="#2F9E6E" />
        <MetricCard label="Open complaints" value={b.openComplaints} icon={AlertCircle} color="#D64545" />
      </motion.div>
      <div className="neu-card mb-5 flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
        <SearchBar value={search} onChange={setSearch} placeholder="Search room number or type" className="flex-1" testId="room-search" />
        <div className="grid grid-cols-3 gap-3 lg:flex">
          <Select aria-label="Floor" placeholder="All floors" options={floors} value={floor} onChange={(e) => setFloor(e.target.value)} wrapperClassName="lg:w-36" data-testid="room-filter-floor" />
          <Select aria-label="Type" placeholder="All types" options={ROOM_TYPES} value={type} onChange={(e) => setType(e.target.value)} wrapperClassName="lg:w-36" data-testid="room-filter-type" />
          <Select aria-label="QR status" placeholder="Any QR" options={QR_STATUSES} value={qr} onChange={(e) => setQr(e.target.value)} wrapperClassName="lg:w-36" data-testid="room-filter-qr" />
        </div>
        {hasFilters && <Button variant="ghost" icon={FilterX} onClick={clear} data-testid="room-clear-filters">Clear</Button>}
      </div>
      <p className="mb-3 text-sm text-muted" data-testid="room-count"><span className="font-semibold text-ink tabular">{rows.length}</span> of {data.rooms.length} rooms</p>
      <RoomTable rows={rows} sort={sort} onSort={setSort} empty={<EmptyState icon={SearchX} title="No rooms match your filters" action={<Button variant="secondary" icon={FilterX} onClick={clear}>Clear filters</Button>} />} />
    </div>
  );
}
