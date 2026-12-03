import Image from "next/image";
import { ArrowRight, Globe, Briefcase, Megaphone, Newspaper } from "lucide-react";
import portalShot from "../../../public/images/portal-dashboard.png";
import { site } from "@/content/site";

const gold = "linear-gradient(135deg, #FEA500 0%, #7C5200 100%)";

const features = [
  { Icon: Globe, title: "Macro Dashboard", sub: "Pakistan's key economic indicators" },
  { Icon: Briefcase, title: "Portfolio", sub: "Track your holdings and returns" },
  { Icon: Megaphone, title: "Announcements", sub: "Company results, dividends and notices" },
  { Icon: Newspaper, title: "News", sub: "Latest PSX and market news" },
];

function DashboardShot() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-6 rounded-[40px] opacity-60 blur-3xl" style={{ background: "radial-gradient(circle, rgba(254,165,0,0.4), transparent 70%)" }} />
      <div className="relative overflow-hidden rounded-3xl border border-[#efe2c2] bg-white p-2 shadow-[0_30px_80px_rgba(124,82,0,0.30)] motion-safe:animate-[portalFloat_6s_ease-in-out_infinite]">
        <Image
          src={portalShot}
          alt="Stockifyy Data Portal market overview dashboard"
          quality={100}
          unoptimized
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="h-auto w-full rounded-2xl"
        />
      </div>
    </div>
  );
}

export default function PortalTeaser() {
  return (
    <section className="max-w-content mx-auto px-6 md:px-10 py-20 md:py-24">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/5 px-4 py-1.5 text-xs font-semibold text-goldDeep">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Now Live
          </span>
          <h2 className="mt-5 font-display text-3xl md:text-5xl text-ink leading-tight">
            Stockifyy&apos;s <span className="text-gradient-gold">Data Portal</span>
          </h2>
          <p className="mt-4 max-w-lg text-slate leading-relaxed">
            Everything you need to follow the Pakistan Stock Exchange, in one place.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map(({ Icon, title, sub }) => (
              <div key={title} className="group flex items-start gap-3 rounded-2xl border border-[#efe2c2] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#e0a526] hover:shadow-md">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-md transition-transform duration-300 group-hover:scale-110" style={{ background: gold }}>
                  <Icon size={19} />
                </span>
                <span>
                  <span className="block font-display text-sm font-semibold text-ink">{title}</span>
                  <span className="block text-xs text-slate">{sub}</span>
                </span>
              </div>
            ))}
          </div>

          <a
            href={site.dataPortalHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 font-display text-sm font-semibold text-white shadow-[0_10px_25px_rgba(254,165,0,0.35)] transition hover:-translate-y-0.5"
            style={{ background: gold }}
          >
            Visit Portal
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <DashboardShot />
      </div>
    </section>
  );
}
