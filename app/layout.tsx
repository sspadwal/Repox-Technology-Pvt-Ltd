import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import SmoothScroll from "./components/layout/SmoothScroll";
import WhatsAppButton from "./components/ui/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const siteUrl = "https://repoxtechnology.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "REPOX Technology | Cybersecurity & Global IT Delivery",
    template: "%s | REPOX Technology",
  },
  description:
    "REPOX Technology partners with enterprises and growing businesses across Australia, India, and worldwide for cybersecurity solutions, security consulting, AI security & automation, workforce training, specialized talent, and secure technology platforms.",
  keywords: [
    "REPOX Technology",
    "cybersecurity solutions",
    "security consulting",
    "AI security automation",
    "security awareness training",
    "cybersecurity talent augmentation",
    "secure technology solutions",
    "IT consulting",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "REPOX Technology",
    title: "REPOX Technology | Global IT Consulting & Delivery",
    description:
      "Consulting-led, delivery-backed technology services across GCC & outsourcing, AI automation, cyber security, training, and talent augmentation.",
    images: [
      {
        url: "/repox-logo.png",
        width: 872,
        height: 183,
        alt: "REPOX Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "REPOX Technology | Global IT Consulting & Delivery",
    description:
      "Global technology consulting and delivery across Australia, India, and beyond.",
    images: ["/repox-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "REPOX Technology",
      url: siteUrl,
      logo: `${siteUrl}/repox-logo.png`,
      email: "shailesh.padwal@repoxtechnology.com",
      telephone: "+91-7066266165",
      address: {
        "@type": "PostalAddress",
        streetAddress: "2088, Ganesh Nagar, Murbad",
        addressLocality: "Thane",
        addressRegion: "Maharashtra",
        postalCode: "421401",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "Country", name: "Australia" },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      knowsAbout: [
        "Cybersecurity Solutions",
        "Security Consulting & Strategy",
        "AI Security & Automation",
        "Security Training & Awareness",
        "Cybersecurity Talent & Expertise",
        "Secure Technology Solutions",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "REPOX Technology",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
        <WhatsAppButton />
      </body>
    </html>
  );
}
