const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Social Media Post Design in Mumbai",
  description:
    "Premium Instagram post and carousel design service for Mumbai cafés, gyms, salons, boutiques, restaurants, real estate, fitness studios, coaches and small businesses. Includes branded templates, captions, hashtag strategy and feed layout planning.",
  serviceType: "Social Media Post Design",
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
  url: "https://marketbloom.digital/mumbai/social-media-post-design",
};

export default ServiceSchema;
