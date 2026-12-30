import { motion } from "framer-motion";
import { cn } from "../../utils/helpers";
import { itemVariants } from "../../utils/motion";

export function Card({ hover = false, className, children, ...props }) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={hover ? { y: -4 } : undefined}
      className={cn("neu-card p-5", hover && "cursor-pointer transition-shadow duration-300 hover:shadow-neu-hover", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({ title, subtitle, action, className }) {
  return (
    <div className={cn("mb-4 flex items-start justify-between gap-3", className)}>
      <div className="min-w-0">
        <h3 className="text-base font-semibold text-ink">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export default Card;
