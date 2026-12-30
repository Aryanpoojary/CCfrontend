import { useState } from "react";
import { CATEGORY_COLORS } from "../../utils/constants";
import { cn } from "../../utils/helpers";
import { CategoryIcon } from "./CategoryIcon";

// Image with a graceful category-coloured fallback when missing or broken.
export function Thumbnail({ src, category, alt, className, onClick, testId }) {
  const [failed, setFailed] = useState(false);
  const color = CATEGORY_COLORS[category] || "#EA5A2A";
  const content =
    src && !failed ? (
      <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover transition-transform duration-300 group-hover/thumb:scale-110" />
    ) : (
      <span className="grid h-full w-full place-items-center" style={{ background: `${color}1f`, color }}>
        <CategoryIcon category={category} className="h-1/2 w-1/2 max-h-6 max-w-6" />
      </span>
    );
  const classes = cn("group/thumb block shrink-0 overflow-hidden rounded-xl shadow-neu-sm", className);
  if (!onClick || !src || failed) return <span className={classes}>{content}</span>;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={`Preview image: ${alt}`}
      data-testid={testId}
      className={classes}
    >
      {content}
    </button>
  );
}

export default Thumbnail;
