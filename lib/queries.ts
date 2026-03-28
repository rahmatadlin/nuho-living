import type { LandingPageDocument } from "@/types/cms";

const img = (path: string, alt: string) => ({
  _type: "image" as const,
  alt,
  url: path,
});

export async function getLandingPage(): Promise<LandingPageDocument> {
  await new Promise((r) => setTimeout(r, 0));

  return {
    _id: "draft.landing",
    _type: "landingPage",
    settings: {
      siteTitle: "NUHO Living",
      logoLabel: "NUHO Living",
      nav: [
        { label: "About Us", href: "#about" },
        { label: "Our Rooms", href: "#rooms" },
        { label: "Experience", href: "#experience" },
        { label: "Guides", href: "#guides" },
        { label: "Contact Us", href: "#cta" },
      ],
      headerCta: { label: "Book Your Stay", href: "#cta" },
    },
    hero: {
      title: "Stay Where Comfort Meets Culture",
      subtitle:
        "Modern comfort and local heritage come together in a thoughtfully designed living experience near Bingin Beach.",
      primaryCta: { label: "Book Your Stay", href: "#cta" },
      secondaryCta: { label: "Contact Us", href: "#cta" },
      slides: [
        {
          _key: "h1",
          image: img(
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80",
            "NUHO Living exterior",
          ),
        },
        {
          _key: "h2",
          image: img(
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80",
            "Modern tropical villa",
          ),
        },
        {
          _key: "h3",
          image: img(
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
            "Pool area",
          ),
        },
        {
          _key: "h4",
          image: img(
            "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1600&q=80",
            "Interior design",
          ),
        },
      ],
    },
    aboutIntro: {
      heading: "A Boutique Living Experience in Bingin",
      body: "NUHO Living is a boutique stay in Bingin, Uluwatu, designed for modern tropical living. A thoughtfully crafted space that blends comfort, design, and the calm rhythm of coastal Bali.",
      image: img(
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
        "NUHO Living architecture",
      ),
      cta: { label: "Learn More", href: "#experience" },
    },
    roomPreview: {
      sectionTitle: "Our Rooms",
      rooms: [
        {
          _key: "r1",
          name: "Poolside Room",
          description:
            "A tranquil room with direct access to the pool, designed for a refreshing tropical stay.",
          image: img(
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&q=80",
            "Poolside Room",
          ),
          cta: { label: "View Room", href: "#" },
        },
        {
          _key: "r2",
          name: "Mezzanine Room",
          description:
            "A unique split-level layout with a cozy loft area, perfect for a private retreat.",
          image: img(
            "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&q=80",
            "Mezzanine Room",
          ),
          cta: { label: "View Room", href: "#" },
        },
        {
          _key: "r3",
          name: "Rooftop Room",
          description:
            "Elevated views of Bingin's lush landscape with a private rooftop terrace.",
          image: img(
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80",
            "Rooftop Room",
          ),
          cta: { label: "View Room", href: "#" },
        },
        {
          _key: "r4",
          name: "One Bedroom Villa",
          description:
            "A spacious villa with full living area, kitchen, and private pool.",
          image: img(
            "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1600&q=80",
            "One Bedroom Villa",
          ),
          cta: { label: "View Room", href: "#" },
        },
      ],
    },
    experience: {
      heading: "The NUHO Living Experience",
      body: "Thoughtfully designed spaces and warm hospitality create a stay that blends comfort, culture, and the relaxed rhythm of Bingin.",
      cta: { label: "Book Your Stay", href: "#cta" },
      cards: [
        {
          _key: "e1",
          title: "Thoughtfully Designed Spaces",
          body: "Each room is designed with comfort and simplicity in mind, creating a calm and inviting place to stay.",
          icon: "activity",
        },
        {
          _key: "e2",
          title: "Warm Hospitality",
          body: "Our team provides attentive and thoughtful service, ensuring every stay feels welcoming, personal, and comfortable.",
          icon: "concierge",
        },
        {
          _key: "e3",
          title: "A Stay Inspired by Culture",
          body: "Experience a living environment that blends modern comfort with the local character of Bingin.",
          icon: "temple",
        },
      ],
    },
    discoverBingin: {
      heading: "Discover Bingin",
      items: [
        {
          _key: "d1",
          title: "Beach & Ocean",
          description:
            "Bingin is known for its beautiful coastline and surf culture, offering stunning ocean views just minutes from NUHO Living.",
          image: img(
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80",
            "Beach & Ocean",
          ),
        },
        {
          _key: "d2",
          title: "Local Culture",
          description:
            "Discover the rich culture of Bali through nearby temples, traditional ceremonies, and village life.",
          image: img(
            "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=900&q=80",
            "Local Culture",
          ),
        },
        {
          _key: "d3",
          title: "Wellness & Relaxation",
          description:
            "Slow down and recharge with yoga studios, spa treatments, and the calm coastal atmosphere of Bingin.",
          image: img(
            "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80",
            "Wellness & Relaxation",
          ),
        },
        {
          _key: "d4",
          title: "Tropical Lifestyle",
          description:
            "Enjoy the relaxed rhythm of Bingin with scenic walks, sunset views, and a peaceful tropical environment.",
          image: img(
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900&q=80",
            "Tropical Lifestyle",
          ),
        },
      ],
    },
    storiesGuides: {
      heading: "Guides",
      viewAllCta: { label: "View All Journal", href: "#" },
      stories: [
        {
          _key: "s1",
          date: "March 7, 2026",
          title: "Chela Bingin",
          excerpt:
            "Chela is the kind of place to go in Bingin. We recommend starting with their small plates and staying for another round.",
          image: img(
            "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=800&q=80",
            "Chela Bingin",
          ),
          cta: { label: "Read Article", href: "#" },
        },
        {
          _key: "s2",
          date: "March 3, 2026",
          title: "Alchemy Bingin",
          excerpt:
            "Yoga here feels like part of the Bingin lifestyle. Whether you're keeping a routine or just dropping in, Alchemy is a good place to come back to yourself.",
          image: img(
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
            "Alchemy Bingin",
          ),
          cta: { label: "Read Article", href: "#" },
        },
        {
          _key: "s3",
          date: "February 23, 2026",
          title: "Design Inspired by Bali",
          excerpt:
            "Discover how NUHO Living blends modern architecture with elements of Balinese heritage.",
          image: img(
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
            "Design Inspired by Bali",
          ),
          cta: { label: "Read Article", href: "#" },
        },
      ],
    },
    properties: {
      heading: "Our Properties",
      properties: [
        {
          _key: "p1",
          name: "Desa Seminyak",
          description:
            "A boutique stay located in the heart of Seminyak, offering a vibrant atmosphere close to Bali's dining, shopping, and beach scene.",
          image: img(
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
            "Desa Seminyak",
          ),
          logoBg: "#2D332E",
          cta: { label: "Visit Website", href: "#" },
        },
        {
          _key: "p2",
          name: "NUHO Living",
          description:
            "A boutique stay in Bingin, designed for a calm tropical living experience.",
          image: img(
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
            "NUHO Living",
          ),
          logoBg: "#8B817A",
          cta: { label: "Book Your Stay", href: "#" },
        },
      ],
    },
    ctaBanner: {
      title: "Stay at NUHO Living",
      subtitle: "Experience a calm tropical stay in the heart of Bingin.",
      backgroundImage: img(
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80",
        "CTA background",
      ),
      primaryCta: { label: "Book Your Stay", href: "#" },
      secondaryCta: { label: "Contact Us", href: "#" },
    },
    footer: {
      address:
        "Jl. Pantai Bingin No.10, Pecatu, Kec. Kuta Sel., Kabupaten Badung, Bali 80361",
      phone: "+628991828448",
      email: "nuhogroup@gmail.com",
      copyright: "© 2026 Nuho Living Project All rights reserved.",
      navLinks: [
        { label: "About Us", href: "#about" },
        { label: "Our Rooms", href: "#rooms" },
        { label: "Experience", href: "#experience" },
        { label: "Guides", href: "#guides" },
        { label: "Contact Us", href: "#cta" },
      ],
      socials: [
        { _key: "so1", platform: "Instagram", href: "#", icon: "instagram" },
        { _key: "so2", platform: "WhatsApp", href: "#", icon: "whatsapp" },
        { _key: "so3", platform: "Google", href: "#", icon: "google" },
      ],
    },
  };
}
