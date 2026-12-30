import { TONE_CLASSES } from "../../utils/constants";
import { cn } from "../../utils/helpers";

export function Badge({ tone = "slate", dot = false, pulse = false, className, children, ...props }) {
  const t = TONE_CLASSES[tone] || TONE_CLASSES.slate;
  return (
    <span
      className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset", t.badge, className)}
      {...props}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          {pulse && <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-75", t.dot)} />}
          <span className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", t.dot)} />
        </span>
      )}
      {children}
    </span>
  );
}

export default Badge;
