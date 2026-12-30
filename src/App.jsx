import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import AppRoutes from "./routes/AppRoutes";

const toastOptions = {
  duration: 3200,
  style: {
    background: "var(--glass-strong)",
    color: "rgb(var(--c-ink))",
    border: "1px solid var(--glass-border)",
    backdropFilter: "blur(18px)",
    borderRadius: "14px",
    boxShadow: "var(--glass-shadow)",
    fontSize: "14px",
    fontWeight: 500,
    padding: "10px 14px",
  },
  success: { iconTheme: { primary: "#2F9E6E", secondary: "#fff" } },
  error: { iconTheme: { primary: "#D64545", secondary: "#fff" } },
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
          <Toaster position="top-right" toastOptions={toastOptions} containerStyle={{ top: 88 }} />
        </MotionConfig>
      </AuthProvider>
    </ThemeProvider>
  );
}
