const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Reels Video Editing in Mumbai",
  description:
    "Professional reels & short video editing services for Mumbai businesses including cafés, gyms, salons, boutiques, trainers, photographers & lifestyle brands.",
  serviceType: "Reels Video Editing",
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
  url: "https://marketbloom.digital/mumbai/reels-video-editing",
};

export default ServiceSchema;
