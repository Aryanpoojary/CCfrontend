import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Compass, LayoutDashboard } from "lucide-react";
import { Button } from "../../../components/common/Button";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="grid min-h-[65vh] place-items-center" data-testid="not-found-page">
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="neu-card max-w-lg px-8 py-12 text-center">
        <div className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-[26px] shadow-neu-in">
          <Compass className="h-9 w-9 text-primary dark:text-indigo-300" strokeWidth={1.6} />
        </div>
        <p className="text-gradient text-7xl font-extrabold tracking-tighter tabular">404</p>
        <h1 className="mt-3 text-2xl font-bold text-ink">This page wandered off campus</h1>
        <p className="mt-2 text-sm text-muted">The page you are looking for doesn't exist or has been moved.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <Button variant="secondary" icon={ArrowLeft} onClick={() => navigate(-1)} data-testid="not-found-back">Go back</Button>
          <Button icon={LayoutDashboard} onClick={() => navigate("/dashboard")} data-testid="not-found-dashboard">Dashboard</Button>
        </div>
      </motion.div>
    </div>
  );
}
