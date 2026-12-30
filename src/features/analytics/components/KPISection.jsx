import { Clock, RotateCcw, ShieldCheck, Smile } from "lucide-react";
import { AnalyticsCards } from "../../../components/charts/AnalyticsCards";

export function KPISection({ kpis, rangeLabel }) {
  const deltaLabel = `vs previous ${rangeLabel.replace("Last ", "")}`;
  const items = [
    { key: "avgResolution", label: "Avg Resolution Time", value: kpis.avgResolution.value, decimals: 1, suffix: "h", delta: kpis.avgResolution.delta, goodWhen: "down", icon: Clock, color: "#EA5A2A", deltaLabel },
    { key: "sla", label: "SLA Compliance", value: kpis.sla.value, decimals: 1, suffix: "%", delta: kpis.sla.delta, deltaSuffix: " pts", goodWhen: "up", icon: ShieldCheck, color: "#2F9E6E", deltaLabel },
    { key: "reopen", label: "Reopen Rate", value: kpis.reopen.value, decimals: 1, suffix: "%", delta: kpis.reopen.delta, deltaSuffix: " pts", goodWhen: "down", icon: RotateCcw, color: "#E0A21B", deltaLabel },
    { key: "satisfaction", label: "Satisfaction (survey)", value: kpis.satisfaction.value, decimals: 1, suffix: "/5", delta: kpis.satisfaction.delta, deltaSuffix: " pts", goodWhen: "up", icon: Smile, color: "#7A9A6B", deltaLabel },
  ];
  return <AnalyticsCards items={items} />;
}

export default KPISection;
