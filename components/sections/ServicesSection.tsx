import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionWrapper from "@/components/core/SectionWrapper";
import { content } from "@/lib/content";

export default function ServicesSection() {
  const { sectionLabel, sectionTitle, sectionDescription, items } = content.services;

  return (
    <SectionWrapper label={sectionLabel} title={sectionTitle} description={sectionDescription}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <div key={item.name} className="group">
            <div className="relative overflow-hidden aspect-[4/3] mb-5 rounded-sm">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              {item.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 bg-accent-500 text-white text-xs font-medium tracking-wider uppercase rounded-sm">
                  {item.badge}
                </span>
              )}
            </div>
            <h3 className="text-xl font-serif font-semibold mb-2">{item.name}</h3>
            {item.meta && (
              <p className="text-xs text-neutral-500 mb-2">
                {Object.values(item.meta).join(" · ")}
              </p>
            )}
            <p className="text-sm text-neutral-600 mb-3 line-clamp-2">{item.description}</p>
            <ul className="flex flex-wrap gap-2">
              {item.features.slice(0, 3).map((f) => (
                <li key={f} className="text-xs px-2 py-1 bg-secondary-50 text-neutral-700 rounded-sm">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-700 hover:text-primary-800 transition-colors"
        >
          View all <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </SectionWrapper>
  );
}
