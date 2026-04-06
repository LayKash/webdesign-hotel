import Link from "next/link";
import { content } from "@/lib/content";

export default function CtaSection() {
  const { headline, subheadline, backgroundImage, ctaPrimary, ctaSecondary } = content.cta;

  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="absolute inset-0 bg-neutral-900/60" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-serif font-semibold text-white mb-4">
          {headline}
        </h2>
        <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">{subheadline}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={ctaPrimary.href}
            className="px-8 py-4 bg-primary-700 text-white text-sm font-medium tracking-[0.15em] uppercase hover:bg-primary-800 transition-all duration-300 shadow-luxury"
          >
            {ctaPrimary.label}
          </Link>
          <Link
            href={ctaSecondary.href}
            className="px-8 py-4 bg-white/10 text-white border border-white/30 text-sm font-medium tracking-[0.15em] uppercase hover:bg-white hover:text-neutral-900 transition-all duration-300 backdrop-blur-sm"
          >
            {ctaSecondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
