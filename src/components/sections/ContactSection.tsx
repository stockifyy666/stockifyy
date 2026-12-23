"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import ContactCards from "@/components/ui/ContactCards";

const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbwPIPRr7QURA-iN928wZfVhVIjXuNZhJZ9G4sOny7o9k5HQ7tPFiwxOT8GSzNq5BWXhDg/exec";

const SERVICE_LIST = [
  "One on One Advisory",
  "Corporate Advisory",
  "Assets Under Advisement Model",
  "Wealth Planning",
  "Training & Webinars",
  "Stockifyy Membership",
  "Account Opening in PSX",
  "Taxation Services",
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const params = new URLSearchParams();
      Object.entries(form).forEach(([k, v]) => params.append(k, v));
      await fetch(`${SHEET_URL}?${params.toString()}`, { method: "GET", mode: "no-cors" });
      setStatus("success");
      setForm({ name: "", email: "", phone: "", address: "", service: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full min-h-[48px] rounded-full bg-transparent border border-ink/25 px-5 py-3 font-sans text-sm text-ink placeholder:text-ink/40 focus:border-gold outline-none transition-colors";

  return (
    <section id="lets-talk" className="text-ink py-24 md:py-24">
      <div className="max-w-content mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16">
        <div className="flex flex-col">
          <p className="case-index text-ink font-display text-lg mb-4">Get in Touch</p>
          <h2 className="font-display text-3xl md:text-5xl leading-tight mb-6 text-ink">
            Let&apos;s Start a{" "}
            <span className="text-gradient-gold">Conversation</span>
          </h2>
          <p className="font-sans text-slate leading-relaxed max-w-md">
            Tell us what you are looking for, and our team will connect you with the right
            service and guide you on the next steps.
          </p>
          <ContactCards />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            aria-label="Full Name"
            required
            className={inputClass}
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            aria-label="Email Address"
            required
            className={inputClass}
          />
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            aria-label="Phone Number"
            required
            className={inputClass}
          />
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            aria-label="Address"
            className={inputClass}
          />

          {/* Custom Service Dropdown */}
          <div className="relative" ref={dropdownRef}>
            {/* Keeps native "required" validation for the custom dropdown */}
            <input
              name="service"
              value={form.service}
              onChange={handleChange}
              required
              tabIndex={-1}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0"
            />
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="w-full min-h-[48px] flex items-center justify-between rounded-full border px-5 py-3 font-sans text-sm transition-colors cursor-pointer"
              style={{
                background: "transparent",
                borderColor: dropdownOpen ? "rgba(254,165,0,0.8)" : "rgba(17,17,17,0.25)",
                color: form.service ? "#111111" : "rgba(17,17,17,0.4)",
              }}
            >
              <span>{form.service || "Select a Service"}</span>
              <ChevronDown
                size={16}
                className="shrink-0 transition-transform duration-200"
                style={{ transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)", color: "rgba(17,17,17,0.5)" }}
              />
            </button>

            {dropdownOpen && (
              <div
                className="absolute left-0 right-0 mt-2 z-50 rounded-2xl overflow-y-auto py-1 max-h-56"
                style={{
                  background: "#fffdf7",
                  border: "1.5px solid rgba(254,165,0,0.3)",
                  boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
                }}
              >
                {SERVICE_LIST.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => { setForm((p) => ({ ...p, service: s })); setDropdownOpen(false); }}
                    className="w-full flex items-center justify-between px-5 py-3 text-left font-sans text-sm transition-colors"
                    style={{
                      color: form.service === s ? "#c17a00" : "#111111",
                      background: form.service === s ? "rgba(254,165,0,0.08)" : "transparent",
                    }}
                    onMouseEnter={(e) => { if (form.service !== s) (e.currentTarget as HTMLElement).style.background = "rgba(254,165,0,0.05)"; }}
                    onMouseLeave={(e) => { if (form.service !== s) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                  >
                    {s}
                    {form.service === s && <Check size={14} style={{ color: "#c17a00" }} />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            aria-label="Your Message"
            rows={4}
            className="w-full rounded-2xl bg-transparent border border-ink/25 px-5 py-3 font-sans text-sm text-ink placeholder:text-ink/40 focus:border-gold outline-none transition-colors resize-none"
          />

          {/* Success message */}
          {status === "success" && (
            <p className="text-sm font-sans text-green-600 font-medium">
              ✓ Message sent successfully! We&apos;ll be in touch shortly.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm font-sans text-red-500 font-medium">
              Something went wrong. Please try again or contact us on WhatsApp.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="rounded-full bg-gradient-to-r from-gold to-goldDeep text-white font-display text-sm font-medium px-7 py-3.5 shadow-lg hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Submit Your Enquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}
