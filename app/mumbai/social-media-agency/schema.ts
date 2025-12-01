const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Social Media Agency in Mumbai",
  description:
    "Social media agency offering premium post design, reels editing, branding, landing pages, and monthly content strategy for Mumbai cafés, salons, gyms, boutiques, fitness centers, lifestyle brands, real estate agents and local businesses.",
  serviceType: "Social Media Marketing & Content Creation",
  provider: {
    "@type": "LocalBusiness",
    name: "MarketBloom Studio",
    url: "https://marketbloom.digital",
    image: "https://marketbloom.digital/og-image.jpg",
    telephone: "+919876543210",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
  areaServed: ["Mumbai"],
  url: "https://marketbloom.digital/mumbai/social-media-agency",
};

export default ServiceSchema;
