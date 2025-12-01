const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website & Landing Page Design in Nashik",
  description:
    "Modern website and landing page design in Nashik for cafés, salons, gyms, boutiques, real estate agents, spas, coaches, and small businesses. Includes fast-loading UI, SEO setup, WhatsApp CTAs and mobile-first layouts.",
  serviceType: "Website & Landing Page Design",
  provider: {
    "@type": "LocalBusiness",
    name: "MarketBloom Studio",
    url: "https://marketbloom.digital",
    image: "https://marketbloom.digital/og-image.jpg",
    telephone: "+919876543210",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nashik",
      addressRegion: "Maharashtra",
      addressCountry: "IN"
    }
  },
  areaServed: ["Nashik"],
  url: "https://marketbloom.digital/nashik/website-design"
};

export default ServiceSchema;
