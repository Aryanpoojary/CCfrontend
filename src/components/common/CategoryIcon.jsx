import { Armchair, Brush, Droplets, HardHat, ShieldAlert, Wifi, Wind, Zap, Wrench } from "lucide-react";

const ICONS = { Electrical: Zap, Plumbing: Droplets, HVAC: Wind, Furniture: Armchair, "Network/IT": Wifi, Cleaning: Brush, Civil: HardHat, Safety: ShieldAlert };

export function CategoryIcon({ category, className = "h-4 w-4" }) {
  const Icon = ICONS[category] || Wrench;
  return <Icon className={className} aria-hidden />;
}

export default CategoryIcon;
