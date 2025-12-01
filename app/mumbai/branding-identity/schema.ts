const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Branding & Identity Design in Mumbai",
  description:
    "Professional branding & identity design services in Mumbai including logo design, brand colors, typography, brand guidelines, social media kit and business branding assets.",
  serviceType: "Brand Identity Design",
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
  url: "https://marketbloom.digital/mumbai/branding-identity",
};

export default ServiceSchema;
