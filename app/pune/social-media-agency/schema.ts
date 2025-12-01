const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Social Media Agency in Pune",
  description:
    "Premium social media management, post design, reels editing, branding and websites for small businesses in Pune including cafés, salons, gyms, boutiques, photographers, coaches and more.",
  serviceType: "Social Media Marketing",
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
  url: "https://marketbloom.digital/pune/social-media-agency",
};

export default ServiceSchema;
