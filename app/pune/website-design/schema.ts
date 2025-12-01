const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website & Landing Page Design in Pune",
  description:
    "Modern website and landing page design service in Pune for cafés, restaurants, salons, gyms, boutiques, spas, real estate agents, coaches, photographers and small businesses. Includes mobile-first UI, SEO setup, CTA optimization and fast-loading design.",
  provider: {
    "@type": "LocalBusiness",
    name: "MarketBloom Studio",
    url: "https://marketbloom.digital",
    image: "https://marketbloom.digital/og-image.jpg",
    telephone: "+919876543210",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  },
  areaServed: ["Pune"],
  serviceType: "Website Design",
  url: "https://marketbloom.digital/pune/website-design",
};

export default ServiceSchema;
