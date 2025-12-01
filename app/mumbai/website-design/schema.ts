const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website & Landing Page Design in Mumbai",
  description:
    "Professional website and landing page design service in Mumbai for cafés, salons, restaurants, gyms, boutiques, real estate agents, coaches, and small businesses. Includes mobile-first UI, SEO structure, CTA optimization, performance improvements, and modern layouts.",
  serviceType: "Website Design",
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
  url: "https://marketbloom.digital/mumbai/website-design",
};

export default ServiceSchema;
