import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { ArrowRight, Eye, EyeOff, Lock, Mail, QrCode, ShieldCheck, Timer, User, Wrench } from "lucide-react";
import { Button } from "../../../components/common/Button";
import { Input, Select } from "../../../components/common/Input";
import { GoogleSignInButton } from "../../../components/common/GoogleSignInButton";
import { useAuth } from "../../../context/AuthContext";
import { APP_NAME } from "../../../utils/constants";
import { isValidEmail } from "../../../utils/helpers";
import { REGISTER } from "../../../constants/testIds/auth";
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
        <h2 className="text-4xl font-bold leading-tight tracking-tight">Join CampusCare today.</h2>
        <p className="mt-4 text-base text-indigo-100/80">Register to report issues, track facilities, and stay connected with campus operations.</p>
        <ul className="mt-8 space-y-3">
          {FEATURES.map((f) => (
            <li key={f.text} className="flex items-center gap-3 text-sm text-indigo-50">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/10 backdrop-blur"><f.icon className="h-4 w-4" /></span>
              {f.text}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative text-xs text-indigo-100/70">
        Empowering students, faculty, and administrators.
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

export default function Signup() {
  const { signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", role: "student" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = "Name must be at least 2 characters";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!isValidEmail(form.email)) next.email = "Enter a valid email address";
    if (!form.password) next.password = "Password is required";
    else if (form.password.length < 6) next.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword) next.confirmPassword = "Passwords do not match";
    setErrors(next);
    return !Object.keys(next).length;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await signup(form);
      toast.success("Account created successfully!");
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (err) {
      setErrors({ form: err.message });
      toast.error(err.message || "Registration failed");
      setLoading(false);
    }
  };

  const handleGoogleCredential = async (credential, fallbackData = {}) => {
    setGoogleLoading(true);
    try {
      await loginWithGoogle(credential, fallbackData);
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
          className="glass relative w-full max-w-md space-y-4 rounded-card p-7 sm:p-9"
          data-testid="register-form"
        >
          <div className="space-y-1">
            <span className="gradient-primary grid h-12 w-12 place-items-center rounded-2xl text-white shadow-glow lg:hidden"><Wrench className="h-5 w-5" /></span>
            <p className="eyebrow">Get Started</p>
            <h1 className="text-3xl font-bold tracking-tight text-ink">Create an Account</h1>
            <p className="text-sm text-muted">Sign up to access the CampusCare system.</p>
          </div>

          {errors.form && (
            <div role="alert" className="rounded-field border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-sm font-medium text-red-700 dark:text-red-300">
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
            <span className="bg-canvas px-3 text-xs uppercase tracking-wider text-muted">or register with email</span>
            <div className="w-full border-t border-ink/10" />
          </div>

          <Input
            label="Full Name"
            type="text"
            icon={User}
            placeholder="Jane Doe"
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            error={errors.name}
            data-testid={REGISTER.nameInput}
          />

          <Input
            label="Email address"
            type="email"
            icon={Mail}
            placeholder="you@campus.edu"
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            error={errors.email}
            data-testid={REGISTER.emailInput}
          />

          <Select
            label="Role"
            value={form.role}
            onChange={set("role")}
            options={[
              { value: "student", label: "Student" },
              { value: "faculty", label: "Faculty" },
              { value: "technician", label: "Technician / Staff" },
              { value: "admin", label: "Admin" },
            ]}
          />

          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            icon={Lock}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            value={form.password}
            onChange={set("password")}
            error={errors.password}
            data-testid={REGISTER.passwordInput}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:text-ink"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />

          <Input
            label="Confirm Password"
            type={showPassword ? "text" : "password"}
            icon={Lock}
            placeholder="Confirm password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={set("confirmPassword")}
            error={errors.confirmPassword}
            data-testid={REGISTER.passwordConfirmInput}
          />

          <Button type="submit" size="lg" className="w-full mt-2" loading={loading} iconRight={loading ? undefined : ArrowRight} data-testid={REGISTER.submitButton}>
            {loading ? "Creating account…" : "Create Account"}
          </Button>

          <p className="text-center text-xs text-muted">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline" data-testid={REGISTER.loginLink}>
              Sign in
            </Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
}