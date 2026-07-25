import { Reveal, ChapterLabel } from "./Reveal";

const PORTRAIT =
  "https://images.unsplash.com/photo-1587397845856-e6cf49176c70?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwxfHxtYW4lMjBmYWNlJTIwcG9ydHJhaXQlMjBncmF5c2NhbGV8ZW58MHx8fHwxNzg0OTcyMzU5fDA&ixlib=rb-4.1.0&q=85";

export default function Testimonial() {
  return (
    <section id="testimonial" className="py-24 lg:py-32 bg-[#0f0d0d] hairline-t" data-testid="testimonial-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal>
          <ChapterLabel number="05" label="Proof" />
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end mb-16 lg:mb-20">
          <Reveal className="lg:col-span-7">
            <p className="font-stat text-[96px] sm:text-[130px] lg:text-[170px] font-bold leading-none tracking-tight" data-testid="testimonial-stat">
              4.2<span className="text-[#fe2c02]">x</span>
            </p>
            <p className="font-mono-label text-[#9ca3af] mt-4">ROAS clarity in the first week</p>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.15}>
            <blockquote className="text-lg md:text-xl text-[#d1d5db] leading-relaxed font-display italic">
              "We killed two ad sets that Meta swore were profitable. StoreLens
              showed the blended truth — that decision alone paid for a year."
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <img
                src={PORTRAIT}
                alt="Daniel Reyes"
                className="w-12 h-12 rounded-full object-cover grayscale border border-white/10"
                loading="lazy"
              />
              <div>
                <p className="text-sm font-medium text-white">Daniel Reyes</p>
                <p className="text-xs text-[#6b7280] mt-0.5">Founder, Harbor Goods — $84K/mo</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {more.map((t, i) => (
            <Reveal key={t.name} delay={0.1 + i * 0.1}>
              <div
                className="h-full rounded-2xl bg-[#171615] border border-white/5 p-8 lg:p-10"
                data-testid={`testimonial-card-${i + 2}`}
              >
                <p className="font-stat text-4xl lg:text-5xl font-semibold">
                  {t.stat}<span className="text-[#fe2c02]">{t.statAccent}</span>
                </p>
                <p className="font-mono-label text-[#6b7280] mt-3 mb-7">{t.statLabel}</p>
                <blockquote className="text-[15px] text-[#9ca3af] leading-relaxed font-display italic text-lg">
                  "{t.quote}"
                </blockquote>
                <div className="mt-7 flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-[#262828] border border-white/10 flex items-center justify-center font-stat text-xs font-semibold text-[#d1d5db]">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-[#6b7280] mt-0.5">{t.title}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const more = [
  {
    stat: "+38",
    statAccent: "%",
    statLabel: "net profit visibility",
    quote:
      "Our blended margin was a guess before. Now finance and marketing argue from the same number — and the number is right.",
    initials: "MC",
    name: "Maya Chen",
    title: "Marketing Lead, Bask Atelier — 4 channels",
  },
  {
    stat: "6",
    statAccent: " hrs",
    statLabel: "saved weekly on reporting",
    quote:
      "Twelve client stores, one login. The Monday report builds itself and my team starts the week on strategy, not spreadsheets.",
    initials: "JO",
    name: "James Okafor",
    title: "Agency Operator, Meridian Growth — 12 stores",
  },
];
