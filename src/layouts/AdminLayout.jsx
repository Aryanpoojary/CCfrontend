import { useEffect, useState } from "react";
import { useLocation, useNavigate, useOutlet } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Sidebar } from "../components/layout/Sidebar";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { ConfirmDialog } from "../components/common/Modal";
import { NotificationProvider } from "../context/NotificationContext";
import { useAuth } from "../context/AuthContext";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { STORAGE_KEYS } from "../utils/constants";
import { cn } from "../utils/helpers";
import { pageVariants } from "../utils/motion";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(STORAGE_KEYS.sidebar) === "1");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const outlet = useOutlet();
  const isCollapsed = collapsed || !isDesktop;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.sidebar, collapsed ? "1" : "0");
  }, [collapsed]);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  const handleLogout = () => {
    setConfirmLogout(false);
    logout();
    toast.success("You have been logged out");
    navigate("/login", { replace: true });
  };

  return (
    <NotificationProvider>
      <div className="relative min-h-screen">
        <Sidebar
          collapsed={collapsed}
          forceCollapsed={!isDesktop}
          onToggle={() => setCollapsed((c) => !c)}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          onLogout={() => setConfirmLogout(true)}
        />
        <div className={cn("flex min-h-screen flex-col transition-[padding] duration-300 md:pl-[96px]", !isCollapsed && "lg:pl-[276px]")}>
          <Navbar onOpenMenu={() => setMobileOpen(true)} onLogout={() => setConfirmLogout(true)} />
          <main className="flex-1 px-3 py-6 md:px-6 md:py-8 lg:px-8" id="main-content">
            {/* Enter-only page transition: AnimatePresence mode="wait" could get stuck on exit (blank page after navigation). */}
            <motion.div key={location.pathname} variants={pageVariants} initial="hidden" animate="show">
              {outlet}
            </motion.div>
          </main>
          <Footer />
        </div>
        <ConfirmDialog
          open={confirmLogout}
          onClose={() => setConfirmLogout(false)}
          onConfirm={handleLogout}
          title="Log out of CampusCare?"
          message="You will need to sign in again to manage complaints and staff."
          confirmLabel="Log out"
          testId="logout-dialog"
        />
      </div>
    </NotificationProvider>
  );
}
