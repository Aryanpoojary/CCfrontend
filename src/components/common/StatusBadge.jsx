import { Badge } from "./Badge";
import { toneFor } from "../../utils/constants";

// kind: status | priority | availability | qr — colors resolved from constants.js
export function StatusBadge({ value, kind = "status", className, ...props }) {
  return (
    <Badge tone={toneFor(kind, value)} dot pulse={kind === "priority" && value === "Critical"} className={className} {...props}>
      {value}
    </Badge>
  );
}

export default StatusBadge;
