const ServiceSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Social Media Agency in Nashik",
  description:
    "Full-service social media agency in Nashik offering premium posts, reels editing, branding, website design, and content strategy for cafés, salons, gyms, boutiques and local businesses.",
  url: "https://marketbloom.digital/nashik/social-media-agency",
  telephone: "+919876543210",
  image: "https://marketbloom.digital/og-image.jpg",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nashik",
    addressRegion: "Maharashtra",
    addressCountry: "IN"
  },
  areaServed: ["Nashik"],
  priceRange: "₹₹",
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Social Media Post Design"
      }
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Reels Video Editing"
      }
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Branding & Identity"
      }
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Website Design"
      }
    }
  ]
};

export default ServiceSchema;
