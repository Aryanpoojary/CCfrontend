import { cn, hashString, initials } from "../../utils/helpers";

const GRADIENTS = [
  "from-indigo-500 to-violet-500",
  "from-cyan-500 to-blue-500",
  "from-emerald-500 to-teal-500",
  "from-amber-500 to-orange-500",
  "from-pink-500 to-rose-500",
  "from-violet-500 to-fuchsia-500",
  "from-sky-500 to-indigo-500",
];
const SIZES = { xs: "h-6 w-6 text-[9px]", sm: "h-8 w-8 text-[11px]", md: "h-10 w-10 text-xs", lg: "h-14 w-14 text-base", xl: "h-20 w-20 text-xl" };

export function Avatar({ name = "", size = "md", className }) {
  return (
    <span
      role="img"
      aria-label={name}
      className={cn("inline-grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-bold text-white ring-2 ring-white/80 dark:ring-white/10", GRADIENTS[hashString(name) % GRADIENTS.length], SIZES[size], className)}
    >
      {initials(name)}
    </span>
  );
}

export default Avatar;
