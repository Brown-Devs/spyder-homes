import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata = {
  title: "Spyder Realty | Trusted Real Estate Partner in Gurugram",
  description: "Spyder Realty by SpyderCabs deals in residential and commercial properties, offering transparent consultation, buying, selling, and renting in Gurugram, Haryana.",
  keywords: "Real Estate in Gurugram, Property Dealer Gurugram, Buy Flat in Gurugram, Commercial Property Gurugram, Spyder Realty",
  metadataBase: new URL("https://spyderrealty.com"), // Placeholder URL, good practice
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Spyder Realty | Trusted Real Estate in Gurugram",
    description: "Your trusted partner for buying, selling, and renting properties in Gurugram.",
    url: "https://spyderrealty.com",
    siteName: "Spyder Realty",
    images: [
      {
        url: "/og-placeholder.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  // Add structured schema (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Spyder Realty by SpyderCabs",
    image: "/og-placeholder.jpg",
    email: "spydercabs@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col pt-0">
        <Navbar />
        <main className="flex-1 w-full bg-brand-light">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
