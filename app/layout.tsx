import type { Metadata } from 'next'
import { Montserrat, Playfair_Display } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'MarketBloom Studio – Social Media & Branding Agency in Pune, Mumbai & Across India',
  description:
    'We help cafés, salons, gyms, boutiques and small businesses look premium with posts, reels, branding and websites. Serving Pune, Mumbai & all India. Plans start at ₹1,999.',
  keywords:
    'social media marketing pune, social media marketing mumbai, branding agency pune, branding agency mumbai, digital marketing small business india',
  openGraph: {
    title:
      'MarketBloom Studio – Social Media & Branding Agency in Pune, Mumbai & Across India',
    description:
      'Premium social media, reels, branding & websites for small businesses.',
    url: 'https://marketbloom.digital',
    images: ['https://marketbloom.digital/og-image.jpg'],
    type: 'website',
  },
  alternates: {
    canonical: 'https://marketbloom.digital',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'MarketBloom Studio – Social Media & Branding Agency in Pune, Mumbai & Across India',
    description:
      'Premium social media, reels, branding & websites for small businesses.',
    images: ['https://marketbloom.digital/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* FontAwesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />

        {/* JSON-LD Enhanced SEO Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'MarketBloom Studio',
              url: 'https://marketbloom.digital',
              logo: 'https://marketbloom.digital/og-image.jpg',
              image: 'https://marketbloom.digital/og-image.jpg',
              description:
                'Premium social media posts, reels, branding & websites for small businesses in Pune, Mumbai & across India.',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Pune',
                addressRegion: 'Maharashtra',
                addressCountry: 'IN',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+919876543210',
                contactType: 'customer service',
              },
              sameAs: [
                'https://instagram.com/marketbloomstudio',
                'https://linkedin.com/company/marketbloomstudio',
              ],
            }),
          }}
        />
      </head>

      <body className={`${montserrat.variable} ${playfair.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
