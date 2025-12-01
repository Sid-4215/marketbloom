const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Branding & Identity Design in Pune",
  description:
    "Branding and identity design service in Pune for cafés, boutiques, salons, gyms, spas, photographers, real estate agents, coaches and small businesses. Includes logo design, brand colors, typography, guidelines and social media kit.",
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
      addressCountry: "IN"
    }
  },
  areaServed: ["Pune"],
  serviceType: "Brand Identity Design",
  url: "https://marketbloom.digital/pune/branding-identity"
};

export default ServiceSchema;
