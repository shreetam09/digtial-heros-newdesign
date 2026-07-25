import { Reveal } from "./Reveal";

const features = [
  {
    number: "02",
    label: "Unified revenue",
    title: "Unified revenue & blended ROAS",
    body: "Every dollar of spend and every dollar of revenue, reconciled across Shopify, Meta, and Google. See the blended ROAS the platforms will never show you.",
    image:
      "https://static.prod-images.emergentagent.com/jobs/2435e7ea-bd9b-4fb4-8bbb-6537fe54a768/images/486b75f9bdf7eab65903e2b6119de57d4d6f3bcb7d0b35ec6ef5fd7b9bba37a8.jpeg",
    alt: "Blended ROAS attribution dashboard",
  },
  {
    number: "03",
    label: "Customer intelligence",
    title: "Customer & LTV insights",
    body: "Cohorts, repeat rates, and lifetime value — segmented automatically. Know which customers to keep, win back, or let go.",
    image:
      "https://static.prod-images.emergentagent.com/jobs/2435e7ea-bd9b-4fb4-8bbb-6537fe54a768/images/bd994d6a31a69ac0bacb2977048a719ab03f5023cf5f93e35469f0780a51c5b1.jpeg",
    alt: "Customer LTV cohort dashboard",
  },
  {
    number: "04",
    label: "Automation",
    title: "Automated reporting",
    body: "Exec summaries every Monday at 8am. Ad-spend digests daily. Delivered to email or Slack — no one builds a spreadsheet again.",
    image:
      "https://static.prod-images.emergentagent.com/jobs/2435e7ea-bd9b-4fb4-8bbb-6537fe54a768/images/b5462aa875fe57ad7fb831bb24d534bbaa8572f6f755bd96fbbdf2bafea15551.jpeg",
    alt: "Automated reporting builder",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-black hairline-t" data-testid="features-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-24 lg:space-y-32">
        {features.map((f, i) => (
          <div
            key={f.number}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
              i % 2 === 1 ? "" : ""
            }`}
            data-testid={`feature-pillar-${i + 1}`}
          >
            <Reveal className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="flex items-center gap-4 mb-7">
                <span className="font-mono-label text-[#fe2c02]">{f.number}</span>
                <span className="h-px w-10 bg-white/20" />
                <span className="font-mono-label text-[#9ca3af]">{f.label}</span>
              </div>
              <h3 className="font-display text-4xl lg:text-[46px] leading-[1.1] mb-6">{f.title}</h3>
              <p className="text-[15px] md:text-base text-[#9ca3af] leading-relaxed max-w-md">{f.body}</p>
            </Reveal>
            <Reveal className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`} delay={0.12} y={48}>
              <div className="glass rounded-2xl p-2.5 group overflow-hidden">
                <img
                  src={f.image}
                  alt={f.alt}
                  loading="lazy"
                  className="w-full rounded-xl border border-white/5 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
