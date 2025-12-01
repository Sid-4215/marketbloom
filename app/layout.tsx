import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title:
    "MarketBloom Studio – Social Media Posts, Reels, Branding & Websites in Pune, Mumbai & Nashik",
  description:
    "We help cafés, salons, gyms, boutiques and small businesses look premium with scroll-stopping posts, reels, branding & websites. Serving Pune, Mumbai & Nashik.",
  keywords:
    "social media marketing pune, branding agency pune, reels creator pune, website design pune, social media marketing mumbai, branding agency mumbai, website design nashik",
  alternates: {
    canonical: "https://marketbloom.digital",
  },
  openGraph: {
    title:
      "MarketBloom Studio – Social Media Posts, Reels, Branding & Websites",
    description:
      "Premium social media posts, reels, branding & websites for cafés, salons, gyms & small businesses.",
    url: "https://marketbloom.digital",
    images: ["https://marketbloom.digital/og-image.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "MarketBloom Studio – Social Media Posts, Reels, Branding & Websites",
    description:
      "Premium social media posts, reels, branding & websites for small businesses.",
    images: ["https://marketbloom.digital/og-image.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.png" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://marketbloom.digital" />

        {/* Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />

        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-MJMX5TSJ75"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-MJMX5TSJ75');
            `,
          }}
        />

        {/* Full Schema JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                /* ----------------------- ORGANIZATION ----------------------- */
                {
                  "@type": "Organization",
                  "@id": "https://marketbloom.digital/#org",
                  name: "MarketBloom Studio",
                  url: "https://marketbloom.digital",
                  logo: "https://marketbloom.digital/logo.png",
                  sameAs: [
                    "https://instagram.com/marketbloomstudio",
                    "https://linkedin.com/company/marketbloomstudio",
                  ],
                },

                /* ----------------------- LOCAL BUSINESS ----------------------- */
                {
                  "@type": "LocalBusiness",
                  "@id": "https://marketbloom.digital/#studio",
                  name: "MarketBloom Studio",
                  image: "https://marketbloom.digital/og-image.jpg",
                  description:
                    "Premium social media posts, reels, branding & websites for cafés, salons, gyms & small businesses in Pune, Mumbai & Nashik.",
                  url: "https://marketbloom.digital",
                  telephone: "+919876543210",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Pune",
                    addressRegion: "Maharashtra",
                    addressCountry: "IN",
                  },
                  areaServed: ["Pune", "Mumbai", "Nashik"],
                  priceRange: "₹₹",
                },

                /* ----------------------- SERVICE CATALOG ----------------------- */
                {
                  "@type": "OfferCatalog",
                  "@id": "https://marketbloom.digital/#services",
                  name: "MarketBloom Studio Services",
                  itemListElement: [
                    {
                      "@type": "Offer",
                      url: "https://marketbloom.digital/services/social-media-post-design",
                      itemOffered: {
                        "@type": "Service",
                        name: "Social Media Post Design",
                        description:
                          "Premium static posts, branded carousel designs, captions, hashtags & feed layout.",
                        areaServed: ["Pune", "Mumbai", "Nashik"],
                        url: "https://marketbloom.digital/services/social-media-post-design",
                      },
                    },
                    {
                      "@type": "Offer",
                      url: "https://marketbloom.digital/services/reels-video-editing",
                      itemOffered: {
                        "@type": "Service",
                        name: "Reels & Short Video Editing",
                        description:
                          "Reels created using your photos/videos with trending templates, music sync & transitions.",
                        areaServed: ["Pune", "Mumbai", "Nashik"],
                        url: "https://marketbloom.digital/services/reels-video-editing",
                      },
                    },
                    {
                      "@type": "Offer",
                      url: "https://marketbloom.digital/services/branding-identity",
                      itemOffered: {
                        "@type": "Service",
                        name: "Branding & Identity Design",
                        description:
                          "Logos, brand colors, typography, brand guidelines & social media kit.",
                        areaServed: ["Pune", "Mumbai", "Nashik"],
                        url: "https://marketbloom.digital/services/branding-identity",
                      },
                    },
                    {
                      "@type": "Offer",
                      url: "https://marketbloom.digital/services/website-design",
                      itemOffered: {
                        "@type": "Service",
                        name: "Website & Landing Page Design",
                        description:
                          "1–5 page modern websites with mobile-first UI, SEO setup & CTA design.",
                        areaServed: ["Pune", "Mumbai", "Nashik"],
                        url: "https://marketbloom.digital/services/website-design",
                      },
                    },
                  ],
                },

                /* ----------------------- CITY SERVICE PAGES ----------------------- */
                {
                  "@type": "ItemList",
                  "@id": "https://marketbloom.digital/#city-pages",
                  name: "City-specific service pages",
                  itemListElement: [
                    /* ---- Pune pages ---- */
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/pune/social-media-post-design",
                      name: "Social Media Post Design in Pune",
                    },
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/pune/reels-video-editing",
                      name: "Reels Editing in Pune",
                    },
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/pune/branding-identity",
                      name: "Branding & Identity in Pune",
                    },
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/pune/website-design",
                      name: "Website Design in Pune",
                    },

                    /* ---- Mumbai pages ---- */
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/mumbai/social-media-post-design",
                      name: "Social Media Post Design in Mumbai",
                    },
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/mumbai/reels-video-editing",
                      name: "Reels Editing in Mumbai",
                    },
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/mumbai/branding-identity",
                      name: "Branding & Identity in Mumbai",
                    },
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/mumbai/website-design",
                      name: "Website Design in Mumbai",
                    },

                    /* ---- Nashik pages ---- */
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/nashik/social-media-post-design",
                      name: "Social Media Post Design in Nashik",
                    },
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/nashik/reels-video-editing",
                      name: "Reels Editing in Nashik",
                    },
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/nashik/branding-identity",
                      name: "Branding & Identity in Nashik",
                    },
                    {
                      "@type": "WebPage",
                      url: "https://marketbloom.digital/nashik/website-design",
                      name: "Website Design in Nashik",
                    },
                  ],
                },

                /* ----------------------- FAQ ----------------------- */
                {
                  "@type": "FAQPage",
                  "@id": "https://marketbloom.digital/#faq",
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "Do you create social media posts?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text:
                          "Yes — we create premium static posts, carousels & captions.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Do you make reels from photos/videos?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text:
                          "Yes — we convert your raw footage into engaging reels.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Do you offer branding services?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text:
                          "Yes — logos, fonts, colors, brand identity & social media kit.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Do you build websites?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text:
                          "Yes — we create 1–5 page modern, mobile-first websites.",
                      },
                    },
                  ],
                },

                /* ----------------------- BREADCRUMB SCHEMA ----------------------- */
                ...[
                  /* HOME */
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://marketbloom.digital",
                      },
                    ],
                  },

                  /* PUNE */
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://marketbloom.digital",
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: "Pune",
                        item: "https://marketbloom.digital/pune",
                      },
                    ],
                  },

                  /* PUNE SERVICES */
                  ...[
                    {
                      slug: "social-media-post-design",
                      name: "Social Media Post Design",
                    },
                    {
                      slug: "reels-video-editing",
                      name: "Reels Video Editing",
                    },
                    {
                      slug: "branding-identity",
                      name: "Branding & Identity",
                    },
                    {
                      slug: "website-design",
                      name: "Website Design",
                    },
                  ].map((s) => ({
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://marketbloom.digital",
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: "Pune",
                        item: "https://marketbloom.digital/pune",
                      },
                      {
                        "@type": "ListItem",
                        position: 3,
                        name: s.name,
                        item: `https://marketbloom.digital/pune/${s.slug}`,
                      },
                    ],
                  })),

                  /* MUMBAI BASE */
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://marketbloom.digital",
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: "Mumbai",
                        item: "https://marketbloom.digital/mumbai",
                      },
                    ],
                  },

                  /* MUMBAI SERVICES */
                  ...[
                    {
                      slug: "social-media-post-design",
                      name: "Social Media Post Design",
                    },
                    {
                      slug: "reels-video-editing",
                      name: "Reels Video Editing",
                    },
                    {
                      slug: "branding-identity",
                      name: "Branding & Identity",
                    },
                    {
                      slug: "website-design",
                      name: "Website Design",
                    },
                  ].map((s) => ({
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://marketbloom.digital",
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: "Mumbai",
                        item: "https://marketbloom.digital/mumbai",
                      },
                      {
                        "@type": "ListItem",
                        position: 3,
                        name: s.name,
                        item: `https://marketbloom.digital/mumbai/${s.slug}`,
                      },
                    ],
                  })),

                  /* NASHIK BASE */
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://marketbloom.digital",
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: "Nashik",
                        item: "https://marketbloom.digital/nashik",
                      },
                    ],
                  },

                  /* NASHIK SERVICES */
                  ...[
                    {
                      slug: "social-media-post-design",
                      name: "Social Media Post Design",
                    },
                    {
                      slug: "reels-video-editing",
                      name: "Reels Video Editing",
                    },
                    {
                      slug: "branding-identity",
                      name: "Branding & Identity",
                    },
                    {
                      slug: "website-design",
                      name: "Website Design",
                    },
                  ].map((s) => ({
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Home",
                        item: "https://marketbloom.digital",
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: "Nashik",
                        item: "https://marketbloom.digital/nashik",
                      },
                      {
                        "@type": "ListItem",
                        position: 3,
                        name: s.name,
                        item: `https://marketbloom.digital/nashik/${s.slug}`,
                      },
                    ],
                  })),
                ],
              ],
            }),
          }}
        />
      </head>

      <body className={`${montserrat.variable} ${playfair.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
