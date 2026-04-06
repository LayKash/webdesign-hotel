import PageHero from "@/components/core/PageHero";
import Gallery from "@/components/core/Gallery";
import { content } from "@/lib/content";

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" subtitle="Explore our property" image="/images/hero-1.jpg" />
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Gallery categories={content.gallery.categories} images={content.gallery.images} />
        </div>
      </section>
    </>
  );
}
