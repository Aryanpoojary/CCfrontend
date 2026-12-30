import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";
import { cn } from "../../utils/helpers";

const WIDTH = 216;

// Dropdown rendered in a portal so it is never clipped by scroll containers (tables).
export function Menu({ items, label = "Open menu", triggerContent, triggerClassName, testId = "menu" }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const triggerRef = useRef(null);
  const listRef = useRef(null);

  useLayoutEffect(() => {
    if (!open) return;
    const r = triggerRef.current.getBoundingClientRect();
    const left = Math.max(8, Math.min(r.right - WIDTH, window.innerWidth - WIDTH - 8));
    // Open upward when there is not enough room below the trigger.
    const flip = window.innerHeight - r.bottom < 320 && r.top > window.innerHeight - r.bottom;
    setPos(flip ? { bottom: window.innerHeight - r.top + 6, left } : { top: r.bottom + 6, left });
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    listRef.current?.querySelector("[role=menuitem]")?.focus();
    const close = (e) => {
      if (!listRef.current?.contains(e.target) && !triggerRef.current?.contains(e.target)) setOpen(false);
    };
    const dismiss = () => setOpen(false);
    document.addEventListener("mousedown", close);
    window.addEventListener("resize", dismiss);
    window.addEventListener("scroll", dismiss, true);
    return () => {
      document.removeEventListener("mousedown", close);
      window.removeEventListener("resize", dismiss);
      window.removeEventListener("scroll", dismiss, true);
    };
  }, [open]);

  const onKeyDown = (e) => {
    const nodes = [...listRef.current.querySelectorAll("[role=menuitem]")];
    const idx = nodes.indexOf(document.activeElement);
    if (e.key === "ArrowDown") nodes[(idx + 1) % nodes.length]?.focus();
    else if (e.key === "ArrowUp") nodes[(idx - 1 + nodes.length) % nodes.length]?.focus();
    else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
      triggerRef.current.focus();
    } else return;
    e.preventDefault();
  };

  const select = (item) => {
    setOpen(false);
    item.onClick();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        data-testid={testId}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        className={cn("grid h-8 w-8 place-items-center rounded-lg text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink", triggerClassName)}
      >
        {triggerContent || <MoreHorizontal className="h-4 w-4" />}
      </button>
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={listRef}
              role="menu"
              onKeyDown={onKeyDown}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.14 }}
              style={{ ...pos, width: WIDTH }}
              className="glass-strong fixed z-[70] max-h-[60vh] overflow-y-auto rounded-panel p-1.5"
            >
              {items.map((item, i) =>
                item.type === "label" ? (
                  <p key={i} className="eyebrow px-3 pb-1 pt-2">{item.label}</p>
                ) : item.type === "divider" ? (
                  <div key={i} className="my-1 h-px bg-line/70" />
                ) : (
                  <button
                    key={item.label}
                    role="menuitem"
                    type="button"
                    onClick={() => select(item)}
                    data-testid={item.testId}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium outline-none transition-colors focus:bg-primary/10 hover:bg-primary/10",
                      item.danger ? "text-danger" : "text-ink",
                    )}
                  >
                    {item.icon && <item.icon className="h-4 w-4 text-muted" aria-hidden />}
                    {item.label}
                  </button>
                ),
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

export default Menu;
