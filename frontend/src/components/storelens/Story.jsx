import { Reveal } from "./Reveal";

const PORTRAIT =
  "https://images.unsplash.com/photo-1587397845856-e6cf49176c70?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwxfHxtYW4lMjBmYWNlJTIwcG9ydHJhaXQlMjBncmF5c2NhbGV8ZW58MHx8fHwxNzg0OTcyMzU5fDA&ixlib=rb-4.1.0&q=85";

const timeline = [
  { year: "2017", event: "The first broadcast — YouTube channel goes live." },
  { year: "2019", event: "1M subscribers. Clients arrive from 14 countries." },
  { year: "2021", event: "Four pillars — strategy, design, engineering, growth." },
  { year: "2023", event: "UN Global Tier 1, DUNS, Shopify Plus, Clutch Top 1000." },
  { year: "2026", event: "115 people · 5 cities · 2,000+ brands shipped." },
];

export default function Story() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#0f0d0d] hairline-t" data-testid="story-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono-label text-[#fe2c02]">§ 05</span>
            <span className="h-px w-10 bg-white/20" />
            <span className="font-mono-label text-[#9ca3af]">our story</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] mb-10">
              Built to launch brands into{" "}
              <span className="italic">new orbits</span><span className="text-[#fe2c02]">.</span>
            </h2>
            <blockquote className="text-lg md:text-xl text-[#d1d5db] leading-relaxed font-display italic max-w-md">
              "We started on YouTube. Nine years later we're shipping $2M/mo stores.
              The craft is the only reason anyone stays."
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={PORTRAIT}
                alt="Prasun Anand"
                className="w-12 h-12 rounded-full object-cover grayscale border border-white/10"
                loading="lazy"
              />
              <div>
                <p className="text-sm font-medium text-white">Prasun Anand</p>
                <p className="text-xs text-[#6b7280] mt-0.5">CEO & Founder — Digital Heroes</p>
              </div>
            </div>
            <div className="mt-12 flex gap-12">
              <div>
                <p className="font-stat text-4xl font-semibold">9</p>
                <p className="text-xs text-[#6b7280] mt-1.5">years</p>
              </div>
              <div>
                <p className="font-stat text-4xl font-semibold">115</p>
                <p className="text-xs text-[#6b7280] mt-1.5">team</p>
              </div>
              <div>
                <p className="font-stat text-4xl font-semibold">2K<span className="text-[#fe2c02]">+</span></p>
                <p className="text-xs text-[#6b7280] mt-1.5">brands</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.15}>
            <div className="rounded-2xl glass p-8 lg:p-10">
              <p className="font-mono-label text-[#9ca3af] mb-8">a nine-year story</p>
              <div className="space-y-0">
                {timeline.map((t, i) => (
                  <div
                    key={t.year}
                    className={`flex gap-6 py-5 ${i > 0 ? "border-t border-white/5" : ""}`}
                    data-testid={`timeline-${t.year}`}
                  >
                    <span className="font-stat font-semibold text-[#fe2c02] text-sm w-12 shrink-0">{t.year}</span>
                    <p className="text-[14px] text-[#9ca3af] leading-relaxed">{t.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
