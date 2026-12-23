import { Mail, UserPlus, Headset } from "lucide-react";

const contacts = [
  { label: "Email Us", value: "info@stockifyy.com", Icon: Mail },
  { label: "Account Opening", value: "0301 0301246", Icon: UserPlus },
  { label: "Advisory Services", value: "0370 2918187", Icon: Headset },
];

export default function ContactCards() {
  return (
    <div className="flex flex-col gap-3 mt-6 md:mt-auto md:pt-3 w-full max-w-md">
      {contacts.map(({ label, value, Icon }) => (
        <div
          key={label}
          className="flex items-center gap-4 rounded-full border border-gold/50 bg-transparent p-2.5 pr-6 transition-colors duration-300 hover:border-gold"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-goldDeep text-white">
            <Icon size={19} strokeWidth={2} />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-xs text-slate">{label}</span>
            <span className="font-display text-base font-semibold leading-snug text-ink break-all">{value}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
