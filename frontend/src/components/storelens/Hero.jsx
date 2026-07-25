import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play, ArrowDown } from "lucide-react";

const ATMOSPHERE =
  "https://static.prod-images.emergentagent.com/jobs/2435e7ea-bd9b-4fb4-8bbb-6537fe54a768/images/13cb6720b279fe8688cdb2bd5ca451774d0856be7b0b7e6e85f48ceb1c0802cf.jpeg";

const lines = ["We launch brands", "into new orbits."];

const stats = [
  { value: "2,000+", label: "Brands built" },
  { value: "55+", label: "Countries" },
  { value: "$123M+", label: "Revenue scaled" },
  { value: "4.9★", label: "Avg rating" },
];

const scrollToSignup = () => document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden" data-testid="hero-section">
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <img src={ATMOSPHERE} alt="" className="w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#0f0d0d]" />
      </motion.div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 pt-40 lg:pt-48 pb-24 flex flex-col items-start">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="font-mono-label text-[#9ca3af] mb-8"
        >
          Software · Web · App development
        </motion.p>

        <h1 className="font-display text-5xl sm:text-6xl lg:text-[76px] leading-[1.04] text-white" data-testid="hero-headline">
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.35 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {i === 1 ? (
                  <>
                    into new <span className="italic">orbits</span><span className="text-[#fe2c02]">.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-xl text-base md:text-lg text-[#d1d5db] leading-relaxed"
        >
          Digital Heroes builds custom software, websites, web & mobile apps,
          Shopify stores and SaaS — 2,000+ brands shipped across 55+ countries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-5"
        >
          <button
            onClick={scrollToSignup}
            className="btn-pill bg-white text-black text-sm font-medium px-7 py-3.5"
            data-testid="hero-start-free-btn"
          >
            Start a project
          </button>
          <button
            className="group flex items-center gap-3 text-sm text-[#d1d5db] hover:text-white transition-colors duration-300"
            data-testid="hero-watch-demo-btn"
          >
            <span className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300">
              <Play size={13} fill="currentColor" />
            </span>
            Watch our story
          </button>
        </motion.div>

        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 80, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.3, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 w-full [perspective:1200px]"
        >
          <div className="glass rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5" data-testid="hero-stats-card">
            {stats.map((s) => (
              <div key={s.label} className="p-7 lg:p-9">
                <p className="font-stat text-3xl lg:text-4xl font-semibold">
                  {s.value.includes("★") ? (
                    <>
                      {s.value.replace("★", "")}
                      <span className="text-[#fe2c02]">★</span>
                    </>
                  ) : (
                    s.value
                  )}
                </p>
                <p className="font-mono-label text-[#6b7280] mt-3">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
        >
          <ArrowDown size={16} className="text-[#6b7280] animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
