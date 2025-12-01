const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Social Media Post Design in Pune",
  description:
    "Premium social media post design service in Pune for cafés, salons, gyms, boutiques, restaurants, photographers, spas, real estate agents, coaches and local businesses. Includes static posts, carousel posts, branded templates, captions and hashtag strategy.",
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
  serviceType: "Social Media Post Design",
  url: "https://marketbloom.digital/pune/social-media-post-design",
};

export default ServiceSchema;
