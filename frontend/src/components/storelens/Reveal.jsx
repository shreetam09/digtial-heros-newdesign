import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, y = 32, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const ChapterLabel = ({ number, label }) => (
  <div className="flex items-center gap-4 mb-8">
    <span className="font-mono-label text-[#fe2c02]">{number}</span>
    <span className="h-px w-10 bg-white/20" />
    <span className="font-mono-label text-[#9ca3af]">{label}</span>
  </div>
);
