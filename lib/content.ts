import type { SiteContent } from "./types";

export const content: SiteContent = {
  business: {
    name: "Desert Nights Resort",
    tagline: "Oman's Only Luxury Desert Camp",
    description:
      "Set in the golden heart of the Wahiba Sands, Desert Nights Resort is Oman's most celebrated luxury escape. 88 individually designed tented suites and pool villas rise from the dunes.",
    longDescription: [
      "The Wahiba Sands is one of the world's great desert landscapes — 12,500 square kilometres of red and white dunes rising to 100 metres.",
      "Opened in 2015, the resort offers 88 tented suites and pool villas designed to dissolve into the dunes.",
      "Winner of the Luxury Lifestyle Awards 2021 — Best Luxury Hotel.",
    ],
    phone: "+968 2589 5100",
    email: "info@desertnightsresort.com",
    address: "Al Bidiya, Wahiba Sands, Oman",
    region: "Interior Oman",
    coordinates: "22.1500° N, 58.4000° E",
    socialLinks: {
      instagram: "https://instagram.com/desertnightsresort",
      facebook: "https://facebook.com/desertnightsresort",
      tripadvisor: "https://tripadvisor.com/desertnightsresort",
    },
  },

  theme: {
    primaryColor: "#1e5e45",
    secondaryColor: "#d98d28",
    accentColor: "#d4a017",
  },

  navLinks: [
    {
      label: "Rooms",
      href: "/services",
      children: [
        { label: "Standard Room", href: "/services#standard-room" },
        { label: "Pool Villa", href: "/services#pool-villa" },
        { label: "One-Bedroom Villa", href: "/services#one-bedroom-villa" },
      ],
    },
    { label: "Offers", href: "/offers" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    slides: [
      {
        image: "/images/hero-1.jpg",
        label: "Wahiba Sands, Oman",
        headline: "Where the Desert Meets Luxury",
        sub: "Desert Nights Resort — Wahiba Sands",
      },
      {
        image: "/images/hero-2.jpg",
        label: "Tented Suites",
        headline: "Sleep Under a Million Stars",
        sub: "88 individually designed suites and pool villas",
      },
    ],
    ctaPrimary: { label: "Explore Our Rooms", href: "/services" },
    ctaSecondary: { label: "View Offers", href: "/offers" },
  },

  services: {
    sectionLabel: "Accommodation",
    sectionTitle: "Rooms & Suites",
    sectionDescription:
      "Each room is individually designed to dissolve into the dunes. Canvas, timber, and stone echo the desert palette.",
    items: [
      {
        name: "Standard Room",
        description:
          "A spacious tented room with private terrace opening directly to the dunes. Polished concrete floors, handwoven textiles, and a king bed positioned to face the desert sunrise.",
        image: "/images/room-standard.jpg",
        features: ["King bed", "Private terrace", "Desert view", "Outdoor shower", "Minibar"],
        meta: { size: "45 m²", occupancy: "2 adults" },
      },
      {
        name: "Pool Villa",
        description:
          "A private pool villa with a plunge pool set into the dune face. The most intimate accommodation at the resort.",
        image: "/images/room-pool-villa.jpg",
        features: ["Private plunge pool", "Outdoor bathtub", "Butler service", "Dune views", "Premium minibar"],
        badge: "Most Popular",
        meta: { size: "95 m²", occupancy: "2 adults" },
      },
      {
        name: "One-Bedroom Villa",
        description:
          "Generous villa accommodation with a separate living room, private garden, and a large terrace for desert dining.",
        image: "/images/room-villa.jpg",
        features: ["Separate living room", "Private garden", "Dining terrace", "Walk-in closet", "Deep soaking tub"],
        meta: { size: "130 m²", occupancy: "2 adults + 1 child" },
      },
    ],
  },

  offers: {
    sectionLabel: "Exclusive Offers",
    sectionTitle: "Crafted for the Discerning Traveller",
    items: [
      {
        title: "Stay Longer, Save More",
        description: "Book 3 nights and receive complimentary breakfast for two.",
        image: "/images/offer-1.jpg",
        badge: "Accommodation",
        tag: "Up to 20% Off",
        href: "/contact",
      },
      {
        title: "Desert Honeymoon Package",
        description: "Private dinner under the stars, couples spa, and sunrise dune drive.",
        image: "/images/offer-2.jpg",
        badge: "Romantic Escape",
        tag: "All-Inclusive",
        href: "/contact",
      },
    ],
  },

  testimonials: {
    sectionLabel: "Guest Reviews",
    sectionTitle: "What Our Guests Say",
    items: [
      {
        quote: "An unforgettable experience. The desert sunset from our villa was the highlight of our entire trip to Oman.",
        author: "Sarah & James",
        source: "TripAdvisor",
        rating: 5,
      },
      {
        quote: "World-class service in an extraordinary setting. We'll be back.",
        author: "Ahmed K.",
        source: "Google",
        rating: 5,
      },
    ],
  },

  gallery: {
    categories: ["All", "Rooms", "Dining", "Desert", "Activities"],
    images: [
      { src: "/images/gallery-1.jpg", alt: "Desert landscape", category: "Desert" },
      { src: "/images/gallery-2.jpg", alt: "Pool villa interior", category: "Rooms" },
      { src: "/images/gallery-3.jpg", alt: "Restaurant dining", category: "Dining" },
      { src: "/images/gallery-4.jpg", alt: "Camel trekking", category: "Activities" },
    ],
  },

  about: {
    mission:
      "To share Oman's most remarkable landscapes and traditions with the world through hospitality that is authentic, responsible, and unforgettable.",
    values: [
      { title: "Authenticity", description: "Every experience is rooted in Omani heritage and culture." },
      { title: "Excellence", description: "Uncompromising attention to detail in every interaction." },
      { title: "Sustainability", description: "Protecting the desert ecosystem for generations to come." },
      { title: "Community", description: "Employing locally and supporting surrounding communities." },
    ],
    timeline: [
      { year: "2015", event: "Resort founded in the heart of Wahiba Sands" },
      { year: "2018", event: "Expanded to 88 suites and villas" },
      { year: "2021", event: "Luxury Lifestyle Awards — Best Luxury Hotel" },
    ],
  },

  contact: {
    formFields: ["name", "email", "phone", "dates", "guests", "message"],
  },

  cta: {
    headline: "The Desert Is Waiting",
    subheadline: "Book your escape to the Wahiba Sands today.",
    backgroundImage: "/images/cta-bg.jpg",
    ctaPrimary: { label: "Book Now", href: "/contact" },
    ctaSecondary: { label: "Explore Rooms", href: "/services" },
  },

  metadata: {
    title: "Desert Nights Resort | Luxury Desert Camp, Wahiba Sands, Oman",
    description:
      "Oman's only luxury desert camp. 88 tented suites and pool villas in the heart of the Wahiba Sands.",
  },
};
