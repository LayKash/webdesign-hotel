import SectionWrapper from "@/components/core/SectionWrapper";
import { Star } from "lucide-react";
import { content } from "@/lib/content";

export default function TestimonialsSection() {
  const { sectionLabel, sectionTitle, items } = content.testimonials;

  return (
    <SectionWrapper label={sectionLabel} title={sectionTitle} className="bg-secondary-50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-sm shadow-card">
            {item.rating && (
              <div className="flex gap-1 mb-4">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent-500 text-accent-500" />
                ))}
              </div>
            )}
            <blockquote className="text-neutral-700 font-light italic leading-relaxed mb-6">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
            <div>
              <p className="text-sm font-medium text-neutral-900">{item.author}</p>
              {item.source && (
                <p className="text-xs text-neutral-500">{item.source}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
