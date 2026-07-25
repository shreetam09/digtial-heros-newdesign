import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, loading, logout } = useAuth();
  const [leads, setLeads] = useState(null);

  useEffect(() => {
    if (!loading && user === false) navigate("/login", { replace: true });
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    axios
      .get(`${API}/leads`, { withCredentials: true })
      .then(({ data }) => setLeads(data))
      .catch(() => setLeads([]));
  }, [user]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#0f0d0d] flex items-center justify-center">
        <p className="font-mono-label text-[#9ca3af]">Loading…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0d0d] grain" data-testid="dashboard-page">
      <header className="border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5" data-testid="dashboard-logo-link">
            <span className="w-2 h-2 rounded-full bg-[#fe2c02]" />
            <span className="font-stat font-semibold tracking-tight text-[15px] text-white">StoreLens</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {user.picture ? (
                <img src={user.picture} alt={user.name} className="w-8 h-8 rounded-full border border-white/10" />
              ) : (
                <span className="w-8 h-8 rounded-full bg-[#262828] border border-white/10 flex items-center justify-center font-stat text-[11px] font-semibold text-[#d1d5db]">
                  {(user.name || user.email || "?").slice(0, 2).toUpperCase()}
                </span>
              )}
              <span className="text-[13px] text-[#d1d5db] hidden sm:block" data-testid="dashboard-user-name">
                {user.name || user.email}
              </span>
            </div>
            <button
              onClick={async () => { await logout(); navigate("/login"); }}
              className="btn-pill flex items-center gap-2 glass text-[13px] text-white px-4 py-2 hover:bg-white/10"
              data-testid="dashboard-logout-btn"
            >
              <LogOut size={13} />
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14">
        <p className="font-mono-label text-[#fe2c02] mb-6">Dashboard</p>
        <h1 className="font-display text-4xl sm:text-5xl text-white mb-12" data-testid="dashboard-welcome">
          Welcome back, <span className="italic">{(user.name || "there").split(" ")[0]}</span>.
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          <div className="glass rounded-2xl p-7" data-testid="dashboard-leads-count">
            <p className="font-stat text-4xl font-semibold text-white">{leads ? leads.length : "—"}</p>
            <p className="font-mono-label text-[#6b7280] mt-3">Trial signups</p>
          </div>
          <div className="rounded-2xl bg-[#171615] border border-white/5 p-7">
            <p className="font-stat text-4xl font-semibold text-white">14</p>
            <p className="font-mono-label text-[#6b7280] mt-3">Trial days left</p>
          </div>
          <div className="rounded-2xl bg-[#171615] border border-white/5 p-7">
            <p className="font-stat text-4xl font-semibold text-white">{user.role === "admin" ? "Admin" : "Member"}</p>
            <p className="font-mono-label text-[#6b7280] mt-3">Account role</p>
          </div>
        </div>

        <div className="glass rounded-2xl overflow-hidden" data-testid="dashboard-leads-table">
          <p className="font-mono-label text-[#9ca3af] px-7 pt-7 pb-4">Captured leads</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-t border-b border-white/5">
                  <th className="font-mono-label text-[#6b7280] px-7 py-3">Name</th>
                  <th className="font-mono-label text-[#6b7280] px-7 py-3">Email</th>
                  <th className="font-mono-label text-[#6b7280] px-7 py-3">Store</th>
                </tr>
              </thead>
              <tbody>
                {(leads || []).map((l) => (
                  <tr key={l.id} className="border-b border-white/5 last:border-0">
                    <td className="text-sm text-white px-7 py-3.5">{l.name}</td>
                    <td className="text-sm text-[#9ca3af] px-7 py-3.5">{l.email}</td>
                    <td className="text-sm text-[#6b7280] px-7 py-3.5">{l.store_url || "—"}</td>
                  </tr>
                ))}
                {leads && leads.length === 0 && (
                  <tr>
                    <td colSpan="3" className="text-sm text-[#6b7280] px-7 py-6">No leads yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
