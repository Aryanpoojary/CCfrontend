import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { ArrowRight, Eye, EyeOff, Lock, Mail, QrCode, ShieldCheck, Timer, Wrench } from "lucide-react";
import { Button } from "../../../components/common/Button";
import { Input } from "../../../components/common/Input";
import { GoogleSignInButton } from "../../../components/common/GoogleSignInButton";
import { useAuth } from "../../../context/AuthContext";
import { APP_NAME } from "../../../utils/constants";
import { isValidEmail } from "../../../utils/helpers";
import { LOGIN } from "../../../constants/testIds/auth";
import { analyticsService } from "../../../services/analyticsService";
import campus from "../../../assets/images/campus.jpg";

const FEATURES = [
  { icon: Timer, text: "Track every complaint against its SLA in real time" },
  { icon: QrCode, text: "QR-tagged rooms for instant, located reporting" },
  { icon: ShieldCheck, text: "Assign the right technician in two clicks" },
];

function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden rounded-[28px] lg:flex lg:flex-col lg:justify-between lg:p-12">
      <img src={campus} alt="University campus building" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/90 via-indigo-900/80 to-violet-900/70" />
      <div className="relative flex items-center gap-3 text-white">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15 backdrop-blur"><Wrench className="h-5 w-5" /></span>
        <span className="text-lg font-bold tracking-tight">{APP_NAME}</span>
      </div>
      <div className="relative max-w-md text-white">
        <h2 className="text-4xl font-bold leading-tight tracking-tight">Keep every corner of campus running smoothly.</h2>
        <p className="mt-4 text-base text-indigo-100/80">One console for complaints, technicians, buildings and service levels.</p>
        <ul className="mt-8 space-y-3">
          {FEATURES.map((f) => (
            <li key={f.text} className="flex items-center gap-3 text-sm text-indigo-50">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/10 backdrop-blur"><f.icon className="h-4 w-4" /></span>
              {f.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Login() {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.email.trim()) next.email = "Email is required";
    else if (!isValidEmail(form.email)) next.email = "Enter a valid email address";
    if (!form.password) next.password = "Password is required";
    setErrors(next);
    return !Object.keys(next).length;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login(form);
      toast.success("Welcome back!");
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (err) {
      setErrors({ form: err.message });
      toast.error(err.message || "Sign in failed");
      setLoading(false);
    }
  };

  const handleGoogleCredential = async (credential, fallbackData = {}) => {
    setGoogleLoading(true);
    try {
      await loginWithGoogle(credential, fallbackData, form.remember);
      toast.success("Signed in with Google!");
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (err) {
      toast.error(err.message || "Google authentication failed");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen gap-6 p-4 sm:p-6 lg:grid-cols-[1.1fr_1fr]">
      <BrandPanel />
      <div className="relative flex items-center justify-center py-10">
        <div className="pointer-events-none absolute right-10 top-10 h-64 w-64 rounded-full bg-primary/20 blur-[90px]" aria-hidden />
        <div className="pointer-events-none absolute bottom-10 left-6 h-56 w-56 rounded-full bg-accent/20 blur-[90px]" aria-hidden />
        <motion.form
          onSubmit={submit}
          noValidate
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass relative w-full max-w-md space-y-5 rounded-card p-7 sm:p-9"
          data-testid="login-form"
        >
          <div className="space-y-2">
            <span className="gradient-primary grid h-12 w-12 place-items-center rounded-2xl text-white shadow-glow lg:hidden"><Wrench className="h-5 w-5" /></span>
            <p className="eyebrow">Admin console</p>
            <h1 className="text-3xl font-bold tracking-tight text-ink">Sign in to {APP_NAME}</h1>
            <p className="text-sm text-muted">Manage complaints, staff and campus facilities.</p>
          </div>
          {errors.form && (
            <div role="alert" className="rounded-field border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-sm font-medium text-red-700 dark:text-red-300" data-testid="login-error">
              {errors.form}
            </div>
          )}

          {/* Official Google Identity Services OAuth button */}
          <GoogleSignInButton
            onCredentialReceived={handleGoogleCredential}
            loading={googleLoading}
          />

          <div className="relative flex items-center justify-center py-1">
            <div className="w-full border-t border-ink/10" />
            <span className="bg-canvas px-3 text-xs uppercase tracking-wider text-muted">or sign in with email</span>
            <div className="w-full border-t border-ink/10" />
          </div>

          <Input label="Email address" type="email" icon={Mail} placeholder="you@campus.edu" autoComplete="email" value={form.email} onChange={set("email")} error={errors.email} data-testid={LOGIN.emailInput} />
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            icon={Lock}
            placeholder="Enter your password"
            autoComplete="current-password"
            value={form.password}
            onChange={set("password")}
            error={errors.password}
            data-testid="login-password-input"
            rightSlot={
              <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label={showPassword ? "Hide password" : "Show password"} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:text-ink" data-testid="login-toggle-password">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted">
            <input type="checkbox" checked={form.remember} onChange={set("remember")} className="h-4 w-4 rounded accent-primary" data-testid="login-remember-checkbox" />
            Remember me on this device
          </label>
          <Button type="submit" size="lg" className="w-full" loading={loading} iconRight={loading ? undefined : ArrowRight} data-testid={LOGIN.submitButton}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>

          <p className="text-center text-xs text-muted">
            Don't have an account?{" "}
            <Link to="/signup" className="font-semibold text-primary hover:underline" data-testid={LOGIN.registerLink}>
              Create account
            </Link>
          </p>

          <div className="neu-inset p-3.5 text-xs text-muted" data-testid="login-backend-hint">
            Your credentials are verified by the CampusCare backend.
          </div>
        </motion.form>
      </div>
    </div>
  );
}
