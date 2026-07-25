const cols = [
  { title: "Product", links: ["Overview", "Integrations", "Changelog"] },
  { title: "Company", links: ["About", "Blog", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security"] },
];

export default function Footer() {
  return (
    <footer className="bg-black hairline-t py-16 lg:py-20" data-testid="footer">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10">
          <div className="col-span-2 md:col-span-6">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#fe2c02]" />
              <span className="font-stat font-semibold tracking-tight text-[15px]">StoreLens</span>
            </div>
            <p className="text-[13px] text-[#6b7280] max-w-xs leading-relaxed">
              See your real numbers. One dashboard, every channel, one source of truth.
            </p>
            <button
              onClick={() => document.getElementById("signup")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-6 text-[13px] text-[#9ca3af] hover:text-white underline underline-offset-4 transition-colors duration-300"
              data-testid="footer-demo-link"
            >
              Watch the 90-sec demo →
            </button>
          </div>
          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <p className="font-mono-label text-[#6b7280] mb-5">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <button
                      className="text-[13px] text-[#9ca3af] hover:text-white transition-colors duration-300"
                      data-testid={`footer-link-${l.toLowerCase()}`}
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-xs text-[#6b7280]">© 2026 StoreLens, Inc. All rights reserved.</p>
          <p className="font-mono-label text-[#6b7280]">Built for merchants</p>
        </div>
      </div>
    </footer>
  );
}
