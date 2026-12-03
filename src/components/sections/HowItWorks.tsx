import { FileSignature, Handshake, TrendingUp } from "lucide-react";

const steps = [
  { Icon: FileSignature, title: "Open Your Account", sub: "We guide you through PSX account opening, start to finish." },
  { Icon: Handshake, title: "Meet Your Advisor", sub: "Share your goals and risk profile with a dedicated expert." },
  { Icon: TrendingUp, title: "Start Investing", sub: "Invest in Shariah-compliant stocks with a clear plan." },
];

export default function HowItWorks() {
  return (
    <section className="max-w-content mx-auto px-6 md:px-10 py-20 md:py-24">
      <div className="text-center">
        <p className="case-index text-ink font-display text-lg">How It Works</p>
        <h2 className="mt-3 font-display text-3xl md:text-5xl text-ink leading-tight">
          Start in <span className="text-gradient-gold">3 simple steps.</span>
        </h2>
      </div>

      <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        {/* connector line */}
        <span aria-hidden="true" className="absolute left-[16%] right-[16%] top-10 hidden h-0.5 bg-gradient-to-r from-[#f5d48a] via-[#FEA500] to-[#f5d48a] md:block" />
        {steps.map(({ Icon, title, sub }, i) => (
          <li key={title} className="group relative flex flex-col items-center text-center">
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#FFFDF7] text-white shadow-[0_12px_30px_rgba(254,165,0,0.4)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6"
              style={{ background: "linear-gradient(135deg, #FEA500 0%, #7C5200 100%)" }}>
              <Icon size={30} />
              <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-bold text-[#FEA500] ring-4 ring-[#FFFDF7]">
                {i + 1}
              </span>
            </span>
            <h3 className="mt-6 font-display text-xl font-semibold text-ink">{title}</h3>
            <p className="mt-2 max-w-xs text-sm text-slate leading-relaxed">{sub}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
