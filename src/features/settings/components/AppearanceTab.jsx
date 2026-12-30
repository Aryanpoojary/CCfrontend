import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { Card, CardHeader } from "../../../components/common/Card";
import { useTheme } from "../../../hooks/useTheme";
import { cn } from "../../../utils/helpers";

const OPTIONS = [
  { value: "light", label: "Light", icon: Sun, hint: "Warm stone surfaces" },
  { value: "dark", label: "Dark", icon: Moon, hint: "Deep charcoal, easy on the eyes" },
  { value: "system", label: "System", icon: Monitor, hint: "Follows your device" },
];

function Preview({ mode }) {
  const dark = mode === "dark";
  const split = mode === "system";
  const pane = (d) => (
    <div className={cn("flex h-full flex-1 gap-1.5 p-2", d ? "bg-[#201F22]" : "bg-[#E8E4DE]")}>
      <div className={cn("w-1/4 rounded-md", d ? "bg-[#2A292D]" : "bg-white/80")}>
        <div className="m-1.5 h-2 rounded bg-gradient-to-r from-indigo-600 to-violet-600" />
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="h-5 rounded-md bg-gradient-to-r from-indigo-600 to-violet-600" />
        <div className="grid flex-1 grid-cols-2 gap-1.5">
          <div className={cn("rounded-md", d ? "bg-[#2A292D]" : "bg-white shadow-sm")} />
          <div className={cn("rounded-md", d ? "bg-[#2A292D]" : "bg-white shadow-sm")} />
        </div>
      </div>
    </div>
  );
  return <div className="flex h-28 overflow-hidden rounded-xl ring-1 ring-line">{split ? <>{pane(false)}{pane(true)}</> : pane(dark)}</div>;
}

export function AppearanceTab() {
  const { theme, setTheme } = useTheme();
  const choose = (value) => {
    setTheme(value);
    toast.success(`Theme set to ${value}`);
  };
  return (
    <Card data-testid="settings-appearance">
      <CardHeader title="Appearance" subtitle="Choose how CampusCare looks. Changes apply instantly." />
      <div role="radiogroup" aria-label="Theme" className="grid gap-4 md:grid-cols-3">
        {OPTIONS.map((o) => {
          const active = theme === o.value;
          return (
            <motion.button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={active}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => choose(o.value)}
              data-testid={`theme-option-${o.value}`}
              className={cn("rounded-panel bg-canvas p-3 text-left transition-shadow", active ? "shadow-neu ring-2 ring-primary" : "shadow-neu-sm hover:shadow-neu")}
            >
              <Preview mode={o.value} />
              <div className="mt-3 flex items-center gap-2.5 px-1">
                <o.icon className="h-4 w-4 text-muted" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-ink">{o.label}</p>
                  <p className="text-xs text-muted">{o.hint}</p>
                </div>
                {active && <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-white"><Check className="h-3 w-3" /></span>}
              </div>
            </motion.button>
          );
        })}
      </div>
    </Card>
  );
}

export default AppearanceTab;
