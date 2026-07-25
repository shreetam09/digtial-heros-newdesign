import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

function formatApiErrorDetail(detail) {
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail))
    return detail.map((e) => (e && typeof e.msg === "string" ? e.msg : JSON.stringify(e))).filter(Boolean).join(" ");
  if (detail && typeof detail.msg === "string") return detail.msg;
  return String(detail);
}

export default function Login() {
  const navigate = useNavigate();
  const { user, setUser, loading } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user) navigate("/dashboard", { replace: true });
  }, [user, loading, navigate]);

  const handleGoogle = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + "/dashboard";
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const endpoint = mode === "login" ? "login" : "register";
      const payload =
        mode === "login"
          ? { email: form.email, password: form.password }
          : { name: form.name, email: form.email, password: form.password };
      const { data } = await axios.post(`${API}/auth/${endpoint}`, payload, { withCredentials: true });
      setUser(data);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(formatApiErrorDetail(err.response?.data?.detail) || err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0d0d] grain flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2.5 mb-10 justify-center" data-testid="login-logo-link">
          <span className="w-2 h-2 rounded-full bg-[#fe2c02]" />
          <span className="font-stat font-semibold tracking-tight text-[15px] text-white">Digital Heroes</span>
        </Link>

        <div className="glass rounded-2xl p-8 lg:p-10">
          <p className="font-mono-label text-[#9ca3af] mb-4">
            {mode === "login" ? "Welcome back" : "Start free — 14 days"}
          </p>
          <h1 className="font-display text-4xl text-white mb-8">
            {mode === "login" ? "Log in." : "Create account."}
          </h1>

          <button
            onClick={handleGoogle}
            className="btn-pill w-full bg-white text-black text-sm font-medium py-3 flex items-center justify-center gap-3"
            data-testid="google-login-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18A10.97 10.97 0 0 0 1 12c0 1.78.43 3.45 1.18 4.94l3.66-2.84z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-4 my-7">
            <span className="h-px flex-1 bg-white/10" />
            <span className="font-mono-label text-[#6b7280]">or</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <form onSubmit={submit} className="space-y-4" data-testid="login-form">
            {mode === "register" && (
              <input
                className="lens-input"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                data-testid="login-name-input"
              />
            )}
            <input
              className="lens-input"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              data-testid="login-email-input"
            />
            <input
              className="lens-input"
              type="password"
              placeholder={mode === "register" ? "Password (min 8 characters)" : "Password"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              data-testid="login-password-input"
            />
            {error && (
              <p className="text-[13px] text-[#fe2c02]" data-testid="login-error">{error}</p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="btn-pill w-full bg-[#fe2c02] text-white text-sm font-semibold py-3 flex items-center justify-center gap-2 disabled:opacity-70"
              data-testid="login-submit-btn"
            >
              {submitting && <Loader2 size={15} className="animate-spin" />}
              {mode === "login" ? "Log in" : "Create account"}
            </button>
          </form>

          <button
            onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
            className="mt-6 w-full text-center text-[13px] text-[#9ca3af] hover:text-white transition-colors duration-300"
            data-testid="toggle-auth-mode-btn"
          >
            {mode === "login" ? "No account? Create one free →" : "Already have an account? Log in →"}
          </button>
        </div>
      </div>
    </div>
  );
}
