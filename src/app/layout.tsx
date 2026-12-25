import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getPublishedPosts } from "@/lib/blog";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

const SITE_DESCRIPTION =
  "Explore authentic recipes from 10 world cuisines. Step-by-step cooking guides for Moroccan, Italian, Japanese, Indian, Mexican, Turkish, French, Thai, Chinese and Indonesian food.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Cuisines By Country",
    default: "Cuisines By Country - Authentic Recipes From Around The World",
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Cuisines By Country - Authentic Recipes From Around The World",
    description: SITE_DESCRIPTION,
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cuisines By Country - Authentic Recipes From Around The World",
    description: SITE_DESCRIPTION,
    images: ["/og-default.png"],
  },
  verification: {
    google: "OCL4ssezcFrXry-Nv3hITnodiZvq4Lp8Dsx2EMG17Qk",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en",
  description: SITE_DESCRIPTION,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const hasBlog = getPublishedPosts().length > 0;
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <header className="sticky top-0 z-50 border-b border-terracotta/10 bg-cream/90 backdrop-blur">
          <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold text-terracotta">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt="" width={28} height={28} />
              Cuisines By Country
            </Link>
            <nav aria-label="Main">
              <ul className="flex gap-6 text-sm text-charcoal/70">
                <li><Link href="/" className="hover:text-terracotta transition-colors">Cuisines</Link></li>
                {hasBlog && <li><Link href="/blog" className="hover:text-terracotta transition-colors">Blog</Link></li>}
              </ul>
            </nav>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="border-t border-terracotta/10 bg-charcoal text-cream/70 mt-16">
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row gap-4 justify-between text-sm">
            <p className="font-display text-cream">Cuisines By Country</p>
            <p>Traditional recipes from 10 countries, explained step by step.</p>
            <p>&copy; {new Date().getFullYear()} cuisinesbycountry.com</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
