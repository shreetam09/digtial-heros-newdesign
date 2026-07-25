import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  { n: "01", cat: "Web", title: "Web Development", tags: "Next.js · React · TypeScript" },
  { n: "02", cat: "Brand", title: "Brand Identity", tags: "Logo · Guidelines · UI/UX" },
  { n: "03", cat: "Design", title: "UI/UX Design", tags: "Research · Prototyping · Figma" },
  { n: "04", cat: "Growth", title: "Growth Strategy", tags: "Analytics · CRO · SEO" },
  { n: "05", cat: "Ads", title: "Paid Acquisition", tags: "Meta · Google" },
  { n: "06", cat: "Commerce", title: "Ecommerce Development", tags: "Shopify · Headless" },
  { n: "07", cat: "Mobile", title: "Mobile Apps", tags: "iOS · Android · React Native" },
  { n: "08", cat: "SaaS", title: "SaaS Development", tags: "MVP · Multi-tenant · Cloud" },
];

const scrollToSignup = () => document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" });

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-black hairline-t" data-testid="services-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono-label text-[#fe2c02]">§ 02</span>
            <span className="h-px w-10 bg-white/20" />
            <span className="font-mono-label text-[#9ca3af]">our services</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] max-w-3xl mb-16 lg:mb-20">
            Built the way modern teams{" "}
            <span className="italic">actually</span> work<span className="text-[#fe2c02]">.</span>
          </h2>
        </Reveal>

        <Reveal>
          <div className="border-t border-white/10">
            {services.map((s) => (
              <button
                key={s.n}
                onClick={scrollToSignup}
                className="group w-full grid grid-cols-12 items-center gap-4 py-6 lg:py-7 border-b border-white/10 text-left hover:bg-white/[0.03] transition-colors duration-300 px-2 lg:px-4"
                data-testid={`service-row-${s.n}`}
              >
                <span className="col-span-2 lg:col-span-1 font-mono-label text-[#fe2c02]">{s.n}</span>
                <span className="hidden lg:block lg:col-span-2 font-mono-label text-[#6b7280]">{s.cat}</span>
                <span className="col-span-8 lg:col-span-5 font-display text-2xl lg:text-3xl text-white group-hover:translate-x-2 transition-transform duration-500 ease-out">
                  {s.title}
                </span>
                <span className="hidden lg:block lg:col-span-3 text-[13px] text-[#6b7280]">{s.tags}</span>
                <span className="col-span-2 lg:col-span-1 justify-self-end">
                  <ArrowUpRight
                    size={18}
                    className="text-[#6b7280] group-hover:text-[#fe2c02] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300"
                  />
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
