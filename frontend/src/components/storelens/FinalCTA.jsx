import { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "./Reveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function FinalCTA() {
  const [form, setForm] = useState({ name: "", email: "", store_url: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Name and email are required.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/leads`, { ...form, source: "final_cta" });
      setDone(true);
    } catch (err) {
      const msg = err.response?.status === 409
        ? "You're already on the list — check your inbox."
        : err.response?.status === 422
        ? "Please enter a valid email address."
        : "Something went wrong. Please try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="signup" className="py-24 lg:py-32 bg-[#0f0d0d]" data-testid="final-cta-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="rounded-2xl bg-[#fe2c02] px-8 py-16 lg:px-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono-label text-black/60 mb-6">Start now — 14 days free</p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] text-white">
                See your <span className="italic">real</span> numbers.
              </h2>
              <p className="mt-6 text-[15px] text-white/80 max-w-md leading-relaxed">
                One dashboard, every channel, one source of truth. Connect
                Shopify in two minutes — no credit card, no sales call.
              </p>
            </div>

            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                {done ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl bg-black/25 backdrop-blur-md border border-white/25 p-8 lg:p-10 text-center"
                    data-testid="signup-success"
                  >
                    <span className="mx-auto w-12 h-12 rounded-full bg-white flex items-center justify-center mb-5">
                      <Check size={20} className="text-[#fe2c02]" />
                    </span>
                    <p className="font-display text-3xl text-white mb-2">You're in.</p>
                    <p className="text-sm text-white/80">
                      We'll email your trial link shortly. Welcome to clarity.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, y: -12 }}
                    onSubmit={submit}
                    className="rounded-2xl bg-black/25 backdrop-blur-md border border-white/25 p-6 lg:p-8 space-y-4"
                    data-testid="signup-form"
                  >
                    <input
                      className="lens-input"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      data-testid="signup-name-input"
                    />
                    <input
                      className="lens-input"
                      type="email"
                      placeholder="Work email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      data-testid="signup-email-input"
                    />
                    <input
                      className="lens-input"
                      placeholder="yourstore.myshopify.com (optional)"
                      value={form.store_url}
                      onChange={(e) => setForm({ ...form, store_url: e.target.value })}
                      data-testid="signup-store-input"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-pill w-full bg-white text-black text-sm font-semibold py-3.5 flex items-center justify-center gap-2 disabled:opacity-70"
                      data-testid="signup-submit-btn"
                    >
                      {loading && <Loader2 size={15} className="animate-spin" />}
                      Start free — no credit card
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
