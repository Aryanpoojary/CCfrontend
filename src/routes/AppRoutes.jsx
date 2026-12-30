import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";
import Login from "../features/auth/pages/Login";
import Signup from "../features/auth/pages/Signup";
import Dashboard from "../features/dashboard/pages/Dashboard";
import ComplaintList from "../features/complaints/pages/ComplaintList";
import ComplaintDetails from "../features/complaints/pages/ComplaintDetails";
import StaffList from "../features/staff/pages/StaffList";
import StaffDetails from "../features/staff/pages/StaffDetails";
import Buildings from "../features/buildings/pages/Buildings";
import Rooms from "../features/buildings/pages/Rooms";
import Analytics from "../features/analytics/pages/Analytics";
import Notifications from "../features/notifications/pages/Notifications";
import Settings from "../features/settings/pages/Settings";
import NotFound from "../features/errors/pages/NotFound";

function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (adminOnly && !isAdmin) return <Navigate to="/dashboard" replace />;
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/register" element={<Signup />} />
      </Route>
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/complaints" element={<ComplaintList />} />
        <Route path="/complaints/:id" element={<ComplaintDetails />} />
        <Route
          path="/staff"
          element={
            <ProtectedRoute adminOnly>
              <StaffList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/staff/:id"
          element={
            <ProtectedRoute adminOnly>
              <StaffDetails />
            </ProtectedRoute>
          }
        />
        <Route path="/buildings" element={<Buildings />} />
        <Route path="/buildings/:buildingId/rooms" element={<Rooms />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
