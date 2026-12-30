import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Building2, ClipboardList, CornerDownLeft, Search, User } from "lucide-react";
import { searchAll } from "../../services/searchService";
import { cn } from "../../utils/helpers";

const TYPE_ICON = { Complaints: ClipboardList, Staff: User, Buildings: Building2 };

export function GlobalSearch({ className }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const wrapRef = useRef(null);
  const results = useMemo(() => searchAll(query), [query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    const onKey = (e) => {
      const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    const onClick = (e) => !wrapRef.current?.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const go = (r) => {
    navigate(r.to);
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, results.length - 1));
    else if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
    else if (e.key === "Enter" && results[active]) go(results[active]);
    else if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    } else return;
    e.preventDefault();
  };

  const showPanel = open && query.trim().length > 0;

  return (
    <div ref={wrapRef} className={cn("relative min-w-0", className)}>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded={showPanel}
        aria-controls="global-search-results"
        aria-activedescendant={showPanel && results[active] ? `gs-${results[active].id}` : undefined}
        aria-label="Search complaints, staff and buildings"
        placeholder="Search complaints, staff, buildings…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        data-testid="global-search-input"
        className="field h-10 pl-10 pr-12"
      />
      <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-line px-1.5 text-[10px] font-semibold text-muted sm:block">/</kbd>
      <AnimatePresence>
        {showPanel && (
          <motion.ul
            id="global-search-results"
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="glass-strong absolute left-0 right-0 top-full z-50 mt-2 max-h-[60vh] overflow-y-auto rounded-panel p-2 sm:min-w-[380px]"
            data-testid="global-search-results"
          >
            {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches for "{query}"</li>}
            {results.map((r, i) => {
              const Icon = TYPE_ICON[r.type];
              return (
                <li key={`${r.type}-${r.id}`}>
                  {(i === 0 || results[i - 1].type !== r.type) && <p className="eyebrow px-3 pb-1 pt-2">{r.type}</p>}
                  <button
                    type="button"
                    id={`gs-${r.id}`}
                    role="option"
                    aria-selected={i === active}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(r)}
                    data-testid={`global-search-result-${r.id}`}
                    className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors", i === active ? "bg-primary/10" : "hover:bg-ink/5")}
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface text-primary shadow-neu-sm dark:text-indigo-300">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">{r.title}</span>
                      <span className="block truncate text-xs text-muted">{r.subtitle}</span>
                    </span>
                    {i === active && <CornerDownLeft className="h-3.5 w-3.5 text-muted" aria-hidden />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default GlobalSearch;
