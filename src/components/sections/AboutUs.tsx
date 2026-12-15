"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import teamoffice from "../../../public/images/officeteam.jpeg";
import teamoffice2 from "../../../public/images/office_team2.jpeg";

const slides = [teamoffice2, teamoffice];

export default function AboutUs() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="bg-[#FFFDF7]">
      <section id="our-story" className="max-w-content mx-auto px-6 md:px-10 py-24 md:py-24">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div
            className="relative aspect-[4/3] w-full order-2 md:order-1 overflow-hidden rounded-3xl transition-transform duration-500 ease-out hover:scale-[1.03] hover:shadow-[0_20px_60px_rgba(124,82,0,0.20)]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {slides.map((src, i) => (
              <Image
                key={i}
                src={src}
                alt="Stockifyy Advisory team"
                fill
                quality={100}
                unoptimized
                className={`object-cover rounded-3xl ${i === current ? "opacity-100" : "opacity-0"}`}
                sizes="(min-width: 768px) 50vw, 90vw"
              />
            ))}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-white" : "w-2 bg-white/50"}`}
                />
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2">
            <p className="case-index font-display text-ink font text-lg mb-4">About Us</p>
            <h2 className="font-display text-3xl md:text-[44px] text-ink leading-tight mb-6">
              Clarity, Discipline and Values <span className="text-gradient-gold"> in Every Decision</span>
            </h2>
            <div className="font-sans text-slate leading-relaxed space-y-5">
              <p>
                Stockifyy is an SECP-licensed financial advisory focused on helping investors navigate the Pakistan Stock Exchange with greater clarity and discipline.
              </p>
              <p>
                Our advisory is built entirely around Shariah-compliant investment opportunities.
                Whether you are entering the market for the first time or managing an established
                portfolio, we help you understand your investments, make informed decisions and
                build long-term wealth without compromising your values.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
