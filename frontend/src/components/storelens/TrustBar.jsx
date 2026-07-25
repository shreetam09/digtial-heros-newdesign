import Marquee from "react-fast-marquee";
import { Reveal } from "./Reveal";

const brands = [
  "NOVEL & CO",
  "Alpine Supply",
  "KAIROS",
  "Fern + Field",
  "Studio Meridian",
  "Bask Atelier",
  "ORDO",
  "Harbor Goods",
];

export default function TrustBar() {
  return (
    <section className="py-20 md:py-24 bg-[#0f0d0d] hairline-t" data-testid="trust-bar">
      <Reveal>
        <p className="text-center font-mono-label text-[#6b7280] mb-12">
          Trusted by 2,000+ Shopify merchants tracking $10K–$1M / month
        </p>
      </Reveal>
      <Marquee speed={28} gradient gradientColor="#0f0d0d" gradientWidth={160} autoFill>
        {brands.map((b) => (
          <span
            key={b}
            className="mx-12 font-display text-2xl text-[#6b7280] hover:text-white transition-colors duration-300 cursor-default whitespace-nowrap tracking-wide"
          >
            {b}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
