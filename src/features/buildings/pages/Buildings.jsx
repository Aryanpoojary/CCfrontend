import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2, Boxes, DoorOpen, QrCode } from "lucide-react";
import { PageHeader } from "../../../components/layout/PageHeader";
import { SearchBar } from "../../../components/common/SearchBar";
import { SkeletonCard } from "../../../components/common/Loader";
import { EmptyState, ErrorState } from "../../../components/common/States";
import { MetricCard } from "../../../components/charts/AnalyticsCards";
import { BuildingCard } from "../components/BuildingCard";
import { buildingService } from "../../../services/buildingService";
import { useAsync } from "../../../hooks/useAsync";
import { matches } from "../../../utils/helpers";
import { listVariants } from "../../../utils/motion";

export default function Buildings() {
  const navigate = useNavigate();
  const { data, loading, error, reload } = useAsync(buildingService.getBuildings, []);
  const [search, setSearch] = useState("");
  const list = useMemo(() => (data || []).filter((b) => matches(search, b.name, b.code, b.manager)), [data, search]);
  const totals = useMemo(() => (data || []).reduce((t, b) => ({ rooms: t.rooms + b.roomCount, equipment: t.equipment + b.equipmentCount, qr: t.qr + b.qrActive }), { rooms: 0, equipment: 0, qr: 0 }), [data]);

  return (
    <div data-testid="buildings-page">
      <PageHeader
        title="Buildings"
        subtitle="Facilities, rooms, equipment and QR coverage across campus."
        breadcrumbs={[{ label: "Dashboard", to: "/dashboard" }, { label: "Buildings" }]}
        actions={<SearchBar value={search} onChange={setSearch} placeholder="Search buildings" className="w-full md:w-72" testId="building-search" />}
      />
      {error ? (
        <ErrorState message={error.message} onRetry={reload} />
      ) : loading ? (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <SkeletonCard key={i} lines={2} />)}</div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} lines={5} />)}</div>
        </div>
      ) : (
        <>
          <motion.div variants={listVariants} initial="hidden" animate="show" className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Buildings" value={data.length} icon={Building2} color="#EA5A2A" />
            <MetricCard label="Rooms" value={totals.rooms} icon={DoorOpen} color="#5C524A" />
            <MetricCard label="Equipment" value={totals.equipment} icon={Boxes} color="#7A9A6B" />
            <MetricCard label="QR coverage" value={totals.rooms ? (totals.qr / totals.rooms) * 100 : 0} suffix="%" icon={QrCode} color="#2F9E6E" />
          </motion.div>
          {list.length === 0 ? (
            <div className="neu-card"><EmptyState icon={Building2} title="No buildings found" message={`Nothing matches "${search}".`} /></div>
          ) : (
            <motion.div variants={listVariants} initial="hidden" animate="show" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" data-testid="buildings-grid">
              {list.map((b) => <BuildingCard key={b.id} building={b} onOpen={() => navigate(`/buildings/${b.id}/rooms`)} />)}
            </motion.div>
          )}
        </>
      )}
    </div>
  );
}
