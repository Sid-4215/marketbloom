export default function sitemap() {
  const baseUrl = "https://marketbloom.digital";
  const now = new Date().toISOString();

  // List of all service URLs
  const servicePages = [
    // Pune
    "/pune/social-media-post-design",
    "/pune/reels-video-editing",
    "/pune/branding-identity",
    "/pune/website-design",

    // Mumbai
    "/mumbai/social-media-post-design",
    "/mumbai/reels-video-editing",
    "/mumbai/branding-identity",
    "/mumbai/website-design",

    // Nashik
    "/nashik/social-media-post-design",
    "/nashik/reels-video-editing",
    "/nashik/branding-identity",
    "/nashik/website-design",
  ];

  return [
    // Homepage
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },

    // Thank-you page (low priority, but included for structure)
    {
      url: `${baseUrl}/thank-you`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.1,
    },

    // Auto-map all service URLs
    ...servicePages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ];
}
