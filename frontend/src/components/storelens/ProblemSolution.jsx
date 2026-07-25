import { FileSpreadsheet, Layers3, X, Check } from "lucide-react";
import { Reveal, ChapterLabel } from "./Reveal";

const before = [
  "Shopify Analytics says one number, Meta Ads Manager another",
  "GA4, Triple Whale tabs and two spreadsheets — zero confidence",
  "Monday mornings lost to manual reporting in Google Sheets",
];

const after = [
  "One blended ROAS across every channel",
  "Revenue, spend, and LTV in a single view",
  "Reports that send themselves",
];

export default function ProblemSolution() {
  return (
    <section className="py-24 lg:py-32 bg-[#0f0d0d]" data-testid="problem-solution-section">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <Reveal>
          <ChapterLabel number="01" label="The problem" />
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] max-w-3xl mb-16 lg:mb-20">
            Your numbers live in five places<span className="text-[#fe2c02]">.</span>{" "}
            <span className="text-[#6b7280]">The truth lives in none of them.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <Reveal className="md:col-span-5" delay={0.05}>
            <div className="h-full rounded-2xl bg-[#171615] border border-white/5 p-8 lg:p-10" data-testid="before-card">
              <FileSpreadsheet size={20} className="text-[#6b7280] mb-6" />
              <p className="font-mono-label text-[#6b7280] mb-2">Without StoreLens</p>
              <p className="text-xs text-[#6b7280] mb-6">Shopify Analytics · Meta Ads Manager · GA4 · Spreadsheets</p>
              <ul className="space-y-5">
                {before.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#9ca3af] leading-relaxed">
                    <X size={15} className="mt-1 shrink-0 text-[#6b7280]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="md:col-span-7" delay={0.15}>
            <div className="h-full rounded-2xl glass p-8 lg:p-10" data-testid="after-card">
              <Layers3 size={20} className="text-[#fe2c02] mb-6" />
              <p className="font-mono-label text-white mb-6">
                With <span className="text-[#fe2c02]">StoreLens</span>
              </p>
              <ul className="space-y-5">
                {after.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#d1d5db] leading-relaxed">
                    <Check size={15} className="mt-1 shrink-0 text-[#fe2c02]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 pt-8 border-t border-white/5 flex gap-12">
                <div>
                  <p className="font-stat text-3xl font-semibold">6 hrs</p>
                  <p className="text-xs text-[#6b7280] mt-1.5">saved weekly on reporting</p>
                </div>
                <div>
                  <p className="font-stat text-3xl font-semibold">1</p>
                  <p className="text-xs text-[#6b7280] mt-1.5">dashboard, every channel</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
