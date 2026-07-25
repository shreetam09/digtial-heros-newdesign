import { Reveal } from "./Reveal";

const featured = {
  tag: "SHOPIFY PLUS · ★ FEATURED",
  niche: "Clean beauty · USA",
  name: "Emani.",
  mrr: "$2M",
  growth: "+520%",
  body: "Scaled a clean beauty brand from seed to $2M MRR in six months. Multi-currency checkout, AI recommendations, 50K+ loyalty program.",
  meta: "$125K invest · 6 months · 50K members",
};

const others = [
  { niche: "Sports · Shopify Plus", name: "Big Game Sports", mrr: "$850K", growth: "+340%" },
  { niche: "Fragrances · Shopify", name: "Noble Paris", mrr: "$420K", growth: "+280%" },
];

export default function Work() {
  return (
    <section id="work" className="py-24 lg:py-32 bg-[#0f0d0d] hairline-t" data-testid="work-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono-label text-[#fe2c02]">§ 03</span>
            <span className="h-px w-10 bg-white/20" />
            <span className="font-mono-label text-[#9ca3af]">case studies</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] max-w-3xl mb-6">
            Brands we've scaled to{" "}
            <span className="italic">seven-figure</span> growth<span className="text-[#fe2c02]">.</span>
          </h2>
          <p className="font-mono-label text-[#6b7280] mb-16 lg:mb-20">
            Selected work · 2023–2026 · three featured
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-2xl glass p-8 lg:p-12 flex flex-col" data-testid="work-card-emani">
              <p className="font-mono-label text-[#fe2c02] mb-2">{featured.tag}</p>
              <p className="text-[13px] text-[#6b7280] mb-8">{featured.niche}</p>
              <h3 className="font-display text-5xl lg:text-6xl mb-8">{featured.name}</h3>
              <div className="flex gap-12 mb-8">
                <div>
                  <p className="font-stat text-4xl lg:text-5xl font-semibold">{featured.mrr}</p>
                  <p className="text-xs text-[#6b7280] mt-1.5">MRR</p>
                </div>
                <div>
                  <p className="font-stat text-4xl lg:text-5xl font-semibold text-[#fe2c02]">{featured.growth}</p>
                  <p className="text-xs text-[#6b7280] mt-1.5">Growth</p>
                </div>
              </div>
              <p className="text-[15px] text-[#9ca3af] leading-relaxed max-w-md">{featured.body}</p>
              <p className="mt-auto pt-8 font-mono-label text-[#6b7280]">{featured.meta}</p>
            </div>
          </Reveal>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {others.map((w, i) => (
              <Reveal key={w.name} delay={0.1 + i * 0.1} className="flex-1">
                <div
                  className="h-full rounded-2xl bg-[#171615] border border-white/5 p-8 lg:p-10 hover:bg-[#1d1c1b] transition-colors duration-300"
                  data-testid={`work-card-${i + 2}`}
                >
                  <p className="text-[13px] text-[#6b7280] mb-4">{w.niche}</p>
                  <h3 className="font-display text-3xl lg:text-4xl mb-6">{w.name}</h3>
                  <p className="font-stat text-3xl font-semibold">
                    {w.mrr} <span className="text-base text-[#9ca3af] font-normal">MRR · {w.growth}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-10 text-[13px] text-[#6b7280]">
            Shopify Plus, headless, B2B · across US, UK, EU, IN · sorted by industry + revenue stage
          </p>
        </Reveal>
      </div>
    </section>
  );
}
