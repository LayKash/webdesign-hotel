export interface SiteContent {
  // Business identity
  business: {
    name: string;
    tagline: string;
    description: string;
    longDescription: string[];
    phone: string;
    email: string;
    address: string;
    region: string;
    coordinates: string;
    socialLinks: {
      instagram?: string;
      facebook?: string;
      twitter?: string;
      tripadvisor?: string;
    };
  };

  // Theme overrides
  theme: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };

  // Navigation
  navLinks: NavLink[];

  // Homepage hero carousel
  hero: {
    slides: HeroSlide[];
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
  };

  // Services (rooms for hotels)
  services: {
    sectionLabel: string;
    sectionTitle: string;
    sectionDescription: string;
    items: ServiceItem[];
  };

  // Offers
  offers: {
    sectionLabel: string;
    sectionTitle: string;
    items: OfferItem[];
  };

  // Testimonials
  testimonials: {
    sectionLabel: string;
    sectionTitle: string;
    items: TestimonialItem[];
  };

  // Gallery
  gallery: {
    categories: string[];
    images: GalleryImage[];
  };

  // About
  about: {
    mission: string;
    values: { title: string; description: string }[];
    timeline: { year: string; event: string }[];
  };

  // Contact
  contact: {
    formFields: string[];
    mapEmbedUrl?: string;
  };

  // CTA
  cta: {
    headline: string;
    subheadline: string;
    backgroundImage: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
  };

  // Metadata
  metadata: {
    title: string;
    description: string;
    ogImage?: string;
  };
}

export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string; sub?: string }[];
}

export interface HeroSlide {
  image: string;
  label: string;
  headline: string;
  sub: string;
}

export interface ServiceItem {
  name: string;
  description: string;
  image: string;
  features: string[];
  badge?: string;
  meta?: Record<string, string>;
}

export interface OfferItem {
  title: string;
  description: string;
  image: string;
  badge: string;
  tag?: string;
  href: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  source?: string;
  rating?: number;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}
