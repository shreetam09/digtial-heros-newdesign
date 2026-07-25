import { Reveal } from "./Reveal";

const acts = [
  { n: "§ 01", title: "Discover", body: "Brief, audience, voice.", tail: "The story before the design." },
  { n: "§ 02", title: "Design", body: "Wireframes become hi-fidelity.", tail: "Decisions become defendable." },
  { n: "§ 03", title: "Build", body: "Components, content, infrastructure.", tail: "Done in green." },
  { n: "§ 04", title: "Launch", body: "Quiet ship. Loud welcome.", tail: "A live URL with shipped on it." },
  { n: "§ 05", title: "Optimize", body: "A/B, cohort, AOV.", tail: "Numbers that justify the next sprint." },
];

export default function Process() {
  return (
    <section className="py-24 lg:py-32 bg-black hairline-t" data-testid="process-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono-label text-[#fe2c02]">§ 04</span>
            <span className="h-px w-10 bg-white/20" />
            <span className="font-mono-label text-[#9ca3af]">the process</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] max-w-3xl mb-16 lg:mb-20">
            Five acts. <span className="italic">One</span> system<span className="text-[#fe2c02]">.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {acts.map((a, i) => (
            <Reveal key={a.n} delay={i * 0.08}>
              <div
                className="h-full rounded-2xl bg-[#171615] border border-white/5 p-7 hover:bg-[#1d1c1b] transition-colors duration-300"
                data-testid={`process-act-${i + 1}`}
              >
                <p className="font-mono-label text-[#fe2c02] mb-6">{a.n}</p>
                <h3 className="font-display text-2xl lg:text-3xl mb-4">{a.title}</h3>
                <p className="text-[13px] text-[#9ca3af] leading-relaxed">{a.body}</p>
                <p className="text-[13px] text-[#6b7280] italic mt-2 font-display text-base">{a.tail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="mt-10 text-[13px] text-[#6b7280]">
            <span className="italic font-display text-base">same five acts</span>, different stage · predictable
            cadence, unpredictable craft
          </p>
        </Reveal>
      </div>
    </section>
  );
}
