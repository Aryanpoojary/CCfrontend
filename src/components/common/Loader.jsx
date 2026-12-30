import { Loader2 } from "lucide-react";
import { cn } from "../../utils/helpers";

export function Skeleton({ className }) {
  return <div className={cn("skeleton h-4", className)} aria-hidden />;
}

export function Spinner({ className }) {
  return <Loader2 className={cn("h-5 w-5 animate-spin text-primary", className)} aria-label="Loading" />;
}

export function SkeletonCard({ className, lines = 3 }) {
  return (
    <div className={cn("neu-card space-y-3 p-5", className)} aria-hidden>
      <Skeleton className="h-10 w-10 rounded-2xl" />
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={cn("h-3.5", i === 0 ? "w-2/3" : "w-full")} />
      ))}
    </div>
  );
}

export function Loader({ label = "Loading" }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted" role="status">
      <Spinner /> {label}
    </div>
  );
}

export default Loader;
