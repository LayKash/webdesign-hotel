import PageHero from "@/components/core/PageHero";
import SectionWrapper from "@/components/core/SectionWrapper";
import { content } from "@/lib/content";

export default function AboutPage() {
  const { mission, values, timeline } = content.about;

  return (
    <>
      <PageHero title="About Us" subtitle={content.business.tagline} image="/images/hero-1.jpg" />

      <SectionWrapper label="Our Mission" title="Why We Exist">
        <p className="text-lg text-neutral-600 leading-relaxed max-w-3xl">{mission}</p>
      </SectionWrapper>

      <SectionWrapper label="Our Values" title="What Guides Us" className="bg-secondary-50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v) => (
            <div key={v.title} className="bg-white p-8 rounded-sm shadow-card">
              <h3 className="text-lg font-serif font-semibold mb-3">{v.title}</h3>
              <p className="text-sm text-neutral-600">{v.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {timeline.length > 0 && (
        <SectionWrapper label="Our Journey" title="Milestones">
          <div className="space-y-8 max-w-2xl">
            {timeline.map((t) => (
              <div key={t.year} className="flex gap-6">
                <span className="text-2xl font-serif font-semibold text-primary-700 min-w-[80px]">
                  {t.year}
                </span>
                <p className="text-neutral-600 pt-1">{t.event}</p>
              </div>
            ))}
          </div>
        </SectionWrapper>
      )}
    </>
  );
}
