import { motion } from "framer-motion";

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const links = [
  { label: "Product", id: "features" },
  { label: "Pricing", id: "pricing" },
  { label: "Customers", id: "testimonial" },
];

export default function Nav() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-black/50 border-b border-white/5"
      data-testid="main-nav"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5"
          data-testid="nav-logo"
        >
          <span className="w-2 h-2 rounded-full bg-[#fe2c02]" />
          <span className="font-stat font-semibold tracking-tight text-[15px]">StoreLens</span>
        </button>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              className="text-[13px] text-[#9ca3af] hover:text-white transition-colors duration-300"
              data-testid={`nav-link-${l.label.toLowerCase()}`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo("signup")}
            className="btn-pill hidden sm:block text-[13px] text-[#d1d5db] hover:text-white px-4 py-2"
            data-testid="nav-login-btn"
          >
            Log in
          </button>
          <button
            onClick={() => scrollTo("signup")}
            className="btn-pill bg-white text-black text-[13px] font-medium px-5 py-2.5"
            data-testid="nav-start-trial-btn"
          >
            Start free trial
          </button>
        </div>
      </div>
    </motion.header>
  );
}
