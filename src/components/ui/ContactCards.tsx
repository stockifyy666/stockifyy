import { Mail, UserPlus, Headset } from "lucide-react";

const contacts = [
  { label: "Email Us", value: "info@stockifyy.com", href: "mailto:info@stockifyy.com", Icon: Mail },
  { label: "Account Opening", value: "0301 0301246", href: "tel:+923010301246", Icon: UserPlus },
  { label: "Customer Support", value: "0336 2444466", href: "tel:+923362444466", Icon: Headset },
];

export default function ContactCards() {
  return (
    <div className="flex flex-col gap-3 sm:gap-4 mt-6 sm:mt-8 w-full max-w-md">
      {contacts.map(({ label, value, Icon }) => (
        <div
          key={label}
          className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#e8d9a8] bg-gradient-to-br from-[#fffaf0] to-[#fdf1d6] px-4 sm:px-5 py-3 sm:py-4 shadow-[0_4px_14px_rgba(201,140,20,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e0a526] hover:shadow-[0_10px_28px_rgba(224,150,20,0.25)]"
        >
          <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#f5b82e] to-[#d98a0b]" />
          <span className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#f5b82e] to-[#d98a0b] text-white shadow-md transition-transform duration-300 group-hover:scale-110">
            <Icon size={22} strokeWidth={2.2} />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-xs uppercase tracking-wider text-ink/60">{label}</span>
            <span className="font-display text-base sm:text-lg font-semibold text-ink break-all">{value}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
