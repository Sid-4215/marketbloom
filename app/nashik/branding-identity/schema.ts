const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Branding & Identity Design in Nashik",
  description:
    "Professional branding & identity design services in Nashik including logo design, brand colors, typography, brand guidelines, social media kit and business identity assets for cafés, salons, gyms, boutiques, photographers, coaches and startups.",
  serviceType: "Brand Identity Design",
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
  url: "https://marketbloom.digital/nashik/branding-identity",
};

export default ServiceSchema;
