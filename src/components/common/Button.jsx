import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "../../utils/helpers";

const VARIANTS = {
  primary: "gradient-primary text-white shadow-glow hover:shadow-[0_16px_30px_-10px_rgba(234,90,42,.75)] hover:brightness-105",
  secondary: "bg-surface text-ink shadow-neu-sm hover:text-primary active:shadow-neu-in dark:hover:text-indigo-400",
  ghost: "text-muted hover:text-ink hover:bg-ink/[0.05] active:shadow-neu-in",
  danger: "bg-danger text-white shadow-[0_12px_24px_-10px_rgba(214,69,69,.7)] hover:bg-red-600",
};

const SIZES = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-sm gap-2",
  icon: "h-10 w-10",
  "icon-sm": "h-8 w-8",
};

export const Button = forwardRef(function Button(
  { variant = "primary", size = "md", loading = false, icon: Icon, iconRight: IconRight, className, children, disabled, type = "button", ...props },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      type={type}
      whileTap={{ scale: 0.96 }}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex select-none items-center justify-center whitespace-nowrap rounded-field font-semibold transition-[box-shadow,background-color,color,filter,opacity] duration-200 disabled:cursor-not-allowed disabled:opacity-60",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
      {...props}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden />}
      {children}
      {IconRight && <IconRight className="h-4 w-4 shrink-0" aria-hidden />}
    </motion.button>
  );
});

export default Button;
