"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { content } from "@/lib/content";

export default function HeroSection() {
  const { slides, ctaPrimary, ctaSecondary } = content.hero;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const slide = slides[current];

  return (
    <section className="relative h-screen min-h-[640px] flex items-center overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${s.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/75 via-neutral-900/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/40 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.35em] uppercase text-secondary-300 mb-6">
            {slide.label}
          </p>
          <h1 className="text-5xl lg:text-7xl font-serif font-semibold text-white leading-[1.05] mb-6">
            {slide.headline}
          </h1>
          <p className="text-lg text-white/70 mb-10 font-light">{slide.sub}</p>
          <div className="flex flex-wrap gap-4">
            <Link
              href={ctaPrimary.href}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-700 text-white text-sm font-medium tracking-[0.15em] uppercase hover:bg-primary-800 transition-all duration-300 shadow-luxury"
            >
              {ctaPrimary.label}
            </Link>
            <Link
              href={ctaSecondary.href}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/30 text-sm font-medium tracking-[0.15em] uppercase hover:bg-white hover:text-neutral-900 transition-all duration-300 backdrop-blur-sm"
            >
              {ctaSecondary.label}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full ${
              i === current ? "w-8 h-1.5 bg-secondary-400" : "w-2 h-1.5 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="absolute bottom-10 right-8 z-10 hidden lg:flex flex-col items-center gap-2 opacity-60">
        <span className="text-white text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 text-white animate-bounce" />
      </div>
    </section>
  );
}
