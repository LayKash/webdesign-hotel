import SectionWrapper from "@/components/core/SectionWrapper";
import Card from "@/components/core/Card";
import { content } from "@/lib/content";

export default function OffersSection() {
  const { sectionLabel, sectionTitle, items } = content.offers;

  return (
    <SectionWrapper label={sectionLabel} title={sectionTitle} dark>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <Card
            key={item.title}
            image={item.image}
            title={item.title}
            description={item.description}
            href={item.href}
            badge={item.badge}
            tag={item.tag}
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
