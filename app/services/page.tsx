import PageHero from "@/components/core/PageHero";
import { content } from "@/lib/content";

export default function ServicesPage() {
  const { sectionLabel, sectionTitle, sectionDescription, items } = content.services;

  return (
    <>
      <PageHero
        title={sectionTitle}
        subtitle={sectionDescription}
        image={items[0]?.image || "/images/hero-1.jpg"}
      />

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-24">
            {items.map((item, i) => (
              <div
                key={item.name}
                id={item.name.toLowerCase().replace(/\s+/g, "-")}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  i % 2 === 1 ? "lg:[direction:rtl] lg:[&>*]:[direction:ltr]" : ""
                }`}
              >
                <div className="relative overflow-hidden aspect-[4/3] rounded-sm">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {item.badge && (
                    <span className="absolute top-4 left-4 px-3 py-1 bg-accent-500 text-white text-xs font-medium tracking-wider uppercase rounded-sm">
                      {item.badge}
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="text-3xl font-serif font-semibold mb-2">{item.name}</h2>
                  {item.meta && (
                    <p className="text-sm text-neutral-500 mb-4">
                      {Object.values(item.meta).join(" · ")}
                    </p>
                  )}
                  <p className="text-neutral-600 leading-relaxed mb-6">{item.description}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {item.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-neutral-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-600" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
