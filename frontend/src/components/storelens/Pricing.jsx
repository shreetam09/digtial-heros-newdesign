import { ArrowRight } from "lucide-react";
import { Reveal, ChapterLabel } from "./Reveal";

const scrollToSignup = () => document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-black hairline-t" data-testid="pricing-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal>
          <ChapterLabel number="06" label="Pricing" />
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-8">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.08]">
              Plans from <span className="font-stat font-semibold">$49</span>/mo
              <span className="text-[#fe2c02]">.</span>
            </h2>
            <p className="mt-6 text-[15px] md:text-base text-[#9ca3af] max-w-lg leading-relaxed">
              Every plan includes unlimited channels, unlimited seats, and a
              14-day free trial. Agencies get multi-store from day one.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:justify-self-end" delay={0.12}>
            <button
              onClick={scrollToSignup}
              className="btn-pill group flex items-center gap-3 glass text-sm text-white px-7 py-3.5 hover:bg-white/10"
              data-testid="pricing-cta-btn"
            >
              See full pricing
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
