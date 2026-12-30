import { Inbox, RefreshCcw, ServerCrash } from "lucide-react";
import { Button } from "./Button";
import { cn } from "../../utils/helpers";

function Illustration({ icon: Icon, tone = "primary" }) {
  return (
    <div className="relative mx-auto mb-5 h-24 w-24">
      <div className="absolute inset-0 rounded-[28px] bg-surface shadow-neu" />
      <div className="absolute inset-3 rounded-[22px] shadow-neu-in" />
      <div className={cn("absolute inset-0 grid place-items-center", tone === "danger" ? "text-danger" : "text-primary dark:text-indigo-300")}>
        <Icon className="h-9 w-9" strokeWidth={1.6} aria-hidden />
      </div>
      <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-accent/70 blur-[1px]" />
      <span className="absolute -bottom-1 -left-2 h-3 w-3 rounded-full bg-secondary/60" />
    </div>
  );
}

export function EmptyState({ icon = Inbox, title, message, action, className, testId = "empty-state" }) {
  return (
    <div className={cn("px-6 py-14 text-center", className)} data-testid={testId}>
      <Illustration icon={icon} />
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      {message && <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted">{message}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function ErrorState({ message = "Something went wrong while loading this data.", onRetry, className }) {
  return (
    <div className={cn("neu-card px-6 py-14 text-center", className)} data-testid="error-state" role="alert">
      <Illustration icon={ServerCrash} tone="danger" />
      <h3 className="text-base font-semibold text-ink">Couldn't load data</h3>
      <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted">{message}</p>
      {onRetry && (
        <Button className="mt-5" variant="secondary" icon={RefreshCcw} onClick={onRetry} data-testid="error-retry-button">
          Retry
        </Button>
      )}
    </div>
  );
}
